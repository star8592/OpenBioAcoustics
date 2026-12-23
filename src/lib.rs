pub mod acoustics;

use rustfft::{FftPlanner,num_complex::Complex};
#[derive(Debug)]
pub struct Features {
 pub rms:f64, pub clipping_fraction:f64, pub dominant_hz:Option<f64>,
 pub spectral_centroid_hz:Option<f64>, pub resolution_hz:f64,
}
pub fn analyze(samples:&[f32], rate:u32)->Result<Features,&'static str>{
 let n=samples.len();
 if !(8000..=192000).contains(&rate)||!(256..=262144).contains(&n)||samples.iter().any(|x|!x.is_finite()||x.abs()>1.0){return Err("invalid normalized PCM")}
 let rms=(samples.iter().map(|&x|(x as f64).powi(2)).sum::<f64>()/n as f64).sqrt();
 let clipping_fraction=samples.iter().filter(|x|x.abs()>=0.999).count() as f64/n as f64;
 let mean=samples.iter().map(|&x|x as f64).sum::<f64>()/n as f64;
 let mut buf:Vec<_>=samples.iter().enumerate().map(|(i,&x)|Complex::new((x as f64-mean)*(0.5-0.5*(std::f64::consts::TAU*i as f64/(n-1) as f64).cos()),0.0)).collect();
 FftPlanner::new().plan_fft_forward(n).process(&mut buf);
 let resolution_hz=rate as f64/n as f64;
 let mut sum=0.0;let mut weighted=0.0;let mut peak=0.0;let mut bin=0;
 for (i,x) in buf.iter().enumerate().take(n/2+1).skip(1){let p=x.norm_sqr();sum+=p;weighted+=p*i as f64*resolution_hz;if p>peak{peak=p;bin=i;}}
 let valid=sum>1e-16;
 Ok(Features{rms,clipping_fraction,dominant_hz:valid.then_some(bin as f64*resolution_hz),spectral_centroid_hz:if valid{Some(weighted/sum)}else{None},resolution_hz})
}
#[cfg(test)] mod tests{
use super::*;
#[test]fn tone(){let x:Vec<_>=(0..4800).map(|i|0.5*(std::f32::consts::TAU*400.0*i as f32/48000.0).sin()).collect();let f=analyze(&x,48000).unwrap();assert!((f.dominant_hz.unwrap()-400.0).abs()<10.0);assert!((f.rms-0.35355).abs()<0.001);}
#[test]fn silence(){let f=analyze(&[0.0;1024],48000).unwrap();assert!(f.dominant_hz.is_none());assert_eq!(f.rms,0.0);}
#[test]fn clipping(){assert_eq!(analyze(&[1.0;1024],48000).unwrap().clipping_fraction,1.0);}
#[test]fn invalid(){assert!(analyze(&[f32::NAN;1024],48000).is_err());assert!(analyze(&[0.0;1024],0).is_err());}
}
