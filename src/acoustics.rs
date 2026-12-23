use rustfft::{num_complex::Complex, FftPlanner};

#[derive(Debug, Clone, PartialEq)]
pub struct FrameFeatures {
    pub start_ms: f64,
    pub end_ms: f64,
    pub rms: f64,
    pub zero_crossing_rate: f64,
    pub spectral_centroid_hz: Option<f64>,
    pub spectral_flatness: Option<f64>,
    pub band_energy_fraction: [f64; 4],
}

#[derive(Debug, Clone, PartialEq)]
pub struct FrameAnalysis {
    pub sample_rate_hz: u32,
    pub frame_length_samples: usize,
    pub hop_length_samples: usize,
    pub frames: Vec<FrameFeatures>,
}

/// Extracts generic, non-diagnostic acoustic descriptors from normalized mono PCM.
/// Bands are engineering descriptors only; they are not wheeze/crackle or asthma labels.
pub fn analyze_frames(
    samples: &[f32],
    sample_rate_hz: u32,
    frame_length_ms: u32,
    hop_length_ms: u32,
) -> Result<FrameAnalysis, &'static str> {
    if !(8000..=192000).contains(&sample_rate_hz) {
        return Err("sample rate must be between 8000 and 192000 Hz");
    }
    if frame_length_ms < 10 || frame_length_ms > 1000 ||
       hop_length_ms == 0 || hop_length_ms > frame_length_ms {
        return Err("invalid frame or hop duration");
    }
    if samples.iter().any(|x| !x.is_finite() || x.abs() > 1.0) {
        return Err("PCM must be finite and normalized to [-1, 1]");
    }

    let frame_len = ((sample_rate_hz as u64 * frame_length_ms as u64) / 1000) as usize;
    let hop_len = ((sample_rate_hz as u64 * hop_length_ms as u64) / 1000) as usize;
    if frame_len < 64 || hop_len == 0 || samples.len() < frame_len {
        return Err("insufficient samples for requested frame configuration");
    }

    let fft_len = frame_len.next_power_of_two();
    let mut planner = FftPlanner::new();
    let fft = planner.plan_fft_forward(fft_len);
    let nyquist = sample_rate_hz as f64 / 2.0;
    let bands = [(80.0, 500.0), (500.0, 1500.0), (1500.0, 4000.0), (4000.0, nyquist)];
    let mut frames = Vec::new();

    let mut start = 0usize;
    while start + frame_len <= samples.len() {
        let slice = &samples[start..start + frame_len];
        let mean = slice.iter().map(|&x| x as f64).sum::<f64>() / frame_len as f64;
        let centered: Vec<f64> = slice.iter().map(|&x| x as f64 - mean).collect();
        let rms = (centered.iter().map(|x| x * x).sum::<f64>() / frame_len as f64).sqrt();

        let crossings = centered.windows(2).filter(|w| {
            (w[0] < 0.0 && w[1] >= 0.0) || (w[0] >= 0.0 && w[1] < 0.0)
        }).count();
        let zero_crossing_rate = crossings as f64 / (frame_len - 1) as f64;

        let mut spectrum = vec![Complex::new(0.0, 0.0); fft_len];
        for i in 0..frame_len {
            let window = 0.5 - 0.5 * (std::f64::consts::TAU * i as f64 / (frame_len - 1) as f64).cos();
            spectrum[i].re = centered[i] * window;
        }
        fft.process(&mut spectrum);

        let resolution = sample_rate_hz as f64 / fft_len as f64;
        let mut total = 0.0;
        let mut weighted = 0.0;
        let mut log_power = 0.0;
        let mut arithmetic_power = 0.0;
        let mut count = 0usize;
        let mut band_power = [0.0; 4];
        for (bin, value) in spectrum.iter().enumerate().take(fft_len / 2 + 1).skip(1) {
            let power = value.norm_sqr();
            let hz = bin as f64 * resolution;
            total += power;
            weighted += power * hz;
            if power > 0.0 {
                log_power += power.ln();
                arithmetic_power += power;
                count += 1;
            }
            for (idx, (low, high)) in bands.iter().enumerate() {
                if hz >= *low && hz < *high {
                    band_power[idx] += power;
                    break;
                }
            }
        }
        let band_energy_fraction = if total > 1e-20 {
            band_power.map(|p| p / total)
        } else {
            [0.0; 4]
        };
        let valid_spectrum = total > 1e-20 && count > 0;
        frames.push(FrameFeatures {
            start_ms: start as f64 * 1000.0 / sample_rate_hz as f64,
            end_ms: (start + frame_len) as f64 * 1000.0 / sample_rate_hz as f64,
            rms,
            zero_crossing_rate,
            spectral_centroid_hz: valid_spectrum.then_some(weighted / total),
            spectral_flatness: (valid_spectrum && arithmetic_power > 0.0)
                .then_some((log_power / count as f64).exp() / (arithmetic_power / count as f64)),
            band_energy_fraction,
        });
        start += hop_len;
    }

    Ok(FrameAnalysis {
        sample_rate_hz,
        frame_length_samples: frame_len,
        hop_length_samples: hop_len,
        frames,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn frames_have_expected_count_and_timestamps() {
        let samples = vec![0.1; 4800];
        let result = analyze_frames(&samples, 48000, 32, 16).unwrap();
        assert_eq!(result.frame_length_samples, 1536);
        assert_eq!(result.hop_length_samples, 768);
        assert_eq!(result.frames.len(), 5);
        assert_eq!(result.frames[0].start_ms, 0.0);
        assert!((result.frames[0].end_ms - 32.0).abs() < 1e-9);
        assert!((result.frames[1].start_ms - 16.0).abs() < 1e-9);
    }

    #[test]
    fn sine_has_low_flatness_and_expected_centroid_region() {
        let rate = 16000;
        let samples: Vec<f32> = (0..16000)
            .map(|i| 0.5 * (std::f32::consts::TAU * 1000.0 * i as f32 / rate as f32).sin())
            .collect();
        let result = analyze_frames(&samples, rate, 32, 16).unwrap();
        let frame = &result.frames[10];
        assert!(frame.spectral_centroid_hz.unwrap() > 800.0);
        assert!(frame.spectral_centroid_hz.unwrap() < 1200.0);
        assert!(frame.spectral_flatness.unwrap() < 0.1);
        assert!(frame.band_energy_fraction.iter().sum::<f64>() <= 1.000001);
    }

    #[test]
    fn silence_has_no_spectral_interpretation() {
        let result = analyze_frames(&vec![0.0; 4096], 16000, 32, 16).unwrap();
        assert!(result.frames.iter().all(|f| f.spectral_centroid_hz.is_none()));
        assert!(result.frames.iter().all(|f| f.spectral_flatness.is_none()));
    }

    #[test]
    fn rejects_invalid_audio_and_frame_parameters() {
        assert!(analyze_frames(&vec![0.0; 1024], 7000, 32, 16).is_err());
        assert!(analyze_frames(&vec![0.0; 1024], 16000, 5, 2).is_err());
        assert!(analyze_frames(&vec![0.0; 1024], 16000, 32, 0).is_err());
        assert!(analyze_frames(&vec![f32::NAN; 1024], 16000, 32, 16).is_err());
        assert!(analyze_frames(&vec![0.0; 100], 16000, 32, 16).is_err());
    }

    #[test]
    fn band_energy_is_finite_and_bounded() {
        let rate = 16000;
        let samples: Vec<f32> = (0..8000)
            .map(|i| 0.3 * (std::f32::consts::TAU * 300.0 * i as f32 / rate as f32).sin()
                + 0.2 * (std::f32::consts::TAU * 2500.0 * i as f32 / rate as f32).sin())
            .collect();
        let result = analyze_frames(&samples, rate, 32, 16).unwrap();
        for frame in result.frames {
            assert!(frame.band_energy_fraction.iter().all(|x| x.is_finite() && *x >= 0.0 && *x <= 1.0));
        }
    }
}
