# Modelownia 3D

[Polski](README.md) · [Installation](docs/INSTALL.md) · [Build guide](docs/BUILD.md) · [Changelog](CHANGELOG.md)

Modelownia 3D is an offline, Polish-language mesh editor for 3D printing. It helps prepare separate printable parts, assembly joints and colored meshes for a slicer. Current release: **1.3.6** (25 December 2026).

## Features

- Import STL, OBJ and 3MF; save editable .modelownia projects.
- Cut meshes with a plane, freehand line, 3D surface points or primitive solids.
- Generate matching assembly pins and blind sockets with configurable clearance, dimensions and minimum wall thickness; place pins automatically or manually for supported cuts.
- Scale models and inspect model/selected-part X/Y/Z dimensions in millimeters.
- Optimize meshes, paint triangles and assign part colors.
- Undo/redo, exploded view and STL / colored 3MF export.

## Download and run

Find the following assets in this repository's **Releases** section (tag `v1.3.6`).

| Platform | File | Launch |
| --- | --- | --- |
| Windows 10/11 x64 | `Modelownia3D_Windows_x64_1.3.6.zip` | Extract all files, launch the EXE or open the HTML. |
| Android 10+ | `Modelownia3D_Android_1.3.6.apk` | Install the APK from the trusted release. |
| Browser | `Modelownia3D_Przegladarka_1.3.6.html` | Open the local standalone HTML in a modern browser. |

JavaScript and WebGL 2 are required; Android also needs an up-to-date System WebView. This is a mesh editor, not a slicer or G-code generator.

## Build from source

The repository includes editable HTML/CSS/JavaScript, pinned npm dependencies, Android Java source and the Windows x64 launcher source.
```bash
npm ci
npm run build
npm test
```
The standalone HTML is generated at `dist/index.html`. See [the build guide](docs/BUILD.md).

Boolean operations require valid mesh topology. Open meshes, self-intersections and non-separating contours may need repair. Inspect exported parts in a slicer before printing. See the [installation and usage guide](docs/INSTALL.md).

## License

Copyright © 2026 Tomasz Piskorz. Original project code is licensed under **GNU GPL v3.0 only**; see [LICENSE](LICENSE). Third-party libraries retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
