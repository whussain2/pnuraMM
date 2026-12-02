# Security

## Reporting a problem

If you find a security problem in pnuraMM (for example a way to run code through a data file, or a weakness
in how licence keys are checked), please email **waseemhussain@plantnura.com** with the subject
"pnuraMM security" rather than opening a public issue. We reply within five working days and credit you in
the changelog if you wish.

## Your licence key

- Your key is personal. Never paste it into an issue, a forum post, a script you publish or a repository.
- If it has leaked, email us: we withdraw it (it is listed as revoked in the next release) and send a new one.

## What pnuraMM does on your computer

- It reads the data you give it and writes only the files you ask for (figures, reports, saved models).
- It makes no network connections, except functions that read a database or a URL you name yourself.
- The licence key is checked offline, from its signature; nothing is sent to PlantNura.

## Release files

Each release lists the SHA-256 checksum of every file. To check a download:

```sh
shasum -a 256 pnuraMM_<version>_macos-arm64.tgz        # macOS and Linux
certutil -hashfile pnuraMM_<version>.zip SHA256        # Windows
```

and compare with `SHA256SUMS.txt` on the release page.
