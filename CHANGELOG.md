# Changelog

What changed in each release of pnuraMM. Releases before 1.0.0 were development versions used in testing.

## pnuraMM 1.0.0 (3 December 2026)

The first public release.

- **Models.** Single trials and every common design; spatial fields (AR1 x AR1, nugget, smooth surfaces);
  multi-environment trials with every covariance pattern across environments, including factor-analytic
  models; repeated measures and random regression; genomic and pedigree relationships, single step,
  hybrids, polyploids; several traits together; binary, count, proportion, zero-inflated, ordinal,
  censored and survival traits.
- **Engines.** A dense engine, a sparse engine for large designs, and an iterative engine for very large
  problems; pnuraMM chooses one for you.
- **Genetics.** Genome-wide scans (single traits, several traits, by environment, non-normal traits),
  haplotype blocks and haplotype by environment scans, local GEBVs, cross-validation, selection indices.
- **Results and figures.** Plain-words output, every result table explained, publication-ready ggplot2
  figures (`pn_plot()`) saved at journal sizes (`pn_save()`), reports (`pn_report()`).
- **Manuals.** Twenty-four manuals by question (about 800 pages), with learning paths for breeders,
  geneticists, agronomists and users of other packages, side-by-side comparisons with ASReml-R, sommer, lme4 and
  nlme, and a model builder; every manual checks its own numbers when it is built
  (https://whussain2.github.io/pnuraMM/).
- **Data.** Real trials ship with the package, among them the IRRI rainfed rice drought breeding trials
  (`pn_example("drought")`).
