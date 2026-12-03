import{i as e,t}from"./rolldown-runtime-COiEfhsA.js";import{v as n}from"./pack-generator-3uC3ZCaw.js";import{D as r,a as i,i as a,n as o,r as s,z as c}from"./node-utils-B_ltDMkX.js";import{t as l}from"./controllers-NJDjIYWt.js";import{t as u}from"./dialog-BN3orRyU.js";import{C as d,D as f,n as p,r as m,w as h}from"./index-B8E37wA2.js";import{c as g}from"./linear-BU6AaHno.js";import{Qt as _,fr as v,n as y,ni as b,pr as x,un as S}from"./options-model-5xFa6JmK.js";import{K as C,W as w,h as T,m as E,y as D}from"./app-DRbdg5Qe.js";import{g as ee,m as O,y as k}from"./color-utils-WXTirorG.js";import{T as te,g as A,k as j}from"./units-CvfTCmFj.js";import{t as ne}from"./drag-BXCN7TKi.js";import{t as re}from"./map-restoration-C3hQKnWU.js";import{t as M}from"./heightmap-generator-CXMxQZZq.js";import{d as ie,o as ae}from"./draw-heightmap-DCg0BCmL.js";import{At as oe,M as se,t as N}from"./layers-XYyzdWve.js";import{n as ce,t as le}from"./brush-circle-CqYv3chH.js";import{t as ue}from"./temperature-generator-4yXIHUW1.js";import{a as P}from"./viewport-DOuzjlWk.js";import{t as de}from"./services-CV4qO28u.js";import{n as fe}from"./file-name-B95gRTjS.js";import{t as F}from"./state-B2hBYDzv.js";import{c as pe,s as me}from"./zoom-Bs2pVsgk.js";import{t as he}from"./sortable-list-D5nAnPg8.js";import{o as ge,s as I,t as _e}from"./tooltips-i3Zr-sKu.js";import{d as ve,f as ye,h as be,y as xe}from"./notices-D7fQ2RK_.js";import{t as Se}from"./brush-utils-B5xtY9tr.js";import{n as Ce,r as we,u as Te}from"./local-db-TeeI9UQv.js";import{n as Ee}from"./logger-mqc6L8RD.js";var De=t(((e,t,n)=>{(function(){function e(e){if(e||={},this.method=e.method||2,this.colors=e.colors||256,this.initColors=e.initColors||4096,this.initDist=e.initDist||.01,this.distIncr=e.distIncr||.005,this.hueGroups=e.hueGroups||10,this.satGroups=e.satGroups||10,this.lumGroups=e.lumGroups||10,this.minHueCols=e.minHueCols||0,this.hueStats=this.minHueCols?new n(this.hueGroups,this.minHueCols):null,this.boxSize=e.boxSize||[64,64],this.boxPxls=e.boxPxls||2,this.palLocked=!1,this.dithKern=e.dithKern||null,this.dithSerp=e.dithSerp||!1,this.dithDelta=e.dithDelta||0,this.histogram={},this.idxrgb=e.palette?e.palette.slice(0):[],this.idxi32=[],this.i32idx={},this.i32rgb={},this.useCache=e.useCache!==!1,this.cacheFreq=e.cacheFreq||10,this.reIndex=e.reIndex||this.idxrgb.length==0,this.colorDist=e.colorDist==`manhattan`?p:d,this.idxrgb.length>0){var t=this;this.idxrgb.forEach(function(e,n){var r=(255<<24|e[2]<<16|e[1]<<8|e[0])>>>0;t.idxi32[n]=r,t.i32idx[r]=n,t.i32rgb[r]=e})}}e.prototype.sample=function(e,t){if(this.palLocked)throw`Cannot sample additional images, palette already assembled.`;var n=S(e,t);switch(this.method){case 1:this.colorStats1D(n.buf32);break;case 2:this.colorStats2D(n.buf32,n.width)}},e.prototype.reduce=function(e,t,n,r){if(this.palLocked||this.buildPal(),n||=this.dithKern,r=r===void 0?this.dithSerp:r,t||=1,n)var i=this.dither(e,n,r);else for(var a=S(e).buf32,o=a.length,i=new Uint32Array(o),s=0;s<o;s++){var c=a[s];i[s]=this.nearestColor(c)}if(t==1)return new Uint8Array(i.buffer);if(t==2){for(var l=[],o=i.length,s=0;s<o;s++){var c=i[s];l[s]=this.i32idx[c]}return l}},e.prototype.dither=function(e,t,n){var r={FloydSteinberg:[[7/16,1,0],[3/16,-1,1],[5/16,0,1],[1/16,1,1]],FalseFloydSteinberg:[[3/8,1,0],[3/8,0,1],[2/8,1,1]],Stucki:[[8/42,1,0],[4/42,2,0],[2/42,-2,1],[4/42,-1,1],[8/42,0,1],[4/42,1,1],[2/42,2,1],[1/42,-2,2],[2/42,-1,2],[4/42,0,2],[2/42,1,2],[1/42,2,2]],Atkinson:[[1/8,1,0],[1/8,2,0],[1/8,-1,1],[1/8,0,1],[1/8,1,1],[1/8,0,2]],Jarvis:[[7/48,1,0],[5/48,2,0],[3/48,-2,1],[5/48,-1,1],[7/48,0,1],[5/48,1,1],[3/48,2,1],[1/48,-2,2],[3/48,-1,2],[5/48,0,2],[3/48,1,2],[1/48,2,2]],Burkes:[[8/32,1,0],[4/32,2,0],[2/32,-2,1],[4/32,-1,1],[8/32,0,1],[4/32,1,1],[2/32,2,1]],Sierra:[[5/32,1,0],[3/32,2,0],[2/32,-2,1],[4/32,-1,1],[5/32,0,1],[4/32,1,1],[2/32,2,1],[2/32,-1,2],[3/32,0,2],[2/32,1,2]],TwoSierra:[[4/16,1,0],[3/16,2,0],[1/16,-2,1],[2/16,-1,1],[3/16,0,1],[2/16,1,1],[1/16,2,1]],SierraLite:[[2/4,1,0],[1/4,-1,1],[1/4,0,1]]};if(!t||!r[t])throw`Unknown dithering kernel: `+t;var i=r[t],a=S(e),o=a.buf32,s=a.width,c=a.height;o.length;for(var l=n?-1:1,u=0;u<c;u++){n&&(l*=-1);for(var d=u*s,f=l==1?0:s-1,p=l==1?s:0;f!==p;f+=l){var m=d+f,h=o[m],g=h&255,_=(h&65280)>>8,v=(h&16711680)>>16,y=this.nearestColor(h),b=y&255,x=(y&65280)>>8,C=(y&16711680)>>16;if(o[m]=255<<24|C<<16|x<<8|b,!(this.dithDelta&&this.colorDist([g,_,v],[b,x,C])<this.dithDelta))for(var w=g-b,T=_-x,E=v-C,D=l==1?0:i.length-1,ee=l==1?i.length:0;D!==ee;D+=l){var O=i[D][1]*l,k=i[D][2],te=k*s;if(O+f>=0&&O+f<s&&k+u>=0&&k+u<c){var A=i[D][0],j=m+(te+O),ne=o[j]&255,re=(o[j]&65280)>>8,M=(o[j]&16711680)>>16,ie=Math.max(0,Math.min(255,ne+w*A)),ae=Math.max(0,Math.min(255,re+T*A));o[j]=255<<24|Math.max(0,Math.min(255,M+E*A))<<16|ae<<8|ie}}}}return o},e.prototype.buildPal=function(e){if(!(this.palLocked||this.idxrgb.length>0&&this.idxrgb.length<=this.colors)){var t=this.histogram,n=T(t,!0);if(n.length==0)throw`Nothing has been sampled, palette cannot be built.`;switch(this.method){case 1:for(var r=this.initColors,i=t[n[r-1]],a=n.slice(0,r),o=r,s=n.length;o<s&&t[n[o]]==i;)a.push(n[o++]);this.hueStats&&this.hueStats.inject(a);break;case 2:var a=n}a=a.map(function(e){return+e}),this.reducePal(a),!e&&this.reIndex&&this.sortPal(),this.useCache&&this.cacheHistogram(a),this.palLocked=!0}},e.prototype.palette=function(e,t){return this.buildPal(t),e?this.idxrgb:new Uint8Array(new Uint32Array(this.idxi32).buffer)},e.prototype.prunePal=function(e){for(var t,n=0;n<this.idxrgb.length;n++)e[n]||(t=this.idxi32[n],this.idxrgb[n]=null,this.idxi32[n]=null,delete this.i32idx[t]);if(this.reIndex){for(var r=[],i=[],a={},n=0,o=0;n<this.idxrgb.length;n++)this.idxrgb[n]&&(t=this.idxi32[n],r[o]=this.idxrgb[n],a[t]=o,i[o]=t,o++);this.idxrgb=r,this.idxi32=i,this.i32idx=a}},e.prototype.reducePal=function(e){if(this.idxrgb.length>this.colors){for(var t=e.length,n={},r=0,i,a=!1,o=0;o<t;o++)r==this.colors&&!a&&(this.prunePal(n),a=!0),i=this.nearestIndex(e[o]),r<this.colors&&!n[i]&&(n[i]=!0,r++);a||=(this.prunePal(n),!0)}else{var s=e.map(function(e){return[e&255,(e&65280)>>8,(e&16711680)>>16]}),t=s.length,c=t,l=this.initDist;if(c>this.colors){for(;c>this.colors;){for(var u=[],o=0;o<t;o++){var d=s[o];if(e[o],d)for(var f=o+1;f<t;f++){var p=s[f],m=e[f];if(p){var h=this.colorDist(d,p);h<l&&(u.push([f,p,m,h]),delete s[f],c--)}}}l+=c>this.colors*3?this.initDist:this.distIncr}if(c<this.colors){y.call(u,function(e,t){return t[3]-e[3]});for(var g=0;c<this.colors;)s[u[g][0]]=u[g][1],c++,g++}}for(var t=s.length,o=0;o<t;o++)s[o]&&(this.idxrgb.push(s[o]),this.idxi32.push(e[o]),this.i32idx[e[o]]=this.idxi32.length-1,this.i32rgb[e[o]]=s[o])}},e.prototype.colorStats1D=function(e){for(var t=this.histogram,n,r=e.length,i=0;i<r;i++)n=e[i],(n&4278190080)>>24&&(this.hueStats&&this.hueStats.check(n),n in t?t[n]++:t[n]=1)},e.prototype.colorStats2D=function(e,t){var n=this.boxSize[0],r=this.boxSize[1],i=n*r,a=C(t,e.length/t,n,r),o=this.histogram,s=this;a.forEach(function(n){var r=Math.max(Math.round(n.w*n.h/i)*s.boxPxls,2),a={},c;w(n,t,function(t){c=e[t],(c&4278190080)>>24&&(s.hueStats&&s.hueStats.check(c),c in o?o[c]++:c in a?++a[c]>=r&&(o[c]=a[c]):a[c]=1)})}),this.hueStats&&this.hueStats.inject(o)},e.prototype.sortPal=function(){var e=this;this.idxi32.sort(function(t,n){var r=e.i32idx[t],i=e.i32idx[n],a=e.idxrgb[r],o=e.idxrgb[i],s=m(a[0],a[1],a[2]),c=m(o[0],o[1],o[2]),l=a[0]==a[1]&&a[1]==a[2]?-1:h(s.h,e.hueGroups),u=(o[0]==o[1]&&o[1]==o[2]?-1:h(c.h,e.hueGroups))-l;if(u)return-u;var d=_(+c.l.toFixed(2))-_(+s.l.toFixed(2));if(d)return-d;var f=g(+c.s.toFixed(2))-g(+s.s.toFixed(2));if(f)return-f}),this.idxi32.forEach(function(t,n){e.idxrgb[n]=e.i32rgb[t],e.i32idx[t]=n})},e.prototype.nearestColor=function(e){var t=this.nearestIndex(e);return t===null?0:this.idxi32[t]},e.prototype.nearestIndex=function(e){if(!((e&4278190080)>>24))return null;if(this.useCache&&``+e in this.i32idx)return this.i32idx[e];for(var t=1e3,n,r=[e&255,(e&65280)>>8,(e&16711680)>>16],i=this.idxrgb.length,a=0;a<i;a++)if(this.idxrgb[a]){var o=this.colorDist(r,this.idxrgb[a]);o<t&&(t=o,n=a)}return n},e.prototype.cacheHistogram=function(e){for(var t=0,n=e[t];t<e.length&&this.histogram[n]>=this.cacheFreq;n=e[t++])this.i32idx[n]=this.nearestIndex(n)};function n(e,t){this.numGroups=e,this.minCols=t,this.stats={};for(var n=-1;n<e;n++)this.stats[n]={num:0,cols:[]};this.groupsFull=0}n.prototype.check=function(e){this.groupsFull==this.numGroups+1&&(this.check=function(){});var t=e&255,n=(e&65280)>>8,r=(e&16711680)>>16,i=t==n&&n==r?-1:h(m(t,n,r).h,this.numGroups),a=this.stats[i],o=this.minCols;a.num++,a.num>o||(a.num==o&&this.groupsFull++,a.num<=o&&this.stats[i].cols.push(e))},n.prototype.inject=function(e){for(var t=-1;t<this.numGroups;t++)if(this.stats[t].num<=this.minCols)switch(v(e)){case`Array`:this.stats[t].cols.forEach(function(t){e.indexOf(t)==-1&&e.push(t)});break;case`Object`:this.stats[t].cols.forEach(function(t){e[t]?e[t]++:e[t]=1})}};var r=.2126,i=.7152,a=.0722;function o(e,t,n){return Math.sqrt(r*e*e+i*t*t+a*n*n)}var s=255,c=255,l=255,u=Math.sqrt(r*s*s+i*c*c+a*l*l);function d(e,t){var n=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2];return Math.sqrt(r*n*n+i*o*o+a*s*s)/u}var f=r*s+i*c+a*l;function p(e,t){var n=Math.abs(t[0]-e[0]),o=Math.abs(t[1]-e[1]),s=Math.abs(t[2]-e[2]);return(r*n+i*o+a*s)/f}function m(e,t,n){var r,i,a,s,c,l;if(e/=255,t/=255,n/=255,r=Math.max(e,t,n),i=Math.min(e,t,n),c=(r+i)/2,r==i)a=s=0;else{switch(l=r-i,s=c>.5?l/(2-r-i):l/(r+i),r){case e:a=(t-n)/l+(t<n?6:0);break;case t:a=(n-e)/l+2;break;case n:a=(e-t)/l+4}a/=6}return{h:a,s,l:o(e,t,n)}}function h(e,t){var n=1/t,r=n/2;if(e>=1-r||e<=r)return 0;for(var i=1;i<t;i++){var a=i*n;if(e>=a-r&&e<=a+r)return i}}function g(e){return e}function _(e){return e}function v(e){return Object.prototype.toString.call(e).slice(8,-1)}var y=x()?Array.prototype.sort:b;function b(e){var t=v(this[0]);if(t==`Number`||t==`String`){for(var n={},r=this.length,i,a=0;a<r;a++)i=this[a],n[i]||n[i]===0||(n[i]=a);return this.sort(function(t,r){return e(t,r)||n[t]-n[r]})}var n=this.map(function(e){return e});return this.sort(function(t,r){return e(t,r)||n.indexOf(t)-n.indexOf(r)})}function x(){var e=`abcdefghijklmnopqrstuvwxyz`;return e.split(``).sort(function(t,n){return~~(e.indexOf(n)/2.3)-~~(e.indexOf(t)/2.3)}).join(``)==`xyzvwtursopqmnklhijfgdeabc`}function S(e,t){var n,r,i,a,o,s;switch(v(e)){case`HTMLImageElement`:n=document.createElement(`canvas`),n.width=e.naturalWidth,n.height=e.naturalHeight,r=n.getContext(`2d`),r.drawImage(e,0,0);case`Canvas`:case`HTMLCanvasElement`:n||=e,r||=n.getContext(`2d`);case`CanvasRenderingContext2D`:r||=e,n||=r.canvas,i=r.getImageData(0,0,n.width,n.height);case`ImageData`:i||=e,t=i.width,a=v(i.data)==`CanvasPixelArray`?new Uint8Array(i.data):i.data;case`Array`:case`CanvasPixelArray`:a||=new Uint8Array(e);case`Uint8Array`:case`Uint8ClampedArray`:a||=e,o=new Uint32Array(a.buffer);case`Uint32Array`:o||=e,a||=new Uint8Array(o.buffer),t||=o.length,s=o.length/t}return{can:n,ctx:r,imgd:i,buf8:a,buf32:o,width:t,height:s}}function C(e,t,n,r){~~(e/n);var i=e%n;~~(t/r);for(var a=t%r,o=e-i,s=t-a,c=[],l=0;l<t;l+=r)for(var u=0;u<e;u+=n)c.push({x:u,y:l,w:u==o?i:n,h:l==s?a:r});return c}function w(e,t,n){var r=e,i=r.y*t+r.x,a=(r.y+r.h-1)*t+(r.x+r.w-1),o=0,s=t-r.w+1,c=i;do n.call(this,c),c+=++o%r.w==0?s:1;while(c<=a)}function T(e,t){var n=[];for(var r in e)n.push(r);return y.call(n,function(n,r){return t?e[r]-e[n]:e[n]-e[r]})}this.RgbQuant=e,t!==void 0&&t.exports&&(t.exports=e)}).call(n)})),Oe=e(n()),ke=e(De()),L=`imagePlacement`,[Ae,je]=[10,400],Me=320,Ne=`
  #${L} > div { width: auto; }
  #${L} canvas { display: block; width: 100%; cursor: grab; touch-action: none; }
  #${L} canvas:active { cursor: grabbing; }
  #${L} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${L} .controls slider-input { flex: 1; min-width: 0; }
  #${L} .controls input[type=range] { flex: 1; min-width: 0; }
  #${L} .controls input[type=number] { width: 4em; }
`;function Pe(e){let{width:t,height:n}=options.map.graph,r={fit:`contain`,zoom:100,x:0,y:0};s(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${L}" class="dialog">
      <style>${Ne}</style>
      <canvas data-tip="${m(`Drag to pan, scroll to zoom. Black area becomes ocean`)}"></canvas>
      <div class="controls" data-tip="${m(`Set how the image fits the map`)}">
        <span>${m(`Fit`)}</span>
        <select class="fit">
          <option value="contain">${m(`Whole image`)}</option>
          <option value="cover">${m(`Fill map`)}</option>
          <option value="stretch">${m(`Stretch`)}</option>
        </select>
        <button type="button" class="center" data-tip="${m(`Center the image`)}">${m(`Center`)}</button>
      </div>
      <div class="controls" data-tip="${m(`Scale the image, in percent`)}">
        <span>${m(`Zoom`)}</span>
        <slider-input min="${Ae}" max="${je}" value="100"></slider-input>
      </div>
    </div>`);let i=s(L),a=i.querySelector(`canvas`);a.width=Me,a.height=Math.round(Me*n/t);let o=i.querySelector(`.fit`),c=i.querySelector(`slider-input`),l=()=>{c.value=String(Math.round(r.zoom)),Fe(a,e,r)};l();let d=e=>{r.zoom=Math.min(je,Math.max(Ae,e)),l()};return o.addEventListener(`change`,()=>{r.fit=o.value,l()}),i.querySelector(`.center`).addEventListener(`click`,()=>{r.x=r.y=0,l()}),c.addEventListener(`input`,e=>{e.target===c&&c.valueAsNumber&&d(c.valueAsNumber)}),a.addEventListener(`wheel`,e=>{e.preventDefault(),d(r.zoom*1.1**-Math.sign(e.deltaY))}),a.addEventListener(`pointerdown`,e=>{a.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let{width:n,height:i}=a.getBoundingClientRect();r.x+=(e.clientX-t.x)/n,r.y+=(e.clientY-t.y)/i,t={x:e.clientX,y:e.clientY},l()},i=()=>{a.removeEventListener(`pointermove`,n),a.removeEventListener(`pointerup`,i),a.removeEventListener(`pointercancel`,i)};a.addEventListener(`pointermove`,n),a.addEventListener(`pointerup`,i),a.addEventListener(`pointercancel`,i)}),new Promise(i=>{let a=null;u.open(L,{title:m(`Place image`),width:`22em`,modal:!0,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{u.destroy(L),i(a)},buttons:[{label:m(`Apply`),onClick:()=>{a=document.createElement(`canvas`),a.width=t,a.height=n,Fe(a,e,r),u.close(L)}},{label:m(`Cancel`),onClick:()=>u.close(L)}]})})}function Fe(e,t,{fit:n,zoom:r,x:i,y:a}){let{width:o,height:s}=e,c=(n===`contain`?Math.min:Math.max)(o/t.width,s/t.height),l=(n===`stretch`?o:t.width*c)*(r/100),u=(n===`stretch`?s:t.height*c)*(r/100),d=e.getContext(`2d`);d.fillStyle=`#000`,d.fillRect(0,0,o,s),d.drawImage(t,(o-l)/2+i*o,(s-u)/2+a*s,l,u)}var R=[{stroke:`#888`,width:.4,opacity:.8},{stroke:`#444`,width:.5,opacity:.8},{stroke:`#3d9df0`,width:.8,opacity:1},{stroke:`#1a6fd6`,width:1,opacity:1},{stroke:`#0a49ad`,width:1.2,opacity:1}],Ie=2,Le=14,Re=.5;function ze(e){let{cells:t,points:n,spacing:r}=grid,i=e?j.findDeepDepressionLakes(t,options.generation.lakeElevationLimit):[],c=Uint8Array.from(t.h);for(let e of i)for(let t of e)c[t]=19;let{target:l,flux:u,depth:d,river:p}=Ue({...t,h:c},Be(c)),m=r/Le,g=r*.25,_=f(r*.35,2),v=R.map(()=>[]),y=[],b=e=>{let t=Math.floor(Math.log2(u[e]/30)/2)+Ie;return h(t,0,p[e]?R.length-1:1)},x=e=>f(Math.min(.5+e/30,1),2);for(let e of t.i){if(d[e]>=Re&&y.push(`<polygon points="${j.getPolygon(e)}" fill-opacity="${x(d[e])}"/>`),l[e]===-1)continue;let[t,r]=n[e],[i,a]=n[l[e]],o=i-t,s=a-r,c=Math.hypot(o,s)||1,u=o/c,p=s/c,[m,h]=[t+u*c*.15,r+p*c*.15],[_,S]=[t+u*c*.7,r+p*c*.7],[C,w]=[_-g*(u*.87-p*.5),S-g*(p*.87+u*.5)],[T,E]=[_-g*(u*.87+p*.5),S-g*(p*.87-u*.5)];v[b(e)].push(`M${f(m,1)},${f(h,1)}L${f(_,1)},${f(S,1)}M${f(C,1)},${f(w,1)}L${f(_,1)},${f(S,1)}L${f(T,1)},${f(E,1)}`)}let S=v.map((e,t)=>{if(!e.length)return``;let{stroke:n,width:r,opacity:i}=R[t],a=`stroke="${n}" stroke-width="${f(r*m,2)}" opacity="${i}"`;return`<path d="${e.join(``)}" ${a}/>`}),C=i.flat().map(e=>`<polygon points="${j.getPolygon(e)}"/>`),w=()=>{let e=a(`drainage`);if(e)return e;let t=o(`g`,`drainage`,{"pointer-events":`none`});return s(`debug`).append(t),t};w().innerHTML=`
    <pattern id="drainageHatch" width="${_}" height="${_}" patternUnits="userSpaceOnUse">
      <path d="M0,${_}L${_},0" stroke="#333" stroke-width="${f(.5*m,2)}"/>
    </pattern>
    <pattern id="drainageLakeHatch" width="${_}" height="${_}" patternUnits="userSpaceOnUse">
      <path d="M0,0L${_},${_}" stroke="#1a5fc8" stroke-width="${f(.8*m,2)}"/>
    </pattern>
    <g fill="url(#drainageHatch)" stroke="#000" stroke-width="${f(.3*m,2)}">${y.join(``)}</g>
    <g fill="url(#drainageLakeHatch)" stroke="#1a5fc8" stroke-width="${f(.5*m,2)}">${C.join(``)}</g>
    <g fill="none">${S.join(``)}</g>`}var Be=e=>se.compute(e,ue.compute(e));function Ve(){a(`drainage`)?.remove()}var He=1e-4;function Ue(e,t){let{c:n,b:r,h:i}=e,a=e.i.length,o=new Float64Array(a),s=new Uint8Array(a),c=new S;for(let e=0;e<a;e++)i[e]>=20&&!r[e]||(o[e]=i[e],s[e]=1,c.push(e,i[e]));for(;c.length;){let e=c.pop();for(let t of n[e])s[t]||(s[t]=1,o[t]=Math.max(i[t],o[e]+He),c.push(t,o[t]))}let l=new Int32Array(a).fill(-1),u=new Float32Array(a),d=new Float32Array(a),f=[];for(let e=0;e<a;e++)if(!(i[e]<20||r[e])){f.push(e),d[e]=o[e]-i[e];for(let t of n[e])o[t]<o[l[e]===-1?e:l[e]]&&(l[e]=t)}let p=(j.getCellsDesired()/1e4)**.25;f.sort((e,t)=>o[t]-o[e]);for(let e of f)u[e]=Math.floor(u[e]+t[e]/p),l[e]!==-1&&(u[l[e]]+=u[e]);let m=new Uint8Array(a);for(let e of f)u[e]<30||l[e]===-1||(i[l[e]]>=20&&(m[e]=1),m[l[e]]=1);return{target:l,flux:u,depth:d,river:m}}var z=O(ie),B=`heightmapEditor`,We=[`renderOcean`,`showDrainage`,`allowErosion`],Ge=100,V,H=Object.assign([],{n:0}),U=null,W=null,G=null;function Ke(e){V=F.get(B,`filters`,()=>({cellType:`all`})),[`all`,`land`,`water`].includes(V.cellType)||(V.cellType=`all`),F.set(B,`filters`,V);let{mode:t,tool:n}=e||{};M.clearData(),lt(),c(`#viewbox`).selectAll(`#heights`).remove(),c(`#viewbox`).insert(`g`,`#terrs`).attr(`id`,`heights`),t?q(t,n):Qe(n)}Xe();function qe(){u.destroy(`templateEditor`);let e=`<div id="templateEditor" class="dialog stable">
      <div id="templateTop">
        <i>${m(`Select template`)}: </i>
        <select id="templateSelect" style="width: 16em" data-prev="templateCustom" data-tip="${m(`Select base template`)}">
          <option value="custom" selected>${m(`Custom`)}</option>
          <option value="volcano">${m(`Volcano`)}</option>
          <option value="highIsland">${m(`High Island`)}</option>
          <option value="lowIsland">${m(`Low Island`)}</option>
          <option value="continents">${m(`Continents`)}</option>
          <option value="archipelago">${m(`Archipelago`)}</option>
          <option value="atoll">${m(`Atoll`)}</option>
          <option value="mediterranean">${m(`Mediterranean`)}</option>
          <option value="peninsula">${m(`Peninsula`)}</option>
          <option value="pangea">${m(`Pangea`)}</option>
          <option value="isthmus">${m(`Isthmus`)}</option>
          <option value="shattered">${m(`Shattered`)}</option>
          <option value="taklamakan">${m(`Taklamakan`)}</option>
          <option value="oldWorld">${m(`Old World`)}</option>
          <option value="fractious">${m(`Fractious`)}</option>
        </select>
      </div>
      <div id="templateTools">
        <button data-type="Hill" data-tip="${m(`Hill: small blob`)}">H</button>
        <button data-type="Pit" data-tip="${m(`Pit: round depression`)}">P</button>
        <button data-type="Range" data-tip="${m(`Range: elongated elevation`)}">R</button>
        <button data-type="Trough" data-tip="${m(`Trough: elongated depression`)}">T</button>
        <button data-type="Strait" data-tip="${m(`Strait: centered vertical or horizontal depression`)}">S</button>
        <button data-type="Mask" data-tip="${m(`Mask: lower cells near edges or in map center`)}">M</button>
        <button data-type="Invert" data-tip="${m(`Invert heightmap along the axes`)}">I</button>
        <button data-type="Add" data-tip="${m(`Add or subtract value from all heights in range`)}">+</button>
        <button data-type="Multiply" data-tip="${m(`Multiply all heights in range by factor`)}">*</button>
        <button
          data-type="Smooth"
          data-tip="${m(`Smooth the map replacing cell heights by an average values of its neighbors`)}"
        >
          ~
        </button>
      </div>
      <div id="templateBody" data-changed="0" class="table" style="padding: 2px 0">
        <div data-type="Hill">
          <div class="icon-check" data-tip="${m(`Click to skip the step`)}"></div>
          <div style="width: 4em">${m(`Hill`)}</div>
          <i class="icon-trash-empty pointer" data-tip="${m(`Remove`)}"></i>
          <i class="icon-resize-vertical" data-tip="${m(`Drag to reorder`)}"></i>
          <span
            >y:<input class="templateY" data-tip="${m(`Y axis position in percentage (minY-maxY or Y)`)}" value="47-53"
          /></span>
          <span
            >x:<input class="templateX" data-tip="${m(`X axis position in percentage (minX-maxX or X)`)}" value="65-75"
          /></span>
          <span
            >h:<input
              class="templateHeight"
              data-tip="${m(`Blob maximum height, use hyphen to get a random number in range`)}"
              value="90-100"
          /></span>
          <span
            >n:<input
              class="templateCount"
              data-tip="${m(`Blobs to add, use hyphen to get a random number in range`)}"
              value="1"
          /></span>
        </div>
      </div>
      <div id="templateBottom">
        <button id="templateRun" data-tip="${m(`Execute the template`)}" class="icon-play-circled2"></button>
        <button id="templateUndo" data-tip="${m(`Undo the latest action`)}" class="icon-ccw" disabled></button>
        <button id="templateRedo" data-tip="${m(`Redo the action`)}" class="icon-cw" disabled></button>
        <button id="templateSave" data-tip="${m(`Download the template as a text file`)}" class="icon-download"></button>
        <button id="templateLoad" data-tip="${m(`Open previously downloaded template`)}" class="icon-upload"></button>
        <button
          id="templateCA"
          data-tip="${m(`Find or share custom template on Cartography Assets portal`)}"
          class="icon-drafting-compass"
        ></button>
        <button
          id="templateTutorial"
          data-tip="${m(`Open Template Editor Tutorial`)}"
          class="icon-info"
        ></button>
        <label
          data-tip="${m(`Enter seed for template to generate the same heightmap each time`)}"
        >
          ${m(`Seed`)}: <input id="templateSeed" value="" type="number" min="1" max="999999999" step="1" style="width: 8em" />
        </label>
      </div>
    </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,e);let t=s(`templateBody`);he(t,{items:`div`,handle:`.icon-resize-vertical`}),t.addEventListener(`click`,e=>{let n=e.target;n.classList.contains(`icon-check`)?(n.classList.remove(`icon-check`),n.classList.add(`icon-check-empty`),n.parentElement.style.opacity=`0.5`,t.dataset.changed=`1`):n.classList.contains(`icon-check-empty`)?(n.classList.add(`icon-check`),n.classList.remove(`icon-check-empty`),n.parentElement.style.opacity=`1`):n.classList.contains(`icon-trash-empty`)&&n.parentElement.remove()}),s(`templateEditor`).addEventListener(`keypress`,e=>{e.key===`Enter`&&(e.preventDefault(),Lt())}),s(`templateTools`).addEventListener(`click`,At),s(`templateSelect`).addEventListener(`change`,Ft),s(`templateRun`).addEventListener(`click`,Lt),s(`templateCA`).addEventListener(`click`,()=>ye(`https://cartographyassets.com/asset-category/specific-assets/azgaars-generator/templates`)),s(`templateTutorial`).addEventListener(`click`,()=>be(`Heightmap-template-editor`)),s(`templateUndo`).addEventListener(`click`,()=>Q(H.n-1)),s(`templateRedo`).addEventListener(`click`,()=>Q(H.n+1)),s(`templateSave`).addEventListener(`click`,Rt),s(`templateLoad`).addEventListener(`click`,zt)}function Je(){u.destroy(`imageConverter`);let e=`<div id="imageConverter" class="dialog stable">
      <div id="convertImageButtons">
        <button id="convertImageLoad" data-tip="${m(`Load image to convert`)}" class="icon-upload"></button>
        <button
          id="convertAutoLum"
          data-tip="${m(`Auto-assign colors based on liminosity (good for monochrome images)`)}"
          class="icon-adjust"
        ></button>
        <button
          id="convertAutoHue"
          data-tip="${m(`Auto-assign colors based on hue (good for colored images)`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="convertAutoFMG"
          data-tip="${m(`Auto-assign colors using generator scheme (for exported colored heightmaps)`)}"
          class="icon-layer-group"
        ></button>
        <button id="convertColorsButton" data-tip="${m(`Set maximum number of colors`)}" class="icon-signal"></button>
        <input id="convertColors" value="100" style="display: none" />
        <button
          id="convertCancel"
          data-tip="${m(`Cancel the conversion. Previous heightmap will be restored`)}"
          class="icon-cancel"
        ></button>
      </div>
      <div data-tip="${m(`Set opacity of the loaded image`)}" style="padding-top: 0.4em">
        <i>${m(`Overlay opacity`)}:</i><br />
        <input id="convertOverlay" type="range" min="0" max="1" step=".01" value="0" style="width: 12.6em" />
        <input id="convertOverlayNumber" type="number" min="0" max="1" step=".01" value="0" style="width: 4.2em" />
      </div>
      <div data-tip="${m(`Select a color to assign a height value`)}" id="colorsSelect" style="display: none">
        <i>${m(`Set height`)}: </i>
        <span id="colorsSelectValue"></span>
        <span>(<span id="colorsSelectFriendly">0</span>)</span><br />
        <div id="imageConverterPalette"></div>
      </div>
      <div data-tip="${m(`Select a color to re-assign the height value`)}" id="colorsAssigned" style="display: none">
        <i>${m(`Assigned colors`)} (<span id="colorsAssignedNumber"></span>):</i>
        <div id="colorsAssignedContainer" class="colorsContainer"></div>
      </div>
      <div data-tip="${m(`Select a color to assign a height value`)}" id="colorsUnassigned" style="display: none">
        <i>${m(`Unassigned colors`)} (<span id="colorsUnassignedNumber"></span>):</i>
        <div id="colorsUnassignedContainer" class="colorsContainer"></div>
      </div>
      <button
        id="convertComplete"
        data-tip="${p(m(`Complete the conversion`),m(`All unassigned colors will be considered as ocean`))}"
        style="margin: 0.4em 0"
        class="glow"
      >
        ${m(`Complete the conversion`)}
      </button>
    </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,e),c(`#imageConverterPalette`).selectAll(`div`).data(k(101)).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>z(1-(e<20?e-5:e)/100)).style(`width`,e=>e<40||e>68?`.2em`:`.1em`).on(`touchmove mousemove`,Wt).on(`click`,Yt),s(`convertImageLoad`).addEventListener(`click`,Vt),s(`convertAutoLum`).addEventListener(`click`,()=>Xt(`lum`)),s(`convertAutoHue`).addEventListener(`click`,()=>Xt(`hue`)),s(`convertAutoFMG`).addEventListener(`click`,()=>Xt(`scheme`)),s(`convertColorsButton`).addEventListener(`click`,Zt),s(`convertComplete`).addEventListener(`click`,$t),s(`convertCancel`).addEventListener(`click`,en),s(`convertOverlay`).addEventListener(`input`,function(){Qt(+this.value)}),s(`convertOverlayNumber`).addEventListener(`input`,function(){Qt(+this.value)})}var Ye=[];function Xe(){s(`paintBrushes`).addEventListener(`click`,ut),s(`applyTemplate`).addEventListener(`click`,Ot),s(`convertImage`).addEventListener(`click`,Ht),s(`heightmapPreview`).addEventListener(`click`,nn),s(`heightmap3DView`).addEventListener(`click`,T),s(`finalizeHeightmap`).addEventListener(`click`,tt);for(let e of We)s(e).addEventListener(`change`,function(){y.set(t=>t.app.heightmapEditor[e]=this.checked),e===`renderOcean`&&Y(),e!==`renderOcean`&&Ze()})}function Ze(){options.app.heightmapEditor.showDrainage?K():Ve()}function K(){if(options.app.mode!==`heightmap`||!options.app.heightmapEditor.showDrainage)return;let e=s(`heightmapEditMode`).innerHTML;ze(e!==`keep`&&options.app.heightmapEditor.allowErosion)}function Qe(e){u.message({title:m(`Edit Heightmap`),message:`${m(`Heightmap is a core element on which all other data (rivers, burgs, states etc) is based. So the best edit approach is to erase the secondary data and let the system automatically regenerate it on edit completion.`)}
    <p>${m(`Erase mode also allows you Convert an Image into a heightmap or use Template Editor.`)}</p>
    <p>${m(`You can keep the data, but you won't be able to change the coastline.`)}</p>
    <p>${m(`Try risk mode to change the coastline and keep the data. The data will be restored as much as possible, but it can cause unpredictable errors.`)}</p>
    <p>${m(`Please {{- save}} before editing the heightmap!`,{save:`<span id="modeDialogSave" class="pseudoLink">${m(`save the map`)}</span>`})}</p>
    <p style="margin-bottom: 0">${m(`Check out {{- wiki}} for guidance.`,{wiki:ve(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Heightmap-customization`,m(`wiki`))})}</p>`,width:`28em`,buttons:[{label:m(`Erase`),onClick:()=>q(`erase`,e)},{label:m(`Keep`),onClick:()=>q(`keep`,e)},{label:m(`Risk`),onClick:()=>q(`risk`,e)},{label:m(`Cancel`)}]}),s(`modeDialogSave`).addEventListener(`click`,()=>de.Save.toMachine())}function q(e,t){Ye=N.state.active,N.set([]),options.app.mode=`heightmap`,u.closeAll(),I(m(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),!0),s(`options`).querySelectorAll(`.tabcontent`).forEach(e=>{e.style.display=`none`}),s(`options`).querySelector(`.tab > .active`).classList.remove(`active`),s(`heightmapMenu`).style.display=`block`,s(`toolsTab`).classList.add(`active`),s(`heightmapEditMode`).innerHTML=e;for(let e of We)s(e).checked=options.app.heightmapEditor[e];e===`erase`?(w(),V.cellType=`all`):e===`keep`?(N.get(`landmass`).getEl().replaceChildren(),V.cellType=`land`):e===`risk`&&(W=grid.cells.h.slice(),c(`#deftemp`).selectAll(`#land, #water`).selectAll(`path`).remove(),c(`#deftemp`).select(`#featurePaths`).selectAll(`path`).remove(),c(`#viewbox`).selectAll(`#coastline use, #lakes path, #oceanLayers path`).remove(),V.cellType=`all`);let n=a(`cellTypeFilter`);n&&(n.value=V.cellType),F.set(B,`filters`,V),s(`applyTemplate`).style.display=e===`erase`?`inline-block`:`none`,s(`convertImage`).style.display=e===`erase`?`inline-block`:`none`,s(`allowErosionBox`).style.display=e===`keep`?`none`:`inline-block`;let r=s(`heightmapFinalize`);if(sessionStorage.getItem(`noExitButtonAnimation`))r.style.display=`block`;else{sessionStorage.setItem(`noExitButtonAnimation`,`true`),r.style.opacity=`0`;let e=12*s(`uiSize`).value*11;r.style.right=`${(P.width-e)/2}px`,r.style.bottom=`${P.height/2}px`,r.style.transform=`scale(2)`,r.style.display=`block`,c(`#heightmapFinalize`).transition().duration(1e3).style(`opacity`,1).transition().duration(2e3).ease(oe).style(`right`,`10px`).style(`bottom`,`10px`).style(`transform`,`scale(1)`)}let i=s(`layersPreset`);i.value=`heightmap`,i.disabled=!0,Y(),K(),c(`#viewbox`).on(`touchmove mousemove`,$e),c(`#map`).on(`dblclick.zoom`,null),t===`templateEditor`?Ot():t===`imageConverter`?Ht():ut()}function $e(e){let[t,n]=i(e,this),r=j.findCell(t,n);s(`heightmapInfoX`).innerHTML=String(f(t)),s(`heightmapInfoY`).innerHTML=String(f(n)),s(`heightmapInfoCell`).innerHTML=String(r),s(`heightmapInfoHeight`).innerHTML=`${grid.cells.h[r]} (${et(grid.cells.h[r])})`,s(`tooltip`).dataset.main&&ge();let o=a(`brushesButtons`)?.querySelector(`button.pressed`);o&&(o.id===`brushLine`?c(`#debug`).select(`line`).attr(`x2`,t).attr(`y2`,n):o.id===`brushFill`?ce():le(t,n,s(`heightmapBrushRadius`).valueAsNumber))}function et(e){return`${f(te(e)*A())} ${options.map.units.height.unit}`}async function tt(){if(c(`#viewbox`).select(`#heights`).selectAll(`*`).size()<200){I(m(`Insufficient land area. There should be at least 200 land cells!`),!1,`error`);return}H=Object.assign([],{n:0}),X(!0,!0),M.clearData(),options.app.mode=null,s(`heightmapMenu`).style.display=`none`,s(`options`).querySelector(`.tab > button.active`).id===`toolsTab`&&(s(`toolsContent`).style.display=`block`),s(`layersPreset`).disabled=!1,s(`heightmapFinalize`).style.display=`none`,u.closeAll(),D(),_e(),pe(),a(`preview`)?.remove(),a(`canvas3d`)&&l.View3d.enterStandard();let e=s(`heightmapEditMode`).innerHTML;try{e===`erase`?await nt():e===`keep`?rt():e===`risk`&&it()}catch(t){Ee.error(t);let n=m(`Failed to apply the edited heightmap: {{error}}`,{error:t.message});I(e===`risk`?p(n,m(`The map is unchanged`)):n,!1,`error`,6e3)}W=null,c(`#viewbox`).selectAll(`#heights`).remove(),Ve(),N.draw(`ocean`,`landmass`,`lakes`,`coastline`),N.set(Ye)}async function nt(){pack.cultures=[],pack.burgs=[],pack.states=[],pack.provinces=[],pack.religions=[],pack.relief=[];let e=options.app.heightmapEditor.allowErosion;await C.run({erosion:e})}function rt(){for(let e of pack.cells.i)pack.cells.h[e]=grid.cells.h[pack.cells.g[e]]}function it(){let e=grid.cells.h;grid.cells.h=W,re.applyHeights(e,{erosion:options.app.heightmapEditor.allowErosion}),E(),c(`#ice`).selectAll(`*`).remove()}function J(){let e=xe(H),t=grid.cells.h.reduce((t,n,r)=>n===e[r]?t:t+1,0);if(I(m(`Cells changed: {{cells}}`,{cells:t})),!t)return;let n=a(`cellTypeFilter`)?.value??V.cellType;if(n===`land`)for(let t of grid.cells.i)(e[t]<20||grid.cells.h[t]<20)&&(grid.cells.h[t]=e[t]);if(n===`water`)for(let t of grid.cells.i)(e[t]>=20||grid.cells.h[t]>=20)&&(grid.cells.h[t]=e[t]);Y(),Z()}var at=e=>ae.getColor(e);function Y(){let e=Array.from(grid.cells.i),t=options.app.heightmapEditor.renderOcean?e:e.filter(e=>grid.cells.h[e]>=20);c(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(j.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>at(grid.cells.h[e]))}function ot(e){let t=options.app.heightmapEditor.renderOcean;e.forEach(e=>{let n=c(`#viewbox`).select(`#heights`).select(`#cell${e}`);!t&&grid.cells.h[e]<20?n.remove():(n.size()||(n=c(`#viewbox`).select(`#heights`).append(`polygon`).attr(`points`,String(j.getPolygon(e))).attr(`id`,`cell${e}`)),n.attr(`fill`,at(grid.cells.h[e])))})}function st(){let e=grid.cells.h.reduce((e,t)=>t>=20?e+1:e,0);s(`landmassCounter`).textContent=`${e} (${f(e/grid.cells.i.length*100)}%)`,s(`landmassAverage`).textContent=String(f(v(grid.cells.h)??0))}function X(e,t){let n=(n,r)=>{let i=a(n);i&&(i.disabled=e);let o=a(r);o&&(o.disabled=t)};n(`undo`,`redo`),n(`templateUndo`,`templateRedo`)}function Z(e){let t=H.n;if(H=Object.assign(H.slice(0,t),{n:t+1}),H[t]=grid.cells.h.slice(),H.length>Ge){let e=H.length-Ge;H.splice(0,e),H.n-=e}X(H.n<=1,!0),e||(st(),ct())}function ct(){a(`preview`)&&rn(),a(`canvas3d`)&&l.View3d.redraw(),K()}function Q(e){H.n=e,X(H.n<=1,H.n>=H.length),H[H.n-1]!==void 0&&(grid.cells.h=H[H.n-1].slice(),Y(),st(),ct())}function lt(){H=Object.assign([],{n:0}),X(!0,!0),Z()}function ut(){a(`brushesPanel`)||(dt(),u.open(`brushesPanel`,{title:m(`Paint Brushes`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:ft}))}function dt(){u.destroy(`brushesPanel`);let e=`<div id="brushesPanel" class="dialog stable">
    <div id="brushesButtons" style="display: inline-block">
      <button id="brushRaise" data-tip="${m(`Raise brush: increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,39 h60 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushElevate" data-tip="${m(`Elevate brush: drag to gradually increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 q30,-35 60,0 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLower" data-tip="${m(`Lower brush: drag to decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,78 h60" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDepress" data-tip="${m(`Depress brush: drag to gradually decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,63 q30,35 60,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushAlign" data-tip="${m(`Align brush: drag to set height of cells in radius to height of the cell at mousepoint`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 h56 m0,20 h-56" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushSmooth" data-tip="${m(`Smooth brush: drag to level height of cells in radius to height of adjacent cells`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,60 q15,-15 30,0 q15,15 35,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDisrupt" data-tip="${m(`Disrupt brush: drag to randomize height of cells in radius based on Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,63 l15,-13 15,20 15,-20 15,19 15,-14" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushFill" data-tip="${m(`Fill: click enclosed water or same-height land area to create a cone blob`)}">
        <svg viewBox="20 10 60 60" height="1em" width="1.6em">
          <path d="M30,70 h40 M30,70 q0,-20 20,-20 q20,0 20,20" fill="none" stroke="#000" stroke-width="5" />
          <path d="M50,20 v25 M50,20 l-10,8 M50,20 l10,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLine" data-tip="${m(`Line: select two points to change heights along the line`)}">
        <svg viewBox="0 -5 100 100" height="1em" width="1.6em">
          <path d="M0 90 L100 10" fill="none" stroke="#000" stroke-width="7"></path>
        </svg>
      </button>
    </div>
    <div id="brushesSliders" style="display: none">
      <div data-tip="${p(m(`Change brush size`),m(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapBrushRadius" data-brush-size min="1" max="100" value="25">
          <div style="width: 3.5em">${m(`Radius`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${m(`Change brush power`)}">
        <slider-input id="heightmapBrushPower" data-brush-size min="1" max="10" value="5">
          <div style="width: 3.5em">${m(`Power`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="lineSlider" style="display: none">
      <div data-tip="${p(m(`Change tool power`),m(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapLinePower" data-brush-size min="-100" max="100" value="30">
          <div style="width: 5.5em">${m(`Power`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${m(`Change line randomness. Zero makes the line as straight as possible`)}">
        <slider-input id="heightmapLineRandomness" min="0" max="100" value="30">
          <div style="width: 5.5em">${m(`Randomness`)}:</div>
        </slider-input>
      </div>
    </div>
    <div data-tip="${m(`Restrict brush to specific cell types`)}" style="margin-bottom: 0.6em">
      <label for="cellTypeFilter"><i>${m(`Cells to change`)}:</i></label>
      <select id="cellTypeFilter">
        <option value="all" ${V.cellType===`all`?`selected`:``}>${m(`all cells`)}</option>
        <option value="land" ${V.cellType===`land`?`selected`:``}>${m(`only land cells`)}</option>
        <option value="water" ${V.cellType===`water`?`selected`:``}>${m(`only water cells`)}</option>
      </select>
    </div>
    <div id="modifyButtons">
      <button id="undo" data-tip="${m(`Undo the latest action (Ctrl + Z)`)}" class="icon-ccw" disabled></button>
      <button id="redo" data-tip="${m(`Redo the action (Ctrl + Y)`)}" class="icon-cw" disabled></button>
      <button id="rescaleShow" data-tip="${m(`Show`)}" class="icon-exchange"></button>
      <button id="rescaleCondShow" data-tip="${m(`Rescaler: change height if condition is fulfilled`)}" class="icon-if"></button>
      <button id="smoothHeights" data-tip="${m(`Smooth all heights a bit`)}" class="icon-smooth"></button>
      <button id="disruptHeights" data-tip="${m(`Disrupt (randomize) heights a bit`)}" class="icon-disrupt"></button>
      <button id="brushClear" data-tip="${m(`Set height for all cells to 0 (erase the map)`)}" class="icon-eraser"></button>
    </div>
    <div id="rescaleSection" style="display: none">
      <button id="rescaleHide" data-tip="${m(`Hide`)}" class="icon-exchange"></button>
      <input id="rescaler" data-tip="${m(`Change height for all cells`)}" type="range" min="-10" max="10" step="1" value="0" />
    </div>
    <div
      id="rescaleCondSection"
      data-tip="${m(`If height is greater or equal to X and less or equal to Y, then perform an operation Z with operand V`)}"
      style="display: none"
    >
      <button id="rescaleCondHide" data-tip="${m(`Hide`)}" class="icon-if"></button>
      <label>h ≥</label>
      <input id="rescaleLower" value="20" type="number" min="0" max="100" />
      <label>≤</label>
      <input id="rescaleHigher" value="100" type="number" min="1" max="100" />
      <label>⇒</label>
      <select id="conditionSign">
        <option value="multiply" selected>×</option>
        <option value="divide">÷</option>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="exponent">^</option>
      </select>
      <input id="rescaleModifier" type="number" value="0.9" min="0" max="1.5" step="0.01" />
      <button id="rescaleExecute" data-tip="${m(`Click to perform an operation`)}" class="icon-play-circled2"></button>
    </div>
  </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,e),pt()}function ft(){mt(),u.destroy(`brushesPanel`)}function pt(){s(`brushesButtons`).addEventListener(`click`,ht),s(`cellTypeFilter`).addEventListener(`change`,St),s(`undo`).addEventListener(`click`,()=>Q(H.n-1)),s(`redo`).addEventListener(`click`,()=>Q(H.n+1)),s(`rescaleShow`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`none`,s(`rescaleSection`).style.display=`block`}),s(`rescaleHide`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`block`,s(`rescaleSection`).style.display=`none`}),s(`rescaler`).addEventListener(`change`,e=>Ct(e.target.valueAsNumber)),s(`rescaleCondShow`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`none`,s(`rescaleCondSection`).style.display=`block`}),s(`rescaleCondHide`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`block`,s(`rescaleCondSection`).style.display=`none`}),s(`rescaleExecute`).addEventListener(`click`,wt),s(`smoothHeights`).addEventListener(`click`,Tt),s(`disruptHeights`).addEventListener(`click`,Et),s(`brushClear`).addEventListener(`click`,Dt)}function mt(){let e=document.querySelector(`#brushesButtons > button.pressed`);e&&e.classList.remove(`pressed`),D(),c(`#map`).on(`dblclick.zoom`,null),c(`#viewbox`).on(`touchmove mousemove`,$e),c(`#debug`).selectAll(`#brushCircle, .lineCircle`).remove(),ce(),s(`brushesSliders`).style.display=`none`,s(`lineSlider`).style.display=`none`}function ht(e){let t=e.target.closest(`#brushesButtons > button`);if(!t)return;if(t.classList.contains(`pressed`)){mt();return}mt(),t.classList.add(`pressed`);let n=s(`heightmapBrushRadius`).parentElement;n&&(n.style.display=t.id===`brushFill`?`none`:``),t.id===`brushLine`?(s(`lineSlider`).style.display=`block`,c(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,gt)):t.id===`brushFill`?(s(`brushesSliders`).style.display=`block`,c(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,_t)):(s(`brushesSliders`).style.display=`block`,c(`#viewbox`).style(`cursor`,`crosshair`).call(ne().on(`start`,bt)))}function gt(e){let[t,n]=i(e,this),r=j.findCell(t,n),a=c(`#debug`).selectAll(`.lineCircle`);if(!a.size()){c(`#debug`).append(`line`).attr(`id`,`brushCircle`).attr(`x1`,t).attr(`y1`,n).attr(`x2`,t).attr(`y2`,n),c(`#debug`).append(`circle`).attr(`data-cell`,r).attr(`class`,`lineCircle`).attr(`cx`,t).attr(`cy`,n).attr(`fill`,`yellow`).attr(`stroke`,`#333`);return}let o=+a.attr(`data-cell`);c(`#debug`).selectAll(`*`).remove();let l=s(`heightmapLinePower`).valueAsNumber;if(l===0){I(m(`Power should not be zero`),!1,`error`);return}let u=s(`heightmapLineRandomness`).valueAsNumber/200,d=grid.cells.h,f=l>0?M.addRange.bind(M):M.addTrough.bind(M);M.setGraph(grid),f(`1`,String(Math.abs(l)),``,``,o,r,u);let p=M.getHeights(),h=s(`cellTypeFilter`).value,g=[];for(let e=0;e<d.length;e++)p[e]!==d[e]&&(h===`land`&&d[e]<20||h===`water`&&d[e]>=20||(d[e]=p[e],g.push(e)));ot(g),Z()}function _t(e){let[t,n]=i(e,this),r=j.findCell(t,n),a=grid.cells.h[r],o=a<20,c=s(`cellTypeFilter`).value;if(c===`water`){I(m(`Fill brush is not available with 'only water cells' filter`),!1,`error`);return}if(c===`land`&&o){I(m(`Land filter is active, water areas cannot be filled`),!1,`error`);return}let{selection:l,reachedBorder:u}=vt(r,o,a);if(l.length<3){I(m(`No enclosed area found to fill`),!1,`error`);return}if(o&&u){I(m(`Selected water area is open to map border and is not enclosed`),!1,`error`);return}let d=yt(l,o,a);d.length&&(ot(d),J())}function vt(e,t,n){let{h:r,c:i,i:a}=grid.cells,o=new Uint8Array(a.length),s=[e],c=[],l=!1;for(;s.length;){let e=s.pop();o[e]||(o[e]=1,(t?r[e]<20:r[e]===n)&&(c.push(e),grid.cells.b[e]&&(l=!0),i[e].forEach(e=>{o[e]||s.push(e)})))}return{selection:c,reachedBorder:l}}function yt(e,t,n){let r=s(`heightmapBrushPower`).valueAsNumber*10,{h:i,c:a,i:o}=grid.cells,c=new Uint8Array(o.length),l=new Uint16Array(o.length),u=[];e.forEach(e=>{c[e]=1});let d=[],f=0;for(e.forEach(e=>{a[e].some(e=>!c[e])&&(c[e]=2,d.push(e))});f<d.length;){let e=d[f++],t=l[e]+1;a[e].forEach(e=>{c[e]===1&&(c[e]=2,l[e]=t,d.push(e))})}let p=x(e,e=>l[e])||0,m=t?20:n;return e.forEach(e=>{let t=p?l[e]/p:1,n=Math.max(1,Math.round(r*t)),a=h(m+n,0,100);a!==i[e]&&(i[e]=a,u.push(e))}),u}function bt(e){let t=s(`heightmapBrushRadius`).valueAsNumber,[n,r]=i(e,this),a=j.findCell(n,r),o=Se(t/2,(e,n)=>{let r=j.findAll(e,n,t),i=r,o=s(`cellTypeFilter`).value;o===`land`?i=r.filter(e=>grid.cells.h[e]>=20):o===`water`&&(i=r.filter(e=>grid.cells.h[e]<20)),i?.length&&xt(i,a)});o.moveTo(n,r),e.on(`drag`,e=>{let[n,r]=i(e,this);le(n,r,t),o.moveTo(n,r)}),e.on(`end`,J)}function xt(e,t){let n=s(`heightmapBrushPower`).valueAsNumber,r=g(n,1),i=s(`cellTypeFilter`).value===`land`,a=s(`cellTypeFilter`).value===`water`,o=e=>h(e,i?20:0,a?19:100),c=grid.cells.h,l=document.querySelector(`#brushesButtons > button.pressed`).id;l===`brushRaise`?e.forEach(e=>{c[e]=!a&&c[e]<20?20:o(c[e]+n)}):l===`brushElevate`?e.forEach((t,n)=>{c[t]=o(c[t]+r(n/Math.max(e.length-1,1)))}):l===`brushLower`?e.forEach(e=>{c[e]=o(c[e]-n)}):l===`brushDepress`?e.forEach((t,n)=>{c[t]=o(c[t]-r(n/Math.max(e.length-1,1)))}):l===`brushAlign`?e.forEach(e=>{c[e]=o(c[t])}):l===`brushSmooth`?e.forEach(e=>{c[e]=f(((v(grid.cells.c[e].filter(e=>i?c[e]>=20:!a||c[e]<20).map(e=>c[e]))??0)+c[e]*(10-n)+.6)/(11-n),1)}):l===`brushDisrupt`&&e.forEach(e=>{c[e]=c[e]<15?c[e]:o(c[e]+n/1.6-Math.random()*n)}),ot(e)}function St(){let e=s(`cellTypeFilter`);e.value===`land`&&s(`heightmapEditMode`).innerHTML===`keep`&&(I(m(`You cannot change the coastline in 'Keep' edit mode`),!1,`error`),e.value=`all`),V.cellType=e.value,F.set(B,`filters`,V)}function Ct(e){let t=s(`cellTypeFilter`).value===`land`,n=s(`cellTypeFilter`).value===`water`;grid.cells.h=grid.cells.h.map(r=>{if(t&&(r<20||r+e<20)||n&&r>=20)return r;let i=d(r+e);return n?Math.min(i,19):i}),J(),s(`rescaler`).value=`0`}function wt(){let e=`${s(`rescaleLower`).value}-${s(`rescaleHigher`).value}`,t=s(`conditionSign`).value,n=s(`rescaleModifier`).valueAsNumber;Number.isNaN(n)?I(m(`Operand should be a number`),!1,`error`):(t===`add`||t===`subtract`)&&!Number.isInteger(n)?I(m(`Operand should be an integer`),!1,`error`):(M.setGraph(grid),t===`multiply`?M.modify(e,0,n,0):t===`divide`?M.modify(e,0,1/n,0):t===`add`?M.modify(e,n,1,0):t===`subtract`?M.modify(e,-1*n,1,0):t===`exponent`&&M.modify(e,0,1,n),grid.cells.h=M.getHeights(),J())}function Tt(){M.setGraph(grid),M.smooth(4,1.5),grid.cells.h=M.getHeights(),J()}function Et(){grid.cells.h=grid.cells.h.map(e=>e<15?e:d(e+2.5-Math.random()*4)),J()}function Dt(){let e=s(`cellTypeFilter`).value;e===`land`?I(m(`Not allowed when 'only land cells' filter is set`),!1,`error`):e===`water`?I(m(`Not allowed when 'only water cells' filter is set`),!1,`error`):grid.cells.h.some(e=>e)?(grid.cells.h=new Uint8Array(grid.cells.i.length),c(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Z()):I(m(`Heightmap is already cleared, please do not click twice if not required`),!1,`error`)}function Ot(){a(`templateEditor`)||(qe(),u.open(`templateEditor`,{title:m(`Template Editor`),width:`fit-content`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:kt}))}function kt(){u.destroy(`templateEditor`)}function At(e){let t=e.target;if(t.tagName!==`BUTTON`)return;let n=t.dataset.type;s(`templateBody`).dataset.changed=`1`,jt(n)}function jt(e,t,n,r,i){let a=s(`templateBody`);a.insertAdjacentHTML(`beforeend`,Nt(e,t,n,r,i));let o=a.querySelector(`div:last-child > span > .templateDist`);if(o&&o.addEventListener(`change`,Pt),n&&o&&o.tagName===`SELECT`){for(let e of Array.from(o.options))e.value===n&&(o.value=n);if(o.value!==n){let e=document.createElement(`option`);e.value=e.innerHTML=n,o.add(e),o.value=n}}}var Mt={Hill:m(`Hill`),Pit:m(`Pit`),Range:m(`Range`),Trough:m(`Trough`),Strait:m(`Strait`),Mask:m(`Mask`),Invert:m(`Invert`),Add:m(`Add`),Multiply:m(`Multiply`),Smooth:m(`Smooth`)};function Nt(e,t,n,r,i){let a=`<i class="icon-trash-empty pointer" data-tip="${m(`Remove`)}"></i>`,o=`<div class="icon-check" data-tip="${m(`Click to skip the step`)}"></div>`,s=`<i class="icon-resize-vertical" data-tip="${m(`Drag to reorder`)}"></i>`,c=`<div data-type="${e}">${o}<div style="width:4em">${Mt[e]??e}</div>${a}${s}`,l=`<span>y:
      <input class="templateY" data-tip="${m(`Placement range percentage along Y axis (minY-maxY)`)}" value=${i||`20-80`} />
    </span>`,u=`<span>x:
      <input class="templateX" data-tip="${m(`Placement range percentage along X axis (minX-maxX)`)}" value=${r||`15-85`} />
    </span>`,d=`<span>h:
      <input class="templateHeight" data-tip="${m(`Blob maximum height, use hyphen to get a random number in range`)}" value=${n||`40-50`} />
    </span>`,f=`<span>n:
      <input class="templateCount" data-tip="${m(`Blobs to add, use hyphen to get a random number in range`)}" value=${t||`1-2`} />
    </span>`;return e===`Hill`||e===`Pit`||e===`Range`||e===`Trough`?`${c}${l}${u}${d}${f}</div>`:e===`Strait`?`${c}
      <span>d:
        <select class="templateDist" data-tip="${m(`Strait direction`)}">
          <option value="vertical" selected>${m(`vertical`)}</option>
          <option value="horizontal">${m(`horizontal`)}</option>
        </select>
      </span>
      <span>w:
        <input class="templateCount" data-tip="${m(`Strait width, use hyphen to get a random number in range`)}" value=${t||`2-7`} />
      </span>
    </div>`:e===`Invert`?`${c}
      <span>${m(`by`)}:
        <select class="templateDist" data-tip="${m(`Mirror heightmap along axis`)}" style="width: 7.8em">
          <option value="x" selected>x</option>
          <option value="y">y</option>
          <option value="xy">${m(`both`)}</option>
        </select>
      </span>
      <span>n:
        <input class="templateCount" data-tip="${m(`Probability of inversion, range 0-1`)}" value=${t||`0.5`} />
      </span>
    </div>`:e===`Mask`?`${c}
      <span>f:
        <input class="templateCount"
          data-tip="${m(`Set masking fraction. 1 - full insulation (prevent land on map edges), 2 - half-insulation, etc. Negative number to inverse the effect`)}"
          type="number" min=-10 max=10 value=${t||1} />
      </span>
    </div>`:e===`Add`?`${c}
      <span>${m(`to`)}:
        <select class="templateDist" data-tip="${m(`Change only land or all cells`)}">
          <option value="all" selected>${m(`all cells`)}</option>
          <option value="land">${m(`land only`)}</option>
          <option value="interval">${m(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${m(`Add value to height of all cells (negative values are allowed)`)}"
        type="number" value=${t||-10} min=-100 max=100 step=1 />
      </span>
    </div>`:e===`Multiply`?`${c}
      <span>${m(`to`)}:
        <select class="templateDist" data-tip="${m(`Change only land or all cells`)}">
          <option value="all" selected>${m(`all cells`)}</option>
          <option value="land">${m(`land only`)}</option>
          <option value="interval">${m(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${m(`Multiply all cells Height by the value`)}" type="number"
          value=${t||1.1} min=0 max=10 step=.1 />
      </span>
    </div>`:e===`Smooth`?`${c}
      <span>f:
        <input class="templateCount" data-tip="${m(`Set smooth fraction. 1 - full smooth, 2 - half-smooth, etc.`)}"
          type="number" min=1 max=10 step=1 value=${t||2} />
      </span>
    </div>`:``}function Pt(e){let t=e.target;t.value===`interval`&&u.prompt(m(`Set a height interval. Avoid space, use hyphen as a separator`),{default:`17-20`},e=>{let n=document.createElement(`option`);n.value=n.innerHTML=String(e),t.add(n),t.value=String(e)})}function Ft(e){let t=s(`templateBody`),n=t.querySelectorAll(`div`).length,r=+t.getAttribute(`data-changed`),i=e.target.value;!n||!r?It(i):u.message({message:m(`Are you sure you want to select a different template? All changes will be lost.`),title:m(`Change Template`),buttons:[{label:m(`Change`),onClick:()=>{It(i)}},{label:m(`Cancel`)}]})}function It(e){let t=s(`templateBody`);t.setAttribute(`data-changed`,`0`),t.innerHTML=``;let n=b[e]?.template;if(!n)return;let r=n.split(`
`);if(!r.length)I(m(`Heightmap template: no steps defined`),!1,`error`);else for(let e of r){let t=e.trim().split(` `);jt(t[0],t[1],t[2],t[3],t[4])}}function Lt(){let e=s(`templateBody`).querySelectorAll(`#templateBody > div`);if(!e.length)return;let t=s(`templateSeed`).value;Math.random=(0,Oe.default)(t||_()),grid.cells.h=new Uint8Array(grid.points.length),M.setGraph(grid),lt();for(let t of e){if(t.style.opacity===`0.5`)continue;let e=t.querySelector(`.templateCount`)?.value||``,n=t.querySelector(`.templateHeight`)?.value||``,r=t.querySelector(`.templateDist`)?.value||``,i=t.querySelector(`.templateX`)?.value||``,a=t.querySelector(`.templateY`)?.value||``,o=t.dataset.type;o===`Hill`?M.addHill(e,n,i,a):o===`Pit`?M.addPit(e,n,i,a):o===`Range`?M.addRange(e,n,i,a):o===`Trough`?M.addTrough(e,n,i,a):o===`Strait`?M.addStrait(e,r):o===`Mask`?M.mask(+e):o===`Invert`?M.invert(+e,r):o===`Add`?M.modify(r,+e,1):o===`Multiply`?M.modify(r,0,+e):o===`Smooth`&&M.smooth(+e),grid.cells.h=M.getHeights(),Z(`noStat`)}grid.cells.h=M.getHeights(),st(),Y(),ct()}function Rt(){let e=s(`templateBody`);e.dataset.changed=`0`;let t=e.querySelectorAll(`#templateBody > div`);if(!t.length)return;let n=``;for(let e of Array.from(t)){if(e.style.opacity===`0.5`)continue;let t=e.getAttribute(`data-type`),r=e.querySelector(`.templateCount`)?.value||`0`,i=e.querySelector(`.templateHeight`)?.value||e.querySelector(`.templateDist`)?.value||`0`,a=e.querySelector(`.templateX`)?.value||`0`,o=e.querySelector(`.templateY`)?.value||`0`;n+=`${t} ${r} ${i} ${a} ${o}\r\n`}let r=`template_${Date.now()}.txt`;we(n,r)}function zt(){U??=Ce(`.txt`),U.onchange=()=>Te(U,Bt),U.click()}function Bt(e){let t=e.split(/\r?\n/).filter(Boolean);if(!t.length)I(m(`Cannot parse the template, please check the file`),!1,`error`);else{s(`templateBody`).innerHTML=``;for(let e of t){let t=e.split(` `);t.length===5?jt(t[0],t[1],t[2],t[3],t[4]):Ee.error(`Cannot parse step, wrong arguments count`,e)}}}function Vt(){G??=Ce(`image/*`),G.onchange=()=>Gt.call(G),G.click()}function Ht(){if(a(`imageConverter`))return;Vt(),u.closeAll(`#imageConverter`),Je(),u.open(`imageConverter`,{title:m(`Image Converter`),maxHeight:P.height*.8,width:`20em`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},beforeClose:tn});let e=document.createElement(`canvas`);e.id=`canvas`,e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,s(`optionsContainer`)),Qt(0),Ut(!0),_e(),I(m(`Image Converter is opened. Upload image and assign height value for each color`),!1,`warn`),grid.cells.h=new Uint8Array(grid.cells.i.length),c(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Z()}function Ut(e){for(let t of[`customizeTools`,`customizeOptions`]){let n=s(t);n.inert=e,n.style.opacity=e?`0.5`:``}s(`heightmapFinalize`).style.display=e?`none`:`block`}function Wt(){let e=+this.getAttribute(`data-color`);s(`colorsSelectValue`).innerHTML=String(e),s(`colorsSelectFriendly`).innerHTML=et(e);let t=s(`imageConverterPalette`).querySelector(`.hoveredColor`);t&&(t.className=``),this.className=`hoveredColor`}function Gt(){let e=this.files[0];this.value=``;let t=new FileReader,n=new Image;n.onload=async()=>{let e=await Pe(n);if(!a(`imageConverter`))return;let t=a(`imageToConvert`);e?(e.id=`imageToConvert`,e.style.display=`none`,t?t.replaceWith(e):document.body.appendChild(e),me(),Kt(+s(`convertColors`).value),pe()):t||en()},t.onloadend=()=>{n.src=t.result},t.readAsDataURL(e)}function Kt(e){let t=a(`imageToConvert`);if(!t)return;let n=document.createElement(`canvas`);n.width=grid.cellsX,n.height=grid.cellsY,n.getContext(`2d`).drawImage(t,0,0,grid.cellsX,grid.cellsY);let r=new ke.default({colors:e});r.sample(n);let i=r.reduce(n),o=r.palette(!0);c(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),c(`#imageConverter`).selectAll(`div.color-div`).remove(),s(`colorsSelect`).style.display=`block`,s(`colorsUnassigned`).style.display=`block`,s(`colorsAssigned`).style.display=`none`,n.remove(),c(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(Array.from(grid.cells.i)).join(`polygon`).attr(`points`,e=>String(j.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>`rgb(${i[e*4]}, ${i[e*4+1]}, ${i[e*4+2]})`).on(`click`,qt);let l=o.map(e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`);c(`#colorsUnassignedContainer`).selectAll(`div`).data(l).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>e).attr(`class`,`color-div`).on(`click`,Jt),s(`colorsUnassignedNumber`).innerHTML=String(l.length)}function qt(){let e=this.getAttribute(`fill`);s(`imageConverter`).querySelector(`div[data-color="${e}"]`)?.click()}function Jt(){c(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).attr(`class`,null);let e=this.classList.contains(`selectedColor`),t=s(`imageConverter`).querySelector(`div.selectedColor`);t&&t.classList.remove(`selectedColor`);let n=s(`imageConverterPalette`).querySelector(`div.hoveredColor`);if(n&&n.classList.remove(`hoveredColor`),s(`colorsSelectValue`).innerHTML=s(`colorsSelectFriendly`).innerHTML=`0`,e)return;if(this.classList.add(`selectedColor`),this.dataset.height){let e=+this.dataset.height;s(`imageConverterPalette`).querySelector(`div[data-color="${e}"]`)?.classList.add(`hoveredColor`),s(`colorsSelectValue`).innerHTML=String(e),s(`colorsSelectFriendly`).innerHTML=et(e)}let r=this.getAttribute(`data-color`);c(`#viewbox`).select(`#heights`).selectAll(`polygon.selectedCell`).classed(`selectedCell`,!1),c(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${r}']`).classed(`selectedCell`,!0)}function Yt(){let e=+this.dataset.color,t=z(1-(e<20?e-5:e)/100),n=s(`imageConverter`).querySelector(`div.selectedColor`);n.style.backgroundColor=t,n.setAttribute(`data-color`,t),n.setAttribute(`data-height`,String(e)),c(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).each(function(){this.setAttribute(`fill`,t),this.setAttribute(`data-height`,String(e))}),n.parentNode.id===`colorsUnassignedContainer`&&(s(`colorsAssignedContainer`).appendChild(n),s(`colorsAssigned`).style.display=`block`,s(`colorsUnassignedNumber`).innerHTML=String(s(`colorsUnassignedContainer`).childElementCount-2),s(`colorsAssignedNumber`).innerHTML=String(s(`colorsAssignedContainer`).childElementCount-2))}function Xt(e){let t=s(`colorsUnassignedContainer`),n=t.querySelectorAll(`div`);if(!n.length&&(Kt(+s(`convertColors`).value),n=t.querySelectorAll(`div`),!n.length)){I(m(`No unassigned colors. Please load an image and click the button again`),!1,`error`);return}let i=e=>{let t=r(e).h;return t>300&&(t-=360),t>170?Math.abs(t-250)/3|0:Math.abs(t-250+20)/3|0},a=e=>{let t=ee(e).l;return t<13?t/13*20|0:t|0},o=k(101).map(e=>at(e)),l=o.map(e=>r(e).h|0),u=e=>{let t=o.indexOf(e);if(t!==-1)return t;let n=r(e).h,i=l.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e);return l.indexOf(i)},d=[],f=s(`colorsAssignedContainer`);n.forEach(t=>{let n=t.dataset.color,r=e===`hue`?i(n):e===`lum`?a(n):u(n),o=z(1-(r<20?(r-5)/100:r/100));c(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${n}']`).attr(`fill`,o).attr(`data-height`,r),d[r]?t.remove():(t.style.backgroundColor=t.dataset.color=o,t.dataset.height=String(r),f.appendChild(t),d[r]=!0)}),Array.from(f.children).sort((e,t)=>+e.dataset.height-t.dataset.height).forEach(e=>{f.appendChild(e)}),s(`colorsAssigned`).style.display=`block`,s(`colorsUnassigned`).style.display=`none`,s(`colorsAssignedNumber`).innerHTML=String(f.childElementCount-2)}function Zt(){u.prompt(`${m(`Set maximum number of colors`)}<br>${m(`An actual number is usually lower and depends on color scheme`)}`,{default:+s(`convertColors`).value,step:1,min:3,max:255},e=>{s(`convertColors`).value=String(e),Kt(+e)})}function Qt(e){s(`convertOverlay`).value=s(`convertOverlayNumber`).value=String(e),s(`canvas`).style.opacity=String(e),me()}function $t(){s(`colorsAssignedContainer`).childElementCount<3?I(m(`Please assign colors to heights first`),!1,`error`):(c(`#viewbox`).select(`#heights`).selectAll(`polygon`).each(function(){let e=+(this.dataset.height??`0`)||0,t=+this.id.slice(4);grid.cells.h[t]=e}),c(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),J(),$())}function en(){$(),c(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),Q(H.n-1)}function $(){a(`canvas`)?.remove(),a(`imageToConvert`)?.remove(),Ut(!1),c(`#imageConverter`).selectAll(`div.color-div`).remove(),s(`colorsAssigned`).style.display=`none`,s(`colorsUnassigned`).style.display=`none`,s(`colorsSelectValue`).innerHTML=s(`colorsSelectFriendly`).innerHTML=`0`,c(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null),I(m(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),!0),u.destroy(`imageConverter`),ut()}function tn(){return u.message({message:m(`Are you sure you want to close the Image Converter? Click “Cancel” to keep editing. Click “Complete” to apply the conversion and close the tool. Click “Close” to discard the conversion and restore the previous heightmap.`),title:m(`Close Image Converter`),buttons:[{label:m(`Cancel`)},{label:m(`Complete`),onClick:()=>{$t()}},{label:m(`Close`),onClick:()=>{$(),c(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),Q(H.n-1)}}]}),!1}function nn(){let e=a(`preview`);if(e){e.remove();return}let t=document.createElement(`canvas`);t.id=`preview`;let n=j.getRaster();t.width=n.width,t.height=n.height,document.body.insertBefore(t,s(`optionsContainer`)),t.addEventListener(`mouseover`,()=>I(m(`Heightmap preview. Click to download a screen-sized image`))),t.addEventListener(`click`,an),rn()}function rn(){let e=s(`preview`).getContext(`2d`),t=j.getRaster(),n=e.createImageData(t.width,t.height);j.rasterize(grid.cells.h,t).forEach((e,t)=>{let r=(e<20?Math.max(e/1.5,0):e)/100*255,i=t*4;n.data[i]=r,n.data[i+1]=r,n.data[i+2]=r,n.data[i+3]=255}),e.putImageData(n,0,0)}function an(){let e=s(`preview`).toDataURL(`image/png`),t=new Image;t.src=e,t.onload=()=>{let e=document.createElement(`canvas`),n=e.getContext(`2d`);e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,s(`optionsContainer`)),n.drawImage(t,0,0,options.map.graph.width,options.map.graph.height);let r=e.toDataURL(`image/png`),i=document.createElement(`a`);i.download=`${fe(`Heightmap`)}.png`,i.href=r,i.click(),e.remove()}}var on={open:Ke,redrawDrainage:K};export{on as HeightmapEditor};