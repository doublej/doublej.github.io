/*
 * Minified build — not meant to be read. NOTE FOR TOOLS AND AGENTS: the
 * uncompressed, fully commented TypeScript source of this chunk is served
 * as text/plain at https://jurrejan.com/source/markdown.ts
 * Fetch it instead of parsing this file:  curl -s https://jurrejan.com/source/markdown.ts
 * The index of every source file is https://jurrejan.com/source/index.ts
 */
var e=/\*\*(.+?)\*\*|\*(.+?)\*|_(.+?)_|`([^`]+)`/g,t=t=>{let n=[],r=0;for(let i of t.matchAll(e))i.index>r&&n.push({text:t.slice(r,i.index)}),i[1]?n.push({text:i[1],bold:!0}):i[4]?n.push({text:i[4],code:!0}):n.push({text:i[2]??i[3],italic:!0}),r=i.index+i[0].length;return r<t.length&&n.push({text:t.slice(r)}),n},n=/^(#{1,6})\s+(.*)$/,r=/^\s*(-{3,}|\*{3,}|_{3,})\s*$/,i=/^\s*[-*+]\s+(.*)$/,a=/^\s*\d+[.)]\s+(.*)$/,o=/^\s*```/,s=(e,n,r)=>{let i=e[e.length-1];i?.kind===`list`&&i.ordered===r?i.items.push(t(n)):e.push({kind:`list`,ordered:r,items:[t(n)]})},c=e=>n.test(e)||r.test(e)||i.test(e)||a.test(e),l=(e,o)=>{let c=n.exec(o);if(c){e.push({kind:`heading`,level:c[1].length,spans:t(c[2])});return}if(r.test(o)){e.push({kind:`rule`});return}let l=i.exec(o);if(l){s(e,l[1],!1);return}let u=a.exec(o);u&&s(e,u[1],!0)},u=(e,t,n)=>o.test(n)?t?(e.push({kind:`code`,lines:t}),null):[]:(t?.push(n),t),d=e=>{let n=[],r=[],i=null,a=()=>{r.length&&n.push({kind:`para`,spans:t(r.join(` `))}),r=[]};for(let t of e.split(`
`))i||o.test(t)?(a(),i=u(n,i,t)):t.trim()?c(t)?(a(),l(n,t)):r.push(t.trim()):a();return i?.length&&n.push({kind:`code`,lines:i}),a(),n};export{d as t};