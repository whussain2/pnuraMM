<!-- The README of the public pnuraMM repository. Kept in the private source repository under public/;
     tools/publish_public.R copies it, with the site and the release files, into the public repository. -->

<h1 align="center">pnuraMM</h1>
<p align="center"><b>Mixed models for crop science: from your question to a checked answer.</b><br>
Trials, fields, environments, genomes and time, in plain words, with its own fast engine.<br>
By <a href="https://plantnura.com">PlantNura Consulting &amp; Solutions</a>. Free for everyone with a personal licence key.</p>

<p align="center">
<a href="https://whussain2.github.io/pnuraMM/"><b>Manuals and site</b></a> &middot;
<a href="https://whussain2.github.io/pnuraMM/manuals/getting-started.html">Install and key</a> &middot;
<a href="https://whussain2.github.io/pnuraMM/#questions">Find your question</a> &middot;
<a href="https://whussain2.github.io/pnuraMM/builder.html">Model builder</a> &middot;
<a href="../../releases">Download</a> &middot;
<a href="CHANGELOG.md">What is new</a>
</p>

---

## Start in three steps

**1. Install.** Download the file for your computer from [Releases](../../releases), then in R:

```r
install.packages(c("ggplot2", "rlang"))                          # once
install.packages("~/Downloads/pnuraMM_<version>_macos-arm64.tgz", repos = NULL)   # your file
```

| Your computer | File |
|:--|:--|
| Windows (64-bit) | `pnuraMM_<version>.zip` |
| macOS, Apple silicon | `pnuraMM_<version>_macos-arm64.tgz` |
| macOS, Intel | `pnuraMM_<version>_macos-x86_64.tgz` |
| Linux (x86-64) | `pnuraMM_<version>_R_x86_64-pc-linux-gnu.tar.gz` |

**2. Request your free key** and activate it once:

```r
library(pnuraMM)
pn_licence_request(name = "Your Name", email = "you@example.org", organisation = "Your Institute",
                   country = "Your Country", use = "What you will analyse")
pn_licence("PMM1....")        # when the key arrives
```

**3. Fit a model.** One call, one line per term:

```r
d <- subset(pn_example("drought"), environment == "Env1")      # IRRI rainfed rice trial
m <- pnura(data = d, trait = yield, fixed = list(rep),
           random = list(genotype = effect(genotype), block = effect(cross(rep, block))),
           error  = field(row = row, col = col))
m                                    # the model in plain words, with its estimates
pn_plot(m, "field")                  # a ggplot2 figure, ready for a journal with pn_save()
```

## Find your question

The manuals start from what you want to know. A few of the questions they answer:

| You want to know | Manual |
|:--|:--|
| Does my field have spatial trends, and which model should I use? | Spatial variability in the field |
| Which covariance across environments, and which varieties are stable? | Many environments and G x E |
| How do I predict untested lines, and how accurate is it? | Genomic prediction |
| Where in the genome are the differences between my best lines? | Haplotypes |
| Which genes control my trait, and where are they? | Association mapping |
| How do I analyse counts with many zeros, or values below a detection limit? | Non-normal traits |
| What is the economically optimal nitrogen rate? | Agronomy and economics |
| I know a model from another package: how do I write it here? | Coming from another package |

All the questions, with a search box, are on the **[site](https://whussain2.github.io/pnuraMM/#questions)**;
learning paths for breeders, geneticists, agronomists and users of other packages are
[there too](https://whussain2.github.io/pnuraMM/#paths). Not sure how to write your model? The
**[model builder](https://whussain2.github.io/pnuraMM/builder.html)** writes the `pnura()` call from a few
choices about your trial, in your browser, with your column names.

## Every number is checked

Each manual runs its own code when it is built and checks the numbers it states. Its last box lists every
check and the pnuraMM version it was built with. The evidence manual gives every claim with its test, data,
script, versions and computer, and states pnuraMM's limits.

## Privacy

pnuraMM works offline and sends nothing anywhere: not your data, not your results, not your key. The key is
checked on your computer.

## Help, citation and licence

- **Questions and problems:** open an issue in this repository (please never paste your licence key).
- **Security:** see [SECURITY.md](SECURITY.md).
- **Cite:** see [CITATION.cff](CITATION.cff), or `citation("pnuraMM")` in R.
- **Licence:** pnuraMM is free to use under the pnuraMM Free Licence ([LICENSE](LICENSE)); components of
  other authors are listed in [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES).
- **Source code:** available to reviewers and collaborators on request; see [REPRODUCIBILITY.md](REPRODUCIBILITY.md).
