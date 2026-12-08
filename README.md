# speakershaha.github.io

Static GitHub Pages portfolio. Serve the repository root with no build step.

## Local preview

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:8000/). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if Python is installed through the launcher.

## Maintenance

- **Display name.** Edit the hero `h1` in `index.html`. The header brand is the GitHub handle.
- **C99 release.** The `robust-psd-c` project card and profile README document the public `v0.1.0` release. When updating them, verify the release tag and CMake/CTest workflow, then check the memory, golden parity, software-only fault harness, and host timing figures against the release README. Keep the hardware, compiler, build geometry, and record count with the measurements.
- **CV.** Place the PDF at `assets/cv/CV.pdf`. Update both links marked `CV LINK` in `index.html` to point to that file, and update the profile README link to point to the published PDF.
- **Upstream PRs.** Find `FUTURE UPSTREAM PR` in `index.html` and add a list item with the verified contribution title and public PR URL. Add the corresponding Markdown entry to the profile README.
- **Figures.** The PNGs in `assets/figures/` are verbatim copies from `robust-psd-bench`. When updating them, check the captions, source links, dimensions, and image descriptions against the new files.
