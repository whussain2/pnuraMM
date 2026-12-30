# Changelog

What changed in each release of pnuraMM. Releases before 1.0.0 were development versions used in testing.

## pnuraMM 1.1.0 (18 December 2026)

- **Errors over time and by group.** Antedependence of any order (`pattern = "ante", order = k`); one error model
  per group (`units(by = , across = , on = )`); a known error covariance (`units(known = V)`); record weights beside
  any error model, AR1 x AR1 fields included.
- **Field trends.** SpATS's PS-ANOVA surface as a random term (`field(row, col, pattern = "psanova")`) and its map
  (`pn_get(m, "surface")`); field correlations up to 0.999.
- **Curves.** ASReml-R's smoothing spline (`effect(x, smooth = TRUE, knots = "values")`, on `spl()`'s scale); random
  intercepts and slopes (`effect(across = c(effect(plot), effect(plot, slope_on = day)), pattern = "free")`); seven
  more `pn_nonlinear()` curves and curves of one's own; the plateau curves at the exact maximum.
- **Words from other programs.** `covariate(x, poly = k)`, `effect(columns = )`, `effect(overlay(f, m))`,
  `effect(x, at = c(site = "A"))`.
- **Results.** `pn_get(m, "vcov")`, `pn_get(m, "pev")`, `pn_index(scale = "blup")`, `pn_size()`, Kenward-Roger tests
  counting only free parameters, `pnura(starts = k)` for factor-analytic models.
- **Other traits and tools.** Gamma traits on every link; `pn_meta()` estimators REML, ML, DL and PM with a prediction
  interval and an Egger test; `pn_profit(baseline = )` with dominance analysis; `pn_onfarm(ranges = "reml")`;
  `pn_gwas(residual = "per_marker")`; `pn_crosses()` standard errors; Date times in `pn_disease()`.
- **Sharper maxima.** Exact Newton steps after convergence for fits of up to 2,000 records.
- **Changed results.** Spline variances (`knots = "values"`) are on ASReml-R's scale; variances on a boundary are held
  at a tiny positive value, as in ASReml-R.

## pnuraMM 1.0.1 (14 December 2026)

- **Record weights and known error variances.** `pnura(weights = w)` gives record i the error variance
  s² / wᵢ, with the scale estimated; add `hold = list(error = 1)` and the error variances are known (1 / wᵢ),
  for a second stage on means with their own precision.
- **Sequential Wald tests.** `pn_get(m, "wald_sequential")` tests each fixed term given only the terms written
  before it in `fixed` (an analysis of variance with sequential sums of squares).
- **Two more heritabilities.** `pn_get(m, "heritability")` adds Piepho's heritability and the classical
  entry-mean heritability next to the Cullis one.
- **Checked against ASReml-R 4.2, nlme and closed forms**, and explained in the manuals *Single trials*,
  *Many environments and G x E*, *Results, figures and reports* and *versus ASReml-R*.
- **Licence requests** now go to research@plantnura.com (`pn_licence_request()`).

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
