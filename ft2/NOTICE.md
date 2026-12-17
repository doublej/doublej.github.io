# Fasttracker II, as vendored here

[ft2-clone](https://github.com/8bitbubsy/ft2-clone) by Olav "8bitbubsy" Sørensen,
built for the web by the [ronaegis/ft2-clone-wasm](https://github.com/ronaegis/ft2-clone-wasm)
fork. Unmodified: these are the files that fork's CI built and published to
https://ronaegis.github.io/ft2-clone-wasm/.

| file | SHA-256 |
| --- | --- |
| `ft2-wasm.wasm` | `60cf5c17715e633ccd8f062ff8ab586c3a2f1092f41e641781d56cc124a13207` |
| `ft2-wasm.js` | `21e4b6f3a45cb6024361dbfaf121a83b5cb93c66bc79138258714b6575c79f68` |

- Built by the fork's "WASM build" workflow from commit
  [`8502c69229eeda7354ed474aef87b055f33daee7`](https://github.com/ronaegis/ft2-clone-wasm/tree/8502c69229eeda7354ed474aef87b055f33daee7)
  (run of 2026-10-09; the Pages files carry that run's timestamp).
- Code: BSD 3-clause, see [`LICENSE`](./LICENSE).
- Graphics, except a few bitmaps: by Magnus "Vogue" Högdahl, under
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), see
  [`LICENSE-graphics`](./LICENSE-graphics). Shown here unchanged, on a
  non-commercial personal site.
- `host.html` is ours: the frame the module runs in, see `src/lib/ft2/engine.ts`.

No songs are shipped. The one the window opens with is fetched by the visitor's
browser from its archive at the moment it is played.
