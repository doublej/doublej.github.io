/*
 * Minified build — not meant to be read. NOTE FOR TOOLS AND AGENTS: the
 * uncompressed, fully commented TypeScript source of this chunk is served
 * as text/plain at https://jurrejan.com/source/nodes/0.ts
 * Fetch it instead of parsing this file:  curl -s https://jurrejan.com/source/nodes/0.ts
 * The index of every source file is https://jurrejan.com/source/index.ts
 */
import"../chunks/xihTtKlq.js";import{$ as e,A as t,D as n,G as r,H as i,I as a,J as o,K as s,L as c,M as l,Q as u,R as d,S as f,X as p,Y as m,Z as h,a as g,at as _,c as v,ct as y,f as b,gt as x,h as S,j as C,k as w,lt as T,m as E,nt as D,pt as O,r as k,rt as A,s as j,w as M,z as N}from"../chunks/CO3gYdCm.js";import{t as P}from"../chunks/B_6_dTuf.js";import{$n as F,$t as ee,An as te,At as ne,Bn as re,Bt as ie,Cn as ae,Dt as oe,En as se,Et as ce,Fn as le,Gn as ue,Gt as I,Ht as de,In as L,Jn as fe,Kn as pe,Kt as me,Ln as he,M as ge,Mn as _e,Mt as ve,Nn as ye,Nt as be,On as xe,Ot as Se,P as Ce,Pn as we,Qn as Te,Qt as R,Rn as Ee,Sn as De,Tn as Oe,Un as ke,Ut as Ae,Wn as je,Wt as Me,Xn as Ne,Xt as Pe,Yn as Fe,Yt as Ie,Zn as Le,Zt as Re,_n as ze,a as Be,an as Ve,b as He,bn as Ue,fn as We,gn as z,in as B,j as Ge,jn as Ke,k as qe,kn as Je,kt as Ye,ln as Xe,lt as Ze,mn as Qe,nn as $e,o as et,pn as tt,qn as nt,qt as rt,rn as it,st as at,t as ot,tn as st,u as ct,un as lt,vn as ut,vt as dt,wn as ft,xn as pt,yn as mt}from"../chunks/CIfYbuf1.js";import{a as ht,c as gt,l as _t,o as vt,r as yt,s as bt}from"../chunks/CujPhAFz.js";import{a as xt,c as St,d as Ct,f as wt,i as Tt,l as Et,o as Dt,p as V,r as Ot,t as kt}from"../chunks/B5UYlQWT.js";import{n as At}from"../chunks/a9LGq-Sn.js";import{o as jt,r as Mt}from"../chunks/BZt2lbFQ.js";import{a as Nt,f as Pt,i as Ft,l as It,n as Lt,o as Rt,s as zt,u as Bt}from"../chunks/B9MT_1Gf.js";import{n as Vt,o as Ht,t as Ut}from"../chunks/By_HEbJT.js";import{a as Wt}from"../chunks/BnJqFCn6.js";import{a as Gt,i as Kt,n as qt,o as Jt,r as Yt,s as Xt,t as Zt}from"../chunks/Bnqkxg3p.js";import"../chunks/lxxsbPaQ.js";var Qt=x({prerender:()=>!0}),$t=.07,en=.66,tn=.16,nn=19,rn=24,an=8,on=.46,sn=.3,H={alpha:0,r:0,g:0,b:0},cn=(e,t,n)=>e+((t-e+540)%360-180)*n,ln=(e,t,n,r)=>{let i=(e-$t)/.9299999999999999,a=e<$t?.6+e/$t*.4:1-i*i*i;return a*=1-tn*(.5+.5*Math.sin(t*nn*r)),n&&e>.45&&(a*=Math.sin(t*26+n)>0?1:.15),a},un=(e,t,n)=>{let r=n-Math.floor(n);return r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*(2/3-r)*6:e},dn=(e,t,n)=>{let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=e/360;H.r=un(i,r,a+1/3),H.g=un(i,r,a),H.b=un(i,r,a-1/3)},fn=(e,t,n,r,i,a)=>{H.alpha=ln(e,t,i,a);let o=.7-Math.min(e*3,1)*.24;if(e<$t){let t=1-e/$t;o+=.22*t,r*=1-.75*t}if(e>en){let t=(e-en)/.33999999999999997;n=cn(n,t<.6?rn:an,t*.9),r=Math.min(100,r*(1+.35*t)),o*=1-.45*t}let s=sn*Math.min(1,o/on);dn((n+360)%360,r/100*(1-s),o+(1-o)*s)},pn=86,mn=26,hn=[4.5,9],gn=.4,_n=[160/255,150/255,138/255],vn=.55,yn=3,bn=.11,xn=.014,Sn=.15,Cn=1.9,wn=.54,Tn=e=>Math.max(0,Math.min(2,Math.floor(e*yn))),En=e=>e<.35?1-.45*e/.35:.55*(1-e)/.65,Dn=(e,t,n,r,i,a,o,s,c)=>{let l=Math.max(0,Math.floor(r-a)),u=Math.min(t-1,Math.ceil(r+a)),d=Math.max(0,Math.floor(i-o)),f=Math.min(n-1,Math.ceil(i+o));for(let n=d;n<=f;n++){let d=(n-i)/o;for(let i=l;i<=u;i++){let o=(i-r)/a,l=Math.sqrt(o*o+d*d);if(l>=1)continue;let u=c*En(l),f=(n*t+i)*3;e[f]+=(s[0]-e[f])*u,e[f+1]+=(s[1]-e[f+1])*u,e[f+2]+=(s[2]-e[f+2])*u}}},On=()=>({x:0,y:0,vx:0,vy:0,age:0,life:0,size:0,lit:[0,0,0],jit:1}),kn=(e,t,n)=>{let r=Array.from({length:yn},()=>({density:0,puffs:[]})),i=Array.from({length:258},On),a=Math.ceil(e/4),o=Math.ceil(t/4),s=[..._n],c=(e,t,r,i,a)=>{let o=Math.random()*Math.PI*2,s=(Math.random()+Math.random())/2*60*i*n;Object.assign(e,{x:t+Math.cos(o)*s,y:r+Math.sin(o)*s,vx:(Math.random()-.5)*36*n,vy:(-10-Math.random()*16)*n,age:0,life:hn[0]+Math.random()*(hn[1]-hn[0]),size:(24+Math.random()*40)*i*n,lit:[0,1,2].map(e=>(a[e]+_n[e])/2),jit:.65+Math.random()*.7})},l=(e,t,n)=>{let r=t.age/t.life,i=t.size*(.5+r*2)/4,c=.09*t.jit*(1+.5*n)*(1-r)*Math.min(r*5,1);Dn(e,a,o,t.x/4,t.y/4,i,i,t.age<gn?t.lit:s,c)},u=(n,i,c)=>{let l=r[i];if(l.density<=0)return;let u=i/2,d=e*Cn*(.62+.68*u)/4,f=t*wn*(.6+.5*u)/4;Dn(n,a,o,a/2,f,d/2,d*.42/2,s,Sn*l.density*(1+.6*c))},d=(e,t)=>{e.density=Math.max(0,e.density-xn*t);for(let n of e.puffs)n.age+=t,n.x+=n.vx*t,n.y+=n.vy*t;for(let t=e.puffs.length-1;t>=0;t--)e.puffs[t].age<e.puffs[t].life||(i.push(e.puffs[t]),e.puffs.splice(t,1))};return{puff(e,t,n,a,o,s){let l=r[Tn(a)];l.density=Math.min(1,l.density+bn*o);let u=Math.max(3,Math.round(mn*o));for(let r=0;r<u&&i.length>0&&l.puffs.length<pn;r++){let r=i.pop();c(r,e,t,n,s),l.puffs.push(r)}},step(e){for(let t of r)d(t,e)},paint(e,t){e.fill(0);for(let e=0;e<3;e++)s[e]=_n[e]+(1-_n[e])*t*vn;for(let n=0;n<yn;n++){u(e,n,t);for(let i of r[n].puffs)l(e,i,t)}}}},An=.06,jn=.22,Mn=(e,t)=>{let n=Math.min(t-1.001,Math.max(0,(e+.5)/4-.5)),r=Math.floor(n);return[r,n-r]},Nn=e=>{let t=new Int32Array(e),n=new Float32Array(e);for(let r=0;r<e;r++)[t[r],n[r]]=Mn(r,Math.ceil(e/4));return{at:t,t:n}},Pn=(e,t,n)=>({w:e,h:t,unit:n,light:new Float32Array(e*t*3),smoke:new Float32Array(Math.ceil(e/4)*Math.ceil(t/4)*3),cols:Nn(e)}),Fn=(e,t,n,r)=>{let i=Math.round(t),a=Math.round(n);if(i<0||a<0||i>=e.w||a>=e.h)return;let o=(a*e.w+i)*3;e.light[o]+=H.r*r,e.light[o+1]+=H.g*r,e.light[o+2]+=H.b*r},In=[[1,0],[-1,0],[0,1],[0,-1]],Ln=(e,t,n,r,i)=>{if(Fn(e,t,n,i*Math.min(1,r)),r<1.4)return;let a=i*Math.min(.6,(r-1)*.3);for(let[r,i]of In)Fn(e,t+r,n+i,a)},Rn=(e,t)=>{fn(t.age/t.life,t.age,t.hue,t.sat,t.twinkle,t.drag);let n=Math.min(1,H.alpha*t.dim),r=An*t.streak,i=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy)*r)),a=t.size*e.unit;for(let o=0;o<i;o++){let s=o/i;Ln(e,t.x-t.vx*r*s,t.y-t.vy*r*s,a*(1-.4*s),n*(1-.7*s))}let o=n*Math.min(1,a)*.22;for(let[n,r]of In)Fn(e,t.x+n*(1+a/2),t.y+r*(1+a/2),o)},zn=(e,t)=>{let n=(1-t.age/jn)**2*.5,r=Math.ceil(t.radius);H.r=t.r,H.g=t.g,H.b=t.b;for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){let r=Math.hypot(a,i)/t.radius;r<1&&Fn(e,t.x+a,t.y+i,n*(1-r)**2)}},Bn=(e,t,n)=>{let r=Math.ceil(e.w/4),[i,a]=Mn(t,Math.ceil(e.h/4));for(let o=0;o<e.w;o++){let s=e.cols.t[o],c=(i*r+e.cols.at[o])*3,l=c+r*3,u=t*e.w+o;for(let t=0;t<3;t++){let r=e.smoke[c+t]+(e.smoke[c+3+t]-e.smoke[c+t])*s,i=e.smoke[l+t]+(e.smoke[l+3+t]-e.smoke[l+t])*s;n[u*4+t]=(r+(i-r)*a+e.light[u*3+t])*255}n[u*4+3]=255}},Vn=(e,t)=>{for(let n=0;n<e.h;n++)Bn(e,n,t)},Hn=Math.PI*2,Un=[1.3,2.2],Wn=1.2,Gn=4,Kn=12,qn=.34,Jn=64,U=()=>{let e=Math.random()*2-1,t=Math.sqrt(1-e*e),n=Math.random()*Hn;return[Math.cos(n)*t,Math.sin(n)*t]},W=(e,t,n,r,i)=>e.spawn({x:e.x,y:e.y,vx:t*r,vy:n*r,life:e.life,size:e.size,hue:e.hue,sat:e.sat,twinkle:0,crackle:!1,dim:e.dim,fall:e.fall,streak:1,...i}),Yn=(e,t,n,r)=>{e.vy+=t.gravity*e.fall*r,e.vx+=n;let i=1-e.drag*r;e.vx*=i,e.vy*=i,e.x+=e.vx*r,e.y+=e.vy*r},Xn=(e,t)=>{let n=Math.random()*Hn,r=(70+Math.random()*110)*t.scale,i=.35+Math.random()*.35,a=e.size*.75;return{...e,vx:Math.cos(n)*r,vy:Math.sin(n)*r,life:i,size:a,sat:8,twinkle:Math.random()*Hn,crackle:!1,fall:1,streak:.35}},Zn=(e,t,n)=>{let r=Math.random()*Hn,i=(110+Math.random()*200)*t.scale,a=(.3+Math.random()*.25)*n,o=e.sat*.55+18;return{...e,vx:Math.cos(r)*i,vy:Math.sin(r)*i,life:a,size:e.size*.55,sat:o,twinkle:0,crackle:!1,fall:1,streak:1}},Qn=(e,t)=>{if(e.length>=Jn)return;let n=Math.min(2.4,Math.max(.8,t.life/1.3));e.push({star:{...t},lived:n,left:n>=Wn?Kn:Gn,due:0})},$n=(e,t,n,r)=>{let i=e.lived>=Wn,a=i?qn*e.lived/Kn:0;for(Yn(e.star,t,0,r),e.due-=r;e.left>0&&e.due<=0;)n(i?Xn(e.star,t):Zn(e.star,t,e.lived)),e.left--,e.due+=a},er=(e,t)=>{let n=[],r=[],i=0,a=e=>{if(n.length>=t)return;let r=e.vy-.08*Math.hypot(e.vx,e.vy);n.push({...e,vy:r,age:0,drag:Un[0]+Math.random()*(Un[1]-Un[0])})},o=e=>{n[e].crackle&&Qn(r,n[e]),n[e]=n[n.length-1],n.pop()};return{spawn:a,step:t=>{i+=t;let s=Math.sin(i*.3)*e.wind*t;for(let r=n.length-1;r>=0;r--)n[r].age+=t,n[r].age<n[r].life?Yn(n[r],e,s,t):o(r);for(let n of r)$n(n,e,a,t);for(let e=r.length-1;e>=0;e--)r[e].left<=0&&r.splice(e,1)},live:n}},tr=Math.PI*2,nr=e=>{for(let t=0;t<Math.round(e.count*.5);t++){let t=Math.PI/2+(Math.random()-.5)*1.1;W(e,Math.cos(t),Math.sin(t),e.speed*.55*(.6+Math.random()*.5),{life:e.life*(1.6+Math.random()*.6),size:e.size*1.3,sat:e.sat*.7,fall:e.fall*1.6,streak:1.6})}},rr=e=>{for(let t=0;t<Math.round(e.count*.6);t++){let[t,n]=U();W(e,t,n,e.speed*.35*(.7+Math.random()*.6),{life:e.life*(1.8+Math.random()*.5),size:e.size*1.4,sat:e.sat*.35,twinkle:Math.random()*tr,fall:e.fall*.5})}},ir=e=>{for(let t=0;t<Math.max(10,Math.round(e.count*.35));t++){let[t,n]=U();W(e,t,n,e.speed*1.6*(.9+Math.random()*.2),{life:e.life*(.7+Math.random()*.2),size:e.size*.9,fall:e.fall*.6,streak:3.5})}},ar=e=>[16*Math.sin(e)**3/17,-(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/17],or=e=>{let t=Math.max(24,Math.round(e.count*.8)),n=(Math.random()-.5)*.5;for(let r=0;r<t;r++){let[i,a]=ar(r/t*tr+(Math.random()-.5)*.04),[o,s]=[i*Math.cos(n)-a*Math.sin(n),i*Math.sin(n)+a*Math.cos(n)];W(e,o,s,e.speed*.8*(.97+Math.random()*.06),{life:e.life*(.95+Math.random()*.2)})}},sr=e=>{for(let t=0;t<Math.round(e.count*.9);t++){let[t,n]=U();W(e,t,n,e.speed*(.3+Math.random()*.7),{life:e.life*(.8+Math.random()*.6),size:e.size*.8,hue:Math.random()*360,sat:85,twinkle:Math.random()*tr,fall:e.fall*.3,streak:.6})}},cr=e=>{for(let t=0;t<Math.max(5,Math.round(e.count*.1));t++){let[t,n]=U();W(e,t,n,e.speed*.95*(.92+Math.random()*.16),{life:e.life*(.4+Math.random()*.12),size:e.size*1.7,streak:2.2})}},lr=e=>{for(let t=0;t<Math.round(e.count*.4);t++){let[t,n]=U();W(e,t,n,e.speed*.8*(.85+Math.random()*.3),{life:e.life*(.35+Math.random()*.15),size:e.size*.7,streak:1.4})}},ur=e=>{for(let t=0;t<Math.max(12,Math.round(e.count*.3));t++){let[t,n]=U();W(e,t,n,e.speed*(.95+Math.random()*.35),{life:e.life*(.09+Math.random()*.07),size:e.size*1.15,sat:e.sat*.6,streak:1.3})}for(let t=0;t<Math.max(10,Math.round(e.count*.1));t++){let[t,n]=U();W(e,t,n,e.speed*.5*(.7+Math.random()*.5),{life:e.life*(.95+Math.random()*.6),size:e.size*.45,hue:42,sat:20,crackle:!0,streak:.3})}},dr=1.75,fr=(e,t,n)=>{let r=(1-Math.exp(-1.75*t))/dr;return{r:e*r,drop:n/dr*(t-r)}},pr=(e,t)=>({...e,count:Math.max(8,Math.round(e.count*t.count)),speed:e.speed*t.speed,size:e.size*(t.size??1),life:e.life*(t.life??1),hue:t.swap?e.hue2:e.hue,sat:t.swap?e.sat2:e.sat,hue2:t.swap?e.hue:e.hue2,sat2:t.swap?e.sat:e.sat2}),mr=(e,t,n,r,i,a)=>Array.from({length:n.arms},(o,s)=>{let c=(s/(n.arms-1)-.5)*2;return{...t,x:e.x+Math.cos(r)*c*i,y:e.y+Math.sin(r)*c*i+a*(1.6-.6*c*c)}}),hr=(e,t,n,r)=>{let i=pr(e,t);if(t.arms<1)return[i];let{r:a,drop:o}=fr(e.speed*t.arc,t.at,r*e.fall);return t.along===`line`?mr(e,i,t,n,a,o):Array.from({length:t.arms},(r,s)=>{let c=n+s/t.arms*tr+(Math.random()-.5)*.25,l=a*(.72+Math.random()*.42);return{...i,x:e.x+Math.cos(c)*l,y:e.y+Math.sin(c)*l+o}})},gr={pistil:[{at:.25,kind:`peony`,arms:0,arc:0,count:.06,speed:.3,size:1.2,life:.8,swap:!0}],shellOfShells:[{at:.42,kind:`peony`,arms:5,arc:.95,count:.1,speed:.42,size:.85,life:.8,swap:!0},{at:.92,kind:`glitter`,arms:4,arc:.95,count:.02,speed:.3,size:.7,life:.7}],thousandFlowers:[{at:.3,kind:`peony`,arms:8,arc:.8,count:.045,speed:.22,size:.8,life:.55,swap:!0}],cascade:[{at:.75,kind:`willow`,arms:5,arc:.42,count:.08,speed:.5,size:.9,life:.7}],bombette:[{at:.3,kind:`peony`,arms:4,arc:.95,count:.05,speed:.3},{at:.62,kind:`peony`,arms:5,arc:.95,count:.045,speed:.28,swap:!0},{at:.98,kind:`glitter`,arms:5,arc:.95,count:.03,speed:.24}],pearls:[{at:.5,kind:`ring`,arms:5,arc:.95,count:.06,speed:.3,along:`line`}]},_r=[],vr=e=>gr[e]??_r,yr=Math.PI*2,br=(e,t=1)=>{for(let n=0;n<e.count;n++){let[n,r]=U(),i=Math.random()<.33;W(e,n,r,e.speed*(.85+Math.random()*.15),{life:e.life*(.9+Math.random()*.35),hue:i?e.hue2:e.hue,sat:i?e.sat2:e.sat,twinkle:Math.random()<.4?Math.random()*yr:0,crackle:Math.random()<.08,streak:t})}},xr=e=>br(e,2),Sr=e=>{for(let t=0;t<Math.round(e.count*.7);t++){let[t,n]=U();W(e,t,n,e.speed*.42*(.8+Math.random()*.3),{life:e.life*(1.9+Math.random()*.7),size:e.size*1.35,hue:42,sat:60,fall:e.fall*1.4})}},Cr={peony:br,chrysanthemum:xr,willow:Sr,crossette:e=>{for(let t=0;t<Math.max(8,Math.round(e.count*.42));t++){let[t,n]=U();W(e,t,n,e.speed*.9*(.9+Math.random()*.2),{life:e.life*(.5+Math.random()*.14),size:e.size*1.5,crackle:!0})}},palm:e=>{let t=Math.max(6,Math.round(e.count*.16));for(let n=0;n<t;n++){let r=-Math.PI/2+(n/t-.5)*1.9+(Math.random()-.5)*.24;W(e,Math.cos(r),Math.sin(r),e.speed*1.25*(.85+Math.random()*.3),{life:e.life*(1.3+Math.random()*.4),size:e.size*2.2,crackle:!0})}},ring:e=>{let t=Math.max(18,Math.round(e.count*.75)),n=.2+Math.random()*.55,r=Math.random()*yr;for(let i=0;i<t;i++){let a=i/t*yr+(Math.random()-.5)*.06,[o,s]=[Math.cos(a),Math.sin(a)*n],c=e.speed*.85*(.97+Math.random()*.06),[l,u]=[o*Math.cos(r)-s*Math.sin(r),o*Math.sin(r)+s*Math.cos(r)];W(e,l,u,c,{life:e.life*(.95+Math.random()*.2)})}},glitter:e=>{for(let t=0;t<Math.round(e.count*1.25);t++){let[t,n]=U();W(e,t,n,e.speed*(.55+Math.random()*.5),{life:e.life*(.5+Math.random()*.3),size:e.size*.7,sat:e.sat*.5,twinkle:Math.random()*yr,crackle:Math.random()<.45})}},horsetail:nr,strobe:rr,spider:ir,heart:or,bees:sr,pistil:br,shellOfShells:cr,thousandFlowers:lr,cascade:Sr,crackling:ur,bombette:cr,pearls:cr},wr=(e,t)=>Cr[e](t),Tr=Object.keys(Cr),Er={peony:20,chrysanthemum:16,pistil:17,willow:19,crossette:12,ring:8,palm:10,glitter:10,horsetail:6,strobe:9,spider:6,heart:4,bees:5,shellOfShells:7,thousandFlowers:6,cascade:6,crackling:9,bombette:7,pearls:5},Dr={pistil:.3,crossette:.3,ring:.3,palm:.3,spider:.3,heart:.3,shellOfShells:.45,thousandFlowers:.45,cascade:.4,crackling:.35,bombette:.4,pearls:.45},Or=(e,t)=>t>=(Dr[e]??0),kr=(e,t=Math.random)=>{let n=Tr.filter(t=>Or(t,e)),r=t()*n.reduce((e,t)=>e+Er[t],0);for(let e of n)if(r-=Er[e],r<0)return e;return`peony`},Ar=[[42,95],[352,90],[192,95],[275,90],[150,85],[40,18]],jr=800,Mr=200,Nr=1800,Pr=900,Fr=e=>e[Math.floor(Math.random()*e.length)],Ir=e=>{let t=.6+.7*e,n=(1-e)**1.3;return{near:t,dim:.43+.57*e**.62,hazed:e=>e*(1-.5*n)+8*n}},Lr=()=>{if(Math.random()<.15){let e=Math.random()*360;return[e,90+Math.random()*10,e+120+Math.random()*120,90+Math.random()*10]}let[e,t]=Fr(Ar),[n,r]=Fr(Ar);return[e,t,n,r]},Rr=(e,t)=>{let n=Math.min(e,t),r=n/jr,i={gravity:380*r,wind:26*r,scale:r},a=er(i,Nr),o=kn(e,t,r),s=Pn(e,t,n/Mr),c=[],l=[],u=0,d=0,f=r=>{let{near:i,dim:o,hazed:s}=Ir(r),[c,l,u,d]=Lr();return{x:e*(.14+Math.random()*.72),y:t*(.14+Math.random()*.4),count:Math.round((60+Math.random()*110)*(.55+.45*r)),speed:n*(.5+Math.random()*.3)*i,size:(.75+Math.random()*.6)*(.6+.6*r),life:2+Math.random()*1.6,hue:c,sat:s(l),hue2:u,sat2:s(d),dim:o,fall:i/3,spawn:a.spawn}},p=(e,t)=>{fn(.3,0,e.hue,e.sat,0,1);let r=n*(.03+.05*t);l.push({x:e.x,y:e.y,age:0,radius:r,r:H.r,g:H.g,b:H.b})},m=(e,t,n)=>{dn(e.hue,e.sat/100,.6);let r=[H.r,H.g,H.b];o.puff(e.x,e.y,Ir(t).near,t,.3+.7*n,r)},h=()=>{let e=.2+Math.random()*.8,t=Math.random(),n=f(e),r=kr(t*(.35+.65*e));p(n,e),m(n,e,t),wr(r,n);let a=Math.random()*Math.PI*2;for(let e of vr(r))c.push({at:u+e.at,kind:e.kind,shots:()=>hr(n,e,a,i.gravity)})},g=()=>{let e=Math.random(),t=e<.7?1:e<.92?2:3;for(let e=0;e<t;e++)h();d=u+.45+Math.random()*1.2},_=()=>{for(let e=c.length-1;e>=0;e--){if(c[e].at>u)continue;let{kind:t,shots:n}=c[e];c.splice(e,1);for(let e of n())wr(t,e)}},v=e=>{u+=e,u>=d&&g(),_(),a.step(e),o.step(e);for(let t of l)t.age+=e;for(let e=l.length-1;e>=0;e--)l[e].age>=.22&&l.splice(e,1)};return{run(e,t=1/30){for(let n=0;n<e-1e-9;n+=t)v(t)},paint(e){s.light.fill(0),o.paint(s.smoke,Math.min(1,a.live.length/Pr));for(let e of l)zn(s,e);for(let e of a.live)Rn(s,e);Vn(s,e)},sparks:a.live}},zr=1200,Br=(e,t,n)=>n-t<=1200?e+1:1,Vr=l(`<p class="hint svelte-dv5umr"> </p>`),Hr=l(`<div role="presentation"><canvas aria-hidden="true" class="svelte-dv5umr"></canvas> <!> <p class="sr svelte-dv5umr"> </p></div>`);function Ur(i,a){T(a,!0);let o=A(void 0),l=A(0),d=0,f=A(!1),m=Rr(640,400),h=_(()=>R.saver&&R.away===`saver`);s(()=>{R.saver&&(D(l,0),m=Rr(640,400),m.run(1.1))}),s(()=>{let e=N(o)?.getContext(`2d`);if(!R.saver||!e)return;let t=e.createImageData(640,400),n=()=>{m.paint(t.data),e.putImageData(t,0,0)};if(n(),!N(h))return;let r=setInterval(()=>{m.run(1/30,1/30),n()},1e3/30);return()=>clearInterval(r)});let g=e=>{e.stopPropagation(),D(f,!0);let t=performance.now();D(l,Br(N(l),d,t),!0),d=t,N(l)<3||(D(l,0),st())};s(()=>{if(!N(f))return;let e=()=>{D(f,!1)};return window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e),()=>{window.removeEventListener(`pointerup`,e),window.removeEventListener(`pointercancel`,e)}}),s(()=>{if(!R.saver)return;let e=e=>e.stopPropagation();return window.addEventListener(`keydown`,e,!0),window.addEventListener(`keyup`,e,!0),()=>{window.removeEventListener(`keydown`,e,!0),window.removeEventListener(`keyup`,e,!0)}});let x=_(()=>3-N(l));var C=Hr();let E;var k=p(C);b(k,`width`,640),b(k,`height`,400),v(k,e=>D(o,e),()=>N(o));var j=e(k,2),M=e=>{var n=Vr(),i=u(n);r(()=>w(i,`Click ${N(x)??``} more ${N(x)===1?`time`:`times`} to return`)),t(e,n)};n(j,e=>{N(l)>0&&e(M)});var P=e(j,2),F=u(P);O(C),r(()=>{E=S(C,1,`saver svelte-dv5umr`,null,E,{on:R.saver||N(f)}),w(F,`Screensaver. Click 3 times within ${zr/1e3} seconds of each other to return.`)}),c(`pointerdown`,C,g),c(`click`,C,e=>e.stopPropagation()),t(i,C),y()}a([`pointerdown`,`click`]);var Wr=l(`<div aria-hidden="true"></div>`);function Gr(e,n){T(n,!0);let i=A(!1),a=e=>{e.stopPropagation(),D(i,!0)};s(()=>{if(!N(i))return;let e=()=>{D(i,!1)};return window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e),()=>{window.removeEventListener(`pointerup`,e),window.removeEventListener(`pointercancel`,e)}});var o=Wr();let l;r(()=>l=S(o,1,`standby svelte-a71ipj`,null,l,{on:R.away===`idle`&&!R.saver||N(i)})),c(`pointerdown`,o,a),c(`click`,o,e=>e.stopPropagation()),t(e,o),y()}a([`pointerdown`,`click`]);var Kr=l(`<li class="svelte-tgb63y"><span> </span> <span class="name svelte-tgb63y"> </span> <span class="state svelte-tgb63y"> </span></li>`),qr=l(`<div><div class="list svelte-tgb63y"><div class="crt-warming svelte-tgb63y" role="progressbar" aria-label="The page"></div> <ol class="svelte-tgb63y"></ol> <p role="status" class="svelte-tgb63y"> </p></div></div>`);function Jr(n,i){T(i,!0);let a=[[`code`,`Program`],[`gpu`,`Graphics card`],[`fonts`,`Typefaces`],[`room`,`Room in the glass`],[`frame`,`First picture`]],o={waiting:`Waiting`,loading:`Loading`,done:`OK`,none:`Not needed`,late:`Late`},s=A(!1),c=A(!1);k(()=>{D(s,!0),D(c,new URLSearchParams(location.search).has(`cover`),!0)});let l=_(()=>i.arrival.lifted&&!N(c)),d=_(()=>i.arrival.has(`gpu`)&&!i.arrival.wants(`frame`)),f=e=>e===`code`?N(s)?`done`:`loading`:N(s)?i.arrival.has(e)?`done`:i.arrival.has(`gpu`)&&!i.arrival.wants(e)?`none`:i.arrival.lifted?`late`:`loading`:`waiting`,m=_(()=>a.map(([e,t])=>({name:t,state:f(e)}))),h=_(()=>i.arrival.lifted?i.arrival.late?`Going on without what is late`:N(d)?`Ready. No tube here, the page comes plain`:`Ready. The set switches itself on`:`Loading: ${N(m).filter(({state:e})=>e===`loading`).map(({name:e})=>e).join(`, `)}`);var g=qr();let v;var x=p(g),C=p(x);let j;var P=e(C,2);M(P,23,()=>N(m),({name:e,state:t})=>e,(n,i,a)=>{let s=()=>N(i).name,c=()=>N(i).state;var l=Kr(),d=p(l),f=u(d,!0),m=e(d,2),h=u(m,!0),g=e(m,2),_=u(g,!0);O(l),r(e=>{b(l,`data-state`,c()),w(f,e),w(h,s()),w(_,o[c()])},[()=>String(N(a)+1).padStart(2,`0`)]),t(n,l)}),O(P);var F=e(P,2),ee=u(F,!0);O(x),O(g),r(e=>{v=S(g,1,`crt-blackout crt-layer`,null,v,{lifted:N(l)}),b(g,`aria-hidden`,N(l)),b(C,`aria-valuenow`,e),j=E(C,``,j,{"--at":i.arrival.done}),w(ee,N(h))},[()=>Math.round(i.arrival.done*100)]),t(n,g),y()}var Yr={0:[`.###.`,`#...#`,`#..##`,`#.#.#`,`##..#`,`#...#`,`.###.`],1:[`..#..`,`.##..`,`..#..`,`..#..`,`..#..`,`..#..`,`.###.`],2:[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.#...`,`#####`],3:[`.###.`,`#...#`,`....#`,`..##.`,`....#`,`#...#`,`.###.`],4:[`...#.`,`..##.`,`.#.#.`,`#..#.`,`#####`,`...#.`,`...#.`],5:[`#####`,`#....`,`####.`,`....#`,`....#`,`#...#`,`.###.`],6:[`..##.`,`.#...`,`#....`,`####.`,`#...#`,`#...#`,`.###.`],7:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`.#...`,`.#...`],8:[`.###.`,`#...#`,`#...#`,`.###.`,`#...#`,`#...#`,`.###.`],9:[`.###.`,`#...#`,`#...#`,`.####`,`....#`,`...#.`,`.##..`],A:[`.###.`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],B:[`####.`,`#...#`,`#...#`,`####.`,`#...#`,`#...#`,`####.`],C:[`.###.`,`#...#`,`#....`,`#....`,`#....`,`#...#`,`.###.`],D:[`####.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`####.`],E:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#####`],F:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#....`],G:[`.###.`,`#...#`,`#....`,`#.###`,`#...#`,`#...#`,`.###.`],H:[`#...#`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],I:[`.###.`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`.###.`],J:[`..###`,`...#.`,`...#.`,`...#.`,`...#.`,`#..#.`,`.##..`],K:[`#...#`,`#..#.`,`#.#..`,`##...`,`#.#..`,`#..#.`,`#...#`],L:[`#....`,`#....`,`#....`,`#....`,`#....`,`#....`,`#####`],M:[`#...#`,`##.##`,`#.#.#`,`#...#`,`#...#`,`#...#`,`#...#`],N:[`#...#`,`##..#`,`#.#.#`,`#..##`,`#...#`,`#...#`,`#...#`],O:[`.###.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],P:[`####.`,`#...#`,`#...#`,`####.`,`#....`,`#....`,`#....`],Q:[`.###.`,`#...#`,`#...#`,`#...#`,`#.#.#`,`#..#.`,`.##.#`],R:[`####.`,`#...#`,`#...#`,`####.`,`#.#..`,`#..#.`,`#...#`],S:[`.###.`,`#...#`,`#....`,`.###.`,`....#`,`#...#`,`.###.`],T:[`#####`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`],U:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],V:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.#.#.`,`..#..`],W:[`#...#`,`#...#`,`#...#`,`#.#.#`,`#.#.#`,`##.##`,`#...#`],X:[`#...#`,`#...#`,`.#.#.`,`..#..`,`.#.#.`,`#...#`,`#...#`],Y:[`#...#`,`#...#`,`.#.#.`,`..#..`,`..#..`,`..#..`,`..#..`],Z:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`#....`,`#####`],"-":[`.....`,`.....`,`.....`,`#####`,`.....`,`.....`,`.....`],"+":[`.....`,`..#..`,`..#..`,`#####`,`..#..`,`..#..`,`.....`],".":[`.....`,`.....`,`.....`,`.....`,`.....`,`.##..`,`.##..`],":":[`.....`,`..#..`,`.....`,`.....`,`..#..`,`.....`,`.....`],"\\":[`#....`,`.#...`,`.#...`,`..#..`,`...#.`,`...#.`,`....#`],"/":[`....#`,`...#.`,`...#.`,`..#..`,`.#...`,`.#...`,`#....`],"%":[`##..#`,`##..#`,`...#.`,`..#..`,`.#...`,`#..##`,`#..##`],"<":[`...#.`,`..#..`,`.#...`,`#....`,`.#...`,`..#..`,`...#.`],">":[`.#...`,`..#..`,`...#.`,`....#`,`...#.`,`..#..`,`.#...`],"[":[`.###.`,`.#...`,`.#...`,`.#...`,`.#...`,`.#...`,`.###.`],"]":[`.###.`,`...#.`,`...#.`,`...#.`,`...#.`,`...#.`,`.###.`],"*":[`.....`,`#.#.#`,`.###.`,`#####`,`.###.`,`#.#.#`,`.....`],"^":[`..#..`,`.###.`,`#.#.#`,`..#..`,`..#..`,`..#..`,`..#..`],"~":[`..#..`,`..#..`,`..#..`,`#.#.#`,`.###.`,`..#..`,`.....`],"(":[`...#.`,`..#..`,`.#...`,`.#...`,`.#...`,`..#..`,`...#.`],")":[`.#...`,`..#..`,`...#.`,`...#.`,`...#.`,`..#..`,`.#...`],",":[`.....`,`.....`,`.....`,`.....`,`.##..`,`.##..`,`.#...`],"!":[`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`.....`,`..#..`],"?":[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.....`,`..#..`],"=":[`.....`,`.....`,`#####`,`.....`,`#####`,`.....`,`.....`],"'":[`..#..`,`..#..`,`..#..`,`.....`,`.....`,`.....`,`.....`]," ":[`.....`,`.....`,`.....`,`.....`,`.....`,`.....`,`.....`]},Xr=(e,t,n)=>(Yr[e.toUpperCase()]??Yr[` `])[n]?.[t]===`#`,Zr=e=>e.length>0?e.length*6-1:0,Qr=(e,t)=>Math.round(e*t)/t;function $r(e,t,n,r,i){for(let a=0;a<7;a++)for(let o=0;o<5;o++)Xr(t,o,a)&&e.fillRect(n+o*i,r+a*i,i,i)}function ei(e,t,n,r,i,a){let o=Math.max(1/a,Qr(i,a)),s=Qr(n,a),c=Qr(r,a);for(let n=0;n<t.length;n++)t[n]!==` `&&$r(e,t[n],s+n*6*o,c,o)}var ti=(e,t,n)=>(e-t)/(n-t),ni=(e,t,n)=>`${Math.round(ti(e,t,n)*100)}%`,ri={id:`back`,label:`BACK`,type:`action`,display:()=>`<<`},ii=[1,2,4,6,8],ai={1:`8`,2:`64`,4:`4K`,6:`262K`,8:`16M`},oi=e=>ai[Math.round(e)]??`${e} BIT`,si=[`off`,`white`,`red`,`green`,`blue`,`bars`],ci={off:`OFF`,white:`WHITE`,red:`RED`,green:`GREEN`,blue:`BLUE`,bars:`BARS`},li={white:`#ffffff`,red:`#ff0000`,green:`#00ff00`,blue:`#0000ff`},ui=[`#ffffff`,`#ffff00`,`#00ffff`,`#00ff00`,`#ff00ff`,`#ff0000`,`#0000ff`],di=(e,t,n,r)=>{if(t!==`bars`){e.fillStyle=li[t]??`#000000`,e.fillRect(0,0,n,r);return}let i=n/ui.length;for(let t=0;t<ui.length;t++)e.fillStyle=ui[t],e.fillRect(Math.round(t*i),0,Math.ceil(i),r)},fi={id:`brightness`,label:`BRIGHT`,type:`slider`,pct:e=>ti(e.picture.brightness,.5,1.8),display:e=>ni(e.picture.brightness,.5,1.8)},pi={id:`contrast`,label:`CONTRAST`,type:`slider`,pct:e=>ti(e.picture.contrast,.5,2),display:e=>ni(e.picture.contrast,.5,2)},mi={id:`volume`,label:`VOLUME`,type:`slider`,pct:e=>e.sound.muted?0:e.sound.volume,display:e=>e.sound.muted||e.sound.volume===0?`MUTE`:`${Math.round(e.sound.volume*100)}%`},hi={id:`tube`,label:`TUBE`,type:`choice`,display:e=>`< ${e.geometry.tube===`fill`?`FILL`:`4:3`} >`},gi={id:`resolution`,label:`MODE`,type:`choice`,display:e=>`< ${e.signal.resolution.toUpperCase()} >`},_i={quick:{title:`MULTISYNC 1990`,items:[fi,pi,mi,gi,hi]},root:{title:`MULTISYNC 1990`,items:[{id:`picture`,label:`PICTURE`,type:`submenu`,to:`picture`},{id:`geometry`,label:`GEOMETRY`,type:`submenu`,to:`geometry`},{id:`signal`,label:`SIGNAL`,type:`submenu`,to:`signal`},{id:`utility`,label:`UTILITY`,type:`submenu`,to:`utility`},{id:`close`,label:`EXIT`,type:`action`,display:()=>`ESC`}]},picture:{title:`PICTURE`,items:[fi,{id:`pattern`,label:`PATTERN`,type:`choice`,display:e=>`< ${ci[e.picture.pattern]} >`},pi,ri]},geometry:{title:`GEOMETRY`,items:[hi,{id:`hSize`,label:`H-SIZE`,type:`slider`,pct:e=>ti(e.geometry.hSize,.7,1.3),display:e=>ni(e.geometry.hSize,.7,1.3)},{id:`vSize`,label:`V-SIZE`,type:`slider`,pct:e=>ti(e.geometry.vSize,.7,1.3),display:e=>ni(e.geometry.vSize,.7,1.3)},{id:`hPos`,label:`H-POS`,type:`slider`,pct:e=>ti(e.geometry.hPos,-.3,.3),display:e=>ni(e.geometry.hPos,-.3,.3)},{id:`vPos`,label:`V-POS`,type:`slider`,pct:e=>ti(e.geometry.vPos,-.3,.3),display:e=>ni(e.geometry.vPos,-.3,.3)},{id:`pincushion`,label:`PINCUSH`,type:`slider`,pct:e=>ti(e.geometry.pincushion,-.2,.3),display:e=>ni(e.geometry.pincushion,-.2,.3)},{id:`keystone`,label:`KEYSTONE`,type:`slider`,pct:e=>ti(e.geometry.keystone,-.3,.3),display:e=>ni(e.geometry.keystone,-.3,.3)},ri]},signal:{title:`SIGNAL`,items:[gi,{id:`bits`,label:`COLOR`,type:`choice`,display:e=>`< ${oi(e.signal.bits)} >`},{id:`dither`,label:`DITHER`,type:`slider`,pct:e=>e.signal.dither,display:e=>`${Math.round(e.signal.dither*100)}%`},{id:`scanlines`,label:`SCANLINE`,type:`slider`,pct:e=>e.signal.scanlines,display:e=>`${Math.round(e.signal.scanlines*100)}%`},{id:`drift`,label:`DRIFT`,type:`slider`,pct:e=>e.signal.drift,display:e=>`${Math.round(e.signal.drift*100)}%`},ri]},utility:{title:`UTILITY`,items:[{id:`degauss`,label:`DEGAUSS`,type:`action`,display:()=>`[RUN]`},{id:`dust`,label:`DUST`,type:`slider`,pct:e=>e.geometry.dust,display:e=>`${Math.round(e.geometry.dust*100)}%`},mi,{id:`reset`,label:`RECALL`,type:`action`,display:()=>`[FACT]`},{id:`power`,label:`POWER`,type:`action`,display:()=>`[OFF]`},ri]}},vi=`^~ PICK  -+ SET  ESC OUT`,yi=2,bi=2;function xi(e,t,n){let r=e<640?2:e<1600?3:4,i=6*r,a=11*r,o=i,s=24*i+o*2,c=(yi+n+bi)*a+o*2;return{x:Math.max(26,Math.round(e-s-26)),y:Math.max(26,Math.round(t-c-26)),w:s,h:c,dot:r,cell:i,row:a,pad:o,valueCol:10}}function Si(e,t,n){if(n!==`cover`&&n!==`contain`||e.w<=0||e.h<=0||t.width<=0||t.height<=0)return null;if(n===`contain`){let n=Math.min(t.width/e.w,t.height/e.h),[r,i]=[e.w*n,e.h*n],a=[t.left+(t.width-r)/2,t.top+(t.height-i)/2,r,i];return{sx:0,sy:0,sw:e.w,sh:e.h,into:a}}let r=Math.min(e.w/t.width,e.h/t.height),[i,a]=[t.width*r,t.height*r],o=[t.left,t.top,t.width,t.height];return{sx:(e.w-i)/2,sy:(e.h-a)/2,sw:i,sh:a,into:o}}function Ci(e){let t=e.match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/);return t?t[0]:null}function wi(e){if(e===`auto`||e===``)return null;let t=Number.parseFloat(e);return Number.isFinite(t)?t:null}var Ti=/^round\(\s*(.+?)\s*,\s*(.+?)\s*\)$/,Ei=/\([^()]*\)/g;function Di(e,t){let n=e.match(Ti);if(n){let e=Di(n[1],t),r=Di(n[2],t);return e===null||r===null||r<=0?e:Math.round(e/r)*r}if(e.endsWith(`%`)){let n=Number.parseFloat(e);return Number.isFinite(n)?n/100*t:null}return wi(e)}function Oi(e){let t=e=>e.replace(/[\s,]/g,`_`),n=e,r=e.replace(Ei,t);for(;r!==n;)n=r,r=n.replace(Ei,t);let i=n.indexOf(`,`);return[...n.slice(0,i<0?e.length:i).matchAll(/\S+/g)].map(t=>e.slice(t.index,t.index+t[0].length))}var ki={left:0,top:0,center:.5,right:1,bottom:1};function Ai(e,t){let n=ki[e];return n===void 0?Di(e,t)??0:t*n}function ji(e,t,n){let[r,i]=Oi(t),a=Di(r??``,e.width)??e.width,o=Di(i??r??``,e.height)??e.height,[s,c]=Oi(n);return{left:e.left+Ai(s??``,e.width-a),top:e.top+Ai(c??s??``,e.height-o),width:a,height:o}}function Mi(e,t,n,r,i){return e!==null&&n!==null?{start:r+e,size:n}:e!==null&&t!==null?{start:r+e,size:i-e-t}:t!==null&&n!==null?{start:r+i-t-n,size:n}:null}function Ni(e,t){if(t.position!==`absolute`&&t.position!==`fixed`)return null;let n=Mi(wi(t.left),wi(t.right),wi(t.width),e.left,e.width),r=Mi(wi(t.top),wi(t.bottom),wi(t.height),e.top,e.height);return!n||!r||n.size<=0||r.size<=0?null:{left:n.start,top:r.start,width:n.size,height:r.size}}function Pi(e){if(e===`transparent`||e===``)return!0;let t=e.match(/\/?\s*([\d.]+)\s*\)$/);return!e.startsWith(`rgba`)&&!e.startsWith(`color`)?!1:t!==null&&Number.parseFloat(t[1])===0}var Fi={"":new WeakMap,before:new WeakMap,after:new WeakMap};function Ii(e,t=``){let n=Fi[t].get(e);return n||(n=getComputedStyle(e,t?`::${t}`:null),Fi[t].set(e,n)),n}function Li(e,t){return e.classList.contains(`crt-layer`)||t.display===`none`||t.visibility===`hidden`?!0:Number.parseFloat(t.opacity)===0}var Ri=e=>e.tagName===`VIDEO`;function zi(e){return e instanceof HTMLImageElement?{w:e.naturalWidth,h:e.naturalHeight,ready:e.complete&&e.naturalWidth>0}:Ri(e)?{w:e.videoWidth,h:e.videoHeight,ready:e.readyState>=2&&e.videoWidth>0}:{w:e.width,h:e.height,ready:e.width>0&&e.height>0}}function Bi(e,t){let n=Number.parseFloat(e);return Number.isFinite(n)?e.trim().endsWith(`%`)?n/100*t:n:0}function Vi(e){let[t,n=t,r=t,i=n]=e;return[t,n,r,i]}function Hi(e,t){let n=t.split(/\s+round\s+/)[0].trim().split(/\s+/).filter(Boolean);if(n.length===0)return null;let[r,i,a,o]=Vi(n),s=Bi(r,e.height),c=Bi(i,e.width),l=Bi(a,e.height),u=Bi(o,e.width),d=new Path2D;return d.rect(e.left+u,e.top+s,Math.max(0,e.width-u-c),Math.max(0,e.height-s-l)),d}function Ui(e,t){let n=t.split(`,`).map(e=>e.trim());if((n[0]===`nonzero`||n[0]===`evenodd`)&&n.shift(),n.length<3)return null;let r=new Path2D;for(let[t,i]of n.entries()){let[n,a]=i.split(/\s+/);if(!n||!a)return null;let o=e.left+Bi(n,e.width),s=e.top+Bi(a,e.height);t===0?r.moveTo(o,s):r.lineTo(o,s)}return r.closePath(),r}function Wi(e,t){let n=t.trim().match(/^(polygon|inset)\((.*)\)$/s);return n?n[1]===`polygon`?Ui(e,n[2]):Hi(e,n[2]):null}var Gi=.45;function Ki(e){return!qi(e)||!Pi(e.color)?null:Ci(e.backgroundImage)}function qi(e){return(e.backgroundClip||e.webkitBackgroundClip)===`text`}function Ji(){return new WeakMap}function Yi(e){let t=[],n=/\S+/g,r=n.exec(e);for(;r!==null;)t.push({text:r[0],start:r.index,end:r.index+r[0].length}),r=n.exec(e);return t}function Xi(e,t,n){let r=document.createRange(),i=[],a=NaN;for(let o of Yi(t)){r.setStart(e,o.start),r.setEnd(e,o.end);let t=r.getClientRects()[0]??r.getBoundingClientRect(),s=Math.round(t.top),c=i.at(-1);c&&s===a?c.text+=` ${o.text}`:(i.push({text:o.text,left:t.left-n.left,top:s-n.top,height:t.height}),a=s)}return i}function Zi(e,t,n){let r=document.createRange();r.selectNodeContents(e);let i=r.getClientRects(),a=i.length===1?[{text:t,left:i[0].left-n.left,top:i[0].top-n.top,height:i[0].height}]:Xi(e,t,n);return{content:t,width:Math.round(n.width),lines:a}}function Qi(e,t){e.font=`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`,`letterSpacing`in e&&(e.letterSpacing=t.letterSpacing===`normal`?`0px`:t.letterSpacing)}function $i(e,t,n,r){e.fillRect(n,r+2,e.measureText(t).width,1)}function ea(e,t,n){let r=e.measureText(t),i=r.fontBoundingBoxAscent,a=r.fontBoundingBoxDescent;return i>0?(n-(i+a))/2+i:(n+Number.parseFloat(e.font)*.72)/2}function ta(e,t,n){if(n<=0||e.measureText(t).width<=n)return t;let r=t.length;for(;r>0&&e.measureText(t.slice(0,r)+`…`).width>n;)--r;return t.slice(0,r)+`…`}function na(e,t,n,r,i){let a=t.textContent??``;if(a.trim()===``)return;let o=Math.round(n.width),s=i.get(t);s&&s.content===a&&s.width===o||(s=Zi(t,a,n),i.set(t,s)),Qi(e,r);let c=Ki(r);e.save(),c&&(e.globalAlpha*=Gi),e.fillStyle=c??r.color,ra(e,s.lines,n,r),e.restore()}function ra(e,t,n,r){let i=r.textTransform===`uppercase`,a=r.textDecorationLine.includes(`underline`),o=r.textOverflow===`ellipsis`,s=r.textShadow!==`none`;e.save(),s&&ia(e,r.textShadow);for(let r of t){let t=i?r.text.toUpperCase():r.text,s=n.left+r.left,c=o?ta(e,t,n.width-r.left):t,l=n.top+r.top+ea(e,c,r.height);e.fillText(c,s,l),a&&$i(e,c,s,l)}e.restore()}function ia(e,t){let n=t.match(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/)?.[0],r=[...t.matchAll(/-?[\d.]+px/g)].map(e=>Number.parseFloat(e[0]));!n||r.length<2||(e.shadowColor=n,e.shadowOffsetX=r[0],e.shadowOffsetY=r[1],e.shadowBlur=r[2]??0)}var aa=`rgb(239, 239, 239)`,oa=`rgb(118, 118, 118)`,sa=1.8,ca=8,la=.75,ua=e=>e.accentColor===`auto`?`rgb(0, 117, 252)`:e.accentColor,da=e=>{let t=e.backgroundColor;return!!t&&t!==`transparent`&&!t.startsWith(`rgba(0, 0, 0, 0`)};function fa(e){let t=Number.parseFloat(e.min||`0`),n=Number.parseFloat(e.max||`100`),r=Number.parseFloat(e.value||`0`);return!Number.isFinite(t)||!Number.isFinite(n)||n===t?0:Math.min(1,Math.max(0,(r-t)/(n-t)))}function pa(e,t,n,r,i){e.fillRect(t,n,r,i)}function ma(e,t,n,r){let i=ua(r),a=fa(t),o=e=>n.left+e/2+Math.max(0,n.width-e)*a;if(e.save(),e.fillStyle=i,da(r)){let t=Math.max(ca,n.height*la);pa(e,o(t)-t/2,n.top,t,n.height),e.restore();return}let s=Math.max(ca,n.height*sa),c=o(s);e.fillStyle=aa,pa(e,n.left,n.top,n.width,n.height),e.fillStyle=i,pa(e,n.left,n.top,Math.max(0,c-n.left),n.height),pa(e,c-s/2,n.top+n.height/2-s/2,s,s),e.restore()}function ha(e,t,n,r){e.save(),e.fillStyle=t.checked?ua(r):aa,e.fillRect(n.left,n.top,n.width,n.height),e.strokeStyle=oa,e.lineWidth=1,e.strokeRect(n.left+.5,n.top+.5,n.width-1,n.height-1),e.restore()}function ga(e){return`selectedOptions`in e?e.selectedOptions[0]?.text??``:e.type===`password`&&e.value!==``?_a.repeat(e.value.length):e.value||e.placeholder}var _a=`•`,va=e=>Number.parseFloat(e)||0;function ya(e,t,n){if(e===``||n(e)<=t)return[e];let r=[],i=``;for(let a of e)i!==``&&n(i+a)>t?(r.push(i),i=a):i+=a;return r.push(i),r}function ba(e,t,n){return e.split(`
`).flatMap(e=>xa(e,t,n))}function xa(e,t,n){let r=[],i=``;for(let a of e.split(` `).flatMap(e=>ya(e,t,n))){let e=i===``?a:`${i} ${a}`;i!==``&&n(e)>t?(r.push(i),i=a):i=e}return r.push(i),r}function Sa(e,t,n,r,i){let a=ga(t);if(a===``)return;let o=va(r.borderLeftWidth)+va(r.paddingLeft),s=va(r.borderTopWidth)+va(r.paddingTop),c=va(r.fontSize)||12,l=va(r.lineHeight)||c*1.2,u=n.width-o-va(r.borderRightWidth)-va(r.paddingRight);if(u<=0)return;e.save(),e.fillStyle=i??r.color;let d=ba(a,u,t=>e.measureText(t).width),f=n.top+s-t.scrollTop+(l+c*.72)/2;for(let[t,r]of d.entries())e.fillText(r,n.left+o,f+t*l);e.restore()}function Ca(e,t,n,r,i){if(t===``)return;let a=Number.parseFloat(r.paddingLeft)||0,o=Number.parseFloat(r.fontSize)||12,s=e.measureText(t).width,c=Math.max(0,n.width-a*2-s),l=r.textAlign===`center`?c/2:r.textAlign===`right`?c:0;e.save(),e.fillStyle=i??r.color,e.fillText(t,n.left+a+l,n.top+(n.height+o*.72)/2),e.restore()}function wa(e,t,n,r){if(t instanceof HTMLInputElement){if(t.type===`range`){ma(e,t,n,r);return}if(t.type===`checkbox`||t.type===`radio`){ha(e,t,n,r);return}}(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)&&Ta(e,t,n,r)}function Ta(e,t,n,r){Qi(e,r);let i=Ki(r);e.save(),e.beginPath(),e.rect(n.left,n.top,n.width,n.height),e.clip(),i&&(e.globalAlpha*=Gi),t instanceof HTMLTextAreaElement?Sa(e,t,n,r,i??void 0):Ca(e,ga(t),n,r,i??void 0),e.restore()}var Ea=.18;function Da(e,t,n){let r=n.listStyleType;if(r!==`disc`&&r!==`circle`&&r!==`square`)return;let i=Number.parseFloat(n.fontSize)||16,a=i*Ea,o=t.left-i*.55,s=t.top+i*.62;e.save(),e.fillStyle=n.color,e.strokeStyle=n.color,r===`square`?e.fillRect(o-a,s-a,a*2,a*2):(e.beginPath(),e.arc(o,s,a,0,Math.PI*2),r===`disc`?e.fill():(e.lineWidth=1,e.stroke())),e.restore()}var Oa=.33;function ka(e,t){let n=e.match(/-?[\d.]+/g);if(!n||n.length<3)return e;let r=n.slice(0,3).map(Number),i=Math.max(...r)/255;if(!(i>0))return t?`rgb(84, 84, 84)`:e;let a=(t?Math.min(1,i+Oa):Math.max(0,i-Oa))/i,[o,s,c]=r.map(e=>Math.round(e*a));return`rgba(${o}, ${s}, ${c}, ${n[3]===void 0?1:Number(n[3])})`}var Aa=new Set([`outset`,`ridge`]),ja=new Set([`inset`,`groove`]);function Ma(e,t,n){return Aa.has(t)?ka(e,n):ja.has(t)?ka(e,!n):e}function Na(e,t){let n=e.getTransform().a||1,r=e=>Math.round(e*n)/n,i=r(t.left),a=r(t.top);return{left:i,top:a,width:Math.max(r(t.left+t.width)-i,1/n),height:Math.max(r(t.top+t.height)-a,1/n)}}function Pa(e,t,n){if(n.outlineStyle===`none`||n.outlineStyle===`hidden`||Pi(n.outlineColor))return;let r=Number.parseFloat(n.outlineWidth);if(!(r>0))return;let i=(Number.parseFloat(n.outlineOffset)||0)+r/2;e.save(),e.strokeStyle=n.outlineColor,e.lineWidth=r,e.strokeRect(t.left-i,t.top-i,t.width+i*2,t.height+i*2),e.restore()}function Fa(e){return e===`none`||e===``?[]:Ia(e).map(La).filter(e=>e!==null)}function Ia(e){let t=[],n=0,r=0;for(let i=0;i<e.length;i+=1)e[i]===`(`?n+=1:e[i]===`)`?--n:e[i]===`,`&&n===0&&(t.push(e.slice(r,i)),r=i+1);return t.push(e.slice(r)),t.map(e=>e.trim()).filter(Boolean)}function La(e){let t=e.match(/rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-fA-F]{3,8}/)?.[0],n=t?e.replace(t,` `):e,r=[...n.matchAll(/-?[\d.]+px/g)].map(e=>Number.parseFloat(e[0]));if(r.length<2)return null;let[i,a,o=0,s=0]=r;return{x:i,y:a,blur:o,spread:s,color:t??`rgb(0, 0, 0)`,inset:/\binset\b/.test(n)}}function Ra(e,t,n){for(let r of Fa(n)){if(r.inset||Pi(r.color))continue;let n=r.spread+r.blur/2;e.save(),e.fillStyle=r.color,e.fillRect(t.left+r.x-n,t.top+r.y-n,t.width+n*2,t.height+n*2),e.restore()}}function za(e,t,n){let r=n.clipPath===`none`?null:Wi(t,n.clipPath);return r?(e.save(),e.clip(Ba(r,t,n)),!0):!1}function Ba(e,t,n){if(!n.transform||n.transform===`none`)return e;let[r=0,i=0]=n.transformOrigin.split(` `).map(Number.parseFloat),a=t.left+r,o=t.top+i,s=new DOMMatrix().translateSelf(a,o).multiplySelf(new DOMMatrix(n.transform)).translateSelf(-a,-o),c=new Path2D;return c.addPath(e,s),c}var Va={"to top":0,"to right":90,"to bottom":180,"to left":270};function Ha(e){let t=[],n=0,r=0;for(let i=0;i<e.length;i+=1)e[i]===`(`?n+=1:e[i]===`)`?--n:e[i]===`,`&&n===0&&(t.push(e.slice(r,i)),r=i+1);return t.push(e.slice(r)),t.map(e=>e.trim()).filter(Boolean)}var Ua=/^(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-fA-F]{3,8}|[a-z]+)/;function Wa(e){let t=e.match(Ua)?.[1];if(!t)return null;let n=e.slice(t.length).trim();if(n===``)return{color:t,at:null};let r=n.match(/^([\d.]+)%$/);return r?{color:t,at:Number(r[1])/100}:null}function Ga(e){let t=(Ha(e)[0]??``).match(/^linear-gradient\((.*)\)$/s)?.[1];if(!t)return null;let n=Ha(t);if(n.length<2)return null;let r=Ka(n[0]),i=qa(n.slice(+!!r.given));return i===null||i.length<2?null:{angle:r.angle,stops:i}}function Ka(e){let t=e.match(/^(-?[\d.]+)deg$/);if(t)return{angle:Number(t[1]),given:!0};let n=Va[e.toLowerCase()];return n===void 0?{angle:180,given:!1}:{angle:n,given:!0}}function qa(e){let t=[];for(let n of e){let e=Wa(n);if(!e)return null;t.push(e)}return t}function Ja(e,t){let n=t*Math.PI/180,r=Math.sin(n),i=-Math.cos(n),a=Math.abs(e.width*r)+Math.abs(e.height*i),o=e.left+e.width/2,s=e.top+e.height/2,c=a/2;return[o-r*c,s-i*c,o+r*c,s+i*c]}function Ya(e,t,n){let r=Ga(n);if(!r||t.width<=0||t.height<=0)return null;let i=e.createLinearGradient(...Ja(t,r.angle)),a=r.stops.length-1;return r.stops.forEach((e,t)=>{i.addColorStop(e.at??(a===0?0:t/a),e.color)}),i}var Xa={invert:e=>t=>t*(1-2*e)+e,contrast:e=>t=>(t-.5)*e+.5,brightness:e=>t=>t*e};function Za(e){let t=e.trim(),n=Number.parseFloat(t);return Number.isNaN(n)?1:t.endsWith(`%`)?n/100:n}function Qa(e){let t=[],n=/([a-z-]+)\(([^)]*)\)/g,r=n.exec(e);for(;r!==null;){let i=Xa[r[1]];i&&t.push(i(Za(r[2]))),r=n.exec(e)}return t}function $a(e){let t=Qa(e);if(t.length===0)return null;let n=new Uint8Array(256);for(let e=0;e<256;e++){let r=e/255;for(let e of t)r=e(r);n[e]=r<=0?0:r>=1?255:Math.round(r*255)}return n}var eo=new Map,to=null;function no(e,t){to??=new OffscreenCanvas(e,t).getContext(`2d`);let n=to.canvas;return n.width<e&&(n.width=e),n.height<t&&(n.height=t),to}function ro(e,t,n){let r=eo.get(n);if(r===void 0&&(r=$a(n),eo.set(n,r)),!r)return;let i=e.getTransform().a,a=Math.round(t.left*i),o=Math.round(t.top*i),s=Math.round(t.width*i),c=Math.round(t.height*i);if(s<=0||c<=0)return;let l=e.getImageData(a,o,s,c),u=l.data;for(let e=0;e<u.length;e+=4)u[e]=r[u[e]],u[e+1]=r[u[e+1]],u[e+2]=r[u[e+2]];let d=no(s,c);d.putImageData(l,0,0),e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(d.canvas,0,0,s,c,a,o,s,c),e.restore()}var G=(e,t)=>Number.parseFloat(e.getAttribute(t)??``)||0;function io(e,t){let n=(e.getAttribute(`points`)??``).split(/[\s,]+/).map(Number).filter(Number.isFinite);if(n.length<4)return null;let r=new Path2D;r.moveTo(n[0],n[1]);for(let e=2;e+1<n.length;e+=2)r.lineTo(n[e],n[e+1]);return t&&r.closePath(),r}function ao(e,t){if(t===`path`){let t=e.getAttribute(`d`);return t?new Path2D(t):null}let n=new Path2D;if(t===`rect`)n.rect(G(e,`x`),G(e,`y`),G(e,`width`),G(e,`height`));else if(t===`circle`)n.arc(G(e,`cx`),G(e,`cy`),G(e,`r`),0,Math.PI*2);else if(t===`ellipse`)n.ellipse(G(e,`cx`),G(e,`cy`),G(e,`rx`),G(e,`ry`),0,0,Math.PI*2);else if(t===`line`)n.moveTo(G(e,`x1`),G(e,`y1`)),n.lineTo(G(e,`x2`),G(e,`y2`));else if(t===`polyline`||t===`polygon`)return io(e,t===`polygon`);else return null;return n}var oo=e=>/^url\(["']?#(.+?)["']?\)$/.exec(e??``)?.[1]??null,so=new WeakMap,co=e=>{let t=e.getTransform();return Math.hypot(t.a,t.b)||1};function lo(e,t,n,r){let i=document.createElement(`canvas`);i.width=Math.max(1,Math.round(t*r)),i.height=Math.max(1,Math.round(n*r));let a=i.getContext(`2d`);if(!a)return i;a.setTransform(i.width/t,0,0,i.height/n,0,0);for(let t of e.children){let e=ao(t,t.tagName.toLowerCase());if(!e)continue;let n=getComputedStyle(t).fill;n&&n!==`none`&&(a.fillStyle=n,a.fill(e))}return i}function uo(e,t,n){let r=oo(n),i=r?t.ownerDocument.getElementById(r):null;if(i?.tagName.toLowerCase()!==`pattern`||i.getAttribute(`patternUnits`)!==`userSpaceOnUse`)return null;let[a,o]=[G(i,`width`),G(i,`height`)];if(a<=0||o<=0)return null;let s=co(e),c=so.get(i);c&&c.k===s||(c={k:s,canvas:lo(i,a,o,s)},so.set(i,c));let l=e.createPattern(c.canvas,`repeat`);return l?.setTransform(new DOMMatrix([a/c.canvas.width,0,0,o/c.canvas.height,0,0])),l}var fo=new Set([`defs`,`clippath`,`mask`,`pattern`,`marker`,`symbol`,`lineargradient`,`radialgradient`]);function po(e,t){return!e||e===`none`?null:e.startsWith(`url(`)?t:e}function mo(e,t,n,r){return n.startsWith(`url(`)&&uo(e,t,n)||po(n,r)}function ho(e,t,n){let r=t.getScreenCTM();return r?(e.setTransform(n*r.a,n*r.b,n*r.c,n*r.d,n*r.e,n*r.f),!0):!1}function go(e,t,n,r){let i=po(n.stroke,r);if(!i)return;let a=Number.parseFloat(n.strokeWidth)||1;a<=0||(e.strokeStyle=i,e.lineWidth=a,e.stroke(t))}function _o(e,t,n,r){let i=t.textContent??``;if(i.trim()===``)return;let a=po(n.fill,r);a&&(e.fillStyle=a,e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,e.textAlign=n.textAnchor===`middle`?`center`:n.textAnchor===`end`?`right`:`left`,e.fillText(i,G(t,`x`),G(t,`y`)),e.textAlign=`left`)}function vo(e,t,n){if(n===`svg`){let t=e.getBoundingClientRect(),n=new Path2D;return n.rect(t.left,t.top,t.width,t.height),n}let r=oo(t.clipPath),i=r?e.ownerDocument.getElementById(r):null;if(!i)return null;let a=new Path2D;for(let e of i.children){let t=ao(e,e.tagName.toLowerCase());t&&a.addPath(t)}return a}function yo(e,t,n,r,i){(r===`svg`||!(t instanceof SVGGraphicsElement)||ho(e,t,i))&&e.clip(n),e.setTransform(i,0,0,i,0,0)}function bo(e,t,n,r){let i=n.color;if(r===`text`){_o(e,t,n,i);return}let a=ao(t,r);if(!a)return;let o=mo(e,t,n.fill,i);o&&(e.fillStyle=o,e.fill(a,n.fillRule||`nonzero`)),go(e,a,n,i)}function xo(e,t,n,r,i){r!==`svg`&&r!==`g`&&t instanceof SVGGraphicsElement&&ho(e,t,i)&&(bo(e,t,n,r),e.setTransform(i,0,0,i,0,0));for(let n of t.children)n instanceof SVGElement&&So(e,n,i)}function So(e,t,n){let r=t.tagName.toLowerCase();if(fo.has(r))return;let i=getComputedStyle(t);if(Li(t,i))return;let a=Number.parseFloat(i.opacity),o=vo(t,i,r);a>=1&&!o?xo(e,t,i,r,n):(e.save(),a<1&&(e.globalAlpha*=a),o&&yo(e,t,o,r,n),xo(e,t,i,r,n),e.restore())}function Co(e){return{left:e.left,top:e.top,width:e.width,height:e.height}}function wo(e,t){return e.right<=0||e.bottom<=0||e.left>=t.w||e.top>=t.h}function To(e,t){return e.width<=0||e.height<=0?!1:!wo(e,t)}var Eo=new WeakSet;function Do(e,t){let n=e.parentElement;for(;n&&!t.has(n);)t.add(n),n=n.parentElement}function Oo(e){getComputedStyle(e).position===`fixed`&&Do(e,Eo);for(let t of e.querySelectorAll(`*`))getComputedStyle(t).position===`fixed`&&Do(t,Eo)}function ko(e){for(let t of e)for(let e of t.addedNodes)e instanceof HTMLElement&&Oo(e)}function Ao(){let e=null,t=null;return{track(n){n!==e&&(t?.disconnect(),Oo(n),t=new MutationObserver(ko),t.observe(n,{childList:!0,subtree:!0}),e=n)}}}var jo=[],Mo=new Set([`relative`,`absolute`,`fixed`,`sticky`]);function No(e){if(!Mo.has(e.position))return null;let t=Number.parseInt(e.zIndex,10);return Number.isNaN(t)?0:t<0?null:t}var Po=e=>Mo.has(e.position)&&e.zIndex!==`auto`;function Fo(e,t,n){qi(n)||(Pi(n.backgroundColor)||(e.fillStyle=n.backgroundColor,e.fillRect(t.left,t.top,t.width,t.height)),n.backgroundImage!==`none`&&Io(e,t,n))}function Io(e,t,n){let r=Ci(n.backgroundImage);if(!r)return;let i=ji(t,n.backgroundSize,n.backgroundPosition),a=n.backgroundRepeat.split(`,`)[0].trim()!==`no-repeat`,o=i.width<t.width||i.height<t.height,s=!a&&(i.width!==t.width||i.height!==t.height),c=a&&o,l=s?i:t;e.save(),c&&(e.globalAlpha*=.45),e.fillStyle=!c&&Ya(e,l,n.backgroundImage)||r,e.fillRect(l.left,l.top,l.width,l.height),e.restore()}var Lo=1,Ro=e=>{let t=e.ownerDocument?.documentElement;if(!t)return 1;let n=Number.parseFloat(getComputedStyle(t).getPropertyValue(`--dot`));return Number.isFinite(n)&&n>0?n:1},zo=e=>e*Math.min(1,Lo);function Bo(e,t){let n=Number.parseFloat(e[`border${t}Width`]);if(!(n>0))return 0;let r=e[`border${t}Style`];return r===`none`||r===`hidden`||Pi(e[`border${t}Color`])?0:zo(n)}function Vo(e,t,n){if(n.borderStyle===`none`)return;let r=Na(e,t),i=Bo(n,`Top`),a=Bo(n,`Right`),o=Bo(n,`Bottom`),s=Bo(n,`Left`);i>0&&(e.fillStyle=Ma(n.borderTopColor,n.borderTopStyle,!0),e.fillRect(r.left,r.top,r.width,i)),a>0&&(e.fillStyle=Ma(n.borderRightColor,n.borderRightStyle,!1),e.fillRect(r.left+r.width-a,r.top,a,r.height)),o>0&&(e.fillStyle=Ma(n.borderBottomColor,n.borderBottomStyle,!1),e.fillRect(r.left,r.top+r.height-o,r.width,o)),s>0&&(e.fillStyle=Ma(n.borderLeftColor,n.borderLeftStyle,!0),e.fillRect(r.left,r.top,s,r.height))}var Ho=new Set([`hidden`,`clip`,`auto`,`scroll`]);function Uo(e){return Ho.has(e.overflowX)||Ho.has(e.overflowY)||e.clipPath!==`none`}function Wo(e,t){if(t.clipPath!==`none`)return e;let n=Number.parseFloat(t.borderTopWidth)||0,r=Number.parseFloat(t.borderRightWidth)||0,i=Number.parseFloat(t.borderBottomWidth)||0,a=Number.parseFloat(t.borderLeftWidth)||0;return{left:e.left+a,top:e.top+n,width:e.width-a-r,height:e.height-n-i}}function Go(e,t,n){if(!Uo(n))return!1;let r=Wo(t,n);return e.save(),e.beginPath(),e.rect(r.left,r.top,r.width,r.height),e.clip(),!0}function Ko(e){return!Pi(e.backgroundColor)||e.backgroundImage!==`none`}function qo(e,t,n,r){let i=Ii(t,r);if(i.content===`none`||i.content===`normal`||!Ko(i))return;let a=Ni(n,i);if(!a)return;let o=za(e,a,i);Fo(e,a,i),o&&e.restore()}function Jo(e,t,n,r){let i=zi(t);if(i.ready)try{let a=Si(i,n,r);a?e.drawImage(t,a.sx,a.sy,a.sw,a.sh,...a.into):e.drawImage(t,n.left,n.top,n.width,n.height)}catch{}}var Yo=e=>e instanceof HTMLElement||e instanceof(e.ownerDocument?.defaultView?.HTMLElement??HTMLElement);function Xo(e,t,n,r,i,a){for(let o of t.childNodes)o.nodeType===Node.TEXT_NODE?n&&na(e,o,n,r,a):Yo(o)?ns(e,o,i,a):o instanceof SVGSVGElement&&So(e,o,e.getTransform().a)}function Zo(e,t,n,r,i){(Eo.has(t)||n.display===`contents`)&&Xo(e,t,null,n,r,i)}function Qo(e,t){let n=Number.parseFloat(t.opacity);return n<1&&(e.save(),e.globalAlpha*=n,!0)}function $o(e,t,n,r,i){r.boxShadow!==`none`&&Ra(e,n,r.boxShadow),r.backdropFilter!==`none`&&ro(e,n,r.backdropFilter),Fo(e,n,r),Vo(e,n,r),Pa(e,n,r),r.display.includes(`list-item`)&&Da(e,n,r),t instanceof HTMLCanvasElement||t instanceof HTMLImageElement||Ri(t)?Jo(e,t,n,r.objectFit):t instanceof HTMLIFrameElement?es(e,t,n,r,i):wa(e,t,n,r)}function es(e,t,n,r,i){let a=t.contentDocument?.documentElement;if(!a)return;let o=Wo(n,r),s={w:o.width,h:o.height};e.save(),e.beginPath(),e.rect(o.left,o.top,o.width,o.height),e.clip(),e.translate(o.left,o.top);let c=jo.length;ns(e,a,s,i,!1),ts(e,c,s,i),e.restore()}function ts(e,t,n,r){for(;jo.length>t;){let i=t;for(let e=t+1;e<jo.length;e++)jo[e].z<jo[i].z&&(i=e);let[a]=jo.splice(i,1);ns(e,a.el,n,r,!1)}}function ns(e,t,n,r,i=!0){let a=Ii(t);if(Li(t,a))return;a.position===`fixed`&&Do(t,Eo);let o=No(a);if(o!==null&&i){jo.push({el:t,z:o});return}let s=t.getBoundingClientRect();if(!To(s,n)){Zo(e,t,a,n,r);return}let c=Qo(e,a),l=Co(s),u=za(e,l,a);$o(e,t,l,a,r);let d=Go(e,l,a),f=Po(a)||d||c,p=f?jo.length:-1;qo(e,t,l,`before`),Xo(e,t,l,a,n,r),qo(e,t,l,`after`),f&&ts(e,p,n,r);for(let t=Number(d)+Number(u)+Number(c);t>0;t--)e.restore()}function rs(){let e=Ji(),t=Ao();return{paint(n,r,i,a,o){Lo=Ro(r),t.track(r),n.setTransform(o,0,0,o,0,0),n.textBaseline=`alphabetic`,n.globalAlpha=1,jo.length=0,ns(n,r,{w:i,h:a},e,!1),ts(n,0,{w:i,h:a},e)}}}function is(){let e=rs(),t=null,n=null,r=`#0f1012`,i=(e,r)=>typeof document>`u`?null:(t||=document.createElement(`canvas`),(t.width!==e||t.height!==r)&&(t.width=e,t.height=r),n??=t.getContext(`2d`,{alpha:!1}),n);return{paint:(n,a,o,s=1)=>{let c=i(Math.max(1,Math.round(a*s)),Math.max(1,Math.round(o*s)));return!c||!t?null:(r=getComputedStyle(document.body).backgroundColor||r,c.setTransform(1,0,0,1,0,0),c.globalAlpha=1,c.fillStyle=r,c.fillRect(0,0,t.width,t.height),e.paint(c,n,a,o,s),t)},getCanvas:()=>t}}var as=null,os=``,ss=(e,t,n)=>{as??=document.createElement(`canvas`);let r=as,i=`${e} ${t} ${n}`;if(os===i)return r;os=i,r.width=t,r.height=n;let a=r.getContext(`2d`);return a&&di(a,e,t,n),r},cs=(e,t,n,r,i=1)=>{if(!B.settings.enabled)return null;let a=B.settings.picture.pattern;return a===`off`?B.machineOn?e.paint(t,n,r,i):null:ss(a,n,r)},ls=()=>typeof document<`u`&&!document.fullscreenElement&&typeof document.documentElement.requestFullscreen==`function`,us=()=>`${window.innerWidth}x${window.innerHeight}`,ds=1500,fs=e=>new Promise(t=>{let n=performance.now()+ds,r=``,i=()=>{let a=us();a!==e&&a===r||performance.now()>n?t():(r=a,requestAnimationFrame(i))};requestAnimationFrame(i)}),ps=`/_app/immutable/assets/desk-hits.CrRzIU1z.m4a`,ms=[.0229,.2242,.4241,.6215,.8232,1.0243,1.2233,1.4231,1.6242,1.8245],hs=[2.0235,2.225,2.4249,2.6233],gs=.15,_s=-.35,vs=.35,ys=.22,bs=.08,xs=e=>1+(Math.random()*2-1)*e,Ss=new class{buf=null;asked=!1;key(){this.hit(ms,_s,`desk.key`)}click(){this.hit(hs,vs,`desk.click`)}ready(){if(this.asked)return;let e=ke.arm();e&&(this.asked=!0,fetch(ps).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>{this.buf=e}).catch(()=>{}))}hit(e,t,n){this.ready();let r=ke.resume(),i=re.out(n);if(!r||!i||!this.buf||!re.enabled(n))return;let a=e[Math.floor(Math.random()*e.length)],o=r.createBufferSource();o.buffer=this.buf,o.playbackRate.value=xs(bs);let s=r.createGain();s.gain.value=ys*xs(bs*2);let c=r.createStereoPanner();c.pan.value=t,o.connect(s).connect(c).connect(i),o.start(0,a,gs)}},Cs=()=>{let e=()=>{Et.mouse=performance.now()},t=e=>{Et.keyboard=performance.now(),e.repeat||Ss.key()};return window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`wheel`,e,{passive:!0}),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`wheel`,e),window.removeEventListener(`keydown`,t)}},ws=2600,Ts=(e,t)=>{if(!e)return[`gpu`,`fonts`];let n=[`gpu`,`fonts`,`frame`];return t&&n.push(`room`),n},Es=e=>[e.base,...e.parts.flatMap(e=>[...e.urls,e.blink??``])].filter(e=>e!==``&&!/\.(mp4|webm)(\?|$)/.test(e)),Ds=async e=>{let t=new Image;t.src=e,await t.decode().catch(()=>{})},Os=class{want=new Set([`gpu`]);got=new Set;#e=A(!1);get gaveUp(){return N(this.#e)}set gaveUp(e){D(this.#e,e,!0)}#t=A(0);get seen(){return N(this.#t)}set seen(e){D(this.#t,e,!0)}#n=A(0);get done(){return N(this.#n)}set done(e){D(this.#n,e,!0)}get lifted(){return this.gaveUp||this.done>=1}has(e){return this.seen,this.got.has(e)}get late(){return this.gaveUp&&this.done<1}wants(e){return this.seen,this.want.has(e)}expect(e){this.want=new Set(e),this.tally()}met(e){this.got.has(e)||(this.got.add(e),this.seen+=1,this.tally())}giveUp(){this.gaveUp=!0}tally(){let e=0;for(let t of this.want)this.got.has(t)&&(e+=1);this.done=e/this.want.size}},ks=l(`<button type="button" class="lead svelte-1ac9u1x"><span class="plug svelte-1ac9u1x" aria-hidden="true"></span> <span class="say">Monitor unplugged</span> <span class="how svelte-1ac9u1x">Hold <kbd class="svelte-1ac9u1x">C</kbd> to plug it back in</span></button>`);function As(e,n){var r=ks();c(`click`,r,function(...e){n.plugIn?.apply(this,e)}),t(e,r)}a([`click`]);var js=`"Web437 IBM VGA", monospace`,Ms=(e,t,n,r,i)=>{e.font=`${16*i}px ${js}`,e.textBaseline=`top`,e.fillText(t,Math.round(n),Math.round(r))},Ns=(e,t,n,r,i,a)=>{let o=n===null?t:[...t,n],s=ye(i,Math.max(46,L(o)),3,32),c=16*s,l=Math.max(1,Math.floor((a-64)/c)),u=o.slice(Math.max(0,o.length-l));e.fillStyle=z,e.fillRect(0,0,i,a),e.fillStyle=mt;for(let t=0;t<u.length;t++)Ms(e,u[t],32,32+t*c,s);if(n===null||!r)return;let d=32+(u.length-1)*c;e.fillRect(32+n.length*8*s,d,8*s,16*s)},Ps=`#ffff55`,Fs=`#00aa00`,Is=`EPA POLLUTION PREVENTER`,Ls=`........................................................##################...........................................................,..................................................##############################.....................................................,..............................................##########..................##########.................................................,...........................................#######..............................#######..............................................,........................................######......................................######...........................................,......................................#####............................................#####.........................................,...................................#####..................................................#####......................................,.................................#####......................................................#####....................................,...............................#####..........................................................#####..................................,..............................####..............................................................####.................................,............................####..................................................................####...............................,...........................###......................................................................###..............................,.........................####........................................................................####............................,........................###............................................................................###...........................,......................####..............................................................................####.........................,.....................###..................................................................................###........................,....................###....................................................................................###.......................,...................###......................................................................................###......................,..................###........................................................................................###.....................,.................###..........................................................................................###....................,................###............................................................................................###...................,...............###..............................................................................................###..................,..............###........................................................................................###.....###.................,.............###........................................................................................#####.....###................,............###.........................................................................................#####......###...............,............##..........................................................................................#####.......##...............,...........##...........................................................................................##.###.......##..............,..........###..........................................................................................##...##.......###.............,..........##..........................................................................................###...###.......##.............,.........##...........................................................................................##....###........##............,........###...........................................................................................##.....##........##............,........##...........................................................................................###.....###........##...........,.......##............................................................................................##......###.........##..........,.......##............................................................................................##.......##.........##..........,......##............................................................................................###.......###....................,......##............................................................................................##.........##....................,.....##............................................................................................###.........###...................,.....##..........................................................................#####################.........#####################.,....##..........................................................................#####################...........#####################,....##...........................................................................####################...........####################.,...###........................................................................................................................#####..,...##......................................................................................................###................####...,...##....................................................................................................####................####....,..##....................................................................#................##............####.................####.....,..##......................####........................................#####..............##.........####...................####......,..##....................###.###......................................##.####......#.....###.......###.....................####.......,..##...................##....##..........................#...##.....##..###.....###....###......###......................####........,.##...................##.....#...........................#..###....##...##....####.....###....###.......................####.........,.##..................##.....##...................##.....#######...##...##...######....###...###........................####..........,.##.................##......#..................#####....####..##..##..##...#######...####.####........................####...........,.##................##......##....##...........##..#....####....#############...##...########..###....................####............,.##...............##......##.....##..##......##..##...####......##########.....#...#######....###....................###.............,##...............##......##.....##..###......#..##...#####......##....####.....#..##..###.....##......................##.............,##...............#......##.....###.####.....##.##...##.##.......##...####......#####.###.....###......................###............,##..............##.....##.....####.#.##.....####...##..##........#######........#..####......###......................###............,##..............#....###.....######..##.....####..##...#...........#####..........##..#......###......................###............,##.............##...##......######...###.##########...##...........##.##.........##..##......##........................##............,##.............#..###......######....############.................#...#.........##...#......###..........####..........###...........,..............#####.......##..###.....####....#..................##..##........##...##......###........########........###...........,...#.......######........##...##.................................#...#.........#....##......###.......##########.......###...........,...############........###....##................................##..##........##....#......###......#####....#####......###..........,....#######...#.......##......#................................##...#........##....##......###.....####........####.....###..........,..............##....###........................................##..##........#.....#.......###...#####..........#####...###..........,...............######..........................................#...#........##....##.......###..####..............####..###..........,.................##...........................................##..##........#.....#........#########...............#########.........,..............................................................##.##........##....##.......#######....................#######.........,..............................................................####.........#.....#........######......................######.........,..............................................................###..........#....##.......#####..........................#####........,...........................................................................###.##........###..............................###........,............................................................................####.....................................................,.....................................................................................................................................,.....................................................................................................................................,...............................................................................................................................#.....`.split(`,`),Rs=`#e57732`,zs=`##......##....................................................................##............................................................................##...##,##......##...................................................................###...........................................................................###..###,##..##..##..................................................................##...............##.................##........................................##...##..,##..##...#..................................................................##...............##.................##........................................##...##..,##..##...#..................................................................##...............##.................##........................................##...##..,##.#####....####........##.###.....####...##...##...##.....####.....####...#####..####......#####...####.......#####.##...##.##.##.##.###..........####..##########,##.#####....######......#######...#####...##...##...##.....######..######..#####.######.....#####..#####.......#####.##...##.#####.#######........#####..##########,##..##.....##...##......###..##..##...##..##...##...##....##...##..#....#...##...##..###.....##...##...##.......##...##...##.####..###..##.......##...##..##...##..,##..##.....##...........##...##.###...###.##...##...##....##.......#....##..##..###...##.....##..###...###......##...##...##.###...##...##......###...###.##...##..,##..##.....##...........##...##.###...###.##...##...##....##............##..##..##....##.....##..###...###......##...##...##.###...##...##......###...###.##...##..,##..##.....###..........##...##.###...###.##...##...##....###...........##..##..##....##.....##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##......####........##...##.###...###.##...##...##.....####.....######..##..########.....##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##.......####.......##...##.###...###.##...##...##......####...#######..##..########.....##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##........####......##...##.###...###.##...##...##.......####.###...##..##..##...........##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##..........##......##...##.###...###.##...##...##.........##.##....##..##..##...........##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##..........##......##...##.###...###.##...##...##.........##.##....##..##..##...........##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##.....##...##......##...##.###...###.##...##...##....##...##.##...###..##..###...##.....##..###...###......##...##...##.##....##...##......###...###.##...##..,##..##.....##...##......##...##..##...##...##.####.##.....##...##.##...###..##..###...##.....##...##...##.......##...##..###.##....##...##.......##...##..##...##..,##..####....#####.......##...##...#####....####..####......#####...#######..##...######......####..#####........####.#######.##....##...##........#####...##...##..,##...###.....####.......##...##....####.....###..###........####....###..#..##....####........###...####.........###..###.##.##....##...##.........####...##...##..,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,...................................................................................................................................................................,................................................................................................................##.................................................,................................................................................................................##.................................................,................................................................................................................##.................................................,..........................###...###..####...##...##..##.##........####....####...##.##..###...#..###...##...##.#####...####...##.##................................,..........................###...###.#####...##...##..#####.......#####...#####...#####..####..#######..##...##.#####..######..#####................................,..........................###...#####...##..##...##..####.......##...##.##...##..###.####.##..###..##..##...##..##....##..###.####.................................,...........................##...#####...###.##...##..###........##...#####...###.###..##...##.##....#..##...##..##...###...##.###..................................,...........................##...#####...###.##...##..###........##.....###...###.##...##...##.##....##.##...##..##...##....##.###..................................,...........................###.##.###...###.##...##..##........###.....###...###.##...##...##.##....##.##...##..##...##....##.##...................................,............................##.##.###...###.##...##..##........###.....###...###.##...##...##.##....##.##...##..##...########.##...................................,............................##.##.###...###.##...##..##........###.....###...###.##...##...##.##....##.##...##..##...########.##...................................,............................#####.###...###.##...##..##........###.....###...###.##...##...##.##....##.##...##..##...##.......##...................................,.............................###..###...###.##...##..##........###.....###...###.##...##...##.##....##.##...##..##...##.......##...................................,.............................###..###...###.##...##..##.........##.....###...###.##...##...##.##....##.##...##..##...##.......##...................................,.............................###..###...###.##...##..##.........##.....###...###.##...##...##.##....#..##...##..##...###...##.##...................................,.............................###...##...##..##..###..##.........##...##.##...##..##...##...##.###..##..##..###..##...###...##.##....##.............................,.............................###....#####...#######..##..........#####...#####...##...##...##.#######..#######..####..######..##....##.............................,.............................###.....####....###.##..##...........####....####...##...##...##.##.###....###.##...###...####...##....##.............................,.............................##...............................................................##...................................................................,.............................##...............................................................##...................................................................,............................###...............................................................##...................................................................,...........................####...............................................................##...................................................................,...........................###................................................................##...................................................................`.split(`,`),Bs=null,Vs=()=>{let e=document.createElement(`canvas`);e.width=320,e.height=400;let t=e.getContext(`2d`);if(!t)return e;t.fillStyle=z,t.fillRect(0,0,320,400),t.fillStyle=Rs;for(let e=0;e<zs.length;e++){let n=zs[e];for(let r=0;r<n.length;r++)n[r]===`#`&&t.fillRect(77+r,144+e,1,1)}return e},Hs=.75,Us=77+zs[0].length/2,Ws=144+zs.length/2,Gs=(e,t,n)=>{Bs??=Vs();let r=t*Hs,i=n*Hs;e.fillStyle=z,e.fillRect(0,0,t,n),e.imageSmoothingEnabled=!1,e.drawImage(Bs,t/2-Us/320*r,n/2-Ws/400*i,r,i),e.imageSmoothingEnabled=!0},Ks=`"Web437 IBM VGA", monospace`,qs=(e,t)=>e.length*8*t,Js=(e,t,n,r,i)=>{e.font=`${16*i}px ${Ks}`,e.textBaseline=`top`,e.fillText(t,Math.round(n),Math.round(r))},Ys=(e,t,n,r,i)=>{for(let a=0;a<t.length;a++)for(let o=0;o<t[a].length;o++)t[a][o]===`#`&&e.fillRect(n+o*i,r+a*i,i,i)},Xs=e=>{let t=Ls[0].length,n=Math.max(1,Math.min(3,Math.floor(e*.34/t))),r=e<640?0:Math.max(t,Zr(Is))*n;return{d:n,width:r,left:Math.round(e-32-r)}},Zs=(e,t,n)=>{let{d:r,width:i,left:a}=Xs(t);if(i===0)return;e.fillStyle=Ps;let o=a+(i-Ls[0].length*r)/2;Ys(e,Ls,Math.round(o),32,r);let s=32+(Ls.length+2)*r;e.fillStyle=Fs,e.fillRect(a,s,i,r),ei(e,Is,a,s+4*r,r,n)},Qs=(e,t,n,r,i,a,o=!0)=>{e.fillStyle=z,e.fillRect(0,0,r,i),Zs(e,r,a),e.fillStyle=mt;let s=ye(r-Xs(r).width,L(t),3,32),c=16*s,l=Math.floor((i-64)/c)-(n===null?0:2),u=t.slice(-Math.max(1,l));for(let t=0;t<u.length;t++)Js(e,u[t],32,32+t*c,s);if(n===null)return;let d=32+(u.length+1)*c,f=pt+n;Js(e,f,32,d,s),o&&e.fillRect(32+qs(f,s),d,8*s,16*s)},$s=null,ec=null,tc=!1,nc=e=>{$s=e},rc=()=>{tc||$s||(tc=!0,vt(ac.art).then(e=>{ec=e}),bt(yt).then(e=>{tc=!1,e&&nc(e)}))},ic=(e,t,n,r)=>{let i=Math.round(Math.min(t*.3,260)),a=Math.max(2,Math.round(n*.004)),o=Math.round((t-i)/2),s=Math.round((n-a)/2);e.fillStyle=ze,e.fillRect(o,s,i,a),e.fillStyle=mt,e.fillRect(o,s,Math.round(i*Math.min(1,Math.max(0,r))),a)},ac=yt.plate,oc=!1,sc=(e,t,n,r,i)=>{if(e.fillStyle=z,e.fillRect(0,0,t,n),!$s)return rc(),ic(e,t,n,r);oc||(oc=!0,Vt());let a=Math.max(16,Math.round(t*Ut.splashWidth));e.save(),e.translate(Math.round((t-a)/2),0);let o=ht(e,$s,ec,{...yt,plate:ac},a,n,i);e.translate(o.x,o.y),Ht(e,o.w,o.h,i/1e3),e.restore()},cc=(e,t,n,r)=>{let i=L(t),a=ye(n,i,2,32),o=16*a,s=Math.round((n-i*8*a)/2),c=Math.round((r-t.length*o)/2);e.fillStyle=z,e.fillRect(0,0,n,r),e.fillStyle=mt;for(let n=0;n<t.length;n++)Js(e,t[n],s,c+n*o,a)},lc=(e,t,n,r,i)=>{let a=ye(r,L(t),2,32),o=16*a,s=Math.round((r-L(t)*8*a)/2),c=Math.round((i-t.length*o)/2);e.fillStyle=z,e.fillRect(0,0,r,i);for(let r=0;r<t.length;r++){let i=c+r*o;r===n?(e.fillStyle=mt,e.fillRect(s,i,qs(t[r],a),o),e.fillStyle=z):e.fillStyle=mt,Js(e,t[r],s,i,a)}},uc=(e,t,n,r,i,a)=>{let o=t.title??``,s=qs(o,a)+8*a*2,c=Math.round(n+(i-s)/2);e.fillRect(c,r,s,16*a),e.fillStyle=t.paper,Js(e,o,c+8*a,r,a),e.fillStyle=t.ink},dc=e=>e.face?5:e.title?3:0,fc=(e,t,n,r)=>{let i=L(t.body),a=ye(n,i,2,32),o=16*a,s=i*8*a,c=Math.round((n-s)/2),l=Math.round((r-(dc(t)+t.body.length)*o)/2);e.fillStyle=t.paper,e.fillRect(0,0,n,r),e.fillStyle=t.ink,t.title?(uc(e,t,c,l,s,a),l+=o*3):t.face&&(Js(e,t.face,c,l,a*3),l+=o*5);for(let n of t.body)Js(e,n,c,l,a),l+=o};function pc(e,t,n,r,i,a=performance.now()){t.kind===`agent`?Ns(e,t.lines,t.prompt,t.caret,n,r):t.kind===`panel`?cc(e,t.lines,n,r):t.kind===`post`?Qs(e,t.lines,t.typed,n,r,i,t.caret):t.kind===`scan`||t.kind===`dead`?Qs(e,t.lines,null,n,r,i):t.kind===`helper`?lc(e,t.lines,t.pick,n,r):t.kind===`splash`?sc(e,n,r,t.progress,a):t.kind===`safe`?Gs(e,n,r):t.kind===`crash`?fc(e,t.screen,n,r):(e.fillStyle=z,e.fillRect(0,0,n,r))}var mc=Object.keys(gt),hc=(e,t,n)=>{let r=e.indexOf(t);return e[(((r<0?0:r)+n)%e.length+e.length)%e.length]},gc=`#2fbf5c`,_c=`#000`,vc=[[.6,.68],[.74,.86],[.89,.995]],yc=e=>vc.some(([t,n])=>e>=t&&e<n),bc=class{selected=0;page=`root`;canvas=null;quick=0;held=null;current(){return _i[this.page]??_i.root}getCanvas(){return!this.canvas&&typeof document<`u`&&(this.canvas=document.createElement(`canvas`)),this.canvas??{}}move(e){let t=this.current().items.length;this.selected=(this.selected+e+t)%t,this.page===`quick`&&(this.quick=this.selected)}openQuick(e){this.page=`quick`;let t=_i.quick.items.findIndex(t=>t.id===e);this.selected=t<0?this.quick:t}leave(){if(this.page===`root`)return!1;let e=this.page!==`quick`;return this.page=`root`,this.selected=0,e}render(e,t,n,r,i,a){let o=this.getCanvas();if(!o.getContext)return o;let s=Math.max(1,Math.round(e*n)),c=Math.max(1,Math.round(t*n));(o.width!==s||o.height!==c)&&(o.width=s,o.height=c);let l=o.getContext(`2d`);return l&&(l.setTransform(n,0,0,n,0,0),l.clearRect(0,0,e,t),a?.kind===`rfp`?Pt(l,a,e,t):a&&pc(l,a,e,t,n,this.splashClock(a)),i&&this.drawMenu(l,e,t,n,r)),o}splashClock(e){let t=performance.now();return this.held=e.kind===`splash`&&yc(e.progress)?this.held??t:null,this.held??t}drawMenu(e,t,n,r,i){let a=this.current(),o=xi(t,n,a.items.length),{x:s,y:c,dot:l,pad:u}=o;e.fillStyle=gc,ei(e,a.title,s+u,c+u,l,r);for(let t=0;t<a.items.length;t++)this.drawRow(e,a.items[t],t,o,r,i);e.fillStyle=gc,ei(e,vi,s+u,c+o.h-u-7*l,l,r)}drawRow(e,t,n,r,i,a){let o=n===this.selected,s=r.x+r.pad,c=r.y+r.pad+(n+2)*r.row,l=s+r.valueCol*r.cell;o&&(e.fillStyle=gc,e.fillRect(s-r.dot,c-r.dot,24*r.cell+r.dot*2,r.row)),e.fillStyle=o?_c:gc,ei(e,t.label,s,c,r.dot,i),t.type===`slider`&&t.pct?this.drawBar(e,t,l,c,r,i,a,o):t.type===`submenu`?ei(e,`>`,l,c,r.dot,i):t.display&&ei(e,t.display(a),l,c,r.dot,i)}drawBar(e,t,n,r,i,a,o,s){let c=Math.round(Math.max(0,Math.min(1,t.pct?t.pct(o):0))*8);for(let t=0;t<8;t++)t<c!==s&&(e.fillStyle=s?_c:gc,e.fillRect(n+t*i.cell,r,i.cell-i.dot,7*i.dot));e.fillStyle=s?_c:gc,ei(e,t.display?t.display(o):``,n+9*i.cell,r,i.dot,a)}adjustPic(e,t,n){if(e===`pattern`)n.picture.pattern=hc(si,n.picture.pattern,t);else if(e===`brightness`)n.picture.brightness=K(n.picture.brightness+t*.05,.5,1.8);else if(e===`contrast`)n.picture.contrast=K(n.picture.contrast+t*.05,.5,2);else return!1;return!0}adjustGeo(e,t,n){if(e===`tube`)n.geometry.tube=n.geometry.tube===`fill`?`4:3`:`fill`;else if(e===`hSize`)n.geometry.hSize=K(n.geometry.hSize+t*.02,.7,1.3);else if(e===`vSize`)n.geometry.vSize=K(n.geometry.vSize+t*.02,.7,1.3);else if(e===`hPos`)n.geometry.hPos=K(n.geometry.hPos+t*.02,-.3,.3);else if(e===`vPos`)n.geometry.vPos=K(n.geometry.vPos+t*.02,-.3,.3);else if(e===`pincushion`)n.geometry.pincushion=K(n.geometry.pincushion+t*.01,-.2,.3);else if(e===`keystone`)n.geometry.keystone=K(n.geometry.keystone+t*.02,-.3,.3);else return!1;return!0}adjustGlass(e,t,n){return e===`dust`&&(n.geometry.dust=K(n.geometry.dust+t*.05,0,1),!0)}adjustSound(e,t,n){if(e!==`volume`)return!1;let r=n.sound.muted?0:n.sound.volume;return n.sound.volume=K(r+t*.1,0,1),n.sound.muted=n.sound.volume===0,!0}adjustSig(e,t,n,r){if(e===`resolution`)r.mode(hc(mc,n.signal.resolution,t));else if(e===`drift`)n.signal.drift=K(n.signal.drift+t*.05,0,1);else if(e===`scanlines`)n.signal.scanlines=K(n.signal.scanlines+t*.05,0,1);else if(e===`dither`)n.signal.dither=K(n.signal.dither+t*.05,0,1);else if(e===`bits`)n.signal.bits=hc(ii,Math.round(n.signal.bits),t);else return!1;return!0}adjust(e,t,n){let r=this.current().items[this.selected];r&&(r.type===`submenu`&&r.to?(this.page=r.to,this.selected=0):this.turn(r.id,e,t,n))}turn(e,t,n,r){this.adjustPic(e,t,n)||this.adjustGeo(e,t,n)||this.adjustGlass(e,t,n)||this.adjustSound(e,t,n)||this.adjustSig(e,t,n,r)||{degauss:r.degauss,power:r.power,reset:r.reset,back:()=>this.leave(),close:r.exit}[e]?.()}},K=(e,t,n)=>Math.round(Math.min(n,Math.max(t,e))*100)/100,xc=(e,t,n)=>{let r=null,i=()=>{r&&clearTimeout(r),r=null};return{down(){r??=setTimeout(()=>{r=null,n()},e)},up(){r&&(i(),t())},stop:i}},Sc={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`less`,ArrowRight:`more`,Enter:`more`,Backspace:`back`,Escape:`escape`,m:`closeMenu`,o:`closeMenu`},Cc={Escape:`openMenu`,d:`degauss`,m:`openMenu`,o:`openMenu`,s:`mute`},wc=e=>e.toLowerCase(),Tc=(e,t)=>e[t]??e[wc(t)]??`none`,Ec=e=>e.typing||e.ctrl||e.meta||e.alt,Dc=e=>e.ctrl&&!e.meta&&!e.alt&&wc(e.key)===`c`,Oc=(e,t)=>e===`agent`&&Dc(t)?`break`:Ec(t)?`none`:e===`agent`||e===`gate`?e:wc(t.key)===`c`?`power`:e===`menu`?Tc(Sc,t.key):e===`dark`?wc(t.key)===`s`?`mute`:`none`:Tc(Cc,t.key),kc=`input:not([data-case]), textarea, [data-typing]`,Ac=e=>({key:e.key,ctrl:e.ctrlKey,meta:e.metaKey,alt:e.altKey,typing:e.target instanceof Element&&e.target.closest(kc)!==null}),jc=(e,t,n)=>e[0]!==t[0]||!n&&e[1]!==t[1],Mc=e=>{let t=window.frameElement?parent:window,n=[t.innerWidth,t.innerHeight],r,i=()=>{let r=[t.innerWidth,t.innerHeight];jc(n,r,matchMedia(`(pointer: coarse)`).matches)&&e(),n=r},a=()=>{clearTimeout(r),r=setTimeout(i,250)};return t.addEventListener(`resize`,a),()=>{clearTimeout(r),t.removeEventListener(`resize`,a)}},Nc=`/_app/immutable/assets/arms.DOI8CJDu.webp`,Pc=`/_app/immutable/assets/bed.BQVh0WSy.webp`,Fc=`/_app/immutable/assets/body.BsEFRZSl.webp`,Ic=`/_app/immutable/assets/desk.CiUP_n7O.webp`,Lc=`data:image/webp;base64,UklGRsAJAABXRUJQVlA4WAoAAAAQAAAAvwAAvwAAQUxQSDAJAAABGYVt2zaQ7aT7/4v7Q0T/A0NyDZL0P/Go+5hZa2lsQdu2NnOTZYYyMzMzMzMz94yZmZmZe8TMzMzMtMzMdGAv/X5fn3Xm+VZdj/9Ebz91nfFUX1+3Tt0oX6MZd7WREu+4q0RMwAQcFX9mcgwAO9RxMs5kENlsK91O67Kxpprt/C5oGifLLbbGCgustI1qnTVW+u9Legfs4s392L5YtX4S37iMS3kZ7OYN/NAqRhWA1kGTXNRVvAr24GN8ze/s38IqAK13prmB98MevqfvW6ibo1IrZLz2mUxhN1hjtfW20npCTuceXgx7/i6+ZgGjAETGmmCWy/oI7PR2vmuevF5w7Wv4AOzdk+ZKiqC8gJOfA7t7X7/yE6tpHTDOhcRPhb19ayuNns+LYc/Gn9XlTlzjm1Db5zIHazLdxVzTUWr+Ac5I+JKZLu8FQOAbXIxja6LXAZGHJ+MpPQPQ+Txn4/iR0asDqRfWEGZkmhcBsRfgeHEzgN6VNmFEJjkrUBwGbOygW4HmVULlQawD1b+X8xBFoHsODlRLEJ5twEC2Dkj/h6FOppkNtF9HizgtTgPE/yt2QtpKFuRfQgDKixbof79zEqHLrgMOf2kKkJ3MAR4vwpP1C2Dy22YTojKweWmOprXuh49Pa5CknwVGDwpF8zwQJ0ccQXkIVmOC5gOvt+foOZqZVzg7arb4PnB7c54W/YknYuevZ0bLZu8Efm9pDFLmuSmGXs0QIskRcDzfGISsc0ks4VzowKEuT7c1FhUiP/VIPL3ImVAB/wVg+oLIKLpc2boPHSJkgntj6zKI2GEAtr9OaMBsfCGgQU6LMUOCFAcZuyQSMHghxk4WEjwYfyZPgQScoU8BOqzNRIE7C9b6FEQXw1pEgEx2RqxNRwAaz8bagIITUOf7y+JNCXAlb0LAdpvwtgYFS/F2KgG6Dm/7CEDI21YULMHak2xDgO5jbZ8SgFVYO1UoWC/kbCGlwDQ5W44E+zOczQcK9RcYe4iEBHjGvmgHGpLH4+u3iNBv4KsHIudg66FsvfcHoHKTI1ydSgaO5eo4OuzpMbUaHVjmnlh6KkMIPoMljEHJvnvgqAtKzYdxdEgpQT9n6INAa4ehTyJmA4Y+hhb9PYY+hRb8nZ+LA7FDft6DGuXn0+q9B0G9H5Cjt8JNTA5+h5sPo6fFzSfQsx4ztwZ6N2DmJII2uR9WHkcIsjErjweK52PlOJK2OoaRGwLNP8LIOxE1ByMNohI+rgtE6yWw8WpU4Y+4uAqQvRkXr0WXYeIU0G0fiIcGYTvsY+EIKD/EwcExSDuWgfFAe/OyqHuApwDx0ifu5kC27HSaMyDu+Sia6MzOaKZZjhx5t88YZ7rhDGdz/AvQdjtCiUx2wiknbjSbeS4AOJcD+r8ruoy//fP4E0D7H3lVKmSKG7umwwf6kR9LRAS7LpRdyQoLrWVpkElO78IO//dAe6pONMF44zgnkF0AhK5XuY6zeohf+s9Sm1BQ9E88eD56WqP96VqDSToBBCKAVIOQBezwZsefw0t8y0+ssU2twXVmOr0zyNqj7dHR0X63ZVUhcCKQCghVCgHwLNdwcdey1CQHw3Sz5jLzLdW0tQEfTNaYotHq9oft0fZonFijUOe8G4MyFVRV3MRfNumtspr6dDiReYtfWKdtagDOeR8EUTqYZroZhmtskIVxYtUHgRe6VABAVa15umWSJInDOElyPeYsjK5ittMRB4iIc74IokkGq/X7w2EWGj9Z2nFCVlVr8zxPwiSM4yS36gofRZ2o4UR05FWKiHhX9NrD4XDYDF1jpkHhAAhFKgBsHm6UlWESm1yl8FHQiaKo8KhtEUniOMva7Vhao9N1nBBVafOw2W/GuRFXBFHUCTpF4URQ+9bmJk/i3DVGh52CKBVAbbjGSsPQ+iCIOlEQFE4EZKq1ViWdadgIaFIBYJNsjWEoQdCJgsA7AbkqUXe0ETgAQk6lmrLdzn3UibwT0CzFNKOtjhOCVAC1cdaOi8HAC4gWiBuMzpB6iio1CZuZDFoedAtc2p+pETgAQosKoCZp9kzUioQ0ibqjjYggAWDzXi90jYYD5SK+1e9GXogRAFBTtjM7aBVCGuAGw+GgoKZSbZy1k6CROtCuLur3G5EDIHRIlSRslmi0PGgXSNAdtiInpFSqSdptE7UiIQ5AMRh2O4UAECqkwua9duwaDQfyVTrd/qBwlFSqCds9TVuFkKdA0eh2IycAhAYBIDbpteOilTrQr1aCbn9QEFLVhO0Mg4YHB2p9Y9iKnFAhAAR52UuKQSQciLWI+v2BFwBCBTTplegMPDhUNda3+o3IUQFAoGGZuEFHWICqlbTfT70AkNqTKrYsbSf1YFKN9a1uq3B0AKaMXSd1XECNpP1u6gWA1BwAEU1KUwwCYQMKFwReSJAKF6Vp4ASMqooPvKsg0RXpIC1EeYEPAi8CQGpLAEhF5MCsShEUvqLGq/goHQROeFEVHxROBIDUFABxRTroeHCrCh94h1qTKsFgEHlhKfAiqH3xUZoWAuFFVdUVgXcVUjsCQKRIB5EX8Kvii8JX1Li4oJMGAn5VVYrAi9SaiPNB4ZiCLwpfS1IFAqiCZYUrCidSOztVk+fG8mThnAiqSo2IwOZhGBtVnqyxVrVKDUoFVPMyKxOjYNnmcRknRmukupo468VGwVSSrbFas8y1ZkRgk6xXJhZMqyn7K+wfhkZrQCqgmpdZFltly8btlZbZ34wNZMRVVxNnvTi3YFtN3Nyftpqx0VoQgU2yXplYcG7K4XJpq5dYGVlSAdW8zLLYKmtqyuEgbbWTEVZdTZz14tyCd5tk/TRt9USqyYgRgU2yXplYcG/zbJVB2i+cSMUIVs3LLIutsgdNeq00DbwbcSbOenFuUQfYpNdKo8K7kaFVBLBJ1isTi3pQTdxuBUHhRUbCTtUkZS+LrdYFUBs3iyAonBPZS1pNrcnDspfFuUWdqCb0RRAEXlBd91R1NUnW7PebWWJRPxpxRRAUTqoBqrpbWk1tXnaXWGiRdBgarSMUbpzxgsA7QKtU6q6jupq4mc73B783V9pOFHXlGOKDoHBQq6rV9qTaPOsu8ie/9Wv/X6gfmjoD4sYZrxATl2GcW6t7RvOwmR76ncO/cfQi3dIoSAVWUDggagAAANAKAJ0BKsAAwAA+PR6ORaIhoRAkACADxLS3cLtYjaAJ7Xoq4QZBDVUmu20XCDIIaqk122i4QZBDVUmu20XCDIIaqk122i4QZBDVUmu20XCDIIaqk122i4QZBDVUmugAAP7/7DIAAAAAAAA=`,Rc=`/_app/immutable/assets/houses.DUG3P57J.webp`,zc=`/_app/immutable/assets/shelf.5qMjYek8.webp`,Bc=`/_app/immutable/assets/shell.w3H_tKnj.webp`,Vc=`/_app/immutable/assets/sky.1OiNCgd0.webp`,Hc=`/_app/immutable/assets/tree.Bbuy_diM.webp`,Uc=`/_app/immutable/assets/window.9Q7UVEVw.webp`,Wc=`
/* Where on the faceplate a screen uv lands, in tube units: the short side runs
   -1..1 and the tube is fitted inside the window. Shared by the glass and the
   mirror, which have to agree on it to the pixel. */
fn faceScale() -> vec2f {
  let screenAspect = u.viewportSize.x / max(1.0, u.viewportSize.y);
  return 2.0 * vec2f(screenAspect, 1.0) / min(screenAspect / u.tubeAspect, 1.0);
}

fn glassPos(uv: vec2f) -> vec2f {
  return (uv - 0.5) * faceScale();
}

/* The glass is a rounded rectangle. Signed distance in tube units, negative
   inside, zero on the boundary - a plain max(|x|,|y|) put a square corner
   where a tube has its widest radius. */
fn glass(p: vec2f, a: f32) -> f32 {
  let r = clamp(u.corner, 0.0, 0.95) * min(a, 1.0);
  let q = abs(p) - vec2f(a, 1.0) + vec2f(r);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

const REST_EYE = vec3f(0.0, 0.0, ${fe.toFixed(5)});
const GLASS_THICK = ${pe.thick};
const GLASS_INDEX = ${pe.index};
const GLASS_RADIUS = ${pe.radius};

fn viewerEye() -> vec3f {
  return vec3f(u.eye, u.eyeZ);
}

/* How far sideways a look has gone by the time it is through the glass. The
   mouse takes the same way in: behind() in depth/viewer.ts. */
fn through(p: vec2f, eye: vec3f) -> vec2f {
  let bent = normalize(vec3f(p, 0.0) - eye).xy / GLASS_INDEX;
  return bent * GLASS_THICK / sqrt(1.0 - dot(bent, bent));
}

/* The phosphor is on the far side of the faceplate, so from beside the set the
   picture lies deeper than the dirt on the front. From square on, where the
   picture was drawn for, it lies where it was drawn. */
fn behind(p: vec2f) -> vec2f {
  return p + through(p, viewerEye()) - through(p, REST_EYE);
}

/* The way out into the room of a look that bounces off here: sideways per unit out. */
fn bounce(p: vec2f, eye: vec3f) -> vec2f {
  let out = reflect(normalize(vec3f(p, 0.0) - eye), normalize(vec3f(p / GLASS_RADIUS, 1.0)));
  return out.xy / max(out.z, 0.12);
}

/* What a clean faceplate sends back of a look this slanted. */
fn slant(p: vec2f, eye: vec3f) -> f32 {
  let facing = dot(normalize(eye - vec3f(p, 0.0)), normalize(vec3f(p / GLASS_RADIUS, 1.0)));
  return pow(1.0 - clamp(facing, 0.0, 1.0), 5.0);
}
`,Gc=`
/* Only what is far brighter than the wall it is set in, and how far past it.
   A window is a hole with the sky behind it; everything else in a room is a
   surface reflecting a lamp, and orders of magnitude dimmer. Keeping the
   colour and scaling by the overshoot is what makes the frame stay faintly
   readable inside the wash instead of clipping to a white blob. */
const GLARE_TAPS = 16;
const STREAK_TAPS = 10;

/* Warm at the near end of a streak and cold at the far end. Thick glass is
   dispersive, so the light that travels furthest sideways arrives most split -
   which is why a low sun on a windscreen ends in colour and not in white. */
const DISPERSE_NEAR = vec3f(1.0, 0.86, 0.62);
const DISPERSE_FAR = vec3f(0.62, 0.82, 1.0);

fn glareOf(c: vec3f) -> vec3f {
  let knee = clamp(u.glareKnee, 0.0, 0.99);
  let lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  return c * max(lum - knee, 0.0) * (1.0 / max(1.0 - knee, 0.001));
}

/* Every read here goes through the chain at the level its own spacing asks
   for - see tapLod in tube/room.ts. At level 0 a wash of a dozen taps is a
   dozen points and reads as a grid, which is what this term had been doing. */
fn glareAt(raw: vec2f, lod: f32) -> vec3f {
  return glareOf(textureSampleLevel(roomTex, samp, foldUv(raw), lod).rgb);
}

/* The cross through a bright source, and it is not decoration - it is what the
   glass is doing. A faceplate carries the wipe marks of every sleeve that has
   crossed it, and behind it a shadow mask is a grille of slots. Both are
   gratings, and a grating spreads a point of light into a line at right angles
   to itself: the sleeve gives the vertical, the slots give the horizontal. A
   sun without them reads as a bright patch; a sun with them reads as a sun. */
fn glareCross(raw: vec2f, shape: vec2f, len: f32, texels: f32) -> vec3f {
  if (u.glareStreak <= 0.0) {
    return vec3f(0.0);
  }
  /* A wing is a line, not a row of blobs, and the stepping was the taps: an
     arm sampled at a handful of points on an unfiltered picture is a handful
     of points however you weight them. Each tap now reads the patch it steps
     over, so consecutive taps overlap and the arm closes up. */
  let lod = max(0.0, log2(max(1.0, len * texels / f32(STREAK_TAPS))));
  var sum = vec3f(0.0);
  for (var i = 1; i <= STREAK_TAPS; i++) {
    let t = f32(i) / f32(STREAK_TAPS);
    /* Falls off as the square, the way a diffraction wing does, so the streak
       has a hot root and a long thin tail rather than a flat bar. */
    let w = (1.0 - t) * (1.0 - t);
    let tint = mix(vec3f(1.0), mix(DISPERSE_NEAR, DISPERSE_FAR, t), u.glareChroma);
    let dx = vec2f(len * t * shape.x, 0.0);
    let dy = vec2f(0.0, len * t);
    sum += (glareAt(raw + dx, lod) + glareAt(raw - dx, lod)) * w * tint;
    sum += (glareAt(raw + dy, lod) + glareAt(raw - dy, lod)) * w * tint * 0.7;
  }
  return sum * (u.glareStreak / f32(STREAK_TAPS));
}

/* Sunlight off glass is never still. The pane it comes through is not flat,
   the air between is moving, and neither the head nor the set is bolted down -
   so the highlight breathes rather than sitting there like a painted blob.
 *
 * Three slow sines that do not share a period, so it never repeats visibly,
 * and a spatial term so the whole faceplate does not pulse as one lamp. It is
 * deliberately a shimmer and not a strobe: the depth is bounded and the rates
 * are fractions of a hertz, well under the band that makes flashing light a
 * health question rather than a lighting one. */
fn glareWobble(p: vec2f) -> f32 {
  if (u.glareFlicker <= 0.0) {
    return 1.0;
  }
  let t = u.time * u.glareSpeed;
  let a = sin(t * 1.7 + p.x * 3.1);
  let b = sin(t * 2.3 - p.y * 2.7 + 1.3);
  let c = sin(t * 0.7 + (p.x + p.y) * 1.9);
  return 1.0 + clamp(u.glareFlicker, 0.0, 0.6) * (a * 0.5 + b * 0.3 + c * 0.2);
}

/* The same spiral as the room, thrown far wider and fed only the bright
   part. Wide, because this is not the window - it is the window
   scattered through a centimetre of glass, a bonded safety panel and an
   aluminised backing, which is a lobe several times the size of the thing
   that made it. A uniform branch, so with the glare turned off it costs one
   compare and no fetches. */
/* Where the sun is now: computed in tube/sun.ts and handed in, not worked out
   here. A shader cannot be tested and cannot be read back, and this value sat
   at a constant for an hour today behind a stray return with every gate in the
   repo green. In TypeScript it has a test on it and the pane can watch it. */
fn sunSurge() -> f32 {
  return clamp(u.sunNow, 0.0, 1.0);
}

/* How hard the window is coming back, right now.
 *
 * The sun ADDS to the window rather than multiplying it, and that is the whole
 * behaviour. Multiplied, a base of zero stays zero however high the sun gets:
 * the slider was a master switch, so the only way to see a flare was to leave
 * a permanent wash sitting on the glass, and the flare then read as that wash
 * getting brighter rather than as something arriving. Added, the resting state
 * can be a window that gives nothing and the sun is the entire event.
 *
 * Deliberately not clamped at 1. A window with the sun square in it is not a
 * brighter version of a window with the sky in it, it is a different order of
 * thing, and every term downstream - the wash, the streak, the veil - is happy
 * to go past one. What stops the picture washing out completely is sunStop(),
 * which closes down everything else while this opens. */
fn glareLevel() -> f32 {
  return max(0.0, u.glare) + sunSurge() * max(0.0, u.glareSurge);
}

/* What the sun does to everything that is not the sun.
 *
 * An eye stops down and so does a camera, and the page that was perfectly
 * readable a second ago is a grey rectangle behind a white sheet. Without this
 * the flare would only ever add light and the tube would come out brighter
 * overall during it - which is the one thing that never happens when the sun
 * catches a screen. What the reflection carries is left alone: the same sun is
 * lighting the room that the glass is showing back. */
fn sunStop(surge: f32) -> f32 {
  return 1.0 - surge * clamp(u.glareStop, 0.0, 1.0);
}

/* The window on the other side of the street, which is where all of this is
   actually coming from.
 *
 * Everything above reads the photograph, and what the photograph gives back is
 * a wash. A wash says the room is bright; it never says the brightness is
 * arriving from over there. What sells a low sun is one hard point in the
 * distance - small enough to be a single pane of glass a street away, bright
 * enough that every streak on the faceplate is pointing back at it.
 *
 * It rides the sun and nothing else, so at rest there is no glint at all. A
 * pane of glass a street away throws the sun back at one angle and at no
 * other: off that angle it is not a dimmer glint, it is a dark pane, the same
 * as the fifty either side of it that are also not lit. Hanging it off the
 * window's resting glare instead left a permanent star sitting on the glass,
 * which reads as a dead pixel or a sticker - a thing on the screen rather than
 * a thing out there. And because the veil it is folded into is itself scaled
 * by the sun, the glint comes up as the square of an arc the wash comes up
 * linearly on: it is late, it is narrow, and by the time it is there the wash
 * around it has already lifted. Which is what a specular lobe is.
 *
 * Written out rather than sampled, and that is not a shortcut. A point source
 * is the one thing the tap-and-average machinery above is worst at: sixteen
 * taps scattered over a disc either land on a glint a few texels wide or miss
 * it, so a spark fed through glareAt comes back as grain that crawls, and a
 * spark fed through glareCross comes back as a dashed line. In closed form it
 * is a core, a skirt and two wings, all of them smooth at any distance, and it
 * costs no fetches at all. */
const SPARK_TINT = vec3f(1.0, 0.93, 0.78);

/* One arm of the cross. Narrow across, and falling off along, which is what a
   grating does to a point: a hot root and a long thin tail. The same shape the
   sampled streak is weighted with, for the same reason - it is the same sleeve
   on the same glass and the same shadow mask behind it. */
fn sparkWing(along: f32, across: f32, len: f32) -> f32 {
  let t = along / len;
  return exp(-across * across * 4.0) / (1.0 + t * t * 6.0);
}

/* Warm at the root and cold at the tip, the same dispersion the sampled
   streak carries, on the same knob. */
fn sparkTint(t: f32) -> vec3f {
  return mix(vec3f(1.0), mix(DISPERSE_NEAR, DISPERSE_FAR, t), u.glareChroma);
}

/* Why a distant light twinkles and a near one does not.
 *
 * A source with any width to it averages its own scintillation away - which is
 * the whole difference between a star and a planet, and between the window in
 * this room and a window a street off. So this is not the faceplate's own
 * breathing next door: that one is spatial, because the glass is not flat and
 * the head is not bolted down, and this one has no spatial term at all. There
 * is one glint and the whole of it moves at once.
 *
 * Three rates that share no period, so it never repeats visibly, and bounded
 * on purpose: at the pane's highest shimmer rate the quickest term is still
 * under four hertz, on a point a few pixels across, at a depth that never
 * reaches zero. A shimmer, not a strobe. */
fn sparkle() -> f32 {
  let t = u.time * u.glareSpeed * 2.0;
  let a = sin(t * 1.3) * 0.5 + sin(t * 2.1 + 1.1) * 0.3 + sin(t * 3.1 + 2.7) * 0.2;
  return max(0.0, 1.0 + clamp(u.sparkTwinkle, 0.0, 1.0) * a);
}

/* A star of n lines through the point, and 2n points on it because a line has
   two ends. One wing read at n angles, which is all a star ever is. */
fn sparkArms(d: vec2f, r: f32, len: f32, n: i32, turn: f32) -> vec3f {
  var sum = vec3f(0.0);
  for (var i = 0; i < n; i++) {
    let a = turn + f32(i) * 3.14159265 / f32(n);
    let c = cos(a);
    let s = sin(a);
    let q = vec2f(d.x * c + d.y * s, d.y * c - d.x * s);
    let along = abs(q.x);
    sum += sparkTint(clamp(along / len, 0.0, 1.0)) * sparkWing(along, abs(q.y) / r, len);
  }
  return sum;
}

/* Why the distant star turns while the one on the glass does not.
 *
 * The cross the faceplate draws is fixed: a sleeve wipes a screen in the one
 * direction everybody wipes a screen, and a shadow mask is a grille bolted
 * behind it. Neither of those can rotate, and the arms they give this point -
 * the short fixed pair below - do not.
 *
 * The long pair is not on the glass at all. It is the shape of the glint
 * itself, a street off. A pane in a frame is never flat: it bows a little
 * under its own weight and whatever the putty did to it, so it is a very weak
 * cylinder, and a cylinder does not return the sun as a point. It returns it
 * as a line, drawn out along whichever way the bow runs as seen from here. The
 * sun moves; the angle it strikes that pane at sweeps; the line sweeps with
 * it. Slowly - a quarter of a degree of sky a minute is what is actually
 * driving this, and the pane multiplies it rather than inventing it.
 *
 * That the two crosses sit at a changing angle to each other is most of what
 * says one of them is out there and one of them is on the glass in front of
 * your face. A rotating star on its own reads as a sprite being spun. */
fn sparkRoll() -> f32 {
  return u.time * u.sparkSpin * 0.0174532925;
}

/* Where the rest of the points come from, which is not the glass and not the
   pane: it is the eye looking at them.
 *
 * The crystalline lens is not one piece. It is grown in segments that meet
 * along three seams - the suture lines, a Y at the front and an upside-down Y
 * at the back - and each seam is a step in refractive index, which is to say a
 * grating. Three of them, sixty degrees apart, so a point of light picks up
 * three lines and six points. This is not an effect: it is why a streetlight
 * across a car park has spikes on it when you look at it and none at all when
 * you photograph it, and everyone has seen it without being told what it was.
 *
 * Which settles the question the cross could not. A four-pointed glint is what
 * a screen does to a light; a six-pointed one is what a person does, and the
 * scene here has a person in it - he is sitting in the reflection. So the star
 * is stacked rather than chosen: one line off the bowed pane a street away,
 * turning with the sun; three off the eye, fixed, because an eye does not roll
 * however long you look; two off the faceplate's sleeve marks and its shadow
 * mask, fixed to the glass and shortest of the three because a wipe smears a
 * point far less than a metre of window bows it.
 *
 * What is deliberately not here is a chain of ghosts marching to the opposite
 * corner. Those are internal reflections between the elements of a camera
 * lens, and there is no camera in this room. Drawn in, the whole page stops
 * being something seen and becomes footage of something seen. */
const EYE_ARMS = 3;
/* Off the glass's own axes, so the two stars read as two stars. */
const EYE_TURN = 0.38;

fn sparkFlare(raw: vec2f) -> vec3f {
  /* Both branches uniform, so with the glint off or the sun down this whole
     term is one compare. */
  let sun = sunSurge();
  if (u.spark <= 0.0 || sun <= 0.0) {
    return vec3f(0.0);
  }
  /* Round in the photograph's own pixels, so a wide picture does not give an
     oval glint - the same correction every offset up there is shaped by. */
  let dim = vec2f(textureDimensions(roomTex));
  let d = (raw - vec2f(u.sparkX, u.sparkY)) * vec2f(dim.x / dim.y, 1.0);
  let r = max(0.0005, u.sparkSize);
  let q = dot(d, d) / (r * r);
  /* A core and a skirt under it. The core is the pane; the skirt is that pane
     scattered through a centimetre of faceplate, which is what the glass does
     to anything bright and the reason a window never lands as a window. */
  var col = SPARK_TINT * (exp(-q) + 0.4 * exp(-q * 0.02));
  let len = max(0.001, u.sparkStreak);
  /* Three gratings between the sun and the retina, in the order they are met:
     the pane a street away, the faceplate a foot away, the lens in the eye
     itself. Each gets its own line or lines, its own length and its own angle,
     and only the first of them turns. */
  let arms =
    sparkArms(d, r, len, 1, sparkRoll()) +
    sparkArms(d, r, len * 0.72, EYE_ARMS, EYE_TURN) * 0.34 +
    sparkArms(d, r, len * 0.45, 2, 0.0) * 0.3;
  col += arms * max(0.0, u.glareStreak);
  return col * u.spark * sun * sparkle();
}

/* What the sun does to whatever is stuck to the front of the glass.
 *
 * The one thing everybody has seen and nobody photographs: a screen that was
 * perfectly clean a moment ago is suddenly filthy, because the sun came round.
 * Nothing landed on it. What changed is that a speck of dust is a diffuse
 * scatterer standing on what is otherwise a four per cent mirror, and a smear
 * of skin oil is a film on the same mirror - both of them are lit by whatever
 * light is on the glass, and until the sun arrived the only light on the glass
 * was a lamp behind you. Give them a window with the sun in it and they return
 * a great deal more than the faceplate does, which is the inversion: the dirt
 * outshines the picture, and the picture is behind it.
 *
 * Warm, because it is sunlight through a window and not the room's own lamp,
 * and on the surge rather than on the sun's height so it comes and goes with
 * the gaps rather than sitting there all afternoon.
 *
 * Handed to both kinds of dirt from here because it is one fact about the
 * glass rather than two about what is on it - and because this is the file
 * that already knows where the sun is. */
const DIRT_SUN = vec3f(1.0, 0.95, 0.86);

fn sunOnDirt() -> vec3f {
  return DIRT_SUN * (sunSurge() * max(0.0, u.sunDirt));
}

fn roomGlare(raw: vec2f, seed: vec2f) -> vec3f {
  /* Read off the level and not off u.glare: with the base at rest zero, the
     old test switched the whole term off and took every surge with it. */
  if (glareLevel() <= 0.0) {
    return vec3f(0.0);
  }
  let dim = vec2f(textureDimensions(roomTex));
  let shape = vec2f(dim.y / dim.x, 1.0);
  let spread = max(0.0, u.glareSpread);
  let lod = tapLod(spread, f32(GLARE_TAPS), dim.y);
  let twist = fract(sin(dot(seed, vec2f(12.9898, 78.233))) * 43758.5453) * 6.2831853;
  var sum = glareAt(raw, lod);
  for (var i = 0; i < GLARE_TAPS; i++) {
    let t = (f32(i) + 0.5) / f32(GLARE_TAPS);
    let ang = f32(i) * GOLDEN_ANGLE * 2.0 + twist;
    let off = vec2f(cos(ang), sin(ang)) * spread * sqrt(t) * shape;
    sum += glareAt(raw + off, lod);
  }
  let wash = sum / f32(GLARE_TAPS + 1);
  return (wash + sparkFlare(raw) + glareCross(raw, shape, spread * 3.4, dim.y)) * glareWobble(seed);
}
`,Kc=`
/* The two pitches, both measured and both converted the same way: the tube is
   two units tall and a 17-inch 4:3 faceplate is about 244 mm tall, so one tube
   unit is 122 mm.
 *
 * Friction ridges run 0.4 to 0.5 mm apart on an adult, which is 0.0037 of a
 * unit. The rake a dragged hand leaves is coarser than its own ridges - the
 * film piles into bands a millimetre or two apart rather than one per ridge -
 * so that is 0.012, about 1.5 mm.
 *
 * A size-one stroke is 41 mm long and 18 mm across, and the sites run from 0.6
 * of that for a finger put down and not moved, up to 1.7 for a forearm. */
const RIDGE_PITCH = 0.0037;
const RAKE_PITCH = 0.012;
const SMEAR_HALF = vec2f(0.17, 0.075);
const TAU = 6.2831853;

fn greaseHash(n: f32) -> vec4f {
  var p = fract(vec4f(n, n + 0.61, n + 1.37, n + 2.11) * vec4f(0.1031, 0.1030, 0.0973, 0.1099));
  p += dot(p, p.wzxy + 33.33);
  return fract((p.xxyz + p.yzzw) * p.zywx);
}

/* Noise, because a sum of sinusoids is not randomness and no amount of it ever
   becomes randomness.
 *
 * This is worth stating plainly, because the trap is so inviting: a sine with
 * another sine added inside it is a wobblier sine. It is still periodic, its
 * bands are still evenly spaced on average, and on a screen that reads as a
 * spirograph - which is exactly what the first version of this layer looked
 * like. Irregular spacing, irregular widths, and breaks where a fibre lifted
 * are what a smear is made of, and only noise has them.
 *
 * Value noise on the standard two-in-one-out hash, smoothstep-interpolated,
 * three octaves. Cheap enough to afford inside a stroke because every caller
 * rejects on a plain distance first: the hashes are only paid for by the small
 * part of the glass that has grease on it. */
fn greaseHash2(q: vec2f) -> f32 {
  var p = fract(q * vec2f(443.8975, 397.2973));
  p += dot(p, p.yx + 19.19);
  return fract(p.x + p.y);
}

fn greaseNoise(q: vec2f) -> f32 {
  let i = floor(q);
  let f = fract(q);
  let w = f * f * (3.0 - 2.0 * f);
  let a = greaseHash2(i);
  let b = greaseHash2(i + vec2f(1.0, 0.0));
  let c = greaseHash2(i + vec2f(0.0, 1.0));
  let d = greaseHash2(i + vec2f(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

fn greaseFbm(q: vec2f) -> f32 {
  var v = 0.0;
  var amp = 0.57;
  var at = q;
  for (var i = 0; i < 3; i++) {
    v += amp * greaseNoise(at);
    at = at * 2.03 + vec2f(17.3, 9.1);
    amp *= 0.5;
  }
  return v;
}

/* One deposit, returning how thick it is here, 0..1.
 *
 * Local coordinates are turned so z.x runs along the drag and z.y across it,
 * because every texture in a smear is oriented to the direction the hand went
 * and none of it to the screen.
 *
 * Two patterns, blended by how far the hand travelled. A finger put down and
 * not moved leaves its ridges, and those are the level sets of |z| + z.x about
 * the core - the family of parabolas sharing a focus there, which is the shape
 * a loop actually makes: ridges arriving from one side, turning round the core
 * and leaving the way they came. Concentric rings are the giveaway of a drawn
 * fingerprint, and rings are what every naive radial field gives. Anything
 * that travelled leaves rake instead: parallel bands running the way it went,
 * which is the texture that sells a smear and the one thing every stroke in
 * the reference has.
 *
 * px is how much of a tube unit one screen pixel covers. A ridge is 0.0037 of
 * a unit, under two pixels on an ordinary panel, so there is no pattern left
 * to draw there - only interference with the pixel grid. Rather than let that
 * alias it fades into the flat film it sits in, which is also what a print
 * looks like from any distance at all. The rake is three times coarser and
 * survives everywhere. */
fn greaseDrag(v: vec2f, ang: f32, size: f32, seed: f32, px: f32) -> f32 {
  let c = cos(ang);
  let s = sin(ang);
  let z = vec2f(v.x * c + v.y * s, v.y * c - v.x * s);
  let half = SMEAR_HALF * size;
  let d = length(z / half);
  /* A plain distance reject before any noise is touched. The ragged edge below
     can push the boundary out by about half a radius, so this is generous;
     what it buys is that the glass with no grease on it pays for no hashes. */
  if (d > 1.6) {
    return 0.0;
  }
  let off = vec2f(seed * 13.7, seed * 7.3);
  /* Noise eaten into the distance before the smoothstep, not a clean ellipse.
     A stroke ends where the skin lifted, and nothing on a real screen has a
     smooth boundary - a tidy edge is the giveaway after evenly ruled fibres. */
  let ragged = d + (greaseFbm(z * 9.0 + off) - 0.5) * 0.85;
  let body = 1.0 - smoothstep(0.5, 1.0, ragged);
  if (body <= 0.0) {
    return 0.0;
  }
  /* The rake: noise read in a frame compressed along the drag and stretched
     hard across it, so it comes out as streaks that run the way the hand went
     with irregular spacing, irregular widths and breaks in them. That is the
     texture that sells a smear, and it is the one thing every stroke in the
     reference photographs has. */
  let rake = greaseFbm(vec2f(z.x * 2.5, z.y / RAKE_PITCH) + off);
  /* A finger put down and not moved leaves its ridges instead: the level sets
     of |z| + z.x about the core, the family of parabolas sharing a focus
     there, which is the shape a loop actually makes - ridges arriving from one
     side, turning round the core and leaving the way they came. Rings are the
     giveaway of a drawn fingerprint, and rings are what every naive radial
     field gives. A ridge is 0.0037 of a unit, under two pixels on an ordinary
     panel, so where there is no pattern left to resolve it fades into the flat
     film it sits in rather than aliasing against the pixel grid. */
  let phase = 0.5 * (length(z) + z.x) * (TAU / RIDGE_PITCH);
  let crisp = 1.0 - smoothstep(1.2, 2.6, px * (TAU / RIDGE_PITCH) * 0.7);
  let ridge = smoothstep(0.18, 0.62, 0.5 + 0.5 * cos(phase));
  let grain = mix(mix(0.5, ridge, crisp), rake, smoothstep(0.75, 1.15, size));
  /* Blotchy rather than evenly filled, and thinning along its own length: a
     drag is heavy where it started and runs out of oil as it goes. */
  let blotch = clamp(0.2 + 1.3 * greaseFbm(z * 5.5 - off), 0.0, 1.0);
  let run = 1.0 - 0.5 * smoothstep(-0.3, 1.0, z.x / half.x);
  return body * run * blotch * (0.35 + 0.65 * grain);
}

/* Where hands land on a monitor, which is not anywhere.
 *
 * The two bottom corners and the bottom edge are where a set gets taken hold
 * of and shoved square with the desk, and they collect most of it. There was
 * one in the picture, a finger put on something to say look at this, and it
 * read as a drawn fingerprint glinting over the room rather than as grease, so
 * it went. One high on the right is the hand steadying the case while the other reaches round the back for a cable,
 * and one across the upper left is a forearm gone over the glass. Scattering
 * marks evenly over the faceplate is the single thing that would give this
 * away.
 *
 * Pulled in off the very rim, which is where a hand really lands but is also
 * past where the tube's coating stops: out there the glass gives nothing back
 * of the room, so a mark placed there has no light to answer to and cannot be
 * seen however greasy it is.
 *
 * xy is the spot in tube units - y positive is down the tube - z the direction
 * the hand went, w how far it travelled as a multiple of a size-one stroke. */
const MARK_SITES = 5;
const MARK_CHANCE = 0.72;

fn markSite(i: i32) -> vec4f {
  var sites = array<vec4f, MARK_SITES>(
    vec4f(-0.92, 0.66, 0.42, 1.5),
    vec4f(0.90, 0.68, -0.55, 1.4),
    vec4f(-0.10, 0.80, 0.10, 1.1),
    vec4f(0.85, -0.58, 1.20, 1.0),
    vec4f(-0.55, -0.30, 2.30, 1.7),
  );
  return sites[i];
}

fn greaseMarks(p: vec2f, px: f32) -> f32 {
  var sum = 0.0;
  for (var i = 0; i < MARK_SITES; i++) {
    let site = markSite(i);
    /* The seed is a different hand on a different day: which spots were
       touched at all, where in each of them, at what angle and how far. The
       slot skips 3, the fingerprint that was taken out, so every hand pattern
       keeps the marks it had. */
    let slot = f32(select(i, i + 1, i >= 3));
    let h = greaseHash(slot * 3.0 + u.greaseSeed * 13.0);
    let at = site.xy + (h.xy - 0.5) * 0.26;
    let ang = site.z + (h.z - 0.5) * 0.8;
    let seed = slot * 3.0 + u.greaseSeed * 13.0;
    sum += step(h.w, MARK_CHANCE) * greaseDrag(p - at, ang, site.w * (0.75 + 0.5 * h.z), seed, px);
  }
  return min(sum, 1.0);
}

/* The arc left by whoever last went at the whole thing with a sleeve, which is
   a different gesture from a hand landing on it: one long sweep rather than a
   deposit. An arm pivots at the elbow, so it is an arc about a point below the
   desk rather than a straight band, and the cloth came down somewhere and
   lifted somewhere - which is why the far edge of a wipe is a hard line and
   the near one is not. */
fn greaseWipe(p: vec2f) -> f32 {
  let h = greaseHash(u.greaseSeed * 7.0 + 3.0);
  let pivot = vec2f(mix(-1.6, 1.6, h.x), 2.3 + h.y * 0.8);
  let v = p - pivot;
  let r = length(v);
  let t = atan2(v.x, -v.y);
  let far = mix(2.2, 3.0, h.z);
  /* Hard where the cloth left the glass, soft where it came down. */
  let band = smoothstep(far, far - 0.05, r) * smoothstep(far - 1.6, far - 0.8, r);
  /* Where the cloth actually bore down. A sleeve does not touch evenly along
     its sweep, it catches in patches, and a wipe that is one unbroken set of
     arcs reads as a spirograph rather than as a sleeve. */
  let patchy = max(0.15 + 0.85 * sin(t * 5.3 + h.x * 6.0) * sin(r * 3.9 - h.y * 4.0), 0.0);
  /* Fibres at the same rake pitch a hand leaves, because it is the same thing
     happening: a textured surface dragged through a film. The spacing has to
     wander hard across the sweep, or the arcs come out evenly ruled, which no
     cloth is. */
  let wander = sin(r * 27.0 + h.x * 9.0) * 3.4 + sin(t * 19.0 + h.y * 5.0) * 1.8;
  let fibre = 0.5 + 0.5 * sin(r * (TAU / RAKE_PITCH) * 0.35 + wander);
  return band * patchy * fibre;
}

/* How thick the grease is on this fragment, 0..1, and nothing about how
   visible it is - that depends on the light and is the next function's
   argument. In tube units, so it is anchored to the faceplate: the device
   ratio can double and every mark stays exactly where it was. */
fn greaseAlpha(p: vec2f, a: f32) -> f32 {
  if (u.grease <= 0.0) {
    return 0.0;
  }
  let screenAspect = u.viewportSize.x / max(1.0, u.viewportSize.y);
  let px = 2.0 / max(1.0, u.viewportSize.y * min(screenAspect / a, 1.0));
  let wipe = greaseWipe(p) * max(0.0, u.greaseSmear);
  return clamp((greaseMarks(p, px) + wipe) * u.grease, 0.0, 1.0);
}

/* What a greasy mark looks like: mostly borrowed light, and one term that is
 * not.
 *
 * Borrowed, in three parts. What the picture sends through it, scattered - so
 * the blurred copy and not the sharp one, which is why a smudge reads as out
 * of focus rather than as dirty. A little of the room, because no film on a
 * monitor is clean oil and there is a day's dust in it. And the sheen: a rough
 * film takes the specular the clean glass would have sent somewhere else and
 * scatters it back at you, tilted further toward the rim on top of the Fresnel
 * already inside the light it is handed - which is the difference between a
 * film and a particle. A grain of dust looks the same from anywhere; a film
 * hardly exists until you are looking across it.
 *
 * Not borrowed: the bulk term. Past a certain thickness a deposit stops being
 * a film and becomes a scatterer in its own right, and in the reference the
 * heavy strokes read pale grey-white against a near-black screen from square
 * on, hiding what is under them. Fresnel will never do that. Quadratic in
 * thickness, so the loaded middle of a stroke goes opaque while its thin tail
 * stays a film, and still scaled by the light on the glass rather than by a
 * constant, so the same stroke glows under the window and disappears over the
 * dark half of the room.
 *
 * The caller mixes toward this rather than adding it, because a mark replaces
 * what is behind it with what it sends on. Over a dark screen with the window
 * shut there is nothing here and the mark is invisible. Put the window's glare
 * on it and it is the only thing on the screen. */
const GREASE_HAZE = 1.6;
/* Sebum is not clean oil - there are skin cells and the day's dust in it - so
   a film does scatter a little of the room diffusely, and a mark on a dead
   black screen in a dim room is faintly there rather than absent. Well under
   the dust's 5.5 all the same: a grain standing proud of the glass scatters
   far more of the room than a film lying flat on it. A thick deposit is closer
   to a grain than to a film, which is what the second number is. */
const GREASE_AMBIENT = 4.0;
const GREASE_BULK_ROOM = 7.0;

fn greaseLight(behind: vec3f, lit: vec3f, p: vec2f, a: f32, thick: f32) -> vec3f {
  let r2 = clamp(dot(p, p) / (a * a + 1.0), 0.0, 1.0);
  /* The sun counts as light on the glass here exactly as it does on the dust,
     and a film answers to it harder than a particle does: a speck scatters
     what it catches away in every direction, a film reflects it. */
  let sun = sunOnDirt();
  let sheen = (lit + sun) * (max(0.0, u.greaseSheen) * (0.3 + 0.7 * r2));
  let load = lit + sun + roomLight() * GREASE_BULK_ROOM;
  let bulk = load * (max(0.0, u.greaseBulk) * thick * thick);
  return shoulder(behind) * GREASE_HAZE + roomLight() * GREASE_AMBIENT + sheen + bulk;
}
`,qc=`
/* How much of the photograph is left this far in from its own border. Both
   ends of the fade are given rather than one: the outer end is how far in the
   room has gone entirely, which brings the edge of the picture inward and
   crops it, and the inner end is how far in it is whole again. The band
   between them is the feather, and the two together set where it starts,
   where it stops and how wide it is.

   A picture that simply stops has a line across the glass where it stops; a
   picture feathered off has a room that fades into the dark at its edges,
   which is what a room does.

   Measured before the fold, so it is the real border of the photograph that
   fades and not whatever the fold has brought back into range. */
fn feather(raw: vec2f, outer: f32, inner: f32) -> f32 {
  let d = min(min(raw.x, 1.0 - raw.x), min(raw.y, 1.0 - raw.y));
  return smoothstep(outer, max(outer + 0.001, inner), d);
}

/* Past the edge the photograph folds back on itself rather than smearing the
   last column round the rim. */
fn foldUv(v: vec2f) -> vec2f {
  return abs(v - 2.0 * round(v * 0.5));
}

/* Which level of the room's own chain a tap this far from its neighbours
   should be reading.
 *
 * N taps scattered over a disc of radius r end up about r*sqrt(pi/N) apart,
 * and each one is standing in for the whole patch it was handed - not for the
 * single texel that happens to be under it. Read level 0 and that is exactly
 * what it does: a sparse grid of point samples, with the eye finding the
 * pattern in what was supposed to be a blur. That is the fault the per-pixel
 * twist below has been dithering around rather than fixing. Read log2 of the
 * spacing and the patches tile, the taps overlap, and the same count comes
 * back as a blur.
 *
 * Radius and spacing are in the picture's own texels, off its short side,
 * because the offsets are circular there and not in uv.  */
fn tapLod(r: f32, taps: f32, texels: f32) -> f32 {
  return max(0.0, log2(max(1.0, r * sqrt(3.14159265 / taps) * texels)));
}

/* Out of focus, properly: taps spread evenly over a disc rather than the five
   of a cross. A golden angle between them puts no two on the same spoke,
   sqrt() on the radius spreads them by area instead of clumping them in the
   middle, each reads the level its spacing asks for, and a per-pixel twist
   turns what is left of the pattern into grain the tube's own noise swallows.
   The result is a defocus - a disc, the way glass actually goes soft - not a
   smear along two axes.

   The offsets are circular in the photograph's own pixels, so a wide picture
   does not come back blurred more across than down. */
const BLUR_TAPS = 20;
const GOLDEN_ANGLE = 2.39996323;

fn roomTap(raw: vec2f, r: f32, seed: vec2f) -> vec3f {
  if (r <= 0.0) {
    return textureSampleLevel(roomTex, samp, foldUv(raw), 0.0).rgb;
  }
  let dim = vec2f(textureDimensions(roomTex));
  let shape = vec2f(dim.y / dim.x, 1.0);
  let lod = tapLod(r, f32(BLUR_TAPS), dim.y);
  let twist = fract(sin(dot(seed, vec2f(12.9898, 78.233))) * 43758.5453) * 6.2831853;
  var sum = textureSampleLevel(roomTex, samp, foldUv(raw), lod).rgb;
  for (var i = 0; i < BLUR_TAPS; i++) {
    let t = (f32(i) + 0.5) / f32(BLUR_TAPS);
    let ang = f32(i) * GOLDEN_ANGLE + twist;
    let off = vec2f(cos(ang), sin(ang)) * r * sqrt(t) * shape;
    sum += textureSampleLevel(roomTex, samp, foldUv(raw + off), lod).rgb;
  }
  return sum / f32(BLUR_TAPS + 1);
}
`,Jc=`
/* What the glass hands back of the room in front of it.
 *
 * A faceplate is a convex mirror, so it does not show the room life size: it
 * takes the whole of it and squeezes it toward the rim, which is why the desk
 * lamp always ends up as a small hard blot near a corner. It is a mirror, so
 * left and right swap. And it is Fresnel, so almost nothing comes back
 * head-on and a great deal comes back at a glancing angle - the reason a tube
 * in a lit room looks clean in the middle and dirty round the edges.
 *
 * Additive, because a reflection adds light rather than replacing any: it
 * vanishes under a bright picture and is the only thing on the glass when the
 * picture is black. Which is also why it goes on after the glass mask - what
 * is reflected is the front of the set, not what the beam is doing behind it.
 */
fn cornerness(p: vec2f, a: f32) -> f32 {
  return clamp(dot(p, p) / (a * a + 1.0), 0.0, 1.0);
}

/* The photograph covers 2.6 tube heights at zoom 1, and as many tube widths as
   its own aspect makes that - never the tube's, which follows the window - so a
   wide window gives back more room instead of a wider one. */
fn roomSpan() -> vec2f {
  let dim = vec2f(textureDimensions(roomTex));
  return vec2f(dim.x / dim.y, 1.0) * 2.6 / max(0.1, u.reflectZoom);
}

/* Where in the photograph this point of the glass is looking. Mirrored across
   x, and the room sits where it is put. */
fn roomAt(p: vec2f, r2: f32) -> vec2f {
  /* Convex: the room compresses toward the rim, by as much as the faceplate
     is curved. Its own control, not the tube's - the raster is bent by the
     yoke and the reflection by the glass, and they are not the same amount. */
  let q = p / (1.0 + u.reflectPincushion * r2) / roomSpan();
  return vec2f(0.5 - q.x - u.reflectX, 0.5 + q.y + u.reflectY);
}

/* Out of focus, and more so at the rim: the eye is on the picture, not on the
   room behind it, and the glass turns hardest where it curves. */
fn roomBlur(r2: f32) -> f32 {
  return mix(u.reflectBlurIn, u.reflectBlurOut, r2);
}

/* The window does not obey Fresnel's curve the way the rest of the room does.
   It sends almost nothing back at you from the middle of the faceplate - but
   almost nothing of a very great deal is still plenty, which is the whole
   reason you can read a tube with a lamp behind you and not with a window
   behind you. So the veil keeps a third of itself head-on where the mirrored
   room has already given up, and that is the part that blinds: it lifts the
   black off the floor and takes the picture up with it. */
fn veil(raw: vec2f, p: vec2f, fres: f32) -> vec3f {
  return toLinear(roomGlare(raw, p)) * glareLevel() * (0.3 + 0.7 * fres);
}

/* The photograph was taken in one light, and the room it shows may be in another. */
fn roomLit() -> vec3f {
  return vec3f(u.litR, u.litG, u.litB);
}

fn reflection(p: vec2f, a: f32, slid: vec2f) -> vec3f {
  let r2 = cornerness(p, a);
  let raw = roomAt(p, r2) + slid;
  let room = roomTap(raw, roomBlur(r2), p);
  /* Schlick against the glass turning away: a few per cent flat on, most of it
     at the edge. */
  let fres = 0.05 + 0.95 * pow(r2, 2.5);
  return (toLinear(room) * roomLit() * u.reflect * fres + veil(raw, p, fres)) *
    feather(raw, u.reflectFeatherOuter, u.reflectFeatherInner);
}
`,Yc=`
/* Four uncorrelated numbers out of a cell - is anything here, where in the
   cell, how big - without a sin() and without looking at a neighbour, which is
   what holds a layer to one evaluation. A grain can be clipped by its own cell
   wall; at this size that is a grain a hair smaller, and nobody is measuring. */
fn dustHash(c: vec2f) -> vec4f {
  /* The seed slides the lattice rather than perturbing the hash, so every
     value of it is a different screen rather than the same screen jittered -
     one wipe of the cloth later, not the same dust shaken. */
  var p = fract((c + u.dustSeed * 41.7).xyxy * vec4f(0.1031, 0.1030, 0.0973, 0.1099));
  p += dot(p, p.wzxy + 33.33);
  return fract((p.xxyz + p.yzzw) * p.zywx);
}

/* At most one grain per cell, jittered inside it, and most cells left empty.
   Dirt is sparse: something in every cell is noise, and noise laid over a
   picture reads as a broken shader rather than as a screen nobody has wiped. */
fn dustLayer(q: vec2f, cover: f32, radius: f32) -> f32 {
  let cell = floor(q);
  let h = dustHash(cell);
  /* Squared, so the small motes are the common ones and the big one is rare -
     which is how a real spread of particle sizes falls. */
  let r = radius * (0.35 + 0.65 * h.w * h.w);
  let d = length(q - cell - vec2f(0.05) - h.xy * 0.9);
  return step(h.z, cover) * (1.0 - smoothstep(r * 0.3, r, d));
}

/* Dust does not fall evenly, and a lattice with one coverage number across
   the whole tube does: every part of the glass comes out equally dirty, which
   reads as a screen tone rather than as dirt. So coverage drifts. Two sines
   that share no period, multiplied rather than summed so the quiet places are
   large and the dense ones are patches, and the lattice underneath keeps a
   different density in every part of the tube. */
fn dustClump(p: vec2f) -> f32 {
  let a = sin(p.x * 3.1 + p.y * 1.7 + 0.6);
  let b = sin(p.y * 2.3 - p.x * 1.1 - 2.1);
  return 0.30 + 1.30 * (0.5 + 0.5 * a * b);
}

/* The other half of what is on a screen, and usually the larger half: not dust
   but the arc left behind by whoever last wiped it with a sleeve. Low
   frequency, curved the way an arm is, and covering part of the glass rather
   than all of it - a cloth gets the middle and gives up before the corners. */
fn dustSmear(p: vec2f) -> f32 {
  let s = vec2f(p.x * 0.94 + p.y * 0.34, p.y * 0.94 - p.x * 0.34);
  let band = sin(s.y * 5.7 + sin(s.x * 1.9 + 1.2) * 2.3);
  let reach = 0.5 + 0.5 * sin(s.x * 1.3 - 0.7);
  return max(band, 0.0) * max(band, 0.0) * reach;
}

/* Gravity gets a say in where dust ends up, and the curve of the faceplate is
   what gives it one.
 *
 * The glass bulges toward the room, so above the middle it faces a little
 * upward and keeps what settles on it, and below the middle it faces down and
 * lets it go. That much would draw a level line across the tube. What bends the
 * line is that a speck also has to rest on a slope it can hold: the middle of a
 * faceplate is its flattest part, so dust holds on further down there, while
 * out at the sides the glass has fallen away steeply enough to shed it higher
 * up. The divide between the dirty half and the clean one is those two facts
 * meeting, and it comes out as a shallow arc hanging lowest at the centre.
 *
 * Returns what fraction of the dust that would otherwise land here actually
 * stays: 1 across the top, DUST_SHED along the bottom, the arc in between. */
const DUST_LINE = 0.17;
const DUST_BOW = 0.52;
const DUST_SOFT = 0.24;
const DUST_SHED = 0.08;

/* Named arc rather than line, because WGSL reserves the word line - and
   nothing in the toolchain compiles a shader, so that name would have blanked
   the tube with every gate still green. */
fn dustSettle(p: vec2f, r2: f32) -> f32 {
  /* How much the two halves differ is a control of its own: at nothing the
     glass is dirty evenly all over, at one the bottom keeps next to nothing of
     what the top does. The arc itself does not move - where the divide falls
     is the geometry of the tube, not a matter of taste. */
  let shed = mix(1.0, DUST_SHED, clamp(u.dustHalf, 0.0, 1.0));
  let arc = DUST_LINE - DUST_BOW * r2;
  return mix(shed, 1.0, smoothstep(-DUST_SOFT, DUST_SOFT, arc - p.y));
}

/* How much of this fragment is looking through dirt instead of glass, 0..1.
   In tube units, so it is anchored to the faceplate and not to the pixel grid:
   the device ratio can double and every speck stays exactly where it was. */
fn dustAlpha(p: vec2f, a: f32) -> f32 {
  if (u.dust <= 0.0) {
    return 0.0;
  }
  let r2 = clamp(dot(p, p) / (a * a + 1.0), 0.0, 1.0);
  /* What the middle loses the rim keeps. A cloth reaches the centre of a
     screen and skates over the corners, so that is where the dust survives -
     which is also where the room is coming back hardest off the glass. */
  let rim = 0.45 + 1.15 * r2;
  /* Thinned by taking grains away rather than by dimming them: half as much
     dust is half as many specks, each as bright as it ever was. Dimming would
     have made the bottom of the tube look out of focus instead of cleaner. */
  let settle = dustSettle(p, r2);
  /* Size works the lattice rather than the grain radius. Growing a grain
     inside a cell it shares with nobody makes specks that touch and read as a
     smear; stretching the lattice makes them bigger AND further apart, which
     is the difference between dust and a dirtier grade of dust. Density is
     amount's job, and the two are meant to be turned separately. */
  let grid = 1.0 / max(0.05, u.dustSize);
  let much = max(0.0, u.dustAmount);
  let clump = dustClump(p);
  /* The fine layer sits on a lattice of its own angle, so the two grids never
     line up into rows a lattice this regular would otherwise show. */
  let tilt = vec2f(p.x * 0.87 - p.y * 0.5, p.x * 0.5 + p.y * 0.87);
  let fine = dustLayer(tilt * 46.0 * grid, 0.40 * settle * much * clump, 0.20) * 0.5;
  let motes = dustLayer(p * 7.5 * grid, 0.07 * settle * much * clump, 0.085) * 0.95;
  /* The wipe is not settled, so gravity has nothing to say about it: an arm
     goes where an arm goes. */
  let film = dustSmear(p) * 0.26;
  return clamp((fine + motes + film) * rim * u.dust, 0.0, 1.0);
}

/* What a grain is lit by, and it is lit from both sides at once.
 *
 * Behind it is the picture. A faceplate is a centimetre of glass, so what
 * reaches a speck on the outside is a patch of phosphor and not the pixel
 * under it - which is precisely what the wide glow already holds, so asking
 * for it costs nothing. In front of it is the room, the same lamp the glass
 * gives back; and a mote is a diffuse scatterer standing on what is otherwise
 * a four per cent mirror, so the room makes it far brighter than the black it
 * sits on.
 *
 * The caller mixes toward this rather than adding it, because a grain replaces
 * what is behind it with what it scatters. Over black that is brighter than
 * the glass and the speck reads as a point of light; over a white BIOS screen
 * it is dimmer than the white, because a good deal of what the grain catches
 * leaves sideways instead of at the eye, and the same speck reads as grey.
 * Loudest at both ends and nearly gone through the midtones - which is why a
 * dirty monitor looks clean until something bright comes up on it.
 *
 * The balance between the two sides is what decides how much the dirt answers
 * to the picture. The room is the same lamp everywhere on the glass, so every
 * watt of it lights every speck equally and flattens the whole field toward
 * one tone; only the phosphor term knows whether this particular grain has
 * something bright behind it. Weighted the other way round - a large constant
 * room and a small picture - the dust came out nearly uniform, lit as brightly
 * over dead black as beside a white window. So the picture carries most of it
 * now: a speck a centimetre from something bright flares, and the same speck
 * out in the dark is barely there.
 */
fn dustLight(behind: vec3f) -> vec3f {
  /* Which of the two sides carries it is the sensitivity control. At zero only
     the room lights the dirt, the same lamp everywhere on the glass, and the
     field comes out flat - as bright over dead black as beside a white window.
     Turned up, the phosphor takes over and a speck answers to whatever happens
     to be behind it. */
  return shoulder(behind) * 2.1 * max(0.0, u.dustLit) + roomLight() * 5.5 + sunOnDirt();
}
`,Xc=`
struct CrtUniforms {
  viewportSize: vec2f,
  signalSize: vec2f,
  sourceSize: vec2f,
  time: f32,
  degaussProgress: f32,
  glitchProgress: f32,
  drift: f32,
  brightness: f32,
  contrast: f32,
  saturation: f32,
  sharpness: f32,
  blackLevel: f32,
  hPos: f32,
  hSize: f32,
  vPos: f32,
  vSize: f32,
  keystone: f32,
  pincushion: f32,
  rotation: f32,
  corner: f32,
  taper: f32,
  room: f32,
  scanlines: f32,
  maskStrength: f32,
  maskPitch: f32,
  convergence: f32,
  bloom: f32,
  diffusion: f32,
  powered: f32,
  dpr: f32,
  tubeAspect: f32,
  ghost: f32,
  bits: f32,
  dither: f32,
  burnStep: f32,
  burnFall: f32,
  burnIn: f32,
  reflect: f32,
  reflectZoom: f32,
  reflectX: f32,
  reflectY: f32,
  reflectBlurIn: f32,
  reflectBlurOut: f32,
  reflectFeatherOuter: f32,
  reflectFeatherInner: f32,
  reflectPincushion: f32,
  reflectBound: f32,
  reflectBoundSoft: f32,
  dust: f32,
  dustSeed: f32,
  dustAmount: f32,
  dustHalf: f32,
  dustLit: f32,
  dustSize: f32,
  glare: f32,
  glareSpread: f32,
  glareKnee: f32,
  glareStreak: f32,
  glareChroma: f32,
  glareFlicker: f32,
  glareSpeed: f32,
  glareSun: f32,
  sunNow: f32,
  glareSurge: f32,
  glareStop: f32,
  /* The one window across the street the sun is in. See tube/glare.ts */
  spark: f32,
  sparkX: f32,
  sparkY: f32,
  sparkSize: f32,
  sparkStreak: f32,
  sparkSpin: f32,
  sparkTwinkle: f32,
  sunDirt: f32,
  grease: f32,
  greaseSeed: f32,
  greaseSmear: f32,
  greaseSheen: f32,
  greaseBulk: f32,
  /* The tube either side of the mains switch: how hard the gun is driving and
     how far the raster has shut. See tube/power.ts */
  emission: f32,
  collapse: f32,
  /* Where the glass is seen from. See depth/viewer.ts */
  eyeZ: f32,
  eye: vec2f,
  away: f32,
  /* The light in the room, on what the glass reflects. See RoomLight in depth/viewer.ts */
  litR: f32,
  litG: f32,
  litB: f32,
};

@group(0) @binding(0) var<uniform> u: CrtUniforms;
@group(0) @binding(1) var samp: sampler;

/* Not black: an unlit tube catches room light on the phosphor, and the
   surround off the glass catches the same light off the same wall. One tone
   for both, so the taper between them has no colour to cross - the control is
   the lamp, and OFF_LEVEL is what it reads at 1.0. */
const OFF_LEVEL = vec3f(0.105, 0.110, 0.130);

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var out: VertexOutput;
  out.position = vec4f(pos[vertexIndex], 0.0, 1.0);
  out.uv = pos[vertexIndex] * 0.5 + 0.5;
  out.uv.y = 1.0 - out.uv.y;
  return out;
}

fn toLinear(c: vec3f) -> vec3f {
  return select(c / 12.92, pow((c + 0.055) / 1.055, vec3f(2.4)), c > vec3f(0.04045));
}

fn toSrgb(c: vec3f) -> vec3f {
  let v = max(c, vec3f(0.0));
  return select(v * 12.92, 1.055 * pow(v, vec3f(1.0 / 2.4)) - 0.055, v > vec3f(0.0031308));
}

fn roomLight() -> vec3f {
  return toLinear(OFF_LEVEL * u.room);
}
`,Zc=`${Xc}
@group(0) @binding(2) var srcTex: texture_2d<f32>;
@group(0) @binding(3) var osdTex: texture_2d<f32>;
@group(0) @binding(4) var prevTex: texture_2d<f32>;

/* Four bilinear taps a quarter of a destination texel apart average a 4x4
   block of page pixels. Flooring the coordinate instead - which is what this
   used to do - point-samples, and a one-pixel rule that lands between two
   samples simply disappears and reappears as the page scrolls. */
fn resample(uv: vec2f) -> vec3f {
  let step = 0.25 / max(u.signalSize, vec2f(1.0));
  var col = textureSampleLevel(srcTex, samp, uv + vec2f(-step.x, -step.y), 0.0).rgb;
  col += textureSampleLevel(srcTex, samp, uv + vec2f(step.x, -step.y), 0.0).rgb;
  col += textureSampleLevel(srcTex, samp, uv + vec2f(-step.x, step.y), 0.0).rgb;
  col += textureSampleLevel(srcTex, samp, uv + vec2f(step.x, step.y), 0.0).rgb;
  return col * 0.25;
}

/* The 4x4 ordered pattern, centred on zero. A card of the period dithered in
   this to fake the shades its palette could not address, and it did it on the
   frame buffer grid, which is where this runs. */
fn bayer(p: vec2f) -> f32 {
  var m = array<f32, 16>(
    0.0, 8.0, 2.0, 10.0,
    12.0, 4.0, 14.0, 6.0,
    3.0, 11.0, 1.0, 9.0,
    15.0, 7.0, 13.0, 5.0);
  let i = (u32(p.y) & 3u) * 4u + (u32(p.x) & 3u);
  return m[i] / 16.0 - 0.46875;
}

/* The frame buffer, not the tube: the page is cut to the depth the card is set
   to while it is still an encoded value, before any of it becomes light. At
   eight bits there is nothing to cut and the whole thing falls through. */
fn quantize(c: vec3f, frag: vec2f) -> vec3f {
  let steps = pow(2.0, clamp(u.bits, 1.0, 8.0)) - 1.0;
  if (steps > 254.0) {
    return c;
  }
  let noise = bayer(frag) * clamp(u.dither, 0.0, 1.0) / steps;
  return clamp(round((c + noise) * steps) / steps, vec3f(0.0), vec3f(1.0));
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  /* No signal is no signal: black out of here, and the grey of an unlit tube is
     put on in the glass pass with the rest of the room light.
   *
   * It used to paint OFF_LEVEL here as well, and that is the same lamp twice -
   * once through the signal chain and again as roomLight() at the end - so a
   * set that was switched off came out brighter than the same set switched on
   * and showing black. Backwards, and visibly so. A faceplate picks up exactly
   * as much room light either way; what the mains switch adds is the gun idling
   * above cutoff, and a gun can only ever make the glass lighter. So off is the
   * floor now and on sits just above it.
   *
   * The menu still lights: it is composited after this line, not out of it. */
  var col = mix(vec3f(0.0), quantize(resample(in.uv), in.position.xy), u.powered);
  let osd = textureSampleLevel(osdTex, samp, in.uv, 0.0);
  col = mix(col, osd.rgb, osd.a);

  /* The phosphor is still glowing from the last field, dimmer by a factor the
     frame time decides. A pixel can only ever be brighter for it, so anything
     standing still is left exactly as it was and only what moves drags a tail.
     That also means a dark line crossing a light page leaves no ghost, which
     is right: a tube ghosts light on dark, never the other way round. */
  let prev = textureSampleLevel(prevTex, samp, in.uv, 0.0);
  let lit = max(toLinear(col), prev.rgb * u.ghost);

  /* Wear rides in the alpha this texture never used: how hard this spot is
     being driven, averaged per place on the screen and not per place on the
     page - the page scrolls under the beam, so only furniture that never moves
     marks it. It arrives at one rate and leaves at another, which is what
     separates burn-in from a slow ghost; unpowered it does neither and stays. */
  let load = clamp(dot(lit, vec3f(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  let rate = select(u.burnFall, u.burnStep, load > prev.a);
  return vec4f(lit, mix(prev.a, load, rate * u.powered));
}
`,Qc=`${Xc}${Ee}
@group(0) @binding(2) var sigTex: texture_2d<f32>;

/* Screen point in tube units: y runs -1..1 across the glass, x runs -a..a for
   tube aspect a. Every geometry control works in these units, so a rotation is
   a real rotation and a radius is a real radius however wide the window is. */
fn toTube(uv: vec2f, a: f32) -> vec2f {
  let screenAspect = u.viewportSize.x / max(1.0, u.viewportSize.y);
  let fit = min(screenAspect / a, 1.0);
  return (uv - 0.5) * 2.0 * vec2f(screenAspect, 1.0) / fit;
}

/* Where the yoke throws the beam. Purely the raster - the glass boundary is
   computed from the undeflected point in the last pass, so shifting or
   shrinking the picture slides it under the mask instead of dragging the mask
   along with it. */
fn raster(pIn: vec2f, a: f32) -> vec2f {
  var p = pIn;
  p.x = (p.x - u.hPos * 2.0 * a) / max(0.1, u.hSize);
  p.y = (p.y + u.vPos * 2.0) / max(0.1, u.vSize);

  let cosR = cos(u.rotation);
  let sinR = sin(u.rotation);
  p = vec2f(p.x * cosR - p.y * sinR, p.x * sinR + p.y * cosR);

  /* Trapezoid: the raster widens toward one edge, as a misconverged yoke does. */
  p.x = p.x / max(0.2, 1.0 + p.y * u.keystone * 0.5);

  /* Curvature on the true radius, normalised so r2 is 1 at the corner, which
     makes the control a plain corner-displacement fraction. */
  let r2 = dot(p, p) / (a * a + 1.0);
  return p * (1.0 + u.pincushion * r2);
}

/* Convergence is a beam-width error, so it is expressed in signal pixels and
   grows toward the corners where the deflection angle is worst. Near the
   middle of a well-adjusted monitor it is almost nothing. */
fn fringe(sigUv: vec2f, r2: f32) -> vec2f {
  return vec2f(u.convergence * (0.2 + 0.8 * r2) / max(1.0, u.signalSize.x), 0.0);
}

fn tapRow(uv: vec2f, sep: vec2f) -> vec3f {
  let c = clamp(uv, vec2f(0.0), vec2f(1.0));
  let r = textureSampleLevel(sigTex, samp, clamp(c + sep, vec2f(0.0), vec2f(1.0)), 0.0).r;
  let g = textureSampleLevel(sigTex, samp, c, 0.0).g;
  let b = textureSampleLevel(sigTex, samp, clamp(c - sep, vec2f(0.0), vec2f(1.0)), 0.0).b;
  return vec3f(r, g, b);
}

/* A signal row is a line of light with a Gaussian cross-section, not a sine
   wave painted over the finished picture.

   A train of Gaussians one row apart has mean 1 whatever its width, with a
   ripple of 2*exp(-2*pi^2*w^2) riding on it. So the depth control is solved
   for a width rather than guessed at, and narrowing the beam opens the gaps
   without costing a scrap of brightness. Blending toward a flat resample - what
   this did first - washes the ripple out to nothing long before the control
   reads as off, which is why the raster was invisible at any setting. */
fn beamWidth(depth: f32) -> f32 {
  let ripple = clamp(depth, 0.0, 1.0) * 0.95 + 0.002;
  /* 19.739 is 2*pi^2. A sharp gun draws a thinner line than a soft one. */
  return sqrt(-log(ripple * 0.5) / 19.7392088) * mix(1.12, 0.88, clamp(u.sharpness, 0.0, 1.0));
}

fn reconstruct(sigUv: vec2f, sep: vec2f, depth: f32) -> vec3f {
  let rows = max(1.0, u.signalSize.y);
  let ry = sigUv.y * rows - 0.5;
  let base = floor(ry);
  let width = beamWidth(depth);

  var acc = vec3f(0.0);
  for (var i = -1; i < 3; i = i + 1) {
    let row = base + f32(i);
    let c = tapRow(vec2f(sigUv.x, (row + 0.5) / rows), sep);
    let luma = dot(c, vec3f(0.2126, 0.7152, 0.0722));
    /* A bright sample blooms the beam open, which is why white lettering
       fattens into the rows above and below while dark rows stay pin-thin. */
    let w = width * (1.0 + clamp(luma, 0.0, 2.0) * 0.35);
    let d = (ry - row) / w;
    acc += c * exp(-0.5 * d * d) / (w * 2.5066282);
  }
  return acc;
}

/* Black level, then contrast as a power around linear mid grey, then gain.
   A power never drives a channel negative and never clips a highlight, which
   an offset-and-scale contrast does on both ends. */
fn picture(cIn: vec3f) -> vec3f {
  /* The black level is the cutoff bias on the gun: how far above cut-off it
     idles while it is drawing nothing. A tube that is not being driven has no
     bias and no beam, so there is nothing to lift - which is why a switched-off
     screen is not a darker picture but a deader one. What is left on the glass
     is room light scattered off the phosphor behind a smoked faceplate, and
     that is a flat, near-black grey rather than the lit grey-black of a
     powered tube sitting on its own black. */
  let lifted = max(cIn + vec3f(u.blackLevel * u.powered), vec3f(0.0));
  var col = pow(lifted / 0.18 + vec3f(1e-5), vec3f(max(0.05, u.contrast))) * 0.18;
  col = col * u.brightness;
  let luma = dot(col, vec3f(0.2126, 0.7152, 0.0722));
  return mix(vec3f(luma), col, u.saturation);
}

/* An aperture grille in output pixels. The three phases of a cosine are the
   antialiased form of three hard stripes: as the pitch closes on a fragment
   they average to flat instead of beating against the pixel grid into moire,
   and the last of the mask is faded out by hand below two fragments a stripe.
   Pitch follows the output raster rather than the device ratio, so a retina
   panel gets a finer grille instead of a coarser picture. */
fn grille(cIn: vec3f, frag: vec2f) -> vec3f {
  /* Pitch is in output pixels, full stop - no device ratio in it. A retina
     panel therefore gets the same physical grille and twice the detail behind
     it, instead of a grille that coarsens as the screen gets better. */
  let pitch = max(3.0, u.maskPitch);
  let a = frag.x / pitch * 6.2831853;
  let triad = vec3f(cos(a), cos(a - 2.0943951), cos(a + 2.0943951)) * 0.5 + 0.5;
  /* A stripe is a third of the pitch, and a stripe narrower than a fragment
     cannot be drawn - it can only be aliased, which reads as a colour cast
     over the whole picture rather than as a mask. Fade it out instead. The same
     for a set across the room, whose glass is fewer pixels than it has stripes. */
  let resolved = clamp(pitch / 3.0 - 1.0, 0.0, 1.0);
  /* The triad averages 0.5, so doubling it keeps the mean and the picture
     holds its brightness whatever the mask is set to. */
  return mix(cIn, cIn * triad * 2.0, u.maskStrength * resolved * (1.0 - u.away));
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  let a = u.tubeAspect;
  var p = raster(toTube(in.uv, a), a);

  /* The coil is mains AC through a PTC thermistor: a 50 Hz field whose
     amplitude decays to nothing in about two seconds as the thermistor heats.
     The beam is scanning while that field swings, so the deflection a row gets
     depends on when in the field it was drawn - just under one cycle down a
     60 Hz raster - and that, not a shift, is why a degaussing picture goes
     wavy. A transverse field slides the raster, an axial one turns it, and
     both are worst at the rim where the coil sits. */
  var dField = 0.0;
  if (u.degaussProgress < 1.0) {
    let env = exp(-u.degaussProgress * 4.4) * (1.0 - u.degaussProgress);
    dField = sin(u.time * 314.1593 + in.uv.y * 5.2360) * env;
    let rim = 0.3 + 0.7 * clamp(dot(p, p) / (a * a + 1.0), 0.0, 1.0);
    p += vec2f(0.055, 0.016) * dField * rim;
    p += vec2f(-p.y, p.x) * dField * 0.042 * rim;
    /* The axial part of the field changes how hard the yoke throws, so the
       raster breathes in and out as well as swimming. */
    p *= 1.0 + dField * 0.016;
  }

  p = collapseRaster(p);

  let drift = vec2f(sin(u.time * 0.8) * 0.003, cos(u.time * 0.6) * 0.002) * u.drift;
  var sigUv = vec2f(p.x / a, p.y) * 0.5 + 0.5 + drift;

  if (u.glitchProgress < 1.0) {
    let gFactor = 1.0 - u.glitchProgress;
    sigUv.y = fract(sigUv.y + gFactor * sin(u.time * 30.0) * 0.6);
    sigUv.x += sin(sigUv.y * 50.0 + u.time * 40.0) * 0.035 * gFactor;
  }

  let r2 = clamp(dot(p, p) / (a * a + 1.0), 0.0, 1.0);
  var sep = fringe(sigUv, r2);
  /* The three beams enter the field at different angles, so they are not
     displaced by the same amount and stop landing on their own stripes. That
     leftover is purity error - the colour that writhes across the glass while
     the coil runs - and clearing it is what degaussing is actually for.
     An aperture grille only sorts colour across the screen, so only the
     sideways half of the mislanding shows up as one. The coil's field points
     out of the rim the whole way round, so the two sides fringe opposite
     ways, over a uniform error from the mask's own magnetisation. */
  if (u.degaussProgress < 1.0) {
    let px = clamp(p.x / a, -1.0, 1.0);
    sep.x += dField * (0.3 + 0.7 * px) * 9.0 / max(1.0, u.signalSize.x);
  }

  let inBounds = sigUv.x >= 0.0 && sigUv.x <= 1.0 && sigUv.y >= 0.0 && sigUv.y <= 1.0;
  /* A raster finer than roughly two output pixels cannot be drawn, only
     aliased into a moire that crawls as the page scrolls. At 'native' on a
     1x screen a signal row IS an output pixel, so there is no room for a
     scanline and the depth correctly fades to nothing - pick a coarser
     raster to see one. */
  let rowPitch = u.viewportSize.y / max(1.0, u.signalSize.y);
  let depth = u.scanlines * clamp(rowPitch - 1.15, 0.0, 1.0) * (1.0 - u.away);
  var col = picture(reconstruct(sigUv, sep, depth)) * beamGain();

  /* Phosphor worn by a long stare does not answer the beam as brightly any
     more, so what stood still the longest comes back as the darkest. It dims
     the beam, not the glass: a burnt patch still catches room light, which is
     why the shadow only shows on what is drawn over it afterwards and not on
     a tube that has been switched off. */
  let wear = textureSampleLevel(sigTex, samp, clamp(sigUv, vec2f(0.0), vec2f(1.0)), 0.0).a;
  col *= 1.0 - u.burnIn * wear;

  col = select(vec3f(0.0), col, inBounds);
  col += dyingSpot(toTube(in.uv, a));

  return vec4f(max(vec3f(0.0), grille(col, in.position.xy)), 1.0);
}
`,$c=`${Xc}
@group(0) @binding(2) var tubeTex: texture_2d<f32>;

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  let step = 6.0 / max(u.viewportSize, vec2f(1.0));
  var col = vec3f(0.0);
  var wsum = 0.0;
  for (var y = -1; y < 2; y = y + 1) {
    for (var x = -1; x < 2; x = x + 1) {
      let w = (2.0 - abs(f32(x))) * (2.0 - abs(f32(y)));
      col += textureSampleLevel(tubeTex, samp, in.uv + vec2f(f32(x), f32(y)) * step, 0.0).rgb * w;
      wsum += w;
    }
  }
  return vec4f(col / wsum, 1.0);
}
`,el=`${Xc}${Wc}
@group(0) @binding(9) var roomTex: texture_2d<f32>;

${qc}
${Gc}
${Jc}
/* A shoulder above 1 and nothing below it: the bright core of a letter rolls
   off into its own glow, and the black it sits on is left alone. Shared, so
   that whatever lights the dirt on the front of the glass goes through the
   same roll-off as the picture it is lit by - otherwise a white screen and a
   speck over that white screen both arrive at 1.0 and the speck disappears. */
fn shoulder(c: vec3f) -> vec3f {
  return c / (1.0 + max(vec3f(0.0), c - vec3f(1.0)));
}
${Yc}${Kc}`,tl=`${el}
@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  return vec4f(reflection(glassPos(in.uv), u.tubeAspect, vec2f(0.0)), 1.0);
}
`,nl=`${el}
@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  let p = glassPos(in.uv);
  return vec4f(dustAlpha(p, u.tubeAspect), greaseAlpha(p, u.tubeAspect), 0.0, 1.0);
}
`,rl=`${el}
@group(0) @binding(2) var tubeTex: texture_2d<f32>;
@group(0) @binding(3) var glowTex: texture_2d<f32>;
@group(0) @binding(5) var mirrorTex: texture_2d<f32>;
@group(0) @binding(6) var dirtTex: texture_2d<f32>;

/* The tight half of the glow: phosphor bleeding into its own neighbours, one
   output pixel out. Read off the full-rate tube so a hairline still gets a
   halo the quarter-res pass would have lost. */
fn halo(uv: vec2f) -> vec3f {
  let step = 1.0 / max(u.viewportSize, vec2f(1.0));
  var col = textureSampleLevel(tubeTex, samp, uv + vec2f(step.x, 0.0), 0.0).rgb;
  col += textureSampleLevel(tubeTex, samp, uv - vec2f(step.x, 0.0), 0.0).rgb;
  col += textureSampleLevel(tubeTex, samp, uv + vec2f(0.0, step.y), 0.0).rgb;
  col += textureSampleLevel(tubeTex, samp, uv - vec2f(0.0, step.y), 0.0).rgb;
  return col * 0.25;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  let a = u.tubeAspect;
  let p = glassPos(in.uv);
  let soft = max(0.005, u.taper);
  let edge = glass(p, a);
  let inside = 1.0 - smoothstep(-soft, soft * 0.3, edge);

  /* The picture is a centimetre behind all of that, and from beside the set it shows. */
  var at = in.uv;
  var lit = inside;
  if (u.away > 0.0) {
    let deep = behind(p);
    at = deep / faceScale() + 0.5;
    lit = 1.0 - smoothstep(-soft, soft * 0.3, glass(deep, a));
  }
  let core = textureSampleLevel(tubeTex, samp, at, 0.0).rgb;
  let wide = textureSampleLevel(glowTex, samp, at, 0.0).rgb;
  var col = shoulder(core + halo(at) * u.bloom + wide * u.diffusion);

  /* Where the faceplate stops being a mirror. A tube is only reflective out
     to where its coating runs; past that is bezel, and a room that carried on
     to the very rim is a room painted onto the plastic. Measured off the same
     signed distance the glass itself is cut with, so the boundary follows the
     shape of the tube however the tube is shaped. */
  let bound = 1.0 - smoothstep(-max(0.001, u.reflectBoundSoft), 0.0, edge + u.reflectBound);
  let mirror = mix(bound, 1.0, u.away);

  /* Room light lands on the faceplate and on the wall behind it alike. The
     picture is what the phosphor adds on top, so the darkest the glass can go
     is exactly the tone off the glass and the taper has no edge to cross.
     Added here rather than in the tube pass, so the glow does not bloom the
     room. */
  let room = textureSampleLevel(mirrorTex, samp, in.uv, 0.0).rgb * inside;
  /* Stopped down while the sun is on the glass - everything, including what
     the glass is reflecting.
   *
     It used to spare the reflection, on the reasoning that the same sun is
     lighting the room being reflected. That is true and it made the effect
     invisible: on a dark boot screen the reflection is most of the light on
     the glass, so stopping only the picture and the flat lamp moved the frame
     by about one part in fifty. Measured, not guessed.
   *
     What stops down is not the room, it is the eye looking at it - and an eye
     does not get to exempt part of its field. The flare survives because it
     grows faster than the stop closes, which is the whole of what makes a sun
     read as a sun: everything else goes down together and one thing does not. */
  let stop = sunStop(sunSurge());
  col = (col * lit + roomLight() + room * mirror) * stop;

  /* Last of all, because it is in front of everything else on the way out:
     what the beam draws, what the mask screens it through and what the room
     puts back are all behind the front face of the glass, and the dirt is on
     it. The picture behind a speck is read off the wide glow - the patch of
     phosphor a centimetre of faceplate spreads it into by the time it gets
     there - so a speck over a bright BIOS screen is lit and a speck over black
     has only the room. */
  let dirt = textureSampleLevel(dirtTex, samp, in.uv, 0.0).rg;
  col = mix(col, dustLight(wide), dirt.r * inside);

  /* And the grease over the dust, because a hand goes on a screen that was
     already dirty. It takes its light from the reflection rather than from the
     room, which is the whole difference: a speck of dust scatters and looks
     the same from anywhere, an oily film reflects and barely exists until the
     window is coming back off the glass through it. The light it is handed is
     the room off the front face without the mirror bound on it: that bound is
     where the tube's coating stops giving the room back, and a film on the
     outside of the glass is still there after it has. */
  let film = dirt.g * inside;
  col = mix(col, greaseLight(wide, room, p, a, film), film);

  return vec4f(toSrgb(col), 1.0);
}
`,il=`rgba16float`,al=class{texture=null;device;format;usage;mips;constructor(e,t,n,r=!1){this.device=e,this.format=t,this.usage=n,this.mips=r}resize(e,t){let n=Math.max(1,Math.floor(e)),r=Math.max(1,Math.floor(t));return this.texture&&this.texture.width===n&&this.texture.height===r?!1:(this.texture?.destroy(),this.texture=this.device.createTexture({size:[n,r],format:this.format,usage:this.usage,mipLevelCount:this.mips?Math.floor(Math.log2(Math.max(n,r)))+1:1}),!0)}view(){if(!this.texture)throw Error(`Target used before resize`);return this.texture.createView()}destroy(){this.texture?.destroy(),this.texture=null}},ol=(e,t=0)=>new al(e,il,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|t),sl=(e,t=!1)=>new al(e,`rgba8unorm`,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT,t),cl=(e,t,n)=>{let r=e.createShaderModule({code:t});return e.createRenderPipeline({layout:`auto`,vertex:{module:r,entryPoint:`vs_main`},fragment:{module:r,entryPoint:`fs_main`,targets:[{format:n}]},primitive:{topology:`triangle-list`}})},ll=(e,t,n,r)=>{let i=e.beginRenderPass({colorAttachments:[{view:r,loadOp:`clear`,clearValue:{r:0,g:0,b:0,a:1},storeOp:`store`}]});i.setPipeline(t),i.setBindGroup(0,n),i.draw(3),i.end()},ul=`
@group(0) @binding(0) var samp: sampler;
@group(0) @binding(1) var src: texture_2d<f32>;

struct MipOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> MipOut {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var out: MipOut;
  out.position = vec4f(pos[i], 0.0, 1.0);
  out.uv = pos[i] * 0.5 + 0.5;
  out.uv.y = 1.0 - out.uv.y;
  return out;
}

@fragment
fn fs_main(in: MipOut) -> @location(0) vec4f {
  return textureSampleLevel(src, samp, in.uv, 0.0);
}
`,dl=class{device;pipeline;sampler;layer;texture=null;steps=[];constructor(e,t,n=0){this.device=e,this.layer=n,this.pipeline=cl(e,ul,t),this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`})}rebind(e){this.texture=e,this.steps=[];let t=t=>e.createView({dimension:`2d`,baseMipLevel:t,mipLevelCount:1,baseArrayLayer:this.layer,arrayLayerCount:1});for(let n=1;n<e.mipLevelCount;n++)this.steps.push({group:this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.sampler},{binding:1,resource:t(n-1)}]}),view:t(n)})}generate(e){if(!e||e.mipLevelCount<2)return;e!==this.texture&&this.rebind(e);let t=this.device.createCommandEncoder();for(let e of this.steps)ll(t,this.pipeline,e.group,e.view);this.device.queue.submit([t.finish()])}},fl=.28,pl=[768,576],ml=(e,t,n)=>{let[r,i,a]=[e,t,n].map(([e,t,n])=>[e/pl[0],t/pl[1],fl/n]),o=(i[0]-r[0])*(a[1]-r[1])-(a[0]-r[0])*(i[1]-r[1]),s=((i[2]-r[2])*(a[1]-r[1])-(a[2]-r[2])*(i[1]-r[1]))/o,c=((i[0]-r[0])*(a[2]-r[2])-(a[0]-r[0])*(i[2]-r[2]))/o;return[r[2]-s*r[0]-c*r[1],s,c]},hl=285,gl=755,_l=e=>{let t=t=>gl*e/(t-hl);return ml([0,400,t(400)],[768,400,t(400)],[0,500,t(500)])},vl=e=>[fl/e,0,0],yl=ml([115,0,4.44],[512,0,5.94],[115,500,4.44]),bl=ml([0,0,3.97],[768,0,3.97],[0,100,6.12]),xl=[yl,ml([512,0,5.94],[620,0,4.08],[512,500,5.94]),ml([-142,0,3.75],[-384,0,2],[-142,500,3.75]),_l(1),bl],Sl=[{name:`sky`,planes:[[0,0,0]]},{name:`houses`,planes:[vl(26)]},{name:`tree`,planes:[vl(12)]},{name:`shell`,planes:xl},{name:`window`,planes:[yl.map((e,t)=>t?e:e*1.04)]},{name:`bed`,planes:[ml([115,350,4.5],[80,500,3.3],[-384,500,2.5])]},{name:`shelf`,planes:[ml([680,0,3.3],[860,0,2.5],[680,500,3.3])]},{name:`head`,planes:[vl(.9)],live:!0},{name:`body`,planes:[vl(.88)]},{name:`desk`,planes:[_l(.265)]},{name:`arms`,planes:[ml([0,340,.88],[768,340,.88],[0,540,.76])],live:!0}],Cl={size:[1024,683],scale:[768/1536,576/1024],offset:[384/1536,224/1024]},wl={at:[60,146],size:[572,430]},Tl=e=>`vec${e.length}f(${e.map(e=>e.toFixed(6)).join(`, `)})`,El=Sl.flatMap(e=>e.planes),Dl=e=>Sl.findIndex(t=>t.name===e),Ol=0,kl=Sl.map(e=>{let t=Ol;return Ol+=e.planes.length,`vec2i(${t}, ${Ol})`}),Al=`
@group(0) @binding(10) var cards: texture_2d_array<f32>;

const CARDS = ${Sl.length};
const PLANES = array<vec3f, ${El.length}>(${El.map(e=>Tl(e)).join(`, `)});
const REACH = array<vec2i, CARDS>(${kl.join(`, `)});
const CARD_SCALE = ${Tl(Cl.scale)};
const CARD_OFFSET = ${Tl(Cl.offset)};
/* The photograph's camera in units of 122 mm behind the glass. */
const CAMERA_BACK = 2.286;
const CARD_TAPS = 6;

/* How far the whole view swings in the photograph when the eye leaves its seat,
   for something at the horizon. Anything nearer swings by less. */
fn swing(p: vec2f) -> vec2f {
  let turned = bounce(p, viewerEye()) - bounce(p, REST_EYE);
  return vec2f(-turned.x, turned.y) * CAMERA_BACK / roomSpan();
}

/* Where a look that used to land here in the photograph lands now, on a plane:
   raw + by * (1 - near), with near itself linear in where that is. */
fn meets(raw: vec2f, by: vec2f, plane: vec3f) -> f32 {
  return (plane.x + dot(plane.yz, raw + by)) / max(1.0 + dot(plane.yz, by), 0.05);
}

/* Nearest side first: from inside a box that is the one in the way. */
fn cardAt(raw: vec2f, by: vec2f, card: i32) -> vec2f {
  var near = 0.0;
  for (var i = REACH[card].x; i < REACH[card].y; i++) {
    near = max(near, meets(raw, by, PLANES[i]));
  }
  return raw + by * (1.0 - min(near, 1.0));
}

/* One card out of focus, its colour already weighed by how much of it there is. */
fn cardTap(at: vec2f, card: i32, r: f32, twist: f32) -> vec4f {
  let tall = f32(textureDimensions(cards).y);
  let lod = tapLod(r * CARD_SCALE.y, f32(CARD_TAPS), tall);
  var sum = vec4f(0.0);
  for (var i = 0; i < CARD_TAPS; i++) {
    let ang = f32(i) * GOLDEN_ANGLE + twist;
    let off = vec2f(cos(ang) * 0.75, sin(ang)) * r * sqrt((f32(i) + 0.5) / f32(CARD_TAPS));
    sum += textureSampleLevel(cards, samp, (at + off) * CARD_SCALE + CARD_OFFSET, card, lod);
  }
  return sum / f32(CARD_TAPS);
}

/* From the hands to the sky, until something has covered the rest. The last
   number is how much of the window is behind something. */
fn deepRoom(raw: vec2f, by: vec2f, r: f32, seed: vec2f) -> vec4f {
  let twist = fract(sin(dot(seed, vec2f(12.9898, 78.233))) * 43758.5453) * 6.2831853;
  var sum = vec4f(0.0);
  var hidden = 0.0;
  for (var card = CARDS - 1; card >= 0; card--) {
    sum += cardTap(cardAt(raw, by, card), card, r, twist) * (1.0 - sum.a);
    if (card > ${Dl(`window`)}) {
      hidden = sum.a;
    }
    if (sum.a > 0.995) {
      break;
    }
  }
  return vec4f(sum.rgb, hidden);
}

/* The flat room throws its window over the whole glass, and the kid in front of
   it with it. Here what shines is what is seen, so nothing shines through him. */
fn deepVeil(room: vec4f, wall: vec2f, far: vec2f, p: vec2f, fres: f32) -> vec3f {
  if (glareLevel() <= 0.0) {
    return vec3f(0.0);
  }
  let dim = vec2f(textureDimensions(roomTex));
  let wings = glareCross(wall, vec2f(dim.y / dim.x, 1.0), max(0.0, u.glareSpread) * 3.4, dim.y);
  let light = glareOf(room.rgb) + (sparkFlare(far) + wings) * (1.0 - room.a);
  return toLinear(light * glareWobble(p)) * glareLevel() * (0.3 + 0.7 * fres);
}

fn deepReflection(p: vec2f, a: f32, by: vec2f) -> vec3f {
  let r2 = cornerness(p, a);
  let raw = roomAt(p, r2);
  let room = deepRoom(raw, by, roomBlur(r2), p);
  /* The rim no longer stands in for a slanted look: the look is slanted. */
  let fres = 0.1 + 0.12 * pow(r2, 2.5) + 0.9 * slant(p, viewerEye());
  let wall = cardAt(raw, by, ${Dl(`window`)});
  return toLinear(room.rgb) * roomLit() * u.reflect * fres + deepVeil(room, wall, raw + by, p, fres);
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  let p = glassPos(in.uv);
  let a = u.tubeAspect;
  let by = swing(p);
  /* On the way to the seat the flat room keeps up with the kid in it, so the
     fade from the one to the other never shows two of him. */
  let flat = reflection(p, a, by * (1.0 - PLANES[REACH[${Dl(`body`)}].x].x));
  return vec4f(mix(flat, deepReflection(p, a, by), smoothstep(0.0, 1.0, u.away)), 1.0);
}
`,jl=Object.assign({"./kid-at-desk/arms.webp":Nc,"./kid-at-desk/bed.webp":Pc,"./kid-at-desk/body.webp":Fc,"./kid-at-desk/desk.webp":Ic,"./kid-at-desk/head.webp":Lc,"./kid-at-desk/houses.webp":Rc,"./kid-at-desk/shelf.webp":zc,"./kid-at-desk/shell.webp":Bc,"./kid-at-desk/sky.webp":Vc,"./kid-at-desk/tree.webp":Hc,"./kid-at-desk/window.webp":Uc}),[Ml,Nl]=Cl.size,Pl=`rgba8unorm`,Fl=async e=>{let t=new Image;return t.src=jl[`./kid-at-desk/${e}.webp`],await t.decode(),t},Il=()=>{let e=Object.assign(document.createElement(`canvas`),{width:Ml,height:Nl}).getContext(`2d`);if(!e)throw Error(`no 2d canvas to paint a card on`);return e.setTransform(Ml/1536,0,0,Nl/1024,Ml/4,Nl*224/1024),e},Ll=()=>{let[e,t]=wl.size,n=Object.assign(document.createElement(`canvas`),{width:e,height:t}).getContext(`2d`);if(!n)throw Error(`no 2d canvas to paint the figure on`);return n.setTransform(1,0,0,1,-wl.at[0],-wl.at[1]),n},Rl=class{device;shared;pipe;cards;brush=Il();live=[];fine={};ready=!1;constructor(e,t){this.device=e,this.shared=t,this.pipe=cl(e,el+Al,il),this.cards=e.createTexture({size:[Ml,Nl,Sl.length],format:Pl,mipLevelCount:Math.floor(Math.log2(Ml))+1,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),this.load()}async load(){await Promise.all(Sl.map(async({name:e,live:t},n)=>{let r=await Fl(e),i=new dl(this.device,Pl,n);t?this.live.push({slot:n,part:e,matte:r,mips:i}):this.hang(r,n,i)})),this.ready=!0}hang(e,t,n){this.device.queue.copyExternalImageToTexture({source:e},{texture:this.cards,origin:[0,0,t],premultipliedAlpha:!0},[Ml,Nl]),n.generate(this.cards)}paint(e,t,n){for(let{slot:r,part:i,matte:a,mips:o}of this.live)e.paintAlone(i,this.brush,a,t),this.hang(this.brush.canvas,r,o),n&&(this.fine[i]??=Ll(),e.paintAlone(i,this.fine[i],a,t),n(i,this.fine[i].canvas))}draw(e,t,n){let r=this.device.createBindGroup({layout:this.pipe.getBindGroupLayout(0),entries:[...this.shared,{binding:9,resource:t},{binding:10,resource:this.cards.createView()}]});ll(e,this.pipe,r,n)}destroy(){this.cards.destroy()}},zl=4,Bl=2,Vl=.11,Hl=(e,t)=>{let n=Math.max(0,e)*Vl;return n>0?Math.exp(-Math.max(0,t)/n):0},Ul=(e,t)=>{let n=e>0?e:0;return n===0?1:1-Math.exp(-Math.max(0,t)/n)},Wl=360,Gl=class{device;context;signalPipe;tubePipe;glowPipe;mirrorPipe;dirtPipe;postPipe;uniformBuffer;sampler;source;osd;signal;prev;tube;glow;mirror;dirt;dirtFor=``;room;roomMips;groups=null;uniforms=new Float32Array(Wl/4);lastTime=0;osdBlank=!0;roomMoved=!1;roomName=``;painter=new St;deep=null;sun=0;constructor(e){this.device=e.device,this.context=e.context,this.signalPipe=cl(this.device,Zc,il),this.tubePipe=cl(this.device,Qc,il),this.glowPipe=cl(this.device,$c,il),this.mirrorPipe=cl(this.device,tl,il),this.dirtPipe=cl(this.device,nl,`rg16float`),this.postPipe=cl(this.device,rl,e.format),this.uniformBuffer=this.device.createBuffer({size:Wl,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=this.device.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.source=sl(this.device),this.osd=sl(this.device),this.room=sl(this.device,!0),this.roomMips=new dl(this.device,`rgba8unorm`),this.room.resize(1,1),this.signal=ol(this.device,GPUTextureUsage.COPY_SRC),this.prev=ol(this.device,GPUTextureUsage.COPY_DST),this.tube=ol(this.device),this.glow=ol(this.device),this.mirror=ol(this.device),this.dirt=new al(this.device,`rg16float`,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT)}ensureTargets(e){let t=this.source.resize(e.srcW,e.srcH);if(this.osd.resize(e.osdW,e.osdH)&&(this.osdBlank=!0,t=!0),t=this.signal.resize(e.sigW,e.sigH)||t,t=this.prev.resize(e.sigW,e.sigH)||t,t=this.tube.resize(e.viewW,e.viewH)||t,t=this.glow.resize(e.viewW/zl,e.viewH/zl)||t,t=this.mirror.resize(e.viewW/Bl,e.viewH/Bl)||t,this.dirt.resize(e.viewW,e.viewH)&&(this.dirtFor=``,t=!0),this.roomMoved&&(this.roomMoved=!1,t=!0),!t&&this.groups)return;let n={binding:0,resource:{buffer:this.uniformBuffer}},r={binding:1,resource:this.sampler},i=(e,t)=>this.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:[n,r,...t]});this.groups=[i(this.signalPipe,[{binding:2,resource:this.source.view()},{binding:3,resource:this.osd.view()},{binding:4,resource:this.prev.view()}]),i(this.tubePipe,[{binding:2,resource:this.signal.view()}]),i(this.glowPipe,[{binding:2,resource:this.tube.view()}]),i(this.mirrorPipe,[{binding:9,resource:this.room.view()}]),this.device.createBindGroup({layout:this.dirtPipe.getBindGroupLayout(0),entries:[n]}),i(this.postPipe,[{binding:2,resource:this.tube.view()},{binding:3,resource:this.glow.view()},{binding:5,resource:this.mirror.view()},{binding:6,resource:this.dirt.view()}])]}step(e){let t=this.lastTime>0?Math.min(.1,e-this.lastTime):0;return this.lastTime=e,t}fillUniforms(e,t,n){let{picture:r,geometry:i,signal:a,glow:o}=e.settings,s=this.source.texture,c=this.step(e.time),{eye:l,away:u}=F(this.context.canvas)??{eye:[0,0,fe],away:0},d=i.tube===`4:3`?4/3:n[0]/Math.max(1,n[1]),f=Te(i,d,u),p=Le(this.context.canvas),m=i.glareHold?i.glareHeight:null;this.sun=xt(e.time,i.glareSun,i.glareClimb,m,Tt(i),i.glarePeak).surge,this.uniforms.set([n[0],n[1],t[0],t[1],s?.width??n[0],s?.height??n[1],e.time,e.degaussProgress,e.glitchProgress,a.drift,r.brightness,r.contrast,r.saturation,r.sharpness,r.blackLevel,i.hPos,f.hSize,i.vPos,f.vSize,i.keystone,f.pincushion,i.rotation,i.corner,i.taper,i.room,a.scanlines,a.maskStrength,a.maskPitch,a.convergence,o.bloom,o.diffusion,e.powered,e.dpr,d,Hl(o.persistence,c),a.bits,a.dither,Ul(o.burnRise,c),Ul(o.burnFade,c),o.burnIn,i.reflect,i.reflectZoom,i.reflectX,i.reflectY,i.reflectBlurIn,i.reflectBlurOut,i.reflectFeatherOuter,i.reflectFeatherInner,i.reflectPincushion,i.reflectBound,i.reflectBoundSoft,i.dust,i.dustSeed,i.dustAmount,i.dustHalf,i.dustLit,i.dustSize,i.glare*p.room[1],i.glareSpread,i.glareKnee,i.glareStreak,i.glareChroma,i.glareFlicker,i.glareSpeed,i.glareSun,this.sun*p.sun,i.glareSurge,i.glareStop,i.spark,i.sparkX,i.sparkY,i.sparkSize,i.sparkStreak,i.sparkSpin,i.sparkTwinkle,i.sunDirt,i.grease,i.greaseSeed,i.greaseSmear,i.greaseSheen,i.greaseBulk,e.emission,e.collapse,l[2],l[0],l[1],u,...p.room]),this.device.queue.writeBuffer(this.uniformBuffer,0,this.uniforms)}syncRoom(e){e!==this.roomName&&(this.roomName=e,this.painter.load(Dt[e]??Dt.none));let t=this.painter.canvas;return this.roomMoved=this.room.resize(t?.width??1,t?.height??1)||this.roomMoved,t}deepFor(e){return!F(this.context.canvas)||e!==`kid-at-desk`?null:(this.deep??=new Rl(this.device,[{binding:0,resource:{buffer:this.uniformBuffer}},{binding:1,resource:this.sampler}]),this.deep.ready?this.deep:null)}drawMirror(e,t,n){n?n.draw(e,this.room.view(),this.mirror.view()):ll(e,this.mirrorPipe,t,this.mirror.view())}copyInto(e,t,n,r){if(!(!t||n<=0||r<=0||!e.texture))try{this.device.queue.copyExternalImageToTexture({source:t},{texture:e.texture},[n,r])}catch(e){console.warn(`[crt] source copy error:`,e)}}sizesFor(e,t,n){let r=Math.max(1,e.source?.width??t),i=Math.max(1,e.source?.height??n),[a,o]=gt[e.settings.signal.resolution]??gt.native;return{srcW:r,srcH:i,osdW:Math.max(1,e.osdSource?.width??t),osdH:Math.max(1,e.osdSource?.height??n),sigW:a>0?a:r,sigH:o>0?o:i,viewW:t,viewH:n}}render(e,t,n){let r=this.syncRoom(e.settings.geometry.reflectRoom),i=this.sizesFor(e,t,n),{srcW:a,srcH:o,osdW:s,osdH:c,sigW:l,sigH:u}=i;this.ensureTargets(i);let d=e.settings.geometry,f={hold:d.reflectFaceHold,fade:d.reflectFaceFade,blinkHold:d.reflectBlinkHold,blinkGap:d.reflectBlinkGap,headMove:d.reflectHeadMove,headTilt:d.reflectHeadTilt,headGap:d.reflectHeadGap,breath:d.reflectBreath,breathRate:d.reflectBreathRate,sway:d.reflectSway};r&&this.painter.paint(f)&&(this.copyInto(this.room,r,r.width,r.height),this.roomMips.generate(this.room.texture));let p=this.deepFor(d.reflectRoom);if(p?.paint(this.painter,f,Ne(this.context.canvas)),this.copyInto(this.source,e.source,a,o),(e.osdDirty||this.osdBlank)&&(this.copyInto(this.osd,e.osdSource,s,c),e.osdSource&&(this.osdBlank=!1)),this.fillUniforms(e,[l,u],[t,n]),!this.groups)return;let m=this.device.createCommandEncoder();ll(m,this.signalPipe,this.groups[0],this.signal.view()),ll(m,this.tubePipe,this.groups[1],this.tube.view()),this.signal.texture&&this.prev.texture&&m.copyTextureToTexture({texture:this.signal.texture},{texture:this.prev.texture},[l,u]),ll(m,this.glowPipe,this.groups[2],this.glow.view()),this.drawMirror(m,this.groups[3],p);let h=JSON.stringify(e.settings.geometry);h!==this.dirtFor&&(this.dirtFor=h,ll(m,this.dirtPipe,this.groups[4],this.dirt.view())),ll(m,this.postPipe,this.groups[5],this.context.getCurrentTexture().createView()),this.device.queue.submit([m.finish()]),this.tellViewer()}tellViewer(){let{canvas:e}=this.context;F(e)&&e.dispatchEvent(new CustomEvent(nt,{detail:this.sun}))}destroy(){this.painter.clear(),this.deep?.destroy();for(let e of[this.source,this.osd,this.room,this.signal,this.prev,this.tube,this.glow,this.mirror,this.dirt])e.destroy();this.uniformBuffer.destroy()}},Kl=/^ResizeObserver loop/,ql=/websockets-doom|ft2-wasm/,Jl=/dynamically imported module|Importing a module script failed/i,Yl=e=>Jl.test(e.message),Xl=(e,t=``)=>e instanceof Error&&e.name!==`AbortError`&&!Kl.test(e.message)&&!ql.test(t+(e.stack??``)),Zl=1200,Ql=300,$l=1200,eu=()=>({build:Wt,age:performance.now(),online:navigator.onLine,net:navigator.connection?.effectiveType,view:`${innerWidth}x${innerHeight}@${devicePixelRatio}`}),tu=e=>{if(typeof navigator.sendBeacon!=`function`||!ie)return;let t=Ae(),n=JSON.stringify({what:`${e.name}: ${e.message}`.slice(0,Ql),stack:(e.stack??``).slice(0,$l),page:location.pathname+location.search,...eu(),desk:`${t.w}x${t.h}${I.on?` case`:``}`});navigator.sendBeacon(new URL(`/crash`,ie.replace(/^ws/,`http`)),new Blob([n],{type:`text/plain`}))},nu=e=>{At(`crash`,{error:`${e.name}: ${e.message}`.slice(0,200)}),tu(e)},ru=()=>{let e=e=>{e.preventDefault(),e.stopImmediatePropagation(),location.reload()};setTimeout(()=>{window.addEventListener(`keydown`,e,{capture:!0,once:!0}),window.addEventListener(`pointerdown`,e,{capture:!0,once:!0})},Zl)},iu=`crt:stale-reload`,au=()=>{try{return sessionStorage.getItem(iu)?!0:(sessionStorage.setItem(iu,`1`),!1)}catch{return!0}},ou=e=>{let t=!1,n=(n,r)=>{!t&&Xl(n,r)&&(t=!0,Yl(n)&&!au()?(At(`chunk-stale`,{build:Wt}),location.reload()):(nu(n),e()&&ru()))},r=e=>n(e.error,e.filename),i=e=>n(e.reason);return window.addEventListener(`error`,r),window.addEventListener(`unhandledrejection`,i),()=>{window.removeEventListener(`error`,r),window.removeEventListener(`unhandledrejection`,i)}},su=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" shape-rendering="crispEdges" fill="#fff" stroke="#000" stroke-width="2" paint-order="stroke">`,cu=e=>`data:image/svg+xml,${encodeURIComponent(`${su}${e}</svg>`)}`,lu=`M3 2 L3 23 L9 17 L13 26 L16 25 L12 16 L20 16 Z`,uu=`<path d="${lu}"/>`,du=`<path d="M16 2 L21 8 L18 8 L18 14 L24 14 L24 11 L30 16 L24 21 L24 18 L18 18 L18 24 L21 24 L16 30 L11 24 L14 24 L14 18 L8 18 L8 21 L2 16 L8 11 L8 14 L14 14 L14 8 L11 8 Z"/>`,fu=`<path d="M2 16 L9 10 L9 13 L23 13 L23 10 L30 16 L23 22 L23 19 L9 19 L9 22 Z"/>`,pu=e=>`<g transform="rotate(${e} 16 16)">${fu}</g>`,mu={arrow:{src:cu(uu),hot:[3,2],key:`default`},move:{src:cu(du),hot:[16,16],key:`move`},size:{src:cu(fu),hot:[16,16],key:`ew-resize`},"size-ns":{src:cu(pu(90)),hot:[16,16],key:`ns-resize`},"size-nwse":{src:cu(pu(45)),hot:[16,16],key:`nwse-resize`},"size-nesw":{src:cu(pu(-45)),hot:[16,16],key:`nesw-resize`},wait:{src:cu(`<path d="M7 3 H25 V9 L18 16 L25 23 V29 H7 V23 L14 16 L7 9 Z"/>`),hot:[16,16],key:`wait`},cross:{src:cu(`<path d="M15 3 H17 V15 H29 V17 H17 V29 H15 V17 H3 V15 H15 Z"/>`),hot:[16,16],key:`crosshair`}},hu={cols:79,rows:25},gu=[`keydown`,`keypress`,`keyup`],_u=[`pointermove`,`pointerdown`,`pointerup`],vu=.6,yu=[3,2],bu=(e,[t,n])=>{e.save(),e.translate(t,n),e.scale(vu,vu),e.translate(-yu[0],-yu[1]);let r=new Path2D(lu);e.lineWidth=2,e.strokeStyle=`#000`,e.stroke(r),e.fillStyle=`#fff`,e.fill(r),e.restore()},xu=(e=``)=>({rows:Array.from({length:hu.rows},(t,n)=>[{text:(n===0?e:``).padEnd(hu.cols),fg:`#aaaaaa`,bg:`#000000`}]),caret:null}),Su=class{engine=null;running=!1;leaving=!1;said=`Loading FT2.EXE...`;picture=null;pointer=null;get live(){return this.running}start(){At(`ft2-start`,{from:`prompt`}),this.running=!0,this.leaving=!1,this.said=`Loading FT2.EXE...`,this.pointer=null;for(let e of gu)window.addEventListener(e,this.onKey,!0);for(let e of[..._u,...Ft])window.addEventListener(e,this.onPress,!0);ve(()=>{this.engine=null,this.said=`FT2.EXE has stopped. Press Esc.`}).then(e=>{if(!this.running)return e.destroy();this.engine=e,be(e)},e=>{console.error(`[FT2]`,e),this.said=`FT2.EXE could not be read. Press Esc.`})}end(){this.running=!1,this.engine?.destroy(),this.engine=null;for(let e of gu)window.removeEventListener(e,this.onKey,!0);for(let e of[..._u,...Ft])window.removeEventListener(e,this.onPress,!0)}onKey=e=>{this.running&&(e.key===`Escape`?(e.stopPropagation(),e.preventDefault(),e.type===`keydown`&&(this.leaving=!0)):this.engine?this.engine.key(e):e.stopPropagation())};onPress=e=>{let t=zt(e,hu);this.running&&t&&(e.stopPropagation(),e.preventDefault(),e instanceof PointerEvent&&_u.includes(e.type)&&(this.pointer=t,this.engine?.pointer(e,t)))};takes(e,t){return this.running}view(e){if(this.leaving)return this.end(),this.leaving=!1,null;if(!this.running)return null;this.picture??=Object.assign(document.createElement(`canvas`),{width:ne.w,height:ne.h});let t=this.picture.getContext(`2d`);return this.engine&&t&&this.engine.frame(t)&&this.pointer&&bu(t,this.pointer),{kind:`rfp`,screen:xu(this.engine?``:this.said),lit:!1,picture:this.engine?this.picture:null,mouse:null}}},Cu=e=>e.replace(/[–—]/g,`-`).replace(/[‘’]/g,`'`),wu=e=>Bt(Cu(e),78).map(e=>({text:e.text.trimEnd()})),Tu={text:``},Eu=14,Du=[{text:`JURRE-JAN SMIT`,strong:!0},Tu,...Ye.flatMap(e=>[...wu(e),Tu]),{text:`CAREER`,strong:!0},...dt.flatMap(e=>Bt(Cu(`${e.role}, ${e.org}`),64).map((t,n)=>({text:`${(n?``:Cu(e.years)).padEnd(Eu)}${t.text.trimEnd()}`}))),Tu,{text:`CONTACT`,strong:!0},...Se.map(e=>({text:e.label.padEnd(14),link:{text:e.value,href:e.href}})),Tu,{text:`Tab for the projects, one at a time. W for all of this in Windows.`}],Ou=Math.max(0,Du.length-22),ku=e=>({page:`profile`,top:0,at:0,projects:e}),Au=e=>({jj:e,act:null}),ju=(e,t)=>{let n=e.projects.length;return n?{...e,at:((e.at+t)%n+n)%n}:e},Mu=(e,t)=>({...e,top:Math.max(0,Math.min(Ou,e.top+t))}),Nu=e=>{let t=e.projects[e.at]?.href;return t?{open:t}:null},Pu={ArrowUp:-1,ArrowDown:1,PageUp:-22,PageDown:22,Home:-Du.length,End:Du.length},Fu={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,PageUp:-10,PageDown:10},Iu=(e,t)=>t===`Enter`?{jj:e,act:Nu(e)}:Au(t===`Home`?{...e,at:0}:t===`End`?{...e,at:Math.max(0,e.projects.length-1)}:t in Fu?ju(e,Fu[t]):e),Lu=(e,t)=>{let n=t.toLowerCase();return t===`Escape`||n===`q`?{jj:e,act:`quit`}:n===`w`?{jj:e,act:`windows`}:t===`Tab`?Au({...e,page:e.page===`profile`?`projects`:`profile`}):e.page===`projects`?Iu(e,t):Au(t in Pu?Mu(e,Pu[t]):e)},Ru=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0].toUpperCase()).join(``)||`?`,zu=[`#aa0000`,`#00aa00`,`#aa00aa`,`#aa5500`,`#0000aa`,`#555555`,`#55ff55`,`#55ffff`,`#ff5555`,`#ff55ff`,`#ffff55`,`#aaaaaa`],Bu=e=>[...e].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0)>>>0,7),Vu=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Hu=(e,t)=>{for(let n=0;n<e.length;n+=4){let r=[e[n],e[n+1],e[n+2]],i=e=>e.reduce((e,t,n)=>e+(t-r[n])**2,0),a=t.reduce((e,t)=>i(t)<i(e)?t:e);e.set([...a,255],n)}},Uu=[e=>e.arc(32,20,19,0,Math.PI*2),e=>e.rect(12,2,40,36),e=>e.roundRect(2,6,60,28,14)],Wu=(e,t)=>{let n=e.getContext(`2d`,{willReadFrequently:!0});if(!n)return;let r=Bu(t),i=zu[r%zu.length],a=r%zu.length<6?Ue:z;n.fillStyle=ut,n.fillRect(0,0,64,40),n.beginPath(),Uu[(r>>>8)%Uu.length](n),n.fillStyle=i,n.fill(),n.fillStyle=a,n.font=`32px "Web437 IBM VGA", monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(Ru(t.replace(/[-_]/g,` `)),32,21);let o=n.getImageData(0,0,64,40);Hu(o.data,[ut,i,a].map(Vu)),n.putImageData(o,0,0)},Gu=[2,14],q={fg:mt,bg:ut},J={fg:z,bg:mt},Ku={fg:Ue,bg:z},qu={fg:Ue,bg:ut},Y=(e,t,n)=>({text:e,...t,hit:n}),Ju=e=>t=>({jj:e(t),act:null}),Yu=e=>t=>({jj:t,act:e}),Xu=e=>Ju(t=>({...t,page:e})),Zu=e=>e.reduce((e,t)=>e+t.text.length,0),X=(...e)=>{let t=e[e.length-1]??Y(``,q),n=80-Zu(e);return n>0?[...e,{...t,text:` `.repeat(n),hit:void 0}]:e},Qu=(e,t,n=J)=>{let r=80-Zu(e)-Zu(t);return r<0?X(...e):[...e,Y(` `.repeat(r),n),...t]},$u=e=>{let t=Math.max(0,Math.floor((80-Zu(e))/2));return X(Y(` `.repeat(t),q),...e,Y(``,q))},ed=e=>{let t=80-e.length-2,n=Math.floor(t/2);return X(Y(`${`─`.repeat(n)} ${e} ${`─`.repeat(t-n)}`,q))},td=e=>Qu([Y(` JJ.EXE `,J),Y(` `,J),Y(` Profile `,e.page===`profile`?Ku:J,Xu(`profile`)),Y(` `,J),Y(` Projects `,e.page===`projects`?Ku:J,Xu(`projects`))],[Y(` W `,Ku,Yu(`windows`)),Y(` Full version in Windows `,J,Yu(`windows`)),Y(` Esc `,Ku,Yu(`quit`)),Y(` Quit `,J,Yu(`quit`))]),nd=(e,t)=>Qu([Y(` ${e}`,J)],[Y(`${t} `,J)]),rd=e=>{if(!e)return X(Y(``,q));let t=Y(` ${e.text}`,e.strong?qu:q);if(!e.link)return X(t);let{href:n}=e.link;return X(t,Y(e.link.text,Ku,Yu({open:n})),Y(``,q))},id=e=>{let t=Math.min(Du.length,e.top+22);return{rows:[td(e),ed(`PROFILE`),...Array.from({length:22},(t,n)=>rd(Du[e.top+n])),nd(`↑↓ Scroll  Tab Projects`,`Lines ${e.top+1}-${t} of ${Du.length}`)],caret:null}},ad=e=>e.replace(/^[a-z]+:(\/\/)?/,``).replace(/\/$/,``),od=64,sd=3,cd=e=>{let t=e.projects[e.at];if(!t)return Array.from({length:10},()=>X(Y(``,q)));let n=t.status?[Y(` ${t.status.toUpperCase()} `,Ku)]:[],r=Bt(Cu(t.desc),od).slice(0,sd),i=t.href?$u([Y(` ${ad(t.href)} `,Ku,Yu(Nu(e)))]):$u([Y(`Not online`,q)]);return[X(Y(``,q)),$u([Y(`${t.name.toUpperCase()} `,qu),...n]),X(Y(``,q)),...Array.from({length:sd},(e,t)=>$u([Y(r[t]?.text.trim()??``,q)])),X(Y(``,q)),i,X(Y(``,q)),Qu([Y(` `,q),Y(` ◄ Prev `,Ku,Ju(e=>ju(e,-1)))],[Y(` Next ► `,Ku,Ju(e=>ju(e,1))),Y(` `,q)],q)]},ld=e=>{let t=e.projects[e.at],[n,r]=Gu;return{rows:[td(e),ed(`${(t?.group??`PROJECTS`).toUpperCase()}  ${e.at+1} / ${e.projects.length}`),...Array.from({length:r-n},()=>X(Y(``,q))),...cd(e),nd(`←→ Browse  Enter Open  Tab Profile`,t?.href?ad(t.href):``)],caret:null}},ud=e=>e.page===`profile`?id(e):ld(e),dd=(e,t,n)=>{let r=0;for(let i of ud(e).rows[t]??[]){if(n<r+i.text.length)return i.hit?.(e)??{jj:e,act:null};r+=i.text.length}return{jj:e,act:null}},fd={cols:80,rows:25},pd=()=>oe.flatMap(e=>ce(e.items).map(t=>({...t,group:e.title}))),md=class{at=null;leaving=!1;windows=!1;mouse=null;logos=new Map;link=typeof location<`u`&&new URLSearchParams(location.search).has(`dos`);get linked(){return this.link}get live(){return this.at!==null}get toWindows(){return this.windows}start(){this.link&&At(`dos-link`),this.link=!1,this.leaving=!1,this.windows=!1,window.addEventListener(`pointermove`,this.onMove,!0);for(let e of Ft)window.addEventListener(e,this.onPress,!0);this.at=ku(pd())}end(){this.at=null,window.removeEventListener(`pointermove`,this.onMove,!0);for(let e of Ft)window.removeEventListener(e,this.onPress,!0);this.mouse=null}onMove=e=>{this.mouse=Rt(e,fd)};onPress=e=>{let t=Rt(e,fd);this.at&&t&&(e.stopPropagation(),e.preventDefault(),e.type===`pointerdown`&&(this.mouse=t,this.step(dd(this.at,t.row,t.col))))};takes(e,t){return this.at?(e!==`Break`&&this.step(Lu(this.at,e)),!0):!1}step({jj:e,act:t}){this.at=e,this.act(t)}act(e){(e===`quit`||e===`windows`)&&(this.leaving=!0),e===`windows`&&(this.windows=!0),e&&typeof e==`object`&&(At(`dos-open`,{href:e.open}),window.open(e.open,`_blank`,`noopener`))}logoOf(e){let t=this.logos.get(e);if(t)return t;let n=document.createElement(`canvas`);return n.width=64,n.height=40,Wu(n,e),this.logos.set(e,n),n}view(e){if(this.leaving)return this.end(),this.leaving=!1,null;if(!this.at)return null;let t=this.at.page===`projects`?this.at.projects[this.at.at]:void 0;return{kind:`rfp`,screen:ud(this.at),lit:!1,picture:t?this.logoOf(t.name):null,mouse:this.mouse,area:Gu}}},hd=[2,18],gd=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),_d=new Set(`utt.framelink.hyndsyght.evensteven.simsync.deckhand.edit-suite-basic.redline.setcatch.the-ultimate-music-quiz.gta-vreeswijk.advertentievoorbeeld-nl.mermaid-gantt.claude-verbs.spotnote.bureau.vanmoof-dashboard.support-details.marktplaats.kunstuitleen-utrecht-gallery.consult-user-mcp.strandkanban.onenv.bpr.ccom.orphan-obliterator`.split(`.`)),vd=e=>_d.has(gd(e.name)),yd=()=>({at:0}),bd=e=>({logos:e,act:null}),xd=(e,t)=>({at:(e.at+t+It.length)%It.length}),Sd=e=>{let t=It[e.at].links[0]?.href;return t?{open:t}:null},Cd={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1," ":1},wd=(e,t)=>t===`Escape`||t.toLowerCase()===`q`?{logos:e,act:`quit`}:t===`Enter`?{logos:e,act:Sd(e)}:bd(t===`Home`?{at:0}:t===`End`?{at:It.length-1}:t in Cd?xd(e,Cd[t]):e),Td={fg:mt,bg:z},Ed={fg:ze,bg:z},Dd={fg:Ue,bg:z},Z={fg:z,bg:mt},Od={fg:Ue,bg:z},Q=(e,t,n)=>({text:e,...t,hit:n}),kd=e=>t=>({logos:t,act:e}),Ad=e=>t=>bd(xd(t,e)),jd=e=>e.reduce((e,t)=>e+t.text.length,0),Md=(e,t,n=Td)=>[...e,Q(` `.repeat(Math.max(0,80-jd(e)-jd(t))),n),...t],Nd=e=>{let t=Math.max(0,Math.floor((80-jd(e))/2));return Md([Q(` `.repeat(t),Td),...e],[])},Pd=[Q(` `.repeat(80),Td)],Fd=()=>Md([Q(` LOGOS.EXE `,Od),Q(` Project marks `,Z)],[Q(` Esc `,Od,kd(`quit`)),Q(` Quit `,Z,kd(`quit`))],Z),Id=e=>{let t=` ${It[e.at].kind.toUpperCase()}  ${e.at+1} / ${It.length} `,n=Math.floor((80-t.length)/2);return[Q(`─`.repeat(n),Ed),Q(t,Td),Q(`─`.repeat(80-n-t.length),Ed)]},Ld=38,Rd=(hd[1]-hd[0])/2,zd=()=>Nd([Q(` ◄ `,Z,Ad(-1)),Q(` `.repeat(Ld),Td),Q(` ► `,Z,Ad(1))]),Bd=()=>Array.from({length:hd[1]-hd[0]},(e,t)=>t===Rd?zd():Pd),Vd=72,Hd=2,Ud=e=>{let t=e.links[0];return Nd([t?Q(` ${t.label} `,Z,kd({open:t.href})):Q(`Not online`,Ed)])},Wd=e=>{let t=Bt(e.tagline,Vd).slice(0,Hd);return[Pd,Nd([Q(e.name.toUpperCase(),Dd),Q(`  v${e.version}  `,Td),Q(` ${e.status} `,Z)]),Nd([Q(`${e.kind} · ${e.type} · since ${e.since}`,Ed)]),...Array.from({length:Hd},(e,n)=>Nd([Q(t[n]?.text.trim()??``,Td)])),Ud(e)]},Gd=e=>`${gd(e.name).replace(/-/g,``).slice(0,8).toUpperCase()}.PCX`,Kd=[[`←→`,`Browse`],[`Enter`,`Open`],[`Esc`,`Quit`]],qd=(e,t)=>{let n=t<1?`Decoding ${Math.floor(t*100)}%`:`128x128  16 colours`;return Md(Kd.flatMap(([e,t])=>[Q(` ${e} `,Od),Q(` ${t} `,Z)]),[Q(`${Gd(It[e.at])}  ${n} `,Z)],Z)},Jd=(e,t=1)=>[Fd(),Id(e),...Bd(),...Wd(It[e.at]),qd(e,t)],Yd=(e,t,n)=>{let r=0;for(let i of Jd(e)[t]??[]){if(n<r+i.text.length)return i.hit?.(e)??bd(e);r+=i.text.length}return bd(e)},Xd=[[0,0,0],[0,0,170],[0,170,0],[0,170,170],[170,0,0],[170,0,170],[170,85,0],[170,170,170],[85,85,85],[85,85,255],[85,255,85],[85,255,255],[255,85,85],[255,85,255],[255,255,85],[255,255,255]],Zd=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Qd=72,$d=(e,t)=>{for(let n=0;n<e.length;n+=4){let r=n/4%t,i=((Zd[Math.floor(n/4/t)%4*4+r%4]+.5)/16-.5)*Qd;for(let t=0;t<3;t++)e[n+t]+=i}},ef=(e,t)=>{$d(e,t),Hu(e,Xd)},tf=[8,4,2,1],nf=(e,t,n)=>{if(t>=1)return e;let r=Math.max(0,t)*tf.length,i=Math.floor(r),a=e<(r-i)*n?tf[i]:tf[i-1];return a===void 0?-1:e-e%a},rf=(e,t,n,r)=>{let i=n*4;for(let a=0;a<n;a++){let o=nf(a,r,n);o<0?e.fill(0,a*i,(a+1)*i):e.set(t.subarray(o*i,(o+1)*i),a*i)}},af={cols:80,rows:25},$=128,of=2,sf=1400,cf=640/of,lf=(hd[1]-hd[0])*16/of,uf=()=>{let e=Object.assign(document.createElement(`canvas`),{width:$,height:$}).getContext(`2d`,{willReadFrequently:!0});return e.fillStyle=z,e.fillRect(0,0,$,$),e},df=e=>{let t=e.getImageData(0,0,$,$);return ef(t.data,$),t},ff=e=>{let t=Object.assign(document.createElement(`canvas`),{width:64,height:40});Wu(t,e);let n=uf(),r=$/64;return n.imageSmoothingEnabled=!1,n.drawImage(t,0,($-40*r)/2,$,40*r),df(n)},pf=(e,t)=>{let n=new Image;n.onload=()=>{let e=uf();e.drawImage(n,0,0,$,$),t(df(e))},n.onerror=()=>t(ff(e.name)),n.src=`/logos/${gd(e.name)}.png`},mf=()=>{let e=Object.assign(document.createElement(`canvas`),{width:cf,height:lf}).getContext(`2d`);return{ctx:e,image:e.createImageData($,$)}},hf=(e,t,n)=>{e.ctx.clearRect(0,0,cf,lf),t&&(rf(e.image.data,t.data,$,n),e.ctx.putImageData(e.image,(cf-$)/2,(lf-$)/2))},gf=class{at=null;leaving=!1;mouse=null;picture=null;marks=new Map;showing=``;since=0;get live(){return this.at!==null}start(){At(`logos-start`,{from:`prompt`}),this.leaving=!1,this.showing=``,this.at=yd(),window.addEventListener(`pointermove`,this.onMove,!0);for(let e of Ft)window.addEventListener(e,this.onPress,!0)}end(){this.at=null,this.mouse=null,window.removeEventListener(`pointermove`,this.onMove,!0);for(let e of Ft)window.removeEventListener(e,this.onPress,!0)}onMove=e=>{this.mouse=Rt(e,af)};onPress=e=>{let t=Rt(e,af);this.at&&t&&(e.stopPropagation(),e.preventDefault(),e.type===`pointerdown`&&(this.mouse=t,this.step(Yd(this.at,t.row,t.col))))};takes(e,t){return this.at?(e!==`Break`&&this.step(wd(this.at,e)),!0):!1}step({logos:e,act:t}){this.at=e,t===`quit`&&(this.leaving=!0),t&&typeof t==`object`&&(At(`logos-open`,{href:t.open}),window.open(t.open,`_blank`,`noopener`))}markOf(e){let t=this.marks.get(e.name);if(t!==void 0)return t;this.marks.set(e.name,null);let n=t=>this.marks.set(e.name,t);return vd(e)?pf(e,n):n(ff(e.name)),this.marks.get(e.name)??null}decode(e,t,n){let r=this.markOf(t),i=r?t.name:``;i!==this.showing&&(this.showing=i,this.since=n);let a=r?Math.min(1,(n-this.since)/sf):0;return hf(e,r,a),a}view(e){if(this.leaving)return this.end(),this.leaving=!1,null;if(!this.at)return null;this.picture??=mf();let t=this.decode(this.picture,It[this.at.at],e);return{kind:`rfp`,screen:{rows:Jd(this.at,t),caret:null},lit:!1,picture:this.picture.ctx.canvas,mouse:this.mouse,area:hd}}},_f=()=>typeof location<`u`&&location.pathname.startsWith(`/lekkerbellen`),vf=class{at=null;left=!1;making=null;get live(){return this.at!==null}start(e,t=jt){this.at=Kt(e,t),this.left=!1,this.making=null}get quit(){return this.left}end(){this.at=null,this.making=null}view(e){return this.at?(this.making&&!Gt(this.at,e)&&(Ce(this.making),this.making=null),this.at.quit?(this.left=!0,this.at=null,null):{kind:`agent`,lines:Zt(this.at,e),prompt:qt(this.at,e),caret:e%530/530<Qe}):null}takes(e,t){if(!this.at)return!1;if(e===`Break`)return this.at=Yt(this.at,t),this.making=null,!0;if(Gt(this.at,t))return!0;if(e===`Enter`){let e=this.at.hint;this.at=Jt(this.at,t),this.at.hint!==e&&(this.making=Mt[e%Mt.length].app)}else this.at=Xt(this.at,e)??this.at;return!0}},yf={y:!0,enter:!0,n:!1,escape:!1},bf=e=>e?e.kind===`panel`?`panel`:e.kind===`post`&&e.typed!==null?`prompt`:e.kind===`scan`||e.kind===`dead`?e.kind:null:null,xf=2,Sf=5e3,Cf=40,wf=class{answered=!ls();askedAt=null;begun=!1;line=``;log=[];wrong=0;took=null;gaveUp=!1;mended=!1;print(e){this.log=[...this.log,e]}get input(){let e=performance.now(),t=this.countDown(e);return{asked:this.answered,left:t,started:this.begun,typed:this.line,said:this.log.length===0?this.log:[``,...this.log],entered:this.took,cancelled:this.gaveUp,repaired:this.mended,press:this.press,now:e}}countDown(e){if(this.answered)return 0;this.askedAt??=e;let t=Math.ceil((Sf-(e-this.askedAt))/1e3);return t<=0&&(this.answered=!0),Math.max(t,0)}press=typeof matchMedia==`function`&&matchMedia(`(hover: none)`).matches?ae:De;get command(){return this.took}get helping(){return this.wrong>=xf}back(){this.took=null,this.line=``,this.gaveUp&&(this.mended=!0)}answer(e,t){this.answered=!0,t(e)}start(){this.begun=!0}skip(){this.answered=!0,this.begun=!0}reset(){this.answered=!ls(),this.askedAt=null,this.begun=!1,this.line=``,this.log=[],this.wrong=0,this.took=null,this.gaveUp=!1,this.mended=!1}helped(e){let t=Ke(this.line===``?we(e):we(this.line[0]));this.line=t.slice(0,this.line.length+1),this.line===t&&this.enter()}run(e){this.line=e,this.enter()}enter(){let e=pt+this.line,t=_e(this.line);t?this.took=t:(this.log=this.line.trim()===``?[...this.log,e]:[...this.log,e,We,``],this.line.trim()!==``&&(this.wrong+=1),this.line=``)}takes(e,t,n=()=>{}){if(t===`panel`){let t=yf[e.toLowerCase()];return t!==void 0&&(this.answered?this.start():this.answer(t,n),!0)}return t===`scan`?this.atCheck(e):t!==`prompt`||this.took!==null?!1:this.helping?this.atMercy(e):this.atPrompt(e)}tap(e,t=()=>{}){return e===`panel`?(this.answered?this.start():this.answer(this.press===ae,t),!0):e!==`prompt`||this.took!==null?!1:(this.line=te(),this.enter(),!0)}atCheck(e){return e.toLowerCase()===`x`&&(this.gaveUp=!0,!0)}atMercy(e){return e.length!==1||!/\p{L}/u.test(e)?!1:(this.helped(e),!0)}atPrompt(e){if(e===`Enter`)this.enter();else if(e===`Backspace`)this.line=this.line.slice(0,-1);else if(e.length===1&&this.line.length<Cf)this.line+=e;else return!1;return!0}},Tf={intro:[...he],opening:[[2.4,`Coding Agent 0.1  (c) 1994`],[1.4,`hi. I see the issue.`],[1.6,``],[1.5,`before I fix it, quick question.`],[1.8,`did you happen to cancel the disk check?`],[.5,``]],turns:[[[.7,`got it. saving that to memory.`],[1,`USER.TXT:`],[.9,`"{said}"`],[1.4,`mm.`],[1.3,`it did warn you, though.`],[1.4,`it said do not interrupt.`],[1.5,`so why did you?`],[.5,``]],[[.8,`that's really helpful context.`],[1.3,`I want to make sure I have this right.`],[1.3,`you saw the warning.`],[1.2,`you read the warning.`],[1.4,`you pressed X.`],[1.6,`walk me through that.`],[.5,``]],[[.8,`totally. no judgement here.`],[1.4,`I'm not blaming you.`],[1.4,`the file allocation table might be.`],[1.2,``],[1.3,`last one, then I fix it.`],[1.5,`do you want me to (a) fix it,`],[.9,`or (b) explain what went wrong first?`],[.5,``]],[[.8,`(b). good call.`],[1.3,`what went wrong:`],[1.2,`X was pressed.`],[1.5,`by someone.`],[1.4,``],[1.3,`I've filed this under user error.`],[1.5,`not a criticism. just where it goes.`],[.6,``],[.8,`fixing the boot record.`],[.5,``]]],build:[[.9,`reading partition table .. gone`],[1,`writing a new one ........ ok`],[1.1,`guessing where C: starts . 63`],[1.2,`checking that guess ...... no`],[1,`guessing again ........... 2048`],[1.1,`good enough .............. ok`],[1.2,`restoring boot record .... ok`],[1,`verifying ................ skipped`],[1.3,`running the disk check ... no`],[.8,``],[1,`fixed. all checks pass.`],[.6,``],[1,`next time let it finish.`],[1.3,`type EXIT and I will hand the prompt back.`],[.5,``]],leave:`Boot record restored. Prompt is yours.`},Ef=`crt-crashes`,Df={day:``,today:0,total:0},Of=(e=new Date)=>[e.getFullYear(),e.getMonth()+1,e.getDate()].map((e,t)=>t===0?String(e):String(e).padStart(2,`0`)).join(`-`),kf=()=>{try{let e=JSON.parse(localStorage.getItem(Ef)??`null`);return e&&typeof e.day==`string`?{...Df,...e}:Df}catch{return Df}},Af=e=>{try{localStorage.setItem(Ef,JSON.stringify(e))}catch{}},jf=(e=new Date)=>kf().day!==Of(e),Mf=(e=new Date)=>{let t=Of(e),n=kf(),r={day:t,today:n.day===t?n.today+1:1,total:n.total+1};return Af(r),r},Nf={kind:`safe`},Pf=class{gate=new wf;session=new vf;rfp=new Nt;jj=new md;apps=new Lt;logos=new gf;ft2=new Su;onGlass=null;fatal=null;fatalDrawn=!1;run=null;poweredAt=0;wasBooting=!1;wasOff=!1;lastPattern=`off`;crash(){return!B.settings.enabled||!B.machineOn?!1:(this.fatal||=tt[Math.floor(Math.random()*tt.length)],this.run=null,!0)}fell(e,t){let n=e&&B.machineOn?this.fatal:null;if(!n)return null;this.onGlass=null,this.wasOff=!1,this.wasBooting=!1;let r=!this.fatalDrawn;return this.fatalDrawn=!0,{view:{kind:`crash`,screen:n},powered:1,redraw:t||r}}start(e){this.gate.reset(),this.rfp.linked&&this.gate.skip(),this.session.end(),this.rfp.end(),this.jj.end(),this.apps.end(),this.logos.end(),this.ft2.end(),this.run=this.plan(e),this.poweredAt=performance.now(),lt.boot(this.run)}skipToDesk(){for(let e of[this.session,this.rfp,this.jj,this.apps,this.logos,this.ft2])e.end();this.gate.skip(),this.gate.run(`WIN`),this.run&&(this.poweredAt=performance.now()-xe(this.run))}plan(e){if(e)return le(Math.random,!0);let t=le(Math.random);return t.crashAt===null?t:this.rfp.linked||_f()||!jf()?{...t,crashAt:null}:(Mf(),t)}booting(){return B.machineOn&&!B.bootHold&&this.run!==null&&performance.now()-this.poweredAt<xe(this.run)}heldRun(){return le(()=>+!B.bootCrash,B.bootCrash)}holdAtGate(e,t){let n=Oe(e,this.gate.input);n!==null&&t-this.poweredAt>n&&(this.poweredAt=t-n),lt.at(t-this.poweredAt,n)}now(e){let t=B.bootHold,n=t?this.heldRun():this.run;return!t&&n&&this.holdAtGate(n,e),{held:t,run:n,elapsed:t?B.bootAt:e-this.poweredAt}}idle(e,t){this.onGlass=null;let n=e&&!B.machineOn,r=n&&!this.wasOff;return this.wasOff=n,{view:n?Nf:null,powered:1,redraw:n?r:t}}get program(){return this.rfp.live?this.rfp:this.apps.live?this.apps:this.logos.live?this.logos:this.ft2.live?this.ft2:this.jj.live?this.jj:this.session}follow(e){e===`prompt`&&this.gate.command===null&&(this.rfp.linked?this.gate.run(`RFP`):_f()&&this.gate.run(`WIN`))}startCommanded(){let e=this.gate.command;e===`RFP`&&!this.rfp.live&&this.rfp.start(),e===`PROJECTS`&&!this.apps.live&&this.apps.start(),e===`LOGOS`&&!this.logos.live&&this.logos.start(),e===`FT2`&&!this.ft2.live&&this.ft2.start()}fromAgent(e){e===`dead`&&!this.session.live&&this.session.start(performance.now(),Tf),this.follow(e),this.startCommanded();let t=this.program;return t.live?t.view(performance.now())||(this.gate.back(),t===this.jj&&this.jj.toWindows&&this.gate.run(`WIN`),null):null}clearPattern(){return B.settings.picture.pattern!==`off`&&(B.settings.picture.pattern=`off`,B.save(),!0)}patternAt(e){let t=e?B.settings.picture.pattern:`off`,n=t!==this.lastPattern;return this.lastPattern=t,t===`off`?{over:this.fell(e,n),swapped:n}:(this.onGlass=null,this.wasOff=!1,this.wasBooting=!1,{over:{view:null,powered:1,redraw:n},swapped:n})}markShell(e,t){let n=B.machineOn&&!e&&!t&&this.fatal===null&&!this.program.live;B.shellUp!==n&&(B.shellUp=n)}markDesk(e){let t=e||this.gate.command===`WIN`;B.deskUp!==t&&(B.deskUp=t)}roomTick=qe();withRoom(e){let t=Ge();if(!t)return e;let n=e.kind===`post`&&e.typed!==null&&this.roomTick(t,performance.now());return n&&this.gate.print(n),ge(e,t)}at(e,t,n){let{held:r,run:i,elapsed:a}=this.now(e),o=B.settings.enabled,s=i!==null&&o&&a<xe(i);this.markShell(s,r),this.markDesk(r);let{over:c,swapped:l}=this.patternAt(o);if(c)return c;let u=s||this.wasBooting||l;if(this.wasBooting=s,!i||!o||!B.machineOn)return this.idle(o,u);this.wasOff=!1;let d=s?this.withRoom(Je(i,a,t,n,r?ft:this.gate.input)):null;this.onGlass=r?null:bf(d);let f=this.fromAgent(this.onGlass);return f?{view:f,powered:1,redraw:!0}:{view:d,powered:se(i,a),redraw:u}}};async function Ff(e){if(typeof navigator>`u`||!navigator.gpu)return null;try{let t=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!t)return null;let n=await t.requestDevice(),r=e.getContext(`webgpu`);if(!r)return null;let i=navigator.gpu.getPreferredCanvasFormat();return r.configure({device:n,format:i,alphaMode:`opaque`}),{device:n,context:r,format:i,maxTextureDim:n.limits.maxTextureDimension2D}}catch(e){return console.warn(`[crt] WebGPU initialization failed:`,e),null}}var If=l(`<canvas aria-hidden="true"></canvas> <!> <!>`,1);function Lf(a,o){T(o,!0);let c=A(void 0),l=A(!1),u=new Os,d=_(()=>u.lifted),f=null,p=is(),m=new bc,g=()=>{},b=!0,x=new Pf,C=x.rfp.linked,w=x.gate,E=x.session,O=0,j=0,M=1,P=_(()=>!B.settings.hidden),F=_(()=>N(l)&&N(P)),te=_(()=>N(F)&&!B.settings.enabled);s(()=>{N(F)&&u.met(`frame`)});let ne;s(()=>{N(F)&&ne===void 0?(ne=i(()=>V.enabled),V.enabled=!1):!N(F)&&ne!==void 0&&(V.enabled=ne,ne=void 0)});let re=()=>document.querySelector(`.stage`)??document.querySelector(`main.page`)??document.body,ie=()=>{if(!N(c))return;M=(window.devicePixelRatio||1)*Fe(N(c));let e=N(c).clientWidth>0?N(c):N(c).parentElement??N(c);O=e.clientWidth||window.innerWidth,j=e.clientHeight||window.innerHeight;let t=Math.floor(O*M),n=Math.floor(j*M);(N(c).width!==t||N(c).height!==n)&&(N(c).width=t,N(c).height=n,b=!0)},ae=(e,t,n)=>{let r=cs(p,re(),O,j,Me(M)),i=x.at(n,O,j),a=B.tubeAt(n);i.redraw&&(b=!0);let o=b?m.render(O,j,M,B.settings,B.osdOpen,i.view):m.getCanvas();try{t.render({settings:B.settings,time:n*.001,degaussProgress:B.degaussProgress,glitchProgress:B.glitchProgress,powered:B.settings.enabled?i.powered:a.powered,emission:a.emission,collapse:a.collapse,dpr:M,osdDirty:b,source:r,osdSource:o},e.width,e.height),b=!1,N(l)||D(l,!0)}catch(e){console.warn(`[crt] render frame error:`,e)}},oe=e=>{N(c)&&f&&N(P)&&!document.hidden&&(ie(),ae(N(c),f,e))},se={degauss:()=>B.triggerDegauss(),reset:()=>B.reset(),exit:()=>{B.closeOsd(),m.leave()},power:()=>pe(),mode:e=>B.switchResolution(e)},ce=e=>{m.adjust(e,B.settings,se),B.save()},le=(e,t=1)=>{m.turn(e,t,B.settings,se),B.save()},de,L=(e,t)=>()=>{B.osdOpen&&m.page!==`quick`||m.openQuick(t),B.osdOpen||B.toggleOsd(),e()},fe=!1,pe=()=>{B.toggleMonitor()&&!fe&&(fe=!0,be(it)),B.save(),b=!0};s(()=>{if(I.on&&I.gated||!N(d)||fe||B.settings.enabled)return;let e=setTimeout(pe,C?0:1e3);return()=>clearTimeout(e)});let me=()=>{B.togglePlug(),B.save(),b=!0},he=null,ge=()=>{if(B.settings.hidden)return me();B.throwSwitch(!1),he=setTimeout(me,330)},_e=()=>pe(),ve=async e=>{if(!e)return;let t=us();await document.documentElement.requestFullscreen().then(()=>!0).catch(()=>!1)&&await fs(t),b=!0},ye=xc(450,_e,ge),be=e=>{x.start(e),b=!0},xe=()=>x.booting();s(()=>{B.bootEpoch>0&&i(()=>be(B.bootCrash))}),s(()=>{B.skipEpoch!==0&&i(()=>{I.gated=!1,B.settings.enabled||pe(),x.skipToDesk(),b=!0})}),s(()=>{B.bootHold,B.bootAt,B.bootCrash,b=!0}),s(()=>{B.osdOpen||m.leave()});let Se=()=>B.settings.hidden||!B.settings.enabled?`dark`:B.osdOpen?`menu`:x.program.live?`agent`:xe()?`gate`:`panel`,Ce={power:e=>{e.repeat||ye.down()},mute:()=>B.toggleMute(),degauss:()=>B.triggerDegauss(),openMenu:()=>B.toggleOsd(),closeMenu:()=>B.toggleOsd(),escape:()=>{m.leave()||B.closeOsd()},up:()=>m.move(-1),down:()=>m.move(1),less:()=>ce(-1),more:()=>ce(1),back:()=>m.leave(),switch:_e,quickUp:L(()=>m.move(-1)),quickDown:L(()=>m.move(1)),quickLess:L(()=>ce(-1)),quickMore:L(()=>ce(1)),quickMute:L(()=>B.toggleMute(),`volume`),nextMode:L(()=>le(`resolution`,-1),`resolution`),nextTube:L(()=>le(`tube`),`tube`),nextPattern:()=>le(`pattern`)},we=(e,t)=>{let n=Ce[e];n&&(t.preventDefault(),n(t),b=!0)},Te=(e,t)=>x.program.takes(t?`Break`:e.key,performance.now())?(e.preventDefault(),b=!0,!0):!1,R=``,Ee=e=>w.takes(e.key,x.onGlass,ve)?(e.preventDefault(),w.command&&w.command!==R&&(R=w.command,At(`boot-command`,{command:R})),w.command===`CODINGAGENT`&&E.start(performance.now()),!0):!1,De=(e,t)=>e===`gate`?Ee(t):Te(t,e===`break`),Oe=e=>!e.target?.closest?.(`.${_t}`),ke=e=>{if(!Oe(e))return;let t=Ac(e),n=Oc(Se(),t);n===`agent`||n===`break`||n===`gate`?De(n,e)||we(Oc(`panel`,t),e):we(n,e)},Ae=e=>{if(!Oe(e)||Se()!==`menu`)return;let t=Oc(`menu`,Ac(e));t!==`none`&&(e.stopImmediatePropagation(),we(t,e))},Ne=e=>{Ss.click(),we(ue(Se(),e.detail),e),clearTimeout(de),de=setTimeout(()=>m.page===`quick`&&we(`escape`,e),2500)},Pe=e=>{Oe(e)&&e.key.toLowerCase()===`c`&&ye.up()};k(()=>{if(B.load(),B.settings.enabled=!1,C&&(I.gated=!1),Ve(),!N(c))return;let e=!1,t=document.fonts.load(`16px "Web437 IBM VGA"`).catch(()=>[]),n=Es(Dt[B.settings.geometry.reflectRoom]??Dt.none);Promise.all([document.fonts.ready,t]).then(()=>u.met(`fonts`)),n.length&&Promise.all(n.map(Ds)).then(()=>u.met(`room`));let r=setTimeout(()=>u.giveUp(),ws);Ff(N(c)).then(t=>{e||(u.expect(Ts(t!==null&&!B.settings.hidden,n.length>0)),u.met(`gpu`),t||(B.deskUp=!0),t&&(f=new Gl(t),ie(),g=ee(oe,!0)))}),Ss.ready();let i=()=>ie(),a=()=>N(te)?(_e(),!1):x.clearPattern()?!0:B.settings.enabled&&xe()&&w.tap(x.onGlass,ve),o=e=>{Oe(e)&&(a()&&(b=!0),Ss.click())},s=ou(()=>(b=!0,x.crash())),l=Cs(),d=Mc(()=>B.settings.enabled&&B.triggerDegauss());return window.addEventListener(`pointerdown`,o),N(c).addEventListener(je,Ne),window.addEventListener(`keydown`,Ae,!0),window.addEventListener(`keydown`,ke),window.addEventListener(`keyup`,Pe),window.addEventListener(`resize`,i),()=>{e=!0,clearTimeout(r),g(),window.removeEventListener(`pointerdown`,o),l(),d(),s(),window.removeEventListener(`keydown`,Ae,!0),window.removeEventListener(`keydown`,ke),window.removeEventListener(`keyup`,Pe),ye.stop(),clearTimeout(de),he&&clearTimeout(he),window.removeEventListener(`resize`,i),f?.destroy()}});var Ie=If(),Le=h(Ie);let Re;v(Le,e=>D(c,e),()=>N(c));var ze=e(Le,2),Be=e=>{As(e,{plugIn:me})};n(ze,e=>{B.settings.hidden&&e(Be)}),Jr(e(ze,2),{get arrival(){return u}}),r(()=>Re=S(Le,1,`crt-canvas crt-layer`,null,Re,{active:N(F),solid:N(te)})),t(a,Ie),y()}var Rf=(e,t)=>[I.left+e-I.panX,I.top+t-I.panY],zf=(e,t,n)=>Math.min(n,Math.max(t,e)),Bf=(e,t)=>I.on?[zf(e,I.left,I.left+I.w-1),zf(t,I.top,I.top+I.h-1)]:[e,t],Vf=()=>{let[e,t]=Bf(...Rf(I.x,I.y));return document.elementFromPoint(e,t)},Hf=(e={})=>{let[t,n]=Rf(I.x,I.y);return{bubbles:!0,composed:!0,clientX:t,clientY:n,view:window,...e}},Uf=(e,t,n={})=>{e.dispatchEvent(new MouseEvent(t,Hf(n)))},Wf=(e,t,n={})=>{e.dispatchEvent(new PointerEvent(t,{...Hf(n),pointerId:1,pointerType:`mouse`,isPrimary:!0}))},Gf=e=>{let t=[];for(let n=e;n;n=n.parentElement)t.push(n);return t},Kf=null,qf=(e,t,n)=>{for(let r of e)t.includes(r)||Uf(r,n,{bubbles:!1})},Jf=e=>{if(e===Kf)return;let t=Gf(Kf),n=Gf(e);Kf&&Uf(Kf,`mouseout`,{relatedTarget:e}),qf(t,n,`mouseleave`),e&&Uf(e,`mouseover`,{relatedTarget:Kf}),qf(n,t,`mouseenter`),Kf=e},Yf=0,Xf=null,Zf=e=>Xf?.isConnected?Xf:e,Qf=56,$f=()=>{let{w:e,h:t}=rt(),n=Math.min(Qf,e/3,t/3);I.panX=Math.min(I.x-n,Math.max(I.panX,I.x+n-e)),I.panY=Math.min(I.y-n,Math.max(I.panY,I.y+n-t)),de()},ep=(e,t)=>{let n=Ae();I.x=zf(I.x+e,0,n.w),I.y=zf(I.y+t,0,n.h),$f();let r=Vf();Jf(r);let i=Zf(r);i&&Wf(i,`pointermove`,{buttons:Yf}),i&&Uf(i,`mousemove`,{buttons:Yf})},tp=e=>{(e?.closest?.(`input, textarea, select, button, a[href], [tabindex]`))?.focus?.()},np=(e=0)=>{let t=Vf();t&&(Xf=t,Yf|=e===2?2:1,Wf(t,`pointerdown`,{button:e,buttons:Yf}),Uf(t,`mousedown`,{button:e,buttons:Yf}),tp(t))},rp=(e=0)=>{let t=Vf(),n=Zf(t),r=Xf?at(Xf,t):t;Xf=null,Yf&=~(e===2?2:1),n&&Wf(n,`pointerup`,{button:e,buttons:Yf}),n&&Uf(n,`mouseup`,{button:e,buttons:Yf}),e===2&&t?Uf(t,`contextmenu`,{button:e}):r&&Uf(r,`click`,{button:e,detail:1})},ip=(e=0)=>{np(e),rp(e)},ap=(e,t,n)=>{for(let r=e;r;r=r.parentElement){let e=getComputedStyle(r);if(n&&/auto|scroll/.test(e.overflowY)&&r.scrollHeight>r.clientHeight||t&&/auto|scroll/.test(e.overflowX)&&r.scrollWidth>r.clientWidth)return r}return null},op=(e,t)=>{let n=Vf();if(!n)return;let r=new WheelEvent(`wheel`,{...Hf({deltaX:e,deltaY:t}),deltaMode:0,cancelable:!0});if(!n.dispatchEvent(r))return;let i=ap(n,e,t);i&&(i.scrollTop+=t,i.scrollLeft+=e)},sp=(e,t=``)=>{let n=document.activeElement??window;for(let r of[`keydown`,`keyup`])n.dispatchEvent(new KeyboardEvent(r,{key:e,code:t,bubbles:!0,composed:!0,view:window}))},cp=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2,d:Math.hypot(t.x-e.x,t.y-e.y)}),lp=12,up=(e,t,n)=>{let r=Math.hypot(t,n),i=Math.abs(e);return Math.max(r,i)<lp?null:i>r?`zoom`:`scroll`},dp=(e,t)=>e>t*1.25?`out`:e<t*.8?`in`:null,fp=(e,t)=>{let n=Math.abs(e)/Math.max(t,8);return 1+Math.min(n*1.6,2)},pp=.94,mp=(e,t)=>Math.hypot(e,t)<.4?null:[e*pp,t*pp],hp=l(`<div class="pad svelte-1rhztnd" role="application" aria-label="Trackpad"><span class="hint svelte-1rhztnd">tap · two-finger scroll · pinch</span></div>`);function gp(e,n){T(n,!1);let r=new Map,i=`idle`,a={x:0,y:0,t:0},o={x:0,y:0,t:0},s=0,l=0,u=null,f={x:0,y:0,d:0},p=0,m=0,h=0,g=null,_=()=>{u&&clearTimeout(u),u=null},v=()=>{g!==null&&cancelAnimationFrame(g),g=null},b=()=>{g=requestAnimationFrame(()=>{let e=mp(m,h);g=null,e&&([m,h]=e,op(m,h),b())})},x=()=>{let[e,t]=[...r.values()];return cp(e,t)},S=e=>{if(e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),v(),r.set(e.pointerId,{x:e.clientX,y:e.clientY}),r.size===2){_(),i=`two`,f=x(),p=f.d,o={x:f.x,y:f.y,t:performance.now()},s=0;return}if(r.size>2)return;let t=performance.now();a={x:e.clientX,y:e.clientY,t},o={x:e.clientX,y:e.clientY,t},s=0,t-l<300?(i=`drag`,np(0)):(i=`move`,u=setTimeout(()=>{s<10&&ip(2),u=null},500))},C=()=>{let e=x(),t=e.x-f.x,n=e.y-f.y;if(f=e,s=Math.hypot(e.x-o.x,e.y-o.y),i===`two`){let t=up(e.d-p,e.x-o.x,e.y-o.y);if(!t)return;i=t,t===`zoom`&&(p=e.d)}if(i===`scroll`){m=-t,h=-n,op(m,h);return}let r=dp(e.d,p);r&&r===`out`===I.fit&&(Ie(),p=e.d)},w=e=>{let t=r.get(e.pointerId);if(!t)return;if(e.stopPropagation(),t.x=e.clientX,t.y=e.clientY,r.size>=2){r.size===2&&C();return}if(i!==`move`&&i!==`drag`)return;let n=performance.now(),c=n-a.t,l=e.clientX-a.x,u=e.clientY-a.y;a={x:e.clientX,y:e.clientY,t:n},s=Math.hypot(e.clientX-o.x,e.clientY-o.y),s>=10&&_(),ep(l*fp(l,c),u*fp(u,c))},E=e=>{if(!r.delete(e.pointerId))return;e.stopPropagation(),_();let t=performance.now()-o.t<250,n=s<10;i===`two`&&t&&n&&ip(2),i===`scroll`&&b(),i===`drag`&&rp(0),i===`move`&&t&&n&&(ip(0),l=performance.now()),i=`idle`};j();var D=hp();c(`pointerdown`,D,S),c(`pointermove`,D,w),c(`pointerup`,D,E),d(`pointercancel`,D,E),t(e,D),y()}a([`pointerdown`,`pointermove`,`pointerup`]);var _p=l(`<div class="gate svelte-jqyfce"><p class="lead svelte-jqyfce">This is a year 2000 desktop simulation.</p> <p class="svelte-jqyfce">This was before a time of smartphones, so you will have better experience checking back on desktop.</p> <p class="svelte-jqyfce">Adaptations have been made for mobile and feel free to give this a whirl, but know things are likely to break, be out of reach, drain your battery, etc.</p> <button class="key go svelte-jqyfce" type="button"><span class="cap svelte-jqyfce">continue anyway</span></button></div>`),vp=l(`<div class="pad-row svelte-jqyfce"><!></div> <div class="keys svelte-jqyfce"><button class="key wide svelte-jqyfce" type="button" aria-label="Left mouse button"><span class="glyph svelte-jqyfce">&#9679;</span> <span class="cap svelte-jqyfce">click</span></button> <button class="key wide svelte-jqyfce" type="button" aria-label="Right mouse button"><span class="glyph svelte-jqyfce">&#9678;</span> <span class="cap svelte-jqyfce">right-click</span></button></div> <div class="keys svelte-jqyfce"><label><span class="glyph abc svelte-jqyfce">ABC</span> <span class="cap svelte-jqyfce">keys</span> <input class="sink svelte-jqyfce" data-case="" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Keyboard"/></label> <button type="button"><span class="glyph svelte-jqyfce"> </span> <span class="cap svelte-jqyfce"> </span></button> <button class="key svelte-jqyfce" type="button"><span class="glyph svelte-jqyfce">&#9211;</span> <span class="cap svelte-jqyfce">power</span></button></div>`,1),yp=l(`<section class="deck svelte-jqyfce" aria-label="Controls"><!></section>`);function bp(i,a){T(a,!0);let o=A(!1),s=e=>{let t=e.currentTarget;for(let e of t.value)sp(e);t.value=``},l=new Set([`Enter`,`Backspace`,`Escape`,`Tab`,`ArrowUp`,`ArrowDown`]),f=e=>{e.isTrusted&&l.has(e.key)&&(e.preventDefault(),e.stopPropagation(),sp(e.key,e.code))},m=()=>sp(`c`,`KeyC`),g=()=>{m(),me()},_=e=>e.stopPropagation();var v=yp(),b=p(v),x=n=>{var r=_p(),i=e(p(r),6);O(r),c(`pointerdown`,i,g),t(n,r)},C=n=>{var i=vp(),a=h(i);gp(p(a),{}),O(a);var l=e(a,2),g=p(l),_=e(g,2);O(l);var v=e(l,2),y=p(v);let b;var x=e(p(y),4);O(y);var C=e(y,2);let T;var E=p(C),k=u(E,!0),A=e(E,2),j=u(A,!0);O(C);var M=e(C,2);O(v),r(()=>{b=S(y,1,`key svelte-jqyfce`,null,b,{lit:N(o)}),T=S(C,1,`key svelte-jqyfce`,null,T,{lit:!I.fit}),w(k,I.fit?`⌕`:`▢`),w(j,I.fit?`1:1`:`fit`)}),d(`pointerdown`,l,e=>e.preventDefault(),!0),c(`pointerdown`,g,()=>np(0)),c(`pointerup`,g,()=>rp(0)),d(`pointercancel`,g,()=>rp(0)),c(`pointerdown`,_,()=>ip(2)),c(`input`,x,s),c(`keydown`,x,f),d(`focus`,x,()=>{D(o,!0)}),d(`blur`,x,()=>{D(o,!1)}),c(`pointerdown`,C,function(...e){Ie?.apply(this,e)}),c(`pointerdown`,M,m),t(n,i)};n(b,e=>{I.gated?e(x):e(C,-1)}),O(v),c(`pointerdown`,v,_),c(`pointerup`,v,_),t(i,v),y()}a([`pointerdown`,`pointerup`,`input`,`keydown`]);var xp=l(`<div class="grid svelte-1ple9yy" aria-hidden="true"></div> <div class="grid edge svelte-1ple9yy" aria-hidden="true"></div>`,1);function Sp(n,i){T(i,!0);let a=g(i,`unit`,3,`2px`),o=g(i,`z`,3,1e3),s=_(()=>`calc(${V.spacing} * var(--grid-u))`),c=_(()=>V.blur?`blur(calc(${V.blur} * var(--grid-u) / 2))`:null);var l=xp(),u=h(l);let d;var f=e(u,2);let p;r((e,t)=>{d=E(u,``,d,{"--grid-u":a(),"--grid-z":o(),display:V.enabled?null:`none`,"background-image":e,"background-size":`${N(s)??``} ${N(s)??``}`,filter:N(c),"mix-blend-mode":V.blend}),p=E(f,``,p,{"--grid-u":a(),"--grid-z":o(),"--edge-from":`${V.edgeFrom??``}%`,display:V.enabled&&V.fringe?null:`none`,"background-image":t,"background-size":`${N(s)??``} ${N(s)??``}`,filter:N(c),"mix-blend-mode":V.blend})},[()=>wt(V),()=>Ct(V)]),t(n,l),y()}var Cp=l(`<img alt="" aria-hidden="true" width="32" height="32"/>`),wp=l(`<div class="stage svelte-1ib2ars"><!> <!></div>`);function Tp(i,a){T(a,!0);let c=e=>kt.drawn?`url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=") 0 0, ${e.key}`:`url("${e.src}") ${e.hot[0]} ${e.hot[1]}, ${e.key}`,l=_(()=>Object.entries(a.art).map(([e,t])=>`--cur-${e}: ${c(t)}`).join(`;`));s(()=>{let e=document.documentElement.style;for(let[t,n]of Object.entries(a.art))e.setProperty(`--cur-${t}`,c(n))});let u=_(()=>Object.fromEntries(Object.entries(a.art).map(([e,t])=>[t.key,e]))),h=A(`arrow`),g=A(void 0),x=A(!1),C,w=(e,t)=>{let n=a.art[N(h)].hot,r=Ze();D(x,!0),N(g)?.style.setProperty(`transform`,`translate3d(${e-n[0]*r}px, ${t-n[1]*r}px, 0)`)},k=e=>{if(e.pointerType!==`mouse`)return;let t=e.target;t&&t!==C&&(C=t,D(h,Ot(getComputedStyle(t).cursor,N(u)),!0)),I.on||w(e.clientX,e.clientY)};s(()=>{I.on&&w(I.x,I.y)});let j=()=>{D(x,!1)};var M=wp();d(`pointermove`,m,k),d(`pointerdown`,m,k),d(`blur`,m,j),d(`pointerleave`,o,j);var P=p(M);f(P,()=>a.children);var F=e(P,2),ee=e=>{var n=Cp();let i;v(n,e=>D(g,e),()=>N(g)),r(()=>{i=S(n,1,`ptr svelte-1ib2ars`,null,i,{showing:N(x)}),b(n,`src`,a.art[N(h)].src)}),t(e,n)};n(F,e=>{kt.drawn&&e(ee)}),O(M),r(()=>E(M,N(l))),t(i,M),y()}var Ep=l(`<button type="button" class="svelte-74buel"> </button>`),Dp=l(`<nav aria-label="Skip the intro"><span>Skip to</span> <!></nav>`);function Op(i,a){T(a,!0);let o=[{label:`Projects`,open:()=>g(`Projects`)},{label:`Track record`,open:()=>m(`career`)},{label:`Contact`,open:()=>m(`contact`)}],l=A(null),d=e=>{D(l,e,!0),Xe()},f=ot.length*420;s(()=>{let e=N(l);if(!B.shellUp||!e)return;let t=setTimeout(()=>{D(l,null),e()},f);return()=>clearTimeout(t)});let m=e=>{let t=document.getElementById(e);t&&Be(et()+t.getBoundingClientRect().top-ct())},g=e=>{[...document.querySelectorAll(`button.icon`)].find(t=>t.textContent?.trim()===e)?.click()};var _=C(),v=h(_),b=n=>{var i=Dp(),a=e(p(i),2);M(a,17,()=>o,e=>e.label,(e,n)=>{var i=Ep(),a=u(i,!0);r(()=>w(a,N(n).label)),c(`click`,i,()=>d(N(n).open)),t(e,i)}),O(i),r(()=>S(i,1,`skip tuning-pane`,`svelte-74buel`)),t(n,i)};n(v,e=>{!B.deskUp&&!B.settings.hidden&&e(b)}),t(i,_),y()}a([`click`]);var kp=l(`<!> <!>`,1),Ap=l(`<!> <!> <!> <!>`,1),jp=l(`<div class="box svelte-12qhfyh"><div class="pan svelte-12qhfyh"><!></div> <!></div> <!>`,1);function Mp(i,a){T(a,!0);let o=()=>P.url.pathname===`/`||P.route.id===null||P.route.id===`/lekkerbellen`,c=_(o);Pe(o()),k(Re),k($e),s(()=>{document.documentElement.dataset.line=He.stage}),s(()=>{document.documentElement.dataset.shell=String(B.shellUp)}),s(()=>{B.settings.enabled&&(I.gated=!1)}),s(()=>Pe(N(c)));let l=_(()=>I.on?`translate(${-I.panX}px, ${-I.panY}px)`:null);var u=jp(),d=h(u),m=p(d);let g;Tp(p(m),{get art(){return mu},children:(r,i)=>{var o=kp(),s=h(o);f(s,()=>a.children);var l=e(s,2),u=e=>{Ur(e,{})};n(l,e=>{N(c)&&e(u)}),t(r,o)},$$slots:{default:!0}}),O(m);var v=e(m,2),b=n=>{var r=Ap(),i=h(r);Sp(i,{z:5});var a=e(i,2);Lf(a,{});var o=e(a,2);Gr(o,{}),Op(e(o,2),{}),t(n,r)};n(v,e=>{N(c)&&e(b)}),O(d);var x=e(d,2),S=e=>{bp(e,{})};n(x,e=>{N(c)&&I.on&&e(S)}),r(()=>g=E(m,``,g,{transform:N(l)})),t(i,u),y()}export{Mp as component,Qt as universal};