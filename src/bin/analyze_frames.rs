use std::io::{self, Read};
use sensormesh_bioacoustics::acoustics::analyze_frames;

fn main() {
    if let Err(error) = run() {
        eprintln!("{error}");
        std::process::exit(1);
    }
}

fn run() -> Result<(), Box<dyn std::error::Error>> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let (rate, frame_ms, hop_ms, samples) = if args.as_slice() == ["--self-test"] {
        let rate = 16000u32;
        let samples = (0..rate as usize)
            .map(|i| 0.5 * (std::f32::consts::TAU * 1000.0 * i as f32 / rate as f32).sin())
            .collect::<Vec<f32>>();
        (rate, 32u32, 16u32, samples)
    } else {
        if args.len() != 3 {
            return Err("usage: analyze_frames SAMPLE_RATE_HZ FRAME_MS HOP_MS; stdin: mono normalized f32 little-endian PCM".into());
        }
        let rate: u32 = args[0].parse()?;
        let frame_ms: u32 = args[1].parse()?;
        let hop_ms: u32 = args[2].parse()?;
        let mut bytes = Vec::new();
        io::stdin().take(262144 * 4 + 1).read_to_end(&mut bytes)?;
        if bytes.len() % 4 != 0 || bytes.len() > 262144 * 4 {
            return Err("invalid PCM byte count".into());
        }
        let samples = bytes.chunks_exact(4)
            .map(|b| f32::from_le_bytes([b[0], b[1], b[2], b[3]]))
            .collect::<Vec<f32>>();
        (rate, frame_ms, hop_ms, samples)
    };

    let result = analyze_frames(&samples, rate, frame_ms, hop_ms)?;
    if args.as_slice() == ["--self-test"] {
        if result.frames.is_empty() ||
            result.frames.iter().any(|f| f.spectral_centroid_hz.map_or(true, |v| (v - 1000.0).abs() > 100.0)) {
            return Err("frame analyzer synthetic self-test failed".into());
        }
    }

    println!(
        "{{\"schema_version\":1,\"feature_set\":\"generic_audio_frame_descriptors_v1\",\"sample_rate_hz\":{},\"frame_length_samples\":{},\"hop_length_samples\":{},\"frame_count\":{},\"frames\":[",
        result.sample_rate_hz, result.frame_length_samples, result.hop_length_samples, result.frames.len()
    );
    for (index, frame) in result.frames.iter().enumerate() {
        if index > 0 { print!(","); }
        let centroid = frame.spectral_centroid_hz.map_or("null".to_owned(), |v| v.to_string());
        let flatness = frame.spectral_flatness.map_or("null".to_owned(), |v| v.to_string());
        print!(
            "{{\"start_ms\":{},\"end_ms\":{},\"rms\":{},\"zero_crossing_rate\":{},\"spectral_centroid_hz\":{},\"spectral_flatness\":{},\"band_energy_fraction\":[{},{},{},{}]}}",
            frame.start_ms, frame.end_ms, frame.rms, frame.zero_crossing_rate,
            centroid, flatness,
            frame.band_energy_fraction[0], frame.band_energy_fraction[1],
            frame.band_energy_fraction[2], frame.band_energy_fraction[3]
        );
    }
    println!("]}}");
    Ok(())
}
