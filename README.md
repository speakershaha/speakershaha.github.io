# speakershaha.github.io

Static GitHub Pages portfolio for signal processing, embedded verification, open-source contributions, and reproducible tooling.

## Site contents

- [Portfolio](https://speakershaha.github.io/) with featured projects, upstream pull requests, technical stack, and contact information.
- [Technical Engineering Report (EN)](https://speakershaha.github.io/case-study/) and [Chinese companion](https://speakershaha.github.io/case-study/zh/) covering the PSD benchmark and the Cortex-M4F verification of [robust-psd-c v0.2.0](https://github.com/speakershaha/robust-psd-c/releases/tag/v0.2.0).
- [Public CV](https://speakershaha.github.io/assets/cv/CV.pdf) at `assets/cv/CV.pdf`.

## Local preview

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if Python is installed through the launcher.

## Maintenance

- Keep project versions and measurement conditions aligned across `index.html`, both case-study pages, the [profile README](https://github.com/speakershaha/speakershaha), and the CV. Verify the linked release, build geometry, target and host measurements, numerical parity, and fault tests against the project evidence.
- Update the upstream pull request lists in the homepage, profile, and CV together. Verify titles, URLs, and current review information upstream.
- Publish the one-page CV at `assets/cv/CV.pdf` after checking its text and public contact links. The homepage, both reports, and the profile link to this file.
- The PNGs under `assets/figures/` come from `robust-psd-bench`. Check captions, links, dimensions, and image descriptions when replacing them.
