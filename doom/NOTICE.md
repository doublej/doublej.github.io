# Doom, as vendored here

An Emscripten build of [cloudflare/doom-wasm](https://github.com/cloudflare/doom-wasm)
— a Chocolate Doom port with SDL2, SDL_mixer and SDL_net — replacing the earlier
`doom-v0.1.0.wasm`, which had been compiled with sound stripped out.

## The binary

| file | SHA-256 |
| --- | --- |
| `websockets-doom.wasm` | `8ab7a07654ce9448c1d07728dc24c7ac53cae133d371ce65c9ca17e917a1f00f` |
| `websockets-doom.js` | `7bdf4199b517a0fdd440544e3b7f734780ceb665bc47bc5313f7c09b2749c38e` |

- License: GPL-2.0, see [`LICENSE`](./LICENSE) in this folder.
- Corresponding source: `cloudflare/doom-wasm` at commit
  [`65e0d3ae2ffa604155eebd96ed40da6567bd08f4`](https://github.com/cloudflare/doom-wasm/tree/65e0d3ae2ffa604155eebd96ed40da6567bd08f4),
  plus [`doom-wasm.patch`](./doom-wasm.patch) in this folder, which is the whole
  of the modification. It does two things: it brings the link flags up to a
  current Emscripten (the old `EXTRA_EXPORTED_RUNTIME_METHODS` spelling is no
  longer accepted) and asks for an ES module rather than a global, and it makes
  `OPL_Delay` yield instead of waiting on a condition variable — the callback
  that would signal it runs on the audio callback, which in a build without
  threads is the same thread that is waiting, so upstream's music init
  deadlocks on the web and upstream's own demo page passes `-nomusic` to
  avoid it. With the patch the OPL music works.
- Built with emsdk `4.0.16` (`releases-f04ea239d533260dd1db760dd2d668d5f9a88d6b`):

  ```
  git clone https://github.com/cloudflare/doom-wasm && cd doom-wasm
  git checkout 65e0d3ae2ffa604155eebd96ed40da6567bd08f4
  git apply /path/to/doom-wasm.patch
  emconfigure autoreconf -fiv
  CFLAGS="-g0" emconfigure ./configure --host=none-none-none
  emmake make -C textscreen; emmake make -C opl; emmake make -C pcsound
  emmake make -C data; emmake make -C src
  # -> src/websockets-doom.js, src/websockets-doom.wasm
  ```

  (The per-directory `make` is because the `examples` targets in `textscreen`
  and `opl` link to `.html`, which `MODULARIZE` refuses. They are demos, not
  part of the game.)

## The WAD

`doom1.wad` is the Doom Shareware IWAD, version 1.9, unmodified:

- MD5: `f0cefca49926d00903cf57551d901abe`
  ([the checksum id's shareware IWAD is known by](https://doomwiki.org/wiki/DOOM1.WAD))
- SHA-256: `1d7d43be501e67d927e415e0b8f3e29c3bf33075e859721816f652a526cac771`
- id Software has distributed it free of charge, unmodified, since 1993 — see
  [the Doom wiki](https://doomwiki.org/wiki/Shareware_Doom) for its own terms.
  It is shareware, not GPL: the licence above covers the engine, not this file.

## Ours

`default.cfg` is written here rather than taken from upstream. The three lines
that matter: `force_software_renderer 1`, so SDL draws through a 2D canvas the
CRT painter can copy rather than a WebGL one that is empty after compositing;
`use_mouse 0`, because SDL listens for the mouse on the whole document and the
desk has windows to drag; and `window_width`/`window_height` at 640x400, the
size of the window on the desk.

`src/lib/doom/engine.ts` in this repo is the wiring: it hands SDL the page's
one AudioContext so the game lands on the same master gain as everything else.

`host.html` is ours too, and is the page the module actually runs in. It is
here because this build cannot be paused - it re-arms its own main loop out of
Asyncify every frame - so the only way to stop a game is to take its frame off
the desk and let the browser collect the realm. The canvas it draws on belongs
to the window outside, and is handed in.
