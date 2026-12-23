use std::io::{self, Read};
use sensormesh_bioacoustics::analyze;

fn run() -> Result<(), Box<dyn std::error::Error>> {
    let arg = std::env::args().nth(1).ok_or("usage: analyze_pcm SAMPLE_RATE | --self-test; stdin: mono normalized f32 little-endian PCM")?;
    let (rate, samples) = if arg == "--self-test" {
        (48000, (0..4800).map(|i| 0.5 * (std::f32::consts::TAU * 400.0 * i as f32 / 48000.0).sin()).collect::<Vec<f32>>())
    } else {
        let rate: u32 = arg.parse()?;
        let mut bytes = Vec::new();
        io::stdin().take(262144 * 4 + 1).read_to_end(&mut bytes)?;
        if bytes.len() % 4 != 0 || bytes.len() > 262144 * 4 {
            return Err("invalid PCM byte count".into());
        }
        (rate, bytes.chunks_exact(4).map(|b| f32::from_le_bytes([b[0], b[1], b[2], b[3]])).collect())
    };
    let f = analyze(&samples, rate)?;
    if arg == "--self-test" && (f.dominant_hz.map_or(true, |v| (v-400.0).abs()>10.0) || (f.rms-0.35355).abs()>0.001) {
        return Err("synthetic self-test failed".into());
    }
    let opt = |v: Option<f64>| v.map_or("null".to_owned(), |x| x.to_string());
    println!("{{\"schema_version\":1,\"sample_rate_hz\":{},\"sample_count\":{},\"rms\":{},\"clipping_fraction\":{},\"dominant_hz\":{},\"spectral_centroid_hz\":{},\"resolution_hz\":{}}}",rate,samples.len(),f.rms,f.clipping_fraction,opt(f.dominant_hz),opt(f.spectral_centroid_hz),f.resolution_hz);
    Ok(())
}
fn main() {
    if let Err(e) = run() { eprintln!("{e}"); std::process::exit(1); }
}
