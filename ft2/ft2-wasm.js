// This code implements the `-sMODULARIZE` settings by taking the generated
// JS program code (INNER_JS_CODE) and wrapping it in a factory function.

// Single threaded MINIMAL_RUNTIME programs do not need access to
// document.currentScript, so a simple export declaration is enough.
var createFT2Module = (() => {
  // When MODULARIZE this JS may be executed later,
  // after document.currentScript is gone, so we save it.
  // In EXPORT_ES6 mode we can just use 'import.meta.url'.
  var _scriptName = globalThis.document?.currentScript?.src;
  return async function(moduleArg = {}) {
    var moduleRtn;

var h = moduleArg, aa = !!globalThis.window, ba = !!globalThis.WorkerGlobalScope, ca = globalThis.process?.versions?.node && "renderer" != globalThis.process?.type, da = "./this.program", ea = (a, b) => {
  throw b;
};
"undefined" != typeof __filename ? _scriptName = __filename : ba && (_scriptName = self.location.href);
var fa = "", ha, ia;
if (ca) {
  var fs = require("node:fs");
  fa = __dirname + "/";
  ia = a => {
    a = la(a) ? new URL(a) : a;
    return fs.readFileSync(a);
  };
  ha = async a => {
    a = la(a) ? new URL(a) : a;
    return fs.readFileSync(a, void 0);
  };
  1 < process.argv.length && (da = process.argv[1].replace(/\\/g, "/"));
  process.argv.slice(2);
  ea = (a, b) => {
    process.exitCode = a;
    throw b;
  };
} else if (aa || ba) {
  try {
    fa = (new URL(".", _scriptName)).href;
  } catch {
  }
  ba && (ia = a => {
    var b = new XMLHttpRequest();
    b.open("GET", a, !1);
    b.responseType = "arraybuffer";
    b.send(null);
    return new Uint8Array(b.response);
  });
  ha = async a => {
    if (la(a)) {
      return new Promise((c, d) => {
        var e = new XMLHttpRequest();
        e.open("GET", a, !0);
        e.responseType = "arraybuffer";
        e.onload = () => {
          200 == e.status || 0 == e.status && e.response ? c(e.response) : d(e.status);
        };
        e.onerror = d;
        e.send(null);
      });
    }
    var b = await fetch(a, {credentials:"same-origin"});
    if (b.ok) {
      return b.arrayBuffer();
    }
    throw Error(b.status + " : " + b.url);
  };
}
var ma = console.log.bind(console), l = console.error.bind(console), na, oa = !1, pa, la = a => a.startsWith("file://"), qa, sa, m, q, ta, ua, r, v, x, y, z, va = !1;
function wa() {
  var a = xa.buffer;
  m = new Int8Array(a);
  ta = new Int16Array(a);
  q = new Uint8Array(a);
  ua = new Uint16Array(a);
  r = new Int32Array(a);
  v = new Uint32Array(a);
  x = new Float32Array(a);
  y = new Float64Array(a);
  z = new BigInt64Array(a);
  new BigUint64Array(a);
}
function A(a) {
  h.onAbort?.(a);
  a = "Aborted(" + a + ")";
  l(a);
  oa = !0;
  a = new WebAssembly.RuntimeError(a + ". Build with -sASSERTIONS for more info.");
  sa?.(a);
  throw a;
}
var ya;
async function za(a) {
  if (!na) {
    try {
      var b = await ha(a);
      return new Uint8Array(b);
    } catch {
    }
  }
  if (a == ya && na) {
    a = new Uint8Array(na);
  } else {
    if (ia) {
      a = ia(a);
    } else {
      throw "both async and sync fetching of the wasm failed";
    }
  }
  return a;
}
async function Aa(a, b) {
  try {
    var c = await za(a);
    return await WebAssembly.instantiate(c, b);
  } catch (d) {
    l(`failed to asynchronously prepare wasm: ${d}`), A(d);
  }
}
async function Ba(a) {
  var b = ya;
  if (!na && !la(b) && !ca) {
    try {
      var c = fetch(b, {credentials:"same-origin"});
      return await WebAssembly.instantiateStreaming(c, a);
    } catch (d) {
      l(`wasm streaming compile failed: ${d}`), l("falling back to ArrayBuffer instantiation");
    }
  }
  return Aa(b, a);
}
class Ca {
  name="ExitStatus";
  constructor(a) {
    this.message = `Program terminated with exit(${a})`;
    this.status = a;
  }
}
var Da = a => {
  for (; 0 < a.length;) {
    a.shift()(h);
  }
}, Ea = [], Fa = [], Ga = () => {
  var a = h.preRun.shift();
  Fa.push(a);
}, B = {}, Ha = (a, b = []) => {
  var c = "vp".replace(/p/g, "i");
  (0,B[c])(a, ...b);
}, Ia = !0;
function Ja(a, b) {
  var c = "float";
  c.endsWith("*") && (c = "*");
  switch(c) {
    case "i1":
      m[a] = b;
      break;
    case "i8":
      m[a] = b;
      break;
    case "i16":
      ta[a >> 1] = b;
      break;
    case "i32":
      r[a >> 2] = b;
      break;
    case "i64":
      z[a >> 3] = BigInt(b);
      break;
    case "float":
      x[a >> 2] = b;
      break;
    case "double":
      y[a >> 3] = b;
      break;
    case "*":
      v[a >> 2] = b;
      break;
    default:
      A(`invalid type for setValue: ${c}`);
  }
}
var Ka = globalThis.TextDecoder && new TextDecoder(), C = (a, b = 0, c) => {
  var d = b;
  for (c = d + c; a[d] && !(d >= c);) {
    ++d;
  }
  if (16 < d - b && a.buffer && Ka) {
    return Ka.decode(a.subarray(b, d));
  }
  for (c = ""; b < d;) {
    var e = a[b++];
    if (e & 128) {
      var f = a[b++] & 63;
      if (192 == (e & 224)) {
        c += String.fromCharCode((e & 31) << 6 | f);
      } else {
        var g = a[b++] & 63;
        e = 224 == (e & 240) ? (e & 15) << 12 | f << 6 | g : (e & 7) << 18 | f << 12 | g << 6 | a[b++] & 63;
        65536 > e ? c += String.fromCharCode(e) : (e -= 65536, c += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023));
      }
    } else {
      c += String.fromCharCode(e);
    }
  }
  return c;
}, La = (a, b) => {
  for (var c = 0, d = a.length - 1; 0 <= d; d--) {
    var e = a[d];
    "." === e ? a.splice(d, 1) : ".." === e ? (a.splice(d, 1), c++) : c && (a.splice(d, 1), c--);
  }
  if (b) {
    for (; c; c--) {
      a.unshift("..");
    }
  }
  return a;
}, Ma = a => {
  var b = "/" === a.charAt(0), c = "/" === a.slice(-1);
  (a = La(a.split("/").filter(d => !!d), !b).join("/")) || b || (a = ".");
  a && c && (a += "/");
  return (b ? "/" : "") + a;
}, Na = a => {
  var b = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1);
  a = b[0];
  b = b[1];
  if (!a && !b) {
    return ".";
  }
  b &&= b.slice(0, -1);
  return a + b;
}, Oa = a => a && a.match(/([^\/]+|\/)\/*$/)[1], Pa = (a, b) => Ma(a + "/" + b), Qa = () => {
  if (ca) {
    var a = require("node:crypto");
    return b => a.randomFillSync(b);
  }
  return b => crypto.getRandomValues(b);
}, Ra = a => {
  (Ra = Qa())(a);
}, Sa = (...a) => {
  for (var b = "", c = !1, d = a.length - 1; -1 <= d && !c; d--) {
    c = 0 <= d ? a[d] : D.cwd();
    if ("string" != typeof c) {
      throw new TypeError("Arguments to path.resolve must be strings");
    }
    if (!c) {
      return "";
    }
    b = c + "/" + b;
    c = "/" === c.charAt(0);
  }
  b = La(b.split("/").filter(e => !!e), !c).join("/");
  return (c ? "/" : "") + b || ".";
}, Ta = (a, b) => {
  function c(g) {
    for (var k = 0; k < g.length && "" === g[k]; k++) {
    }
    for (var n = g.length - 1; 0 <= n && "" === g[n]; n--) {
    }
    return k > n ? [] : g.slice(k, n - k + 1);
  }
  a = Sa(a).slice(1);
  b = Sa(b).slice(1);
  a = c(a.split("/"));
  b = c(b.split("/"));
  for (var d = Math.min(a.length, b.length), e = d, f = 0; f < d; f++) {
    if (a[f] !== b[f]) {
      e = f;
      break;
    }
  }
  d = [];
  for (f = e; f < a.length; f++) {
    d.push("..");
  }
  d = d.concat(b.slice(e));
  return d.join("/");
}, Ua = [], Va = a => {
  for (var b = 0, c = 0; c < a.length; ++c) {
    var d = a.charCodeAt(c);
    127 >= d ? b++ : 2047 >= d ? b += 2 : 55296 <= d && 57343 >= d ? (b += 4, ++c) : b += 3;
  }
  return b;
}, E = (a, b, c, d) => {
  if (!(0 < d)) {
    return 0;
  }
  var e = c;
  d = c + d - 1;
  for (var f = 0; f < a.length; ++f) {
    var g = a.codePointAt(f);
    if (127 >= g) {
      if (c >= d) {
        break;
      }
      b[c++] = g;
    } else if (2047 >= g) {
      if (c + 1 >= d) {
        break;
      }
      b[c++] = 192 | g >> 6;
      b[c++] = 128 | g & 63;
    } else if (65535 >= g) {
      if (c + 2 >= d) {
        break;
      }
      b[c++] = 224 | g >> 12;
      b[c++] = 128 | g >> 6 & 63;
      b[c++] = 128 | g & 63;
    } else {
      if (c + 3 >= d) {
        break;
      }
      b[c++] = 240 | g >> 18;
      b[c++] = 128 | g >> 12 & 63;
      b[c++] = 128 | g >> 6 & 63;
      b[c++] = 128 | g & 63;
      f++;
    }
  }
  b[c] = 0;
  return c - e;
}, Wa = a => {
  var b = Array(Va(a) + 1);
  a = E(a, b, 0, b.length);
  b.length = a;
  return b;
}, Xa = [];
function Ya(a, b) {
  Xa[a] = {input:[], output:[], nf:b};
  Za(a, $a);
}
var $a = {open(a) {
  var b = Xa[a.node.rdev];
  if (!b) {
    throw new D.Me(43);
  }
  a.tty = b;
  a.seekable = !1;
}, close(a) {
  a.tty.nf.fsync(a.tty);
}, fsync(a) {
  a.tty.nf.fsync(a.tty);
}, read(a, b, c, d) {
  if (!a.tty || !a.tty.nf.Fg) {
    throw new D.Me(60);
  }
  for (var e = 0, f = 0; f < d; f++) {
    try {
      var g = a.tty.nf.Fg(a.tty);
    } catch (k) {
      throw new D.Me(29);
    }
    if (void 0 === g && 0 === e) {
      throw new D.Me(6);
    }
    if (null === g || void 0 === g) {
      break;
    }
    e++;
    b[c + f] = g;
  }
  e && (a.node.atime = Date.now());
  return e;
}, write(a, b, c, d) {
  if (!a.tty || !a.tty.nf.ng) {
    throw new D.Me(60);
  }
  try {
    for (var e = 0; e < d; e++) {
      a.tty.nf.ng(a.tty, b[c + e]);
    }
  } catch (f) {
    throw new D.Me(29);
  }
  d && (a.node.mtime = a.node.ctime = Date.now());
  return e;
}}, ab = {Fg() {
  a: {
    if (!Ua.length) {
      var a = null;
      if (ca) {
        var b = Buffer.alloc(256), c = 0, d = process.stdin.fd;
        try {
          c = fs.readSync(d, b, 0, 256);
        } catch (e) {
          if (e.toString().includes("EOF")) {
            c = 0;
          } else {
            throw e;
          }
        }
        0 < c && (a = b.slice(0, c).toString("utf-8"));
      } else {
        globalThis.window?.prompt && (a = window.prompt("Input: "), null !== a && (a += "\n"));
      }
      if (!a) {
        a = null;
        break a;
      }
      Ua = Wa(a);
    }
    a = Ua.shift();
  }
  return a;
}, ng(a, b) {
  null === b || 10 === b ? (ma(C(a.output)), a.output = []) : 0 != b && a.output.push(b);
}, fsync(a) {
  0 < a.output?.length && (ma(C(a.output)), a.output = []);
}, sh() {
  return {Uh:25856, Wh:5, Th:191, Vh:35387, Sh:[3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]};
}, th() {
  return 0;
}, uh() {
  return [24, 80];
}}, bb = {ng(a, b) {
  null === b || 10 === b ? (l(C(a.output)), a.output = []) : 0 != b && a.output.push(b);
}, fsync(a) {
  0 < a.output?.length && (l(C(a.output)), a.output = []);
}}, F = {kf:null, Qe() {
  return F.createNode(null, "/", 16895, 0);
}, createNode(a, b, c, d) {
  if (24576 === (c & 61440) || D.isFIFO(c)) {
    throw new D.Me(63);
  }
  F.kf || (F.kf = {dir:{node:{cf:F.Ne.cf, hf:F.Ne.hf, lookup:F.Ne.lookup, ef:F.Ne.ef, rename:F.Ne.rename, unlink:F.Ne.unlink, rmdir:F.Ne.rmdir, readdir:F.Ne.readdir, symlink:F.Ne.symlink}, stream:{Ve:F.Oe.Ve}}, file:{node:{cf:F.Ne.cf, hf:F.Ne.hf}, stream:{Ve:F.Oe.Ve, read:F.Oe.read, write:F.Oe.write, Af:F.Oe.Af, Gf:F.Oe.Gf}}, link:{node:{cf:F.Ne.cf, hf:F.Ne.hf, readlink:F.Ne.readlink}, stream:{}}, Ag:{node:{cf:F.Ne.cf, hf:F.Ne.hf}, stream:D.Wg}});
  c = D.createNode(a, b, c, d);
  I(c.mode) ? (c.Ne = F.kf.dir.node, c.Oe = F.kf.dir.stream, c.Pe = {}) : D.isFile(c.mode) ? (c.Ne = F.kf.file.node, c.Oe = F.kf.file.stream, c.Te = 0, c.Pe = null) : 40960 === (c.mode & 61440) ? (c.Ne = F.kf.link.node, c.Oe = F.kf.link.stream) : 8192 === (c.mode & 61440) && (c.Ne = F.kf.Ag.node, c.Oe = F.kf.Ag.stream);
  c.atime = c.mtime = c.ctime = Date.now();
  a && (a.Pe[b] = c, a.atime = a.mtime = a.ctime = c.atime);
  return c;
}, Ne:{cf(a) {
  var b = {};
  b.dev = 8192 === (a.mode & 61440) ? a.id : 1;
  b.ino = a.id;
  b.mode = a.mode;
  b.nlink = 1;
  b.uid = 0;
  b.gid = 0;
  b.rdev = a.rdev;
  I(a.mode) ? b.size = 4096 : D.isFile(a.mode) ? b.size = a.Te : 40960 === (a.mode & 61440) ? b.size = a.link.length : b.size = 0;
  b.atime = new Date(a.atime);
  b.mtime = new Date(a.mtime);
  b.ctime = new Date(a.ctime);
  b.blksize = 4096;
  b.blocks = Math.ceil(b.size / b.blksize);
  return b;
}, hf(a, b) {
  for (var c of ["mode", "atime", "mtime", "ctime"]) {
    null != b[c] && (a[c] = b[c]);
  }
  void 0 !== b.size && (b = b.size, a.Te != b && (0 == b ? (a.Pe = null, a.Te = 0) : (c = a.Pe, a.Pe = new Uint8Array(b), c && a.Pe.set(c.subarray(0, Math.min(b, a.Te))), a.Te = b)));
}, lookup() {
  F.$f || (F.$f = new D.Me(44), F.$f.stack = "<generic error, no stack>");
  throw F.$f;
}, ef(a, b, c, d) {
  return F.createNode(a, b, c, d);
}, rename(a, b, c) {
  try {
    var d = J(b, c);
  } catch (f) {
  }
  if (d) {
    if (I(a.mode)) {
      for (var e in d.Pe) {
        throw new D.Me(55);
      }
    }
    cb(d);
  }
  delete a.parent.Pe[a.name];
  b.Pe[c] = a;
  a.name = c;
  b.ctime = b.mtime = a.parent.ctime = a.parent.mtime = Date.now();
}, unlink(a, b) {
  delete a.Pe[b];
  a.ctime = a.mtime = Date.now();
}, rmdir(a, b) {
  var c = J(a, b), d;
  for (d in c.Pe) {
    throw new D.Me(55);
  }
  delete a.Pe[b];
  a.ctime = a.mtime = Date.now();
}, readdir(a) {
  return [".", "..", ...Object.keys(a.Pe)];
}, symlink(a, b, c) {
  a = F.createNode(a, b, 41471, 0);
  a.link = c;
  return a;
}, readlink(a) {
  if (40960 !== (a.mode & 61440)) {
    throw new D.Me(28);
  }
  return a.link;
}}, Oe:{read(a, b, c, d, e) {
  var f = a.node.Pe;
  if (e >= a.node.Te) {
    return 0;
  }
  a = Math.min(a.node.Te - e, d);
  if (8 < a && f.subarray) {
    b.set(f.subarray(e, e + a), c);
  } else {
    for (d = 0; d < a; d++) {
      b[c + d] = f[e + d];
    }
  }
  return a;
}, write(a, b, c, d, e, f) {
  b.buffer === m.buffer && (f = !1);
  if (!d) {
    return 0;
  }
  a = a.node;
  a.mtime = a.ctime = Date.now();
  if (b.subarray && (!a.Pe || a.Pe.subarray)) {
    if (f) {
      return a.Pe = b.subarray(c, c + d), a.Te = d;
    }
    if (0 === a.Te && 0 === e) {
      return a.Pe = b.slice(c, c + d), a.Te = d;
    }
    if (e + d <= a.Te) {
      return a.Pe.set(b.subarray(c, c + d), e), d;
    }
  }
  f = e + d;
  var g = a.Pe ? a.Pe.length : 0;
  g >= f || (f = Math.max(f, g * (1048576 > g ? 2 : 1.125) >>> 0), 0 != g && (f = Math.max(f, 256)), g = a.Pe, a.Pe = new Uint8Array(f), 0 < a.Te && a.Pe.set(g.subarray(0, a.Te), 0));
  if (a.Pe.subarray && b.subarray) {
    a.Pe.set(b.subarray(c, c + d), e);
  } else {
    for (f = 0; f < d; f++) {
      a.Pe[e + f] = b[c + f];
    }
  }
  a.Te = Math.max(a.Te, e + d);
  return d;
}, Ve(a, b, c) {
  1 === c ? b += a.position : 2 === c && D.isFile(a.node.mode) && (b += a.node.Te);
  if (0 > b) {
    throw new D.Me(28);
  }
  return b;
}, Af(a, b, c, d, e) {
  if (!D.isFile(a.node.mode)) {
    throw new D.Me(43);
  }
  a = a.node.Pe;
  if (e & 2 || !a || a.buffer !== m.buffer) {
    d = !0;
    A();
    e = void 0;
    if (!e) {
      throw new D.Me(48);
    }
    if (a) {
      if (0 < c || c + b < a.length) {
        a.subarray ? a = a.subarray(c, c + b) : a = Array.prototype.slice.call(a, c, c + b);
      }
      m.set(a, e);
    }
  } else {
    d = !1, e = a.byteOffset;
  }
  return {wi:e, Lh:d};
}, Gf(a, b, c, d) {
  F.Oe.write(a, b, 0, d, c, !1);
  return 0;
}}}, db = (a, b) => {
  var c = 0;
  a && (c |= 365);
  b && (c |= 146);
  return c;
}, K = {Mf:{}, indexedDB:() => indexedDB, Qg:21, sf:"FILE_DATA", Bf:a => {
  function b() {
    "again" === a.wf ? c() : a.wf = 0;
  }
  function c() {
    a.wf = "idb";
    K.Cf(a, !1, b);
  }
  a.wf ? "idb" === a.wf && (a.wf = "again") : a.wf = setTimeout(c, 0);
}, Qe:a => {
  var b = F.Qe(a);
  if (a?.Lg?.Nh) {
    a.wf = 0;
    var c = b.Ne;
    b.Ne = {...b.Ne};
    b.Ne.ef = (d, e, f, g) => {
      var k = c.ef(d, e, f, g);
      k.Ne = b.Ne;
      k.ph = b.Qe;
      k.kg = k.Oe;
      k.Oe = {...k.Oe};
      k.Oe.write = (n, p, t, u, w, G) => {
        n.node.Ig = !0;
        return k.kg.write(n, p, t, u, w, G);
      };
      k.Oe.close = n => {
        var p = n.node;
        p.Ig && (K.Bf(p.ph), p.Ig = !1);
        if (p.kg.close) {
          return p.kg.close(n);
        }
      };
      K.Bf(b.Qe);
      return k;
    };
    b.Ne.rmdir = (...d) => (K.Bf(b.Qe), c.rmdir(...d));
    b.Ne.symlink = (...d) => (K.Bf(b.Qe), c.symlink(...d));
    b.Ne.unlink = (...d) => (K.Bf(b.Qe), c.unlink(...d));
    b.Ne.rename = (...d) => (K.Bf(b.Qe), c.rename(...d));
  }
  return b;
}, Cf:(a, b, c) => {
  K.mh(a, (d, e) => {
    if (d) {
      return c(d);
    }
    K.nh(a, (f, g) => {
      if (f) {
        return c(f);
      }
      K.Ch(b ? g : e, b ? e : g, c);
    });
  });
}, Bh:() => {
  for (var a of Object.values(K.Mf)) {
    a.close();
  }
  K.Mf = {};
}, kh:(a, b) => {
  var c = K.Mf[a];
  if (c) {
    return b(null, c);
  }
  try {
    var d = K.indexedDB().open(a, K.Qg);
  } catch (e) {
    return b(e);
  }
  if (!d) {
    return b("Unable to connect to IndexedDB");
  }
  d.onupgradeneeded = e => {
    var f = e.target.result;
    e = e.target.transaction;
    var g;
    f.objectStoreNames.contains(K.sf) ? g = e.objectStore(K.sf) : g = f.createObjectStore(K.sf);
    g.indexNames.contains("timestamp") || g.createIndex("timestamp", "timestamp", {unique:!1});
  };
  d.onsuccess = () => {
    c = d.result;
    K.Mf[a] = c;
    b(null, c);
  };
  d.onerror = e => {
    b(e.target.error);
    e.preventDefault();
  };
}, mh:(a, b) => {
  function c(k) {
    return "." !== k && ".." !== k;
  }
  function d(k) {
    return n => Ma(k + "/" + n);
  }
  var e = {};
  for (a = D.readdir(a.Ef).filter(c).map(d(a.Ef)); a.length;) {
    var f = a.pop();
    try {
      var g = D.stat(f);
    } catch (k) {
      return b(k);
    }
    I(g.mode) && a.push(...D.readdir(f).filter(c).map(d(f)));
    e[f] = {timestamp:g.mtime};
  }
  return b(null, {type:"local", entries:e});
}, nh:(a, b) => {
  var c = {};
  K.kh(a.Ef, (d, e) => {
    if (d) {
      return b(d);
    }
    try {
      var f = e.transaction([K.sf], "readonly");
      f.onerror = g => {
        b(g.target.error);
        g.preventDefault();
      };
      f.objectStore(K.sf).index("timestamp").openKeyCursor().onsuccess = g => {
        g = g.target.result;
        if (!g) {
          return b(null, {type:"remote", db:e, entries:c});
        }
        c[g.primaryKey] = {timestamp:g.key};
        g.continue();
      };
    } catch (g) {
      return b(g);
    }
  });
}, xh:(a, b) => {
  try {
    var c = L(a).node;
    var d = D.stat(a);
  } catch (f) {
    return b(f);
  }
  if (I(d.mode)) {
    return b(null, {timestamp:d.mtime, mode:d.mode});
  }
  if (D.isFile(d.mode)) {
    a = c;
    var e = c.Pe ? c.Pe.subarray ? c.Pe.subarray(0, c.Te) : new Uint8Array(c.Pe) : new Uint8Array(0);
    a.Pe = e;
    return b(null, {timestamp:d.mtime, mode:d.mode, contents:c.Pe});
  }
  return b(Error("node type not supported"));
}, Hh:(a, b, c) => {
  try {
    if (I(b.mode)) {
      eb(a, b.mode);
    } else if (D.isFile(b.mode)) {
      D.writeFile(a, b.contents, {Vg:!0});
    } else {
      return c(Error("node type not supported"));
    }
    D.chmod(a, b.mode);
    var d = b.timestamp, e = b.timestamp, f = L(a, {$e:!0}).node;
    fb(f.Ne.hf, 63)(f, {atime:d, mtime:e});
  } catch (g) {
    return c(g);
  }
  c(null);
}, Eh:(a, b) => {
  try {
    var c = D.stat(a);
    I(c.mode) ? D.rmdir(a) : D.isFile(c.mode) && D.unlink(a);
  } catch (d) {
    return b(d);
  }
  b(null);
}, yh:(a, b, c) => {
  a = a.get(b);
  a.onsuccess = d => c(null, d.target.result);
  a.onerror = d => {
    c(d.target.error);
    d.preventDefault();
  };
}, Ih:(a, b, c, d) => {
  try {
    var e = a.put(c, b);
  } catch (f) {
    d(f);
    return;
  }
  e.onsuccess = () => d();
  e.onerror = f => {
    d(f.target.error);
    f.preventDefault();
  };
}, Fh:(a, b, c) => {
  a = a.delete(b);
  a.onsuccess = () => c();
  a.onerror = d => {
    c(d.target.error);
    d.preventDefault();
  };
}, Ch:(a, b, c) => {
  function d(w) {
    if (w && !p) {
      return p = !0, c(w);
    }
  }
  var e = 0, f = [], g;
  for ([g, n] of Object.entries(a.entries)) {
    var k = b.entries[g];
    k && n.timestamp.getTime() == k.timestamp.getTime() || (f.push(g), e++);
  }
  var n = [];
  for (g of Object.keys(b.entries)) {
    a.entries[g] || (n.push(g), e++);
  }
  if (!e) {
    return c(null);
  }
  var p = !1;
  a = ("remote" === a.type ? a.db : b.db).transaction([K.sf], "readwrite");
  var t = a.objectStore(K.sf);
  a.onerror = a.onabort = w => {
    d(w.target.error);
    w.preventDefault();
  };
  a.oncomplete = () => {
    p || c(null);
  };
  for (const w of f.sort()) {
    "local" === b.type ? K.yh(t, w, (G, H) => {
      if (G) {
        return d(G);
      }
      K.Hh(w, H, d);
    }) : K.xh(w, (G, H) => {
      if (G) {
        return d(G);
      }
      K.Ih(t, w, H, d);
    });
  }
  for (var u of n.sort().reverse()) {
    "local" === b.type ? K.Eh(u, d) : K.Fh(t, u, d);
  }
}}, gb = async a => {
  a = await ha(a);
  return new Uint8Array(a);
}, hb = 0, ib = null, jb = [], mb = async(a, b) => {
  "undefined" != typeof kb && lb();
  for (var c of jb) {
    if (c.canHandle(b)) {
      return c.handle(a, b);
    }
  }
  return a;
}, ob = async(a, b, c, d, e, f, g, k) => {
  var n = b ? Sa(Ma(a + "/" + b)) : a;
  hb++;
  h.monitorRunDependencies?.(hb);
  try {
    var p = c;
    "string" == typeof c && (p = await gb(c));
    p = await mb(p, n);
    k?.();
    if (!f) {
      c = b;
      a && (a = "string" == typeof a ? a : nb(a), c = b ? Ma(a + "/" + b) : a);
      var t = db(d, e), u = D.create(c, t);
      if (p) {
        if ("string" == typeof p) {
          var w = Array(p.length);
          b = 0;
          for (var G = p.length; b < G; ++b) {
            w[b] = p.charCodeAt(b);
          }
          p = w;
        }
        D.chmod(u, t | 146);
        var H = D.open(u, 577);
        D.write(H, p, 0, p.length, 0, g);
        D.close(H);
        D.chmod(u, t);
      }
    }
  } finally {
    hb--, h.monitorRunDependencies?.(hb), 0 == hb && ib && (g = ib, ib = null, g());
  }
};
function Za(a, b) {
  D.Cg[a] = {Oe:b};
}
function I(a) {
  return 16384 === (a & 61440);
}
function J(a, b) {
  var c = I(a.mode) ? (c = pb(a, "x")) ? c : a.Ne.lookup ? 0 : 2 : 54;
  if (c) {
    throw new D.Me(c);
  }
  for (c = D.mf[qb(a.id, b)]; c; c = c.yf) {
    var d = c.name;
    if (c.parent.id === a.id && d === b) {
      return c;
    }
  }
  return D.lookup(a, b);
}
function cb(a) {
  var b = qb(a.parent.id, a.name);
  if (D.mf[b] === a) {
    D.mf[b] = a.yf;
  } else {
    for (b = D.mf[b]; b;) {
      if (b.yf === a) {
        b.yf = a.yf;
        break;
      }
      b = b.yf;
    }
  }
}
function L(a, b = {}) {
  if (!a) {
    throw new D.Me(44);
  }
  b.Nf ?? (b.Nf = !0);
  "/" === a.charAt(0) || (a = D.cwd() + "/" + a);
  var c = 0;
  a: for (; 40 > c; c++) {
    a = a.split("/").filter(k => !!k);
    for (var d = D.root, e = "/", f = 0; f < a.length; f++) {
      var g = f === a.length - 1;
      if (g && b.parent) {
        break;
      }
      if ("." !== a[f]) {
        if (".." === a[f]) {
          if (e = Na(e), D.gg(d)) {
            a = e + "/" + a.slice(f + 1).join("/");
            c--;
            continue a;
          } else {
            d = d.parent;
          }
        } else {
          e = Ma(e + "/" + a[f]);
          try {
            d = J(d, a[f]);
          } catch (k) {
            if (44 === k?.Se && g && b.zh) {
              return {path:e};
            }
            throw k;
          }
          !d.ff || g && !b.Nf || (d = d.ff.root);
          if (40960 === (d.mode & 61440) && (!g || b.$e)) {
            if (!d.Ne.readlink) {
              throw new D.Me(52);
            }
            d = d.Ne.readlink(d);
            "/" === d.charAt(0) || (d = Na(e) + "/" + d);
            a = d + "/" + a.slice(f + 1).join("/");
            continue a;
          }
        }
      }
    }
    return {path:e, node:d};
  }
  throw new D.Me(32);
}
function eb(a, b) {
  var c = a.split("/"), d = "", e;
  for (e of c) {
    if (e) {
      if (d || "/" === a.charAt(0)) {
        d += "/";
      }
      d += e;
      try {
        D.mkdir(d, b);
      } catch (f) {
        if (20 != f.Se) {
          throw f;
        }
      }
    }
  }
}
function nb(a) {
  for (var b;;) {
    if (D.gg(a)) {
      return a = a.Qe.Ef, b ? "/" !== a[a.length - 1] ? `${a}/${b}` : a + b : a;
    }
    b = b ? `${a.name}/${b}` : a.name;
    a = a.parent;
  }
}
function qb(a, b) {
  for (var c = 0, d = 0; d < b.length; d++) {
    c = (c << 5) - c + b.charCodeAt(d) | 0;
  }
  return (a + c >>> 0) % D.mf.length;
}
function rb(a) {
  var b = qb(a.parent.id, a.name);
  a.yf = D.mf[b];
  D.mf[b] = a;
}
function pb(a, b) {
  return D.Gg ? 0 : b.includes("r") && !(a.mode & 292) || b.includes("w") && !(a.mode & 146) || b.includes("x") && !(a.mode & 73) ? 2 : 0;
}
function sb(a, b) {
  if (!I(a.mode)) {
    return 54;
  }
  try {
    return J(a, b), 20;
  } catch (c) {
  }
  return pb(a, "wx");
}
function tb(a, b, c) {
  try {
    var d = J(a, b);
  } catch (e) {
    return e.Se;
  }
  if (a = pb(a, "wx")) {
    return a;
  }
  if (c) {
    if (!I(d.mode)) {
      return 54;
    }
    if (D.gg(d) || nb(d) === D.cwd()) {
      return 10;
    }
  } else if (I(d.mode)) {
    return 31;
  }
  return 0;
}
function fb(a, b) {
  if (!a) {
    throw new D.Me(b);
  }
  return a;
}
function M(a) {
  a = D.oh(a);
  if (!a) {
    throw new D.Me(8);
  }
  return a;
}
function ub(a, b = -1) {
  a = Object.assign(new D.Sg(), a);
  if (-1 == b) {
    a: {
      for (b = 0; b <= D.Tg; b++) {
        if (!D.streams[b]) {
          break a;
        }
      }
      throw new D.Me(33);
    }
  }
  a.fd = b;
  return D.streams[b] = a;
}
function vb(a, b = -1) {
  a = ub(a, b);
  a.Oe?.di?.(a);
  return a;
}
function wb(a, b, c) {
  var d = a?.Oe.hf;
  a = d ? a : b;
  d ??= b.Ne.hf;
  fb(d, 63);
  d(a, c);
}
function xb(a) {
  var b = [];
  for (a = [a]; a.length;) {
    var c = a.pop();
    b.push(c);
    a.push(...c.Ff);
  }
  return b;
}
function yb(a) {
  var b = {Rh:4096, hi:4096, blocks:1e6, Qh:5e5, Ph:5e5, files:D.lg, fi:D.lg - 1, ki:42, flags:2, si:255};
  a.Ne.Ng && Object.assign(b, a.Ne.Ng(a.Qe.Lg.root));
  return b;
}
function zb(a, b, c) {
  "undefined" == typeof c && (c = b, b = 438);
  return D.ef(a, b | 8192, c);
}
function Ab(a, b, c, d) {
  wb(a, b, {mode:c & 4095 | b.mode & -4096, ctime:Date.now(), Dg:d});
}
function Bb(a, b, c) {
  if (I(b.mode)) {
    throw new D.Me(31);
  }
  if (!D.isFile(b.mode)) {
    throw new D.Me(28);
  }
  var d = pb(b, "w");
  if (d) {
    throw new D.Me(d);
  }
  wb(a, b, {size:c, timestamp:Date.now()});
}
function Cb(a, b, c, d) {
  a = "string" == typeof a ? a : nb(a);
  b = Ma(a + "/" + b);
  return D.create(b, db(c, d));
}
function Db(a) {
  if (!(a.vh || a.wh || a.link || a.Pe)) {
    if (globalThis.XMLHttpRequest) {
      A("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    } else {
      try {
        a.Pe = ia(a.url);
      } catch (b) {
        throw new D.Me(29);
      }
    }
  }
}
var D = {root:null, Ff:[], Cg:{}, streams:[], lg:1, mf:null, Bg:"/", eg:!1, Gg:!0, ih:null, Tf:0, Me:class {
  name="ErrnoError";
  constructor(a) {
    this.Se = a;
  }
}, Sg:class {
  Ye={};
  node=null;
  get object() {
    return this.node;
  }
  set object(a) {
    this.node = a;
  }
  get flags() {
    return this.Ye.flags;
  }
  set flags(a) {
    this.Ye.flags = a;
  }
  get position() {
    return this.Ye.position;
  }
  set position(a) {
    this.Ye.position = a;
  }
}, Rg:class {
  Ne={};
  Oe={};
  ff=null;
  constructor(a, b, c, d) {
    a ||= this;
    this.parent = a;
    this.Qe = a.Qe;
    this.id = D.lg++;
    this.name = b;
    this.mode = c;
    this.rdev = d;
    this.atime = this.mtime = this.ctime = Date.now();
  }
  get read() {
    return 365 === (this.mode & 365);
  }
  set read(a) {
    a ? this.mode |= 365 : this.mode &= -366;
  }
  get write() {
    return 146 === (this.mode & 146);
  }
  set write(a) {
    a ? this.mode |= 146 : this.mode &= -147;
  }
  get wh() {
    return I(this.mode);
  }
  get vh() {
    return 8192 === (this.mode & 61440);
  }
}, createNode(a, b, c, d) {
  a = new D.Rg(a, b, c, d);
  rb(a);
  return a;
}, gg(a) {
  return a === a.parent;
}, isFile(a) {
  return 32768 === (a & 61440);
}, isFIFO(a) {
  return 4096 === (a & 61440);
}, isSocket(a) {
  return 49152 === (a & 49152);
}, Tg:4096, oh:a => D.streams[a], Wg:{open(a) {
  a.Oe = D.lh(a.node.rdev).Oe;
  a.Oe.open?.(a);
}, Ve() {
  throw new D.Me(70);
}}, ig:a => a >> 8, oi:a => a & 255, xf:(a, b) => a << 8 | b, lh:a => D.Cg[a], Cf(a, b) {
  function c(k) {
    D.Tf--;
    return b(k);
  }
  function d(k) {
    if (k) {
      if (!d.fh) {
        return d.fh = !0, c(k);
      }
    } else {
      ++f >= e.length && c(null);
    }
  }
  "function" == typeof a && (b = a, a = !1);
  D.Tf++;
  1 < D.Tf && l(`warning: ${D.Tf} FS.syncfs operations in flight at once, probably just doing extra work`);
  var e = xb(D.root.Qe), f = 0, g;
  for (g of e) {
    g.type.Cf ? g.type.Cf(g, a, d) : d(null);
  }
}, Qe(a, b, c) {
  var d = "/" === c;
  if (d && D.root) {
    throw new D.Me(10);
  }
  if (!d && c) {
    var e = L(c, {Nf:!1});
    c = e.path;
    e = e.node;
    if (e.ff) {
      throw new D.Me(10);
    }
    if (!I(e.mode)) {
      throw new D.Me(54);
    }
  }
  b = {type:a, Lg:b, Ef:c, Ff:[]};
  a = a.Qe(b);
  a.Qe = b;
  b.root = a;
  d ? D.root = a : e && (e.ff = b, e.Qe && e.Qe.Ff.push(b));
  return a;
}, Bi(a) {
  a = L(a, {Nf:!1});
  if (!a.node.ff) {
    throw new D.Me(28);
  }
  a = a.node;
  var b = a.ff, c = xb(b);
  for ([, e] of Object.entries(D.mf)) {
    for (; e;) {
      var d = e.yf;
      c.includes(e.Qe) && cb(e);
      var e = d;
    }
  }
  a.ff = null;
  a.Qe.Ff.splice(a.Qe.Ff.indexOf(b), 1);
}, lookup(a, b) {
  return a.Ne.lookup(a, b);
}, ef(a, b, c) {
  var d = L(a, {parent:!0}).node;
  a = Oa(a);
  if (!a) {
    throw new D.Me(28);
  }
  if ("." === a || ".." === a) {
    throw new D.Me(20);
  }
  var e = sb(d, a);
  if (e) {
    throw new D.Me(e);
  }
  if (!d.Ne.ef) {
    throw new D.Me(63);
  }
  return d.Ne.ef(d, a, b, c);
}, Ng(a) {
  return yb(L(a, {$e:!0}).node);
}, zi(a) {
  return yb(a.node);
}, create(a, b = 438) {
  return D.ef(a, b & 4095 | 32768, 0);
}, mkdir(a, b = 511) {
  return D.ef(a, b & 1023 | 16384, 0);
}, symlink(a, b) {
  if (!Sa(a)) {
    throw new D.Me(44);
  }
  var c = L(b, {parent:!0}).node;
  if (!c) {
    throw new D.Me(44);
  }
  b = Oa(b);
  var d = sb(c, b);
  if (d) {
    throw new D.Me(d);
  }
  if (!c.Ne.symlink) {
    throw new D.Me(63);
  }
  return c.Ne.symlink(c, b, a);
}, rename(a, b) {
  var c = Na(a), d = Na(b), e = Oa(a), f = Oa(b);
  var g = L(a, {parent:!0});
  var k = g.node;
  g = L(b, {parent:!0});
  g = g.node;
  if (!k || !g) {
    throw new D.Me(44);
  }
  if (k.Qe !== g.Qe) {
    throw new D.Me(75);
  }
  var n = J(k, e);
  a = Ta(a, d);
  if ("." !== a.charAt(0)) {
    throw new D.Me(28);
  }
  a = Ta(b, c);
  if ("." !== a.charAt(0)) {
    throw new D.Me(55);
  }
  try {
    var p = J(g, f);
  } catch (t) {
  }
  if (n !== p) {
    b = I(n.mode);
    if (e = tb(k, e, b)) {
      throw new D.Me(e);
    }
    if (e = p ? tb(g, f, b) : sb(g, f)) {
      throw new D.Me(e);
    }
    if (!k.Ne.rename) {
      throw new D.Me(63);
    }
    if (n.ff || p && p.ff) {
      throw new D.Me(10);
    }
    if (g !== k && (e = pb(k, "w"))) {
      throw new D.Me(e);
    }
    cb(n);
    try {
      k.Ne.rename(n, g, f), n.parent = g;
    } catch (t) {
      throw t;
    } finally {
      rb(n);
    }
  }
}, rmdir(a) {
  var b = L(a, {parent:!0}).node;
  a = Oa(a);
  var c = J(b, a), d = tb(b, a, !0);
  if (d) {
    throw new D.Me(d);
  }
  if (!b.Ne.rmdir) {
    throw new D.Me(63);
  }
  if (c.ff) {
    throw new D.Me(10);
  }
  b.Ne.rmdir(b, a);
  cb(c);
}, readdir(a) {
  a = L(a, {$e:!0}).node;
  return fb(a.Ne.readdir, 54)(a);
}, unlink(a) {
  var b = L(a, {parent:!0}).node;
  if (!b) {
    throw new D.Me(44);
  }
  a = Oa(a);
  var c = J(b, a), d = tb(b, a, !1);
  if (d) {
    throw new D.Me(d);
  }
  if (!b.Ne.unlink) {
    throw new D.Me(63);
  }
  if (c.ff) {
    throw new D.Me(10);
  }
  b.Ne.unlink(b, a);
  cb(c);
}, readlink(a) {
  a = L(a).node;
  if (!a) {
    throw new D.Me(44);
  }
  if (!a.Ne.readlink) {
    throw new D.Me(28);
  }
  return a.Ne.readlink(a);
}, stat(a, b) {
  a = L(a, {$e:!b}).node;
  return fb(a.Ne.cf, 63)(a);
}, fstat(a) {
  var b = M(a);
  a = b.node;
  var c = b.Oe.cf;
  b = c ? b : a;
  c ??= a.Ne.cf;
  fb(c, 63);
  return c(b);
}, lstat(a) {
  return D.stat(a, !0);
}, chmod(a, b, c) {
  a = "string" == typeof a ? L(a, {$e:!c}).node : a;
  Ab(null, a, b, c);
}, lchmod(a, b) {
  D.chmod(a, b, !0);
}, fchmod(a, b) {
  a = M(a);
  Ab(a, a.node, b, !1);
}, chown(a, b, c, d) {
  a = "string" == typeof a ? L(a, {$e:!d}).node : a;
  wb(null, a, {timestamp:Date.now(), Dg:d});
}, lchown(a, b, c) {
  D.chown(a, b, c, !0);
}, fchown(a) {
  a = M(a);
  wb(a, a.node, {timestamp:Date.now(), Dg:!1});
}, truncate(a, b) {
  if (0 > b) {
    throw new D.Me(28);
  }
  a = "string" == typeof a ? L(a, {$e:!0}).node : a;
  Bb(null, a, b);
}, li(a, b) {
  a = M(a);
  if (0 > b || 0 === (a.flags & 2097155)) {
    throw new D.Me(28);
  }
  Bb(a, a.node, b);
}, open(a, b, c = 438) {
  if ("" === a) {
    throw new D.Me(44);
  }
  if ("string" == typeof b) {
    var d = {r:0, "r+":2, w:577, "w+":578, a:1089, "a+":1090}[b];
    if ("undefined" == typeof d) {
      throw Error(`Unknown file open mode: ${b}`);
    }
    b = d;
  }
  c = b & 64 ? c & 4095 | 32768 : 0;
  if ("object" == typeof a) {
    d = a;
  } else {
    var e = a.endsWith("/");
    var f = L(a, {$e:!(b & 131072), zh:!0});
    d = f.node;
    a = f.path;
  }
  f = !1;
  if (b & 64) {
    if (d) {
      if (b & 128) {
        throw new D.Me(20);
      }
    } else {
      if (e) {
        throw new D.Me(31);
      }
      d = D.ef(a, c | 511, 0);
      f = !0;
    }
  }
  if (!d) {
    throw new D.Me(44);
  }
  8192 === (d.mode & 61440) && (b &= -513);
  if (b & 65536 && !I(d.mode)) {
    throw new D.Me(54);
  }
  if (!f && (d ? 40960 === (d.mode & 61440) ? e = 32 : (e = ["r", "w", "rw"][b & 3], b & 512 && (e += "w"), e = I(d.mode) && ("r" !== e || b & 576) ? 31 : pb(d, e)) : e = 44, e)) {
    throw new D.Me(e);
  }
  b & 512 && !f && D.truncate(d, 0);
  b &= -131713;
  b = ub({node:d, path:nb(d), flags:b, seekable:!0, position:0, Oe:d.Oe, Jh:[], error:!1});
  b.Oe.open && b.Oe.open(b);
  f && D.chmod(d, c & 511);
  return b;
}, close(a) {
  if (null === a.fd) {
    throw new D.Me(8);
  }
  a.uf && (a.uf = null);
  try {
    a.Oe.close && a.Oe.close(a);
  } catch (b) {
    throw b;
  } finally {
    D.streams[a.fd] = null;
  }
  a.fd = null;
}, Ve(a, b, c) {
  if (null === a.fd) {
    throw new D.Me(8);
  }
  if (!a.seekable || !a.Oe.Ve) {
    throw new D.Me(70);
  }
  if (0 != c && 1 != c && 2 != c) {
    throw new D.Me(28);
  }
  a.position = a.Oe.Ve(a, b, c);
  a.Jh = [];
  return a.position;
}, read(a, b, c, d, e) {
  if (0 > d || 0 > e) {
    throw new D.Me(28);
  }
  if (null === a.fd) {
    throw new D.Me(8);
  }
  if (1 === (a.flags & 2097155)) {
    throw new D.Me(8);
  }
  if (I(a.node.mode)) {
    throw new D.Me(31);
  }
  if (!a.Oe.read) {
    throw new D.Me(28);
  }
  var f = "undefined" != typeof e;
  if (!f) {
    e = a.position;
  } else if (!a.seekable) {
    throw new D.Me(70);
  }
  b = a.Oe.read(a, b, c, d, e);
  f || (a.position += b);
  return b;
}, write(a, b, c, d, e, f) {
  if (0 > d || 0 > e) {
    throw new D.Me(28);
  }
  if (null === a.fd) {
    throw new D.Me(8);
  }
  if (0 === (a.flags & 2097155)) {
    throw new D.Me(8);
  }
  if (I(a.node.mode)) {
    throw new D.Me(31);
  }
  if (!a.Oe.write) {
    throw new D.Me(28);
  }
  a.seekable && a.flags & 1024 && D.Ve(a, 0, 2);
  var g = "undefined" != typeof e;
  if (!g) {
    e = a.position;
  } else if (!a.seekable) {
    throw new D.Me(70);
  }
  b = a.Oe.write(a, b, c, d, e, f);
  g || (a.position += b);
  return b;
}, Af(a, b, c, d, e) {
  if (0 !== (d & 2) && 0 === (e & 2) && 2 !== (a.flags & 2097155)) {
    throw new D.Me(2);
  }
  if (1 === (a.flags & 2097155)) {
    throw new D.Me(2);
  }
  if (!a.Oe.Af) {
    throw new D.Me(43);
  }
  if (!b) {
    throw new D.Me(28);
  }
  return a.Oe.Af(a, b, c, d, e);
}, Gf(a, b, c, d, e) {
  return a.Oe.Gf ? a.Oe.Gf(a, b, c, d, e) : 0;
}, fg(a, b, c) {
  if (!a.Oe.fg) {
    throw new D.Me(59);
  }
  return a.Oe.fg(a, b, c);
}, readFile(a, b = {}) {
  b.flags = b.flags || 0;
  b.encoding = b.encoding || "binary";
  "utf8" !== b.encoding && "binary" !== b.encoding && A(`Invalid encoding type "${b.encoding}"`);
  var c = D.open(a, b.flags);
  a = D.stat(a).size;
  var d = new Uint8Array(a);
  D.read(c, d, 0, a, 0);
  "utf8" === b.encoding && (d = C(d));
  D.close(c);
  return d;
}, writeFile(a, b, c = {}) {
  c.flags = c.flags || 577;
  a = D.open(a, c.flags, c.mode);
  "string" == typeof b && (b = new Uint8Array(Wa(b)));
  ArrayBuffer.isView(b) ? D.write(a, b, 0, b.byteLength, void 0, c.Vg) : A("Unsupported data type");
  D.close(a);
}, cwd:() => D.Bg, chdir(a) {
  a = L(a, {$e:!0});
  if (null === a.node) {
    throw new D.Me(44);
  }
  if (!I(a.node.mode)) {
    throw new D.Me(54);
  }
  var b = pb(a.node, "x");
  if (b) {
    throw new D.Me(b);
  }
  D.Bg = a.path;
}, Bh() {
  D.eg = !1;
  for (var a of D.streams) {
    a && D.close(a);
  }
}, gi(a, b) {
  try {
    var c = L(a, {$e:!b});
    a = c.path;
  } catch (f) {
  }
  var d = !1, e = null;
  try {
    c = L(a, {parent:!0}), Oa(a), c = L(a, {$e:!b}), d = !0, e = c.node;
  } catch (f) {
  }
  return d ? e : null;
}, $h(a, b) {
  a = "string" == typeof a ? a : nb(a);
  for (b = b.split("/").reverse(); b.length;) {
    var c = b.pop();
    if (c) {
      var d = Ma(a + "/" + c);
      try {
        D.mkdir(d);
      } catch (e) {
        if (20 != e.Se) {
          throw e;
        }
      }
      a = d;
    }
  }
  return d;
}, tf(a, b, c, d) {
  a = Pa("string" == typeof a ? a : nb(a), b);
  b = db(!!c, !!d);
  var e;
  (e = D.tf).ig ?? (e.ig = 64);
  e = D.xf(D.tf.ig++, 0);
  Za(e, {open(f) {
    f.seekable = !1;
  }, close() {
    d?.buffer?.length && d(10);
  }, read(f, g, k, n) {
    for (var p = 0, t = 0; t < n; t++) {
      try {
        var u = c();
      } catch (w) {
        throw new D.Me(29);
      }
      if (void 0 === u && 0 === p) {
        throw new D.Me(6);
      }
      if (null === u || void 0 === u) {
        break;
      }
      p++;
      g[k + t] = u;
    }
    p && (f.node.atime = Date.now());
    return p;
  }, write(f, g, k, n) {
    for (var p = 0; p < n; p++) {
      try {
        d(g[k + p]);
      } catch (t) {
        throw new D.Me(29);
      }
    }
    n && (f.node.mtime = f.node.ctime = Date.now());
    return p;
  }});
  return zb(a, b, e);
}, Zh(a, b, c, d, e) {
  class f {
    Vf=!1;
    Ye=[];
    Uf=void 0;
    wg=0;
    vg=0;
    get(p) {
      if (!(p > this.length - 1 || 0 > p)) {
        var t = p % this.chunkSize;
        return this.Uf(p / this.chunkSize | 0)[t];
      }
    }
    Ug(p) {
      this.Uf = p;
    }
    xg() {
      var p = new XMLHttpRequest();
      p.open("HEAD", c, !1);
      p.send(null);
      200 <= p.status && 300 > p.status || 304 === p.status || A("Couldn't load " + c + ". Status: " + p.status);
      var t = Number(p.getResponseHeader("Content-length")), u, w = (u = p.getResponseHeader("Accept-Ranges")) && "bytes" === u;
      p = (u = p.getResponseHeader("Content-Encoding")) && "gzip" === u;
      var G = 1048576;
      w || (G = t);
      var H = this;
      H.Ug(ja => {
        var ra = ja * G, ka = (ja + 1) * G - 1;
        ka = Math.min(ka, t - 1);
        if ("undefined" == typeof H.Ye[ja]) {
          var Mb = H.Ye;
          ra > ka && A("invalid range (" + ra + ", " + ka + ") or no bytes requested!");
          ka > t - 1 && A("only " + t + " bytes available! programmer error!");
          var P = new XMLHttpRequest();
          P.open("GET", c, !1);
          t !== G && P.setRequestHeader("Range", "bytes=" + ra + "-" + ka);
          P.responseType = "arraybuffer";
          P.overrideMimeType && P.overrideMimeType("text/plain; charset=x-user-defined");
          P.send(null);
          200 <= P.status && 300 > P.status || 304 === P.status || A("Couldn't load " + c + ". Status: " + P.status);
          ra = void 0 !== P.response ? new Uint8Array(P.response || []) : Wa(P.responseText || "");
          Mb[ja] = ra;
        }
        "undefined" == typeof H.Ye[ja] && A("doXHR failed!");
        return H.Ye[ja];
      });
      if (p || !t) {
        G = t = 1, G = t = this.Uf(0).length, ma("LazyFiles on gzip forces download of the whole file when length is accessed");
      }
      this.wg = t;
      this.vg = G;
      this.Vf = !0;
    }
    get length() {
      this.Vf || this.xg();
      return this.wg;
    }
    get chunkSize() {
      this.Vf || this.xg();
      return this.vg;
    }
  }
  if (globalThis.XMLHttpRequest) {
    ba || A("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
    var g = new f();
    var k = void 0;
  } else {
    k = c, g = void 0;
  }
  var n = Cb(a, b, d, e);
  g ? n.Pe = g : k && (n.Pe = null, n.url = k);
  Object.defineProperties(n, {Te:{get:function() {
    return this.Pe.length;
  }}});
  a = {};
  for (const [p, t] of Object.entries(n.Oe)) {
    a[p] = (...u) => {
      Db(n);
      return t(...u);
    };
  }
  a.read = (p, t, u, w, G) => {
    Db(n);
    p = p.node.Pe;
    if (G >= p.length) {
      t = 0;
    } else {
      w = Math.min(p.length - G, w);
      if (p.slice) {
        for (var H = 0; H < w; H++) {
          t[u + H] = p[G + H];
        }
      } else {
        for (H = 0; H < w; H++) {
          t[u + H] = p.get(G + H);
        }
      }
      t = w;
    }
    return t;
  };
  a.Af = () => {
    Db(n);
    A();
    throw new D.Me(48);
  };
  n.Oe = a;
  return n;
}};
function Eb(a, b) {
  if ("/" === b.charAt(0)) {
    return b;
  }
  a = -100 === a ? D.cwd() : M(a).path;
  if (0 == b.length) {
    throw new D.Me(44);
  }
  return a + "/" + b;
}
var Fb = void 0, Gb = () => {
  var a = r[+Fb >> 2];
  Fb += 4;
  return a;
}, Hb = 0, Ib = a => {
  pa = a;
  Ia || 0 < Hb || (h.onExit?.(a), oa = !0);
  ea(a, new Ca(a));
}, Jb = () => {
  if (!(Ia || 0 < Hb)) {
    try {
      var a = pa;
      pa = a;
      Ib(a);
    } catch (b) {
      b instanceof Ca || "unwind" == b || ea(1, b);
    }
  }
}, Kb = a => {
  if (!oa) {
    try {
      return a();
    } catch (b) {
      b instanceof Ca || "unwind" == b || ea(1, b);
    } finally {
      Jb();
    }
  }
};
function Lb() {
  return document.fullscreenElement || document.mozFullScreenElement || document.webkitFullscreenElement || document.webkitCurrentFullScreenElement || document.msFullscreenElement;
}
var Nb = a => {
  setTimeout(() => {
    Kb(a);
  }, 1e4);
}, Ob = !1, Pb = [];
function lb() {
  function a() {
    Ob = document.pointerLockElement === h.canvas;
  }
  if (!Qb) {
    Qb = !0;
    jb.push({canHandle:c => !h.noImageDecoding && /\.(jpg|jpeg|png|bmp|webp)$/i.test(c), handle:async(c, d) => {
      var e = new Blob([c], {type:Rb(d)});
      e.size !== c.length && (e = new Blob([(new Uint8Array(c)).buffer], {type:Rb(d)}));
      var f = URL.createObjectURL(e);
      return new Promise((g, k) => {
        var n = new Image();
        n.onload = () => {
          var p = document.createElement("canvas");
          p.width = n.width;
          p.height = n.height;
          p.getContext("2d").drawImage(n, 0, 0);
          URL.revokeObjectURL(f);
          g(c);
        };
        n.onerror = () => {
          l(`Image ${f} could not be decoded`);
          k();
        };
        n.src = f;
      });
    }});
    jb.push({canHandle:c => !h.noAudioDecoding && c.slice(-4) in {".ogg":1, ".wav":1, ".mp3":1}, handle:async(c, d) => new Promise(e => {
      function f() {
        g || (g = !0, e(c));
      }
      var g = !1, k = new Blob([c], {type:Rb(d)});
      k = URL.createObjectURL(k);
      var n = new Audio();
      n.addEventListener("canplaythrough", () => f(n), !1);
      n.onerror = () => {
        if (!g) {
          l(`warning: browser could not fully decode audio ${d}, trying slower base64 approach`);
          for (var p = "data:audio/x-" + d.slice(-3) + ";base64,", t = "", u = 0, w = 0, G = 0; G < c.length; G++) {
            for (u = u << 8 | c[G], w += 8; 6 <= w;) {
              var H = u >> w - 6 & 63;
              w -= 6;
              t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[H];
            }
          }
          2 == w ? (t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(u & 3) << 4], t += "==") : 4 == w && (t += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(u & 15) << 2], t += "=");
          n.src = p + t;
          f(n);
        }
      };
      n.src = k;
      Nb(() => {
        f(n);
      });
    })});
    var b = h.canvas;
    b && (document.addEventListener("pointerlockchange", a, !1), h.elementPointerLock && b.addEventListener("click", c => {
      !Ob && h.canvas.requestPointerLock && (h.canvas.requestPointerLock(), c.preventDefault());
    }, !1));
  }
}
function Sb(a, b, c, d) {
  if (b && h.ctx && a == h.canvas) {
    return h.ctx;
  }
  var e;
  if (b) {
    var f = {antialias:!1, alpha:!1, Jg:1};
    if (d) {
      for (var g in d) {
        f[g] = d[g];
      }
    }
    if ("undefined" != typeof Tb && (e = Ub(a, f))) {
      var k = Vb[e].pf;
    }
  } else {
    k = a.getContext("2d");
  }
  if (!k) {
    return null;
  }
  c && (h.ctx = k, b && Wb(e), Pb.forEach(n => n()), lb());
  return k;
}
function Rb(a) {
  return {jpg:"image/jpeg", jpeg:"image/jpeg", png:"image/png", bmp:"image/bmp", ogg:"audio/ogg", wav:"audio/wav", mp3:"audio/mpeg"}[a.slice(a.lastIndexOf(".") + 1)];
}
var kb = {}, Qb, N = 12288, Xb = !1, Yb = 0, Zb = 0, $b = 0, O = {alpha:!1, depth:!1, stencil:!1, antialias:!1}, ac = {}, bc, Q, cc = a => {
  var b = a.getExtension("ANGLE_instanced_arrays");
  b && (a.vertexAttribDivisor = (c, d) => b.vertexAttribDivisorANGLE(c, d), a.drawArraysInstanced = (c, d, e, f) => b.drawArraysInstancedANGLE(c, d, e, f), a.drawElementsInstanced = (c, d, e, f, g) => b.drawElementsInstancedANGLE(c, d, e, f, g));
}, dc = a => {
  var b = a.getExtension("OES_vertex_array_object");
  b && (a.createVertexArray = () => b.createVertexArrayOES(), a.deleteVertexArray = c => b.deleteVertexArrayOES(c), a.bindVertexArray = c => b.bindVertexArrayOES(c), a.isVertexArray = c => b.isVertexArrayOES(c));
}, ec = a => {
  var b = a.getExtension("WEBGL_draw_buffers");
  b && (a.drawBuffers = (c, d) => b.drawBuffersWEBGL(c, d));
}, fc = a => {
  var b = "ANGLE_instanced_arrays EXT_blend_minmax EXT_disjoint_timer_query EXT_frag_depth EXT_shader_texture_lod EXT_sRGB OES_element_index_uint OES_fbo_render_mipmap OES_standard_derivatives OES_texture_float OES_texture_half_float OES_texture_half_float_linear OES_vertex_array_object WEBGL_color_buffer_float WEBGL_depth_texture WEBGL_draw_buffers EXT_clip_control EXT_color_buffer_half_float EXT_depth_clamp EXT_float_blend EXT_polygon_offset_clamp EXT_texture_compression_bptc EXT_texture_compression_rgtc EXT_texture_filter_anisotropic KHR_parallel_shader_compile OES_texture_float_linear WEBGL_blend_func_extended WEBGL_compressed_texture_astc WEBGL_compressed_texture_etc WEBGL_compressed_texture_etc1 WEBGL_compressed_texture_s3tc WEBGL_compressed_texture_s3tc_srgb WEBGL_debug_renderer_info WEBGL_debug_shaders WEBGL_lose_context WEBGL_multi_draw WEBGL_polygon_mode".split(" ");
  return (a.getSupportedExtensions() || []).filter(c => b.includes(c));
}, gc = 1, hc = [], R = [], ic = [], jc = [], kc = [], S = [], lc = [], Vb = [], mc = [], nc = {}, oc = 4, pc = 0, qc = a => {
  for (var b = gc++, c = a.length; c < b; c++) {
    a[c] = null;
  }
  return b;
}, rc = (a, b, c, d) => {
  for (var e = 0; e < a; e++) {
    var f = Q[c](), g = f && qc(d);
    f ? (f.name = g, d[g] = f) : T ||= 1282;
    r[b + 4 * e >> 2] = g;
  }
}, Ub = (a, b) => {
  a.Ye || (a.Ye = a.getContext, a.getContext = function(d, e) {
    e = a.Ye(d, e);
    return "webgl" == d == e instanceof WebGLRenderingContext ? e : null;
  });
  var c = a.getContext("webgl", b);
  return c ? sc(c, b) : 0;
}, sc = (a, b) => {
  var c = qc(Vb), d = {handle:c, attributes:b, version:b.Jg, pf:a};
  a.canvas && (a.canvas.Df = d);
  Vb[c] = d;
  if ("undefined" == typeof b.eh || b.eh) {
    if ((a = d) || (a = tc), !a.rh) {
      a.rh = !0;
      a = a.pf;
      a.ri = a.getExtension("WEBGL_multi_draw");
      a.hh = a.getExtension("EXT_polygon_offset_clamp");
      a.gh = a.getExtension("EXT_clip_control");
      a.Kh = a.getExtension("WEBGL_polygon_mode");
      cc(a);
      dc(a);
      ec(a);
      a.lf = a.getExtension("EXT_disjoint_timer_query");
      for (var e of fc(a)) {
        e.includes("lose_context") || e.includes("debug") || a.getExtension(e);
      }
    }
  }
  return c;
}, Wb = a => {
  tc = Vb[a];
  h.ctx = Q = tc?.pf;
}, Tb = {}, T, tc, uc = a => {
  var b = Va(a) + 1, c = U(b);
  c && E(a, q, c, b);
  return c;
}, Jc = a => {
  function b() {
    return c < vc ? (Jb(), !1) : !0;
  }
  wc = a;
  var c = vc;
  xc = !1;
  yc = function() {
    if (!oa) {
      if (0 < zc.length) {
        var d = zc.shift();
        d.mi(d.Mh);
        if (Ac) {
          var e = Ac, f = 0 == e % 1 ? e - 1 : Math.floor(e);
          Ac = d.Yh ? f : (8 * e + (f + .5)) / 9;
        }
        h.setStatus && (d = h.statusMessage || "Please wait...", e = Ac ?? 0, f = Bc.ei ?? 0, e ? e < f ? h.setStatus("{message} ({expected - remaining}/{expected})") : h.setStatus(d) : h.setStatus(""));
        b() && setTimeout(yc, 0);
      } else {
        if (b()) {
          if (Cc = Cc + 1 | 0, 1 == Dc && 1 < Ec && 0 != Cc % Ec) {
            Fc();
          } else {
            0 == Dc && (Gc = performance.now());
            a: {
              if (!oa) {
                for (d of Hc) {
                  if (!1 === d()) {
                    break a;
                  }
                }
                Kb(a);
                for (e of Ic) {
                  e();
                }
              }
            }
            b() && Fc();
          }
        }
      }
    }
  };
}, xc = !1, Fc = null, vc = 0, wc = null, Dc = 0, Ec = 0, Cc = 0, zc = [], Hc = [], Ic = [];
function Kc() {
  Fc = null;
  vc++;
}
function Lc() {
  vc++;
  var a = Dc, b = Ec, c = wc;
  wc = null;
  Jc(c);
  Mc(a, b);
  Fc();
}
var Nc = 0;
function Oc(a) {
  if (globalThis.requestAnimationFrame) {
    requestAnimationFrame(a);
  } else {
    var b = Date.now();
    if (0 === Nc) {
      Nc = b + 1e3 / 60;
    } else {
      for (; b + 2 >= Nc;) {
        Nc += 1e3 / 60;
      }
    }
    setTimeout(a, Math.max(Nc - b, 0));
  }
}
var Bc = {}, yc, Ac, Gc, Pc, Mc = (a, b) => {
  Dc = a;
  Ec = b;
  if (wc) {
    if (xc ||= !0, 0 == a) {
      Fc = function() {
        setTimeout(yc, Math.max(0, Gc + b - performance.now()) | 0);
      };
    } else if (1 == a) {
      Fc = function() {
        Oc(yc);
      };
    } else {
      if (!Pc) {
        if (globalThis.setImmediate) {
          Pc = setImmediate;
        } else {
          var c = [];
          addEventListener("message", d => {
            if ("setimmediate" === d.data || "setimmediate" === d.data.target) {
              d.stopPropagation(), c.shift()();
            }
          }, !0);
          Pc = d => {
            c.push(d);
            ba ? (h.setImmediates ?? (h.setImmediates = []), h.setImmediates.push(d), postMessage({target:"setimmediate"})) : postMessage("setimmediate", "*");
          };
        }
      }
      Fc = function() {
        Pc(yc);
      };
    }
  }
}, Qc = [], Rc = (a, b) => {
  Qc.length = 0;
  for (var c; c = q[a++];) {
    var d = 105 != c;
    d &= 112 != c;
    b += d && b % 8 ? 4 : 0;
    Qc.push(112 == c ? v[b >> 2] : 106 == c ? z[b >> 3] : 105 == c ? r[b >> 2] : y[b >> 3]);
    b += d ? 8 : 4;
  }
  return Qc;
};
function Sc(a) {
  var b = V.Xe[a];
  b.target.removeEventListener(b.Ue, b.Eg, b.af);
  V.Xe.splice(a, 1);
}
function Tc(a, b, c) {
  function d(f, g) {
    if (f.length != g.length) {
      return !1;
    }
    for (var k in f) {
      if (f[k] != g[k]) {
        return !1;
      }
    }
    return !0;
  }
  for (var e of V.qf) {
    if (e.pg == a && d(e.yg, c)) {
      return;
    }
  }
  V.qf.push({pg:a, Mg:b, yg:c});
  V.qf.sort((f, g) => f.Mg < g.Mg);
}
function Uc(a) {
  V.qf = V.qf.filter(b => b.pg != a);
}
function Vc() {
  return navigator.userActivation ? navigator.userActivation.isActive : V.dg && V.Yg.If;
}
function Wc() {
  if (Vc()) {
    var a = V.qf;
    V.qf = [];
    for (var b of a) {
      b.pg(...b.yg);
    }
  }
}
function W(a) {
  if (!a.target) {
    return -4;
  }
  if (a.We) {
    a.Eg = function(c) {
      ++V.dg;
      V.Yg = a;
      Wc();
      a.df(c);
      Wc();
      --V.dg;
    }, a.target.addEventListener(a.Ue, a.Eg, a.af), V.Xe.push(a);
  } else {
    for (var b = 0; b < V.Xe.length; ++b) {
      V.Xe[b].target == a.target && V.Xe[b].Ue == a.Ue && Sc(b--);
    }
  }
  return 0;
}
function Xc(a) {
  return a ? a == window ? "#window" : a == screen ? "#screen" : a?.nodeName || "" : "";
}
var V = {Oh:0, cg:0, hg:0, Sf:0, ug:0, rg:0, ag:0, ci:0, ti:0, bi:0, bg:0, mg:0, tg:0, qg:0, xi() {
  for (; V.Xe.length;) {
    Sc(V.Xe.length - 1);
  }
  V.qf = [];
}, dg:0, qf:[], Xe:[], Dh:(a, b) => {
  for (var c = 0; c < V.Xe.length; ++c) {
    V.Xe[c].target != a || b && b != V.Xe[c].Ue || Sc(c--);
  }
}, yi(a) {
  let b = !1;
  for (let c = 0; c < V.Xe.length; ++c) {
    const d = V.Xe[c];
    d.target === a.target && d.Ze === a.Ze && d.We === a.We && d.bf === a.bf && (Sc(c--), b = !0);
  }
  return b ? 0 : -5;
}, fullscreenEnabled() {
  return document.fullscreenEnabled || document.webkitFullscreenEnabled;
}}, Yc = [0, globalThis.document ?? 0, globalThis.window ?? 0], X = a => {
  a = 2 < a ? a ? C(q, a) : "" : a;
  return Yc[a] || globalThis.document?.querySelector(a);
}, $c = a => {
  var b = Va(a) + 1, c = Zc(b);
  E(a, q, c, b);
  return c;
}, cd = a => {
  var b = ad(), c = Zc(8), d = c + 4;
  a = $c(a.id);
  if (a = X(a)) {
    r[c >> 2] = a.width, r[d >> 2] = a.height;
  }
  c = [r[c >> 2], r[d >> 2]];
  bd(b);
  return c;
}, dd = (a, b, c) => {
  a = X(a);
  if (!a) {
    return -4;
  }
  a.width = b;
  a.height = c;
  return 0;
}, ed = (a, b, c) => {
  if (a.Xh) {
    var d = ad();
    a = $c(a.id);
    dd(a, b, c);
    bd(d);
  } else {
    a.width = b, a.height = c;
  }
}, fd = {}, gd = a => {
  function b() {
    Lb() || (document.removeEventListener("fullscreenchange", b), document.removeEventListener("webkitfullscreenchange", b), ed(a, d, e), a.style.width = f, a.style.height = g, a.style.backgroundColor = k, n || (document.body.style.backgroundColor = "white"), document.body.style.backgroundColor = n, a.style.paddingLeft = p, a.style.paddingRight = t, a.style.paddingTop = u, a.style.paddingBottom = w, a.style.marginLeft = G, a.style.marginRight = H, a.style.marginTop = ja, a.style.marginBottom = ra, 
    document.body.style.margin = ka, document.documentElement.style.overflow = Mb, document.body.scroll = P, a.style.rf = be, a.Df && a.Df.pf.viewport(0, 0, d, e), fd.Jf && Y(fd.Jf, 37, 0, fd.zg));
  }
  var c = cd(a), d = c[0], e = c[1], f = a.style.width, g = a.style.height, k = a.style.backgroundColor, n = document.body.style.backgroundColor, p = a.style.paddingLeft, t = a.style.paddingRight, u = a.style.paddingTop, w = a.style.paddingBottom, G = a.style.marginLeft, H = a.style.marginRight, ja = a.style.marginTop, ra = a.style.marginBottom, ka = document.body.style.margin, Mb = document.documentElement.style.overflow, P = document.body.scroll, be = a.style.rf;
  document.addEventListener("fullscreenchange", b);
  document.addEventListener("webkitfullscreenchange", b);
}, hd = (a, b, c) => {
  a.style.paddingLeft = a.style.paddingRight = c + "px";
  a.style.paddingTop = a.style.paddingBottom = b + "px";
}, jd = a => 0 > Yc.indexOf(a) ? a.getBoundingClientRect() : {left:0, top:0}, kd = (a, b) => {
  if (0 != b.og || 0 != b.Xf) {
    gd(a);
    var c = b.Gh ? innerWidth : screen.width, d = b.Gh ? innerHeight : screen.height, e = jd(a), f = e.width;
    e = e.height;
    var g = cd(a), k = g[0];
    g = g[1];
    3 == b.og ? (hd(a, (d - e) / 2, (c - f) / 2), c = f, d = e) : 2 == b.og && (c * g < k * d ? (f = g * c / k, hd(a, (d - f) / 2, 0), d = f) : (f = k * d / g, hd(a, 0, (c - f) / 2), c = f));
    var n;
    (n = a.style).backgroundColor || (n.backgroundColor = "black");
    let p;
    (p = document.body.style).backgroundColor || (p.backgroundColor = "black");
    a.style.width = c + "px";
    a.style.height = d + "px";
    1 == b.jh && (a.style.rf = "optimizeSpeed", a.style.rf = "-moz-crisp-edges", a.style.rf = "-o-crisp-edges", a.style.rf = "-webkit-optimize-contrast", a.style.rf = "optimize-contrast", a.style.rf = "crisp-edges", a.style.rf = "pixelated");
    n = 2 == b.Xf ? devicePixelRatio : 1;
    0 != b.Xf && (c = c * n | 0, d = d * n | 0, ed(a, c, d), a.Df && a.Df.pf.viewport(0, 0, c, d));
  }
  if (a.requestFullscreen) {
    a.requestFullscreen();
  } else if (a.webkitRequestFullscreen) {
    a.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
  } else {
    return V.fullscreenEnabled() ? -3 : -1;
  }
  fd = b;
  b.Jf && Y(b.Jf, 37, 0, b.zg);
  return 0;
}, ld = a => {
  if (a.requestPointerLock) {
    a.requestPointerLock();
  } else {
    return document.body.requestPointerLock ? -3 : -1;
  }
  return 0;
}, md = (a, b) => {
  y[a >> 3] = b.timestamp;
  for (var c = 0; c < b.axes.length; ++c) {
    y[a + 8 * c + 16 >> 3] = b.axes[c];
  }
  for (c = 0; c < b.buttons.length; ++c) {
    y[a + 8 * c + 528 >> 3] = "object" == typeof b.buttons[c] ? b.buttons[c].value : b.buttons[c];
  }
  for (c = 0; c < b.buttons.length; ++c) {
    m[a + c + 1040] = "object" == typeof b.buttons[c] ? b.buttons[c].pressed : 1 == b.buttons[c];
  }
  m[a + 1104] = b.connected;
  r[a + 1108 >> 2] = b.index;
  r[a + 8 >> 2] = b.axes.length;
  r[a + 12 >> 2] = b.buttons.length;
  E(b.id, q, a + 1112, 64);
  E(b.mapping, q, a + 1176, 64);
}, nd = [], od = (a, b, c, d, e, f, g, k) => {
  b = R[b];
  if (a = Q[a](b, c)) {
    d = k && E(a.name, q, k, d), e && (r[e >> 2] = d), f && (r[f >> 2] = a.size), g && (r[g >> 2] = a.type);
  }
}, pd = (a, b, c) => {
  if (b) {
    var d = void 0;
    switch(a) {
      case 36346:
        d = 1;
        break;
      case 36344:
        0 != c && 1 != c && (T ||= 1280);
        return;
      case 36345:
        d = 0;
        break;
      case 34466:
        var e = Q.getParameter(34467);
        d = e ? e.length : 0;
    }
    if (void 0 === d) {
      switch(e = Q.getParameter(a), typeof e) {
        case "number":
          d = e;
          break;
        case "boolean":
          d = e ? 1 : 0;
          break;
        case "string":
          T ||= 1280;
          return;
        case "object":
          if (null === e) {
            switch(a) {
              case 34964:
              case 35725:
              case 34965:
              case 36006:
              case 36007:
              case 32873:
              case 34229:
              case 34068:
                d = 0;
                break;
              default:
                T ||= 1280;
                return;
            }
          } else {
            if (e instanceof Float32Array || e instanceof Uint32Array || e instanceof Int32Array || e instanceof Array) {
              for (a = 0; a < e.length; ++a) {
                switch(c) {
                  case 0:
                    r[b + 4 * a >> 2] = e[a];
                    break;
                  case 2:
                    x[b + 4 * a >> 2] = e[a];
                    break;
                  case 4:
                    m[b + a] = e[a] ? 1 : 0;
                }
              }
              return;
            }
            try {
              d = e.name | 0;
            } catch (f) {
              T ||= 1280;
              l(`GL_INVALID_ENUM in glGet${c}v: Unknown object returned from WebGL getParameter(${a})! (error: ${f})`);
              return;
            }
          }
          break;
        default:
          T ||= 1280;
          l(`GL_INVALID_ENUM in glGet${c}v: Native code calling glGet${c}v(${a}) and it returns ${e} of type ${typeof e}!`);
          return;
      }
    }
    switch(c) {
      case 1:
        c = d;
        v[b >> 2] = c;
        v[b + 4 >> 2] = (c - v[b >> 2]) / 4294967296;
        break;
      case 0:
        r[b >> 2] = d;
        break;
      case 2:
        x[b >> 2] = d;
        break;
      case 4:
        m[b] = d ? 1 : 0;
    }
  } else {
    T ||= 1281;
  }
}, qd = (a, b, c) => {
  if (c) {
    a = Q.lf.getQueryObjectEXT(mc[a], b);
    var d;
    "boolean" == typeof a ? d = a ? 1 : 0 : d = a;
    v[c >> 2] = d;
    v[c + 4 >> 2] = (d - v[c >> 2]) / 4294967296;
  } else {
    T ||= 1281;
  }
}, rd = (a, b, c) => {
  if (c) {
    a = Q.lf.getQueryObjectEXT(mc[a], b);
    var d;
    "boolean" == typeof a ? d = a ? 1 : 0 : d = a;
    r[c >> 2] = d;
  } else {
    T ||= 1281;
  }
}, sd = () => {
  var a = fc(Q);
  return a = a.concat(a.map(b => "GL_" + b));
}, td = a => "]" == a.slice(-1) && a.lastIndexOf("["), ud = a => {
  var b = a.Hf, c = a.Pg, d;
  if (!b) {
    a.Hf = b = {};
    a.Og = {};
    var e = Q.getProgramParameter(a, 35718);
    for (d = 0; d < e; ++d) {
      var f = Q.getActiveUniform(a, d);
      var g = f.name;
      f = f.size;
      var k = td(g);
      k = 0 < k ? g.slice(0, k) : g;
      var n = a.sg;
      a.sg += f;
      c[k] = [f, n];
      for (g = 0; g < f; ++g) {
        b[n] = g, a.Og[n++] = k;
      }
    }
  }
}, Z = a => {
  var b = Q.Zg;
  if (b) {
    var c = b.Hf[a];
    "number" == typeof c && (b.Hf[a] = c = Q.getUniformLocation(b, b.Og[a] + (0 < c ? `[${c}]` : "")));
    return c;
  }
  T ||= 1282;
}, vd = (a, b, c, d) => {
  if (c) {
    if (a = R[a], ud(a), a = Q.getUniform(a, Z(b)), "number" == typeof a || "boolean" == typeof a) {
      switch(d) {
        case 0:
          r[c >> 2] = a;
          break;
        case 2:
          x[c >> 2] = a;
      }
    } else {
      for (b = 0; b < a.length; b++) {
        switch(d) {
          case 0:
            r[c + 4 * b >> 2] = a[b];
            break;
          case 2:
            x[c + 4 * b >> 2] = a[b];
        }
      }
    }
  } else {
    T ||= 1281;
  }
}, wd = (a, b, c, d) => {
  if (c) {
    if (a = Q.getVertexAttrib(a, b), 34975 == b) {
      r[c >> 2] = a && a.name;
    } else if ("number" == typeof a || "boolean" == typeof a) {
      switch(d) {
        case 0:
          r[c >> 2] = a;
          break;
        case 2:
          x[c >> 2] = a;
          break;
        case 5:
          r[c >> 2] = Math.fround(a);
      }
    } else {
      for (b = 0; b < a.length; b++) {
        switch(d) {
          case 0:
            r[c + 4 * b >> 2] = a[b];
            break;
          case 2:
            x[c + 4 * b >> 2] = a[b];
            break;
          case 5:
            r[c + 4 * b >> 2] = Math.fround(a[b]);
        }
      }
    }
  } else {
    T ||= 1281;
  }
}, xd = (a, b, c, d, e) => {
  a -= 5120;
  a = 1 == a ? q : 4 == a ? r : 6 == a ? x : 5 == a || 28922 == a ? v : ua;
  b = d * ((pc || c) * ({5:3, 6:4, 8:2, 29502:3, 29504:4}[b - 6402] || 1) * a.BYTES_PER_ELEMENT + oc - 1 & -oc);
  return a.subarray(e >>> 31 - Math.clz32(a.BYTES_PER_ELEMENT), e + b >>> 31 - Math.clz32(a.BYTES_PER_ELEMENT));
}, yd = [], zd = [], Ad = (a, b) => {
  if (!V.fullscreenEnabled()) {
    return -1;
  }
  a = X(a);
  return a ? a.requestFullscreen || a.webkitRequestFullscreen ? Vc() ? kd(a, b) : b.dh ? (Tc(kd, 1, [a, b]), 1) : -2 : -3 : -4;
}, Bd = () => {
  try {
    if (navigator.getGamepads) {
      return (V.Of = navigator.getGamepads()) ? 0 : -1;
    }
  } catch (a) {
    navigator.getGamepads = null;
  }
  return -1;
}, Cd = (a, b) => {
  var c = {target:X(2), Ue:"beforeunload", Ze:28, bf:a, We:b, df:d => {
    var e = Y(b, 28, 0, a);
    e &&= e ? C(q, e) : "";
    if (e) {
      return d.preventDefault(), d.returnValue = e;
    }
  }, af:!0};
  return W(c);
}, Dd = (a, b, c, d, e, f) => {
  V.ag || (V.ag = U(256));
  a = {target:X(a), Ue:f, Ze:e, bf:b, We:d, df:g => {
    var k = g.target.id ? g.target.id : "", n = V.ag;
    E(Xc(g.target), q, n + 0, 128);
    E(k, q, n + 128, 128);
    Y(d, e, n, b) && g.preventDefault();
  }, af:c};
  return W(a);
}, Ed = (a, b, c, d, e) => {
  V.bg || (V.bg = U(276));
  return W({target:a, Ue:e, Ze:19, bf:b, We:d, df:f => {
    var g = V.bg, k = Lb(), n = !!k;
    m[g] = n;
    m[g + 1] = V.fullscreenEnabled();
    var p = n ? k : V.Ah, t = p?.id || "";
    E(Xc(p), q, g + 2, 128);
    E(t, q, g + 130, 128);
    r[g + 260 >> 2] = p ? p.clientWidth : 0;
    r[g + 264 >> 2] = p ? p.clientHeight : 0;
    r[g + 268 >> 2] = screen.width;
    r[g + 272 >> 2] = screen.height;
    n && (V.Ah = k);
    Y(d, 19, g, b) && f.preventDefault();
  }, af:c});
}, Fd = (a, b, c, d, e) => {
  V.cg || (V.cg = U(1240));
  b = {target:X(2), If:!0, Ue:e, Ze:d, bf:a, We:c, df:f => {
    var g = V.cg;
    md(g, f.gamepad);
    Y(c, d, g, a) && f.preventDefault();
  }, af:b};
  return W(b);
}, Gd = (a, b, c, d, e, f) => {
  V.hg || (V.hg = U(160));
  a = {target:X(a), Ue:f, Ze:e, bf:b, We:d, df:g => {
    var k = V.hg;
    y[k >> 3] = g.timeStamp;
    var n = k >> 2;
    r[n + 2] = g.location;
    m[k + 12] = g.ctrlKey;
    m[k + 13] = g.shiftKey;
    m[k + 14] = g.altKey;
    m[k + 15] = g.metaKey;
    m[k + 16] = g.repeat;
    r[n + 5] = g.charCode;
    r[n + 6] = g.keyCode;
    r[n + 7] = g.which;
    E(g.key || "", q, k + 32, 32);
    E(g.code || "", q, k + 64, 32);
    E(g.char || "", q, k + 96, 32);
    E(g.locale || "", q, k + 128, 32);
    Y(d, e, k, b) && g.preventDefault();
  }, af:c};
  return W(a);
}, Hd = (a, b, c) => {
  y[a >> 3] = b.timeStamp;
  var d = a >> 2;
  r[d + 2] = b.screenX;
  r[d + 3] = b.screenY;
  r[d + 4] = b.clientX;
  r[d + 5] = b.clientY;
  m[a + 24] = b.ctrlKey;
  m[a + 25] = b.shiftKey;
  m[a + 26] = b.altKey;
  m[a + 27] = b.metaKey;
  ta[2 * d + 14] = b.button;
  ta[2 * d + 15] = b.buttons;
  r[d + 8] = b.movementX;
  r[d + 9] = b.movementY;
  a = jd(c);
  r[d + 10] = b.clientX - (a.left | 0);
  r[d + 11] = b.clientY - (a.top | 0);
}, Id = (a, b, c, d, e, f) => {
  V.Sf || (V.Sf = U(64));
  a = X(a);
  return W({target:a, If:"mousemove" != f && "mouseenter" != f && "mouseleave" != f, Ue:f, Ze:e, bf:b, We:d, df:g => {
    Hd(V.Sf, g, a);
    Y(d, e, V.Sf, b) && g.preventDefault();
  }, af:c});
}, Jd = (a, b, c, d) => {
  V.mg || (V.mg = U(257));
  return W({target:a, Ue:"pointerlockchange", Ze:20, bf:b, We:d, df:e => {
    var f = V.mg, g = document.pointerLockElement;
    m[f] = !!g;
    var k = g?.id || "";
    E(Xc(g), q, f + 1, 128);
    E(k, q, f + 129, 128);
    Y(d, 20, f, b) && e.preventDefault();
  }, af:c});
}, Kd = (a, b, c, d) => {
  V.rg || (V.rg = U(36));
  a = X(a);
  return W({target:a, Ue:"resize", Ze:10, bf:b, We:d, df:e => {
    if (e.target == a) {
      var f = document.body;
      if (f) {
        var g = V.rg;
        r[g >> 2] = 0;
        r[g + 4 >> 2] = f.clientWidth;
        r[g + 8 >> 2] = f.clientHeight;
        r[g + 12 >> 2] = innerWidth;
        r[g + 16 >> 2] = innerHeight;
        r[g + 20 >> 2] = outerWidth;
        r[g + 24 >> 2] = outerHeight;
        r[g + 28 >> 2] = pageXOffset | 0;
        r[g + 32 >> 2] = pageYOffset | 0;
        Y(d, 10, g, b) && e.preventDefault();
      }
    }
  }, af:c});
}, Ld = (a, b, c, d, e, f) => {
  V.qg || (V.qg = U(1552));
  a = X(a);
  return W({target:a, If:"touchstart" == f || "touchend" == f, Ue:f, Ze:e, bf:b, We:d, df:g => {
    var k = {}, n = g.touches;
    for (var p of n) {
      p.Hg = p.Kg = 0, k[p.identifier] = p;
    }
    for (var t of g.changedTouches) {
      t.Hg = 1, k[t.identifier] = t;
    }
    for (var u of g.targetTouches) {
      k[u.identifier].Kg = 1;
    }
    n = V.qg;
    y[n >> 3] = g.timeStamp;
    m[n + 12] = g.ctrlKey;
    m[n + 13] = g.shiftKey;
    m[n + 14] = g.altKey;
    m[n + 15] = g.metaKey;
    p = n + 16;
    t = jd(a);
    u = 0;
    for (let w of Object.values(k)) {
      if (k = p >> 2, r[k] = w.identifier, r[k + 1] = w.screenX, r[k + 2] = w.screenY, r[k + 3] = w.clientX, r[k + 4] = w.clientY, r[k + 5] = w.pageX, r[k + 6] = w.pageY, m[p + 28] = w.Hg, m[p + 29] = w.Kg, r[k + 8] = w.clientX - (t.left | 0), r[k + 9] = w.clientY - (t.top | 0), p += 48, 31 < ++u) {
        break;
      }
    }
    r[n + 8 >> 2] = u;
    Y(d, e, n, b) && g.preventDefault();
  }, af:c});
}, Md = (a, b, c) => {
  var d = Yc[1];
  V.tg || (V.tg = U(8));
  return W({target:d, Ue:"visibilitychange", Ze:21, bf:a, We:c, df:e => {
    var f = V.tg, g = ["hidden", "visible", "prerender", "unloaded"].indexOf(document.visibilityState);
    m[f] = document.hidden;
    r[f + 4 >> 2] = g;
    Y(c, 21, f, a) && e.preventDefault();
  }, af:b});
}, Nd = (a, b, c, d) => {
  V.ug || (V.ug = U(96));
  return W({target:a, If:!0, Ue:"wheel", Ze:9, bf:b, We:d, df:e => {
    var f = V.ug;
    Hd(f, e, a);
    y[f + 64 >> 3] = e.deltaX;
    y[f + 72 >> 3] = e.deltaY;
    y[f + 80 >> 3] = e.deltaZ;
    r[f + 88 >> 2] = e.deltaMode;
    Y(d, 9, f, b) && e.preventDefault();
  }, af:c});
}, Od = {}, Qd = () => {
  if (!Pd) {
    var a = {USER:"web_user", LOGNAME:"web_user", PATH:"/", PWD:"/", HOME:"/home/web_user", LANG:(globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _:da || "./this.program"}, b;
    for (b in Od) {
      void 0 === Od[b] ? delete a[b] : a[b] = Od[b];
    }
    var c = [];
    for (b in a) {
      c.push(`${b}=${a[b]}`);
    }
    Pd = c;
  }
  return Pd;
}, Pd, Rd = a => {
  for (var b of ["keydown", "mousedown", "touchstart"]) {
    for (var c of [document, document.getElementById("canvas")]) {
      c?.addEventListener(b, () => {
        "suspended" === a.state && a.resume();
      }, {once:!0});
    }
  }
}, Sd = a => {
  try {
    a();
  } catch (b) {
    A(b);
  }
};
function Td(a) {
  var b = (...c) => {
    Ud.push(a);
    try {
      return a(...c);
    } finally {
      oa || (Ud.pop(), Vd && 1 === Wd && 0 === Ud.length && (Wd = 0, Sd(Xd), "undefined" != typeof Fibers && Fibers.Ai()));
    }
  };
  Yd.set(a, b);
  return b;
}
var Wd = 0, Vd = null, Zd = 0, Ud = [], $d = new Map(), ae = new Map(), Yd = new Map(), ce = 0, de = null, ee = [];
function fe() {
  return new Promise((a, b) => {
    de = {resolve:a, reject:b};
  });
}
function ge() {
  var a = U(65548), b = a + 12;
  v[a >> 2] = b;
  v[a + 4 >> 2] = b + 65536;
  b = Ud[0];
  if (!$d.has(b)) {
    var c = ce++;
    $d.set(b, c);
    ae.set(c, b);
  }
  b = $d.get(b);
  r[a + 8 >> 2] = b;
  return a;
}
function he() {
  var a = ae.get(r[Vd + 8 >> 2]);
  a = Yd.get(a);
  return Kb(a);
}
function ie(a) {
  if (!oa) {
    if (0 === Wd) {
      var b = !1, c = !1;
      a((d = 0) => {
        if (!oa && (Zd = d, b = !0, c)) {
          Wd = 2;
          Sd(() => je(Vd));
          "undefined" != typeof Bc && wc && Lc();
          d = !1;
          try {
            var e = he();
          } catch (k) {
            e = k, d = !0;
          }
          var f = !1;
          if (!Vd) {
            var g = de;
            g && (de = null, (d ? g.reject : g.resolve)(e), f = !0);
          }
          if (d && !f) {
            throw e;
          }
        }
      });
      c = !0;
      b || (Wd = 1, Vd = ge(), "undefined" != typeof Bc && wc && Kc(), Sd(() => ke(Vd)));
    } else {
      2 === Wd ? (Wd = 0, Sd(le), me(Vd), Vd = null, ee.forEach(Kb)) : A(`invalid state: ${Wd}`);
    }
    return Zd;
  }
}
var ne = a => ie(async b => {
  b(await a());
});
D.ai = (a, b, c, d, e, f, g, k, n, p) => {
  ob(a, b, c, d, e, k, n, p).then(f).catch(g);
};
D.ui = ob;
D.mf = Array(4096);
D.Qe(F, {}, "/");
D.mkdir("/tmp");
D.mkdir("/home");
D.mkdir("/home/web_user");
(function() {
  D.mkdir("/dev");
  Za(D.xf(1, 3), {read:() => 0, write:(d, e, f, g) => g, Ve:() => 0});
  zb("/dev/null", D.xf(1, 3));
  Ya(D.xf(5, 0), ab);
  Ya(D.xf(6, 0), bb);
  zb("/dev/tty", D.xf(5, 0));
  zb("/dev/tty1", D.xf(6, 0));
  var a = new Uint8Array(1024), b = 0, c = () => {
    0 === b && (Ra(a), b = a.byteLength);
    return a[--b];
  };
  D.tf("/dev", "random", c);
  D.tf("/dev", "urandom", c);
  D.mkdir("/dev/shm");
  D.mkdir("/dev/shm/tmp");
})();
(function() {
  D.mkdir("/proc");
  var a = D.mkdir("/proc/self");
  D.mkdir("/proc/self/fd");
  D.Qe({Qe() {
    var b = D.createNode(a, "fd", 16895, 73);
    b.Oe = {Ve:F.Oe.Ve};
    b.Ne = {lookup(c, d) {
      c = +d;
      var e = M(c);
      c = {parent:null, Qe:{Ef:"fake"}, Ne:{readlink:() => e.path}, id:c + 1};
      return c.parent = c;
    }, readdir() {
      return Array.from(D.streams.entries()).filter(([, c]) => c).map(([c]) => c.toString());
    }};
    return b;
  }}, {}, "/proc/self/fd");
})();
D.ih = {MEMFS:F, IDBFS:K};
h.requestAnimationFrame = Oc;
h.pauseMainLoop = Kc;
h.resumeMainLoop = Lc;
h.preMainLoop && Hc.push(h.preMainLoop);
h.postMainLoop && Ic.push(h.postMainLoop);
for (let a = 0; 32 > a; ++a) {
  nd.push(Array(a));
}
for (var oe = new Float32Array(288), pe = 0; 288 >= pe; ++pe) {
  yd[pe] = oe.subarray(0, pe);
}
var qe = new Int32Array(288);
for (pe = 0; 288 >= pe; ++pe) {
  zd[pe] = qe.subarray(0, pe);
}
h.noExitRuntime && (Ia = h.noExitRuntime);
h.preloadPlugins && (jb = h.preloadPlugins);
h.print && (ma = h.print);
h.printErr && (l = h.printErr);
h.wasmBinary && (na = h.wasmBinary);
h.thisProgram && (da = h.thisProgram);
if (h.preInit) {
  for ("function" == typeof h.preInit && (h.preInit = [h.preInit]); 0 < h.preInit.length;) {
    h.preInit.shift()();
  }
}
h.ccall = (a, b, c, d, e) => {
  function f(u) {
    --Hb;
    0 !== n && bd(n);
    return "string" === b ? u ? C(q, u) : "" : "boolean" === b ? !!u : u;
  }
  var g = {string:u => {
    var w = 0;
    null !== u && void 0 !== u && 0 !== u && (w = $c(u));
    return w;
  }, array:u => {
    var w = Zc(u.length);
    m.set(u, w);
    return w;
  }};
  a = h["_" + a];
  var k = [], n = 0;
  if (d) {
    for (var p = 0; p < d.length; p++) {
      var t = g[c[p]];
      t ? (0 === n && (n = ad()), k[p] = t(d[p])) : k[p] = d[p];
    }
  }
  c = Vd;
  d = a(...k);
  e = e?.async;
  Hb += 1;
  if (Vd != c) {
    return fe().then(f);
  }
  d = f(d);
  return e ? Promise.resolve(d) : d;
};
h.createContext = Sb;
h.FS = D;
var re = {409786:a => {
  a = (a ? C(q, a) : "") + "\n\nAbort/Retry/Ignore/AlwaysIgnore? [ariA] :";
  a = window.prompt(a, "i");
  null === a && (a = "i");
  return 1 === a.length ? a.charCodeAt(0) : -1;
}, 410001:() => "undefined" !== typeof AudioContext || "undefined" !== typeof webkitAudioContext ? !0 : !1, 410148:() => "undefined" !== typeof navigator.mediaDevices && "undefined" !== typeof navigator.mediaDevices.getUserMedia || "undefined" !== typeof navigator.webkitGetUserMedia ? !0 : !1, 410382:a => {
  "undefined" === typeof h.SDL2 && (h.SDL2 = {});
  var b = h.SDL2;
  a ? b.capture = {} : b.audio = {};
  b.Re || ("undefined" !== typeof AudioContext ? b.Re = new AudioContext() : "undefined" !== typeof webkitAudioContext && (b.Re = new webkitAudioContext()), b.Re && "undefined" === typeof navigator.userActivation && Rd(b.Re));
  return void 0 === b.Re ? -1 : 0;
}, 410934:() => h.SDL2.Re.sampleRate, 411002:(a, b, c, d) => {
  function e() {
  }
  function f(k) {
    void 0 !== g.capture.jf && (clearInterval(g.capture.jf), g.capture.jf = void 0, g.capture.zf = void 0);
    g.capture.jg = g.Re.createMediaStreamSource(k);
    g.capture.gf = g.Re.createScriptProcessor(b, a, 1);
    g.capture.gf.onaudioprocess = function(n) {
      void 0 !== g && void 0 !== g.capture && (n.outputBuffer.getChannelData(0).fill(0), g.capture.Yf = n.inputBuffer, Ha(c, [d]));
    };
    g.capture.jg.connect(g.capture.gf);
    g.capture.gf.connect(g.Re.destination);
    g.capture.stream = k;
  }
  var g = h.SDL2;
  g.capture.zf = g.Re.createBuffer(a, b, g.Re.sampleRate);
  g.capture.zf.getChannelData(0).fill(0);
  g.capture.jf = setInterval(function() {
    g.capture.Yf = g.capture.zf;
    Ha(c, [d]);
  }, b / g.Re.sampleRate * 1e3);
  void 0 !== navigator.mediaDevices && void 0 !== navigator.mediaDevices.getUserMedia ? navigator.mediaDevices.getUserMedia({audio:!0, video:!1}).then(f).catch(e) : void 0 !== navigator.webkitGetUserMedia && navigator.webkitGetUserMedia({audio:!0, video:!1}, f, e);
}, 412695:(a, b, c, d) => {
  var e = h.SDL2;
  e.audio.gf = e.Re.createScriptProcessor(b, 0, a);
  e.audio.gf.onaudioprocess = function(f) {
    void 0 !== e && void 0 !== e.audio && (void 0 !== e.audio.jf && (clearInterval(e.audio.jf), e.audio.jf = void 0, e.audio.zf = void 0), e.audio.Lf = f.outputBuffer, Ha(c, [d]));
  };
  e.audio.gf.connect(e.Re.destination);
  "suspended" === e.Re.state && (e.audio.zf = e.Re.createBuffer(a, b, e.Re.sampleRate), e.audio.zf.getChannelData(0).fill(0), e.audio.jf = setInterval(function() {
    "undefined" !== typeof navigator.userActivation && navigator.userActivation.hasBeenActive && e.Re.resume();
    e.audio.Lf = e.audio.zf;
    Ha(c, [d]);
    e.audio.Lf = void 0;
  }, b / e.Re.sampleRate * 1e3));
}, 413870:(a, b) => {
  for (var c = h.SDL2, d = c.capture.Yf.numberOfChannels, e = 0; e < d; ++e) {
    var f = c.capture.Yf.getChannelData(e);
    if (f.length != b) {
      throw "Web Audio capture buffer length mismatch! Destination size: " + f.length + " samples vs expected " + b + " samples!";
    }
    if (1 == d) {
      for (var g = 0; g < b; ++g) {
        Ja(a + 4 * g, f[g]);
      }
    } else {
      for (g = 0; g < b; ++g) {
        Ja(a + 4 * (g * d + e), f[g]);
      }
    }
  }
}, 414475:(a, b) => {
  var c = h.SDL2;
  a >>>= 2;
  for (var d = c.audio.Lf.numberOfChannels, e = 0; e < d; ++e) {
    var f = c.audio.Lf.getChannelData(e);
    if (f.length != b) {
      throw "Web Audio output buffer length mismatch! Destination size: " + f.length + " samples vs expected " + b + " samples!";
    }
    for (var g = 0; g < b; ++g) {
      f[g] = x[a + (g * d + e)];
    }
  }
}, 414964:a => {
  var b = h.SDL2;
  if (a) {
    void 0 !== b.capture.jf && clearInterval(b.capture.jf);
    if (void 0 !== b.capture.stream) {
      a = b.capture.stream.getAudioTracks();
      for (var c = 0; c < a.length; c++) {
        b.capture.stream.removeTrack(a[c]);
      }
    }
    void 0 !== b.capture.gf && (b.capture.gf.onaudioprocess = function() {
    }, b.capture.gf.disconnect());
    void 0 !== b.capture.jg && b.capture.jg.disconnect();
    b.capture = void 0;
  } else {
    void 0 != b.audio.gf && b.audio.gf.disconnect(), void 0 !== b.audio.jf && clearInterval(b.audio.jf), b.audio = void 0;
  }
  void 0 !== b.Re && void 0 === b.audio && void 0 === b.capture && (b.Re.close(), b.Re = void 0);
}, 415970:(a, b, c) => {
  h.SDL2 || (h.SDL2 = {});
  var d = h.SDL2;
  d.Xg !== h.canvas && (d.Kf = Sb(h.canvas, !1, !0), d.Xg = h.canvas);
  if (d.w !== a || d.h !== b || d.qh !== d.Kf) {
    d.image = d.Kf.createImageData(a, b), d.w = a, d.h = b, d.qh = d.Kf;
  }
  a = d.image.data;
  b = c / 4;
  var e = 0;
  if ("undefined" !== typeof CanvasPixelArray && a instanceof CanvasPixelArray) {
    for (c = a.length; e < c;) {
      var f = r[b];
      a[e] = f & 255;
      a[e + 1] = f >> 8 & 255;
      a[e + 2] = f >> 16 & 255;
      a[e + 3] = 255;
      b++;
      e += 4;
    }
  } else {
    if (d.ah !== a && (d.$g = new Int32Array(a.buffer), d.bh = new Uint8Array(a.buffer), d.ah = a), a = d.$g, c = a.length, a.set(r.subarray(b, b + c)), a = d.bh, b = 3, e = b + 4 * c, 0 == c % 8) {
      for (; b < e;) {
        a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0, a[b] = 255, b = b + 4 | 0;
      }
    } else {
      for (; b < e;) {
        a[b] = 255, b = b + 4 | 0;
      }
    }
  }
  d.Kf.putImageData(d.image, 0, 0);
}, 417436:(a, b, c, d, e) => {
  var f = document.createElement("canvas");
  f.width = a;
  f.height = b;
  var g = f.getContext("2d");
  a = g.createImageData(a, b);
  b = a.data;
  e /= 4;
  var k = 0, n;
  if ("undefined" !== typeof CanvasPixelArray && b instanceof CanvasPixelArray) {
    for (n = b.length; k < n;) {
      var p = r[e];
      b[k] = p & 255;
      b[k + 1] = p >> 8 & 255;
      b[k + 2] = p >> 16 & 255;
      b[k + 3] = p >> 24 & 255;
      e++;
      k += 4;
    }
  } else {
    b = new Int32Array(b.buffer), n = b.length, b.set(r.subarray(e, e + n));
  }
  g.putImageData(a, 0, 0);
  c = 0 === c && 0 === d ? "url(" + f.toDataURL() + "), auto" : "url(" + f.toDataURL() + ") " + c + " " + d + ", auto";
  d = U(c.length + 1);
  E(c, q, d, c.length + 1);
  return d;
}, 418424:a => {
  h.canvas && (h.canvas.style.cursor = a ? C(q, a) : "");
}, 418507:() => {
  h.canvas && (h.canvas.style.cursor = "none");
}, 418576:() => window.innerWidth, 418606:() => window.innerHeight, 418637:(a, b) => {
  alert((a ? C(q, a) : "") + "\n\n" + (b ? C(q, b) : ""));
}}, me, U, bd, Zc, ad, dynCall_v, dynCall_vi, dynCall_vii, dynCall_iii, Y, ke, Xd, je, le, xa, se = {b:(a, b, c, d) => A(`Assertion failed: ${a ? C(q, a) : ""}, at: ` + [b ? b ? C(q, b) : "" : "unknown filename", c, d ? d ? C(q, d) : "" : "unknown function"]), Jb:function(a) {
  return ne(async() => {
    var b = a ? C(q, a) : "";
    try {
      eb(b), D.Qe(K, {}, b), await new Promise(function(c) {
        D.Cf(!0, function(d) {
          d && console.warn("FT2: could not read saved settings:", d);
          c();
        });
      });
    } catch (c) {
      console.warn("FT2: persistent storage unavailable, settings will not be kept:", c);
    }
  });
}, db:function(a) {
  try {
    return a = a ? C(q, a) : "", D.chdir(a), 0;
  } catch (b) {
    if ("undefined" == typeof D || "ErrnoError" !== b.name) {
      throw b;
    }
    return -b.Se;
  }
}, eb:function(a, b, c) {
  try {
    b = b ? C(q, b) : "";
    b = Eb(a, b);
    if (c & -8) {
      return -28;
    }
    var d = L(b, {$e:!0}).node;
    if (!d) {
      return -44;
    }
    a = "";
    c & 4 && (a += "r");
    c & 2 && (a += "w");
    c & 1 && (a += "x");
    return a && pb(d, a) ? -2 : 0;
  } catch (e) {
    if ("undefined" == typeof D || "ErrnoError" !== e.name) {
      throw e;
    }
    return -e.Se;
  }
}, H:function(a, b, c) {
  Fb = c;
  try {
    var d = M(a);
    switch(b) {
      case 0:
        var e = Gb();
        if (0 > e) {
          break;
        }
        for (; D.streams[e];) {
          e++;
        }
        return vb(d, e).fd;
      case 1:
      case 2:
        return 0;
      case 3:
        return d.flags;
      case 4:
        return e = Gb(), d.flags |= e, 0;
      case 12:
        return e = Gb(), ta[e + 0 >> 1] = 2, 0;
      case 13:
      case 14:
        return 0;
    }
    return -28;
  } catch (f) {
    if ("undefined" == typeof D || "ErrnoError" !== f.name) {
      throw f;
    }
    return -f.Se;
  }
}, $a:function(a, b) {
  try {
    if (0 === b) {
      return -28;
    }
    var c = D.cwd(), d = Va(c) + 1;
    if (b < d) {
      return -68;
    }
    E(c, q, a, b);
    return d;
  } catch (e) {
    if ("undefined" == typeof D || "ErrnoError" !== e.name) {
      throw e;
    }
    return -e.Se;
  }
}, Va:function(a, b, c) {
  try {
    var d = M(a);
    d.uf || (d.uf = D.readdir(d.path));
    a = 0;
    var e = D.Ve(d, 0, 1), f = Math.floor(e / 280), g = Math.min(d.uf.length, f + Math.floor(c / 280));
    for (c = f; c < g; c++) {
      var k = d.uf[c];
      if ("." === k) {
        var n = d.node.id;
        var p = 4;
      } else if (".." === k) {
        n = L(d.path, {parent:!0}).node.id, p = 4;
      } else {
        try {
          var t = J(d.node, k);
        } catch (u) {
          if (28 === u?.Se) {
            continue;
          }
          throw u;
        }
        n = t.id;
        p = 8192 === (t.mode & 61440) ? 2 : I(t.mode) ? 4 : 40960 === (t.mode & 61440) ? 10 : 8;
      }
      z[b + a >> 3] = BigInt(n);
      z[b + a + 8 >> 3] = BigInt(280 * (c + 1));
      ta[b + a + 16 >> 1] = 280;
      m[b + a + 18] = p;
      E(k, q, b + a + 19, 256);
      a += 280;
    }
    D.Ve(d, 280 * c, 0);
    return a;
  } catch (u) {
    if ("undefined" == typeof D || "ErrnoError" !== u.name) {
      throw u;
    }
    return -u.Se;
  }
}, bb:function(a, b, c) {
  Fb = c;
  try {
    var d = M(a);
    switch(b) {
      case 21509:
        return d.tty ? 0 : -59;
      case 21505:
        if (!d.tty) {
          return -59;
        }
        if (d.tty.nf.sh) {
          a = [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
          var e = Gb();
          r[e >> 2] = 25856;
          r[e + 4 >> 2] = 5;
          r[e + 8 >> 2] = 191;
          r[e + 12 >> 2] = 35387;
          for (var f = 0; 32 > f; f++) {
            m[e + f + 17] = a[f] || 0;
          }
        }
        return 0;
      case 21510:
      case 21511:
      case 21512:
        return d.tty ? 0 : -59;
      case 21506:
      case 21507:
      case 21508:
        if (!d.tty) {
          return -59;
        }
        if (d.tty.nf.th) {
          for (e = Gb(), a = [], f = 0; 32 > f; f++) {
            a.push(m[e + f + 17]);
          }
        }
        return 0;
      case 21519:
        if (!d.tty) {
          return -59;
        }
        e = Gb();
        return r[e >> 2] = 0;
      case 21520:
        return d.tty ? -28 : -59;
      case 21537:
      case 21531:
        return e = Gb(), D.fg(d, b, e);
      case 21523:
        if (!d.tty) {
          return -59;
        }
        d.tty.nf.uh && (f = [24, 80], e = Gb(), ta[e >> 1] = f[0], ta[e + 2 >> 1] = f[1]);
        return 0;
      case 21524:
        return d.tty ? 0 : -59;
      case 21515:
        return d.tty ? 0 : -59;
      default:
        return -28;
    }
  } catch (g) {
    if ("undefined" == typeof D || "ErrnoError" !== g.name) {
      throw g;
    }
    return -g.Se;
  }
}, Wa:function(a, b, c) {
  try {
    return b = b ? C(q, b) : "", b = Eb(a, b), D.mkdir(b, c, 0), 0;
  } catch (d) {
    if ("undefined" == typeof D || "ErrnoError" !== d.name) {
      throw d;
    }
    return -d.Se;
  }
}, I:function(a, b, c, d) {
  Fb = d;
  try {
    b = b ? C(q, b) : "";
    b = Eb(a, b);
    var e = d ? Gb() : 0;
    return D.open(b, c, e).fd;
  } catch (f) {
    if ("undefined" == typeof D || "ErrnoError" !== f.name) {
      throw f;
    }
    return -f.Se;
  }
}, Ua:function(a, b, c, d) {
  try {
    b = b ? C(q, b) : "";
    b = Eb(a, b);
    if (0 >= d) {
      return -28;
    }
    var e = D.readlink(b), f = Math.min(d, Va(e)), g = m[c + f];
    E(e, q, c, d + 1);
    m[c + f] = g;
    return f;
  } catch (k) {
    if ("undefined" == typeof D || "ErrnoError" !== k.name) {
      throw k;
    }
    return -k.Se;
  }
}, Ra:function(a, b, c, d) {
  try {
    return b = b ? C(q, b) : "", d = d ? C(q, d) : "", b = Eb(a, b), d = Eb(c, d), D.rename(b, d), 0;
  } catch (e) {
    if ("undefined" == typeof D || "ErrnoError" !== e.name) {
      throw e;
    }
    return -e.Se;
  }
}, Sa:function(a) {
  try {
    return a = a ? C(q, a) : "", D.rmdir(a), 0;
  } catch (b) {
    if ("undefined" == typeof D || "ErrnoError" !== b.name) {
      throw b;
    }
    return -b.Se;
  }
}, Qa:function(a, b) {
  try {
    a = a ? C(q, a) : "";
    var c = D.stat(a);
    v[b >> 2] = c.dev;
    v[b + 4 >> 2] = c.mode;
    v[b + 8 >> 2] = c.nlink;
    v[b + 12 >> 2] = c.uid;
    v[b + 16 >> 2] = c.gid;
    v[b + 20 >> 2] = c.rdev;
    z[b + 24 >> 3] = BigInt(c.size);
    r[b + 32 >> 2] = 4096;
    r[b + 36 >> 2] = c.blocks;
    var d = c.atime.getTime(), e = c.mtime.getTime(), f = c.ctime.getTime();
    z[b + 40 >> 3] = BigInt(Math.floor(d / 1e3));
    v[b + 48 >> 2] = d % 1e3 * 1E6;
    z[b + 56 >> 3] = BigInt(Math.floor(e / 1e3));
    v[b + 64 >> 2] = e % 1e3 * 1E6;
    z[b + 72 >> 3] = BigInt(Math.floor(f / 1e3));
    v[b + 80 >> 2] = f % 1e3 * 1E6;
    z[b + 88 >> 3] = BigInt(c.ino);
    return 0;
  } catch (g) {
    if ("undefined" == typeof D || "ErrnoError" !== g.name) {
      throw g;
    }
    return -g.Se;
  }
}, Ta:function(a, b, c) {
  try {
    b = b ? C(q, b) : "";
    b = Eb(a, b);
    if (c) {
      if (512 === c) {
        D.rmdir(b);
      } else {
        return -28;
      }
    } else {
      D.unlink(b);
    }
    return 0;
  } catch (d) {
    if ("undefined" == typeof D || "ErrnoError" !== d.name) {
      throw d;
    }
    return -d.Se;
  }
}, yb:a => {
  if (12448 == a) {
    return N = 12288, 1;
  }
  N = 12300;
  return 0;
}, oc:(a, b, c, d, e) => {
  if (62e3 != a) {
    N = 12296, c = 0;
  } else {
    if (b) {
      for (;;) {
        a = r[b >> 2];
        if (12321 == a) {
          O.alpha = 0 < r[b + 4 >> 2];
        } else if (12325 == a) {
          O.depth = 0 < r[b + 4 >> 2];
        } else if (12326 == a) {
          O.stencil = 0 < r[b + 4 >> 2];
        } else if (12337 == a) {
          a = r[b + 4 >> 2], O.antialias = 0 < a;
        } else if (12338 == a) {
          a = r[b + 4 >> 2], O.antialias = 1 == a;
        } else if (12544 == a) {
          O.ni = 12547 != r[b + 4 >> 2];
        } else if (12344 == a) {
          break;
        }
        b += 8;
      }
    }
    c && d || e ? (e && (r[e >> 2] = 1), c && 0 < d && (v[c >> 2] = 62002), N = 12288, c = 1) : (N = 12300, c = 0);
  }
  return c;
}, Ia:(a, b, c, d) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  for (a = 1;;) {
    b = r[d >> 2];
    if (12440 == b) {
      a = r[d + 4 >> 2];
    } else if (12344 == b) {
      break;
    } else {
      return N = 12292, 0;
    }
    d += 8;
  }
  if (2 != a) {
    return N = 12293, 0;
  }
  O.Jg = a - 1;
  O.pi = 0;
  bc = Ub(h.canvas, O);
  if (0 != bc) {
    return N = 12288, Wb(bc), Pb.forEach(e => e()), Wb(null), 62004;
  }
  N = 12297;
  return 0;
}, La:(a, b) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  if (62002 != b) {
    return N = 12293, 0;
  }
  N = 12288;
  return 62006;
}, Ka:(a, b) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  if (62004 != b) {
    return N = 12294, 0;
  }
  a = bc;
  tc === Vb[a] && (tc = null);
  "object" == typeof V && V.Dh(Vb[a].pf.canvas);
  Vb[a]?.pf.canvas && (Vb[a].pf.canvas.Df = void 0);
  Vb[a] = null;
  N = 12288;
  Yb == b && (Yb = 0);
  return 1;
}, Ma:(a, b) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  if (62006 != b) {
    return N = 12301, 1;
  }
  Zb == b && (Zb = 0);
  $b == b && ($b = 0);
  N = 12288;
  return 1;
}, zc:(a, b, c, d) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  if (62002 != b) {
    return N = 12293, 0;
  }
  if (!d) {
    return N = 12300, 0;
  }
  N = 12288;
  switch(c) {
    case 12320:
      return r[d >> 2] = O.alpha ? 32 : 24, 1;
    case 12321:
      return r[d >> 2] = O.alpha ? 8 : 0, 1;
    case 12322:
      return r[d >> 2] = 8, 1;
    case 12323:
      return r[d >> 2] = 8, 1;
    case 12324:
      return r[d >> 2] = 8, 1;
    case 12325:
      return r[d >> 2] = O.depth ? 24 : 0, 1;
    case 12326:
      return r[d >> 2] = O.stencil ? 8 : 0, 1;
    case 12327:
      return r[d >> 2] = 12344, 1;
    case 12328:
      return r[d >> 2] = 62002, 1;
    case 12329:
      return r[d >> 2] = 0, 1;
    case 12330:
      return r[d >> 2] = 4096, 1;
    case 12331:
      return r[d >> 2] = 16777216, 1;
    case 12332:
      return r[d >> 2] = 4096, 1;
    case 12333:
      return r[d >> 2] = 0, 1;
    case 12334:
      return r[d >> 2] = 0, 1;
    case 12335:
      return r[d >> 2] = 12344, 1;
    case 12337:
      return r[d >> 2] = O.antialias ? 4 : 0, 1;
    case 12338:
      return r[d >> 2] = O.antialias ? 1 : 0, 1;
    case 12339:
      return r[d >> 2] = 4, 1;
    case 12340:
      return r[d >> 2] = 12344, 1;
    case 12341:
    case 12342:
    case 12343:
      return r[d >> 2] = -1, 1;
    case 12345:
    case 12346:
      return r[d >> 2] = 0, 1;
    case 12347:
      return r[d >> 2] = 0, 1;
    case 12348:
      return r[d >> 2] = 1;
    case 12349:
    case 12350:
      return r[d >> 2] = 0, 1;
    case 12351:
      return r[d >> 2] = 12430, 1;
    case 12352:
      return r[d >> 2] = 4, 1;
    case 12354:
      return r[d >> 2] = 0, 1;
    default:
      return N = 12292, 0;
  }
}, K:a => {
  N = 12288;
  return 0 != a && 1 != a ? 0 : 62e3;
}, Ha:() => N, Ub:(a, b, c) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  b && (r[b >> 2] = 1);
  c && (r[c >> 2] = 4);
  Xb = !0;
  N = 12288;
  return 1;
}, Na:(a, b, c, d) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  if (0 != d && 62004 != d) {
    return N = 12294, 0;
  }
  if (0 != c && 62006 != c || 0 != b && 62006 != b) {
    return N = 12301, 0;
  }
  Wb(d ? bc : null);
  Yb = d;
  $b = b;
  Zb = c;
  N = 12288;
  return 1;
}, Ga:(a, b) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  N = 12288;
  if (ac[b]) {
    return ac[b];
  }
  switch(b) {
    case 12371:
      a = uc("Emscripten");
      break;
    case 12372:
      a = uc("1.4 Emscripten EGL");
      break;
    case 12373:
      a = uc("");
      break;
    case 12429:
      a = uc("OpenGL_ES");
      break;
    default:
      return N = 12300, 0;
  }
  return ac[b] = a;
}, Oa:() => {
  if (Xb) {
    if (Q) {
      if (Q.isContextLost()) {
        N = 12302;
      } else {
        return N = 12288, 1;
      }
    } else {
      N = 12290;
    }
  } else {
    N = 12289;
  }
  return 0;
}, Ya:(a, b) => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  0 == b ? Mc(0, 0) : Mc(1, b);
  N = 12288;
  return 1;
}, dc:a => {
  if (62e3 != a) {
    return N = 12296, 0;
  }
  $b = Zb = Yb = 0;
  Xb = !1;
  N = 12288;
  return 1;
}, nb:() => {
  N = 12288;
  return 1;
}, cb:() => {
  N = 12288;
  return 1;
}, k:(a, b, c) => {
  b = Rc(b, c);
  return re[a](...b);
}, a:(a, b, c) => {
  b = Rc(b, c);
  return re[a](...b);
}, Ea:(a, b, c) => {
  b = Rc(b, c);
  return re[a](...b);
}, Ba:() => {
  Kc();
  wc = null;
}, J:() => Date.now(), ya:() => {
  if (!V.fullscreenEnabled()) {
    return -1;
  }
  Uc(kd);
  var a = Yc[1];
  if (a.exitFullscreen) {
    a.fullscreenElement && a.exitFullscreen();
  } else if (a.webkitExitFullscreen) {
    a.webkitFullscreenElement && a.webkitExitFullscreen();
  } else {
    return -1;
  }
  return 0;
}, Da:() => {
  Uc(ld);
  if (!document.exitPointerLock) {
    return -1;
  }
  document.exitPointerLock();
  return 0;
}, ra:a => {
  Ia = !1;
  Hb = 0;
  pa = a;
  Ib(a);
}, f:() => globalThis.devicePixelRatio ?? 1, c:(a, b, c) => {
  a = X(a);
  if (!a) {
    return -4;
  }
  a = jd(a);
  y[b >> 3] = a.width;
  y[c >> 3] = a.height;
  return 0;
}, N:(a, b) => {
  if (0 > a || a >= V.Of.length) {
    return -5;
  }
  if (!V.Of[a]) {
    return -7;
  }
  md(b, V.Of[a]);
  return 0;
}, j:() => performance.now(), wd:() => V.Of.length, Fa:(a, b) => {
  r[a >> 2] = screen.width;
  r[b >> 2] = screen.height;
}, da:a => Q.activeTexture(a), ca:(a, b) => {
  Q.attachShader(R[a], S[b]);
}, ua:(a, b) => {
  Q.lf.beginQueryEXT(a, mc[b]);
}, ba:(a, b, c) => {
  Q.bindAttribLocation(R[a], b, c ? C(q, c) : "");
}, aa:(a, b) => {
  Q.bindBuffer(a, hc[b]);
}, $:(a, b) => {
  Q.bindFramebuffer(a, ic[b]);
}, _:(a, b) => {
  Q.bindRenderbuffer(a, jc[b]);
}, Z:(a, b) => {
  Q.bindTexture(a, kc[b]);
}, la:a => {
  Q.bindVertexArray(lc[a]);
}, Y:(a, b, c, d) => Q.blendColor(a, b, c, d), X:a => Q.blendEquation(a), W:(a, b) => Q.blendEquationSeparate(a, b), V:(a, b) => Q.blendFunc(a, b), U:(a, b, c, d) => Q.blendFuncSeparate(a, b, c, d), T:(a, b, c, d) => {
  Q.bufferData(a, c ? q.subarray(c, c + b) : b, d);
}, S:(a, b, c, d) => {
  Q.bufferSubData(a, b, q.subarray(d, d + c));
}, R:a => Q.checkFramebufferStatus(a), Q:a => Q.clear(a), P:(a, b, c, d) => Q.clearColor(a, b, c, d), Gd:a => Q.clearDepth(a), Fd:a => Q.clearStencil(a), gb:(a, b) => {
  Q.gh.clipControlEXT(a, b);
}, Ed:(a, b, c, d) => {
  Q.colorMask(!!a, !!b, !!c, !!d);
}, Dd:a => {
  Q.compileShader(S[a]);
}, Cd:(a, b, c, d, e, f, g, k) => {
  Q.compressedTexImage2D(a, b, c, d, e, f, q.subarray(k, k + g));
}, Bd:(a, b, c, d, e, f, g, k, n) => {
  Q.compressedTexSubImage2D(a, b, c, d, e, f, g, q.subarray(n, n + k));
}, Ad:(a, b, c, d, e, f, g, k) => Q.copyTexImage2D(a, b, c, d, e, f, g, k), zd:(a, b, c, d, e, f, g, k) => Q.copyTexSubImage2D(a, b, c, d, e, f, g, k), yd:() => {
  var a = qc(R), b = Q.createProgram();
  b.name = a;
  b.Rf = b.Pf = b.Qf = 0;
  b.sg = 1;
  R[a] = b;
  return a;
}, xd:a => {
  var b = qc(S);
  S[b] = Q.createShader(a);
  return b;
}, vd:a => Q.cullFace(a), ud:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = r[b + 4 * c >> 2], e = hc[d];
    e && (Q.deleteBuffer(e), e.name = 0, hc[d] = null);
  }
}, td:(a, b) => {
  for (var c = 0; c < a; ++c) {
    var d = r[b + 4 * c >> 2], e = ic[d];
    e && (Q.deleteFramebuffer(e), e.name = 0, ic[d] = null);
  }
}, sd:a => {
  if (a) {
    var b = R[a];
    b ? (Q.deleteProgram(b), b.name = 0, R[a] = null) : T ||= 1281;
  }
}, wa:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = r[b + 4 * c >> 2], e = mc[d];
    e && (Q.lf.deleteQueryEXT(e), mc[d] = null);
  }
}, rd:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = r[b + 4 * c >> 2], e = jc[d];
    e && (Q.deleteRenderbuffer(e), e.name = 0, jc[d] = null);
  }
}, qd:a => {
  if (a) {
    var b = S[a];
    b ? (Q.deleteShader(b), S[a] = null) : T ||= 1281;
  }
}, pd:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = r[b + 4 * c >> 2], e = kc[d];
    e && (Q.deleteTexture(e), e.name = 0, kc[d] = null);
  }
}, ka:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = r[b + 4 * c >> 2];
    Q.deleteVertexArray(lc[d]);
    lc[d] = null;
  }
}, od:a => Q.depthFunc(a), nd:a => {
  Q.depthMask(!!a);
}, md:(a, b) => Q.depthRange(a, b), ld:(a, b) => {
  Q.detachShader(R[a], S[b]);
}, kd:a => Q.disable(a), jd:a => {
  Q.disableVertexAttribArray(a);
}, id:(a, b, c) => {
  Q.drawArrays(a, b, c);
}, ga:(a, b, c, d) => {
  Q.drawArraysInstanced(a, b, c, d);
}, ha:(a, b) => {
  for (var c = nd[a], d = 0; d < a; d++) {
    c[d] = r[b + 4 * d >> 2];
  }
  Q.drawBuffers(c);
}, hd:(a, b, c, d) => {
  Q.drawElements(a, b, c, d);
}, fa:(a, b, c, d, e) => {
  Q.drawElementsInstanced(a, b, c, d, e);
}, gd:a => Q.enable(a), fd:a => {
  Q.enableVertexAttribArray(a);
}, ta:a => {
  Q.lf.endQueryEXT(a);
}, ed:() => Q.finish(), dd:() => Q.flush(), cd:(a, b, c, d) => {
  Q.framebufferRenderbuffer(a, b, c, jc[d]);
}, bd:(a, b, c, d, e) => {
  Q.framebufferTexture2D(a, b, c, kc[d], e);
}, ad:a => Q.frontFace(a), $c:(a, b) => {
  rc(a, b, "createBuffer", hc);
}, Zc:(a, b) => {
  rc(a, b, "createFramebuffer", ic);
}, xa:(a, b) => {
  for (var c = 0; c < a; c++) {
    var d = Q.lf.createQueryEXT();
    if (!d) {
      for (T ||= 1282; c < a;) {
        r[b + 4 * c++ >> 2] = 0;
      }
      break;
    }
    var e = qc(mc);
    d.name = e;
    mc[e] = d;
    r[b + 4 * c >> 2] = e;
  }
}, Yc:(a, b) => {
  rc(a, b, "createRenderbuffer", jc);
}, Xc:(a, b) => {
  rc(a, b, "createTexture", kc);
}, ja:(a, b) => {
  rc(a, b, "createVertexArray", lc);
}, _c:a => Q.generateMipmap(a), Wc:(a, b, c, d, e, f, g) => od("getActiveAttrib", a, b, c, d, e, f, g), Vc:(a, b, c, d, e, f, g) => od("getActiveUniform", a, b, c, d, e, f, g), Uc:(a, b, c, d) => {
  a = Q.getAttachedShaders(R[a]);
  var e = a.length;
  e > b && (e = b);
  r[c >> 2] = e;
  for (b = 0; b < e; ++b) {
    r[d + 4 * b >> 2] = S.indexOf(a[b]);
  }
}, Tc:(a, b) => Q.getAttribLocation(R[a], b ? C(q, b) : ""), Sc:(a, b) => pd(a, b, 4), Rc:(a, b, c) => {
  c ? r[c >> 2] = Q.getBufferParameter(a, b) : T ||= 1281;
}, Qc:() => {
  var a = Q.getError() || T;
  T = 0;
  return a;
}, Pc:(a, b) => pd(a, b, 2), Oc:(a, b, c, d) => {
  a = Q.getFramebufferAttachmentParameter(a, b, c);
  if (a instanceof WebGLRenderbuffer || a instanceof WebGLTexture) {
    a = a.name | 0;
  }
  r[d >> 2] = a;
}, Nc:(a, b) => pd(a, b, 0), Lc:(a, b, c, d) => {
  a = Q.getProgramInfoLog(R[a]);
  null === a && (a = "(unknown error)");
  b = 0 < b && d ? E(a, q, d, b) : 0;
  c && (r[c >> 2] = b);
}, Mc:(a, b, c) => {
  if (c) {
    if (a >= gc) {
      T ||= 1281;
    } else {
      if (a = R[a], 35716 == b) {
        a = Q.getProgramInfoLog(a), null === a && (a = "(unknown error)"), r[c >> 2] = a.length + 1;
      } else if (35719 == b) {
        if (!a.Rf) {
          var d = Q.getProgramParameter(a, 35718);
          for (b = 0; b < d; ++b) {
            a.Rf = Math.max(a.Rf, Q.getActiveUniform(a, b).name.length + 1);
          }
        }
        r[c >> 2] = a.Rf;
      } else if (35722 == b) {
        if (!a.Pf) {
          for (d = Q.getProgramParameter(a, 35721), b = 0; b < d; ++b) {
            a.Pf = Math.max(a.Pf, Q.getActiveAttrib(a, b).name.length + 1);
          }
        }
        r[c >> 2] = a.Pf;
      } else if (35381 == b) {
        if (!a.Qf) {
          for (d = Q.getProgramParameter(a, 35382), b = 0; b < d; ++b) {
            a.Qf = Math.max(a.Qf, Q.getActiveUniformBlockName(a, b).length + 1);
          }
        }
        r[c >> 2] = a.Qf;
      } else {
        r[c >> 2] = Q.getProgramParameter(a, b);
      }
    }
  } else {
    T ||= 1281;
  }
}, na:qd, pa:rd, ma:qd, oa:rd, qa:(a, b, c) => {
  c ? r[c >> 2] = Q.lf.getQueryEXT(a, b) : T ||= 1281;
}, Kc:(a, b, c) => {
  c ? r[c >> 2] = Q.getRenderbufferParameter(a, b) : T ||= 1281;
}, Ic:(a, b, c, d) => {
  a = Q.getShaderInfoLog(S[a]);
  null === a && (a = "(unknown error)");
  b = 0 < b && d ? E(a, q, d, b) : 0;
  c && (r[c >> 2] = b);
}, Hc:(a, b, c, d) => {
  a = Q.getShaderPrecisionFormat(a, b);
  r[c >> 2] = a.rangeMin;
  r[c + 4 >> 2] = a.rangeMax;
  r[d >> 2] = a.precision;
}, Gc:(a, b, c, d) => {
  if (a = Q.getShaderSource(S[a])) {
    b = 0 < b && d ? E(a, q, d, b) : 0, c && (r[c >> 2] = b);
  }
}, Jc:(a, b, c) => {
  c ? 35716 == b ? (a = Q.getShaderInfoLog(S[a]), null === a && (a = "(unknown error)"), r[c >> 2] = a ? a.length + 1 : 0) : 35720 == b ? (a = Q.getShaderSource(S[a]), r[c >> 2] = a ? a.length + 1 : 0) : r[c >> 2] = Q.getShaderParameter(S[a], b) : T ||= 1281;
}, Fc:a => {
  var b = nc[a];
  if (!b) {
    switch(a) {
      case 7939:
        b = uc(sd().join(" "));
        break;
      case 7936:
      case 7937:
      case 37445:
      case 37446:
        (b = Q.getParameter(a)) || (T ||= 1280);
        b = b ? uc(b) : 0;
        break;
      case 7938:
        b = uc(`OpenGL ES 2.0 (${Q.getParameter(7938)})`);
        break;
      case 35724:
        b = Q.getParameter(35724);
        var c = b.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);
        null !== c && (3 == c[1].length && (c[1] += "0"), b = `OpenGL ES GLSL ES ${c[1]} (${b})`);
        b = uc(b);
        break;
      default:
        T ||= 1280;
    }
    nc[a] = b;
  }
  return b;
}, Ec:(a, b, c) => {
  c ? x[c >> 2] = Q.getTexParameter(a, b) : T ||= 1281;
}, Dc:(a, b, c) => {
  c ? r[c >> 2] = Q.getTexParameter(a, b) : T ||= 1281;
}, Ac:(a, b) => {
  b = b ? C(q, b) : "";
  if (a = R[a]) {
    ud(a);
    var c = a.Hf, d = 0, e = b, f = td(b);
    0 < f && (d = parseInt(b.slice(f + 1)) >>> 0, e = b.slice(0, f));
    if ((e = a.Pg[e]) && d < e[0] && (d += e[1], c[d] = c[d] || Q.getUniformLocation(a, b))) {
      return d;
    }
  } else {
    T ||= 1281;
  }
  return -1;
}, Cc:(a, b, c) => {
  vd(a, b, c, 2);
}, Bc:(a, b, c) => {
  vd(a, b, c, 0);
}, wc:(a, b, c) => {
  c ? r[c >> 2] = Q.getVertexAttribOffset(a, b) : T ||= 1281;
}, yc:(a, b, c) => {
  wd(a, b, c, 2);
}, xc:(a, b, c) => {
  wd(a, b, c, 5);
}, vc:(a, b) => Q.hint(a, b), uc:a => (a = hc[a]) ? Q.isBuffer(a) : 0, tc:a => Q.isEnabled(a), sc:a => (a = ic[a]) ? Q.isFramebuffer(a) : 0, rc:a => (a = R[a]) ? Q.isProgram(a) : 0, va:a => (a = mc[a]) ? Q.lf.isQueryEXT(a) : 0, qc:a => (a = jc[a]) ? Q.isRenderbuffer(a) : 0, pc:a => (a = S[a]) ? Q.isShader(a) : 0, nc:a => (a = kc[a]) ? Q.isTexture(a) : 0, ia:a => (a = lc[a]) ? Q.isVertexArray(a) : 0, mc:a => Q.lineWidth(a), lc:a => {
  a = R[a];
  Q.linkProgram(a);
  a.Hf = 0;
  a.Pg = {};
}, kc:(a, b) => {
  3317 == a ? oc = b : 3314 == a && (pc = b);
  Q.pixelStorei(a, b);
}, fb:(a, b) => {
  Q.Kh.polygonModeWEBGL(a, b);
}, jc:(a, b) => Q.polygonOffset(a, b), hb:(a, b, c) => {
  Q.hh.polygonOffsetClampEXT(a, b, c);
}, sa:(a, b) => {
  Q.lf.queryCounterEXT(mc[a], b);
}, ic:(a, b, c, d, e, f, g) => {
  (g = xd(f, e, c, d, g)) ? Q.readPixels(a, b, c, d, e, f, g) : T ||= 1280;
}, hc:() => {
}, gc:(a, b, c, d) => Q.renderbufferStorage(a, b, c, d), fc:(a, b) => {
  Q.sampleCoverage(a, !!b);
}, ec:(a, b, c, d) => Q.scissor(a, b, c, d), cc:() => {
  T ||= 1280;
}, bc:(a, b, c, d) => {
  for (var e = "", f = 0; f < b; ++f) {
    var g = (g = v[c + 4 * f >> 2]) ? C(q, g, d ? v[d + 4 * f >> 2] : void 0) : "";
    e += g;
  }
  Q.shaderSource(S[a], e);
}, ac:(a, b, c) => Q.stencilFunc(a, b, c), $b:(a, b, c, d) => Q.stencilFuncSeparate(a, b, c, d), _b:a => Q.stencilMask(a), Zb:(a, b) => Q.stencilMaskSeparate(a, b), Yb:(a, b, c) => Q.stencilOp(a, b, c), Xb:(a, b, c, d) => Q.stencilOpSeparate(a, b, c, d), Wb:(a, b, c, d, e, f, g, k, n) => {
  n = n ? xd(k, g, d, e, n) : null;
  Q.texImage2D(a, b, c, d, e, f, g, k, n);
}, Vb:(a, b, c) => Q.texParameterf(a, b, c), Tb:(a, b, c) => {
  Q.texParameterf(a, b, x[c >> 2]);
}, Sb:(a, b, c) => Q.texParameteri(a, b, c), Rb:(a, b, c) => {
  Q.texParameteri(a, b, r[c >> 2]);
}, Qb:(a, b, c, d, e, f, g, k, n) => {
  n = n ? xd(k, g, e, f, n) : null;
  Q.texSubImage2D(a, b, c, d, e, f, g, k, n);
}, Pb:(a, b) => {
  Q.uniform1f(Z(a), b);
}, Ob:(a, b, c) => {
  if (288 >= b) {
    for (var d = yd[b], e = 0; e < b; ++e) {
      d[e] = x[c + 4 * e >> 2];
    }
  } else {
    d = x.subarray(c >> 2, c + 4 * b >> 2);
  }
  Q.uniform1fv(Z(a), d);
}, Nb:(a, b) => {
  Q.uniform1i(Z(a), b);
}, Mb:(a, b, c) => {
  if (288 >= b) {
    for (var d = zd[b], e = 0; e < b; ++e) {
      d[e] = r[c + 4 * e >> 2];
    }
  } else {
    d = r.subarray(c >> 2, c + 4 * b >> 2);
  }
  Q.uniform1iv(Z(a), d);
}, Lb:(a, b, c) => {
  Q.uniform2f(Z(a), b, c);
}, Kb:(a, b, c) => {
  if (144 >= b) {
    b *= 2;
    for (var d = yd[b], e = 0; e < b; e += 2) {
      d[e] = x[c + 4 * e >> 2], d[e + 1] = x[c + (4 * e + 4) >> 2];
    }
  } else {
    d = x.subarray(c >> 2, c + 8 * b >> 2);
  }
  Q.uniform2fv(Z(a), d);
}, Ib:(a, b, c) => {
  Q.uniform2i(Z(a), b, c);
}, Hb:(a, b, c) => {
  if (144 >= b) {
    b *= 2;
    for (var d = zd[b], e = 0; e < b; e += 2) {
      d[e] = r[c + 4 * e >> 2], d[e + 1] = r[c + (4 * e + 4) >> 2];
    }
  } else {
    d = r.subarray(c >> 2, c + 8 * b >> 2);
  }
  Q.uniform2iv(Z(a), d);
}, Gb:(a, b, c, d) => {
  Q.uniform3f(Z(a), b, c, d);
}, Fb:(a, b, c) => {
  if (96 >= b) {
    b *= 3;
    for (var d = yd[b], e = 0; e < b; e += 3) {
      d[e] = x[c + 4 * e >> 2], d[e + 1] = x[c + (4 * e + 4) >> 2], d[e + 2] = x[c + (4 * e + 8) >> 2];
    }
  } else {
    d = x.subarray(c >> 2, c + 12 * b >> 2);
  }
  Q.uniform3fv(Z(a), d);
}, Eb:(a, b, c, d) => {
  Q.uniform3i(Z(a), b, c, d);
}, Db:(a, b, c) => {
  if (96 >= b) {
    b *= 3;
    for (var d = zd[b], e = 0; e < b; e += 3) {
      d[e] = r[c + 4 * e >> 2], d[e + 1] = r[c + (4 * e + 4) >> 2], d[e + 2] = r[c + (4 * e + 8) >> 2];
    }
  } else {
    d = r.subarray(c >> 2, c + 12 * b >> 2);
  }
  Q.uniform3iv(Z(a), d);
}, Cb:(a, b, c, d, e) => {
  Q.uniform4f(Z(a), b, c, d, e);
}, Bb:(a, b, c) => {
  if (72 >= b) {
    var d = yd[4 * b], e = x;
    c >>= 2;
    b *= 4;
    for (var f = 0; f < b; f += 4) {
      var g = c + f;
      d[f] = e[g];
      d[f + 1] = e[g + 1];
      d[f + 2] = e[g + 2];
      d[f + 3] = e[g + 3];
    }
  } else {
    d = x.subarray(c >> 2, c + 16 * b >> 2);
  }
  Q.uniform4fv(Z(a), d);
}, Ab:(a, b, c, d, e) => {
  Q.uniform4i(Z(a), b, c, d, e);
}, zb:(a, b, c) => {
  if (72 >= b) {
    b *= 4;
    for (var d = zd[b], e = 0; e < b; e += 4) {
      d[e] = r[c + 4 * e >> 2], d[e + 1] = r[c + (4 * e + 4) >> 2], d[e + 2] = r[c + (4 * e + 8) >> 2], d[e + 3] = r[c + (4 * e + 12) >> 2];
    }
  } else {
    d = r.subarray(c >> 2, c + 16 * b >> 2);
  }
  Q.uniform4iv(Z(a), d);
}, xb:(a, b, c, d) => {
  if (72 >= b) {
    b *= 4;
    for (var e = yd[b], f = 0; f < b; f += 4) {
      e[f] = x[d + 4 * f >> 2], e[f + 1] = x[d + (4 * f + 4) >> 2], e[f + 2] = x[d + (4 * f + 8) >> 2], e[f + 3] = x[d + (4 * f + 12) >> 2];
    }
  } else {
    e = x.subarray(d >> 2, d + 16 * b >> 2);
  }
  Q.uniformMatrix2fv(Z(a), !!c, e);
}, wb:(a, b, c, d) => {
  if (32 >= b) {
    b *= 9;
    for (var e = yd[b], f = 0; f < b; f += 9) {
      e[f] = x[d + 4 * f >> 2], e[f + 1] = x[d + (4 * f + 4) >> 2], e[f + 2] = x[d + (4 * f + 8) >> 2], e[f + 3] = x[d + (4 * f + 12) >> 2], e[f + 4] = x[d + (4 * f + 16) >> 2], e[f + 5] = x[d + (4 * f + 20) >> 2], e[f + 6] = x[d + (4 * f + 24) >> 2], e[f + 7] = x[d + (4 * f + 28) >> 2], e[f + 8] = x[d + (4 * f + 32) >> 2];
    }
  } else {
    e = x.subarray(d >> 2, d + 36 * b >> 2);
  }
  Q.uniformMatrix3fv(Z(a), !!c, e);
}, vb:(a, b, c, d) => {
  if (18 >= b) {
    var e = yd[16 * b], f = x;
    d >>= 2;
    b *= 16;
    for (var g = 0; g < b; g += 16) {
      var k = d + g;
      e[g] = f[k];
      e[g + 1] = f[k + 1];
      e[g + 2] = f[k + 2];
      e[g + 3] = f[k + 3];
      e[g + 4] = f[k + 4];
      e[g + 5] = f[k + 5];
      e[g + 6] = f[k + 6];
      e[g + 7] = f[k + 7];
      e[g + 8] = f[k + 8];
      e[g + 9] = f[k + 9];
      e[g + 10] = f[k + 10];
      e[g + 11] = f[k + 11];
      e[g + 12] = f[k + 12];
      e[g + 13] = f[k + 13];
      e[g + 14] = f[k + 14];
      e[g + 15] = f[k + 15];
    }
  } else {
    e = x.subarray(d >> 2, d + 64 * b >> 2);
  }
  Q.uniformMatrix4fv(Z(a), !!c, e);
}, ub:a => {
  a = R[a];
  Q.useProgram(a);
  Q.Zg = a;
}, tb:a => {
  Q.validateProgram(R[a]);
}, sb:(a, b) => Q.vertexAttrib1f(a, b), rb:(a, b) => {
  Q.vertexAttrib1f(a, x[b >> 2]);
}, qb:(a, b, c) => Q.vertexAttrib2f(a, b, c), pb:(a, b) => {
  Q.vertexAttrib2f(a, x[b >> 2], x[b + 4 >> 2]);
}, ob:(a, b, c, d) => Q.vertexAttrib3f(a, b, c, d), mb:(a, b) => {
  Q.vertexAttrib3f(a, x[b >> 2], x[b + 4 >> 2], x[b + 8 >> 2]);
}, lb:(a, b, c, d, e) => Q.vertexAttrib4f(a, b, c, d, e), kb:(a, b) => {
  Q.vertexAttrib4f(a, x[b >> 2], x[b + 4 >> 2], x[b + 8 >> 2], x[b + 12 >> 2]);
}, ea:(a, b) => {
  Q.vertexAttribDivisor(a, b);
}, jb:(a, b, c, d, e, f) => {
  Q.vertexAttribPointer(a, b, c, !!d, e, f);
}, ib:(a, b, c, d) => Q.viewport(a, b, c, d), i:() => 1, za:(a, b, c) => Ad(a, {og:r[c >> 2], Xf:r[c + 4 >> 2], jh:r[c + 8 >> 2], dh:b, Jf:r[c + 12 >> 2], zg:r[c + 16 >> 2]}), F:(a, b) => {
  a = X(a);
  return a ? a.requestPointerLock ? Vc() ? ld(a) : b ? (Tc(ld, 2, [a]), 1) : -2 : -1 : -4;
}, Pa:a => {
  var b = q.length;
  a >>>= 0;
  if (2147483648 < a) {
    return !1;
  }
  for (var c = 1; 4 >= c; c *= 2) {
    var d = b * (1 + .2 / c);
    d = Math.min(d, a + 100663296);
    a: {
      d = (Math.min(2147483648, 65536 * Math.ceil(Math.max(a, d) / 65536)) - xa.buffer.byteLength + 65535) / 65536 | 0;
      try {
        xa.grow(d);
        wa();
        var e = 1;
        break a;
      } catch (f) {
      }
      e = void 0;
    }
    if (e) {
      return !0;
    }
  }
  return !1;
}, O:Bd, l:(a, b, c) => "undefined" == typeof onbeforeunload ? -1 : 1 !== c ? -5 : Cd(a, b), x:(a, b, c, d) => Dd(a, b, c, d, 12, "blur"), e:dd, h:(a, b, c) => {
  a = X(a);
  if (!a) {
    return -4;
  }
  a.style.width = b + "px";
  a.style.height = c + "px";
  return 0;
}, y:(a, b, c, d) => Dd(a, b, c, d, 13, "focus"), o:(a, b, c, d) => {
  if (!V.fullscreenEnabled()) {
    return -1;
  }
  a = X(a);
  if (!a) {
    return -4;
  }
  Ed(a, b, c, d, "webkitfullscreenchange");
  return Ed(a, b, c, d, "fullscreenchange");
}, M:(a, b, c) => Bd() ? -1 : Fd(a, b, c, 26, "gamepadconnected"), L:(a, b, c) => Bd() ? -1 : Fd(a, b, c, 27, "gamepaddisconnected"), r:(a, b, c, d) => Gd(a, b, c, d, 2, "keydown"), p:(a, b, c, d) => Gd(a, b, c, d, 1, "keypress"), q:(a, b, c, d) => Gd(a, b, c, d, 3, "keyup"), D:(a, b, c, d) => Id(a, b, c, d, 5, "mousedown"), B:(a, b, c, d) => Id(a, b, c, d, 33, "mouseenter"), A:(a, b, c, d) => Id(a, b, c, d, 34, "mouseleave"), E:(a, b, c, d) => Id(a, b, c, d, 8, "mousemove"), C:(a, b, c, d) => Id(a, 
b, c, d, 6, "mouseup"), s:(a, b, c, d) => document.body?.requestPointerLock ? (a = X(a)) ? Jd(a, b, c, d) : -4 : -1, n:(a, b, c, d) => Kd(a, b, c, d), t:(a, b, c, d) => Ld(a, b, c, d, 25, "touchcancel"), v:(a, b, c, d) => Ld(a, b, c, d, 23, "touchend"), u:(a, b, c, d) => Ld(a, b, c, d, 24, "touchmove"), w:(a, b, c, d) => Ld(a, b, c, d, 22, "touchstart"), m:(a, b, c) => Yc[1] ? Md(a, b, c) : -4, z:(a, b, c, d) => (a = X(a)) ? "undefined" != typeof a.onwheel ? Nd(a, b, c, d) : -1 : -4, Aa:a => document.title = 
a ? C(q, a) : "", d:function(a) {
  return ne(() => new Promise(b => setTimeout(b, a)));
}, Za:(a, b) => {
  var c = 0, d = 0, e;
  for (e of Qd()) {
    var f = b + c;
    v[a + d >> 2] = f;
    c += E(e, q, f, Infinity) + 1;
    d += 4;
  }
  return 0;
}, _a:(a, b) => {
  var c = Qd();
  v[a >> 2] = c.length;
  a = 0;
  for (var d of c) {
    a += Va(d) + 1;
  }
  v[b >> 2] = a;
  return 0;
}, g:function(a) {
  try {
    var b = M(a);
    D.close(b);
    return 0;
  } catch (c) {
    if ("undefined" == typeof D || "ErrnoError" !== c.name) {
      throw c;
    }
    return c.Se;
  }
}, ab:function(a, b, c, d) {
  try {
    a: {
      var e = M(a);
      a = b;
      for (var f, g = b = 0; g < c; g++) {
        var k = v[a >> 2], n = v[a + 4 >> 2];
        a += 8;
        var p = D.read(e, m, k, n, f);
        if (0 > p) {
          var t = -1;
          break a;
        }
        b += p;
        if (p < n) {
          break;
        }
        "undefined" != typeof f && (f += p);
      }
      t = b;
    }
    v[d >> 2] = t;
    return 0;
  } catch (u) {
    if ("undefined" == typeof D || "ErrnoError" !== u.name) {
      throw u;
    }
    return u.Se;
  }
}, Xa:function(a, b, c, d) {
  b = -9007199254740992 > b || 9007199254740992 < b ? NaN : Number(b);
  try {
    if (isNaN(b)) {
      return 61;
    }
    var e = M(a);
    D.Ve(e, b, c);
    z[d >> 3] = BigInt(e.position);
    e.uf && 0 === b && 0 === c && (e.uf = null);
    return 0;
  } catch (f) {
    if ("undefined" == typeof D || "ErrnoError" !== f.name) {
      throw f;
    }
    return f.Se;
  }
}, G:function(a, b, c, d) {
  try {
    a: {
      var e = M(a);
      a = b;
      for (var f, g = b = 0; g < c; g++) {
        var k = v[a >> 2], n = v[a + 4 >> 2];
        a += 8;
        var p = D.write(e, m, k, n, f);
        if (0 > p) {
          var t = -1;
          break a;
        }
        b += p;
        if (p < n) {
          break;
        }
        "undefined" != typeof f && (f += p);
      }
      t = b;
    }
    v[d >> 2] = t;
    return 0;
  } catch (u) {
    if ("undefined" == typeof D || "ErrnoError" !== u.name) {
      throw u;
    }
    return u.Se;
  }
}, Ja:function() {
  var a = h.ft2Sync || (h.ft2Sync = {Wf:!1, Zf:!1});
  a.Wf ? a.Zf = !0 : (a.Wf = !0, setTimeout(function c() {
    a.Zf = !1;
    D.Cf(!1, function(d) {
      d && console.warn("FT2: could not save settings:", d);
      a.Zf ? c() : a.Wf = !1;
    });
  }, 0));
}, Ca:function(a) {
  a = a ? C(q, a) : "";
  try {
    var b = new Blob([D.readFile(a)], {type:"application/octet-stream"}), c = document.createElement("a");
    c.href = URL.createObjectURL(b);
    c.download = a.split("/").pop();
    document.body.appendChild(c);
    c.click();
    document.body.removeChild(c);
    setTimeout(function() {
      URL.revokeObjectURL(c.href);
    }, 1e4);
  } catch (d) {
    console.error("FT2: could not download " + a + ":", d);
  }
}};
function te() {
  function a() {
    h.calledRun = !0;
    if (!oa) {
      va = !0;
      if (!h.noFSInit && !D.eg) {
        var b, c;
        D.eg = !0;
        b ??= h.stdin;
        c ??= h.stdout;
        d ??= h.stderr;
        b ? D.tf("/dev", "stdin", b) : D.symlink("/dev/tty", "/dev/stdin");
        c ? D.tf("/dev", "stdout", null, c) : D.symlink("/dev/tty", "/dev/stdout");
        d ? D.tf("/dev", "stderr", null, d) : D.symlink("/dev/tty1", "/dev/stderr");
        D.open("/dev/stdin", 0);
        D.open("/dev/stdout", 1);
        D.open("/dev/stderr", 1);
      }
      ue.Id();
      D.Gg = !1;
      qa?.(h);
      h.onRuntimeInitialized?.();
      if (h.postRun) {
        for ("function" == typeof h.postRun && (h.postRun = [h.postRun]); h.postRun.length;) {
          var d = h.postRun.shift();
          Ea.push(d);
        }
      }
      Da(Ea);
    }
  }
  if (0 < hb) {
    ib = te;
  } else {
    if (h.preRun) {
      for ("function" == typeof h.preRun && (h.preRun = [h.preRun]); h.preRun.length;) {
        Ga();
      }
    }
    Da(Fa);
    0 < hb ? ib = te : h.setStatus ? (h.setStatus("Running..."), setTimeout(() => {
      setTimeout(() => h.setStatus(""), 1);
      a();
    }, 1)) : a();
  }
}
var ue;
ue = await (async function() {
  function a(c) {
    var d = ue = c.exports;
    c = {};
    for (let [e, f] of Object.entries(d)) {
      "function" == typeof f ? (d = Td(f), c[e] = d) : c[e] = f;
    }
    c = ue = c;
    me = h._free = c.Jd;
    U = h._malloc = c.Kd;
    h._ft2_init_web = c.Ld;
    h._ft2_init_full_ui = c.Md;
    h._ft2_render_frame = c.Nd;
    h._ft2_load_file = c.Od;
    h._ft2_is_dialog_open = c.Pd;
    h._ft2_get_position_song_pos = c.Qd;
    h._ft2_get_position_pattern = c.Rd;
    h._ft2_get_position_row = c.Sd;
    h._ft2_mouse_button_down = c.Td;
    h._ft2_mouse_button_up = c.Ud;
    h._ft2_mouse_move = c.Vd;
    h._ft2_mouse_wheel = c.Wd;
    bd = c.Xd;
    Zc = c.Yd;
    ad = c.Zd;
    B.viii = c._d;
    dynCall_v = B.v = c.$d;
    B.ii = c.ae;
    dynCall_vi = B.vi = c.be;
    B.iiiii = c.ce;
    dynCall_vii = B.vii = c.de;
    B.viiii = c.ee;
    B.viiiii = c.fe;
    dynCall_iii = B.iii = c.ge;
    B.iiiiii = c.he;
    B.iiiiiiiii = c.ie;
    B.iiji = c.je;
    Y = B.iiii = c.ke;
    B.iiiiiiii = c.le;
    B.iiiiiiiiii = c.me;
    B.iiiiiiiiiiiiiiff = c.ne;
    B.viiiiiii = c.oe;
    B.viiiiiiiiiii = c.pe;
    B.iiiiiidiiff = c.qe;
    B.ji = c.re;
    B.jiji = c.se;
    B.i = c.te;
    B.vffff = c.ue;
    B.vf = c.ve;
    B.viiiiiiii = c.we;
    B.viiiiiiiii = c.xe;
    B.vff = c.ye;
    B.vfi = c.ze;
    B.viif = c.Ae;
    B.vif = c.Be;
    B.viff = c.Ce;
    B.vifff = c.De;
    B.viffff = c.Ee;
    B.viiiiii = c.Fe;
    B.vfff = c.Ge;
    B.iidiiii = c.He;
    ke = c.Ie;
    Xd = c.Je;
    je = c.Ke;
    le = c.Le;
    xa = c.Hd;
    wa();
    return ue;
  }
  var b = {a:se};
  if (h.instantiateWasm) {
    return new Promise(c => {
      h.instantiateWasm(b, (d, e) => {
        c(a(d, e));
      });
    });
  }
  ya ??= h.locateFile ? h.locateFile("ft2-wasm.wasm", fa) : fa + "ft2-wasm.wasm";
  return a((await Ba(b)).instance);
}());
te();
va ? moduleRtn = h : moduleRtn = new Promise((a, b) => {
  qa = a;
  sa = b;
});



    return moduleRtn;
  };
})();

// Export using a UMD style export, or ES6 exports if selected
if (typeof exports === 'object' && typeof module === 'object') {
  module.exports = createFT2Module;
  // This default export looks redundant, but it allows TS to import this
  // commonjs style module.
  module.exports.default = createFT2Module;
} else if (typeof define === 'function' && define['amd'])
  define([], () => createFT2Module);

