# Respiratory Audio and Multimodal Dataset Catalog

**Version:** 0.1.0  
**Last reviewed:** 2026-12-23  
**Status:** Candidate inventory; no dataset is approved for training until the full provenance, license, label and leakage audit is complete.

## Selection principles

A dataset is not "good" merely because it is large or public. Assess:
- participant count vs recording count;
- participant-level identifiers and split definitions;
- age distribution and pediatric representation;
- disease labels and how diagnosis was established;
- event/cycle/recording/patient annotation unit;
- recording site, device, microphone route, sampling and preprocessing;
- signal quality and label adjudication;
- missing metadata, class imbalance and selection bias;
- license, consent provenance, permitted uses and withdrawal terms;
- independent external validation suitability.

Never split audio segments randomly when multiple recordings from the same participant exist. Participant leakage can make results appear much better than real-world performance.

## Priority candidate: SMART-Ped

- **Dataset:** SMART-Ped — pediatric respiratory sounds recorded with smartphone microphones.
- **Publication:** Scientific Data, 2026; DOI: https://doi.org/10.1038/s41597-026-08805-9
- **Dataset DOI:** https://doi.org/10.5281/zenodo.22676591
- **Catalog record:** https://datasetcatalog.nlm.nih.gov/dataset?q=0003299035
- **Reported contents:** 1,500 respiratory sound recordings from 209 participants aged 0–17; collection between September 2020 and June 2025; four anatomical recording locations; 15 smartphone models; wheeze/crackle annotations; participant- and recording-level metadata; predefined five-fold splits are reported in the NLM catalog.
- **Acquisition details reported by the dataset paper:** built-in smartphone microphone, mono recordings, no subsequent filtering/resampling/automatic-gain processing after acquisition; actual sample rate, bit depth, sample count and duration are provided in metadata.
- **Quality process:** dataset description reports manual quality assessment by at least two blinded annotators, retaining acceptable files.
- **License:** NLM catalog currently lists CC BY 4.0. Verify the exact Zenodo version's license and terms at the time of download; record the downloaded version and checksum.
- **Why it matters:** unusually relevant to our pediatric and smartphone-acquisition questions; it may support device-robustness and pediatric respiratory-sound research.
- **Critical limitations:** not an asthma longitudinal exacerbation dataset by default; wheeze/crackle labels are not equivalent to asthma diagnosis, asthma control or future-risk labels; clinical setting and four auscultation sites may not represent home ambient phone recordings; sample size is modest and participant-level generalization still requires careful audit.
- **Decision:** high-priority candidate for an offline metadata/provenance audit. Do not ingest audio into this repository or train a model before license, participant split, label provenance and data-use review.

## Other research datasets to audit

### ICBHI Respiratory Sound Database
- Widely used respiratory sound benchmark with multiple recording sites and event/cycle annotations.
- Audit original participant IDs, recording device and acquisition differences, label ontology, split leakage and the distinction between adventitious-sound classification and disease diagnosis.
- Use as a benchmark, not as a clinical ground truth for asthma risk.

### SPRSound
- Pediatric respiratory sound dataset with event-level and recording-level labels, including normal and adventitious sound categories.
- Audit exact release version, label definitions, recording devices, ethics/provenance, participant-level splits and permitted use.

### SNUBH and SMART datasets described in 2026 cross-dataset research
- A November 2026 Frontiers in Physiology study compares ICBHI, SPRSound, SNUBH and SMART, highlighting strong acquisition- and demographic-related variability.
- Some datasets are described as institutional/in-house cohorts; do not assume they are openly downloadable. Treat as paper-level evidence unless a verified access route and terms are found.

## High-priority 2026 methodological evidence

**Kim et al. (Frontiers in Physiology, 18 Nov 2026), "Acquisition and demographic factors shape pathology-related variability in respiratory sound analysis."** DOI: https://doi.org/10.3389/fphys.2026.1969577

The study reports that respiratory sound signals reflect a composite of pathology, participant physiology/anatomy and acquisition system. In adjusted analyses, recording device remained strongly associated with Fbank-mean features (partial eta-squared 0.6764; participant-bootstrap interval 0.5393–0.7825). Cross-dataset distribution shifts persisted after matching important variables, and external performance varied. Metadata-aware domain-adversarial training partially improved cross-dataset results.

**Engineering consequence:** device model, microphone route, recording site, age and acquisition protocol must be treated as first-class covariates. Device- and site-held-out validation is mandatory. Do not assume normalization or a high within-dataset score solves domain shift.

## Dataset intake checklist

- [ ] Pin exact dataset version and checksum.
- [ ] Read the primary dataset paper and data repository metadata.
- [ ] Verify license and permitted derivative/model-training use.
- [ ] Confirm ethics/consent and secondary-use provenance.
- [ ] Map participants, recordings, segments and annotations.
- [ ] Inspect participant-level train/validation/test separation.
- [ ] Audit age, sex, disease and site representation.
- [ ] Audit device, microphone, sample rate, bit depth and preprocessing.
- [ ] Verify annotation ontology, annotator qualifications and adjudication.
- [ ] Record class balance, missingness, duplicate and near-duplicate recordings.
- [ ] Write a dataset card and limitations statement.
- [ ] Approve or reject use before downloading or training.
