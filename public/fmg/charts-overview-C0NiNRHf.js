import{B as e,i as t,r as n,z as r}from"./node-utils-B_ltDMkX.js";import{at as i,fr as a,gr as o,hr as s,ln as c,mr as l,pr as u,ur as d}from"./options-model-5xFa6JmK.js";import{l as f}from"./prosperity-CB44SBAb.js";import{t as p}from"./production-generator-TDy2O3Ax.js";import{t as m}from"./map-history-D7pG1XbF.js";import{n as ee,r as h}from"./axis-ChvWZg1j.js";import{S as g,h as _,i as v,n as y,o as b,s as x}from"./units-CvfTCmFj.js";import{t as S}from"./csv-BIk37V5S.js";import{n as C}from"./file-name-B95gRTjS.js";import{t as w}from"./dialog-BN3orRyU.js";import{s as T}from"./tooltips-i3Zr-sKu.js";import{r as E}from"./local-db-TeeI9UQv.js";import{_ as D,f as O,o as k,p as A}from"./pack-generator-3uC3ZCaw.js";import{D as j,O as M,r as N}from"./index-B8E37wA2.js";import{s as P,t as te}from"./linear-BU6AaHno.js";import{y as F}from"./color-utils-WXTirorG.js";function ne(t){return r(e(t).call(document.documentElement))}var I=Symbol(`implicit`);function L(){var e=new s,t=[],n=[],r=I;function i(i){let a=e.get(i);if(a===void 0){if(r!==I)return r;e.set(i,a=t.push(i)-1)}return n[a%n.length]}return i.domain=function(n){if(!arguments.length)return t.slice();t=[],e=new s;for(let r of n)e.has(r)||e.set(r,t.push(r)-1);return i},i.range=function(e){return arguments.length?(n=Array.from(e),i):n.slice()},i.unknown=function(e){return arguments.length?(r=e,i):r},i.copy=function(){return L(t,n).unknown(r)},P.apply(i,arguments),i}function R(){var e=L().unknown(void 0),t=e.domain,n=e.range,r=0,i=1,a,o,s=!1,c=0,l=0,u=.5;delete e.unknown;function d(){var e=t().length,d=i<r,f=d?i:r,p=d?r:i;a=(p-f)/Math.max(1,e-c+l*2),s&&(a=Math.floor(a)),f+=(p-f-a*(e-c))*u,o=a*(1-c),s&&(f=Math.round(f),o=Math.round(o));var m=F(e).map(function(e){return f+a*e});return n(d?m.reverse():m)}return e.domain=function(e){return arguments.length?(t(e),d()):t()},e.range=function(e){return arguments.length?([r,i]=e,r=+r,i=+i,d()):[r,i]},e.rangeRound=function(e){return[r,i]=e,r=+r,i=+i,s=!0,d()},e.bandwidth=function(){return o},e.step=function(){return a},e.round=function(e){return arguments.length?(s=!!e,d()):s},e.padding=function(e){return arguments.length?(c=Math.min(1,l=+e),d()):c},e.paddingInner=function(e){return arguments.length?(c=Math.min(1,e),d()):c},e.paddingOuter=function(e){return arguments.length?(l=+e,d()):l},e.align=function(e){return arguments.length?(u=Math.max(0,Math.min(1,e)),d()):u},e.copy=function(){return R(t(),[r,i]).round(s).paddingInner(c).paddingOuter(l).align(u)},P.apply(d(),arguments)}function z(e,t){if((o=e.length)>1)for(var n=1,r,i,a=e[t[0]],o,s=a.length;n<o;++n)for(i=a,a=e[t[n]],r=0;r<s;++r)a[r][1]+=a[r][0]=isNaN(i[r][1])?i[r][0]:i[r][1]}function B(e){for(var t=e.length,n=Array(t);--t>=0;)n[t]=t;return n}function V(e,t){return e[t]}function re(e){let t=[];return t.key=e,t}function ie(){var e=A([]),t=B,n=z,r=V;function i(i){var a=Array.from(e.apply(this,arguments),re),o,s=a.length,c=-1,l;for(let e of i)for(o=0,++c;o<s;++o)(a[o][c]=[0,+r(e,a[o].key,c,i)]).data=e;for(o=0,l=O(t(a));o<s;++o)a[l[o]].index=o;return n(a,l),a}return i.keys=function(t){return arguments.length?(e=typeof t==`function`?t:A(Array.from(t)),i):e},i.value=function(e){return arguments.length?(r=typeof e==`function`?e:A(+e),i):r},i.order=function(e){return arguments.length?(t=e==null?B:typeof e==`function`?e:A(Array.from(e)),i):t},i.offset=function(e){return arguments.length?(n=e??z,i):n},i}function H(e,t){if((r=e.length)>0){for(var n,r,i=0,a=e[0].length,o;i<a;++i){for(o=n=0;n<r;++n)o+=e[n][i][1]||0;if(o)for(n=0;n<r;++n)e[n][i][1]/=o}z(e,t)}}function U(e,t){if((c=e.length)>0)for(var n,r=0,i,a,o,s,c,l=e[t[0]].length;r<l;++r)for(o=s=0,n=0;n<c;++n)(a=(i=e[t[n]][r])[1]-i[0])>0?(i[0]=o,i[1]=o+=a):a<0?(i[1]=s,i[0]=s+=a):(i[0]=0,i[1]=a)}var W={states:{label:N(`State`),getId:e=>pack.cells.state[e],getName:Q(`states`),getColors:$(`states`),landOnly:!0},cultures:{label:N(`Culture`),getId:e=>pack.cells.culture[e],getName:Q(`cultures`),getColors:$(`cultures`),landOnly:!0},religions:{label:N(`Religion`),getId:e=>pack.cells.religion[e],getName:Q(`religions`),getColors:$(`religions`),landOnly:!0},provinces:{label:N(`Province`),getId:e=>pack.cells.province[e],getName:Q(`provinces`),getColors:$(`provinces`),landOnly:!0},biomes:{label:N(`Biome`),getId:e=>pack.cells.biome[e],getName:be,getColors:xe,landOnly:!1},markets:{label:N(`Market`),getId:e=>pack.cells.market[e],getName:Se,getColors:Ce,landOnly:!1},goods:{label:N(`Good`),requires:`good`,getId:(e,t)=>t.good,getName:we,getColors:Te,landOnly:!1}},G={total_population:{label:N(`Total population`),quantize:e=>De(e)+Oe(e),aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},urban_population:{label:N(`Urban population`),quantize:De,aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},rural_population:{label:N(`Rural population`),quantize:Oe,aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},area:{label:N(`Land area`),quantize:e=>b(pack.cells.area[e]),aggregate:e=>j(d(e)),formatTicks:e=>`${M(e)} ${x()}`,stringify:e=>`${e.toLocaleString()} ${x()}`,stackable:!0,landOnly:!0},cells:{label:N(`Cells`),hint:N(`Number of land cells`),quantize:()=>1,aggregate:e=>d(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},burgs_number:{label:N(`Burgs`),hint:N(`Number of burgs`),quantize:e=>+!!pack.cells.burg[e],aggregate:e=>d(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},average_elevation:{label:N(`Average elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>a(e),formatTicks:e=>_(e),stringify:e=>_(e),stackable:!1,landOnly:!1},max_elevation:{label:N(`Maximum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>u(e),formatTicks:e=>_(e),stringify:e=>_(e),stackable:!1,landOnly:!1},min_elevation:{label:N(`Minimum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>D(e),formatTicks:e=>_(e),stringify:e=>_(e),stackable:!1,landOnly:!1},average_temperature:{label:N(`Annual mean temperature`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>a(e),formatTicks:e=>y(e),stringify:e=>y(e),stackable:!1,landOnly:!1},max_temperature:{label:N(`Annual max temperature`),hint:N(`Highest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>u(e),formatTicks:e=>y(e),stringify:e=>y(e),stackable:!1,landOnly:!1},min_temperature:{label:N(`Annual min temperature`),hint:N(`Lowest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>D(e),formatTicks:e=>y(e),stringify:e=>y(e),stackable:!1,landOnly:!1},average_precipitation:{label:N(`Annual mean precipitation`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>j(a(e)),formatTicks:e=>g(j(e)),stringify:e=>g(j(e)),stackable:!1,landOnly:!0},max_precipitation:{label:N(`Annual max precipitation`),hint:N(`Highest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>j(u(e)),formatTicks:e=>g(j(e)),stringify:e=>g(j(e)),stackable:!1,landOnly:!0},min_precipitation:{label:N(`Annual min precipitation`),hint:N(`Lowest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>j(D(e)),formatTicks:e=>g(j(e)),stringify:e=>g(j(e)),stackable:!1,landOnly:!0},coastal_cells:{label:N(`Number of coastal cells`),quantize:e=>+(pack.cells.t[e]===1),aggregate:e=>d(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},river_cells:{label:N(`Number of river cells`),quantize:e=>+!!pack.cells.r[e],aggregate:e=>d(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},production_value:{label:N(`Production value`),hint:N(`Worth of produced goods`),provides:[`good`],prepare:()=>({rural:f.getRural()}),getContributions:(e,{rural:t})=>{let n=Ee(e,t),r=[];for(let[e,t]of Object.entries(n)){let n=i.get(+e);n&&r.push({good:+e,value:t*n.value})}return r},aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>v(e),stackable:!0,landOnly:!0},production_units:{label:N(`Production volume`),hint:N(`Units of goods produced`),provides:[`good`],prepare:()=>({rural:f.getRural()}),getContributions:(e,{rural:t})=>{let n=Ee(e,t),r=[];for(let[e,t]of Object.entries(n))r.push({good:+e,value:t});return r},aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>`${e.toLocaleString()} units`,stackable:!0,landOnly:!0},burgs_profit:{label:N(`Burgs profit`),hint:N(`Burgs profit from trade and manufacturing`),quantize:e=>{let t=pack.cells.burg[e];return t&&pack.burgs[t].product||0},aggregate:e=>j(d(e)),formatTicks:e=>M(e),stringify:e=>v(e),stackable:!0,landOnly:!0}},ae={stackedBar:{offset:U},normalizedStackedBar:{offset:H,formatX:e=>`${j(e*100)}%`}},K=[],oe;function se(){if(options.app.mode)return;ce(),pe(),q(),w.closeAll(`#chartsOverview, .stable`);let e=m.at(-1)?.created;if(oe!==e&&(K=[],oe=e),!K.length)le();else for(let e of K)ue(e);w.open(`chartsOverview`,{resizable:!0,title:N(`Data Charts`),width:`60vw`,height:`auto`,position:{my:`center`,at:`center`,of:`svg`},onClose:me})}function ce(){w.destroy(`chartsOverview`);let e=Object.entries(W).map(([e,{label:t}])=>[e,t]),r=Object.entries(G).map(([e,{label:t}])=>[e,t]),i=([e,t])=>`<option value="${e}">${t}</option>`,a=e=>e.map(i).join(``),o=`<div id="chartsOverview" class="dialog stable">
    <form id="chartsOverview__form">
      <div>
        <button data-tip="${N(`Add`)}" type="submit">${N(`Plot`)}</button>

        <select data-tip="${N(`Select entity (y axis)`)}" id="chartsOverview__entitiesSelect">
          ${a(e)}
        </select>

        <label for="chartsOverview__plotBySelect" data-tip="${N(`Select metric to plot (x axis)`)}">
          <span>${N(`by`)}</span>
          <select id="chartsOverview__plotBySelect">
            ${a(r)}
          </select>
          <i id="chartsOverview__plotByInfo" class="icon-info-circled" style="display: none"></i>
        </label>

        <label for="chartsOverview__groupBySelect" data-tip="${N(`Select entity to group by. If you don't need grouping, set it the same as the entity`)}">
          <span>${N(`grouped by`)}</span>
          <select id="chartsOverview__groupBySelect">
            ${a(e)}
          </select>
        </label>

        <label data-tip="${N(`Sorting type`)}" for="chartsOverview__sortingSelect">
          <span>${N(`sorted`)}</span>
          <select id="chartsOverview__sortingSelect">
            <option value="value">${N(`by value`)}</option>
            <option value="name">${N(`by name`)}</option>
            <option value="natural">${N(`naturally`)}</option>
          </select>
        </label>
      </div>

      <div>
        <label data-tip="${N(`Select chart type`)}" for="chartsOverview__chartType">
          <span>${N(`Type`)}</span>
          <select id="chartsOverview__chartType">
            <option value="stackedBar" selected>${N(`Stacked Bar`)}</option>
            <option value="normalizedStackedBar">${N(`Normalized Bar`)}</option>
          </select>
        </label>

        <label data-tip="${N(`Show the charts in 1, 2, 3 or 4 columns`)}" for="chartsOverview__viewColumns">
          <span>${N(`Columns`)}</span>
          <select id="chartsOverview__viewColumns">
            <option value="1" selected>1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </label>

        <label data-tip="${N(`Exclude zero element from the results (id 0, e.g. the neutral state)`)}" for="chartsOverview__excludeNeutral">
          <input id="chartsOverview__excludeNeutral" type="checkbox" class="native" />
          <span>${N(`Exclude neutral`)}</span>
        </label>
      </div>
    </form>

    <section id="chartsOverview__charts"></section>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,o),n(`chartsOverview__entitiesSelect`).value=`states`,n(`chartsOverview__plotBySelect`).value=`total_population`,n(`chartsOverview__groupBySelect`).value=`cultures`,n(`chartsOverview__form`).addEventListener(`submit`,le),n(`chartsOverview__viewColumns`).addEventListener(`change`,pe),n(`chartsOverview__plotBySelect`).addEventListener(`change`,q),t(`chartsOverviewStyle`)?.remove();let s=document.createElement(`style`);s.id=`chartsOverviewStyle`,s.textContent=`
    #chartsOverview {
      max-width: 90vw !important;
      max-height: 90vh !important;
      overflow: hidden;
      display: grid;
      grid-template-rows: auto 1fr;
    }

    #chartsOverview__form {
      display: grid;
      font-size: 1.1em;
      margin: 0.3em 0;
    }

    #chartsOverview__form > div:first-child {
      display: flex;
      align-items: center;
      gap: 0.2em;
    }

    #chartsOverview__form > div:nth-child(2) {
      display: flex;
      align-items: center;
      gap: 1em;
    }

    #chartsOverview__form label {
      display: inline-flex;
      align-items: center;
    }

    #chartsOverview__charts {
      overflow: auto;
      scroll-behavior: smooth;
      display: grid;
    }

    #chartsOverview__charts figure {
      margin: 0;
      padding: 0.6em 0 1em;
      border-top: 1px solid rgba(128, 128, 128, 0.4);
    }

    #chartsOverview__charts figcaption {
      font-size: 1.2em;
      margin: 0 1% 0.4em 4%;
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
    }

    #chartsOverview__plotByInfo {
      margin-left: 0.3em;
      cursor: help;
      opacity: 0.6;
    }
  `,document.head.appendChild(s)}function q(){let e=n(`chartsOverview__plotBySelect`).value,t=n(`chartsOverview__plotByInfo`),{hint:r}=G[e];r?(t.dataset.tip=r,t.style.display=``):t.style.display=`none`}function le(e){e&&e.preventDefault();let t=n(`chartsOverview__entitiesSelect`).value,r=n(`chartsOverview__plotBySelect`).value,i=n(`chartsOverview__groupBySelect`).value,a=n(`chartsOverview__sortingSelect`).value,o=n(`chartsOverview__chartType`).value,s=n(`chartsOverview__excludeNeutral`).checked,{label:c,stackable:l,provides:u=[]}=G[r],d=[t,i].find(e=>{let t=W[e].requires;return t?!u.includes(t):!1});if(d){T(N(`{{plot}} cannot be broken down by {{group}}`,{plot:c,group:W[d].label.toLowerCase()}),!1,`error`,4e3);return}!l&&i!==t&&(T(N(`Grouping is not supported for {{plot}}`,{plot:r}),!1,`warn`,4e3),i=t);let f={id:Date.now(),entity:t,plotBy:r,groupBy:i,sorting:a,type:o,excludeNeutral:s};K.push(f),ue(f),J()}function ue({id:e,entity:t,plotBy:r,groupBy:i,sorting:a,type:o,excludeNeutral:s}){let{label:c,stringify:l,quantize:u,getContributions:d,prepare:f,aggregate:p,formatTicks:m,landOnly:ee}=G[r],h=i===t,{label:g,getName:_,getId:v,landOnly:y}=W[t],{label:b,getName:x,getId:S,getColors:C}=W[i],w=f?f():void 0,T=d?e=>d(e,w):e=>[{value:u(e)}],E=h?N(`{{- metric}} by {{- entity}}`,{metric:c,entity:g}):N(`{{- metric}} by {{- entity}}, grouped by {{- group}}`,{metric:c,entity:g,group:b}),D=(e,t,n,r)=>{let i=`${g}: ${e}`,a=h?``:`${b}: ${t}`,o=`${c}: ${l(n)}`;return h||(o+=` (${j(r*100)}%)`),[i,a,o].filter(Boolean)},O={},A=new Set;for(let e of pack.cells.i)if(!((y||ee)&&k(e,pack)))for(let t of T(e)){let n=v(e,t),r=S(e,t);if(s&&(n===0||r===0))continue;let{value:i}=t;O[n]?O[n][r]?O[n][r].push(i):O[n][r]=[i]:O[n]={[r]:[i]},A.add(r)}let M=ke(Object.entries(O).flatMap(([e,t])=>{let n=_(e);return Object.entries(t).map(([e,t])=>{let r=x(e),i=p(t);return{name:n,group:r,value:i}})}),a),P=C(),{offset:te,formatX:F=m}=ae[o];fe(e,M,de(M,{colors:P,tooltip:D,offset:te,formatX:F}),E),n(`chartsOverview__charts`).lastElementChild?.scrollIntoView()}function de(e,{colors:t,tooltip:n,offset:r,formatX:i}){let a=e.map(e=>e.value),s=e.map(e=>e.name),c=e.map(e=>e.group),u=new Set(s),f=new Set(c),p=F(a.length).filter(e=>u.has(s[e])&&f.has(c[e])),m=Array.from(u),g=Array.from(f),_=ve(m),v=ye(g,Z-_-15),y={top:30,right:15,bottom:v*20+10,left:_},b=[y.left,Z-y.right],x=u.size*25+y.top+y.bottom,S=[x-y.bottom,y.top],C=l(p,([e])=>e,e=>s[e],e=>c[e]),w=ie().keys(g).value(([,e],t)=>a[new Map(e).get(t)]).order(B).offset(r)(C).map(e=>{let t=e.filter(e=>!Number.isNaN(e[1])).map(t=>Object.assign(t,{i:new Map(t.data[1]).get(e.key)}));return{key:e.key,data:t}}),E=w.flatMap(e=>e.data.flatMap(e=>[e[0],e[1]])),D=o(E),O=te(D,b),k=R(m,S).paddingInner(he),A=h(O).ticks(Z/80,null),j=ee(k).tickSizeOuter(0),M=ne(`svg`).attr(`version`,`1.1`).attr(`xmlns`,`http://www.w3.org/2000/svg`).attr(`viewBox`,`0 0 ${Z} ${x}`).attr(`style`,`max-width: 100%; height: auto; height: intrinsic;`);M.append(`g`).attr(`transform`,`translate(0,${y.top})`).call(A).call(e=>e.select(`.domain`).remove()).call(e=>e.selectAll(`text`).text(e=>i(e))).call(e=>e.selectAll(`.tick line`).clone().attr(`y2`,x-y.top-y.bottom).attr(`stroke-opacity`,.1));let N=M.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).selectAll(`g`).data(w).join(`g`).attr(`fill`,e=>t[e.key]).selectAll(`rect`).data(e=>e.data.filter(([e,t])=>e!==t)).join(`rect`).attr(`x`,([e,t])=>Math.min(O(e),O(t))).attr(`y`,({i:e})=>k(s[e])).attr(`width`,([e,t])=>Math.abs(O(e)-O(t))).attr(`height`,k.bandwidth()),P=Object.fromEntries(l(p,e=>d(e,e=>a[e]),e=>s[e])),I=({i:e})=>n(s[e],c[e],a[e],a[e]/P[s[e]]);N.append(`title`).text(e=>I(e).join(`\r
`)),N.on(`mouseover`,(e,t)=>T(I(t).join(`. `))),M.append(`g`).attr(`transform`,`translate(${O(0)},0)`).call(j);let L=Math.ceil(g.length/v),z=Z/(L+.5),V=(e,t)=>t%L*z,re=(e,t)=>V(e,t)+_e,H=(e,t)=>Math.floor(t/L)*20,U=M.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).attr(`dominant-baseline`,`central`).attr(`transform`,`translate(${y.left},${x-y.bottom+15})`);return U.selectAll(`circle`).data(g).join(`rect`).attr(`x`,V).attr(`y`,H).attr(`width`,10).attr(`height`,10).attr(`transform`,`translate(-5, -5)`).attr(`fill`,e=>t[e]),U.selectAll(`text`).data(g).join(`text`).attr(`x`,re).attr(`y`,H).text(e=>e),M.node()}function fe(e,t,r,i){let a=n(`chartsOverview__charts`),o=document.createElement(`figure`),s=document.createElement(`figcaption`),c=a.childElementCount+1;s.innerHTML=`
    <div>
      <strong>${N(`Figure {{number}}`,{number:c})}</strong>. ${i}
    </div>
    <div>
      <button data-tip="${N(`Download the chart data as a CSV file`)}" class="icon-download"></button>
      <button data-tip="${N(`Download the chart as a PNG image`)}" class="icon-export"></button>
      <button data-tip="${N(`Download the chart in SVG format (vector, opens in a browser or Inkscape)`)}" class="icon-chart-bar"></button>
      <button data-tip="${N(`Remove`)}" class="icon-trash"></button>
    </div>
  `,o.appendChild(s),o.appendChild(r),a.appendChild(o),o.querySelector(`button.icon-download`)?.addEventListener(`click`,()=>{let e=t.map(({name:e,group:t,value:n})=>[e,t,n]);S.download(i,[`Name`,`Group`,`Value`],e)}),o.querySelector(`button.icon-export`)?.addEventListener(`click`,()=>{let{width:e,height:t}=r.viewBox.baseVal,n=r.cloneNode(!0);n.setAttribute(`width`,String(e)),n.setAttribute(`height`,String(t));let a=new XMLSerializer().serializeToString(n),o=URL.createObjectURL(new Blob([a],{type:`image/svg+xml;charset=utf-8`})),s=new Image;s.onload=()=>{let n=document.createElement(`canvas`);n.width=e*2,n.height=t*2;let r=n.getContext(`2d`);r&&(r.fillStyle=`#fff`,r.fillRect(0,0,n.width,n.height),r.drawImage(s,0,0,n.width,n.height),n.toBlob(e=>e&&E(e,`${C(i)}.png`,`image/png`))),URL.revokeObjectURL(o)},s.src=o}),o.querySelector(`button.icon-chart-bar`)?.addEventListener(`click`,()=>{let e=`${C(i)}.svg`;E(r.outerHTML,e)}),o.querySelector(`button.icon-trash`)?.addEventListener(`click`,()=>{o.remove(),K=K.filter(t=>t.id!==e),J()})}function pe(){let e=n(`chartsOverview__viewColumns`).value,t=n(`chartsOverview__charts`);t.style.gridTemplateColumns=`repeat(${e}, 1fr)`,J()}function J(){w.update(`chartsOverview`,{position:{my:`center`,at:`center`,of:`svg`}})}function me(){w.destroy(`chartsOverview`),t(`chartsOverviewStyle`)?.remove()}var Y=`#ccc`,X=`no`,Z=800,he=.2,ge=7,_e=10;function ve(e){return u(e.map(e=>e.length))*ge}function ye(e,t){if(!e.length)return 0;let n=_e+ve(e),r=Math.max(1,Math.floor(t/n));return Math.ceil(e.length/r)}function Q(e){return t=>pack[e][+t]?.name||X}function $(e){return()=>Object.fromEntries(pack[e].map(e=>[e.name||X,e.color||Y]))}function be(e){return pack.biomes[+e]?.name||X}function xe(){return Object.fromEntries(pack.biomes.map(({name:e,color:t})=>[e,t]))}function Se(e){let t=c.get(+e);return t?t.name||pack.burgs[t.centerBurgId]?.name||`Market ${t.i}`:X}function Ce(){return Object.fromEntries((pack.markets||[]).map(e=>[Se(e.i),e.color||Y]))}function we(e){return i.get(+e)?.name||X}function Te(){return Object.fromEntries(options.map.goods.map(e=>[e.name||X,e.color||Y]))}function Ee(e,t){let n={...t[e]},r=pack.cells.burg[e];if(r){let e=p.getBurgProduction(pack.burgs[r]);for(let[t,r]of Object.entries(e))n[+t]=(n[+t]||0)+r}return n}function De(e){let t=pack.cells.burg[e];return t?(pack.burgs[t].population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate:0}function Oe(e){return pack.cells.pop[e]*options.map.units.population.scale}function ke(e,t){if(t===`natural`)return e;if(t===`name`)return e.sort((e,t)=>e.name===t.name?e.group.localeCompare(t.group):t.name.localeCompare(e.name));if(t===`value`){let t={},n={};for(let{name:r,group:i,value:a}of e)t[r]=(t[r]||0)+a,n[i]=(n[i]||0)+a;return e.sort((e,r)=>e.name===r.name?n[r.group]-n[e.group]:t[e.name]-t[r.name])}return e}var Ae={open:se};export{Ae as ChartsOverview};