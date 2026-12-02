# Reproducibility

## The manuals reproduce themselves

Every manual on the site is built by running its code from scratch with the released pnuraMM. Each one checks
the numbers it states while it is built; the build stops if any check fails. The box at the end of each
manual gives the pnuraMM and R versions, the date and every check that passed.

## Your own analyses

- A fitted model records the pnuraMM version and your licence ID (never the key), so a result can be traced
  to the version that made it.
- Results do not depend on random numbers unless a function says so (cross-validation, simulation, Monte
  Carlo REML); those functions take a `seed`.
- `pn_report()` writes a report of an analysis with the calls, the versions and the results.

## Source code

pnuraMM is distributed as ready-made packages for Windows, macOS and Linux. The source code is kept in a
private repository. Reviewers of a paper that uses pnuraMM, and research collaborators, can ask for read
access to the source of a given release: email **waseemhussain@plantnura.com** with the manuscript or project
and the release you need.

## Benchmarks

The scripts, data and computers behind every timing and every comparison are given in the evidence manual,
with the versions of every package used.
