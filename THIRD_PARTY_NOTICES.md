# Third-party notices / Licencje zależności

Original Modelownia 3D code is GPL-3.0-only. This does not replace the licenses of third-party components. Full notices obtained from the saved 1.3.5 source package (the same dependency versions are locked in 1.3.6) are in [licenses/](licenses/). The standalone HTML also embeds the original notices.

| Component | Version | License | Upstream source |
| --- | --- | --- | --- |
| Three.js | 0.188.0 | MIT | https://github.com/mrdoob/three.js |
| three-mesh-bvh | 0.10.1 | MIT | https://github.com/gkjohnson/three-mesh-bvh |
| fflate | 0.8.4 | MIT | https://github.com/101arrowz/fflate |
| lucide | 1.96.0 | ISC / MIT (some icons) | https://github.com/lucide-icons/lucide |
| manifold-3d | 4.0.0 | Apache-2.0 | https://github.com/elalish/manifold |
| cdt2d | 1.0.0 | MIT | https://github.com/mikolalysenko/cdt2d |

Transitive libraries binary-search-bounds, robust-in-sphere, robust-orientation, robust-scale, robust-subtract, robust-sum, two-product and two-sum are also covered by their respective MIT notices. Exact versions, npm tarball URLs and integrity checks are recorded in package-lock.json. esbuild (MIT) is a build tool, not a bundled runtime library.

Source distribution: publish the editable project and build scripts together with the release, retain all notices, and make the matching third-party source available under its original terms, particularly Manifold's WebAssembly source. Do not copy private signing keys.
