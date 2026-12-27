# speakershaha.github.io

Static GitHub Pages portfolio for signal processing, embedded verification, open-source contributions, and reproducible tooling.

## Site contents

- [Portfolio](https://speakershaha.github.io/) and [Chinese view](https://speakershaha.github.io/?lang=zh) with a waveform probe and interactive Welch comparison. The PSD preset [256 samples](https://speakershaha.github.io/?burst=256#study) is shareable.
- [When is 0° wrong?](https://speakershaha.github.io/lockin/) · [中文版](https://speakershaha.github.io/lockin/zh/) · [76-second video](assets/lockin/demo.mp4). Switch cases by clicking or using arrow keys. Select any window for its status.
- [Technical Engineering Report (EN)](https://speakershaha.github.io/case-study/) and [Chinese companion](https://speakershaha.github.io/case-study/zh/) covering the PSD benchmark and the Cortex-M4F verification of [robust-psd-c v0.2.0](https://github.com/speakershaha/robust-psd-c/releases/tag/v0.2.0).
- [CV](assets/cv/CV.pdf) · [中文简历](assets/cv/CV-zh.pdf)

## Replay provenance

The page shows saved results from [lockin-measurement-lab at 6478e35](https://github.com/speakershaha/lockin-measurement-lab/tree/6478e35a4c921aa62bab28dcd80d7f49428b82df). The host C receiver dequeues frames from an RTL simulation over a file bridge. Python compares the batch digest against the separate source record before displaying phase. The inputs are synthetic. No physical measurements or calibration are implied.

To regenerate the replay, run `python run.py "../new run"` from that source revision with its documented tools. In this website checkout, run `python tools/extract.py "path/to/new run"` with Python 3.10+. The extractor checks both C encodings and the single-bit counterexample before writing `assets/lockin/records.js`. The unchecked upstream readout uses the erased-flag control after verifying identical bus and receiver files. The home trace shows the first 128 samples of a separate normal window with a scaled cosine reference. The browser itself only replays the saved data.

AI-assisted development and testing. Independently reviewed and verified by the project author. AI assistance also covered the website, media and verification. The author's review does not imply third-party validation or a rerun of every test.

## Local preview

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if Python is installed through the launcher.

## Maintenance

- Keep project versions and measurement conditions aligned across `index.html`, both case-study pages, the [profile README](https://github.com/speakershaha/speakershaha), and the CV. Verify the linked release, build geometry, target and host measurements, numerical parity, and fault tests against the project evidence.
- Confirm upstream status before updating the contribution, profile or CV. Keep each language's one-page PDF at its existing URL.
- The PNGs under `assets/figures/` come from `robust-psd-bench`. Check captions, links, dimensions, and image descriptions when replacing them.
