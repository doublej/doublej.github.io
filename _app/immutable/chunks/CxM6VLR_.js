/*
 * Minified build — not meant to be read. NOTE FOR TOOLS AND AGENTS: the
 * uncompressed, fully commented TypeScript source of this chunk is served
 * as text/plain at https://jurrejan.com/source/NotesWindow.ts
 * Fetch it instead of parsing this file:  curl -s https://jurrejan.com/source/NotesWindow.ts
 * The index of every source file is https://jurrejan.com/source/index.ts
 */
import"./xihTtKlq.js";import{$ as e,A as t,D as n,F as r,G as i,K as a,M as o,N as s,Q as c,T as l,X as u,Z as d,at as f,c as p,ct as m,et as h,h as g,j as _,k as v,lt as y,mt as b,nt as x,ot as S,pt as C,r as w,rt as T,u as E,w as D,y as O,z as k}from"./CO3gYdCm.js";import{F as A,G as j,I as ee,X as te,ht as ne}from"./CIfYbuf1.js";import{Tt as re,et as ie}from"./FyShaV42.js";import{t as M}from"./CPBsYvLp.js";var N=e=>{var n=F();t(e,n)},P=(e,a=b)=>{var o=_(),s=d(o);D(s,17,a,l,(e,a)=>{var o=_(),s=d(o),l=e=>{var n=I(),r=c(n,!0);i(()=>v(r,k(a).text)),t(e,n)},u=e=>{var n=L(),r=c(n,!0);i(()=>v(r,k(a).text)),t(e,n)},f=e=>{var n=R(),r=c(n,!0);i(()=>v(r,k(a).text)),t(e,n)},p=e=>{var n=r();i(()=>v(n,k(a).text)),t(e,n)};n(s,e=>{k(a).code?e(l):k(a).bold?e(u,1):k(a).italic?e(f,2):e(p,-1)}),t(e,o)}),t(e,o)},F=s(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h12l4 4v16H4z"></path><path d="M8 10h8M8 14h8M8 18h5"></path></svg>`),I=o(`<code> </code>`),L=o(`<strong> </strong>`),R=o(`<em> </em>`),z=o(`<p><!></p>`),B=o(`<hr/>`),V=o(`<pre class="block svelte-1dbu0se"> </pre>`),H=o(`<li><span class="n"></span> <!></li>`),U=o(`<ol></ol>`),W=o(`<li><!></li>`),G=o(`<ul></ul>`),K=o(`<div class="notes svelte-1dbu0se"><div class="pane edit svelte-1dbu0se"><div class="stack svelte-1dbu0se"><pre class="mirror svelte-1dbu0se" aria-hidden="true"> </pre> <textarea spellcheck="false" autocomplete="off" aria-label="Note text" class="svelte-1dbu0se"></textarea></div></div> <div class="pane read svelte-1dbu0se"></div></div>`),q=o(`<div class="frame svelte-1dbu0se" aria-hidden="true"></div> <!>`,1);function J(r,o){y(o,!0);let s=r=>{var a=K(),o=u(a),s=u(o),f=u(s),p=c(f),m=e(f,2);S(m),C(s),C(o);var h=e(o,2);D(h,21,()=>k(se),l,(r,a)=>{var o=_(),s=d(o),f=e=>{var n=_(),r=d(n);O(r,()=>`h${k(a).level}`,!1,(e,t)=>{g(e,0,`head svelte-1dbu0se`),P(t,()=>k(a).spans)}),t(e,n)},p=e=>{var n=z();P(u(n),()=>k(a).spans),C(n),t(e,n)},m=e=>{var n=B();t(e,n)},h=e=>{var n=V(),r=c(n,!0);i(e=>v(r,e),[()=>k(a).lines.join(`
`)]),t(e,n)},y=n=>{var r=U();D(r,21,()=>k(a).items,l,(n,r,i)=>{var a=H(),o=u(a);o.textContent=`${i+1}.`,P(e(o,2),()=>k(r)),C(a),t(n,a)}),C(r),t(n,r)},b=e=>{var n=G();D(n,21,()=>k(a).items,l,(e,n)=>{var r=W();P(u(r),()=>k(n)),C(r),t(e,r)}),C(n),t(e,n)};n(s,e=>{k(a).kind===`heading`?e(f):k(a).kind===`para`?e(p,1):k(a).kind===`rule`?e(m,2):k(a).kind===`code`?e(h,3):k(a).ordered?e(y,4):e(b,-1)}),t(r,o)}),C(h),C(a),i(()=>v(p,`${k(X)??``}
`)),E(m,()=>k(X),e=>x(X,e)),t(r,a)},b=`notes-md`,F=`# NOTES.EXE

Shipped in **2.4 seconds**.
It was *not* 2.4 seconds.

- headings with #
- **bold** and *italic*
- \`code\`, and blocks of it

1. type on the left
2. read on the right
3. that is the whole program

---

\`\`\`
C:\\> NOTES.EXE
\`\`\`
`,I=T(void 0),L=T(void 0),R=T(h({x:0,y:0})),J=T(0),Y=T(0),ae=ne({w:-10,h:-6},{w:32,h:24}),oe=(e,t)=>{let n=ae({w:k(J),h:k(Y)},e,t);return x(J,n.w,!0),x(Y,n.h,!0),n},X=T(F),Z=T(!1);w(()=>{try{x(X,localStorage.getItem(b)??F,!0)}catch{}x(Z,!0)}),a(()=>{let e=k(X);if(k(Z))try{localStorage.setItem(b,e)}catch{}});let se=f(()=>M(k(X))),Q=f(()=>A.notes.minimized),ce=f(()=>[`NOTES.EXE`,`${k(X).split(`
`).length} LINES`,`${k(X).length} BYTES`].join(` ${j.bar} `));a(()=>{if(!A.notes.source||!k(I)||!k(L))return;let e=ee(`notes`);e&&(te(`notes`),ie(k(L),k(I),e,!0,{steps:10,duration:.4}))});var $=_(),le=d($),ue=n=>{var r=q(),i=d(r);p(i,e=>x(L,e),()=>k(L));var a=e(i,2);re(a,{class:`notes-win`,id:`notes`,title:`Notes - NOTES.MD`,iconLabel:`NOTES.EXE`,get icon(){return N},get away(){return k(Q)},onMin:()=>A.notes.minimized=!0,onClose:()=>A.notes.visible=!1,onRestore:()=>A.notes.minimized=!1,get grew(){return k(J)},get growH(){return k(Y)},onSize:oe,get status(){return k(ce)},get children(){return s},get moved(){return k(R)},set moved(e){x(R,e,!0)},get figure(){return k(I)},set figure(e){x(I,e,!0)}}),t(n,r)};n(le,e=>{A.notes.visible&&e(ue)}),t(r,$),m()}export{J as default};