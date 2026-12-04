<!-- The README of the public pnuraMM repository. Kept in the private source repository under public/;
     tools/publish_public.R copies it, with public/assets/, the site and the release files, into the public repository. -->

<div align="center">

<a href="https://whussain2.github.io/pnuraMM/"><img src="assets/banner.svg" alt="pnuraMM: mixed models for crop science" width="100%"/></a>

### From your field book to a checked answer, in plain words.

[![Release](https://img.shields.io/github/v/release/whussain2/pnuraMM?style=for-the-badge&color=4A2A85&label=release)](../../releases/latest)
[![R](https://img.shields.io/badge/R-%E2%89%A5%204.1-276DC3?style=for-the-badge&logo=r&logoColor=white)](https://whussain2.github.io/pnuraMM/manuals/getting-started.html)
[![Platforms](https://img.shields.io/badge/Windows%20%7C%20macOS%20%7C%20Linux-0F8F82?style=for-the-badge)](../../releases/latest)
[![Manuals](https://img.shields.io/badge/manuals-24%20%C2%B7%20~800%20pages-D65F0E?style=for-the-badge)](https://whussain2.github.io/pnuraMM/)
[![Licence](https://img.shields.io/badge/licence-free%20for%20everyone-5E6670?style=for-the-badge)](LICENSE)

**[Get it, free](#-get-pnuramm-in-three-steps)** ·
**[See it](#-see-what-it-does)** ·
**[Your model in plain words](#%EF%B8%8F-your-model-in-plain-words)** ·
**[Why switch](#-why-switch)** ·
**[How fast](#-how-fast)** ·
**[Learn it](#-learning-paths)** ·
**[Manuals and site](https://whussain2.github.io/pnuraMM/)**

</div>

---

A field trial, a series of environments, a genotyped population: every breeding decision rests on a mixed model,
and the tools for it are either expensive, slow, or written in a syntax that hides the model. **pnuraMM fits the
models plant breeders and agronomists use every day, from one plot to a hundred thousand, writes them in plain
words, and shows you how it knows the answer is right.**

<table>
<tr>
<td width="33%" valign="top">

### 🗣️ Readable models
One call, one line per term, each line a sentence: `effect(line, across = env, pattern = "factor", kin = G)`.
No formulas to decode. `pn_syntax()` prints the model behind every shortcut.

</td>
<td width="33%" valign="top">

### ⚡ Three engines, chosen for you
A **compiled sparse engine** for large trials, a dense engine for the most detailed models, an **iterative
engine** for hundreds of thousands of crosses. 100,000 records with genotype, G×E and block effects: **5.5
seconds** on a two-core machine.

</td>
<td width="33%" valign="top">

### ✅ Checked, side by side
Every manual runs its code and checks its numbers when it is built. The same analyses are run in **ASReml-R,
sommer, lme4 and nlme** next to pnuraMM, with the results compared.

</td>
</tr>
<tr>
<td valign="top">

### 🧬 Genetics built in
Genomic, pedigree and single-step relationships, GBLUP and its variants, cross-validation, genome scans
(single marker, stepwise, FarmCPU, BLINK, by environment), **haplotypes and founder alleles**, local breeding
values, hybrids (GCA and SCA).

</td>
<td valign="top">

### 🌾 Every kind of trait and trial
Spatial fields (AR1 × AR1, smooth surfaces), multi-environment trials with **19 covariance patterns** including
factor analytic, repeated measures, several traits together, binary, count, zero-inflated, ordinal, censored and
survival traits.

</td>
<td valign="top">

### 🔒 Private by design
Runs **offline** on your computer and sends nothing anywhere: not your data, not your results, not your key.
Free for everyone, including companies, with a personal key.

</td>
</tr>
</table>

---

## 🚀 Get pnuraMM in three steps

pnuraMM is **free for everyone**, including companies. You need a personal licence key: ask for it first, because
it arrives by email (usually within two working days), and install the package meanwhile.

```mermaid
flowchart LR
    A["✉️ 1. Request your key<br/><i>email research@plantnura.com</i>"] --> B["📦 2. Install the package<br/><i>from Releases, 2 minutes</i>"]
    B --> C["🔑 3. Activate the key<br/><i>once, in R</i>"]
    C --> D["🌱 Your first model"]
    style A fill:#F3EEFA,stroke:#4A2A85,color:#1F2328
    style B fill:#E7F6F4,stroke:#0F8F82,color:#1F2328
    style C fill:#FDF0E7,stroke:#D65F0E,color:#1F2328
    style D fill:#4A2A85,stroke:#4A2A85,color:#FFFFFF
```

### ✉️ Step 1. Request your free key

Send an email to **[research@plantnura.com](mailto:research@plantnura.com?subject=pnuraMM%20licence%20key%20request&body=Name%3A%0AEmail%3A%0AOrganisation%3A%0ACountry%3A%0AIntended%20use%3A%0A%0AI%20accept%20the%20pnuraMM%20licence%20terms.)** (the link opens a ready-made email) with:

```text
Subject: pnuraMM licence key request

Name:
Email:
Organisation:         (company, institute, university, or "individual")
Country:
Intended use:         (crop and kind of analysis, one or two sentences)

I accept the pnuraMM licence terms.
```

You receive your personal key, a line starting with `PMM1.`, by email. [How keys work →](https://whussain2.github.io/pnuraMM/manuals/getting-started.html#your-licence-key)

### 📦 Step 2. Install the package

Download the file for your computer from **[Releases](../../releases/latest)** (no compiler needed):

| Your computer | File |
|:--|:--|
| 🪟 Windows (64-bit) | `pnuraMM_<version>.zip` |
| 🍎 macOS, Apple silicon (M1 and later) | `pnuraMM_<version>_macos-arm64.tgz` |
| 🍏 macOS, Intel | `pnuraMM_<version>_macos-x86_64.tgz` |
| 🐧 Linux (x86-64) | `pnuraMM_<version>_R_x86_64-pc-linux-gnu.tar.gz` |

```r
install.packages(c("ggplot2", "rlang"))                                           # once
install.packages("~/Downloads/pnuraMM_<version>_macos-arm64.tgz", repos = NULL)    # the file you downloaded
```

### 🔑 Step 3. Activate the key, then fit your first model

```r
library(pnuraMM)
pn_licence("PMM1....")              # paste the whole key from the email, once per computer
pn_licence()                        # shows who the key is for and until when

d <- subset(pn_example("drought"), environment == "Env1")      # an IRRI rainfed rice trial
m <- pnura(data = d, trait = yield, fixed = list(rep),
           random = list(genotype = effect(genotype), block = effect(cross(rep, block))),
           error  = field(row = row, col = col))
m                                     # the model in plain words, with its estimates
pn_plot(m, "field")                   # a journal-ready ggplot2 figure
```

Step by step, with every message explained: **[Getting started](https://whussain2.github.io/pnuraMM/manuals/getting-started.html)**.

---

## 🔭 See what it does

<table>
<tr>
<td colspan="2" align="center">
<img src="assets/field.png" alt="Spatial field residuals" width="92%"/>
<br/><sub><b>Spatial field.</b> The residuals of a rainfed rice trial (IRRI) on the field map, row by column: the
patches are the field trend that the AR1 × AR1 model takes out of the variety comparisons. <code>pn_plot(m, "field")</code></sub>
</td>
</tr>
<tr>
<td width="50%" valign="top" align="center">
<img src="assets/gxe.png" alt="Genetic correlations between 18 environments" width="100%"/>
<br/><sub><b>G × E.</b> Genetic correlations between 18 environments from a factor-analytic model: two groups of
sites rank the lines differently. <code>pn_plot(m, "correlation")</code></sub>
</td>
<td width="50%" valign="top" align="center">
<img src="assets/fa_performance.png" alt="Overall performance against stability" width="100%"/>
<br/><sub><b>Which lines to release?</b> Overall performance against stability from the same model: the best lines
that are also stable, named. <code>pn_plot(pn_fa(m), "performance")</code></sub>
</td>
</tr>
<tr>
<td colspan="2" align="center">
<img src="assets/manhattan.png" alt="Genome scan of flowering time in elite rice" width="92%"/>
<br/><sub><b>Genome scan.</b> Days to flowering in 370 elite rice lines, scanned from the fitted mixed model, with
the genomic relationships in it. <code>pn_plot(pn_gwas(m, markers, map))</code></sub>
</td>
</tr>
<tr>
<td colspan="2" align="center">
<img src="assets/local_gebv.png" alt="Local breeding values along the genome" width="92%"/>
<br/><sub><b>Where are my lines good?</b> How much each haplotype block of a MAGIC population adds to the
differences between lines: the blocks to select on, and the parents that carry the best of them.
<code>pn_plot(pn_local_gebv(...))</code></sub>
</td>
</tr>
</table>

---

## 🗣️ Your model in plain words

```r
m <- pnura(
  data  = met,
  trait = yield,

  fixed = list(
    site,                           # site means
    cross(site, rep)                # a rep effect in each site
  ),

  random = list(
    additive = effect(line,  across = site, pattern = "factor", rank = 1, kin = G),
    block    = effect(block, within = c(site, rep))
  ),

  error = units(by = site)          # an error variance for each site
)

pn_get(m, "varcomp")                # variance parameters with standard errors
pn_get(m, "blup", term = "additive")    # predictions, standard errors, reliabilities
pn_means(m, of = line, across = site)   # predicted means of every line in every site
```

Three words carry it: **`across`** (correlated across sites, traits or times; `pattern` says how), **`within`**
(nested, with a variance for each level) and **`kin`** (a relationship matrix: or give `markers =`, `pedigree =`).
Not sure how to write yours? The **[model builder](https://whussain2.github.io/pnuraMM/builder.html)** writes the
call from a few questions about your trial, in your browser.

---

## 🔁 Why switch?

The mixed models are the same in every package. What differs is what comes around them.

| | **pnuraMM** | ASReml-R | sommer | lme4 / nlme |
|:--|:-:|:-:|:-:|:-:|
| Field (AR1 × AR1) and factor-analytic models | ✅ | ✅ | ✅ | – |
| Relationship matrices from markers and pedigrees | ✅ | ✅ | ✅ | – |
| Binary and count traits | PQL and Laplace | PQL | PQL and Laplace | Laplace and quadrature |
| Field model and factor-analytic rank chosen for you, with the reason | ✅ | – | – | – |
| Genome scans: single marker, stepwise, FarmCPU, BLINK, by environment, several traits | ✅ | – | single marker | – |
| Haplotypes, founder alleles, haplotype by environment, local breeding values | ✅ | – | – | – |
| Cross-validation and comparison of prediction methods | ✅ | – | – | – |
| Omics kernels, pathways, mediation | ✅ | – | – | – |
| Censored and time-to-event traits with random effects | ✅ | – | – | – |
| Selection indices, economic optima, risk of a variety | ✅ | – | – | – |
| Journal-ready figures and one-call reports | ✅ | – | – | – |
| Licence | **free**, personal key | commercial | open source (GPL-3) | open source (GPL) |

Coming from one of them? **[Find your model](https://whussain2.github.io/pnuraMM/manuals/crosswalk.html)**, then
see the same analysis run in both: [ASReml-R](https://whussain2.github.io/pnuraMM/manuals/versus-asreml.html) ·
[sommer](https://whussain2.github.io/pnuraMM/manuals/versus-sommer.html) ·
[lme4 and nlme](https://whussain2.github.io/pnuraMM/manuals/versus-lme4-nlme.html).

---

## ⏱️ How fast?

The same simulated data fitted by pnuraMM 1.0.0 and ASReml-R 4.2 on one laptop (MacBook Air, Apple M-series, R 4.6.1),
with the estimates compared:

<div align="center">
<img src="assets/speed.png" alt="Time to fit: pnuraMM against ASReml-R" width="92%"/>
</div>

Where both packages finished, they agree (same estimates; for the hybrids, fitted by pnuraMM's iterative engine, the
SCA variance within 0.2%), except on the spatial trials, where **pnuraMM reaches a higher likelihood**. ASReml-R did not finish six problems: trial series of 30 and 50
environments (singularities in its average information matrix; pnuraMM: 0.7 and 3.3 seconds), a 30,000-plot trial and
a genomic model of 10,000 individuals (not enough room in its 2 GB workspace; pnuraMM: 17 minutes and 64 seconds), and
two pedigree models. ASReml-R was faster on one: the smallest factor-analytic model (0.3 against 0.7 seconds), where
pnuraMM fits from two starting points to avoid stopping at a local maximum. Every problem, size and result is in the
**[Benchmarks and validation](https://whussain2.github.io/pnuraMM/manuals/evidence.html)** manual.

---

## 🎓 Learning paths

Twenty-four manuals, each starting from the questions you ask, with the code, its output explained, the
mistakes to avoid and exercises with solutions. Every number in them was produced by the code shown.

```mermaid
flowchart LR
    S["🚀 Getting started"] --> B["🧑‍🌾 Plant breeder"]
    S --> G["🧬 Quantitative geneticist"]
    S --> A["🌱 Agronomist"]
    S --> W["🔁 Coming from another package"]
    style S fill:#4A2A85,color:#FFFFFF,stroke:#4A2A85
    style B fill:#E7F6F4,stroke:#0F8F82,color:#1F2328
    style G fill:#F3EEFA,stroke:#4A2A85,color:#1F2328
    style A fill:#FDF0E7,stroke:#D65F0E,color:#1F2328
    style W fill:#EEF1F4,stroke:#5E6670,color:#1F2328
```

| You are... | Your path |
|:--|:--|
| 🧑‍🌾 **A plant breeder** | [Single trials](https://whussain2.github.io/pnuraMM/manuals/single-trials.html) → [Spatial](https://whussain2.github.io/pnuraMM/manuals/spatial.html) → [Many environments and G × E](https://whussain2.github.io/pnuraMM/manuals/met-gxe.html) → [Genomic prediction](https://whussain2.github.io/pnuraMM/manuals/genomic-prediction.html) → [Haplotypes](https://whussain2.github.io/pnuraMM/manuals/haplotypes.html) → [Omics](https://whussain2.github.io/pnuraMM/manuals/omics.html) → [Results and figures](https://whussain2.github.io/pnuraMM/manuals/results-figures.html) |
| 🧬 **A quantitative geneticist** | [Genomic prediction](https://whussain2.github.io/pnuraMM/manuals/genomic-prediction.html) → [Association mapping](https://whussain2.github.io/pnuraMM/manuals/gwas.html) → [Haplotypes](https://whussain2.github.io/pnuraMM/manuals/haplotypes.html) → [Several traits](https://whussain2.github.io/pnuraMM/manuals/several-traits.html) → [Omics](https://whussain2.github.io/pnuraMM/manuals/omics.html) → [Big data and speed](https://whussain2.github.io/pnuraMM/manuals/big-data.html) |
| 🌱 **An agronomist** | [Single trials](https://whussain2.github.io/pnuraMM/manuals/single-trials.html) → [Spatial](https://whussain2.github.io/pnuraMM/manuals/spatial.html) → [Agronomy and economics](https://whussain2.github.io/pnuraMM/manuals/agronomy-economics.html) → [Longitudinal data](https://whussain2.github.io/pnuraMM/manuals/longitudinal.html) → [Non-normal traits](https://whussain2.github.io/pnuraMM/manuals/non-normal.html) |
| 🔁 **Coming from another package** | [Crosswalk](https://whussain2.github.io/pnuraMM/manuals/crosswalk.html) → [vs ASReml-R](https://whussain2.github.io/pnuraMM/manuals/versus-asreml.html) → [vs sommer](https://whussain2.github.io/pnuraMM/manuals/versus-sommer.html) → [vs lme4 and nlme](https://whussain2.github.io/pnuraMM/manuals/versus-lme4-nlme.html) → [Casebook](https://whussain2.github.io/pnuraMM/manuals/casebook.html) |

Every manual is also a PDF, and all of them come inside the package: `pn_docs("manuals")`.

---

## 🧭 What is your question?

| You want to know | Manual |
|:--|:--|
| Does my field have spatial trends, and which model should I use? | [Spatial variability in the field](https://whussain2.github.io/pnuraMM/manuals/spatial.html) |
| Which covariance across environments, and which varieties are stable? | [Many environments and G × E](https://whussain2.github.io/pnuraMM/manuals/met-gxe.html) |
| How do I predict untested lines, and how accurate is it? | [Genomic prediction](https://whussain2.github.io/pnuraMM/manuals/genomic-prediction.html) |
| Which genes control my trait, and where are they? | [Association mapping](https://whussain2.github.io/pnuraMM/manuals/gwas.html) |
| Which founder carries the best allele, and which parents combine the best blocks? | [Haplotypes](https://whussain2.github.io/pnuraMM/manuals/haplotypes.html) |
| How do I analyse counts with many zeros, or values below a detection limit? | [Non-normal traits](https://whussain2.github.io/pnuraMM/manuals/non-normal.html) |
| What is the economically optimal nitrogen rate? | [Agronomy and economics](https://whussain2.github.io/pnuraMM/manuals/agronomy-economics.html) |
| My data are large: will it run, and how long will it take? | [Big data and speed](https://whussain2.github.io/pnuraMM/manuals/big-data.html) |
| What does this message mean, and what do I do? | [Every message explained](https://whussain2.github.io/pnuraMM/manuals/messages.html) |

All the questions, with a search box: **[the site](https://whussain2.github.io/pnuraMM/#questions)**.

---

## 🔐 Licence, privacy and security

| | |
|:--|:--|
| **Licence** | The [pnuraMM Free Licence](LICENSE): **free of charge for everyone**, for any purpose including commercial breeding, with a personal key. Your data and your results are yours to use and publish. |
| **Privacy** | pnuraMM runs on your computer and sends **no data, no results and no usage information** anywhere; the key is checked offline. |
| **Security** | To report a vulnerability, follow [SECURITY.md](SECURITY.md) (privately, not in a public issue). |
| **Third-party software** | Listed in [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES). |
| **Reproducibility** | The source code is available to reviewers and collaborators on request: [REPRODUCIBILITY.md](REPRODUCIBILITY.md). |

Never post your licence key in an issue or anywhere public.

## 💬 Help

* **Questions and problems:** [open an issue](../../issues/new). Please don't attach confidential data or your key.
* **Keys and everything else:** [research@plantnura.com](mailto:research@plantnura.com).
* **What changed:** [CHANGELOG.md](CHANGELOG.md).

## 📝 Cite

`citation("pnuraMM")` in R, or the **"Cite this repository"** button on this page ([CITATION.cff](CITATION.cff)).

> Hussain W, PlantNura Consulting & Solutions (2026). *pnuraMM: Mixed Models for Crop Science.* R package version
> 1.0.0. https://whussain2.github.io/pnuraMM/

---

<div align="center">
<img src="assets/PlantNura.svg" alt="PlantNura" width="150"/>
<br/>
<sub>pnuraMM is developed by <b>PlantNura Consulting & Solutions</b>. © 2026 PlantNura Consulting & Solutions.</sub>
</div>
