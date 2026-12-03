import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{$ as t,At as n,Bn as r,C as i,Dt as a,F as o,Ft as s,Gn as c,Gr as l,Gt as u,Jr as d,Jt as f,K as p,Kn as m,Mn as h,Mt as g,O as _,Pt as v,Q as y,Qn as ee,Qt as te,R as ne,Ur as re,Vn as ie,W as ae,Wt as oe,Xn as se,Xr as ce,Xt as le,Yr as ue,Yt as de,Z as b,Zn as fe,Zt as pe,_ as me,a as he,ai as ge,an as _e,at as x,b as S,cn as ve,en as ye,fr as be,g as xe,h as Se,i as Ce,ii as we,in as C,jt as Te,k as Ee,kt as De,ln as Oe,m as ke,n as w,ni as Ae,nn as T,nr as je,nt as E,o as Me,oi as Ne,pr as Pe,qr as Fe,r as Ie,rn as D,s as O,sn as Le,t as Re,tn as ze,un as Be,v as Ve,w as He,wt as Ue,xn as We,y as Ge,zn as Ke}from"./options-model-5xFa6JmK.js";import{t as k}from"./controllers-NJDjIYWt.js";import{D as A,E as qe,O as Je,T as Ye,_ as Xe,a as Ze,f as Qe,g as $e,n as j,p as M,r as N,s as et,t as tt,u as nt,w as rt,y as it}from"./index-B8E37wA2.js";import{J as at,K as ot,M as st,P as ct,Y as lt,Z as ut,c as dt,h as ft,i as pt,n as mt,q as ht,r as gt,rt as _t,t as P,tt as vt,ut as yt,yt as bt}from"./layers-XYyzdWve.js";import{_ as xt,a as St,d as F,i as Ct,p as wt,u as Tt,y as Et}from"./notices-D7fQ2RK_.js";import{D as I,a as Dt,i as L,r as R,s as Ot,t as kt,z}from"./node-utils-B_ltDMkX.js";import{S as At,_ as jt,h as Mt,i as Nt,o as Pt,s as Ft,t as B,u as It,v as Lt,x as Rt,y as zt}from"./pack-generator-3uC3ZCaw.js";import{n as Bt,t as Vt}from"./map-history-D7pG1XbF.js";import{n as Ht,t as V}from"./dialog-BN3orRyU.js";import{i as Ut,o as Wt,s as H,t as Gt}from"./tooltips-i3Zr-sKu.js";import{t as Kt}from"./drag-BXCN7TKi.js";import{i as qt,n as Jt,r as Yt,s as Xt,t as U}from"./services-CV4qO28u.js";import{a as Zt,n as Qt,r as $t,t as en}from"./canvas-B9T9kq8N.js";import{n as tn,t as nn}from"./environment-BDBII_BV.js";import{t as rn}from"./added-labels-YaN-H7xo.js";import{t as an}from"./measurers-generator-DazKvylb.js";import{i as on,t as sn}from"./production-generator-TDy2O3Ax.js";import{a as cn,c as ln,i as un,l as dn,n as fn,o as pn,s as mn}from"./prosperity-CB44SBAb.js";import{t as hn}from"./graph-override-Wwq8NkAd.js";import{O as gn,c as _n,k as vn,m as yn,n as bn,p as xn}from"./units-CvfTCmFj.js";import{t as Sn}from"./biomes-generator-N9IGW6pt.js";import{t as Cn}from"./heightmap-generator-CXMxQZZq.js";import{t as wn}from"./ice-generator-B_-qCp06.js";import{t as Tn}from"./temperature-generator-4yXIHUW1.js";import{n as W,t as En}from"./logger-mqc6L8RD.js";import{n as Dn,t as On}from"./military-generator-C-a2n4sV.js";import{n as kn}from"./stability-DWf864uY.js";import{c as An,d as jn,l as Mn,n as Nn,o as Pn,r as Fn,s as In,t as Ln,y as Rn}from"./color-utils-WXTirorG.js";import{t as zn}from"./journeys-generator-DX6OncLF.js";import{t as Bn}from"./notes-Db3JCS75.js";import{a as Vn,r as Hn}from"./viewport-DOuzjlWk.js";import{i as Un,o as Wn}from"./fonts-CLJiPjxi.js";import{o as Gn,r as Kn,t as G}from"./styles-C8X8y3js.js";import{i as qn,n as Jn,s as Yn}from"./local-db-TeeI9UQv.js";import{t as Xn}from"./platform-eWfcd8Uw.js";import{c as Zn,d as Qn,f as $n,i as er,m as tr,n as nr,o as rr,r as ir,t as ar,u as or}from"./zoom-Bs2pVsgk.js";import{r as sr}from"./development-overlay-CPN837yq.js";import{t as cr}from"./development-view-Cz-bWGsV.js";import{r as lr}from"./highlight-DyxbT3Zr.js";import{t as ur}from"./state-B2hBYDzv.js";import{f as dr,o as fr}from"./draw-heightmap-DCg0BCmL.js";import{t as pr}from"./map-restoration-C3hQKnWU.js";import{n as mr}from"./file-name-B95gRTjS.js";globalThis.grid={},globalThis.pack={};function hr(e,t){this._basis=new Ft(e),this._beta=t}hr.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,o=t[n]-i,s=-1,c;++s<=n;)c=s/n,this._basis.point(this._beta*e[s]+(1-this._beta)*(r+c*a),this._beta*t[s]+(1-this._beta)*(i+c*o));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};var gr=(function e(t){function n(e){return t===1?new Ft(e):new hr(e,t)}return n.beta=function(t){return e(+t)},n})(.85);globalThis.options=w.getDefaultOptions();var _r=new Map([[`texture`,{label:N(`Texture`),shortcut:`KeyX`}],[`heightmap`,{label:N(`Heightmap`),shortcut:`KeyH`}],[`lakes`,{label:N(`Lakes`),shortcut:`KeyQ`}],[`biomes`,{label:N(`Biomes`),shortcut:`KeyB`}],[`cells`,{label:N(`Cells`),shortcut:`KeyE`}],[`grid`,{label:N(`Grid`),shortcut:`Semicolon`,hint:`; (${N(`semicolon`)})`}],[`coordinates`,{label:N(`Coordinates`),shortcut:`KeyO`}],[`compass`,{label:N(`Wind Rose`),shortcut:`KeyW`}],[`rivers`,{label:N(`Rivers`),shortcut:`KeyV`}],[`relief`,{label:N(`Relief`),shortcut:`KeyF`}],[`religions`,{label:N(`Religions`),shortcut:`KeyR`}],[`cultures`,{label:N(`Cultures`),shortcut:`KeyC`}],[`states`,{label:N(`States`),shortcut:`KeyS`}],[`provinces`,{label:N(`Provinces`),shortcut:`KeyP`}],[`zones`,{label:N(`Zones`),shortcut:`KeyZ`}],[`borders`,{label:N(`Borders`),shortcut:`KeyD`}],[`routes`,{label:N(`Routes`),shortcut:`KeyU`}],[`temperature`,{label:N(`Temperature`),shortcut:`KeyT`}],[`ice`,{label:N(`Ice`),shortcut:`KeyJ`}],[`goods`,{label:N(`Goods`),shortcut:`KeyG`}],[`markets`,{label:N(`Markets`)}],[`trade`,{label:N(`Trade`),shortcut:`Backquote`,hint:`\` (${N(`backtick`)})`}],[`precipitation`,{label:N(`Precipitation`),shortcut:`KeyA`}],[`population`,{label:N(`Population`),shortcut:`KeyN`}],[`emblems`,{label:N(`Emblems`),shortcut:`KeyY`}],[`burgIcons`,{label:N(`Icons`),shortcut:`KeyI`}],[`labels`,{label:N(`Labels`),shortcut:`KeyL`}],[`military`,{label:N(`Military`),shortcut:`KeyM`}],[`markers`,{label:N(`Markers`),shortcut:`KeyK`}],[`journeys`,{label:N(`Journeys`)}],[`rulers`,{label:N(`Rulers`),shortcut:`Equal`,hint:`= (${N(`equal sign`)})`}],[`scaleBar`,{label:N(`Scale Bar`),shortcut:`Slash`,hint:`/ (${N(`slash sign`)})`}],[`vignette`,{label:N(`Vignette`),shortcut:`BracketLeft`,hint:`[ (${N(`left square bracket`)})`}]]),vr={coastline:N(`Coastline`),fogging:N(`Fogging`),landmass:N(`Landmass`),legend:N(`Legend`),ocean:N(`Ocean`)};function yr(e){return e===`map`?N(`Map`):_r.get(e)?.label??vr[e]??e.charAt(0).toUpperCase()+e.slice(1)}function br({label:e,shortcut:t}){let n=t?.startsWith(`Key`)?t.slice(3).toLowerCase():``,r=n?e.toLowerCase().indexOf(n):-1;return r<0?e:`${e.slice(0,r)}<u>${e[r]}</u>${e.slice(r+1)}`}var xr={political:N(`Political map`),cultural:N(`Cultural map`),religions:N(`Religions map`),provinces:N(`Provinces map`),biomes:N(`Biomes map`),heightmap:N(`Heightmap`),physical:N(`Physical map`),poi:N(`Places of interest`),goods:N(`Goods and production`),trade:N(`Trade map`),military:N(`Military map`),emblems:N(`Emblems`),landmass:N(`Pure landmass`)},Sr=e=>[..._r].find(([,t])=>t.shortcut===e)?.[0],Cr=`
  <div class="head">
    <p data-tip="${N(`Select a map layers preset`)}">${N(`Layers preset`)}:</p>
    <select data-tip="${N(`Select a map layers preset`)}" id="layersPreset">
      ${Object.entries(xr).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}
      <option hidden value="custom">${N(`Custom (not saved)`)}</option>
    </select>
    <button
      id="savePresetButton"
      data-tip="${N(`Click to save displayed layers as a new preset`)}"
      class="icon-plus sideButton"
      style="display: none"
    ></button>
    <button
      id="removePresetButton"
      data-tip="${N(`Remove`)}"
      class="icon-minus sideButton"
      style="display: none"
    ></button>
    <button id="layersOrderButton" data-tip="${N(`Change the layer order`)}" class="icon-sort-alt-down sideButton"></button>
  </div>
  <div data-tip="${j(N(`Click to toggle the layer`),N(`Ctrl + click to edit layer style`))}" id="mapLayers"></div>
  <div class="tip">${N(`Click to toggle the layer`)}. ${N(`Ctrl + click to edit layer style`)}</div>
  <div id="viewMode" data-tip="${N(`Set view mode`)}">
    <p>${N(`View mode`)}:</p>
    <button data-tip="${N(`Standard view mode for editing the map`)}" id="viewStandard" class="pressed">
      ${N(`Standard`)}
    </button>
    <button
      data-tip="${j(N(`Map presentation in 3D scene`),N(`Works best for heightmap`),N(`Cannot be used for editing`))}"
      id="viewMesh"
    >
      ${N(`3D scene`)}
    </button>
    <button data-tip="${j(N(`Project map on globe`),N(`Cannot be used for editing`))}" id="viewGlobe">${N(`Globe`)}</button>
  </div>
`;R(`layersContent`).innerHTML=Cr;function wr(){R(`mapLayers`).replaceChildren(...P.all.flatMap(e=>{let t=_r.get(e.id);if(!t)return[];let n=document.createElement(`button`);return n.dataset.layer=e.id,n.dataset.tip=j(N(`Toggle {{- layer}}`,{layer:t.label}),N(`Ctrl + click to edit layer style`)),t.shortcut&&(n.dataset.shortcut=t.hint??t.shortcut.replace(`Key`,``)),n.innerHTML=br(t),n.classList.toggle(`buttonoff`,!P.isOn(e.id)),[n]}))}R(`mapLayers`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.layer;if(t&&P.has(t)){if(Tt(e)&&!options.map.viewOnly)return void k.StyleEditor.open(t);P.toggle(t)}}),R(`layersOrderButton`).addEventListener(`click`,()=>void k.LayersOrder.open()),P.subscribe(wr),P.subscribe(()=>bt.renderNow());var Tr;P.subscribe(()=>{L(`canvas3d`)&&(clearTimeout(Tr),Tr=window.setTimeout(()=>void k.View3d.update(),400))}),wr();var Er=`
  <div class="head">
    <p data-tip="${N(`Select a style preset. State labels may required regeneration if font is changed`)}">${N(`Preset`)}:</p>
    <button type="button" id="stylePreset" data-tip="${N(`Click to select a style preset`)}"></button>
    <button id="addStyleButton" data-tip="${N(`Click to save current style as a new preset`)}" class="icon-plus sideButton"></button>
  </div>
  <div class="head">
    <p data-tip="${N(`Select an element to edit its style`)}">${N(`Element`)}:</p>
    <select data-tip="${N(`Select an element to edit its style`)}" id="styleElementSelect"></select>
    <button id="styleElementTreeButton" data-tip="${N(`Browse all elements and their groups`)}" class="icon-sitemap sideButton"></button>
  </div>
  <div class="head group-row" style="display: none">
    <p data-tip="${N(`Select element group`)}">${N(`Group`)}:</p>
    <select data-tip="${N(`Select element group`)}" id="styleGroupSelect"></select>
  </div>
  <div id="styleForm"></div>
`,Dr=`
  :root {
    --style-card-fill: rgba(255, 255, 255, .1);
    --style-card-head: rgba(255, 255, 255, .2);
    --style-group-line: rgba(0, 0, 0, .15);
  }
  #stylePreset { flex: 1 1 auto; min-width: 0; height: 1.6em; margin: 0; padding: 0 .3em; font-size: smaller; display: flex; align-items: center; gap: .4em; background: #fff; color: #000; border: .5px solid #dbdfe6; border-top-color: #abadb3; border-radius: .5px; text-transform: capitalize; cursor: pointer; }
  #stylePreset > span { flex: 1 1 auto; min-width: 0; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #stylePreset::after { content: "▾"; opacity: .6; }
  #styleForm { margin-top: .4em; }
  #styleForm .banner { color: darkred; font-weight: 700; margin: .3em 0; }
  #styleForm .banner a { cursor: pointer; text-decoration: underline; }
  #styleForm .pick { margin: 0; flex: 1 1 0; display: flex; align-items: center; gap: .4em; padding: 0.1em .4em; background: #ffffff; font-size: smaller; }
  #styleForm .pick::after { content: "▾"; margin-left: auto; opacity: .6; }
  #styleForm .pick > svg { flex: none; width: 1.4em; height: 1.4em; overflow: visible; }
  #styleForm .reset { flex: none; visibility: hidden; border: 0; background: none; box-shadow: none; color: var(--dark-solid); padding: 0 .2em; margin: 0; cursor: pointer; }
  #styleForm .changed .reset { visibility: visible; }
  #styleForm .reset.blank { visibility: hidden; }
  #styleForm details[data-section] > summary:has(> .gate.changed) { box-shadow: inset 3px 0 0 var(--dark-solid); }
  #styleForm summary > .preview { display: flex; height: 1.6em; } /* reserved, so every header is the same height */
  #styleForm summary > .preview > .sample { font-size: 1.25em; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #styleForm summary > .preview > .chip { flex: none; width: 3em; height: 1.6em; overflow: visible; }
  #styleForm summary > .preview > .ramp { flex: none; width: 2.6em; height: .9em; border: 1px solid #333; border-radius: 3px; }
  #styleForm summary > .preview > .tex { flex: none; width: 1.8em; height: 1.5em; border: 1px solid #333; border-radius: 3px; background-size: cover; background-position: center; }
  #styleForm summary > .preview > .icon { flex: none; display: flex; }
  #styleForm summary > .preview > .icon > svg { width: 1.5em; height: 1.5em; overflow: visible; }
  #styleForm summary > .preview > .off { opacity: .45; }
`;R(`styleContent`).innerHTML=Er;var Or=document.createElement(`style`);Or.textContent=Dr,document.head.append(Or);var kr=`
  <p>${N(`Heightmap customization tools`)}:</p>
  <div id="customizeTools">
    <button data-tip="${N(`Display brushes panel`)}" id="paintBrushes">${N(`Paint Brushes`)}</button>
    <button data-tip="${N(`Template Editor`)}" id="applyTemplate" style="display: none">${N(`Template Editor`)}</button>
    <button data-tip="${N(`Image Converter`)}" id="convertImage" style="display: none">${N(`Image Converter`)}</button>
    <button data-tip="${N(`Render heightmap data as a small monochrome image`)}" id="heightmapPreview">${N(`Preview`)}</button>
    <button data-tip="${N(`Preview the heightmap in a 3D scene`)}" id="heightmap3DView">${N(`3D scene`)}</button>
  </div>
  <p>${N(`Options`)}:</p>
  <div id="customizeOptions">
    <div data-tip="${N(`Heightmap edit mode`)}">${N(`Edit mode`)}: <span id="heightmapEditMode"></span></div>
    <div data-tip="${N(`Render cells below sea level (with a height less than 20)`)}">
      <input id="renderOcean" class="checkbox" type="checkbox" />
      <label for="renderOcean" class="checkbox-label">${N(`Render ocean cells`)}</label>
    </div>
    <div data-tip="${N(`Show where water flows: arrows point downhill, hatching marks depressions that get filled, blue hatching marks the ones deep enough to become lakes`)}">
      <input id="showDrainage" class="checkbox" type="checkbox" />
      <label for="showDrainage" class="checkbox-label">${N(`Show drainage`)}</label>
    </div>
    <div
      id="allowErosionBox"
      data-tip="${N(`Regenerate rivers and allow water flow to change heights and form new lakes. Recommended`)}"
    >
      <input id="allowErosion" class="checkbox" type="checkbox" />
      <label for="allowErosion" class="checkbox-label">${N(`Allow water erosion`)}</label>
    </div>
    <div
      data-tip="${N(`Maximum number of iterations to fill depressions. Increase if rivers end without reaching a lake or the sea`)}"
    >
      <div>${N(`Maximum depression filling iterations`)}:</div>
      <input
        id="resolveDepressionsStepsInput"
        data-option="resolveDepressionsSteps"
        type="range"
        min="0"
        max="500"
        value="250"
      />
      <input
        id="resolveDepressionsStepsOutput"
        data-option="resolveDepressionsSteps"
        type="number"
        min="0"
        max="1000"
        value="250"
      />
    </div>
    <div data-tip="${N(`Depression depth needed to form a new lake. Increase to reduce the number of generated lakes`)}">
      <div>${N(`Depression depth threshold`)}:</div>
      <input
        id="lakeElevationLimitInput"
        data-option="lakeElevationLimit"
        type="range"
        min="0"
        max="80"
        value="20"
      />
      <input
        id="lakeElevationLimitOutput"
        data-option="lakeElevationLimit"
        type="number"
        min="0"
        max="80"
        value="20"
      />
    </div>
  </div>
  <p>${N(`Statistics`)}:</p>
  <div>
    <span>${N(`Land cells`)}: </span><span id="landmassCounter">0</span>
    <span style="margin-left: 0.9em">${N(`Mean height`)}: </span><span id="landmassAverage">0</span>
  </div>
  <p>${N(`Cell info`)}:</p>
  <div>
    <span>${N(`Coord`)}: </span><span id="heightmapInfoX"></span>/<span id="heightmapInfoY"></span><br />
    <span>${N(`Cell`)}: </span><span id="heightmapInfoCell"></span><br />
    <span>${N(`Height`)}: </span><span id="heightmapInfoHeight"></span>
  </div>
`;R(`heightmapMenu`).innerHTML=kr;var Ar=(e,t,n)=>z(`#${e}`).transition().duration(n).style(`opacity`,String(t));function jr(){Ar(`loading`,1,200),Ar(`optionsContainer`,0,100),Ar(`tooltip`,0,200)}function Mr(){Ar(`loading`,0,3e3),Ar(`optionsContainer`,1,2e3),Ar(`tooltip`,1,3e3)}var Nr=e(Lt());function Pr(e){if(e)options.map.seed=e;else{let e=!Vt.length,t=new URL(window.location.href).searchParams.get(`seed`);if(e&&t){let e=new URL(window.location.href).searchParams.get(`from`)===`MFCG`&&t.length===13;options.map.seed=e?t.slice(0,-4):t}else options.map.seed=te()}Math.random=(0,Nr.default)(options.map.seed)}function Fr(){let e=R(`seedInput`).value;e===options.map.seed?H(N(`The current map already has this seed`),!1,`error`):ds({seed:e})}function Ir(){let e=Vt.map((e,t)=>{let n=new Date(e.created).toLocaleTimeString(),r=`<i data-tip="${N(`Click to generate a map with this seed`)}" data-index="${t}" class="icon-history optionsSeedRestore"></i>`;return`<li>${N(`Seed: {{seed}} {{- restore}}. Size: {{width}}x{{height}}. Template: {{template}}. Created: {{created}}`,{seed:e.seed,restore:r,width:e.width,height:e.height,template:e.template,created:n})}</li>`}),t=V.message({title:N(`Seed history`),message:`<ol style="margin: 0; padding-left: 1.5em">${e.join(``)}</ol>`});for(let e of t.querySelectorAll(`.optionsSeedRestore`))e.addEventListener(`click`,()=>Lr(Number(e.dataset.index)))}function Lr(e){let{seed:t,width:n,height:r,template:i,templatePinned:a}=Vt[e];w.set(e=>e.generation.template=i),a?O.set(`template`,i):O.has(`template`)&&O.clear(`template`),ds({seed:t,width:n,height:r})}function Rr(){P.init(),Br(),window.addEventListener(`resize`,Vr),window.addEventListener(`vite:preloadError`,Ur),Wr(),Hr(),!tn()&&!nn()&&(window.onbeforeunload=()=>N(`Are you sure you want to navigate away?`)),nn()&&Kr()}var zr=[[`#optionsTrigger`,null,N(`Click to show the Menu`)],[`#regenerate`,N(`New Map!`),N(`Click to generate a new map`)],[`#options .drag-trigger`,null,N(`Drag to move the Menu`)],[`#optionsHide`,null,N(`Click to hide the Menu`)],[`#layersTab`,N(`Layers`),N(`Click to change map layers`)],[`#styleTab`,N(`Style`),N(`Click to open style editor`)],[`#optionsTab`,N(`Options`),N(`Click to change generation and UI options`)],[`#toolsTab`,N(`Tools`),N(`Click to open tools menu`)],[`#aboutTab`,N(`About`),N(`Click to see Generator info`)],[`#newMapButton`,N(`New Map`),N(`Generate a new map based on options`)],[`#exportButton`,N(`Export`),N(`Select format to download image or export map data`)],[`#saveButton`,N(`Save`),N(`Save fully-functional map file`)],[`#loadButton`,N(`Load`),N(`Load fully-functional map (.map or .gz formats)`)],[`#zoomReset`,N(`Zoom Out`,{context:`button`}),N(`Reset map zoom`)],[`#searchButton`,N(`Search`,{context:`button`}),N(`Search map and commands`)],[`#heightmapFinalize > div`,null,N(`Drag to move the pane`)],[`#finalizeHeightmap`,N(`Exit Customization`),N(`Finalize the heightmap and exit the edit mode`)],[`#assistantBubble`,null,N(`Azgaar Assistant`)],[`#mapOverlay`,N(`Drop a map file to open`),null]];function Br(){for(let[e,t,n]of zr){let r=document.querySelector(e);r&&(t!==null&&(r.textContent=t),n!==null&&(r.dataset.tip=n))}L(`assistantBubble`)?.setAttribute(`aria-label`,N(`Azgaar Assistant`));let e=L(`tooltip`);e&&!localStorage.getItem(`fmg-disable-click-arrow-tooltip`)&&(e.dataset.main=N(`Click the arrow button for options. Zoom in to see the map in details`));let t=L(`loading-text`)?.firstChild;t&&(t.textContent=N(`Loading`).toUpperCase())}function Vr(){w.set(e=>{O.rolls(`mapWidth`)&&window.innerWidth>0&&(e.generation.graph.width=window.innerWidth),O.rolls(`mapHeight`)&&window.innerHeight>0&&(e.generation.graph.height=window.innerHeight)}),$t()}function Hr(){let e=L(`assistantBubble`);e&&(e.addEventListener(`click`,()=>k.Assistant.toggle()),e.addEventListener(`mouseover`,Ut))}function Ur(){navigator.onLine?V.confirm({title:N(`New version released`),message:`${N(`This part of the app failed to load because a new version was released while the page was open.`)}<br>${j(N(`Reload the page to get the new version`),N(`If you have unsaved changes, save the map first`))}`,confirm:N(`Reload`),cancel:N(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}):V.message({title:N(`You are offline`),message:N(`This part of the app was not downloaded before the connection was lost. Reconnect and try again`)})}function Wr(){let e=()=>R(`mapOverlay`);document.addEventListener(`dragover`,t=>{t.stopPropagation(),t.preventDefault(),e().style.display=null}),document.addEventListener(`dragleave`,()=>{e().style.display=`none`}),document.addEventListener(`drop`,t=>{t.stopPropagation(),t.preventDefault();let n=e();n.style.display=`none`;let r=t.dataTransfer?.items;if(r?.length!==1)return;let i=r[0].getAsFile();if(i){if(!i.name.endsWith(`.map`)&&!i.name.endsWith(`.gz`))return V.message({title:N(`Invalid file format`),message:N(`Please upload a map file (.map or .gz formats) you have previously downloaded`)});n.style.display=null,n.innerHTML=`${N(`Uploading`)}<span>.</span><span>.</span><span>.</span>`,V.closeAll(),U.Load.uploadMap(i,()=>{n.style.display=`none`,n.innerHTML=N(`Drop a map file to open`)})}})}function Gr(){return!location.hostname&&(V.message({title:N(`Loading error`),width:`28em`,message:N(`Fantasy Map Generator cannot run serverless. Follow the {{- instructions}} on how you can easily run a local web-server`,{instructions:`<a href="https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Run-FMG-locally" target="_blank">${N(`instructions`)}</a>`})}),!0)}function Kr(){L(`getAppButton`)?.remove(),L(`saveToDropboxButton`)?.remove(),L(`loadFromDropbox`)?.remove()}var qr=class{name;steps;constructor(e,t){this.name=e,this.steps=t}async run(e){W.group(this.name),W.time(this.name);let t=performance.now();try{for(let t of this.steps){W.time(t.id);let n=performance.now();try{await t.run(e)}catch(e){let n=Qe(e);throw Error(`${this.name} failed at step "${t.id}": ${n}`,{cause:e})}finally{W.timeEnd(t.id),performance.measure(t.id,{start:n,detail:this.name})}}}finally{W.timeEnd(this.name),performance.measure(this.name,{start:t}),W.groupEnd()}}},Jr=new class{config;constructor(){this.config={invasion:{quantity:2,generate:e=>this.addInvasion(e)},rebels:{quantity:1.5,generate:e=>this.addRebels(e)},proselytism:{quantity:1.6,generate:e=>this.addProselytism(e)},crusade:{quantity:1.6,generate:e=>this.addCrusade(e)},disease:{quantity:1.4,generate:e=>this.addDisease(e)},disaster:{quantity:1,generate:e=>this.addDisaster(e)},eruption:{quantity:1,generate:e=>this.addEruption(e)},avalanche:{quantity:.8,generate:e=>this.addAvalanche(e)},fault:{quantity:1,generate:e=>this.addFault(e)},flood:{quantity:1,generate:e=>this.addFlood(e)},tsunami:{quantity:1,generate:e=>this.addTsunami(e)},famine:{quantity:1,generate:e=>this.addFamine(e)}}}rename(e,t){this.living(e).name=d(t)}recolor(e,t){this.living(e).color=Mn(t)}setType(e,t){this.living(e).type=d(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}add(e,t,n){let r=pack.zones.length?Math.max(...pack.zones.map(e=>e.i))+1:0,i={i:r,name:d(e),type:d(t),color:`url(#hatch${r%42})`,cells:[],tags:[]};return pack.zones.push(i),this.setCells(r,n),r}setCells(e,t){let n=pack.cells.i.length;if(!Array.isArray(t)||!t.length||t.some(e=>!Number.isInteger(e)||e<0||e>=n))throw Error(`The cells must be a non-empty list of cell ids from 0 to ${n-1}`);this.living(e).cells=[...new Set(t)]}setPopulation(e,t,n){let r=new Set(this.living(e).cells);b.setArea(b.landCells(e=>r.has(e)),b.burgIds(e=>r.has(e.cell)),t,n)}remove(e){this.living(e),pack.zones=pack.zones.filter(t=>t.i!==e)}living(e){let t=pack.zones.find(({i:t})=>t===e);if(!t)throw Error(`Zone ${e} does not exist`);return t}regenerate(e=1){this.generate(e),x.remapEntityMultipliers(`zone`,new Map)}generate(e=1){let t=new Uint8Array(pack.cells.i.length);pack.zones=[],Object.values(this.config).forEach(n=>{let r=n.quantity*e,i=pe(r,r/2,0,100);for(;i--;)n.generate(t)});for(let e of pack.zones)e&&(e.tags??=[],e.cells=[...new Set(e.cells)])}addInvasion(e){let{cells:t,states:r}=pack,i=a.list({type:`war`,ongoing:!0}).filter(e=>e.defenders.length);if(!i.length)return;let{attackers:o,defenders:s,name:c}=T(i),[l,u]=[o[0],s[0]],d=t.i.filter(n=>e[n]||t.state[n]!==u?!1:t.c[n].some(e=>t.state[e]===l)),p=ye(d,d.map(e=>(t.prosperity?.[e]||0)**2));if(p===void 0)return;let m=[],h=[p],g=D(5,30);for(;h.length;){let n=f(.4)?h.shift():h.pop();if(m.push(n),m.length>=g)break;t.c[n].forEach(n=>{e[n]||t.state[n]===u&&(e[n]=1,h.push(n))})}let _=C({Invasion:5,Occupation:4,Conquest:3,Incursion:2,Intervention:2,Assault:1,Foray:1,Intrusion:1,Irruption:1,Offensive:1,Pillaging:1,Plunder:1,Raid:1,Skirmishes:1}),v=`${n(r[l].name)} ${_}`,y=`Troops of ${r[l].name} have crossed into ${r[u].name} in the ${c}. They raid, besiege and hold the land here, the richest along the border, and its people flee before them.`;pack.zones.push({i:pack.zones.length,name:v,note:y,type:`Invasion`,cells:m,color:`url(#hatch1)`})}addRebels(e){let{cells:t,states:r}=pack,i=(e=.5)=>(1-e)**2,a=r.filter(e=>e.i&&!e.removed&&e.neighbors?.some(Boolean)),o=ye(a,a.map(e=>i(kn.get(e.i)?.stability)));if(!o)return;let s=T(o.neighbors.filter(e=>e&&!r[e].removed));if(!s)return;let c=kn.getProvinces(o.i).filter(e=>e.province.people),l=c.length?ye(c,c.map(e=>i(e.stability))):void 0,u=l?.province,d=e=>t.state[e]===o.i&&(!u||ln.ofCell(e)===u),f=e=>t.c[e].some(e=>t.state[e]===s),p=[],m=[],h=t.i.find(e=>d(e)&&f(e)),g=u?.burg?.cell,_=h??(u&&(g!==void 0&&d(g)?g:t.i.find(d)));_!==void 0&&m.push(_);let v=D(10,30);for(;m.length;){let n=m.shift();if(p.push(n),p.length>=v)break;t.c[n].forEach(t=>{e[t]||d(t)&&(e[t]=1,(h===void 0||t%4==0||f(t))&&m.push(t))})}let y=l?.parts,ee=!!y&&y.burden<=-.1&&Object.values(y).every(e=>e>=y.burden),te=C(ee?{"Tax Revolt":3,"Tax Rebels":2,"Tithe Riots":1,"Peasant Revolt":1}:{Rebels:5,Insurrection:2,Mutineers:1,Insurgents:1,Rebellion:1,Renegades:1,Revolters:1,Revolutionaries:1,Rioters:1,Separatists:1,Secessionists:1,Conspiracy:1}),ne=u?.id?pack.provinces[u.id]:void 0,re=ee?ne??o:h!==void 0||!ne?r[s]:ne,ie=`${n(re.name)} ${te}`,ae=ne?.name??o.name,oe=y&&this.getUnrestCause(y),se=ee?`Crushed by the taxes of ${o.name}, the people of ${ae} refuse to pay and have taken up arms against the tax collectors.`:h===void 0?`${ae} has risen against the rule of ${o.name}${oe?`. ${oe}`:``}.`:`People of ${o.name} along the border with ${r[s].name} have taken up arms against their rulers, backed by their neighbor${oe?`. ${oe}`:``}.`;pack.zones.push({i:pack.zones.length,name:ie,note:se,type:`Rebels`,cells:p,color:`url(#hatch3)`})}addProselytism(e){let{cells:t,religions:r}=pack,i=r.filter(e=>e.i&&!e.removed&&e.type===`Organized`),a=T(i);if(!a)return;let o=t.i.filter(e=>t.h[e]>=20&&t.pop[e]&&t.religion[e]!==a.i&&t.c[e].some(e=>t.religion[e]===a.i)),s=T(o);if(!s)return;let c=t.religion[s],l=[],u=[s],d=D(10,30);for(;u.length;){let n=u.shift();if(l.push(n),l.length>=d)break;t.c[n].forEach(n=>{e[n]||t.religion[n]===c&&(t.h[n]<20||!t.pop[n]||(e[n]=1,u.push(n)))})}let f=`${n(a.name.split(` `)[0])} Proselytism`,p=`Missionaries of ${a.name} preach among the followers of ${r[c]?.name||`other faiths`} here, winning converts village by village.`;pack.zones.push({i:pack.zones.length,name:f,note:p,type:`Proselytism`,cells:l,color:`url(#hatch6)`})}addCrusade(e){let{cells:t,religions:r}=pack,i=r.filter(e=>!e.removed&&e.type===`Heresy`);if(!i.length)return;let a=T(i),o=t.i.filter(n=>!e[n]&&t.religion[n]===a.i);if(!o.length)return;for(let t of o)e[t]=1;let s=`${n(a.name.split(` `)[0])} Crusade`,c=`${a.name} is condemned as heresy. Crusaders march against its followers wherever they live, burning their shrines.`;pack.zones.push({i:pack.zones.length,name:s,note:c,type:`Crusade`,cells:Array.from(o),color:`url(#hatch6)`})}addDisease(e){let{cells:t,burgs:n}=pack,r=n.filter(t=>!e[t.cell]&&t.i&&!t.removed),i=ye(r,this.getBurgTrade(r).map((e,t)=>Math.sqrt(e)*(r[t].port?2:1)));if(!i)return;let a=[],o=[],s=D(20,40),c=new Be;for(c.push({e:i.cell,p:0},0);c.length;){let n=c.pop();(t.burg[n.e]||t.pop[n.e])&&a.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=S.getRoute(n.e,e)?5:100,r=n.p+t;r>s||(!o[e]||r<o[e])&&(o[e]=r,c.push({e,p:r},r))})}let l=this.getDiseaseName(`color`),u=this.getDiseaseName(`animal`),d=this.getDiseaseName(`adjective`),f=C({color:2,animal:1,adjective:1}),p=`${f===`color`?l:f===`animal`?u:d} ${C({Fever:5,Plague:3,Cough:3,Flu:2,Pox:2,Cholera:2,Typhoid:2,Leprosy:1,Smallpox:1,Pestilence:1,Malaria:1,Dropsy:1})}`,m=i.port?`the port of ${i.name}, brought by ships`:`the market of ${i.name}`,h=`An outbreak of ${p.toLowerCase()} that began in ${m}. Merchants and travelers carry it along the roads.`;pack.zones.push({i:pack.zones.length,name:p,note:h,type:`Disease`,cells:a,color:`url(#hatch12)`})}getUnrestCause(e){let t={remoteness:`The capital is far away, and its rule is weak here`,diversity:`Its people are strangers to the ruling culture`,corruption:`Corrupt officials have turned the people against their rulers`,army:`The army goes unpaid and does not keep order`},[n,r]=Object.entries(e).filter(([e])=>e in t).reduce((e,t)=>t[1]<e[1]?t:e,[``,0]);return r<=-.05?t[n]:void 0}getBurgTrade(e){let t=[];for(let[e,,,n,r,i]of pack.deals)n!==Le.kept&&(t[e]=(t[e]||0)+r*i);return e.map(e=>t[e.i]||0)}addFamine(e){let{cells:r,states:i}=pack;if(!r.prosperity)return;let a=(t,n)=>!e[t]&&r.pop[t]>0&&r.prosperity[t]>0&&r.prosperity[t]<=n,o=r.i.filter(e=>a(e,20)),s=ye(o,o.map(e=>(21-r.prosperity[e])**2));if(s===void 0)return;let c=[],l=[s];e[s]=1;let u=D(10,40);for(;l.length&&c.length<u;){let t=l.shift();c.push(t);for(let n of r.c[t])a(n,30)&&(e[n]=1,l.push(n))}if(c.length<3)return;let d=i[r.state[s]],f=d?.i?d.name:t.getCulture(r.culture[s]),p=C({Famine:5,Hunger:2,Dearth:1,Starvation:1});pack.zones.push({i:pack.zones.length,name:`${n(f)} ${p}`,note:`The poorest countryside of ${f}. The harvest has failed, and its people have no money to buy grain from the markets, so they go hungry.`,type:`Famine`,cells:c,color:`url(#hatch10)`})}getDiseaseName(e){return T(e===`color`?[`Amber`,`Azure`,`Black`,`Blue`,`Brown`,`Crimson`,`Emerald`,`Golden`,`Green`,`Grey`,`Orange`,`Pink`,`Purple`,`Red`,`Ruby`,`Scarlet`,`Silver`,`Violet`,`White`,`Yellow`]:e===`animal`?[`Ape`,`Bear`,`Bird`,`Boar`,`Cat`,`Cow`,`Deer`,`Dog`,`Fox`,`Goat`,`Horse`,`Lion`,`Pig`,`Rat`,`Raven`,`Sheep`,`Spider`,`Tiger`,`Viper`,`Wolf`,`Worm`,`Wyrm`]:[`Blind`,`Bloody`,`Brutal`,`Burning`,`Deadly`,`Fatal`,`Furious`,`Great`,`Grim`,`Horrible`,`Invisible`,`Lethal`,`Loud`,`Mortal`,`Savage`,`Severe`,`Silent`,`Unknown`,`Venomous`,`Vicious`])}addDisaster(e){let{cells:t,burgs:r}=pack,i=T(r.filter(t=>!e[t.cell]&&t.i&&!t.removed));if(!i)return;e[i.cell]=1;let a=[],o=[],s=D(5,25),c=new Be;for(c.push({e:i.cell,p:0},0);c.length;){let n=c.pop();(t.burg[n.e]||t.pop[n.e])&&a.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=D(1,10),r=n.p+t;r>s||(!o[e]||r<o[e])&&(o[e]=r,c.push({e,p:r},r))})}let l=C({Drought:3,Earthquake:3,Tornadoes:1,Wildfires:1,Storms:1,Blight:1}),u=`${n(i.name)} ${l}`,d={Drought:`No rain has fallen around ${i.name} for months. Wells run dry and the crops wither in the fields.`,Earthquake:`An earthquake has struck ${i.name} and the land around, toppling houses and blocking roads.`,Tornadoes:`Tornadoes have torn through the land around ${i.name}, leaving a trail of wrecked farms.`,Wildfires:`Wildfires burn around ${i.name}, and smoke hangs over the burnt fields and woods.`,Storms:`Storms batter ${i.name} and the land around, flattening crops and tearing off roofs.`,Blight:`A blight rots the crops around ${i.name}, and the harvest is lost.`}[l];pack.zones.push({i:pack.zones.length,name:u,note:d,type:`Disaster`,cells:a,color:`url(#hatch5)`})}addEruption(e){let{cells:t,markers:n}=pack,r=n.find(t=>t.type===`volcanoes`&&!e[t.cell]);if(!r)return;e[r.cell]=1,r.note&&=r.note.replace(`Active volcano`,`Erupting volcano`);let i=r.name?`${r.name.replace(` Volcano`,``)} Eruption`:`Volcano Eruption`,a=[],o=[r.cell],s=D(10,30);for(;o.length;){let n=f(.5)?o.shift():o.pop();if(a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.h[n]<20||(e[n]=1,o.push(n))})}pack.zones.push({i:pack.zones.length,name:i,note:`${r.name||`The volcano`} is erupting. Ash and lava cover the land around it, and people flee its slopes.`,type:`Eruption`,cells:a,color:`url(#hatch7)`})}addAvalanche(e){let{cells:r}=pack,i=r.i.filter(t=>!e[t]&&S.isConnected(t)&&r.h[t]>=70);if(!i.length)return;let a=T(i);e[a]=1;let o=[],s=[a],c=D(3,15);for(;s.length;){let t=f(.3)?s.shift():s.pop();if(o.push(t),o.length>=c)break;r.c[t].forEach(t=>{e[t]||r.h[t]<65||(e[t]=1,s.push(t))})}let l=`${n(t.getCultureShort(r.culture[a]))} Avalanche`;pack.zones.push({i:pack.zones.length,name:l,note:`Avalanches have buried the mountain road here. The pass is closed until the snow is cleared.`,type:`Avalanche`,cells:o,color:`url(#hatch5)`})}addFault(e){let r=pack.cells,i=r.i.filter(t=>!e[t]&&r.h[t]>50&&r.h[t]<70);if(!i.length)return;let a=T(i);e[a]=1;let o=[],s=[a],c=D(3,15);for(;s.length;){let t=s.pop();if(r.h[t]>=20&&o.push(t),o.length>=c)break;r.c[t].forEach(t=>{e[t]||r.r[t]||(e[t]=1,s.push(t))})}let l=`${n(t.getCultureShort(r.culture[a]))} Fault`;pack.zones.push({i:pack.zones.length,name:l,note:`A fault line where the ground cracks and shakes with frequent tremors. Few dare to build here.`,type:`Fault`,cells:o,color:`url(#hatch2)`})}addFlood(e){let t=pack.cells,r=be(t.fl.filter(Boolean))??0,i=e=>t.r[e]&&t.fl[e]>=r,a=t.i.filter(n=>!e[n]&&t.h[n]<50&&t.burg[n]&&i(n)),o=ye(a,a.map(e=>t.fl[e]));if(o===void 0)return;e[o]=1;let s=t.r[o],c=[],l=[o],u=D(5,30);for(;l.length&&c.length<u;){let n=l.shift();if(c.push(n),i(n))for(let r of t.c[n])e[r]||t.h[r]<20||t.h[r]>=50||!i(r)&&t.h[r]>t.h[n]+3||(e[r]=1,l.push(r))}let d=pack.burgs[t.burg[o]].name,f=`${n(d)} Flood`,p=pack.rivers.find(e=>e.i===s);pack.zones.push({i:pack.zones.length,name:f,note:`The ${p?`${p.name} ${p.type.toLowerCase()}`:`river`} has burst its banks at ${d}, flooding the streets and the fields along it.`,type:`Flood`,cells:c,color:`url(#hatch13)`})}addTsunami(e){let{cells:r,features:i}=pack,a=r.i.filter(t=>!e[t]&&r.t[t]===-1&&i[r.f[t]].type!==`lake`);if(!a.length)return;let o=T(a);e[o]=1;let s=[],c=[o],l=D(10,30);for(;c.length;){let t=c.shift();if(r.t[t]===1&&s.push(t),s.length>=l)break;r.c[t].forEach(t=>{e[t]||r.t[t]>2||pack.features[r.f[t]].type!==`lake`&&(e[t]=1,c.push(t))})}let u=`${n(t.getCultureShort(r.culture[o]))} Tsunami`;pack.zones.push({i:pack.zones.length,name:u,note:`A great wave from the sea has struck this coast, wrecking harbors and drowning the villages along the shore.`,type:`Tsunami`,cells:s,color:`url(#hatch13)`})}};function Yr(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return 15+(t>>>0)%28}var Xr=new class{cells;developmentByName=null;getRandomShield(){let e=C(E.shields.types);return C(E.shields[e])}getDefaultDevelopment(e){if(!this.developmentByName){this.developmentByName=new Map;for(let e of Object.keys(Ne))if(e!==`english`&&e!==`random`)for(let t of this.getDefault(0,e))t.development!==void 0&&this.developmentByName.set(t.name,t.development)}return this.developmentByName.get(e)}getDefault(e=0,t=options.map.cultures.set){let n=pack.cells,r=n.s,i=n.t,a=n.h,o=0,s=e=>(o||=Pe(r),Math.ceil(r[e]/o*3)),c=(e,t)=>{let r=Math.abs(grid.cells.temp[n.g[e]]-t);return r?r+1:1},l=(e,t,r=4)=>t.includes(n.biome[e])?1:r,d=(e,t=4)=>n.haven[e]&&pack.features[n.f[n.haven[e]]].type!==`lake`?1:t;if(t===`european`)return[{name:`Shwazen`,development:36,base:`german`,odd:1,sort:e=>s(e)/c(e,10)/l(e,[6,8]),shield:`swiss`},{name:`Angshire`,development:36,base:`english`,odd:1,sort:e=>s(e)/c(e,10)/d(e),shield:`wedged`},{name:`Luari`,development:40,base:`french`,odd:1,sort:e=>s(e)/c(e,12)/l(e,[6,8]),shield:`french`},{name:`Tallian`,development:42,base:`italian`,odd:1,sort:e=>s(e)/c(e,15),shield:`horsehead`},{name:`Astellian`,development:36,base:`castillian`,odd:1,sort:e=>s(e)/c(e,16),shield:`spanish`},{name:`Rucian`,development:32,base:`ruthenian`,odd:1,sort:e=>s(e)/c(e,6)*i[e],shield:`polish`},{name:`Norse`,development:30,base:`nordic`,odd:1,sort:e=>s(e)/c(e,5),shield:`heater`},{name:`Elladan`,development:36,base:`greek`,odd:1,sort:e=>s(e)/c(e,18)*a[e],shield:`boeotian`},{name:`Romian`,development:36,base:`roman`,odd:.2,sort:e=>s(e)/c(e,15)/i[e],shield:`roman`},{name:`Soumi`,development:28,base:`finnic`,odd:1,sort:e=>s(e)/c(e,5)/l(e,[9])*i[e],shield:`pavise`},{name:`Portuzian`,development:36,base:`portuguese`,odd:1,sort:e=>s(e)/c(e,17)/d(e),shield:`renaissance`},{name:`Vengrian`,development:33,base:`hungarian`,odd:1,sort:e=>s(e)/c(e,11)/l(e,[4])*i[e],shield:`horsehead2`},{name:`Turchian`,development:35,base:`turkish`,odd:.05,sort:e=>s(e)/c(e,14),shield:`round`},{name:`Euskati`,development:30,base:`basque`,odd:.05,sort:e=>s(e)/c(e,15)*a[e],shield:`oldFrench`},{name:`Keltan`,development:30,base:`welsh`,odd:.05,sort:e=>s(e)/c(e,11)/l(e,[6,8])*i[e],shield:`oval`},{name:`Polan`,development:32,base:`polish`,odd:1,sort:e=>s(e)/c(e,8)/l(e,[6]),shield:`polish`},{name:`Gaelan`,development:26,base:`gaelic`,odd:.3,sort:e=>s(e)/c(e,9)/l(e,[6,8])/d(e),shield:`oval`},{name:`Litvan`,development:30,base:`lithuanian`,odd:.5,sort:e=>s(e)/c(e,7)/l(e,[6,9])*i[e],shield:`pavise`},{name:`Batavan`,development:38,base:`dutch`,odd:.6,sort:e=>s(e)/c(e,10)/d(e),shield:`renaissance`},{name:`Vlahian`,development:30,base:`romanian`,odd:.5,sort:e=>s(e)/c(e,10)/l(e,[4,6])*a[e],shield:`wedged`},{name:`Raskan`,development:31,base:`serbian`,odd:.6,sort:e=>s(e)/c(e,12)*a[e],shield:`round`}];if(t===`oriental`)return[{name:`Koryo`,development:36,base:`korean`,odd:1,sort:e=>s(e)/c(e,12)/i[e],shield:`round`},{name:`Hantzu`,development:42,base:`chinese`,odd:1,sort:e=>s(e)/c(e,13),shield:`banner`},{name:`Yamoto`,development:35,base:`japanese`,odd:1,sort:e=>s(e)/c(e,15)/i[e],shield:`round`},{name:`Turchian`,development:35,base:`turkish`,odd:1,sort:e=>s(e)/c(e,12),shield:`round`},{name:`Amazi`,development:28,base:`amazigh`,odd:.2,sort:e=>s(e)/c(e,19)/l(e,[1,2,3],7)*i[e],shield:`oval`},{name:`Eurabic`,development:40,base:`arabic`,odd:1,sort:e=>s(e)/c(e,26)/l(e,[1,2],7)*i[e],shield:`oval`},{name:`Efratic`,development:35,base:`mesopotamian`,odd:.1,sort:e=>s(e)/c(e,22)*i[e],shield:`round`},{name:`Tehrani`,development:38,base:`iranian`,odd:1,sort:e=>s(e)/c(e,18)*a[e],shield:`round`},{name:`Maui`,development:12,base:`hawaiian`,odd:.2,sort:e=>s(e)/c(e,24)/d(e)/i[e],shield:`vesicaPiscis`},{name:`Carnatic`,development:33,base:`karnataka`,odd:.5,sort:e=>s(e)/c(e,26),shield:`round`},{name:`Vietic`,development:32,base:`vietnamese`,odd:.8,sort:e=>s(e)/c(e,25)/l(e,[7],7)/i[e],shield:`banner`},{name:`Guantzu`,development:38,base:`cantonese`,odd:.5,sort:e=>s(e)/c(e,17),shield:`banner`},{name:`Ulus`,development:26,base:`mongolian`,odd:1,sort:e=>s(e)/c(e,5)/l(e,[2,4,10],7)*i[e],shield:`banner`},{name:`Bharati`,development:36,base:`hindustani`,odd:.8,sort:e=>s(e)/c(e,24)/l(e,[3,4,5]),shield:`round`},{name:`Siyam`,development:32,base:`thai`,odd:.5,sort:e=>s(e)/c(e,26)/l(e,[5,7]),shield:`vesicaPiscis`},{name:`Malakka`,development:33,base:`malay`,odd:.5,sort:e=>s(e)/c(e,26)/l(e,[5,7])/d(e),shield:`oval`},{name:`Tibalaya`,development:28,base:`tibetan`,odd:.3,sort:e=>a[e]/c(e,2)/l(e,[2,4,10]),shield:`banner`},{name:`Angkora`,development:30,base:`khmer`,odd:.4,sort:e=>s(e)/c(e,27)/l(e,[5,7,12]),shield:`vesicaPiscis`},{name:`Tagaluz`,development:26,base:`tagalog`,odd:.4,sort:e=>s(e)/c(e,27)/l(e,[5,7])/d(e),shield:`oval`},{name:`Turhan`,development:24,base:`turkic`,odd:.6,sort:e=>s(e)/c(e,9)/l(e,[2,4]),shield:`banner`},{name:`Ararati`,development:32,base:`armenian`,odd:.3,sort:e=>s(e)/c(e,12)*a[e],shield:`round`}];if(t===`english`)return[{name:``,development:36,base:`english`,odd:1,shield:`heater`},{name:``,development:36,base:`english`,odd:1,shield:`wedged`},{name:``,development:36,base:`english`,odd:1,shield:`swiss`},{name:``,development:36,base:`english`,odd:1,shield:`oldFrench`},{name:``,development:36,base:`english`,odd:1,shield:`swiss`},{name:``,development:36,base:`english`,odd:1,shield:`spanish`},{name:``,development:36,base:`english`,odd:1,shield:`hessen`},{name:``,development:36,base:`english`,odd:1,shield:`fantasy5`},{name:``,development:36,base:`english`,odd:1,shield:`fantasy4`},{name:``,development:36,base:`english`,odd:1,shield:`fantasy1`}];if(t===`antique`)return[{name:`Roman`,development:24,base:`roman`,odd:1,sort:e=>s(e)/c(e,14)/i[e],shield:`roman`},{name:`Roman`,development:24,base:`roman`,odd:1,sort:e=>s(e)/c(e,15)/d(e),shield:`roman`},{name:`Roman`,development:24,base:`roman`,odd:1,sort:e=>s(e)/c(e,16)/d(e),shield:`roman`},{name:`Roman`,development:24,base:`roman`,odd:1,sort:e=>s(e)/c(e,17)/i[e],shield:`roman`},{name:`Hellenic`,development:23,base:`greek`,odd:1,sort:e=>s(e)/c(e,18)/d(e)*a[e],shield:`boeotian`},{name:`Hellenic`,development:23,base:`greek`,odd:1,sort:e=>s(e)/c(e,19)/d(e)*a[e],shield:`boeotian`},{name:`Macedonian`,development:21,base:`greek`,odd:.5,sort:e=>s(e)/c(e,12)*a[e],shield:`round`},{name:`Celtic`,development:18,base:`gaulish`,odd:1,sort:e=>s(e)/c(e,11)**.5/l(e,[6,8]),shield:`round`},{name:`Germanic`,development:16,base:`gothic`,odd:1,sort:e=>s(e)/c(e,10)**.5/l(e,[6,8]),shield:`round`},{name:`Persian`,development:21,base:`iranian`,odd:.8,sort:e=>s(e)/c(e,18)*a[e],shield:`oval`},{name:`Scythian`,development:15,base:`iranian`,odd:.5,sort:e=>s(e)/c(e,11)**.5/l(e,[4]),shield:`round`},{name:`Cantabrian`,development:16,base:`basque`,odd:.5,sort:e=>s(e)/c(e,16)*a[e],shield:`oval`},{name:`Estian`,development:12,base:`finnic`,odd:.2,sort:e=>s(e)/c(e,5)*i[e],shield:`pavise`},{name:`Carthaginian`,development:21,base:`phoenician`,odd:.3,sort:e=>s(e)/c(e,20)/d(e),shield:`oval`},{name:`Hebrew`,development:19,base:`levantine`,odd:.2,sort:e=>s(e)/c(e,19)*d(e),shield:`oval`},{name:`Mesopotamian`,development:19,base:`mesopotamian`,odd:.2,sort:e=>s(e)/c(e,22)/l(e,[1,2,3]),shield:`oval`},{name:`Egyptian`,development:23,base:`egyptian`,odd:.5,sort:e=>s(e)/c(e,24)/l(e,[1,2,3]),shield:`oval`},{name:`Colchian`,development:20,base:`georgian`,odd:.3,sort:e=>s(e)/c(e,13)*a[e],shield:`round`},{name:`Vedic`,development:24,base:`sanskrit`,odd:.3,sort:e=>s(e)/c(e,26)/l(e,[3,5]),shield:`vesicaPiscis`}];if(t===`highFantasy`)return[{name:`Quenian`,development:44,ancestry:`Elfish`,base:`quenya`,odd:1,sort:e=>s(e)/l(e,[6,7,8,9],10)*i[e],shield:`gondor`},{name:`Eldar`,development:46,ancestry:`Elfish`,base:`sindarin`,odd:1,sort:e=>s(e)/l(e,[6,7,8,9],10)*i[e],shield:`noldor`},{name:`Trow`,development:36,ancestry:`Dark Elfish`,base:`dark-elven`,odd:.9,sort:e=>s(e)/l(e,[7,8,9,12],10)*i[e],shield:`hessen`},{name:`Lothian`,development:36,ancestry:`Dark Elfish`,base:`dark-elven`,odd:.3,sort:e=>s(e)/l(e,[7,8,9,12],10)*i[e],shield:`wedged`},{name:`Dunirr`,development:50,ancestry:`Dwarven`,base:`dwarven`,odd:1,sort:e=>s(e)+a[e],shield:`ironHills`},{name:`Khazadur`,development:53,ancestry:`Dwarven`,base:`dwarven`,odd:1,sort:e=>s(e)+a[e],shield:`erebor`},{name:`Kobold`,development:18,ancestry:`Goblin`,base:`goblin`,odd:1,sort:e=>i[e]-r[e],shield:`moriaOrc`},{name:`Uruk`,development:18,ancestry:`Orkish`,base:`orc`,odd:1,sort:e=>a[e]*i[e],shield:`urukHai`},{name:`Ugluk`,development:15,ancestry:`Orkish`,base:`orc`,odd:.5,sort:e=>a[e]*i[e]/l(e,[1,2,10,11]),shield:`moriaOrc`},{name:`Yotunn`,development:8,ancestry:`Giants`,base:`giant`,odd:.7,sort:e=>c(e,-10),shield:`pavise`},{name:`Rake`,development:28,ancestry:`Drakonic`,base:`dovahzul`,odd:.7,sort:e=>-r[e],shield:`fantasy2`},{name:`Arago`,development:12,ancestry:`Arachnid`,base:`arachnid`,odd:.7,sort:e=>i[e]-r[e],shield:`horsehead2`},{name:`Aj'Snaga`,development:22,ancestry:`Serpents`,base:`serpents`,odd:.7,sort:e=>s(e)/l(e,[12],10),shield:`fantasy1`},{name:`Seraphel`,development:48,ancestry:`Angelic`,base:`celestial`,odd:.2,sort:e=>s(e)*a[e]/c(e,8),shield:`renaissance`},{name:`Cottan`,development:34,ancestry:`Halfling`,base:`halfling`,odd:.9,sort:e=>s(e)/c(e,13)/l(e,[4,6],10),shield:`oldFrench`},{name:`Gnomkin`,development:44,ancestry:`Gnomish`,base:`gnome`,odd:.7,sort:e=>s(e)*a[e]/c(e,11)/l(e,[6,8,9],5),shield:`renaissance`},{name:`Anor`,development:36,ancestry:`Human`,base:`human-generic`,odd:1,sort:e=>s(e)/c(e,10),shield:`fantasy5`},{name:`Dail`,development:32,ancestry:`Human`,base:`human-generic`,odd:1,sort:e=>s(e)/c(e,13),shield:`roman`},{name:`Rohand`,development:30,ancestry:`Human`,base:`gothic`,odd:1,sort:e=>s(e)/c(e,16),shield:`round`},{name:`Dulandir`,development:34,ancestry:`Human`,base:`dothraki`,odd:1,sort:e=>s(e)/c(e,5)/l(e,[2,4,10],7)*i[e],shield:`easterling`},{name:`Valyr`,development:46,ancestry:`Human`,base:`valyrian`,odd:1,sort:e=>s(e)/c(e,18)*i[e],shield:`fantasy3`}];if(t===`darkFantasy`)return[{name:`Angshire`,development:36,base:`english`,odd:1,sort:e=>s(e)/c(e,10)/d(e),shield:`heater`},{name:`Enlandic`,development:35,base:`english`,odd:1,sort:e=>s(e)/c(e,12),shield:`heater`},{name:`Westen`,development:35,base:`english`,odd:1,sort:e=>s(e)/c(e,10),shield:`heater`},{name:`Nortumbic`,development:33,base:`english`,odd:1,sort:e=>s(e)/c(e,7),shield:`heater`},{name:`Mercian`,development:35,base:`english`,odd:1,sort:e=>s(e)/c(e,9),shield:`heater`},{name:`Kentian`,development:35,base:`english`,odd:1,sort:e=>s(e)/c(e,12),shield:`heater`},{name:`Norse`,development:30,base:`nordic`,odd:.7,sort:e=>s(e)/c(e,5)/d(e),shield:`oldFrench`},{name:`Schwarzen`,development:36,base:`german`,odd:.3,sort:e=>s(e)/c(e,10)/l(e,[6,8]),shield:`gonfalon`},{name:`Luarian`,development:40,base:`french`,odd:.3,sort:e=>s(e)/c(e,12)/l(e,[6,8]),shield:`oldFrench`},{name:`Hetallian`,development:42,base:`italian`,odd:.3,sort:e=>s(e)/c(e,15),shield:`oval`},{name:`Astellian`,development:36,base:`castillian`,odd:.3,sort:e=>s(e)/c(e,16),shield:`spanish`},{name:`Kiswaili`,development:28,base:`swahili`,odd:.05,sort:e=>s(e)/c(e,29)/l(e,[1,3,5,7]),shield:`vesicaPiscis`},{name:`Yoruba`,development:27,base:`nigerian`,odd:.05,sort:e=>s(e)/c(e,15)/l(e,[5,7]),shield:`vesicaPiscis`},{name:`Koryo`,development:36,base:`korean`,odd:.05,sort:e=>s(e)/c(e,12)/i[e],shield:`round`},{name:`Hantzu`,development:42,base:`chinese`,odd:.05,sort:e=>s(e)/c(e,13),shield:`banner`},{name:`Yamoto`,development:35,base:`japanese`,odd:.05,sort:e=>s(e)/c(e,15)/i[e],shield:`round`},{name:`Guantzu`,development:38,base:`cantonese`,odd:.05,sort:e=>s(e)/c(e,17),shield:`banner`},{name:`Khalasar`,development:26,ancestry:`Human`,base:`dothraki`,odd:.3,sort:e=>s(e)/c(e,5)/l(e,[2,4,10],7)*i[e],shield:`banner`},{name:`Turan`,development:30,base:`turkish`,odd:.05,sort:e=>s(e)/c(e,12),shield:`round`},{name:`Amazi`,development:28,base:`amazigh`,odd:.05,sort:e=>s(e)/c(e,19)/l(e,[1,2,3],7)*i[e],shield:`round`},{name:`Eurabic`,development:40,base:`arabic`,odd:.05,sort:e=>s(e)/c(e,26)/l(e,[1,2],7)*i[e],shield:`round`},{name:`Rucian`,development:32,base:`ruthenian`,odd:.05,sort:e=>s(e)/c(e,6)*i[e],shield:`round`},{name:`Keltan`,development:30,base:`welsh`,odd:.1,sort:e=>s(e)/c(e,11)**.5/l(e,[6,8]),shield:`vesicaPiscis`},{name:`Elladan`,development:36,base:`greek`,odd:.2,sort:e=>s(e)/c(e,18)/d(e)*a[e],shield:`boeotian`},{name:`Romian`,development:36,base:`roman`,odd:.2,sort:e=>s(e)/c(e,14)/i[e],shield:`roman`},{name:`Valyr`,development:46,ancestry:`Human`,base:`valyrian`,odd:.3,sort:e=>s(e)/c(e,18)*i[e],shield:`fantasy3`},{name:`Eldar`,development:46,ancestry:`Elfish`,base:`sindarin`,odd:.5,sort:e=>s(e)/l(e,[6,7,8,9],10)*i[e],shield:`fantasy5`},{name:`Trow`,development:36,ancestry:`Dark Elfish`,base:`dark-elven`,odd:.8,sort:e=>s(e)/l(e,[7,8,9,12],10)*i[e],shield:`hessen`},{name:`Durinn`,development:53,ancestry:`Dwarven`,base:`dwarven`,odd:.8,sort:e=>s(e)+a[e],shield:`erebor`},{name:`Kobblin`,development:18,ancestry:`Goblin`,base:`goblin`,odd:.8,sort:e=>i[e]-r[e],shield:`moriaOrc`},{name:`Uruk`,development:18,ancestry:`Orkish`,base:`orc`,odd:.8,sort:e=>a[e]*i[e]/l(e,[1,2,10,11]),shield:`urukHai`},{name:`Yotunn`,development:8,ancestry:`Giants`,base:`giant`,odd:.8,sort:e=>c(e,-10),shield:`pavise`},{name:`Drake`,development:28,ancestry:`Drakonic`,base:`dovahzul`,odd:.9,sort:e=>-r[e],shield:`fantasy2`},{name:`Rakhnid`,development:12,ancestry:`Arachnid`,base:`arachnid`,odd:.9,sort:e=>i[e]-r[e],shield:`horsehead2`},{name:`Aj'Snaga`,development:22,ancestry:`Serpents`,base:`serpents`,odd:.9,sort:e=>s(e)/l(e,[12],10),shield:`fantasy1`},{name:`Seraphel`,development:48,ancestry:`Angelic`,base:`celestial`,odd:.2,sort:e=>s(e)*a[e]/c(e,8),shield:`renaissance`},{name:`Infernum`,development:30,ancestry:`Infernal`,base:`infernal`,odd:.9,sort:e=>a[e]/c(e,30),shield:`fantasy4`}];if(t===`random`){let t=u.all.map(({id:e})=>e),n=t.filter(e=>e!==`robotic`);return Rn(e).map(()=>{let e=T(t);return{name:``,base:e===`robotic`&&!f(.05)?T(n):e,odd:1,shield:this.getRandomShield()}})}return[{name:`Shwazen`,development:36,base:`german`,odd:.7,sort:e=>s(e)/c(e,10)/l(e,[6,8]),shield:`hessen`},{name:`Angshire`,development:36,base:`english`,odd:1,sort:e=>s(e)/c(e,10)/d(e),shield:`heater`},{name:`Luari`,development:40,base:`french`,odd:.6,sort:e=>s(e)/c(e,12)/l(e,[6,8]),shield:`oldFrench`},{name:`Tallian`,development:42,base:`italian`,odd:.6,sort:e=>s(e)/c(e,15),shield:`horsehead2`},{name:`Astellian`,development:36,base:`castillian`,odd:.6,sort:e=>s(e)/c(e,16),shield:`spanish`},{name:`Rucian`,development:32,base:`ruthenian`,odd:.7,sort:e=>s(e)/c(e,6)*i[e],shield:`round`},{name:`Norse`,development:30,base:`nordic`,odd:.7,sort:e=>s(e)/c(e,5),shield:`heater`},{name:`Elladan`,development:36,base:`greek`,odd:.7,sort:e=>s(e)/c(e,18)*a[e],shield:`boeotian`},{name:`Romian`,development:36,base:`roman`,odd:.7,sort:e=>s(e)/c(e,15),shield:`roman`},{name:`Soumi`,development:28,base:`finnic`,odd:.3,sort:e=>s(e)/c(e,5)/l(e,[9])*i[e],shield:`pavise`},{name:`Koryo`,development:36,base:`korean`,odd:.1,sort:e=>s(e)/c(e,12)/i[e],shield:`round`},{name:`Hantzu`,development:42,base:`chinese`,odd:.1,sort:e=>s(e)/c(e,13),shield:`banner`},{name:`Yamoto`,development:35,base:`japanese`,odd:.1,sort:e=>s(e)/c(e,15)/i[e],shield:`round`},{name:`Portuzian`,development:36,base:`portuguese`,odd:.4,sort:e=>s(e)/c(e,17)/d(e),shield:`spanish`},{name:`Nawatli`,development:18,base:`nahuatl`,odd:.1,sort:e=>a[e]/c(e,18)/l(e,[7]),shield:`square`},{name:`Vengrian`,development:33,base:`hungarian`,odd:.2,sort:e=>s(e)/c(e,11)/l(e,[4])*i[e],shield:`wedged`},{name:`Turchian`,development:35,base:`turkish`,odd:.2,sort:e=>s(e)/c(e,13),shield:`round`},{name:`Amazi`,development:28,base:`amazigh`,odd:.1,sort:e=>s(e)/c(e,19)/l(e,[1,2,3],7)*i[e],shield:`round`},{name:`Eurabic`,development:40,base:`arabic`,odd:.2,sort:e=>s(e)/c(e,26)/l(e,[1,2],7)*i[e],shield:`round`},{name:`Inuk`,development:6,base:`inuit`,odd:.05,sort:e=>c(e,-1)/l(e,[10,11])/d(e),shield:`square`},{name:`Euskati`,development:30,base:`basque`,odd:.05,sort:e=>s(e)/c(e,15)*a[e],shield:`spanish`},{name:`Yoruba`,development:27,base:`nigerian`,odd:.05,sort:e=>s(e)/c(e,15)/l(e,[5,7]),shield:`vesicaPiscis`},{name:`Keltan`,development:30,base:`welsh`,odd:.05,sort:e=>s(e)/c(e,11)/l(e,[6,8])*i[e],shield:`vesicaPiscis`},{name:`Efratic`,development:35,base:`mesopotamian`,odd:.05,sort:e=>s(e)/c(e,22)*i[e],shield:`diamond`},{name:`Tehrani`,development:38,base:`iranian`,odd:.1,sort:e=>s(e)/c(e,18)*a[e],shield:`round`},{name:`Maui`,development:12,base:`hawaiian`,odd:.05,sort:e=>s(e)/c(e,24)/d(e)/i[e],shield:`round`},{name:`Carnatic`,development:33,base:`karnataka`,odd:.05,sort:e=>s(e)/c(e,26),shield:`round`},{name:`Inqan`,development:20,base:`quechua`,odd:.05,sort:e=>a[e]/c(e,13),shield:`square`},{name:`Kiswaili`,development:28,base:`swahili`,odd:.1,sort:e=>s(e)/c(e,29)/l(e,[1,3,5,7]),shield:`vesicaPiscis`},{name:`Vietic`,development:32,base:`vietnamese`,odd:.1,sort:e=>s(e)/c(e,25)/l(e,[7],7)/i[e],shield:`banner`},{name:`Guantzu`,development:38,base:`cantonese`,odd:.1,sort:e=>s(e)/c(e,17),shield:`banner`},{name:`Ulus`,development:26,base:`mongolian`,odd:.1,sort:e=>s(e)/c(e,5)/l(e,[2,4,10],7)*i[e],shield:`banner`},{name:`Levent`,development:35,base:`levantine`,odd:.2,sort:e=>s(e)/c(e,18)*d(e),shield:`oval`},{name:`Polan`,development:32,base:`polish`,odd:.4,sort:e=>s(e)/c(e,8)/l(e,[6]),shield:`polish`},{name:`Gaelan`,development:26,base:`gaelic`,odd:.1,sort:e=>s(e)/c(e,9)/l(e,[6,8])/d(e),shield:`oval`},{name:`Bharati`,development:36,base:`hindustani`,odd:.2,sort:e=>s(e)/c(e,24)/l(e,[3,4,5]),shield:`round`},{name:`Siyam`,development:32,base:`thai`,odd:.1,sort:e=>s(e)/c(e,26)/l(e,[5,7]),shield:`vesicaPiscis`},{name:`Abyssini`,development:28,base:`ethiopic`,odd:.1,sort:e=>s(e)/c(e,19)*a[e],shield:`vesicaPiscis`},{name:`Kemeti`,development:35,base:`egyptian`,odd:.1,sort:e=>s(e)/c(e,24)/l(e,[1,2,3]),shield:`oval`},{name:`Malakka`,development:33,base:`malay`,odd:.1,sort:e=>s(e)/c(e,26)/l(e,[5,7])/d(e),shield:`oval`},{name:`Kartlian`,development:32,base:`georgian`,odd:.1,sort:e=>s(e)/c(e,13)*a[e],shield:`round`},{name:`Litvan`,development:30,base:`lithuanian`,odd:.2,sort:e=>s(e)/c(e,7)/l(e,[6,9])*i[e],shield:`pavise`},{name:`Mayab`,development:20,base:`maya`,odd:.1,sort:e=>s(e)/c(e,24)/l(e,[5,7]),shield:`square`},{name:`Tibalaya`,development:28,base:`tibetan`,odd:.1,sort:e=>a[e]/c(e,2)/l(e,[2,4,10]),shield:`banner`},{name:`Ojibwata`,development:12,base:`ojibwe`,odd:.1,sort:e=>s(e)/c(e,6)/l(e,[6,9]),shield:`round`},{name:`Batavan`,development:38,base:`dutch`,odd:.2,sort:e=>s(e)/c(e,10)/d(e),shield:`renaissance`},{name:`Vlahian`,development:30,base:`romanian`,odd:.2,sort:e=>s(e)/c(e,10)/l(e,[4,6])*a[e],shield:`wedged`},{name:`Raskan`,development:31,base:`serbian`,odd:.2,sort:e=>s(e)/c(e,12)*a[e],shield:`round`},{name:`Zulandi`,development:20,base:`zulu`,odd:.1,sort:e=>s(e)/c(e,20)/l(e,[3,4]),shield:`oval`},{name:`Songhara`,development:26,base:`songhai`,odd:.1,sort:e=>s(e)/c(e,28)/l(e,[1,3]),shield:`round`},{name:`Iroqana`,development:14,base:`iroquoian`,odd:.1,sort:e=>s(e)/c(e,8)/l(e,[6,8]),shield:`round`},{name:`Lakoti`,development:12,base:`siouan`,odd:.1,sort:e=>s(e)/c(e,10)/l(e,[4]),shield:`round`},{name:`Navahan`,development:12,base:`navajo`,odd:.1,sort:e=>s(e)/c(e,14)/l(e,[1,2])*a[e],shield:`round`},{name:`Maorua`,development:16,base:`maori`,odd:.1,sort:e=>s(e)/c(e,13)/l(e,[6,8])/d(e),shield:`oval`},{name:`Tagaluz`,development:26,base:`tagalog`,odd:.1,sort:e=>s(e)/c(e,27)/l(e,[5,7])/d(e),shield:`oval`},{name:`Angkora`,development:30,base:`khmer`,odd:.1,sort:e=>s(e)/c(e,27)/l(e,[5,7,12]),shield:`vesicaPiscis`},{name:`Sanskara`,development:32,base:`sanskrit`,odd:.1,sort:e=>s(e)/c(e,26)/l(e,[3,5]),shield:`vesicaPiscis`},{name:`Turhan`,development:24,base:`turkic`,odd:.2,sort:e=>s(e)/c(e,9)/l(e,[2,4]),shield:`banner`},{name:`Ararati`,development:32,base:`armenian`,odd:.1,sort:e=>s(e)/c(e,12)*a[e],shield:`round`}]}generate(){options.map.cultures.set=options.generation.cultures.set,this.cells=pack.cells;let e=new Uint16Array(this.cells.i.length),t=options.generation.cultures.limit,n=Ne[options.map.cultures.set]?.max??0,i=Math.min(t,n),a=this.cells.i.filter(e=>this.cells.s[e]);if(a.length<i*25){if(i=Math.floor(a.length/50),i)W.warn(`Not enough populated cells (${a.length}). Will generate only ${i} cultures`),V.message({message:[N(`There are only {{populated}} populated cells and it's insufficient livable area.`,{populated:a.length}),N(`Cultures to generate: {{cultures}}, requested: {{limit}}`,{cultures:i,limit:options.generation.cultures.limit}),N(`Please consider changing climate settings in the World Configurator`)].join(`<br>`),title:N(`Extreme climate warning`)});else{W.warn(`There are no populated cells. Cannot generate cultures`),pack.cultures=[{name:`Wildlands`,i:0,base:`english`,shield:`round`,type:r,tags:[]}],this.cells.culture=e,V.message({message:`${N(`The climate is harsh and people cannot live in this world.`)}<br>${N(`No cultures, states and burgs will be created.`)}<br>${N(`Please consider changing climate settings in the World Configurator`)}`,title:N(`Extreme climate warning`)});return}}let o=(e=>{let t=this.getDefault(e),n=[];if(pack.cultures?.forEach(e=>{e.lock&&!e.removed&&n.push(e)}),!n.length){if(e===t.length)return t;if(t.every(e=>e.odd===1))return t.splice(0,e)}for(let r,i,a=0;n.length<e&&t.length>0;){do i=D(t.length-1),r=t[i],a++;while(a<200&&!f(r.odd));n.push(r),t.splice(i,1)}return n})(i);pack.cultures=o;let s=Mt(),c=Pn(i),l=E.shape,u=[],d=t=>{let n=(options.map.graph.width+options.map.graph.height)/2/i,r=[...a].sort((e,n)=>t(n)-t(e)),o=Math.floor(r.length/2),c=0;for(let t=0;t<100&&(c=r[de(0,o,5)],n*=.9,e[c]||s.find(this.cells.p[c][0],this.cells.p[c][1],n));t++);return c},p=e=>{if(this.cells.h[e]<70&&[1,2,4].includes(this.cells.biome[e]))return`Nomadic`;if(this.cells.h[e]>50)return`Highland`;let t=pack.features[this.cells.f[this.cells.haven[e]]];return t.type===`lake`&&t.cells>5?`Lake`:this.cells.harbor[e]&&t.type!==`lake`&&f(.1)||this.cells.harbor[e]===1&&f(.6)||pack.features[this.cells.f[e]].subtype===`isle`&&f(.4)?`Naval`:this.cells.r[e]&&this.cells.fl[e]>100?`River`:this.cells.t[e]>2&&[3,7,8,9,10,12].includes(this.cells.biome[e])?`Hunting`:r},m=e=>{let t=1;return e===`Lake`?t=.8:e===`Naval`?t=1.5:e===`River`?t=.9:e===`Nomadic`?t=1.5:e===`Hunting`?t=.7:e===`Highland`&&(t=1.2),A((Math.random()*options.generation.cultures.sizeVariety/2+1)*t,1)};o.forEach((t,n)=>{let r=n+1;if(t.lock){u.push(t.code);let n=t.center===void 0?void 0:this.cells.p[t.center];n&&s.add(n);for(let n of this.cells.i)this.cells.culture[n]===t.i&&(e[n]=r);t.i=r;return}let i=t.sort?t.sort:e=>this.cells.s[e],a=d(i);s.add(this.cells.p[a]),t.center=a,t.i=r,delete t.odd,delete t.sort,t.color=c[n],t.type=p(a),t.expansionism=m(t.type),t.origins=[0],t.name&&(t.development??=33,t.code=De(t.name,u),u.push(t.code)),e[a]=r,l===`random`&&(t.shield=this.getRandomShield()),t.tags=t.tags??[]}),this.cells.culture=e,o.unshift({name:`Wildlands`,i:0,base:`english`,origins:[null],shield:`round`,type:r,tags:[]})}defineNames(){let e=pack.cultures.flatMap(e=>e.code??[]);for(let n of pack.cultures)n.name||(n.name=t.getPeople(n.base),n.development??=Yr(n.name),n.code=De(n.name,e),e.push(n.code))}add(e,n){let i=B.requireCell(e,n);if(pack.cells.h[i]<20)throw Error(`A culture center cannot be placed in the water`);if(pack.cultures.some(e=>e.i&&!e.removed&&e.center===i))throw Error(`Cell ${i} is already a culture center`);let a=this.getDefault(),o,s,c,l,u;pack.cultures.length<a.length?(o=pack.cultures.length,s=a[o].base,c=a[o].name||t.getPeople(s),l=a[o].ancestry,u=a[o].development):(o=D(pack.cultures.length-1),s=pack.cultures[o].base,c=t.getPeople(s),l=pack.cultures[o].ancestry,u=pack.cultures[o].development);let d=De(c,pack.cultures.map(e=>e.code)),f=pack.cultures.length,p=An(),m={name:c,color:p,base:s,center:i,i:f,expansionism:1,development:u??33,type:r,cells:0,area:0,rural:0,urban:0,origins:[pack.cells.culture[i]],code:d,shield:E.shape===`random`?this.getRandomShield():``,tags:[]};return l&&(m.ancestry=l),pack.cultures.push(m),f}expand(){let{cells:e,cultures:t}=pack,n=new Be,r=[],i=options.generation.cultures.growthRate,a=e.i.length*.6*i,o=t.some(e=>!e.removed&&e.lock);if(o)for(let n of e.i)t[e.culture[n]].lock||(e.culture[n]=0);else e.culture=new Uint16Array(e.i.length);for(let e of t)!e.i||e.removed||e.lock||n.push({cellId:e.center,cultureId:e.i,priority:0},0);let s=(n,r,i)=>e.biome[t[n].center]===r?10:i===`Hunting`?pack.biomes[r].cost*5:i===`Nomadic`&&r>4&&r<10?pack.biomes[r].cost*10:pack.biomes[r].cost*2,c=(t,n,r)=>{let i=pack.features[e.f[t]],a=e.area[t];return r===`Lake`&&i.type===`lake`?10:r===`Naval`&&n<20?a*2:r===`Nomadic`&&n<20?a*50:n<20?a*6:r===`Highland`&&n<44?3e3:r===`Highland`&&n<62?200:r===`Highland`?0:n>=67?200:n>=44?30:0},l=(t,n,r)=>r===`River`?t?0:100:t?rt(e.fl[n]/10,20,100):0,u=(e,t)=>e===1?t===`Naval`||t===`Lake`?0:t===`Nomadic`?60:20:e===2?t===`Naval`||t===`Nomadic`?30:0:e===-1?0:t===`Naval`||t===`Lake`?100:0;for(;n.length;){let{cellId:i,priority:d,cultureId:f}=n.pop(),{type:p,expansionism:m}=t[f],h=e.biome[i];e.c[i].forEach(i=>{if(o){let n=e.culture[i];if(n&&t[n].lock)return}let g=e.biome[i],_=s(f,g,p),v=h===g?0:20,y=c(i,e.h[i],p),ee=l(e.r[i],i,p),te=u(e.t[i],p),ne=(_+v+y+ee+te)/m,re=d+ne;re>a||(!r[i]||re<r[i])&&(e.pop[i]>0&&(e.culture[i]=f),r[i]=re,n.push({cellId:i,cultureId:f,priority:re},re))})}}rename(e,t){let n=pack.cultures[e];if(!n||n.removed)throw Error(`Culture ${e} does not exist`);n.name=d(t),n.code=De(n.name,pack.cultures.flatMap(e=>e!==n&&e.code?[e.code]:[]))}setAncestry(e,t){let n=this.living(e),r=t.trim();r?n.ancestry=r:delete n.ancestry}recolor(e,t){this.living(e).color=Mn(t)}setType(e,t){this.living(e).type=ue(t,Ke,`The type`)}setBase(e,t){if(!u.has(t))throw Error(`Name base ${t} does not exist`);this.living(e).base=t}setExpansionism(e,t){if(typeof t!=`number`||!(t>=0&&t<=99))throw Error(`The expansionism must be a number from 0 to 99`);this.living(e).expansionism=t}setDevelopment(e,t){if(!Number.isInteger(t)||t<1||t>100)throw Error(`The development must be a whole number from 1 to 100`);this.living(e).development=t}recalculate(){this.expand();for(let e of pack.burgs)e?.i&&!e.removed&&(e.culture=pack.cells.culture[e.cell])}remove(e){let t=this.living(e);if(!e)throw Error(`The wildlands cannot be removed`);let{burgs:n,states:r,religions:i,cells:a,cultures:o}=pack;for(let t of n)t?.i&&t.culture===e&&(t.culture=0);for(let t of r)t.culture===e&&(t.culture=0);for(let t of i)t.culture===e&&(t.culture=0);a.culture.forEach((t,n)=>{t===e&&(a.culture[n]=0)}),t.removed=!0;for(let t of o)t.i&&!t.removed&&t.origins&&(t.origins=t.origins.filter(t=>t!==e),t.origins.length||(t.origins=[0]))}setPopulation(e,t,n){this.living(e);let{cells:r}=pack;b.setArea(b.landCells(t=>r.culture[t]===e),b.burgIds(t=>t.culture===e),t,n)}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setOrigins(e,t){this.living(e).origins=ce(pack.cultures,e,t)}setCode(e,t){this.living(e).code=Fe(t)}moveCenter(e,t,n){let r=this.living(e);if(!e)throw Error(`The wildlands have no center`);let i=B.requireCell(t,n);if(pack.cells.h[i]<20)throw Error(`A culture center cannot be placed in the water`);let a=pack.cultures.find(e=>e.i&&!e.removed&&e!==r&&e.center===i);if(a)throw Error(`Cell ${i} is already the center of culture ${a.i}`);r.center=i}setCells(e,t){this.living(e);let{cells:n}=pack;if(!Array.isArray(t)||!t.length)throw Error(`Name at least one cell`);for(let e of t){if(!Number.isInteger(e)||e<0||e>=n.i.length)throw Error(`Cell ${e} does not exist`);if(n.h[e]<20)throw Error(`Cell ${e} is water; cultures hold land only`)}for(let r of t)n.culture[r]=e,n.burg[r]&&(pack.burgs[n.burg[r]].culture=e)}setEmblemShape(e,t){let n=this.living(e),r=Object.keys(E.shields.types).flatMap(e=>Object.keys(E.shields[e]));n.shield=ue(t,r,`The shape`);let i=e=>{e&&!(`icon`in e)&&(e.shield=n.shield)};for(let t of pack.states)t.i&&!t.removed&&t.culture===e&&i(t.coa);for(let t of pack.provinces)t.i&&!t.removed&&pack.cells.culture[t.center]===e&&i(t.coa);for(let t of pack.burgs)t?.i&&!t.removed&&t.culture===e&&i(t.coa)}living(e){let t=pack.cultures[e];if(!t||t.removed)throw Error(`Culture ${e} does not exist`);return t}regenerate(){let e=pack.cultures?.filter(e=>e.i&&e.lock&&!e.removed)??[],t=e.map(e=>e.i);this.generate(),this.expand(),x.remapEntityMultipliers(`culture`,new Map([[0,0],...e.map((e,n)=>[t[n],e.i])])),pack.states=pack.states.map(e=>!e.i||e.removed?e:{...e,culture:pack.cells.culture[e.center]}),pack.burgs=pack.burgs.map(e=>!e.i||e.removed?e:{...e,culture:pack.cells.culture[e.cell]}),pack.religions=pack.religions.map(e=>!e.i||e.removed?e:{...e,culture:pack.cells.culture[e.center]})}},Zr=[`Folk`,`Organized`,`Cult`,`Heresy`],Qr=[`global`,`state`,`culture`],$r={Number:1,Being:3,Adjective:5,"Color + Animal":5,"Adjective + Animal":5,"Adjective + Being":5,"Adjective + Genitive":1,"Color + Being":3,"Color + Genitive":3,"Being + of + Genitive":2,"Being + of the + Genitive":1,"Animal + of + Genitive":1,"Adjective + Being + of + Genitive":2,"Adjective + Animal + of + Genitive":2},ei=[];for(let e in $r)for(let t=0;t<$r[e];t++)ei.push(e);var K={number:[`One`,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`,`Nine`,`Ten`,`Eleven`,`Twelve`],being:`Ancestor.Ancient.Avatar.Brother.Champion.Chief.Council.Creator.Deity.Divine One.Elder.Enlightened Being.Father.Forebear.Forefather.Giver.God.Goddess.Guardian.Guide.Hierarch.Lady.Lord.Maker.Master.Mother.Numen.Oracle.Overlord.Protector.Reaper.Ruler.Sage.Seer.Sister.Spirit.Supreme Being.Transcendent.Virgin`.split(`.`),animal:`Antelope.Ape.Badger.Basilisk.Bear.Beaver.Bison.Boar.Buffalo.Camel.Cat.Centaur.Cerberus.Chimera.Cobra.Cockatrice.Crane.Crocodile.Crow.Cyclope.Deer.Dog.Direwolf.Drake.Dragon.Eagle.Elephant.Elk.Falcon.Fox.Goat.Goose.Gorgon.Gryphon.Hare.Hawk.Heron.Hippogriff.Horse.Hound.Hyena.Ibis.Jackal.Jaguar.Kitsune.Kraken.Lark.Leopard.Lion.Manticore.Mantis.Marten.Minotaur.Moose.Mule.Narwhal.Owl.Ox.Panther.Pegasus.Phoenix.Python.Rat.Raven.Roc.Rook.Scorpion.Serpent.Shark.Sheep.Snake.Sphinx.Spider.Swan.Tiger.Turtle.Unicorn.Viper.Vulture.Walrus.Wolf.Wolverine.Worm.Wyvern.Yeti`.split(`.`),adjective:`Aggressive.Almighty.Ancient.Beautiful.Benevolent.Big.Blind.Blond.Bloody.Brave.Broken.Brutal.Burning.Calm.Celestial.Cheerful.Crazy.Cruel.Dead.Deadly.Devastating.Distant.Disturbing.Divine.Dying.Eternal.Ethernal.Empyreal.Enigmatic.Enlightened.Evil.Explicit.Fair.Far.Fat.Fatal.Favorable.Flying.Friendly.Frozen.Giant.Good.Grateful.Great.Happy.High.Holy.Honest.Huge.Hungry.Illustrious.Immutable.Ineffable.Infallible.Inherent.Last.Latter.Lost.Loud.Lucky.Mad.Magical.Main.Major.Marine.Mythical.Mystical.Naval.New.Noble.Old.Otherworldly.Patient.Peaceful.Pregnant.Prime.Proud.Pure.Radiant.Resplendent.Sacred.Sacrosanct.Sad.Scary.Secret.Selected.Serene.Severe.Silent.Sleeping.Slumbering.Sovereign.Strong.Sunny.Superior.Supernatural.Sustainable.Transcendent.Transcendental.Troubled.Unearthly.Unfathomable.Unhappy.Unknown.Unseen.Waking.Wild.Wise.Worried.Young`.split(`.`),genitive:`Cold.Day.Death.Doom.Fate.Fire.Fog.Frost.Gates.Heaven.Home.Ice.Justice.Life.Light.Lightning.Love.Nature.Night.Pain.Snow.Springs.Summer.Thunder.Time.Victory.War.Winter`.split(`.`),theGenitive:[`Abyss`,`Blood`,`Dawn`,`Earth`,`East`,`Eclipse`,`Fall`,`Harvest`,`Moon`,`North`,`Peak`,`Rainbow`,`Sea`,`Sky`,`South`,`Stars`,`Storm`,`Sun`,`Tree`,`Underworld`,`West`,`Wild`,`Word`,`World`],color:`Amber.Black.Blue.Bright.Bronze.Brown.Coral.Crimson.Dark.Emerald.Golden.Green.Grey.Indigo.Lavender.Light.Magenta.Maroon.Orange.Pink.Plum.Purple.Red.Ruby.Sapphire.Teal.Turquoise.White.Yellow`.split(`.`)},ti={Folk:{Shamanism:4,Animism:4,Polytheism:4,"Ancestor Worship":2,"Nature Worship":1,Totemism:1},Organized:{Polytheism:7,Monotheism:7,Dualism:3,Syncretism:2,Pantheism:2,"Non-theism":2,Philosophical:1,Ethical:1,Deism:1,Henotheism:1},Cult:{Cult:5,"Dark Cult":5,Sect:1},Heresy:{Heresy:1}},ni={Shamanism:{"Culture + type":1},Animism:{"Culture + type":1},Polytheism:{"Random + type":4,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},"Ancestor Worship":{"Culture + type":1},"Nature Worship":{"Culture + type":1},Totemism:{"Culture + type":1},Monotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":6,"Faith of + Supreme":6,"Place + ism":1,"Culture + ism":1,"Place + ian + type":4,"Culture + type":3},Dualism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":3},Syncretism:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},Pantheism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},"Non-theism":{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Philosophical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Ethical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Deism:{"Random + type":2,"Random + ism":1,"Supreme + ism":3,"Faith of + Supreme":3,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4},Henotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":2,"Faith of + Supreme":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},Cult:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},"Dark Cult":{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":3},Sect:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},Heresy:{"Burg + ian + type":3,"Random + ism":3,"Random + ian + type":2,"Type + of the + meaning":1}},ri={Shamanism:{Beliefs:3,Shamanism:1,Druidism:1,Spirits:1},Animism:{Spirits:3,Beliefs:1},Polytheism:{Pantheon:3,Deities:2,Gods:1},"Ancestor Worship":{Beliefs:1,Forefathers:2,Ancestors:2},"Nature Worship":{Beliefs:3,Druids:1,Spirits:1},Totemism:{Beliefs:2,Totems:2,Idols:1},Monotheism:{Religion:2,Church:3,Faith:1,Creed:1,Commandments:1},Dualism:{Religion:3,Faith:1},Syncretism:{Faith:2,Religion:2,Beliefs:1},Pantheism:{Religion:1,Faith:1},"Non-theism":{Beliefs:3,Spirits:1},Philosophical:{Philosophy:3,Doctrine:2,School:1,Way:1},Ethical:{Ethics:2,Doctrine:2,Path:2,Way:2,Precepts:1},Deism:{Faith:2,Religion:1,Church:1,Creed:1},Henotheism:{Faith:2,Religion:1,Gods:1,Pantheon:1},Cult:{Cult:4,Sect:2,Arcanum:1,Order:1,Worship:1,Mysticism:1},"Dark Cult":{Cult:2,Blasphemy:1,Circle:1,Coven:1,Idols:1,Occultism:1},Sect:{Sect:4,Society:1,Brotherhood:1,Circle:1,Way:1},Heresy:{Heresy:3,Sect:2,Apostates:1,Brotherhood:1,Circle:1,Dissent:1,Dissenters:1,Iconoclasm:1,Schism:1,Society:1}},ii={Folk:()=>0,Organized:()=>pe(5,3,0,10,1),Cult:()=>pe(.5,.5,0,5,1),Heresy:()=>pe(1,.5,0,5,1)};function ai(e){let t=pack.cultures[e]?.ancestry?.trim();return t?new Set(pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===t).map(e=>e.i)):new Set([e])}var oi=new class{regenerate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)??[];this.generate(),x.remapEntityMultipliers(`religion`,new Map([[0,0],...e.map(e=>[e.i,e.i])]))}generate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)||[],t=this.generateFolkReligions(),n=this.generateOrganizedReligions(options.generation.religions.limit,e),r=this.specifyReligions([...t,...n]),i=this.combineReligions(r,e),a=this.expandReligions(i),o=this.defineOrigins(a,i),s=this.generateHeresies(o,a),c=[...o,...s];for(let e of c)e&&(e.tags=e.tags??[]);this.expandHeresies(c,a,s),pack.religions=c,pack.cells.religion=a,this.checkCenters()}generateFolkReligions(){let e=pack.cultures.filter(e=>e.i&&!e.removed),t=[],n=new Map;for(let r of e){let e=r.ancestry?.trim();if(e){let t=n.get(e);t?t.push(r):n.set(e,[r])}else t.push({type:`Folk`,form:C(ti.Folk),culture:r.i,center:r.center})}for(let e of n.values()){let n=e[0];t.push({type:`Folk`,form:C(ti.Folk),culture:n.i,center:n.center})}return t}generateOrganizedReligions(e,t){let n=pack.cells,r=e-t.filter(({type:e})=>e===`Organized`||e===`Cult`).length;if(r<1)return[];let i=u(),a=l(),o=Math.floor(D(1,4)/10*a.length),s=a.length-o,c=e=>e<s?`Organized`:`Cult`;return a.map((e,t)=>{let r=c(t);return{type:r,form:C(ti[r]),culture:n.culture[e],center:e}});function l(){let a=[],o=Mt();for(let{center:e}of t)o.add(n.p[e]);let s=(options.map.graph.width+options.map.graph.height)/2/e;for(let e of i){let[t,i]=n.p[e];if(o.find(t,i,s)===void 0&&(a.push(e),o.add([t,i]),a.length===r))return a}return W.warn(`Placed only ${a.length} of ${r} religions`),a}function u(){let e=pack.burgs.filter(e=>e.i&&!e.removed);return e.length>=r?e.sort((e,t)=>t.population-e.population).map(e=>e.cell):n.i.filter(e=>n.s[e]>2).sort((e,t)=>n.s[t]-n.s[e])}}specifyReligions(e){let{cells:t,cultures:n}=pack;return e.map(({type:e,form:i,culture:a,center:o})=>{let s=this.getDeityName(a),c=i===`Non-theism`||i===`Animism`?null:s??null,l=t.state[o],[u,d]=this.generateReligionName(e,i,s,o);d===`state`&&!l&&(d=`global`);let f=ii[e](),p=r(n[a],e);return{name:u,type:e,form:i,culture:a,center:o,deity:c,expansion:d,expansionism:f,color:p}});function r(e,t){return e.i?t===`Folk`?e.color:t===`Heresy`?In(e.color,.35,.2):t===`Cult`?In(e.color,.5,0):In(e.color,.25,.4):An()}}combineReligions(e,t){let n=[{name:`No religion`,i:0}],{lockedReligionQueue:r,reservedOriginIds:i,highestReservedIndex:a,codes:o,numberLockedFolk:s}=l(),c=Math.max(a+1,e.length+t.length+i.size+1-s);for(let a=1,s=0;a<c;a=n.length)if(a===r[0]?.i){let e=r.shift();n.push(e)}else if(i.has(a))n.push({i:a,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});else if(s<e.length){let r=e[s];if(s++,r.type===`Folk`&&t.some(({type:e,culture:t})=>{if(e!==`Folk`)return!1;if(t===r.culture)return!0;let n=pack.cultures[r.culture]?.ancestry?.trim(),i=pack.cultures[t]?.ancestry?.trim();return!!(n&&i&&n===i)}))continue;let i=u(r),c=De(i,o);o.push(c),n.push({...r,i:a,name:i,code:c})}else n.push({i:a,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});return n;function l(){let e=t.map(e=>({...e})).sort((e,t)=>e.i-t.i),n=new Set(t.map(e=>e.i)),r=new Set(t.flatMap(e=>e.origins??[]).filter(e=>e>0&&!n.has(e)));return{lockedReligionQueue:e,reservedOriginIds:r,highestReservedIndex:Math.max(...n,...r,0),codes:t.length>0?t.map(e=>e.code):[],numberLockedFolk:t.filter(({type:e})=>e===`Folk`).length}}function u({name:n,type:r,culture:i}){if(r!==`Folk`)return n;let a=ai(i);return(e.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`)||t.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`))&&n.slice(0,3)!==`Old`?`Old ${n}`:n}}defineOrigins(e,t){let n={Organized:{clusterSize:100,maxReligions:2},Cult:{clusterSize:50,maxReligions:3}},r=[...t];for(let i of t){let{i:t,type:a,culture:o,expansion:s,center:c}=i;if(t===0){r[t]={...i,origins:null};continue}if(i.lock||a===`Heresy`)continue;if(a===`Folk`){r[t]={...i,origins:[0]};continue}let l=r.find(({culture:e,type:t})=>t===`Folk`&&e===o);if(l&&o&&s===`culture`&&le(2)(c)){r[t]={...i,origins:[l.i]};continue}let{clusterSize:u,maxReligions:d}=n[a],f=l?.i||0,p=this.getReligionsInRadius(pack.cells.c,c,e,t,u,d,f,r);r[t]={...i,origins:p}}return r}generateHeresies(e,t){let n=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed&&(e.expansionism??0)>=3);if(!n.length)return[];let r=new Set(n.map(e=>e.i)),i=new Map;for(let e of pack.cells.i){let n=t[e];if(!r.has(n)||!pack.cells.c[e].some(e=>t[e]!==n))continue;let a=i.get(n)??[];a.push(e),i.set(n,a)}let a=new Set(e.filter(e=>!e.removed).map(e=>e.center)),o=e.map(e=>e.code),s=[];for(let t of n){let n=(i.get(t.i)??[]).filter(e=>!a.has(e)),r=pe(0,1,0,3);for(let i=0;i<r&&n.length;i++){let r=D(0,n.length-1),i=n.splice(r,1)[0],c=this.createHeresy(t,i,e.length+s.length,o);a.add(i),o.push(c.code),s.push(c)}}return s}createHeresy(e,t,n,r){let[i,a]=this.generateReligionName(`Heresy`,`Heresy`,e.deity??``,t);return{i:n,name:i,color:In(e.color,.4,.2),culture:pack.cells.culture[t],type:`Heresy`,form:e.form,deity:e.deity,expansion:a,expansionism:ii.Heresy(),center:t,cells:0,area:0,rural:0,urban:0,origins:[e.i],code:De(i,r),tags:[]}}getReligionsInRadius(e,t,n,r,i,a,o,s){let c=new Set,l=[t],u={};for(let t=0;l.length&&t<i;t++){let t=l.shift();u[t]=!0;for(let i of e[t]){if(u[i])continue;u[i]=!0;let e=n[i];if(e&&e<r&&!this.wouldCreateOriginCycle(r,e,s)&&c.add(e),c.size>=a)return[...c];l.push(i)}}return c.size?[...c]:this.wouldCreateOriginCycle(r,o,s)?[0]:[o]}wouldCreateOriginCycle(e,t,n){let r=[t],i=new Set;for(;r.length;){let t=r.shift();if(t===e)return!0;t&&!i.has(t)&&(i.add(t),r.push(...(n[t]?.origins??[]).filter(e=>e!==null)))}return!1}expandReligions(e){let{cells:t}=pack,n=this.spreadFolkReligions(e),r=new Be,i=[],a=t.i.length/20*options.generation.cultures.growthRate;e.filter(e=>e.i&&!e.lock&&e.type!==`Folk`&&e.type!==`Heresy`&&!e.removed).forEach(e=>{n[e.center]=e.i,r.push({e:e.center,p:0,r:e.i,s:t.state[e.center]},0),i[e.center]=1});let o=new Map(e.map(e=>[e.i,e]));for(;r.length;){let{e,p:s,r:c,s:l}=r.pop(),{culture:u,expansion:d,expansionism:f}=o.get(c);t.c[e].forEach(p=>{if(d===`culture`&&u!==t.culture[p]||d===`state`&&l!==t.state[p]||o.get(n[p])?.lock)return;let m=u===t.culture[p]?0:10,h=l===t.state[p]?0:10,g=this.getPassageCost(e,p),_=m+h+g,v=s+10+_/f;v>a||(!i[p]||v<i[p])&&(t.culture[p]&&(n[p]=c),i[p]=v,r.push({e:p,p:v,r:c,s:l},v))})}return n}expandHeresies(e,t,n){if(!n.length)return;let{cells:r}=pack,i=new Be,a=[],o=r.i.length/20*options.generation.cultures.growthRate,s=new Map(e.map(e=>[e.i,e]));for(let e of n){let n=e.origins?.[0];n&&s.get(n)?.type===`Organized`&&(s.get(t[e.center])?.lock||(t[e.center]=e.i,i.push({e:e.center,p:0,r:e.i,b:n},0),a[e.center]=1))}for(;i.length;){let{e,p:n,r:c,b:l}=i.pop(),u=s.get(c);for(let d of r.c[e]){if(s.get(t[d])?.lock)continue;let f=t[d]===l?0:2e3,p=this.getPassageCost(e,d),m=n+10+(f+p)/Math.max(u.expansionism,.1);m>o||(!a[d]||m<a[d])&&(r.culture[d]&&(t[d]=c),a[d]=m,i.push({e:d,p:m,r:c,b:l},m))}}}normalizeHeresiesForExpansion(e,t){let n=new Map(e.map(e=>[e.i,e])),r=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed);return e.filter(e=>e.type===`Heresy`&&!e.lock&&!e.removed).flatMap(i=>{let a=n.get(t[i.center]),o=[...(i.origins??[]).map(e=>n.get(e)),a,...r],s=new Set,c=o.find(t=>!t||s.has(t.i)?!1:(s.add(t.i),t.type===`Organized`&&!t.lock&&!t.removed&&!this.wouldCreateOriginCycle(i.i,t.i,e)));if(!c){i.removed=!0,i.origins=[0],i.cells=0,i.area=0,i.rural=0,i.urban=0;for(let t of e){if(t.lock||!t.origins?.includes(i.i))continue;let e=t.origins.filter(e=>e!==i.i);t.origins=e.length?e:[0]}return[]}return i.origins=[c.i],i.form=c.form,i.deity=c.deity,[i]})}getPassageCost(e,t){let n=S.getRoute(e,t);if(Pt(e,pack))return n?50:500;let r=pack.biomes[pack.cells.biome[t]].cost;return n?n.group===`roads`?1:r/3:r}spreadFolkReligions(e){let t=pack.cells,n=t.religion&&!0,r=new Uint16Array(t.i.length),i=e.filter(e=>e.type===`Folk`&&!e.removed),a=new Map;for(let e of i)a.set(e.culture,e.i);for(let e of i){let t=pack.cultures[e.culture]?.ancestry?.trim();if(t)for(let n of pack.cultures)n.i&&!n.removed&&n.ancestry?.trim()===t&&(a.has(n.i)||a.set(n.i,e.i))}for(let i of t.i){let o=n&&t.religion[i]||0;if(o&&e[o]?.lock&&!e[o]?.removed){r[i]=o;continue}let s=t.culture[i];r[i]=a.get(s)||0}return r}checkCenters(){let e=pack.cells;pack.religions.forEach(t=>{if(!t.i||e.religion[t.center]===t.i)return;let n=e.i.find(n=>e.religion[n]===t.i),r=pack.cultures[t.culture]?.center;n?t.center=n:t.type===`Folk`&&r&&(t.center=r)})}recalculate(){let e=this.expandReligions(pack.religions),t=this.normalizeHeresiesForExpansion(pack.religions,e);this.expandHeresies(pack.religions,e,t),pack.cells.religion=e,this.checkCenters()}rename(e,t){let n=pack.religions[e];if(!n||n.removed)throw Error(`Religion ${e} does not exist`);n.name=d(t),n.code=De(n.name,pack.religions.flatMap(e=>e!==n&&e.code?[e.code]:[]))}recolor(e,t){this.living(e).color=Mn(t)}setDeity(e,t){this.living(e).deity=String(t??``).trim()||null}setType(e,t){this.living(e).type=ue(t,Zr,`The type`)}setForm(e,t){this.living(e).form=d(t)}setExpansion(e,t){this.living(e).expansion=ue(t,Qr,`The expansion`)}setExpansionism(e,t){if(typeof t!=`number`||!(t>=0&&t<=99))throw Error(`The expansionism must be a number from 0 to 99`);this.living(e).expansionism=t}remove(e){let t=this.living(e);if(!e)throw Error(`No religion cannot be removed`);pack.cells.religion.forEach((t,n)=>{t===e&&(pack.cells.religion[n]=0)}),t.removed=!0;for(let t of pack.religions)t.i&&!t.removed&&t.origins&&(t.origins=t.origins.filter(t=>t!==e),t.origins.length||(t.origins=[0]))}setPopulation(e,t,n){this.living(e);let{cells:r}=pack;b.setArea(b.landCells(t=>r.religion[t]===e),b.burgIds(t=>r.religion[t.cell]===e),t,n)}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setOrigins(e,t){this.living(e).origins=ce(pack.religions,e,t)}setCode(e,t){this.living(e).code=Fe(t)}moveCenter(e,t,n){let r=this.living(e);if(!e)throw Error(`Lands without religion have no center`);let i=B.requireCell(t,n);if(pack.cells.h[i]<20)throw Error(`A religion center cannot be placed in the water`);let a=pack.religions.find(e=>e.i&&!e.removed&&e!==r&&e.center===i);if(a)throw Error(`Cell ${i} is already the center of religion ${a.i}`);r.center=i}setCells(e,t){this.living(e);let{cells:n}=pack;if(!Array.isArray(t)||!t.length)throw Error(`Name at least one cell`);for(let e of t){if(!Number.isInteger(e)||e<0||e>=n.i.length)throw Error(`Cell ${e} does not exist`);if(n.h[e]<20)throw Error(`Cell ${e} is water; religions hold land only`)}for(let r of t)n.religion[r]=e}living(e){let t=pack.religions[e];if(!t||t.removed)throw Error(`Religion ${e} does not exist`);return t}add(e,t){let{cells:n,cultures:r,religions:i}=pack,a=B.requireCell(e,t);if(n.h[a]<20)throw Error(`A religion center cannot be placed in the water`);if(i.some(e=>e.i&&!e.removed&&e.center===a))throw Error(`Cell ${a} is already a religion center`);let o=n.religion[a],s=i.length,c=n.culture[a],l=ai(c),u=c!==0&&!i.some(({type:e,culture:t,removed:n})=>e===`Folk`&&l.has(t)&&!n),d=i[o],f=u?`Folk`:i[o].type===`Organized`?C({Organized:4,Cult:1,Heresy:2}):C({Organized:5,Cult:2}),p=i.map(e=>e.code);if(f===`Heresy`)return i.push(this.createHeresy(d,a,s,p)),n.religion[a]=s,s;let m=u?r[c].color:In(d.color,.3,0),h=C(ti[f]),g=h===`Non-theism`||h===`Animism`?null:this.getDeityName(c)??null,[_,v]=this.generateReligionName(f,h,g??``,a),y=De(_,p),ee=this.getReligionsInRadius(n.c,a,n.religion,s,25,3,0,i),te=f===`Folk`?[0]:ee;return i.push({i:s,name:_,color:m,culture:c,type:f,form:h,deity:g,expansion:v,expansionism:ii[f](),center:a,cells:0,area:0,rural:0,urban:0,origins:te,code:y,tags:[]}),n.religion[a]=s,s}getDeityName(e){if(e===void 0){W.error(`Please define a culture`);return}let n=this.generateMeaning();return`${t.getCultureDeity(e)}, The ${n}`}generateReligionName(e,r,i,a){let{cells:o,cultures:s,burgs:c,states:l}=pack,u=()=>t.getCulturePerson(o.culture[a]),d=C(ri[r]),f=i.split(/[ ,]+/)[0],p=s[o.culture[a]],m=p?.ancestry?.trim(),h=e===`Folk`&&m||p?.name,g=e=>{let t=o.burg[a],r=o.state[a],i=t?Ee.nameOf(c[t]):l[r].name,s=v(i.split(/[ ,]+/)[0]).replace(/-$/,``);return e?n(s):s},_=C(ni[r]||ni[e]);return e===`Folk`&&m?_===`Culture + ism`?[`${v(m)}ism`,`culture`]:[`${m} ${d}`,`culture`]:_===`Random + type`?[`${u()} ${d}`,`global`]:_===`Random + ism`?[`${v(u())}ism`,`global`]:_===`Supreme + ism`&&i?[`${v(f)}ism`,`global`]:_===`Faith of + Supreme`&&i?[`${T([`Faith`,`Way`,`Path`,`Word`,`Witnesses`])} of ${f}`,`global`]:_===`Place + ism`?[`${g()}ism`,`state`]:_===`Culture + ism`?[`${v(h)}ism`,`culture`]:_===`Place + ian + type`?[`${g(!0)} ${d}`,`state`]:_===`Culture + type`?[`${h} ${d}`,`culture`]:_===`Burg + ian + type`?[`${g(!0)} ${d}`,`global`]:_===`Random + ian + type`?[`${n(u())} ${d}`,`global`]:_===`Type + of the + meaning`?[`${d} of the ${this.generateMeaning()}`,`global`]:[`${v(u())}ism`,`global`]}generateMeaning(){let e=T(ei);return e===`Number`?T(K.number):e===`Being`?T(K.being):e===`Adjective`?T(K.adjective):e===`Color + Animal`?`${T(K.color)} ${T(K.animal)}`:e===`Adjective + Animal`?`${T(K.adjective)} ${T(K.animal)}`:e===`Adjective + Being`?`${T(K.adjective)} ${T(K.being)}`:e===`Adjective + Genitive`?`${T(K.adjective)} ${T(K.genitive)}`:e===`Color + Being`?`${T(K.color)} ${T(K.being)}`:e===`Color + Genitive`?`${T(K.color)} ${T(K.genitive)}`:e===`Being + of + Genitive`?`${T(K.being)} of ${T(K.genitive)}`:e===`Being + of the + Genitive`?`${T(K.being)} of the ${T(K.theGenitive)}`:e===`Animal + of + Genitive`?`${T(K.animal)} of ${T(K.genitive)}`:e===`Adjective + Being + of + Genitive`?`${T(K.adjective)} ${T(K.being)} of ${T(K.genitive)}`:e===`Adjective + Animal + of + Genitive`?`${T(K.adjective)} ${T(K.animal)} of ${T(K.genitive)}`:(W.error(`Unknown generation approach`),T(K.being))}},si=new class{generate(){_e(`${options.map.seed}|lore`,()=>{let[e,n]=[t.getEra(),Ee.mapName()];O.rolls(`era`)&&this.setEra(e),O.rolls(`mapName`)&&this.rename(n)})}rename(e){options.map.lore.name=d(e)}setYear(e){if(typeof e!=`number`||!Number.isFinite(e))throw Error(`The year must be a number`);let{calendar:t}=options.map.lore,n=Math.round(e)-t.year;t.year+=n,a.shiftYears(n)}setEra(e,n){let{calendar:r}=options.map.lore;r.era=d(e),r.eraShort=n===void 0?t.getEraShort(r.era):d(n)}setDescription(e){if(typeof e!=`string`)throw Error(`The description must be text`);options.map.lore.description=e}},ci=[`bubble`,`pin`,`square`,`squarish`,`diamond`,`hex`,`hexy`,`shieldy`,`shield`,`pentagon`,`heptagon`,`circle`,`no`],li={1:[`Camels`,`Antelopes`,`Jackals`,`Hyenas`,`Scorpions`,`Locusts`],2:[`Camels`,`Goats`,`Wolves`,`Foxes`,`Eagles`,`Falcons`],3:[`Antelopes`,`Buffalo`,`Elephants`,`Lions`,`Hyenas`,`Cranes`,`Zebras`],4:[`Bisons`,`Horses`,`Deer`,`Hares`,`Geese`,`Larks`,`Wolves`],5:[`Apes`,`Elephants`,`Leopards`,`Tigers`,`Parrots`,`Mantises`],6:[`Deer`,`Boars`,`Badgers`,`Foxes`,`Crows`,`Rooks`,`Bears`,`Wolves`],7:[`Apes`,`Jaguars`,`Panthers`,`Snakes`,`Spiders`,`Parrots`],8:[`Elk`,`Deer`,`Bears`,`Beavers`,`Owls`,`Ravens`],9:[`Elk`,`Moose`,`Wolves`,`Wolverines`,`Martens`,`Bears`,`Ravens`],10:[`Reindeer`,`Musk oxen`,`Wolves`,`Foxes`,`Geese`,`Hares`,`Owls`],12:[`Herons`,`Cranes`,`Ibises`,`Geese`,`Crocodiles`,`Frogs`]},ui={"Healing Spring":5,"Purifying Well":2,"Enchanted Reservoir":1,"Creek of Luck":1,"Fountain of Youth":1,"Wisdom Spring":1,"Spring of Life":1,"Spring of Youth":1,"Healing Stream":1},di={stone:10,wooden:1,lengthy:2,formidable:2,rickety:1,beaten:1,weathered:1},fi=[`Dark`,`Light`,`Bright`,`Golden`,`White`,`Black`,`Red`,`Pink`,`Purple`,`Blue`,`Green`,`Yellow`,`Amber`,`Orange`,`Brown`,`Grey`],pi=`Antelope.Ape.Badger.Bear.Beaver.Bison.Boar.Buffalo.Cat.Crane.Crocodile.Crow.Deer.Dog.Eagle.Elk.Fox.Goat.Goose.Hare.Hawk.Heron.Horse.Hyena.Ibis.Jackal.Jaguar.Lark.Leopard.Lion.Mantis.Marten.Moose.Mule.Narwhal.Owl.Panther.Rat.Raven.Rook.Scorpion.Shark.Sheep.Snake.Spider.Swan.Tiger.Turtle.Wolf.Wolverine.Camel.Falcon.Hound.Ox`.split(`.`),mi=`New.Good.High.Old.Great.Big.Major.Happy.Main.Huge.Far.Beautiful.Fair.Prime.Ancient.Golden.Proud.Lucky.Fat.Honest.Giant.Distant.Friendly.Loud.Hungry.Magical.Superior.Peaceful.Frozen.Divine.Favorable.Brave.Sunny.Flying`.split(`.`),hi=[`Boiled`,`Grilled`,`Roasted`,`Spit-roasted`,`Stewed`,`Stuffed`,`Jugged`,`Mashed`,`Baked`,`Braised`,`Poached`,`Marinated`,`Pickled`,`Smoked`,`Dried`,`Dry-aged`,`Corned`,`Fried`,`Pan-fried`,`Deep-fried`,`Dressed`,`Steamed`,`Cured`,`Syrupped`,`Flame-Broiled`],gi={Cattle:[`beef`,`veal`],Sheep:[`lamb`,`mutton`],Game:[`hare`,`rabbit`,`hart`,`deer`,`antlers`,`bear`,`buffalo`,`badger`,`beaver`,`boar`,`pheasant`],Fish:[`carp`,`bass`,`pike`,`catfish`,`sturgeon`,`escallop`,`eel`],Whales:[`whale`,`seal`],Camels:[`camel`],Grain:[`bread`,`pie`,`cake`,`pottage`,`pudding`,`pasta`],Olives:[`olives`],Dates:[`dates`],Cheese:[`cheese`]},_i=[`pork`,`bacon`,`chicken`,`goose`,`duck`,`pigeon`,`chevon`,`eggs`,`onions`,`carrot`,`potato`,`beet`,`garlic`,`cabbage`,`spinach`,`peas`,`beans`,`pumpkin`,`apples`,`pears`,`rat tails`,`pig ears`],vi=[`rice`,`chickpea`,`eggplant`,`zucchini`,`pepper`,`tomatoes`,`melon`,`oranges`,`mango`],yi=[`hot`,`cold`,`fire`,`ice`,`smoky`,`misty`,`shiny`,`sweet`,`bitter`,`salty`,`sour`,`sparkling`,`smelly`],bi={Wine:[`wine`,`brandy`],Beer:[`beer`,`ale`],Liquor:[`gin`,`whisky`,`rum`,`vodka`,`tequila`,`absinthe`,`liquor`,`spirits`],Grain:[`kvass`],Honey:[`mead`,`nectar`],Sugarcane:[`rum`],Tea:[`tea`],Cattle:[`milk`],Horses:[`kumis`]},xi=[`water`,`cider`,`juice`,`sap`],Si=[`A gorgeous waterfall flows here.`,`The rapids of an exceptionally beautiful waterfall.`,`An impressive waterfall has cut through the land.`,`The cascades of a stunning waterfall.`,`A river drops down from a great height forming a wondrous waterfall.`,`A breathtaking waterfall cuts through the landscape.`],Ci=[`Locals`,`Elders`,`Inscriptions`,`Tipplers`,`Legends`,`Whispers`,`Rumors`,`Journeying folk`,`Tales`],wi=[`great`,`big`,`huge`,`prime`,`golden`,`proud`,`lucky`,`fat`,`giant`,`hungry`,`magical`,`superior`,`terrifying`,`horrifying`,`feared`],Ti=[`Ogre`,`Troll`,`Cyclops`,`Giant`,`Monster`,`Beast`,`Dragon`,`Undead`,`Ghoul`,`Vampire`,`Hag`,`Banshee`,`Bearded Devil`,`Roc`,`Hydra`,`Warg`],Ei=[`steals cattle at night`,`prefers eating children`,`doesn't mind human flesh`,`keeps the region at bay`,`eats kids whole`,`abducts young women`,`terrorizes the region`,`harasses travelers in the area`,`snatches people from homes`,`attacks anyone who dares to approach its lair`,`attacks unsuspecting victims`],Di=`Apes.Badgers.Bears.Beavers.Bisons.Boars.Cats.Crows.Dogs.Foxes.Hares.Hawks.Hyenas.Jackals.Jaguars.Leopards.Lions.Owls.Panthers.Rats.Ravens.Rooks.Scorpions.Sharks.Snakes.Spiders.Tigers.Wolfs.Wolverines.Falcons`.split(`.`),Oi={brigands:4,bandits:3,robbers:1,highwaymen:1},ki=[`Statue`,`Obelisk`,`Monument`,`Column`,`Monolith`,`Pillar`,`Megalith`,`Stele`,`Runestone`,`Sculpture`,`Effigy`,`Idol`],Ai={cypriot:`𐠁𐠂𐠃𐠄𐠅𐠈𐠊𐠋𐠌𐠍𐠎𐠏𐠐𐠑𐠒𐠓𐠔𐠕𐠖𐠗𐠘𐠙𐠚𐠛𐠜𐠝𐠞𐠟𐠠𐠡𐠢𐠣𐠤𐠥𐠦𐠧𐠨𐠩𐠪𐠫𐠬𐠭𐠮𐠯𐠰𐠱𐠲𐠳𐠴𐠵𐠷𐠸𐠼𐠿      `,geez:`ሀለሐመሠረሰቀበተኀነአከወዐዘየደገጠጰጸፀፈፐ   `,coptic:`ⲲⲴⲶⲸⲺⲼⲾⳀⳁⳂⳃⳄⳆⳈⳊⳌⳎⳐⳒⳔⳖⳘⳚⳜⳞⳠⳢⳤ⳥⳧⳩⳪ⳫⳬⳭⳲ⳹⳾   `,tibetan:`ༀ༁༂༃༄༅༆༇༈༉༊་༌༐༑༒༓༔༕༖༗༘༙༚༛༜༠༡༢༣༤༥༦༧༨༩༪༫༬༭༮༯༰༱༲༳༴༵༶༷༸༹༺༻༼༽༾༿`,mongolian:`᠀᠐᠑᠒ᠠᠡᠦᠧᠨᠩᠪᠭᠮᠯᠰᠱᠲᠳᠵᠻᠼᠽᠾᠿᡀᡁᡆᡍᡎᡏᡐᡑᡒᡓᡔᡕᡖᡗᡙᡜᡝᡞᡟᡠᡡᡭᡮᡯᡰᡱᡲᡳᡴᢀᢁᢂᢋᢏᢐᢑᢒᢓᢛᢜᢞᢟᢠᢡᢢᢤᢥᢦ`},ji=[`City`,`Town`,`Settlement`,`Pyramid`,`Fort`,`Stronghold`,`Temple`,`Sacred site`,`Mausoleum`,`Outpost`,`Fortification`,`Fortress`,`Castle`],Mi={Library:3,Archive:1,Collection:1},Ni=[`Fantastical`,`Wondrous`,`Incomprehensible`,`Magical`,`Extraordinary`,`Unmissable`,`World-famous`,`Breathtaking`],Pi=[`Joust`,`Competition`,`Melee`,`Tournament`,`Contest`],Fi=[`cunning`,`might`,`speed`,`the greats`,`acumen`,`brutality`],Ii=[`gala`,`dance`,`performance`,`ball`,`soiree`,`jamboree`,`exhibition`,`carnival`,`festival`,`jubilee`,`celebration`,`gathering`,`fete`],Li=[`great and the good`,`nobility`,`local elders`,`foreign dignitaries`,`spiritual leaders`,`suspected revolutionaries`],Ri=[`Entrancing`,`Diaphanous`,`Illusory`,`Distant`,`Peculiar`],zi={Cave:10,Cavern:8,Chasm:6,Ravine:6,Fracture:5,Grotto:4,Pit:4,Sinkhole:2,Hole:2},Bi={"a good spot to hid treasure":5,"the home of strange monsters":5,"totally empty":4,"endlessly deep and unexplored":4,"completely flooded":2,"slowly filling with lava":1},Vi=[`Demonic`,`Interdimensional`,`Abyssal`,`Cosmic`,`Cataclysmic`,`Subterranean`,`Ancient`],Hi=[`all known nearby beings to flee in terror`,`cracks in reality itself to form`,`swarms of foes to spill forth`,`nearby plants to wither and decay`,`an emmissary to step through with an all-powerful relic`],Ui={Necropolis:5,Crypt:2,Tomb:2,Graveyard:1,Cemetery:2,Mausoleum:1,Sepulchre:1},Wi=[`A foreboding necropolis shrouded in perpetual darkness, where eerie whispers echo through the winding corridors and spectral guardians stand watch over the tombs of long-forgotten souls.`,`A towering necropolis adorned with macabre sculptures and guarded by formidable undead sentinels. Its ancient halls house the remains of fallen heroes, entombed alongside their cherished relics.`,`This ethereal necropolis seems suspended between the realms of the living and the dead. Wisps of mist dance around the tombstones, while haunting melodies linger in the air, commemorating the departed.`,`Rising from the desolate landscape, this sinister necropolis is a testament to necromantic power. Its skeletal spires cast ominous shadows, concealing forbidden knowledge and arcane secrets.`,`An eerie necropolis where nature intertwines with death. Overgrown tombstones are entwined by thorny vines, and mournful spirits wander among the fading petals of once-vibrant flowers.`,`A labyrinthine necropolis where each step echoes with haunting murmurs. The walls are adorned with ancient runes, and restless spirits guide or hinder those who dare to delve into its depths.`,`This cursed necropolis is veiled in perpetual twilight, perpetuating a sense of impending doom. Dark enchantments shroud the tombs, and the moans of anguished souls resound through its crumbling halls.`,`A sprawling necropolis built within a labyrinthine network of catacombs. Its halls are lined with countless alcoves, each housing the remains of the departed, while the distant sound of rattling bones fills the air.`,`A desolate necropolis where an eerie stillness reigns. Time seems frozen amidst the decaying mausoleums, and the silence is broken only by the whispers of the wind and the rustle of tattered banners.`,`A foreboding necropolis perched atop a jagged cliff, overlooking a desolate wasteland. Its towering walls harbor restless spirits, and the imposing gates bear the marks of countless battles and ancient curses.`],Gi=[{subject:`Bandits`,verb:`have set an ambush`},{subject:`Wild beasts`,verb:`have been sighted`},{subject:`A lone traveler`,verb:`was seen wandering`},{subject:`Cultists`,verb:`gather in secret`},{subject:`A pilgrim`,verb:`walks the road`},{subject:`Refugees`,verb:`have made camp`},{subject:`Smugglers`,verb:`move under cover of night`},{subject:`A hermit`,verb:`dwells alone`},{subject:`Mercenaries`,verb:`ride through`},{subject:`Poachers`,verb:`have been active`}];function Ki(e){return e?nt(e.replaceAll(`-`,` `)):`Marker`}var qi=(e,t)=>n=>{if(typeof n!=`number`||!(n>=e&&n<=t))throw Error(`Expected a number from ${e} to ${t}`);return n},Ji={size:qi(1,500),px:qi(1,50),dx:qi(0,100),dy:qi(0,100),pin:e=>ue(e,ci,`The pin`),fill:Mn,stroke:Mn,iconFill:Mn,iconStroke:Mn},Yi=new class{configuration;occupied=[];tradeIndex;tradeSource=null;get config(){return this.configuration??=this.getDefaultConfig(),this.configuration}set config(e){this.configuration=e}getConfig(){return this.config}setConfig(e){this.config=e}generate(){this.resetConfig(),pack.markers=[],this.generateTypes()}regenerate(){pack.markers=pack.markers.filter(({lock:e,cell:t})=>e?(this.occupied[t]=!0,!0):!1),this.generateTypes()}add(e){let t=this.config.find(t=>t.type===e.type);if(t){let{icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u}=t;return e=this.addMarker({icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u},e),t.add(e,e.cell),e}let n=Et(pack.markers)?.i+1||0,r={...e,i:n,name:e.name||Ki(e.type),tags:e.tags??[]};return pack.markers.push(r),this.occupied[e.cell]=!0,r}rename(e,t){let n=pack.markers.find(t=>t.i===e);if(!n)throw Error(`Marker ${e} does not exist`);n.name=d(t)}setIcon(e,t){this.living(e).icon=xe.reference(t)}setType(e,t){this.living(e).type=d(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}move(e,t,n){let r=this.living(e),i=B.requireCell(t,n);Object.assign(r,{x:A(t,1),y:A(n,1),cell:i})}setPinned(e,t){let n=this.living(e);t?n.pinned=!0:delete n.pinned}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setAppearance(e,t){let n=this.living(e);if(typeof t!=`object`||!t)throw Error(`The appearance must be an object`);let r={};for(let[e,n]of Object.entries(t)){if(!(e in Ji))throw Error(`Unknown marker appearance ${e}; known: ${Object.keys(Ji).join(`, `)}`);r[e]=n===null?null:Ji[e](n)}for(let[e,t]of Object.entries(r))t===null?delete n[e]:Object.assign(n,{[e]:t})}living(e){let t=pack.markers.find(t=>t.i===e);if(!t)throw Error(`Marker ${e} does not exist`);return t}place(e,t,n,r={}){if(typeof r!=`object`||!r||Array.isArray(r))throw Error(`The marker details must be an object: { name, note, icon }`);let i=Object.keys(r).find(e=>![`name`,`note`,`icon`].includes(e));if(i)throw Error(`Unknown marker detail ${i}; known: name, note, icon`);let{name:a,note:o,icon:s}=r,c=B.requireCell(e,t),l={x:A(e,2),y:A(t,2),cell:c,type:d(n)},u=this.config.some(e=>e.type===l.type);if(!u&&!o)throw Error(`Marker type ${l.type} generates no legend; give the marker a note`);a!==void 0&&(l.name=d(a)),s===void 0?u||(l.icon=xe.glyph(`❓`)):l.icon=xe.reference(s);let f=this.add(l);return l.name&&(f.name=l.name),o&&Bn.write(`marker:${f.i}`,o),f.i}remove(e){this.living(e),pack.markers=pack.markers.filter(t=>t.i!==e)}listParty({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.burg[t])}addParty(e,t){pack.markers.some(t=>t.type===`party`&&t.i!==e.i&&t.note)||(e.name=`The Party`,e.note=`Current location of the adventuring party.`)}getDefaultConfig(){let e=options.map.cultures.set.includes(`Fantasy`);return[{type:`volcanoes`,icon:`🌋`,dx:52,px:13,min:10,each:500,multiplier:1,list:this.listVolcanoes.bind(this),add:this.addVolcano.bind(this)},{type:`hot-springs`,icon:`♨️`,dy:52,min:30,each:1200,multiplier:1,list:this.listHotSprings.bind(this),add:this.addHotSpring.bind(this)},{type:`water-sources`,icon:`💧`,min:1,each:1e3,multiplier:1,list:this.listWaterSources.bind(this),add:this.addWaterSource.bind(this)},{type:`guild-halls`,icon:`🏛️`,min:1,each:1,multiplier:1,list:this.listGuildHalls.bind(this),add:this.addGuildHall.bind(this)},{type:`mines`,icon:`⛏️`,dx:48,px:13,min:1,each:6,multiplier:1,list:this.listMines.bind(this),weight:this.weighMines.bind(this),add:this.addMine.bind(this)},{type:`bridges`,icon:`🌉`,px:14,min:1,each:5,multiplier:1,list:this.listBridges.bind(this),weight:e=>Math.sqrt(this.trade.burgTrade[pack.cells.burg[e]]||0),add:this.addBridge.bind(this)},{type:`merchant-houses`,icon:`⚖️`,min:3,each:8,multiplier:1,list:this.listMerchantHouses.bind(this),weight:e=>Math.max(0,this.trade.margin[pack.cells.market?.[e]]||0),add:this.addMerchantHouse.bind(this)},{type:`inns`,icon:`🍻`,px:14,min:1,each:10,multiplier:1,list:this.listInns.bind(this),weight:this.weighInns.bind(this),add:this.addInn.bind(this)},{type:`lighthouses`,icon:`🚨`,px:14,min:1,each:2,multiplier:1,list:this.listLighthouses.bind(this),add:this.addLighthouse.bind(this)},{type:`waterfalls`,icon:`💦`,dy:54,px:16,min:1,each:5,multiplier:1,list:this.listWaterfalls.bind(this),add:this.addWaterfall.bind(this)},{type:`battlefields`,icon:`⚔️`,dy:52,min:50,each:700,multiplier:1,list:this.listBattlefields.bind(this),add:this.addBattlefield.bind(this)},{type:`dungeons`,icon:`🗝️`,dy:51,px:13,min:30,each:200,multiplier:1,list:this.listDungeons.bind(this),add:this.addDungeon.bind(this)},{type:`lake-monsters`,icon:`🐉`,dy:48,min:2,each:10,multiplier:1,list:this.listLakeMonsters.bind(this),add:this.addLakeMonster.bind(this)},{type:`sea-monsters`,icon:`🦑`,min:50,each:700,multiplier:1,list:this.listSeaMonsters.bind(this),add:this.addSeaMonster.bind(this)},{type:`hill-monsters`,icon:`👹`,dy:54,px:13,min:30,each:600,multiplier:1,list:this.listHillMonsters.bind(this),add:this.addHillMonster.bind(this)},{type:`sacred-mountains`,icon:`🗻`,dy:48,min:1,each:5,multiplier:1,list:this.listSacredMountains.bind(this),add:this.addSacredMountain.bind(this)},{type:`sacred-forests`,icon:`🌳`,min:30,each:1e3,multiplier:1,list:this.listSacredForests.bind(this),add:this.addSacredForest.bind(this)},{type:`sacred-pineries`,icon:`🌲`,px:13,min:30,each:800,multiplier:1,list:this.listSacredPineries.bind(this),add:this.addSacredPinery.bind(this)},{type:`sacred-palm-groves`,icon:`🌴`,px:13,min:1,each:100,multiplier:1,list:this.listSacredPalmGroves.bind(this),add:this.addSacredPalmGrove.bind(this)},{type:`brigands`,icon:`💰`,px:13,min:50,each:100,multiplier:1,list:this.listBrigands.bind(this),weight:this.weighBrigands.bind(this),add:this.addBrigands.bind(this)},{type:`pirates`,icon:`🏴‍☠️`,dx:51,min:40,each:400,multiplier:1,list:this.listPirates.bind(this),weight:this.weighPirates.bind(this),add:this.addPirates.bind(this)},{type:`statues`,icon:`🗿`,min:80,each:1200,multiplier:1,list:this.listStatues.bind(this),add:this.addStatue.bind(this)},{type:`ruins`,icon:`🏺`,min:80,each:1200,multiplier:1,list:this.listRuins.bind(this),add:this.addRuins.bind(this)},{type:`libraries`,icon:`📚`,min:10,each:1200,multiplier:1,list:this.listLibraries.bind(this),add:this.addLibrary.bind(this)},{type:`circuses`,icon:`🎪`,min:80,each:1e3,multiplier:1,list:this.listCircuses.bind(this),add:this.addCircus.bind(this)},{type:`jousts`,icon:`🤺`,dx:48,min:5,each:500,multiplier:1,list:this.listJousts.bind(this),add:this.addJoust.bind(this)},{type:`fairs`,icon:`🎠`,min:50,each:1e3,multiplier:1,list:this.listFairs.bind(this),weight:this.weighFairs.bind(this),add:this.addFair.bind(this)},{type:`customs-houses`,icon:`🛃`,min:1,each:3,multiplier:1,list:this.listCustomsHouses.bind(this),weight:this.weighCustomsHouses.bind(this),add:this.addCustomsHouse.bind(this)},{type:`canoes`,icon:`🛶`,min:500,each:2e3,multiplier:1,list:this.listCanoes.bind(this),add:this.addCanoe.bind(this)},{type:`migration`,icon:`🐗`,min:20,each:1e3,multiplier:1,list:this.listMigrations.bind(this),add:this.addMigration.bind(this)},{type:`dances`,icon:`💃🏽`,min:50,each:1e3,multiplier:1,list:this.listDances.bind(this),add:this.addDances.bind(this)},{type:`mirage`,icon:`꩜`,min:10,each:600,multiplier:1,list:this.listMirage.bind(this),add:this.addMirage.bind(this)},{type:`caves`,icon:`🦇`,min:60,each:1e3,multiplier:1,list:this.listCaves.bind(this),add:this.addCave.bind(this)},{type:`portals`,icon:`🌀`,px:14,min:16,each:8,multiplier:+e,list:this.listPortals.bind(this),add:this.addPortal.bind(this)},{type:`rifts`,icon:`🎆`,min:5,each:3e3,multiplier:+e,list:this.listRifts.bind(this),add:this.addRift.bind(this)},{type:`disturbed-burials`,icon:`💀`,min:20,each:3e3,multiplier:+e,list:this.listDisturbedBurial.bind(this),add:this.addDisturbedBurial.bind(this)},{type:`necropolises`,icon:`🪦`,min:20,each:1e3,multiplier:1,list:this.listNecropolis.bind(this),add:this.addNecropolis.bind(this)},{type:`encounters`,icon:`🧙`,min:10,each:600,multiplier:1,list:this.listEncounters.bind(this),add:this.addEncounter.bind(this)},{type:`party`,icon:`🚩`,size:46,pin:`pin`,fill:`#ffffff`,stroke:`#d4351c`,min:1,each:2**53-1,multiplier:1,list:this.listParty.bind(this),add:this.addParty.bind(this)}].map(e=>({...e,icon:xe.glyph(e.icon)}))}resetConfig(){this.config=this.getDefaultConfig()}generateTypes(){this.config.forEach(({type:e,icon:t,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c,min:l,each:u,multiplier:d,list:f,weight:p,add:m})=>{if(d===0)return;let h=Array.from(f(pack)),g=p&&h.map(p),_=this.getQuantity(h,l,u,d);for(;_&&h.length;){let[l]=g?this.extractWeighted(h,g):this.extractAnyElement(h),u=this.addMarker({icon:t,type:e,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c},{cell:l});u&&(m(u,l),_--)}}),this.occupied=[]}getQuantity(e,t,n,r){if(!e.length||e.length<t/r)return 0;let i=Math.ceil(e.length/n*r);return Math.min(e.length,i)}extractAnyElement(e){let t=Math.floor(Math.random()*e.length);return e.splice(t,1)}extractWeighted(e,t){let n=t.reduce((e,t)=>e+t,0),r=Math.random(),i=Math.floor(r*e.length);if(n){let e=r*n-t[0];for(i=0;e>=0&&i<t.length-1;)e-=t[++i]}return t.splice(i,1),e.splice(i,1)}get trade(){return this.tradeIndex&&this.tradeSource===pack.deals||(this.tradeIndex=this.indexTrade(),this.tradeSource=pack.deals),this.tradeIndex}indexTrade(){let{burgs:e,markets:t}=pack,n=[],r=[],i=[],a=[],o=new Map;for(let t of pack.deals??[]){let[s,c,l,u,d,f,,p]=t;if(u===Le.kept||(n[c]=(n[c]||0)+d*f,a[s]=(a[s]||0)+d*f,r[c]=(r[c]||0)+ve.getMargin(t),i[s]??=new Set,i[s].add(l),!p))continue;let m=this.getStatePair(e[s]?.state||0,Oe.getState(Oe.get(c)));o.set(m,(o.get(m)||0)+p)}for(let{i:e,rural:i}of t??[])i&&(n[e]=(n[e]||0)+i.earned+i.spent,r[e]=(r[e]||0)+(i.margin||0));return{volume:n,margin:r,goods:i.map(e=>e.size),burgTrade:a,tariffs:o,guilds:this.indexGuilds()}}indexGuilds(){let e=[],t=[],n=new Map,r=[],i=[];for(let a of pack.burgs)if(a.i&&!a.removed)for(let[o,s]of a.production??[]){let c=x.get(o);if(!c?.recipes?.length)continue;let l=(a.state||0)*65536+o;e[o]=(e[o]||0)+s,t[o]=(t[o]||0)+1,n.set(l,(n.get(l)||0)+s),r[a.i]=(r[a.i]||0)+s*c.value,i.push({burg:a,good:c,units:s,stateKey:l})}let a=new Map;for(let{burg:o,good:s,units:c,stateKey:l}of i){let i=c*s.value;if(i<15||i/r[o.i]<.25)continue;let u=c/e[s.i]*Math.sqrt(t[s.i]*(c/n.get(l)));u<.75||u<=(a.get(o.i)?.renown??0)||a.set(o.i,{good:s,renown:u})}return a}getStatePair(e,t){return e<t?e*65536+t:t*65536+e}getMarketTrade(e){return Math.sqrt(this.trade.volume[pack.cells.market?.[e]]||0)}addMarker(e,t){let{cell:n}=t;if(n===void 0)return;let r=Et(pack.markers)?.i+1||0,[i,a]=this.getMarkerCoordinates(n),o=t.type??e.type,s={...e,x:i,y:a,...t,cell:n,i:r,name:t.name||Ki(o),tags:t.tags??[]};return pack.markers.push(s),this.occupied[n]=!0,s}getMarkerCoordinates(e){let{cells:t,burgs:n}=pack,r=t.burg[e];if(r){let{x:e,y:t}=n[r];return[e,t]}return t.p[e]}listVolcanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70)}addVolcano(e,n){let{cells:r}=pack,i=t.getCulture(r.culture[n]),a=f(.3)?`Mount ${i}`:f(.7)?`${i} Volcano`:i,o=f(.6)?`Dormant`:f(.4)?`Active`:`Erupting`;e.name=a,e.note=`${o} volcano. Height: ${xn(r.p[n],pack,grid)}.`}listHotSprings({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>50&&e.culture[t])}addHotSpring(e,n){let{cells:r}=pack,i=t.getCulture(r.culture[n]),a=bn(pe(35,15,20,100)),o=f(.3)?`Hot Springs of ${i}`:f(.7)?`${i} Hot Springs`:i,s=`A geothermal springs with naturally heated water that provide relaxation and medicinal benefits. Average temperature is ${a}.`;e.name=o,e.note=s}listWaterSources({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>30&&e.r[t])}addWaterSource(e,n){let{cells:r}=pack,i=C(ui);e.name=`${t.getCulture(r.culture[n])} ${i}`,e.note=`This legendary water source is whispered about in ancient tales and believed to possess mystical properties. The spring emanates crystal-clear water, shimmering with an otherworldly iridescence that sparkles even in the dimmest light.`}getMinedGood(e){let t=x.get(pack.cells.good[e]);if(t?.tags.some(e=>e===`ore`||e===`mineral`))return pack.burgs[pack.cells.burg[e]]?.production?.some(([e])=>e===t.i)?t:void 0}getMarketGoods(e){let t=pack.cells.market?.[e],n=Oe.get(t);if(!n)return new Set;let r=Object.keys(n.goods).filter(e=>n.goods[+e].stock>0).map(Number);for(let[,e,n]of pack.deals??[])e===t&&r.push(n);return new Set(r.map(e=>x.get(e)?.name).filter(e=>e!==void 0))}getDeposit(e){let t=x.get(pack.cells.good[e]);if(pack.cells.burg[e]&&t?.tags.some(e=>e===`ore`||e===`mineral`))return t}listMines({cells:e}){return e.i.filter(e=>!this.occupied[e]&&this.getDeposit(e))}weighMines(e){let t=this.getDeposit(e);return t?t.value**2*(t.tags.includes(`luxury`)?4:1):0}addMine(e,t){let{cells:n}=pack,r=this.getMinedGood(t),i=(r??this.getDeposit(t))?.name.toLowerCase()??`ore`,a=pack.burgs[n.burg[t]];if(!a?.i)return;if(!r&&pack.deals?.length){e.name=`${a.name} — old ${i} mine`,e.note=`The ${i} mine by ${a.name} is played out. Its shafts stand empty, and the miners have long gone to work the fields.`;return}let o=A(a.population*options.map.units.population.scale*options.map.units.population.urbanization.rate);e.name=`${a.name} — ${i} mining town`,e.note=`${a.name} is a mining town of ${o} people just nearby the ${i} mine.`}listBridges({cells:e,burgs:t}){let n=be(e.fl.filter(e=>e));return e.i.filter(r=>!this.occupied[r]&&e.burg[r]&&e.t[r]!==1&&t[e.burg[r]].population>20&&e.r[r]&&e.fl[r]>n)}addBridge(e,t){let{cells:n}=pack,r=pack.burgs[n.burg[t]],i=pack.rivers.find(e=>e.i===pack.cells.r[t]),a=i?`${i.name} ${i.type}`:`river`,o=i&&f(.2)?`${i.name} Bridge`:`${r.name} Bridge`,s=`A ${C(di)} bridge spans over the ${a} at ${r.name}. Carts and pack trains cross it from dawn to dusk, bound for the market.`;e.name=o,e.note=s}listInns({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]>5&&S.isCrossroad(t))}weighInns(e){return this.getMarketTrade(e)}addInn(e,t){let n=f(.3)?`inn`:`tavern`,r=f(.7),i=T(pi),a=r?f(.6)?`${T(fi)} ${i}`:`${T(mi)} ${i}`:`${T(mi)} ${nt(n)}`,o=this.getMarketGoods(t),s=e=>Object.entries(e).flatMap(([e,t])=>o.has(e)?t:[]),c=(e,t)=>e.length&&f(.7)?T(e):T(t),l=grid.cells.temp[pack.cells.g[t]]>=18?[..._i,...vi]:_i,u=s(gi),d=[...l,...u].includes(i.toLowerCase()),p=r&&d&&f(.5)?i:c(u,l),m=`A big and famous roadside ${n}. Delicious ${`${T(hi)} ${p}`.toLowerCase()} with ${`${f(.5)?T(yi):T(fi)} ${c(s(bi),xi)}`.toLowerCase()} is served here.`;e.name=`The ${a}`,e.note=m}listLighthouses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.harbor[t]>6&&e.c[t].some(t=>e.h[t]<20&&S.isConnected(t)))}addLighthouse(e,r){let{cells:i}=pack,a=i.burg[r]?pack.burgs[i.burg[r]].name:t.getCulture(i.culture[r]);e.name=`${n(a)} Lighthouse`,e.note=`A lighthouse to serve as a beacon for ships in the open sea.`}listWaterfalls({cells:e}){return e.i.filter(t=>e.r[t]&&!this.occupied[t]&&e.h[t]>=50&&e.c[t].some(t=>e.h[t]<40&&e.r[t]))}addWaterfall(e,r){let{cells:i}=pack,a=i.burg[r]?pack.burgs[i.burg[r]].name:t.getCulture(i.culture[r]);e.name=`${n(a)} Waterfall`,e.note=T(Si)}listBattlefields({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.state[t]&&e.pop[t]>2&&e.h[t]<50&&e.h[t]>25)}addBattlefield(e,n){let{cells:r,states:i}=pack,o=options.map.lore.calendar.year,s=T(a.list({type:`war`,state:i[r.state[n]].i})),[c,l]=s?a.yearsOf(s):[o-100,o-1],u=D(1,12),d=oe.format(oe.write({year:D(c,l),month:u,day:D(1,28)}),`long`,`en`),f=`${t.getCulture(r.culture[n])} Battlefield`,p=`A historical battle${s?` of the ${s.name}`:``}. \r\nDate: ${d}.`;e.name=f,e.note=p}listDungeons({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]&&e.pop[t]<3)}addDungeon(e,t){let n=`${options.map.seed}${t}`,r=`<div>Undiscovered dungeon. See <a href="https://watabou.github.io/one-page-dungeon/?seed=${n}" target="_blank">One page dungeon</a></div><iframe style="pointer-events: none;" src="https://watabou.github.io/one-page-dungeon/?seed=${n}" sandbox="allow-scripts allow-same-origin"></iframe>`;e.name=`Dungeon`,e.note=r}listLakeMonsters({features:e}){return e.filter(e=>e.type===`lake`&&e.subtype===`freshwater`&&!this.occupied[e.firstCell]).map(e=>e.firstCell)}addLakeMonster(e,t){let n=pack.features[pack.cells.f[t]];if(n.type!==`lake`)return;let r=`${n.name} Monster`,i=pe(10,5,5,100),a=`${T(Ci)} say a relic monster of ${i} ${options.map.units.height.unit} long inhabits ${n.name} Lake. Truth or lie, folks are afraid to fish in the lake.`;e.name=r,e.note=a}listSeaMonsters({cells:e,features:t}){return e.i.filter(n=>!this.occupied[n]&&e.h[n]<20&&S.isConnected(n)&&t[e.f[n]].type===`ocean`)}addSeaMonster(e,n){let r=`${t.getCultureShort(0)} Monster`,i=`Old sailors tell stories of a gigantic sea monster inhabiting these dangerous waters. Rumors say it can be ${pe(25,10,10,100)} ${options.map.units.height.unit} long.`;e.name=r,e.note=i}listHillMonsters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addHillMonster(e,n){let{cells:r}=pack,i=T(Ti),a=t.getCulture(r.culture[n]),o=`${a} ${i}`,s=`${T(Ci)} speak of a ${T(wi)} ${i} who inhabits ${a} hills and ${T(Ei)}.`;e.name=o,e.note=s}listSacredMountains({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70&&e.c[t].some(t=>e.culture[t])&&e.c[t].every(t=>e.h[t]<60))}addSacredMountain(e,n){let{cells:r,religions:i}=pack,a=r.c[n].map(e=>r.culture[e]).find(e=>e),o=r.religion[n]||r.c[n].map(e=>r.religion[e]).find(e=>e),s=`${t.getCulture(a)} Mountain`,c=xn(r.p[n],pack,grid),l=`A sacred mountain${o?` of ${i[o].name}`:``}. Height: ${c}.`;e.name=s,e.note=l}listSacredForests({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&[6,8].includes(e.biome[t]))}addSacredForest(e,n){let{cells:r,religions:i}=pack,a=r.culture[n],o=r.religion[n],s=`${t.getCulture(a)} Forest`,c=`A forest sacred to local ${i[o].name}.`;e.name=s,e.note=c}listSacredPineries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&e.biome[t]===9)}addSacredPinery(e,n){let{cells:r,religions:i}=pack,a=r.culture[n],o=r.religion[n],s=`${t.getCulture(a)} Pinery`,c=`A pinery sacred to local ${i[o].name}.`;e.name=s,e.note=c}listSacredPalmGroves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&e.biome[t]===1&&e.pop[t]>1&&S.isConnected(t))}addSacredPalmGrove(e,n){let{cells:r,religions:i}=pack,a=r.culture[n],o=r.religion[n],s=`${t.getCulture(a)} Palm Grove`,c=`A palm grove sacred to local ${i[o].name}.`;e.name=s,e.note=c}listBrigands({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&S.hasRoad(t))}weighBrigands(e){return this.getMarketTrade(e)*(1.2-(pack.cells.prosperity?.[e]||0)/100)}addBrigands(e,n){let{cells:r}=pack,i=r.culture[n],a=r.biome[n],o=((e,t)=>e>=70?`highlander`:[1,2].includes(t)?`desert`:[3,4].includes(t)?`mounted`:[5,6,7,8,9].includes(t)?`forest`:t===12?`swamp`:`angry`)(r.h[n],a),s=`${t.getCulture(i)} ${T(Di)}`,c=`A gang of ${o} ${C(Oi)}.`;e.name=s,e.note=c}listPirates({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]<20&&S.isConnected(t))}weighPirates(e){let{cells:t,routes:n}=pack,r=0;for(let i of new Set(Object.values(t.routes[e]??{}))){let e=n.find(e=>e.i===i)?.points;e?.length&&(r=Math.max(r,this.getMarketTrade(e[0][2])+this.getMarketTrade(Et(e)[2])))}return r}addPirates(e,t){e.name=`Pirates`,e.note=`Pirate ships have been spotted in these waters.`}listStatues({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.h[t]<40)}addStatue(e,n){let{cells:r}=pack,i=r.culture[n],a=T(ki),o=`${t.getCulture(i)} ${a}`,s=Ai[T(Object.keys(Ai))],c=Array(D(40,100)).fill(null).map(()=>T(s.split(``))).join(``),l=`An ancient ${a.toLowerCase()}. It has an inscription, but no one can translate it:
        <div style="font-size: 1.8em; line-break: anywhere;">${c}</div>`;e.name=o,e.note=l}listRuins({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&e.h[t]<60)}addRuins(e,t){let n=T(ji),r=`Ruined ${n}`,i=`Ruins of an ancient ${n.toLowerCase()}. Untold riches may lie within.`;e.name=r,e.note=i}listLibraries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.burg[t]&&e.pop[t]>10)}addLibrary(e,n){let{cells:r}=pack,i=C(Mi);e.name=`${t.getCulture(r.culture[n])} ${i}`,e.note=`A vast collection of knowledge, including many rare and ancient tomes.`}listCircuses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&S.isConnected(t))}addCircus(e,t){let n=T(Ni),r=`Travelling ${n} Circus`,i=`Roll up, roll up, this ${n.toLowerCase()} circus is here for a limited time only.`;e.name=r,e.note=i}listJousts({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>20)}addJoust(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]].name,a=T(Pi),o=T(Fi),s=`${i} ${a}`,c=`Warriors from around the land gather for a ${a.toLowerCase()} of ${o} in ${i}, with fame, fortune and favour on offer to the victor.`;e.name=s,e.note=c}listFairs({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population<20&&t[e.burg[n]].population>5)}weighFairs(e){return this.trade.goods[pack.cells.burg[e]]||0}addFair(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]],a=i.name,o=(i.production??[]).toSorted((e,t)=>t[1]-e[1]).map(([e])=>x.get(e)?.name.toLowerCase()).filter(e=>e!==void 0),s=[...new Set(o)].slice(0,3),c=s.length?`offering local ${g(s)} alongside foreign goods and services`:`with all manner of local and foreign goods and services on offer`,l=`${a} Fair`,u=`A fair is being held in ${a}, ${c}.`;e.name=l,e.note=u}getCustomsBorder(e){let{cells:t,routes:n}=pack,r=t.state[e],i;for(let[a,o]of Object.entries(t.routes[e]??{})){let e=t.state[+a];if(!r||!e||e===r||n.find(e=>e.i===o)?.group!==`roads`)continue;let s=this.trade.tariffs.get(this.getStatePair(r,e))||0;s>(i?.tariffs??0)&&(i={state:e,tariffs:s})}return i}listCustomsHouses({cells:e}){let t=new Map;for(let n of e.i){if(this.occupied[n]||!e.routes[n])continue;let r=this.getCustomsBorder(n),i=r&&this.getStatePair(e.state[n],r.state);i!==void 0&&!t.has(i)&&t.set(i,n)}return[...t.values()]}weighCustomsHouses(e){return this.getCustomsBorder(e)?.tariffs??0}addCustomsHouse(e,n){let{cells:r,states:i}=pack,a=i[r.state[n]],o=this.getCustomsBorder(n),s=o?` from ${i[o.state].name}`:``;e.name=`${r.burg[n]?pack.burgs[r.burg[n]].name:t.getCulture(r.culture[n])} Customs House`,e.note=`A customs house of ${a?.name||`the state`} on the road${s}. Carts queue at its barrier while the wardens weigh their loads and collect the tariffs.`}listGuildHalls({cells:e}){return e.i.filter(t=>!this.occupied[t]&&this.trade.guilds.has(e.burg[t]))}addGuildHall(e,t){let n=pack.burgs[pack.cells.burg[t]],r=n&&this.trade.guilds.get(n.i);if(!r){e.name=n?.i?`${n.name} Guild Hall`:`Guild Hall`,e.note=`The hall of a craft guild that keeps the secrets of its trade.`;return}let i=r.good.name.toLowerCase();e.name=`${n.name} ${nt(i)} Guild`;let a=this.getMinedGood(t),o=a&&r.good.recipes?.some(e=>a.i in e)?`, worked from the ${a.name.toLowerCase()} of its own mines`:``;e.note=`${n.name} is famed for its ${i}${o}. The guild hall of its makers keeps the secrets of the craft, and its masters set the price far beyond the town.`}listMerchantHouses({cells:e,burgs:t}){return(pack.markets??[]).map(e=>t[e.centerBurgId]?.cell).filter(t=>t!==void 0&&!this.occupied[t]&&e.burg[t]>0)}addMerchantHouse(e,n){let{cells:r,burgs:i}=pack,a=i[r.burg[n]],o=r.market?.[n],s=this.trade.margin[o]||0,c=(pack.markets??[]).filter(({i:e})=>(this.trade.margin[e]||0)>s).length?`one of the richest`:`the richest`;e.name=`House of ${t.getCulturePerson(r.culture[n])}`,e.note=`A merchant family of ${a?.name||`the town`}, ${c} in the land. Its factors buy and sell across the whole market, and a share of every deal ends in its coffers.`}listCanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.r[t])}addCanoe(e,t){let n=pack.rivers.find(e=>e.i===pack.cells.r[t]),r=`A small location along the ${n?`${n.name} ${n.type}`:`river`} to launch boats from sits here, along with a weary looking owner, willing to sell passage along the river.`;e.name=`Minor Jetty`,e.note=r}listMigrations({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<=2&&li[e.biome[t]])}addMigration(e,t){let n=T(li[pack.cells.biome[t]]??[`Birds`]),r=`${n} migration`,i=`A huge group of ${n.toLowerCase()} are migrating, whether part of their annual routine, or something more extraordinary.`;e.name=r,e.note=i}listDances({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>15)}addDances(e,t){let{cells:n,burgs:r}=pack,i=r[n.burg[t]].name,a=T(Ii),o=`${i} ${a}`,s=`A ${a} has been organised at ${i} as a chance to gather the ${T(Li)} of the area together to be merry, make alliances and scheme around the crisis.`;e.name=o,e.note=s}listMirage({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.biome[t]===1)}addMirage(e,t){let n=T(Ri),r=`${n} mirage`,i=`This ${n.toLowerCase()} mirage has been luring travellers out of their way for eons.`;e.name=r,e.note=i}listCaves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addCave(e,n){let{cells:r}=pack,i=C(zi),a=t.getCulture(r.culture[n]);r.biome[n]===11&&(i=`Glacial ${i}`);let o=`${a} ${i}`,s=`The ${o}. Locals claim that it is ${C(Bi)}.`;e.name=o,e.note=s}listPortals({burgs:e}){return e.slice(1,Math.ceil(e.length/10)+1).filter(({cell:e})=>!this.occupied[e]).map(e=>e.cell)}addPortal(e,t){let{cells:n,burgs:r}=pack;n.burg[t]&&(e.name=`${r[n.burg[t]].name} Portal`,e.note=`An element of the magic portal system connecting major cities. The portals were installed centuries ago, but still work fine.`)}listRifts({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]<=3&&pack.biomes[e.biome[t]].habitability)}addRift(e,t){let n=T(Vi),r=`${n} Rift`,i=`A rumoured ${n.toLowerCase()} rift in this area is causing ${T(Hi)}.`;e.name=r,e.note=i}listDisturbedBurial({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>2)}addDisturbedBurial(e,t){e.name=`Disturbed Burial`,e.note=`A burial site has been disturbed in this area, causing the dead to rise and attack the living.`}listNecropolis({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<2)}addNecropolis(e,n){let{cells:r}=pack,i=`${t.getCulture(r.culture[n])} ${C(Ui)}`,a=T(Wi);e.name=i,e.note=a}listEncounters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>1)}addEncounter(e,n){if(typeof navigator>`u`||navigator.onLine!==!1){let t=`<div>You have encountered a character.</div><iframe src="https://deorum.vercel.app/encounter/${n}" width="375" height="600" sandbox="allow-scripts allow-same-origin allow-popups"></iframe>`;e.name=`Random encounter`,e.note=t;return}let{cells:r}=pack,i=t.getCulture(r.culture[n]),a=(pack.biomes[r.biome[n]]?.name||`wilderness`).toLowerCase(),{subject:o,verb:s}=T(Gi),c=`${o} of ${i}`,l=`${o} ${s} in the ${a} of ${i} lands.`;e.name=c,e.note=l}},Xi=new qr(`Generation Pipeline`,[{id:`grid`,run:({graph:e})=>vn.prepare(e)},{id:`heightmap`,run:()=>Cn.generate()},{id:`markupGrid`,run:()=>He.markupGrid()},{id:`depressionLakes`,run:()=>vn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:()=>vn.openNearSeaLakes()},{id:`mapSize`,run:()=>Me.generate()},{id:`temperatures`,run:()=>Tn.generate()},{id:`precipitation`,run:()=>st.generate()},{id:`clearPack`,run:()=>B.clear()},{id:`clearGraphOverride`,run:()=>hn.clear()},{id:`regraph`,run:()=>B.generate()},{id:`markupPack`,run:()=>He.markupPack()},{id:`defaultRuler`,run:()=>an.createDefaultRuler()},{id:`rivers`,run:()=>i.generate()},{id:`biomes`,run:()=>Sn.generate()},{id:`featureGroups`,run:()=>He.defineGroups()},{id:`ice`,run:()=>wn.generate()},{id:`goods`,run:()=>x.generate()},{id:`rankCells`,run:()=>b.rankCells()},{id:`cultures`,run:()=>Xr.generate()},{id:`culturesExpand`,run:()=>Xr.expand()},{id:`nameBases`,run:()=>u.loadUsed()},{id:`cultureNames`,run:()=>Xr.defineNames()},{id:`lore`,run:()=>si.generate()},{id:`riversSpecify`,run:()=>i.specify()},{id:`featureNames`,run:()=>He.defineNames()},{id:`burgs`,run:()=>Ve.generate()},{id:`states`,run:()=>o.generate()},{id:`routes`,run:()=>S.generate()},{id:`development`,run:()=>y.generate()},{id:`religions`,run:()=>oi.generate()},{id:`burgsSpecify`,run:()=>Ve.specify()},{id:`routeNames`,run:()=>S.defineNames()},{id:`stateStatistics`,run:()=>o.collectStatistics()},{id:`stateForms`,run:()=>o.defineStateForms()},{id:`provinces`,run:()=>ne.generate()},{id:`provincePoles`,run:()=>ne.getPoles()},{id:`markets`,run:()=>Oe.generate()},{id:`production`,run:()=>sn.produce()},{id:`taxes`,run:()=>mn.collect()},{id:`military`,run:()=>On.generate()},{id:`markers`,run:()=>Yi.generate()},{id:`zones`,run:()=>Jr.generate()},{id:`addedLabels`,run:()=>rn.initiate()},{id:`journeys`,run:()=>zn.generate()},{id:`legends`,run:()=>gt.initiate()}]),Zi=new qr(`Erase Heightmap`,[{id:`markupGrid`,run:()=>He.markupGrid()},{id:`depressionLakes`,run:({erosion:e})=>e&&vn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:({erosion:e})=>e&&vn.openNearSeaLakes()},{id:`temperatures`,run:()=>Tn.generate()},{id:`precipitation`,run:()=>st.generate()},{id:`regraph`,run:()=>B.generate()},{id:`markupPack`,run:()=>He.markupPack()},{id:`rivers`,run:({erosion:e})=>i.generate(e)},{id:`biomes`,run:()=>Sn.define()},{id:`featureGroups`,run:()=>He.defineGroups()},{id:`ice`,run:()=>wn.generate()},{id:`goods`,run:()=>x.generate()},{id:`rankCells`,run:()=>b.rankCells()},{id:`cultures`,run:()=>Xr.generate()},{id:`culturesExpand`,run:()=>Xr.expand()},{id:`nameBases`,run:()=>u.loadUsed()},{id:`cultureNames`,run:()=>Xr.defineNames()},{id:`riversSpecify`,run:()=>i.specify()},{id:`featureNames`,run:()=>He.defineNames()},{id:`burgs`,run:()=>Ve.generate()},{id:`states`,run:()=>o.generate()},{id:`routes`,run:()=>S.generate()},{id:`development`,run:()=>y.generate()},{id:`religions`,run:()=>oi.generate()},{id:`burgsSpecify`,run:()=>Ve.specify()},{id:`routeNames`,run:()=>S.defineNames()},{id:`stateStatistics`,run:()=>o.collectStatistics()},{id:`stateForms`,run:()=>o.defineStateForms()},{id:`provinces`,run:()=>ne.generate()},{id:`provincePoles`,run:()=>ne.getPoles()},{id:`markets`,run:()=>Oe.generate()},{id:`production`,run:()=>sn.produce()},{id:`taxes`,run:()=>mn.collect()},{id:`military`,run:()=>On.generate()},{id:`markers`,run:()=>Yi.generate()},{id:`zones`,run:()=>Jr.generate()}]),Qi=/^hatch\d+$/,$i=`#000000`,ea=100,ta=new class{fill(e,t,n=ea){return`url(#${e}${t===$i?``:`-${t.slice(1)}`}${n===ea?``:`-s${n}`})`}bases(){return this.#e().filter(({id:e})=>Qi.test(e))}parse(e){let t=e.match(Nn);return t?{hatch:t[1],color:t[2]?`#${t[2]}`:$i,size:t[3]?+t[3]:ea}:null}recolor(e,t,n,r=ea){let i=e.cloneNode(!0);i.id=t;for(let e of i.querySelectorAll(`*`))e.style.stroke&&(e.style.stroke=n),e.style.fill&&(e.style.fill=n);if(r!==ea){let e=i.getAttribute(`patternTransform`)??``;i.setAttribute(`patternTransform`,`${e} scale(${r/ea})`.trim())}return i}ensure(e){let t=this.parse(e);if(!t)return;let n=e.slice(5,-1),r=L(t.hatch);r&&!L(n)&&r.parentElement.append(this.recolor(r,n,t.color,t.size))}sync(){let e=new Set(na());for(let t of e)this.ensure(t);for(let t of this.#e())!Qi.test(t.id)&&!e.has(`url(#${t.id})`)&&t.remove()}#e(){return Array.from(document.querySelectorAll(`#defs-hatching > pattern`))}};function na(){let{biomes:e,cultures:t,states:n,religions:r,provinces:i,zones:a,markets:o,legends:s}=pack;return[...[e,t,n,r,i,a,o].flat().map(e=>e?.color),...s.flatMap(({items:e})=>e.map(e=>e[1]))].filter(e=>typeof e==`string`)}function ra(){P.eraseAll();for(let e of R(`deftemp`).querySelectorAll(`path, clipPath, svg`))e.remove();ut(),R(`coas`).innerHTML=``,dt(),lt.releaseAll()}var ia=`standard`;function aa(e){ia=e}var oa=()=>ia!==`standard`,sa=()=>ia===`globe`,ca=`fmg-help-token`,la=`fmg-help-signin-pending`,ua=`#token=`,da=()=>localStorage.getItem(ca),fa=e=>localStorage.setItem(ca,e),pa=()=>localStorage.removeItem(ca);function ma(){if(!location.hash.startsWith(ua))return;let e=sessionStorage.getItem(la)===`1`;sessionStorage.removeItem(la),e&&fa(location.hash.slice(7)),history.replaceState(null,``,location.pathname+location.search)}function ha(e){sessionStorage.setItem(la,`1`),location.assign(e)}var ga=6e4;function _a(){let e=Date.now();async function t(){let t=options.app.autosave.interval;if(t&&!options.map.viewOnly&&!((Date.now()-e)/ga<t)){if(options.app.mode)return H(N(`Autosave: map cannot be saved in edit mode`),!1,`warn`,2e3);try{H(N(`Autosave: saving map...`),!1,`warn`,3e3),await U.Save.writeToStorage(await U.Save.prepareMapData(),`auto`),H(N(`Autosave: map is saved`),!1,`success`,2e3),e=Date.now()}catch(e){W.error(e),H(N(`Autosave failed: {{error}}`,{error:e?.message||N(`Unknown error`)}),!0,`error`,4e3)}}}setInterval(t,ga/2),ba()}var va,ya=!1;function ba(){if(!options.app.autosave.remind)return;let e=[N(`Please don't forget to save the project to desktop from time to time`),N(`Please remember to save the map to your desktop`),N(`Saving will ensure your data won't be lost in case of issues`),N(`Safety is number one priority. Please save the map`),N(`Don't forget to save your map on a regular basis!`),N(`Just a gentle reminder for you to save the map`),N(`Please don't forget to save your progress (saving to desktop is the best option)`),N(`Don't want to get reminded about need to save? Press CTRL+Q`)];va=setInterval(()=>{options.app.mode||H(T(e),!0,`warn`,2500)},15*ga),ya=!0}function xa(){ya?(H(N(`Save reminder is turned off. Press CTRL+Q again to re-initiate`),!0,`warn`,2e3),clearInterval(va),w.set(e=>e.app.autosave.remind=!1),ya=!1):(H(N(`Save reminder is turned on. Press CTRL+Q to turn off`),!0,`warn`,2e3),w.set(e=>e.app.autosave.remind=!0),ba())}var Sa={"#terrs #landHeights":`#terrs > #landHeights`,"#terrs #oceanHeights":`#terrs > #oceanHeights`},Ca={"#map":{path:[`map`],options:{"data-filter":`dataFilter`},drop:[`background-color`]},"#armies":{path:[`military`],options:{"box-size":`boxSize`},drop:[`font-size`]},"#biomes":{path:[`biomes`],drop:[`mask`]},"#cells":{path:[`cells`],rename:{opacity:`stroke-opacity`}},"#gridOverlay":{path:[`grid`],options:{type:`type`,scale:`scale`,dx:`dx`,dy:`dy`}},"#coordinates":{path:[`coordinates`],rename:{"data-size":`font-size`},drop:[`font-size`]},"#compass":{path:[`compass`],drop:[`shape-rendering`]},"#compass > use":{path:[`compass`,`groups`,`compassRose`]},"#rivers":{path:[`rivers`,`groups`,`regular`]},"#freshwater":{path:[`lakes`,`groups`,`freshwater`]},"#salt":{path:[`lakes`,`groups`,`salt`]},"#sinkhole":{path:[`lakes`,`groups`,`sinkhole`]},"#frozen":{path:[`lakes`,`groups`,`frozen`]},"#lava":{path:[`lakes`,`groups`,`lava`]},"#dry":{path:[`lakes`,`groups`,`dry`]},"#sea_island":{path:[`coastline`,`groups`,`sea_island`],drop:[`auto-filter`,`stroke-dasharray`,`stroke-linecap`]},"#lake_island":{path:[`coastline`,`groups`,`lake_island`],drop:[`stroke-dasharray`,`stroke-linecap`]},"#terrs > #landHeights":{path:[`heightmap`,`groups`,`landHeights`],options:{scheme:`scheme`,terracing:`terracing`,skip:`skip`,relax:`relax`,curve:`curve`}},"#terrs > #oceanHeights":{path:[`heightmap`,`groups`,`oceanHeights`],options:{scheme:`scheme`,terracing:`terracing`,skip:`skip`,relax:`relax`,curve:`curve`,"data-render":`render`},bools:[`render`]},"#terrain":{path:[`relief`],options:{set:`set`,size:`size`,density:`density`}},"#relig":{path:[`religions`]},"#cults":{path:[`cultures`]},"#statesBody":{path:[`states`,`groups`,`statesBody`]},"#statesHalo":{path:[`states`,`groups`,`statesHalo`],rename:{"data-width":`stroke-width`},drop:[`stroke-width`]},"#provs":{path:[`provinces`],drop:[`data-size`,`fill`,`font-size`,`font-family`]},"#zones":{path:[`zones`]},"#stateBorders":{path:[`borders`,`groups`,`stateBorders`]},"#provinceBorders":{path:[`borders`,`groups`,`provinceBorders`]},"#roads":{path:[`routes`,`groups`,`roads`]},"#trails":{path:[`routes`,`groups`,`trails`]},"#searoutes":{path:[`routes`,`groups`,`searoutes`]},"#journeys":{path:[`journeys`]},"#temperature":{path:[`temperature`],rename:{opacity:`stroke-opacity`}},"#ice":{path:[`ice`]},"#prec":{path:[`precipitation`]},"#population":{path:[`population`]},"#rural":{path:[`population`,`groups`,`rural`]},"#urban":{path:[`population`,`groups`,`urban`]},"#emblems":{path:[`emblems`]},"#texture":{path:[`texture`],options:{"data-href":`href`,"data-x":`x`,"data-y":`y`}},"#goodsCells":{path:[`goods`,`groups`,`goodsCells`]},"#goodsIcons":{path:[`goods`,`groups`,`goodsIcons`],options:{"data-size":`size`,"data-circle":`circle`},bools:[`circle`]},"#goodsBurgs":{path:[`goods`,`groups`,`goodsBurgs`],options:{"data-size":`size`}},"#markets":{path:[`markets`],options:{"data-size":`size`,"font-size":`iconSize`,"data-icon":`icon`},strings:[`icon`],drop:[`opacity`,`fill`]},"#tradeAnimation":{path:[`trade`]},"#markers":{path:[`markers`],drop:[`rescale`]},"#ruler":{path:[`rulers`],rename:{"data-size":`font-size`}},"#scaleBar":{path:[`scaleBar`],options:{"data-bar-size":`barSize`,"data-x":`x`,"data-y":`y`,"data-label":`label`},strings:[`label`]},"#scaleBarBack":{path:[`scaleBar`,`groups`,`back`],options:{"data-top":`top`,"data-right":`right`,"data-bottom":`bottom`,"data-left":`left`}},"#legend":{path:[`legend`],options:{"data-columns":`columns`},rename:{"data-size":`font-size`},drop:[`data-x`,`data-y`]},"#legendBox":{path:[`legend`,`groups`,`box`]},"#fogging":{path:[`fogging`]},"#vignette":{path:[`vignette`]},"#vignette-rect":{path:[`vignette`],options:{x:`x`,y:`y`,width:`width`,height:`height`,rx:`rx`,ry:`ry`,filter:`filter`},ownAttrs:!1},"#oceanLayers":{path:[`ocean`,`groups`,`oceanLayers`],options:{layers:`outline`},strings:[`outline`]},"#oceanBase":{path:[`ocean`,`groups`,`base`]},"#oceanicPattern":{path:[`ocean`,`groups`,`pattern`]},"#landmass":{path:[`landmass`]}},wa={lakes:[`freshwater`,`salt`,`sinkhole`,`frozen`,`lava`,`dry`],routes:[`trails`,`roads`,`searoutes`]},Ta=Object.keys(G.defaults.routes.groups),Ea=Object.keys(G.defaults.lakes.groups),Da=new Set([`fill`,`stroke`,`color`,`shore`]),Oa=Object.keys(Object.values(G.defaults.labels.groups)[0].attrs),ka=Object.keys(Object.values(G.defaults.burgIcons.groups)[0].groups.icons.attrs);async function Aa(e,t){let n=t?Xe(t):void 0;return n&&ja(n),Na(e,{hasStyleRecord:!!n}),JSON.stringify(styles)}function ja(e){let t=typeof e==`object`&&e?e:{};if(t.labels?.groups&&(styles.labels.groups=Object.fromEntries(Object.entries(t.labels.groups).map(([e,t])=>[e,ro(t)]))),t.burgIcons||t.anchors){let e=styles.burgIcons.groups,n=new Set([...Object.keys(t.burgIcons??{}),...Object.keys(t.anchors??{})]);for(let r of n)e[r]={groups:{icons:oo(t.burgIcons?.[r]),anchors:so(t.anchors?.[r])}}}t.relief&&(styles.relief.options={...styles.relief.options,set:ie.sets.find(e=>e===t.relief?.set)??`simple`,size:vo(t.relief.size,1),density:vo(t.relief.density,.4)})}function Ma(e=document){let t={};for(let[n,r]of Object.entries(Ra())){let i=Ca[n],a=i.ownAttrs===!1?[]:go(i.path),o=e.querySelector(n);if(o)t[n]=Va(o,r,a);else{let r=za(i,e),o=r?a.filter(e=>r.hasAttribute(e)):[];o.length&&(t[n]=Object.fromEntries(o.map(e=>[e,null])))}}for(let n of e.querySelectorAll(`#labels > *`)){let e=n.dataset.group||n.id.replace(/^labels-/,``);e&&(t[`#labels > #${e}`]=Va(n,[...Oa,`data-dx`,`data-dy`,`data-size`],Oa))}for(let n of e.querySelectorAll(`#routes > g`))n.id&&(n.dataset.group=n.id),n.id&&!Ta.includes(n.id)&&(t[`#routes > g#${n.id}`]=Va(n,Object.keys(Object.values(G.defaults.routes.groups)[0].attrs)));for(let n of e.querySelectorAll(`#lakes > g`))n.id&&(n.dataset.group=n.id),n.id&&!Ea.includes(n.id)&&(t[`#lakes > g#${n.id}`]=Va(n,Object.keys(G.defaults.lakes.groups.freshwater.attrs),[]));for(let n of e.querySelectorAll(`#burgIcons > g`))n.id&&(t[`#burgIcons > g#${n.id}`]=Va(n,[...ka,`font-size`,`size`,`data-icon`],ka));for(let n of e.querySelectorAll(`#anchors > g`))n.id&&(t[`#anchors > g#${n.id}`]=Va(n,[...ka,`font-size`,`size`,`data-icon`],ka));for(let n of[`stateEmblems`,`provinceEmblems`,`burgEmblems`]){let r=e.querySelector(`#emblems > #${n}`);r&&(t[`#emblems > #${n}`]=Va(r,[`data-size`],[]))}return no(t,{onUnknown:`skip`})}function Na(e,{hasStyleRecord:t=!1}={}){let n=Ma(e);n.labels=structuredClone(styles.labels),t&&Object.keys(styles.burgIcons.groups).length&&(n.burgIcons.groups=structuredClone(styles.burgIcons.groups)),n.relief.options=structuredClone(styles.relief.options);let r={regions:[n.states.groups.statesBody],terrs:Object.values(n.heightmap.groups),lakes:Object.values(n.lakes.groups),coastline:Object.values(n.coastline.groups),borders:Object.values(n.borders.groups),routes:Object.values(n.routes.groups),labels:Object.values(n.labels.groups),burgIcons:Object.values(n.burgIcons.groups).map(e=>e.groups.icons),anchors:Object.values(n.burgIcons.groups).map(e=>e.groups.anchors)};for(let[t,n]of Object.entries(r)){let r=e.getElementById(t)?.getAttribute(`opacity`);if(r!=null)for(let e of n)e.attrs.opacity=Number(r)||null}e.getElementById(`legend`)?.hasAttribute(`data-columns`)||(n.legend.options.columns=styles.legend.options.columns);for(let t of[`stateEmblems`,`provinceEmblems`,`burgEmblems`])e.getElementById(t)?.hasAttribute(`data-size`)||(n.emblems.groups[t].options=structuredClone(styles.emblems.groups[t].options));e.getElementById(`goodsIcons`)?.hasAttribute(`data-size`)||(n.goods.groups.goodsIcons.options.size=styles.goods.groups.goodsIcons.options.size),e.getElementById(`goodsBurgs`)?.hasAttribute(`data-size`)||(n.goods.groups.goodsBurgs.options=structuredClone(styles.goods.groups.goodsBurgs.options)),e.getElementById(`markets`)?.hasAttribute(`data-size`)||(n.markets.options.size=styles.markets.options.size);for(let t of[`landHeights`,`oceanHeights`])e.getElementById(t)?.hasAttribute(`scheme`)||(n.heightmap.groups[t].options=structuredClone(styles.heightmap.groups[t].options));e.getElementById(`armies`)?.hasAttribute(`box-size`)||(n.military.options=structuredClone(styles.military.options)),e.getElementById(`gridOverlay`)?.hasAttribute(`type`)||(n.grid.options=structuredClone(styles.grid.options)),e.getElementById(`markets`)?.hasAttribute(`font-size`)||(n.markets.options.iconSize=styles.markets.options.iconSize),e.getElementById(`markets`)?.hasAttribute(`data-icon`)||(n.markets.options.icon=styles.markets.options.icon),e.getElementById(`goodsIcons`)?.hasAttribute(`data-circle`)||(n.goods.groups.goodsIcons.options.circle=styles.goods.groups.goodsIcons.options.circle),e.getElementById(`texture`)?.hasAttribute(`data-href`)||(n.texture.options=structuredClone(styles.texture.options)),e.getElementById(`oceanLayers`)?.hasAttribute(`layers`)||(n.ocean.groups.oceanLayers.options.outline=styles.ocean.groups.oceanLayers.options.outline),e.getElementById(`scaleBar`)?.hasAttribute(`data-bar-size`)||(n.scaleBar.options=structuredClone(styles.scaleBar.options)),e.getElementById(`scaleBarBack`)?.hasAttribute(`data-top`)||(n.scaleBar.groups.back.options=structuredClone(styles.scaleBar.groups.back.options));for(let t of P.all){let r=n[t.id]?.attrs,i=styles[t.id]?.attrs;if(!r||!i)continue;let a=e.getElementById(t.elementId);for(let e of Object.keys(t.params.attrs??{}))e in r&&!a?.hasAttribute(e)&&(r[e]=i[e])}$a(n),G.set(n)}function Pa(e){if(e in Ca)return Ca[e];let t=e.match(/^#labels > #(.+)$/);if(t)return{path:[`labels`,`groups`,t[1]],kind:`label`};let n=e.match(/^#burgIcons > g#(.+)$/);if(n)return{path:[`burgIcons`,`groups`,n[1],`groups`,`icons`],kind:`burg`};let r=e.match(/^#anchors > g#(.+)$/);if(r)return{path:[`burgIcons`,`groups`,r[1],`groups`,`anchors`],kind:`anchor`};let i=e.match(/^#routes > g#(.+)$/);if(i)return{path:[`routes`,`groups`,i[1]],kind:`route`};let a=e.match(/^#lakes > g#(.+)$/);if(a)return Ca[`#${a[1]}`]??{path:[`lakes`,`groups`,a[1]],kind:`lake`};let o=e.match(/^#emblems > #(.+)$/);if(o)return{path:[`emblems`,`groups`,o[1]],options:{"data-size":`size`}}}function Fa(e,t){if(e===`skip`)W.warn(t);else throw Error(t)}function Ia(e,t,n,r,i){n.options&&!e.options&&(e.options={});let a=e.options,o={};for(let[e,r]of Object.entries(t))e!==`id`&&!n.drop?.includes(e)&&(o[e]=r);for(let[e,t]of Object.entries(n.rename??{}))e in o&&(o[t]=o[e],delete o[e]);let s={};for(let[e,t]of Object.entries(n.options??{})){if(!(e in o))continue;let c=wo(o[e]);delete o[e],t in s&&s[t]!==c?Fa(i,`unknown legacy attribute "${e}" on "${r}" conflicts for option "${t}"`):(s[t]=c,a&&(a[t]=n.bools?.includes(t)?!!Number(c):n.strings?.includes(t)&&c!=null?String(c):c))}if(e.attrs&&n.ownAttrs!==!1)for(let t of Object.keys(o))t in e.attrs&&(e.attrs[t]=To(t,o[t]),delete o[t]);for(let e of Object.keys(o))Fa(i,`unknown legacy attribute "${e}" on "${r}"`)}function La(e){let t=Ie(G.defaults,e);return t?.attrs?Object.keys(t.attrs):[]}function Ra(){let e={};for(let[t,n]of Object.entries(Ca)){let r=n.ownAttrs===!1?[]:La(n.path);e[t]=[...new Set([...r,...Object.keys(n.options??{}),...Object.keys(n.rename??{}),...n.drop??[]])]}return e}function za(e,t){if(e.path.length<2)return null;let n=P.all.find(({id:t})=>t===e.path[0]);return n?t.querySelector(`#${n.elementId}`):null}function Ba(e){if(e===``)return``;let t=Number(e);return Number.isNaN(t)?e:t}function Va(e,t,n=t){let r={};for(let i of t){let t=e.style?.[i],a=typeof t==`string`&&t?t:e.getAttribute(i);if(a!=null){let e=Ba(a);r[i]=Da.has(i)&&typeof e==`string`?jn(e):e}else n.includes(i)&&(r[i]=null)}return r}function Ha(e,...t){for(let n of t){if(!to(e)){let t=e[n];if(t)return t;continue}let t=Pa(n),r=t&&Ie(e,t.path);if(r?.attrs)return r.attrs}}function Ua(e,t){let n=(e,t={})=>{let n=new Set([`id`,`style`,`data-layer`,`data-group`,...Object.keys(t)]);return Array.from(e.attributes).every(e=>n.has(e.name))},r=(t,r,i)=>{let a=e.getElementById(t);if(r&&a?.tagName===`g`&&n(a,i))for(let[e,n]of Object.entries(r))n!==null&&n!==`null`&&(t===`terrain`&&[`set`,`size`,`density`].includes(e)||a.setAttribute(e,String(n)))};for(let e of P.all){r(e.elementId,Ha(t,`#${e.elementId}`),e.params.attrs);for(let n of e.children)r(n.id,Ha(t,`#${n.id}`,`#${e.elementId} > #${n.id}`),n.attrs);for(let n of wa[e.id]??[])r(n,Ha(t,`#${n}`,`#${e.elementId} > #${n}`))}}var Wa=new Set([`filter`,`mask`,`stroke-dasharray`]),Ga=new Set([`stroke-linecap`,`stroke-linejoin`]),Ka={"map.attrs.filter":ee,"ocean.groups.pattern.attrs.href":Gn},qa=(e,t)=>{let n=Number.parseFloat(t);return Number.isFinite(n)?`${n}${e[0]===`labels`&&e[1]===`groups`?`%`:`px`}`:t},q=e=>typeof e==`object`&&e?e:void 0,Ja={borders:[`stateBorders`,`provinceBorders`],coastline:[`sea_island`,`lake_island`],compass:[`compassRose`],emblems:[`stateEmblems`,`provinceEmblems`,`burgEmblems`],goods:[`goodsCells`,`goodsIcons`,`goodsBurgs`],heightmap:[`landHeights`,`oceanHeights`],legend:[`box`],ocean:[`base`,`pattern`,`oceanLayers`,`oceanWaves`],population:[`rural`,`urban`],scaleBar:[`back`],states:[`statesBody`,`statesHalo`]};function Ya(e){let t=(e,t)=>{let n=q(e[t]);return n||(n={},e[t]=n),n};for(let[n,r]of Object.entries(Ja)){let i=q(e[n]);if(!i)continue;let a=t(i,`groups`);for(let e of r)i[e]!==void 0&&(a[e]=i[e],delete i[e])}let n=q(e.burgIcons);if(!n)return;let r=q(n.burgIcons)?.groups,i=q(n.anchors)?.groups;if(!r&&!i)return;let a=t(n,`groups`),o=e=>t(t(a,e),`groups`);for(let[e,t]of Object.entries(r??{}))o(e).icons=t;for(let[e,t]of Object.entries(i??{}))o(e).anchors=t;delete n.burgIcons,delete n.anchors}function Xa(e){let t=q(e);if(!t)return;Ya(t);let n=e=>typeof e==`number`?`${e}px`:e,r=e=>e.attrs??={},i=(e,t,n,i=e=>e)=>{let a=q(e),o=a?.options;a&&o&&(o[t]!==void 0&&(r(a)[n]=i(o[t])),delete o[t],Object.keys(o).length||delete a.options)},a=(e,t,n)=>{let r=q(e);r&&r[t]!==void 0&&(r[n]=r[t],delete r[t])};i(t.map,`dataFilter`,`filter`,e=>e?`url(#filter-${e})`:null);let o=q(t.ocean);if(o){let e=q(o.groups);if(e||(e={},o.groups=e),o.options&&`pattern`in o.options){let{pattern:t,patternOpacity:n}=o.options;e.pattern={attrs:{href:t,opacity:n??1}},delete o.options.pattern,delete o.options.patternOpacity}}i(q(q(t.states)?.groups)?.statesHalo,`width`,`stroke-width`);let s=q(t.military);s?.options&&delete s.options.fontSize,s?.attrs&&delete s.attrs[`font-size`];let c=q(t.labels);c&&delete c.attrs,i(t.coordinates,`fontSize`,`font-size`,n),i(t.rulers,`fontSize`,`font-size`,n),i(t.legend,`fontSize`,`font-size`,n);let l=q(t.legend)?.options;if(l)for(let e of[`x`,`y`])delete l[e];let u=q(t.scaleBar);u?.attrs&&(u.attrs[`font-size`]=n(u.attrs[`font-size`]??10)),a(q(t.temperature)?.attrs,`opacity`,`stroke-opacity`),a(q(t.cells)?.attrs,`opacity`,`stroke-opacity`);let d=q(t.biomes);d?.attrs&&delete d.attrs.mask,a(q(t.markets)?.options,`fontSize`,`iconSize`);let f=q(t.markers);f?.options&&delete f.options.rescale;let p=q(q(q(t.coastline)?.groups)?.sea_island);p&&delete p.options;for(let e of[`sea_island`,`lake_island`]){let n=q(q(q(t.coastline)?.groups)?.[e])?.attrs;if(n)for(let e of[`stroke-dasharray`,`stroke-linecap`])delete n[e]}let m=q(t.markets)?.attrs;if(m)for(let e of[`fill`,`opacity`])delete m[e];let h=q(t.compass)?.attrs;h&&delete h[`shape-rendering`];let g=q(q(q(t.heightmap)?.groups)?.landHeights);g?.options&&delete g.options.render,Za(t)}function Za(e){let t=q(q(e)?.rivers);if(!t?.attrs||t.groups)return;let n=structuredClone(G.defaults.rivers.groups);Object.assign(n.regular.attrs,t.attrs),t.groups=n,delete t.attrs}function Qa(e){typeof e==`object`&&e&&Xa(e);let t=(e,n,r)=>{if(typeof e==`object`&&e)for(let[i,a]of Object.entries(e)){if(typeof a==`object`){t(a,[...n,i],i===`attrs`||i===`options`);continue}if(!r||typeof a!=`string`)continue;let o=a.trim(),s=Ka[[...n,i].join(`.`)];e[i]=s?o in s?o:null:Wa.has(i)&&o===``||Ga.has(i)&&o===`inherit`?null:i===`font-size`?qa(n,o):i===`icon`&&(n[0]===`burgIcons`||n[0]===`markets`)?lo(fo(o)??``):o}};return t(e,[],!1),$a(e),e}function $a(e){let t=(e,n)=>{if(typeof e==`object`&&e)for(let[r,i]of Object.entries(e))typeof i==`object`?t(i,r===`attrs`||r===`options`):n&&typeof i==`string`&&Da.has(r)&&(e[r]=jn(i))};t(e,!1)}function eo(e){return Object.keys(e).some(e=>e.startsWith(`#`))}function to(e){return typeof e==`object`&&!!e&&`map`in e}function no(e,t={}){let n=t.onUnknown??`throw`,r=structuredClone(G.defaults);for(let[t,i]of Object.entries(e)){let e=Sa[t]??t,a=Pa(e);if(!a){Fa(n,`unknown legacy selector "${e}"`);continue}if(a.kind){if(a.kind===`burg`||a.kind===`anchor`){let e=a.path[2],t=r.burgIcons.groups,n=t[e]??structuredClone(t.town??Object.values(t)[0]);a.kind===`burg`?n.groups.icons=oo(i):n.groups.anchors=so(i),t[e]=n;continue}let t=Ie(r,a.path.slice(0,-1));if(!t){Fa(n,`unknown legacy selector "${e}"`);continue}let o=a.kind===`label`?ro:a.kind===`lake`?mo:po;t[a.path.at(-1)]=o(i);continue}let o=Ie(r,a.path);o?Ia(o,i,a,e,n):Fa(n,`unknown legacy selector "${e}"`)}return G.parse(Qa(r))}function ro(e){let t=e,n=J(t.opacity,1);return{attrs:{opacity:n===0?1:n,fill:Y(t.fill,`#3e3e4b`),"fill-opacity":J(t[`fill-opacity`],null),stroke:Y(t.stroke,`#3a3a3a`),"stroke-opacity":J(t[`stroke-opacity`],null),"stroke-width":J(t[`stroke-width`],0)??0,"stroke-dasharray":Y(t[`stroke-dasharray`],null),"stroke-linecap":Co(t[`stroke-linecap`],yo),"stroke-linejoin":Co(t[`stroke-linejoin`],bo),"letter-spacing":J(t[`letter-spacing`],0),"font-size":Y(t[`data-size`],null)??Y(t[`font-size`],`18%`)??`18%`,"font-family":Y(t[`font-family`],`Almendra SC`)??`Almendra SC`,"font-style":Co(t[`font-style`],xo),"font-weight":Co(J(t[`font-weight`],null),m),"text-decoration":Co(t[`text-decoration`],So),style:io(t),filter:Y(t.filter,null)}}}function io(e){let t=vo(e[`data-dx`],0),n=vo(e[`data-dy`],0),r=t||n?`transform: translate(${t}em, ${n}em)`:``;return ao([Y(e.style,null),r].filter(Boolean).join(`; `))}function ao(e){return(e||``).split(`;`).map(e=>e.trim()).filter(e=>e&&!/^display\s*:/.test(e)).join(`; `)||null}function oo(e){let t=e??{};return{attrs:{opacity:J(t.opacity,null),fill:Y(t.fill,null),"fill-opacity":J(t[`fill-opacity`],null),stroke:Y(t.stroke,null),"stroke-opacity":J(t[`stroke-opacity`],null),"stroke-width":J(t[`stroke-width`],null),"stroke-dasharray":Y(t[`stroke-dasharray`],null),"stroke-linecap":Co(t[`stroke-linecap`],yo),"stroke-linejoin":Co(t[`stroke-linejoin`],bo),filter:Y(t.filter,null)},options:{size:vo(t[`font-size`],vo(t.size,1)),icon:lo(fo(Y(t[`data-icon`],null))??`burgs-atlas-circle`)}}}function so(e){let t=oo(e);return t.options.icon===`burgs-atlas-circle`&&(t.options.icon=`ports-anchor`),t}function co(e){if(me.fileOf(e))return!0;let t=me.setForId(e);return(t?me.get(t).aliases?.(me.files(t))??[]:[]).some(({name:n})=>me.symbolId(t,n)===e)}function lo(e){let t=e.trim(),n=t.startsWith(`#`)?t.slice(1):t;return xe.glyphText(n)!==null||xe.kind(n)===`custom`||co(n)?n:xe.glyph(t)}function uo(e){let t=new Map;for(let n of e){let e=n.icon;if(!e)continue;if(!Yn(e)){n.icon=lo(e);continue}let r=t.get(e);r||(r=ke.add({kind:`image`,content:e,viewBox:Se}).id,t.set(e,r)),n.icon=r}}function fo(e){let t=e?.match(/^#icon-(.+)$/)?.[1];return t?t===`anchor`||t===`harbor`?`ports-${t}`:t.startsWith(`watabou-`)||t.startsWith(`illustrated-`)?`burgs-${t}`:`burgs-atlas-${t}`:e}function po(e){let t=e;return{attrs:{opacity:J(t.opacity,null),stroke:Y(t.stroke,null),"stroke-opacity":J(t[`stroke-opacity`],null),"stroke-width":J(t[`stroke-width`],null),"stroke-dasharray":Y(t[`stroke-dasharray`],null),"stroke-linecap":Co(t[`stroke-linecap`],yo),"stroke-linejoin":Co(t[`stroke-linejoin`],bo),filter:Y(t.filter,null),mask:Co(t.mask,[`url(#land)`,`url(#water)`])}}}function mo(e,t=G.defaults.lakes.groups.freshwater){let n=structuredClone(t),r=n.attrs;for(let[t,n]of Object.entries(e))t in r&&(r[t]=To(t,n));return n}function ho(e,t){return mo(Va(e,Object.keys((t??G.defaults.lakes.groups.freshwater).attrs),[]),t)}function go(e){let t=Kn;for(let n of[...e,`attrs`])t=_o(t)?.shape?.[n];let n=_o(t)?.shape;return n?Object.keys(n).filter(e=>n[e].safeParse(null).success):[]}var _o=e=>typeof e==`object`&&e?e:void 0;function vo(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function J(e,t){return e===void 0?t:e===null?null:vo(e,0)}function Y(e,t){return e===void 0||e===``?t:e===null?null:String(e)}var yo=Object.keys(se),bo=Object.keys(fe),xo=Object.keys(c),So=Object.keys(je);function Co(e,t){return t.includes(e)?e:null}function wo(e){return e===`null`?null:e}function To(e,t){return[`stroke-dasharray`,`font-size`].includes(e)&&typeof t==`number`?String(t):wo(t)}function Eo(e){let t=t=>{let n=Number(e.get(t));return Number.isFinite(n)&&n>0?n:void 0};return{width:t(`width`),height:t(`height`)}}var Do={};function Oo(e){Object.assign(Do,e)}function ko(e=options.app.ui.assistant===`show`){let t=L(`assistantBubble`);t&&(t.style.display=e?`flex`:`none`)}function Ao(e){let t=L(`assistantBubble`);t?.classList.toggle(`open`,e),t?.setAttribute(`aria-expanded`,String(e))}var jo=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/,Mo=()=>new URL(window.location.href).searchParams;async function No(){let e=Mo(),t=Eo(e),n=e.get(`maplink`);if(n){if(W.warn(`Load map from URL`),jo.test(n)){await U.Load.loadMapFromURL(n,!0);return}U.Load.showUploadErrorMessage(N(`Map link is not a valid URL`),n)}if(e.get(`seed`))W.warn(`Generate map for seed`,e.get(`seed`)),await Po(t);else{if(options.app.onLoad===`lastSaved`)try{let e=await U.BrowserSaves.latest(),t=e&&await U.BrowserSaves.read(e.id);if(t){W.warn(`Loading last stored map`),await U.Load.uploadMap(t);return}}catch(e){W.error(e)}W.warn(`Generate random map`),await Po(t)}}async function Po(e){await k.StylePresetsEditor.applyOnLoad();let t=await Do.generate(e);Do.applyLayersPreset(),await P.loadIcons(),P.drawAll(),t&&Bt(),$t(),Fo(),ko()}function Fo(){let e=Mo();if(Do.applyURLLayers(e),e.get(`from`)===`MFCG`&&document.referrer){let t=e.get(`seed`)??``;if(t.length===13)e.set(`burg`,t.slice(-4));else{Io(e);return}}let t=e.get(`scale`),n=e.get(`cell`),r=e.get(`burg`);if(!t&&!n&&!r)return;let i=+(t??0)||8;if(n){let[e,t]=pack.cells.p[+n];tr(e,t,i,1600)}else if(r){let e=Number.isNaN(+r)?pack.burgs.find(e=>e.name===r):pack.burgs[+r];e&&tr(e.x,e.y,i,1600)}else tr(+(e.get(`x`)??0)||options.map.graph.width/2,+(e.get(`y`)??0)||options.map.graph.height/2,i,1600)}function Io(e){let{cells:t}=pack,n=pack.burgs;if(n.length<2)return void W.error(`Cannot select a burg for MFCG`);let r=+(e.get(`size`)??0),i=+(e.get(`coast`)??0),a=+(e.get(`port`)??0),o=+(e.get(`river`)??0),s=(e,r,i)=>r&&i?n.filter(e=>e.port&&t.r[e.cell]):!r&&e&&i?n.filter(e=>!e.port&&t.t[e.cell]===1&&t.r[e.cell]):!e&&!i?n.filter(e=>t.t[e.cell]!==1&&!t.r[e.cell]):!e&&i?n.filter(e=>t.t[e.cell]!==1&&t.r[e.cell]):e&&i?n.filter(e=>t.t[e.cell]===1&&t.r[e.cell]):[],c=s(i,a,o);c.length||(c=s(i,!a,!o)),c.length||(c=s(!i,0,!o)),c.length||(c=[n[1]]);let l=e=>Math.abs((e.population??0)-r),u=dr(c,(e,t)=>l(e)-l(t)),d=u===void 0?0:c[u].i;if(!d)return void W.error(`Cannot select a burg for MFCG`);let f=n[d];for(let[e,t]of new URL(document.referrer).searchParams)e===`name`?f.name=t:e===`size`?f.population=+t:e===`seed`?f.MFCG=t:e===`shantytown`?f.shanty=+t:f[e]=+t;let p=e.get(`name`);p&&p!==`null`&&(f.name=p);let m=z(`#labels [data-label-type='burg'][data-id='${d}']`);m.empty()||m.text(f.name??``).classed(`drag`,!0).on(`mouseover`,function(){z(this).classed(`drag`,!1),m.on(`mouseover`,null)}),tr(f.x,f.y,8,1600),H(N(`Here stands the glorious city of {{burg}}`,{burg:f.name}),!0,`success`,15e3)}function Lo(){let e=!document.querySelectorAll(`i.icon-lock`).length,t=`?seed=${R(`seedInput`).value}&width=${options.map.graph.width}&height=${options.map.graph.height}${e?`&options=default`:``}`;navigator.clipboard.writeText(location.host+location.pathname+t).then(()=>H(N(`Map URL is copied to clipboard`),!1,`success`,3e3)).catch(e=>H(N(`Could not copy URL: {{error}}`,{error:String(e)}),!1,`error`,5e3))}var Ro=e=>{let{parentNode:t,host:n,defaultView:r}=e,i=t||n||r;return i?[e,...Ro(i)]:[e]};function zo(e){let t=e.currentTarget;if(!t||!pack.cells?.p)return;let n=Dt(e,t),r=B.findCell(n[0],n[1]);if(r===void 0)return;Vo(e);let i=vn.findCell(n[0],n[1]);L(`tooltip`)?.dataset.main?Wt():Uo(n,e,r,i)}var Bo=null;function Vo(e){if(L(`notesEditor`))return;let t=Ue.resolveTarget(e.target instanceof Element?e.target:null),n=t&&Ue.key(t),r=t&&Bn.get(t);if(t&&r){if(Bo===n)return;Bo=n??null;let e=L(`notes`);e&&(e.style.display=`block`);let i=L(`notesHeader`);i&&(i.textContent=Ue.getName(t));let a=L(`notesBody`);a&&(a.innerHTML=r);return}if(options.app.notesPinned||L(`markerEditor`)||e.shiftKey)return;let i=L(`notes`);i&&(i.style.display=`none`);let a=L(`notesHeader`);a&&(a.innerHTML=``);let o=L(`notesBody`);o&&(o.innerHTML=``),Bo=null}function Ho(e){let[t,n]=_n(e,pack);return N(`Cell population: {{total}}; Rural: {{rural}}; Urban: {{urban}}`,{total:Je(t+n),rural:Je(t),urban:Je(n)})}function Uo(e,t,n,r){H(``);let i=t.target,a=t.composedPath?t.composedPath():Ro(i);if(!a[a.length-8])return;let o=a[a.length-7].id,s=pack.cells.h[n]>=20,c=Wo({group:o,target:i,event:t,path:a,cellId:n});c===void 0?Qo(e,n,r,s):H(c)}function X(e,t=N(`Click to edit`)){return options.map.viewOnly?e||void 0:e?j(e,t):t}function Wo({group:e,target:t,event:n,path:r,cellId:i}){let a=t.parentNode,o=t.closest(`[data-label-type='burg'][data-id], #burgIcons [data-id]`);if(o){let e=Number(o.dataset.id),t=pack.burgs[e];if(!t)return X();let n=Je((t.population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),r={burg:t.name,group:t.group,population:n},i=t.port?N(`{{burg}} {{group}} port`,r):N(`{{burg}} {{group}}`,r);return X(j(i,`${N(`Population`)}: ${n}`))}let s=t.closest(`#labels [data-label-type]`);if(s)return X(M(Go(s)));if(e===`armies`)return X(M(a.dataset.name??``));if(e===`emblems`&&t.tagName===`use`)return Ko(t,a,n);if(e===`rivers`){let e=Ue.resolveTarget(t);return X(M(e?Ue.getName(e):``))}if(e===`routes`){let e=Ue.resolveTarget(t);if(e&&Ue.get(e)){let t=Ue.getName(e);return X(t?M(t):void 0)}}else{if(e===`terrain`||e===`ice`)return X();if(e===`markers`)return X(void 0,N(`Click to edit the Marker. Hold Shift to not close the assosiated note`));if(e===`ruler`)return L(`measurersEditor`)?N(`Drag the measurer or its points to edit`):N(`Measurers Editor`);if(e===`markets`)return qo(t)??``;if(e===`goods`)return Zo(t,i)??``;if(e===`lakes`&&pack.cells.h[i]<20){let e=pack.features[Number(t.dataset.f)],n=e?.name?[M(e.name)]:[],r=e?.subtype||`lake`;return X(j(...n,We[r]??r))}if(e===`zones`){let e=Number(r[r.length-8].dataset.id);return pack.zones.find(t=>t.i===e)?.name}if(e===`journeys`){let e=t.id?.match(/^segment(\d+)_(\d+)$/);if(e){let t=pack.journeys?.find(t=>t.i===+e[1]),n=t?.segments?.find(t=>t.i===+e[2]);if(t&&n){let e=M(`${t.name}: ${n.name}`);return X(n.note?j(e,`“${M(n.note)}”`):e)}}return X()}}}function Go(e){let t=e.querySelectorAll(`tspan`);return(t.length?Array.from(t,e=>e.textContent??``).join(` `):e.textContent??``).replaceAll(`|`,` `).trim()}function Ko(e,t,n){let[r,i]=t.id===`burgEmblems`?[pack.burgs,`burg`]:t.id===`provinceEmblems`?[pack.provinces,`province`]:[pack.states,`state`],a=r[Number(e.dataset.i)];n.shiftKey&&lr(i,a),z(e).raise(),z(t).raise();let o=`fullName`in a&&a.fullName||a.name,s=N(i===`burg`?`{{name}} burg emblem`:i===`province`?`{{name}} province emblem`:`{{name}} state emblem`,{name:o});return X(j(s,N(`Hold Shift to show associated area or place`)))}function qo(e){let t=e.closest(`[data-id]`);if(!t)return;let n=Oe.get(Number(t.dataset.id));if(n)return X(N(`{{burg}} market`,{burg:Oe.getName(n)}),N(`Click to view`))}function Jo(e,t=(e,t)=>`${t}`){return[...e].flatMap(([e,t])=>{let n=x.get(+e);return n&&t>0&&x.isDisplayed(n)?[{good:n,units:t,worth:t*n.value}]:[]}).sort((e,t)=>t.worth-e.worth).map(({good:e,units:n,worth:r})=>({good:e,worth:r,badge:Yo(e,t(e,n))}))}function Yo(e,t){return`<svg width="1.2em" height="1.2em" style="vertical-align: middle; margin: 0 0.1em 0 0.3em">${vt(e)}</svg>${t}`}function Xo(e,t){let n=e.dataset.cells?.split(`,`).map(Number)??[],r=Math.min(Math.max(0,n.indexOf(t)),n.length-2),i=n.length>1?_t.get(n[r],n[r+1]):void 0;if(!i)return;let a=Jo(i.goods,(e,t)=>{let n=A(t,+(t<10));return e.unit?n===1?`${n} ${e.unit}`:`${n} ${e.unit}s`:`${n}`}),o=a.slice(0,5).map(({badge:e})=>e);a.length>5&&o.push(`…`);let s=o.join(` `);return i.water?N(`By water a day: {{- goods}}`,{goods:s}):N(`By land a day: {{- goods}}`,{goods:s})}function Zo(e,t){if(e.closest(`#goodsTraffic`))return Xo(e,t);let n=e.closest(`#goodsIcons [data-i]`);if(n){let e=x.get(Number(n.dataset.i));if(!e)return;let t=dn.ofCell(Number(n.dataset.cell))[e.i]||0;return N(`Deposit production: {{- production}}`,{production:Yo(e,`${t}`)})}if(e.closest(`#goodsCells`)){let e=Jo(Object.entries(dn.ofCell(t))).map(({badge:e})=>e).join(` `);return N(`Cell rural production: {{- production}}`,{production:e})}if(e.closest(`#goodsBurgs`)){let t=e.closest(`[data-id]`),n=t&&pack.burgs[Number(t.dataset.id)];if(!n||n.removed)return;z(t).raise();let r=e.closest(`[data-goods]`)?.dataset.goods?.split(`,`).map(Number),i=Jo(Object.entries(sn.getBurgProduction(n))),a=i.reduce((e,{worth:t})=>e+t,0)||1,o=i.filter(({good:e})=>!r||r.includes(e.i)).map(({badge:e,worth:t})=>{let n=t/a*100;return`${e} (${n<1?`<1`:A(n)}%)`}).join(` `);return X(N(`{{burg}} urban production: {{- production}}`,{burg:n.name,production:o}),N(`Click to view`))}}function Qo(e,t,n,r){let{cells:i}=pack;if(P.isOn(`precipitation`)&&r)return void H(N(`Annual Precipitation: {{value}}`,{value:yn(t,pack,grid)}));if(P.isOn(`population`))return void H(Ho(t));if(P.isOn(`temperature`))return void H(`${N(`Temperature`)}: ${bn(grid.cells.temp[n])}`);if(sr()&&i.development?.[t])H(cr(i.development[t]));else if(P.isOn(`biomes`)&&i.biome[t]){let e=i.biome[t];H(`${N(`Biome`)}: ${M(pack.biomes[e].name)}`)}else if(P.isOn(`religions`)&&i.religion[t]){let e=i.religion[t],n=pack.religions[e],r=n.name;if(n.type===`Cult`)return void H(`${N(`Cult`)}: ${M(r)}`);if(n.type===`Heresy`)return void H(`${N(`Heresy`)}: ${M(r)}`);if(n.type===`Folk`)return void H(`${N(`Folk religion`)}: ${M(r)}`);H(`${N(`Organized religion`)}: ${M(r)}`)}else if(i.state[t]&&(P.isOn(`provinces`)||P.isOn(`states`))){let e=i.state[t],n=i.province[t],r=n?`${pack.provinces[n].fullName}, `:``;H(r+pack.states[e].fullName)}else if(P.isOn(`cultures`)&&i.culture[t]){let e=i.culture[t],n=pack.cultures[e],r=n?.ancestry?.trim(),a=r?`${n.name} (${r})`:n?.name||``;H(`${N(`Culture`)}: ${M(a)}`)}else{if(P.isOn(`cells`))return void H(`${N(`Cell`)}: ${t} (${N(`Grid`)}: ${n})`);if(P.isOn(`heightmap`))return void H(`${N(`Height`)}: ${xn(e,pack,grid)}`)}}var $o=St(zo,100);function es(){ar(),z(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null).on(`click`,os).on(`contextmenu`,ss).on(`touchmove mousemove`,$o),z(`#legend`).on(`mousemove`,()=>H(j(N(`Drag to change the position`),N(`Click to hide the legend box`)))).on(`click`,ts).call(Kt().on(`start`,ot)),z(`#scaleBar`).on(`mousemove`,()=>H(N(`Units Editor`))).on(`click`,()=>k.UnitsEditor.open())}function ts(e){let t=at(e)?.dataset.legend;t&&mt.hide(t)}var ns={ice:e=>k.IceEditor.open(e),terrain:e=>k.ReliefEditor.open(e),goodsCells:()=>k.GoodsEditor.open(),goodsTraffic:()=>k.GoodsEditor.open()},rs={emblems:e=>k.EmblemsEditor.open(void 0,void 0,void 0,e),routes:e=>k.RouteEditor.open(e.id),rivers:e=>k.RiverEditor.open(e.id),journeys:(e,t)=>k.JourneyEditor.open(Number(t.id.replace(`journey`,``))),markers:e=>k.MarkersEditor.open(void 0,e),ruler:()=>k.MeasurersEditor.open(),goodsIcons:()=>k.GoodsEditor.open(),goodsBurgs:(e,t)=>k.BurgEconomyOverview.open(Number(t.dataset.id)),lakes:e=>k.LakesEditor.open(e),tradeAnimation:(e,t)=>k.TradeDetails.open(z(t).datum()),markets:(e,t)=>{e.classList.contains(`pin`)&&k.MarketOverview.open(Number(t.dataset.id))}},is={burgIcons:e=>k.BurgEditor.open(Number(e.dataset.id)),markers:e=>k.MarkersEditor.open(void 0,e),ruler:()=>k.MeasurersEditor.open(),armies:(e,t)=>k.RegimentEditor.open(`#${t.id}`)};function as(e){let t=e,n=t.parentElement,r=n?.parentElement,i=r?.parentElement,a=i?.parentElement;if(!n||!r||!i||!a)return!1;let o=t.closest(`#labels text[data-label-type]`);if(o){let e=Number(o.dataset.id),t=o.dataset.labelType;return t===`burg`?L(`burgEditor`)?.dataset.burgId===String(e)?k.LabelsEditor.open(t,e):k.BurgEditor.open(e):k.LabelsEditor.open(t,e),!0}let s=ns[n.id]||rs[r.id]||is[i.id];return s?.(t,n),!!s}function os(e){e?.target&&!options.map.viewOnly&&as(e.target)}function ss(e){e.shiftKey||options.app.mode||options.map.viewOnly||(e.preventDefault(),k.ContextMenu.open(e))}async function cs(){if(ma(),Xn(),Rr(),Un(),w.restore(),await w.fromIndexedDB(),uo(options.map.military.units),dc(),Vc(),Hn(options.map.graph.width,options.map.graph.height),es(),!Gr())try{await No()}finally{Mr()}_a()}async function ls(e){try{let{seed:t,graph:n,width:r,height:i,points:a,jitter:o}=e||{};return w.setGraphSize(r,i),Pr(t),w.randomize(),xe.syncCustom(),n&&(a!==void 0&&(options.map.graph.points=a),o!==void 0&&(options.map.graph.jitter=o),options.map.graph.sampling=n.sampling),en(),await Xi.run({graph:n}),ta.sync(),w.persist(),dc(),er(),!0}catch(e){return W.error(e),Gt(),V.message({message:`${N(`An error has occurred on map generation. Please retry.`)}<br>${N(`If error is critical, clear the stored data and try again.`)}
      <p id="errorBox">${wt(e)}</p>`,title:N(`Generation error`),width:`32em`,buttons:[{label:N(`Cleanup data`),onClick:()=>(qt(),!1)},{label:N(`Regenerate`),onClick:()=>{us(`generation error`)}},{label:N(`Ignore`)}]}),!1}}var us=St(async e=>{let t=typeof e==`string`?e:`user request`;W.warn(`Generate new random map: ${t}`);let n=ge(options.generation.graph.density)>1e4;n&&jr(),V.closeAll(`#worldConfigurator, #options3d`,{minimized:!0}),options.app.mode=null,await u.loadAll(),Zn(1e3),ra();let r=await ls(typeof e==`string`?void 0:e);await P.loadIcons(),P.drawAll(),r&&Bt(),oa()&&k.View3d.redraw(),L(`worldConfigurator`)?.offsetParent&&k.WorldConfigurator.open(),$t(),n&&Mr(),Gt()},250);function ds(e){if(options.app.mode){H(N(`New map cannot be generated when edit mode is active, please exit the mode and retry`),!1,`error`);return}let t=Vt.at(-1);(t?(Date.now()-t.registeredAt)/6e4:0)<1?us(e):V.confirm({title:N(`Generate New Map`),message:`${N(`Are you sure you want to generate a new map?`)}<br>${N(`All unsaved changes made to the current map will be lost`)}`,confirm:N(`Generate`),onConfirm:()=>{V.closeAll(),us(e)}})}var fs=`advancedOptions`,ps={default:{label:N(`Default`),sampling:`square`,jitter:zt},organicHexes:{label:N(`Organic hexes`),sampling:`hexPointy`,jitter:.5},pointyHexBoard:{label:N(`Hex board (pointy)`),sampling:`hexPointy`,jitter:0},flatHexBoard:{label:N(`Hex board (flat)`),sampling:`hexFlat`,jitter:0},squareBoard:{label:N(`Square board`),sampling:`square`,jitter:0},isometricBoard:{label:N(`Isometric board`),sampling:`diamond`,jitter:0}};function ms({sampling:e,jitter:t}){return Object.entries(ps).find(([,n])=>n.sampling===e&&n.jitter===t)?.[0]??`custom`}var hs=({label:e,tip:t,control:n,icon:r=``})=>`
  <tr data-tip="${t}">
    <td>${r}</td>
    <td>${e}</td>
    <td>${n}</td>
  </tr>`,gs=(...e)=>`<div class="inline">${e.join(``)}</div>`,_s=e=>`<i data-locked="0" id="lock_${e}" class="icon-lock-open"></i>`,vs=(e,t)=>`<slider-input id="${e}" data-option="${e}" ${t}></slider-input>`,ys=(e,t,n=!1)=>`<option value="${e}" ${n?`disabled`:``}>${t}</option>`,bs=()=>Object.entries(ps).map(([e,{label:t}])=>ys(e,t)).join(``)+ys(`custom`,N(`Custom`),!0),xs=()=>[hs({label:N(`Map size`),tip:N(`Coordinate extent of the next map, fixed for its life. The Viewport size in Options is only how much of it you see. For full-globe maps use aspect ratio 2:1`),icon:`<i data-tip="${N(`Reset to default`)}" id="restoreDefaultMapSize" class="icon-ccw"></i>`,control:gs(`<input id="mapWidthInput" data-option="mapWidth" type="number" min="240" />`,`<span>x</span>`,`<input id="mapHeightInput" data-option="mapHeight" type="number" min="135" />`)}),hs({label:N(`Lattice`),tip:N(`Ready-made sampling and jitter pairs. Regular boards need jitter 0`),control:`<select id="graphPreset" data-option="graphPreset">${bs()}</select>`}),hs({label:N(`Sampling`),tip:N(`The lattice the map cells are built on. Square with high jitter is the classic natural look`),control:`<select id="sampling" data-option="sampling">${At.map(e=>ys(e,h[e])).join(``)}</select>`}),hs({label:N(`Jitter`),tip:N(`How far cell centers move off the lattice. 0 keeps perfectly regular cells, higher values look more natural`),control:vs(`jitter`,`min="0" max="${Rt}" step="0.05"`)}),hs({label:N(`Provinces ratio`),tip:N(`Set what share of eligible burgs in each state will become province centers. Higher values create more provinces`),icon:_s(`provincesRatio`),control:vs(`provincesRatio`,`min="0" max="100"`)}),hs({label:N(`Size variety`),tip:N(`Define how much states and cultures can vary in size. Defines expansionism value`),icon:_s(`sizeVariety`),control:vs(`sizeVariety`,`min="0" max="10" step=".1"`)}),hs({label:N(`Growth rate`),tip:N(`Set the growth rate of states and cultures. Determines how much land stays neutral`),icon:_s(`growthRate`),control:vs(`growthRate`,`min=".1" max="2" step=".1"`)})].join(``),Ss=()=>[hs({label:N(`Autosave interval`),tip:N(`Set autosave interval in minutes. Set 0 to disable autosave. Map is saved to browser memory`),control:vs(`autosaveInterval`,`min="0" max="60" step="1"`)}),hs({label:N(`On load`),tip:N(`Set what Generator should do on load`),control:`
        <select id="onloadBehavior" data-option="onloadBehavior">
          ${ys(`random`,N(`Generate random map`))}
          ${ys(`lastSaved`,N(`Open last saved map`))}
        </select>`}),hs({label:N(`Speaker voice`),tip:N(`Select speech synthesis voice to pronounce generated names`),control:gs(`<select id="speakerVoice" data-option="speakerVoice"></select>`,`<span id="speakerTest" data-tip="${N(`Click to test the voice`)}" style="cursor: pointer">🔊</span>`)}),hs({label:N(`Emblem shape`),tip:N(`Select emblem shape. Can be changed individually in the Emblem Editor`),control:gs(`<select id="emblemShape" data-option="emblemShape">${Es()}</select>`,`<svg class="emblemShapePreview" viewBox="0 0 200 210"><path id="emblemShapeImage" /></svg>`)})].join(``),Cs={economy:{label:N(`Economy`),tip:N(`The Economy Overview shows every step of the burg's run: what it weighed before making each good, every market it could have bought from with the price at its door, and the goods that could cover each need. Recorded from the next production run, about three times slower`)},battle:{label:N(`Battles`),tip:N(`The battle plan shows what the simulation sees: the grid the troops move on and what each node is to them, the walls and gates, where every battalion is going and what it is at, and the state of the battle`)},temperature:{label:N(`Temperature`),tip:N(`Log sea temperatures by latitude to the console when the climate is generated`)},cloud:{label:N(`Cloud storage`),tip:N(`Log cloud storage responses to the console`)}},ws=()=>En.map(e=>hs({label:Cs[e].label,tip:Cs[e].tip,control:`<input id="debug_${e}" data-debug="${e}" class="checkbox" type="checkbox" /><label for="debug_${e}" class="checkbox-label"></label>`})).join(``),Ts=[[N(`Diversiform`),[[`culture`,N(`Culture-specific`)],[`random`,N(`Culture-random`)],[`state`,N(`State-specific`)]]],[N(`Basic`),[[`heater`,N(`Heater`)],[`spanish`,N(`Spanish`)],[`french`,N(`French`)]]],[N(`Regional`),[[`horsehead`,N(`Horsehead`)],[`horsehead2`,N(`Horsehead Edgy`)],[`polish`,N(`Polish`)],[`hessen`,N(`Hessen`)],[`swiss`,N(`Swiss`)]]],[N(`Historical`),[[`boeotian`,N(`Boeotian`)],[`roman`,N(`Roman`)],[`kite`,N(`Kite`)],[`oldFrench`,N(`Old French`)],[`renaissance`,N(`Renaissance`)],[`baroque`,N(`Baroque`)]]],[N(`Specific`),[[`targe`,N(`Targe`)],[`targe2`,`${N(`Targe`)} 2`],[`pavise`,N(`Pavise`)],[`wedged`,N(`Wedged`)],[`embowed`,N(`Embowed`)]]],[N(`Banner`),[[`flag`,N(`Flag`)],[`pennon`,N(`Pennon`)],[`guidon`,N(`Guidon`)],[`banner`,N(`Banner`)],[`dovetail`,N(`Dovetail`)],[`gonfalon`,N(`Gonfalon`)],[`pennant`,N(`Pennant`)]]],[N(`Simple`),[[`round`,N(`Round`)],[`oval`,N(`Oval`)],[`vesicaPiscis`,N(`Vesica Piscis`)],[`square`,N(`Square`)],[`diamond`,N(`Diamond`)],[`hexagon`,N(`Hexagon`)]]],[N(`Fantasy`),[1,2,3,4,5].map(e=>[`fantasy${e}`,`${N(`Fantasy`)} ${e}`])],[N(`Middle Earth`),[[`noldor`,N(`Noldor`)],[`gondor`,N(`Gondor`)],[`easterling`,N(`Easterling`)],[`erebor`,N(`Erebor`)],[`ironHills`,N(`Iron Hills`)],[`urukHai`,N(`UrukHai`)],[`moriaOrc`,N(`Moria Orc`)]]]];function Es(){return Ts.map(([e,t])=>`<optgroup label="${e}">${t.map(([e,t])=>ys(e,t)).join(``)}</optgroup>`).join(``)}function Ds(){let e=fs;return`
    <div id="${e}" class="dialog" style="display: none">
      <style>
        #${e} table { border-collapse: collapse; }
        #${e} th { text-align: left; font-style: italic; padding-top: 0.5em; }
        #${e} td:last-child { width: 13em; }
        #${e} td:last-child > *, #${e} .inline > :is(select, input) { width: 100%; }
        #${e} .inline { display: flex; align-items: center; gap: 0.3em; }
        #${e} slider-input input[type="range"] { flex: 1; }
        #${e} slider-input input[type="number"] { width: 3.5em; }
        #${e} i { cursor: pointer; }
      </style>
      <table>
        <tr><th colspan="3">${N(`Map settings (apply to new maps)`)}</th></tr>
        ${xs()}
        <tr><th colspan="3">${N(`Interface settings`)}</th></tr>
        ${Ss()}
        <tr data-tip="${N(`Diagnostics for checking how the generator works. They may change the view and record more, but never what is saved in the map file`)}"><th colspan="3">${N(`Debugging`)}</th></tr>
        ${ws()}
      </table>
    </div>`}function Os(){V.closeAll(`#${fs}, .stable`),V.open(fs,{title:N(`Advanced Options`),width:`auto`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},buttons:[{label:N(`New Map`),onClick:()=>ds()}],persistent:!0})}var ks={open:Os},As={quality:{shapeRendering:`geometricPrecision`,stateHalos:!0,viewportRedraw:`continuous`},balance:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`continuous`},speed:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`settled`}};function js(e){let t=Object.keys(e);for(let[n,r]of Object.entries(As))if(t.every(t=>r[t]===e[t]))return n;return`custom`}var Ms=new Set;function Ns(e){return Ms.add(e),()=>Ms.delete(e)}function Ps(e){Object.hasOwn(As,e)&&Is(t=>t.app.performance={...As[e]})}function Fs(e,t){Is(n=>n.app.performance[e]=t)}function Is(e){w.set(e),Ls();for(let e of Ms)e()}function Ls(){let{shapeRendering:e,stateHalos:t}=options.app.performance;L(`viewbox`)?.setAttribute(`shape-rendering`,e);let n=L(`statesHalo`);n&&(n.style.display=t?``:`none`,t&&pack.cells&&!n.childElementCount&&P.draw(`states`))}var Rs=`performanceSettings`,zs=As.balance,Bs=[{key:`shapeRendering`,label:N(`Shape rendering`),tip:N(`SVG shape-rendering hint for the map. Crisp edges drops anti-aliasing. Chromium-based browsers rasterize on the GPU and ignore the hint for speed purposes, so it makes no difference there`),choices:[{value:`geometricPrecision`,label:N(`Geometric precision`)},{value:`auto`,label:N(`Auto`)},{value:`optimizeSpeed`,label:N(`Optimize speed`)},{value:`crispEdges`,label:N(`Crisp edges`)}]},{key:`stateHalos`,label:N(`State halos`),tip:N(`Blurred glow along state borders. It is an SVG blur filter, which is costly on big maps`),choices:[{value:`true`,label:N(`Shown`)},{value:`false`,label:N(`Hidden`)}]},{key:`viewportRedraw`,label:N(`Redraw on zoom`),tip:N(`When labels, icons and relief are redrawn and text re-sized during a zoom or pan. 'After zoom' does it once per gesture: faster on big maps, but new content appears all at once`),choices:[{value:`continuous`,label:N(`While zooming`)},{value:`settled`,label:N(`After zoom`)}]}],Vs={quality:N(`Quality`),balance:N(`Balance`,{context:`preset`}),speed:N(`Speed`),custom:N(`Custom`)};function Hs(){V.closeAll(`#${Rs}, .stable`),Us();let e=Ns(Gs);V.open(Rs,{title:N(`Performance Settings`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:()=>{e(),V.destroy(Rs)}})}function Us(){V.destroy(Rs),R(`dialogs`).insertAdjacentHTML(`beforeend`,qs());for(let{key:e}of Bs){let t=R(`${Rs}_${e}`);t.addEventListener(`change`,()=>Ws(e,t.value)),R(`${Rs}_${e}Reset`).addEventListener(`click`,()=>Ws(e,String(zs[e])))}}function Ws(e,t){e===`stateHalos`?Fs(e,t===`true`):Fs(e,t)}function Gs(){let e=options.app.performance;for(let{key:t}of Bs)R(`${Rs}_${t}`).value=String(e[t]);R(`${Rs}Preset`).textContent=Ks()}var Ks=()=>Vs[js(options.app.performance)];function qs(){let e=options.app.performance,t=Bs.map(({key:t,label:n,tip:r,choices:i})=>{let a=String(e[t]);return`
      <tr data-tip="${r}">
        <td>${n}</td>
        <td><select id="${Rs}_${t}" style="width: 100%">${i.map(e=>`<option value="${e.value}" ${e.value===a?`selected`:``}>${e.label}</option>`).join(``)}</select></td>
        <td>
          <button id="${Rs}_${t}Reset" data-tip="${N(`Reset to the Balance preset value`)}"
            style="font-size: .85em; padding: 1px 5px; margin-left: .3em">↺</button>
        </td>
      </tr>`}).join(``);return`
    <div id="${Rs}" class="dialog" style="display: none">
      <p data-tip="${N(`The preset on the Options tab these settings amount to`)}" style="margin: 0 0 .5em">
        ${N(`Preset`)}: <b id="${Rs}Preset">${Ks()}</b>
      </p>
      <table style="border-collapse: collapse; width: 100%">
        <tbody>${t}</tbody>
      </table>
    </div>`}var Js={open:Hs},Ys={"africa-centric":{id:0,name:N(`Africa Centric`)},arabia:{id:1,name:N(`Arabia`)},atlantics:{id:2,name:N(`Atlantics`)},britain:{id:3,name:N(`Britain`)},caribbean:{id:4,name:N(`Caribbean`)},"east-asia":{id:5,name:N(`East Asia`)},eurasia:{id:6,name:N(`Eurasia`)},europe:{id:7,name:N(`Europe`)},"europe-accented":{id:8,name:N(`Europe Accented`)},"europe-and-central-asia":{id:9,name:N(`Europe and Central Asia`)},"europe-central":{id:10,name:N(`Europe Central`)},"europe-north":{id:11,name:N(`Europe North`)},greenland:{id:12,name:N(`Greenland`)},hellenica:{id:13,name:N(`Hellenica`)},iceland:{id:14,name:N(`Iceland`)},"indian-ocean":{id:15,name:N(`Indian Ocean`)},"mediterranean-sea":{id:16,name:N(`Mediterranean Sea`)},"middle-east":{id:17,name:N(`Middle East`)},"north-america":{id:18,name:N(`North America`)},"us-centric":{id:19,name:N(`US-centric`)},"us-mainland":{id:20,name:N(`US Mainland`)},world:{id:21,name:N(`World`,{context:`heightmap`})},"world-from-pacific":{id:22,name:N(`World from Pacific`)}},Xs=N(`Click to lock the option and always use the current value on new map generation`),Zs=N(`Click to unlock the option and allow it to be randomized on new map generation`),Qs=e=>e.dataset.ids?e.dataset.ids.split(`,`):[e.id.slice(5)];function $s(e,t){for(let n of e.querySelectorAll(`[data-locked]`)){let e=Qs(n);n.addEventListener(`mouseover`,e=>{e.stopPropagation(),H(n.className===`icon-lock`?Zs:Xs)}),n.addEventListener(`click`,()=>{let r=n.className!==`icon-lock`;for(let n of e)r?O.set(n,t(n)):O.clear(n)})}ec()}function ec(){let e=O.all();for(let t of document.querySelectorAll(`[data-locked]`)){let n=Qs(t).some(t=>Object.hasOwn(e,t));t.dataset.locked=n?`1`:`0`,t.className=n?`icon-lock`:`icon-lock-open`}}O.subscribe(ec);var tc={mapWidth:{read:e=>e.generation.graph.width,update:yc,pin:`mapWidth`,event:`change`},mapHeight:{read:e=>e.generation.graph.height,update:yc,pin:`mapHeight`,event:`change`},seed:{read:e=>e.map.seed,update:Fr,event:`change`},graphPreset:{read:e=>ms(e.generation.graph),update:xc},sampling:Z({read:e=>e.generation.graph.sampling,write:(e,t)=>e.generation.graph.sampling=t,parse:e=>e,effect:()=>uc(`graphPreset`)}),jitter:Z({read:e=>e.generation.graph.jitter,write:(e,t)=>e.generation.graph.jitter=t,parse:Number,effect:()=>uc(`graphPreset`)}),points:Z({read:e=>e.generation.graph.density,write:(e,t)=>e.generation.graph.density=t,parse:Number,pin:`points`,effect:mc}),template:Z({read:e=>e.generation.template,write:(e,t)=>e.generation.template=t,parse:String,pin:`template`}),resolveDepressionsSteps:Z({read:e=>e.generation.resolveDepressionsSteps,write:(e,t)=>e.generation.resolveDepressionsSteps=t,parse:Number,pin:`resolveDepressionsSteps`}),lakeElevationLimit:Z({read:e=>e.generation.lakeElevationLimit,write:(e,t)=>e.generation.lakeElevationLimit=t,parse:Number,pin:`lakeElevationLimit`,effect:()=>options.app.mode===`heightmap`&&k.HeightmapEditor.redrawDrainage()}),cultures:Z({read:e=>e.generation.cultures.limit,write:(e,t)=>e.generation.cultures.limit=t,parse:Number,pin:`cultures`,effect:hc}),culturesSet:Z({read:e=>e.generation.cultures.set,write:(e,t)=>{e.generation.cultures.set=t,w.capCultures()},parse:String,pin:`culturesSet`,effect:hc}),namesMode:Z({read:e=>e.map.names.mode,write:(e,t)=>e.map.names.mode=t,parse:e=>e}),statesNumber:Z({read:e=>e.generation.states.limit,write:(e,t)=>e.generation.states.limit=t,parse:Number,pin:`statesNumber`}),provincesRatio:Z({read:e=>e.generation.provinces.ratio,write:(e,t)=>e.generation.provinces.ratio=t,parse:Number,pin:`provincesRatio`}),religionsNumber:Z({read:e=>e.generation.religions.limit,write:(e,t)=>e.generation.religions.limit=t,parse:Number,pin:`religionsNumber`}),manors:Z({read:e=>e.generation.burgs.limit,write:(e,t)=>e.generation.burgs.limit=t,parse:Number,pin:`manors`,effect:pc}),sizeVariety:Z({read:e=>e.generation.states.sizeVariety,write:(e,t)=>e.generation.states.sizeVariety=e.generation.cultures.sizeVariety=t,parse:Number,pin:`sizeVariety`}),growthRate:Z({read:e=>e.generation.states.growthRate,write:(e,t)=>e.generation.states.growthRate=e.generation.cultures.growthRate=t,parse:Number,pin:`growthRate`}),uiSize:Z({read:e=>e.app.ui.size,write:(e,t)=>e.app.ui.size=t,parse:Number,effect:wc,event:`change`}),tooltipSize:Z({read:e=>e.app.ui.tooltipSize,write:(e,t)=>e.app.ui.tooltipSize=t,parse:Number,effect:Ec}),azgaarAssistant:Z({read:e=>e.app.ui.assistant,write:(e,t)=>e.app.ui.assistant=t,parse:e=>e===`hide`?`hide`:`show`,effect:e=>ko(e===`show`)}),speakerVoice:Z({read:e=>e.app.ui.speakerVoice||null,write:(e,t)=>e.app.ui.speakerVoice=t,parse:String}),emblemShape:Z({read:e=>e.app.emblems.shape,write:(e,t)=>e.app.emblems.shape=t,parse:String,effect:Cc}),performancePreset:{read:e=>js(e.app.performance),update:Ps},onloadBehavior:Z({read:e=>e.app.onLoad,write:(e,t)=>e.app.onLoad=t,parse:e=>e===`lastSaved`?`lastSaved`:`random`}),autosaveInterval:Z({read:e=>e.app.autosave.interval,write:(e,t)=>e.app.autosave.interval=t,parse:Number}),viewportWidth:{read:()=>Vn.width,update:Mc,event:`change`},viewportHeight:{read:()=>Vn.height,update:Mc,event:`change`},zoomExtentMin:{read:e=>e.app.zoomExtent.min,update:jc,event:`change`},zoomExtentMax:{read:e=>e.app.zoomExtent.max,update:jc,event:`change`},themeHue:{read:e=>I(e.app.ui.themeColor).h,update:kc},themeColor:{read:e=>e.app.ui.themeColor,update:e=>Dc(e,options.app.ui.transparency)},transparency:{read:e=>e.app.ui.transparency,update:e=>Dc(options.app.ui.themeColor,+e)}};function Z(e){let{read:t,write:n,parse:r,pin:i,effect:a,event:o}=e;return{read:t,pin:i,event:o,update(e){let t=r(e);w.set(e=>n(e,t)),i&&O.set(i,t),a?.(t)}}}var nc=new Intl.Collator,rc=Object.entries(Ze).sort(([e,t],[n,r])=>e===`en`?-1:n===`en`?1:nc.compare(t,r)),ic=`
  <p data-tip="${N(`Settings for the next map. Generate a new map to apply them`)}">
    ${N(`Map settings (apply to new maps)`)}:
  </p>
  <table>
    <tr
      data-tip="${N(`Map seed number. Press 'Enter' to apply. A seed reproduces the same map only if the map size and the settings are the same`)}"
    >
      <td>
        <i
          data-tip="${N(`Show seed history to apply a previous seed`)}"
          id="optionsMapHistory"
          class="icon-hourglass-1"
        ></i>
      </td>
      <td>${N(`Map seed`)}</td>
      <td>
        <input id="seedInput" data-option="seed" class="long" type="number" min="1" max="999999999" step="1" />
      </td>
      <td>
        <i
          data-tip="${N(`Copy map seed as URL. It will produce the same map only if options are default or the same`)}"
          id="optionsCopySeed"
          class="icon-docs"
        ></i>
      </td>
    </tr>
    <tr
      data-tip="${N(`Set number of points to be used for graph generation. Highly affects performance. 10K is the only recommended value`)}"
    >
      <td>
        <i data-locked="0" id="lock_points" class="icon-lock-open"></i>
      </td>
      <td>${N(`Points number`)}</td>
      <td>
        <input
          id="pointsInput"
          data-option="points"
          type="range"
          min="1"
          max="13"
          value="4"
          data-cells="10000"
        />
      </td>
      <td>
        <output id="pointsOutputFormatted" data-option-output="points" style="color: #053305">10K</output>
      </td>
    </tr>
    <tr data-tip="${N(`Select template or precreated heightmap to be used on generation`)}">
      <td>
        <i data-locked="0" id="lock_template" class="icon-lock-open"></i>
      </td>
      <td>${N(`Heightmap`)}</td>
      <td id="templateInputContainer" class="pointer">
        <select id="templateInput" data-option="template" style="pointer-events: none"></select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${N(`Define how many Cultures should be generated`)}">
      <td>
        <i data-locked="0" id="lock_cultures" class="icon-lock-open"></i>
      </td>
      <td>${N(`Cultures number`)}</td>
      <td>
        <input id="culturesInput" data-option="cultures" type="range" min="1" />
      </td>
      <td>
        <input id="culturesOutput" data-option="cultures" type="number" min="1" />
      </td>
    </tr>
    <tr data-tip="${N(`Select a set of cultures to be used for names and cultures generation`)}">
      <td>
        <i data-locked="0" id="lock_culturesSet" class="icon-lock-open"></i>
      </td>
      <td>${N(`Cultures set`)}</td>
      <td>
        <select id="culturesSet" data-option="culturesSet">
          <option value="world" data-max="32" selected>${N(`All-world`)}</option>
          <option value="european" data-max="21">${N(`European`)}</option>
          <option value="oriental" data-max="17">${N(`Oriental`)}</option>
          <option value="english" data-max="10">${N(`English`)}</option>
          <option value="antique" data-max="10">${N(`Antique`)}</option>
          <option value="highFantasy" data-max="20">${N(`High Fantasy`)}</option>
          <option value="darkFantasy" data-max="18">${N(`Dark Fantasy`)}</option>
          <option value="random" data-max="100">${N(`Random`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${N(`How places are named: with meanings, or plain names generated or picked from the name base lists`)}">
      <td></td>
      <td>${N(`Names`)}</td>
      <td>
        <select id="namesMode" data-option="namesMode">
          <option value="semantic">${N(`Semantic`)}</option>
          <option value="chain">${N(`Generated`)}</option>
          <option value="pick">${N(`Picked`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${N(`Define how many states and capitals should be generated`)}">
      <td>
        <i data-locked="0" id="lock_statesNumber" class="icon-lock-open"></i>
      </td>
      <td>${N(`States number`)}</td>
      <td colspan="2">
        <slider-input id="statesNumber" data-option="statesNumber" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${N(`Define a number of non-capital settlements to be placed (if enough suitable land exists)`)}">
      <td>
        <i data-locked="0" id="lock_manors" class="icon-lock-open"></i>
      </td>
      <td>${N(`Number of burgs`)}</td>
      <td>
        <input id="manorsInput" data-option="manors" type="range" min="0" max="1000" step="1" value="1000" />
      </td>
      <td>
        <output id="manorsOutput" data-option-output="manors" value="auto"></output>
      </td>
    </tr>
    <tr
      data-tip="${N(`Define how many organized religions and cults should be generated. Cultures will have their own folk religions in any case`)}"
    >
      <td>
        <i data-locked="0" id="lock_religionsNumber" class="icon-lock-open"></i>
      </td>
      <td>${N(`Religions number`)}</td>
      <td colspan="2">
        <slider-input
          id="religionsNumber"
          data-option="religionsNumber"
          min="0"
          max="50"
          step="1"
        ></slider-input>
      </td>
    </tr>
  </table>
  <p data-tip="${N(`Interface preferences saved in this browser. Changes apply immediately`)}">
    ${N(`Interface settings`)}:
  </p>
  <table>
    <tr data-tip="${N(`Select the interface language. It applies after a reload`)}">
      <td></td>
      <td>${N(`Language`)}</td>
      <td>
        <select id="interfaceLanguage">
          ${rc.map(([e,t])=>`<option value="${e}" ${e===tt.language?`selected`:``}>${t}</option>`).join(``)}
        </select>
      </td>
      <td></td>
    </tr>
    <tr
      data-tip="${N(`Set user interface size. Please note browser zoom also affects interface size (Ctrl + or Ctrl - to change)`)}"
    >
      <td></td>
      <td>${N(`Interface size`)}</td>
      <td colspan="2">
        <slider-input id="uiSize" data-option="uiSize" min=".6" max="3" step=".1"></slider-input>
      </td>
    </tr>
    <tr data-tip="${N(`Set tooltip size`)}">
      <td></td>
      <td>${N(`Tooltip size`)}</td>
      <td colspan="2">
        <slider-input id="tooltipSize" data-option="tooltipSize" min="1" max="32" value="14"></slider-input>
      </td>
    </tr>
    <tr data-tip="${N(`Set theme hue for dialogs and tool windows`)}">
      <td>
        <i data-tip="${N(`Reset to default`)}" id="themeColorRestore" class="icon-ccw"></i>
      </td>
      <td>${N(`Theme color`)}</td>
      <td>
        <input id="themeHueInput" data-option="themeHue" type="range" min="0" max="359" />
      </td>
      <td>
        <input id="themeColorInput" data-option="themeColor" type="color" />
      </td>
    </tr>
    <tr data-tip="${N(`Set dialog and tool windows transparency`)}">
      <td></td>
      <td>${N(`Transparency`)}</td>
      <td colspan="2">
        <slider-input id="transparencyInput" data-option="transparency" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${N(`Rendering preset: visual quality traded for speed. Pick 'Speed' if the map feels slow`)}">
      <td></td>
      <td>${N(`Performance`)}</td>
      <td>
        <select id="performancePreset" data-option="performancePreset">
          <option value="quality">${N(`Quality`)}</option>
          <option value="balance" selected>${N(`Balance`,{context:`preset`})}</option>
          <option value="speed">${N(`Speed`)}</option>
          <option value="custom" disabled hidden>${N(`Custom`)}</option>
        </select>
      </td>
      <td>
        <i data-tip="${N(`Open the performance settings`)}" id="openPerformanceSettings" class="icon-cog"></i>
      </td>
    </tr>
    <tr data-tip="${N(`Toggle Azgaar Assistant (help bubble on the bottom right corner)`)}">
      <td></td>
      <td>${N(`Azgaar Assistant`)}</td>
      <td>
        <select id="azgaarAssistant" data-option="azgaarAssistant">
          <option value="show" selected>${N(`Show`)}</option>
          <option value="hide">${N(`Hide`)}</option>
        </select>
      </td>
    </tr>
    <tr
      data-tip="${N(`Size of the map window on screen. Independent of the map size: it is how much of the map you see at once. Set by hand it is remembered, until you fit it back to the window`)}"
    >
      <td>
        <i data-tip="${N(`Fit the viewport to the browser window`)}" id="viewportFit" class="icon-ccw"></i>
      </td>
      <td>${N(`Viewport size`)}</td>
      <td>
        <input id="viewportWidth" data-option="viewportWidth" class="paired" type="number" min="100" />
        <span>x</span>
        <input id="viewportHeight" data-option="viewportHeight" class="paired" type="number" min="100" />
        <span>px</span>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${N(`Set minimum and maximum possible zoom level`)}">
      <td>
        <i data-tip="${N(`Reset to default`)}" id="zoomExtentDefault" class="icon-ccw"></i>
      </td>
      <td>${N(`Zoom extent`)}</td>
      <td>
        <span data-tip="${N(`Minimum possible zoom level (should be > 0)`)}">${N(`min`)}</span>
        <input
          data-tip="${N(`Minimum possible zoom level (should be > 0)`)}"
          id="zoomExtentMin" data-option="zoomExtentMin"
          class="paired"
          type="number"
          min=".2"
          step=".1"
          max="20"
          value="1"
        />
        <span data-tip="${N(`Maximum possible zoom level (should be > 1)`)}">${N(`max`)}</span>
        <input
          data-tip="${N(`Maximum possible zoom level (should be > 1)`)}"
          id="zoomExtentMax" data-option="zoomExtentMax"
          class="paired"
          type="number"
          min="1"
          max="50"
          value="20"
        />
      </td>
      <td>
        <i
          data-tip="${N(`Allow dragging the map beyond the canvas borders`)}"
          id="translateExtent"
          data-on="0"
          class="icon-hand-paper-o"
        ></i>
      </td>
    </tr>
  </table>
  <p data-tip="${N(`Open the map configurators or reset all options`)}">${N(`Configure`)}:</p>
  <div style="display: flex; flex-wrap: wrap; gap: 0.3em; margin: 0.3em 0.3em 0">
    <button
      id="configureWorld"
      style="flex: 1; min-width: max-content"
      data-tip="${N(`Open the World Configurator to set the map position on the globe and the world climate`)}"
    >
      ${N(`Climate`)}
    </button>
    <button
      id="setupLore"
      style="flex: 1; min-width: max-content"
      data-tip="${N(`Click to name the map, date its calendar and describe the world`)}"
    >
      ${N(`Lore`)}
    </button>
    <button
      id="openAdvancedOptions"
      style="flex: 1; min-width: max-content"
      data-tip="${N(`Open advanced options: settings for experienced users`)}"
    >
      ${N(`Advanced`)}
    </button>
    <button
      id="optionsReset"
      style="flex: 1; min-width: max-content"
      data-tip="${N(`Click to restore default options and reload the page`)}"
    >
      ${N(`Reset`)}
    </button>
  </div>
`,ac=new WeakMap;R(`optionsContent`).innerHTML=ic,R(`dialogs`).insertAdjacentHTML(`beforeend`,Ds()),oc(),Lc(),Ns(()=>uc(`performancePreset`));function oc(){for(let e of[R(`options`),R(fs)])e.addEventListener(`input`,vc),e.addEventListener(`change`,vc);R(`interfaceLanguage`).addEventListener(`change`,e=>zc(e.target));let e=e=>{let t=e.target;t.id===`restoreDefaultMapSize`?bc():t.id===`configureWorld`?k.WorldConfigurator.open():t.id===`setupLore`?k.LoreEditor.open():t.id===`optionsMapHistory`?Ir():t.id===`optionsCopySeed`?Lo():t.id===`templateInputContainer`?k.HeightmapSelection.open():t.id===`viewportFit`?Nc():t.id===`zoomExtentDefault`?Pc():t.id===`translateExtent`?Ic(t):t.id===`openPerformanceSettings`?Js.open():t.id===`speakerTest`?Rc():t.id===`themeColorRestore`?Oc():t.id===`openAdvancedOptions`?ks.open():t.id===`optionsReset`&&Xt()};R(`optionsContent`).addEventListener(`click`,e),R(fs).addEventListener(`click`,e),R(fs).addEventListener(`change`,sc)}function sc(e){if(!e.target.dataset.debug)return;let t=En.filter(e=>L(`debug_${e}`)?.checked);w.set(e=>e.app.debug=t),w.persist(),W.setDebug(t)}function cc(){for(let e of En){let t=L(`debug_${e}`);t&&(t.checked=options.app.debug.includes(e))}}function lc(e){return document.querySelectorAll(`:is(#options, #${fs}) [data-option="${e}"]`)}function Q(e){let t=lc(e)[0];if(!t)throw Error(`Missing option control: ${e}`);return t}function uc(e,t){let n=tc[e].read(options);if(n!==null)for(let r of lc(e))r!==t&&(r.value=String(n),ac.delete(r))}function dc(){let e=lc(`template`)[0],t=options.generation.template;e&&t&&kt(e,t,Ae[t]?.name||Ys[t]?.name||t);for(let e of Object.keys(tc))uc(e);pc(),mc(),hc(),gc(),fc(),cc()}function fc(){let e=!!options.map.viewOnly;document.body.classList.toggle(`view-only`,e),e&&L(`layersTab`)?.click();let t=L(`saveButton`);t&&(t.disabled=e,t.dataset.tip=N(e?`The map is in view-only mode and cannot be saved`:`Save fully-functional map file`))}function pc(){let e=R(`options`).querySelector(`[data-option-output="manors"]`);e&&(e.value=Ge()?N(`Auto`):String(options.generation.burgs.limit))}function mc(){let{density:e}=options.generation.graph,t=ge(e),n=lc(`points`)[0];n&&(n.value=String(e),n.dataset.cells=String(t));let r=R(`options`).querySelector(`[data-option-output="points"]`);r&&(r.value=`${t/1e3}K`,r.style.color=we(t))}function hc(){let e=String(Ne[options.generation.cultures.set]?.max??0);for(let t of lc(`cultures`))t.max=e,t.value=String(options.generation.cultures.limit)}function gc(){let e=R(`options`).querySelector(`[data-option="pngResolution"]`);e&&(e.value=String(options.app.export.pngResolution))}function _c(e){return Object.values(tc).find(t=>t.pin===e)?.read(options)??void 0}function vc(e){let t=e.target,n=t.dataset.option;if(!n||!Object.hasOwn(tc,n))return;let r=tc[n];(r.event!==`change`||e.type===`change`)&&((e.type!==`change`||ac.get(t)!==t.value)&&(r.update(t.value),uc(n,t)),e.type===`input`?ac.set(t,t.value):(ac.delete(t),w.persist()))}function yc(){let e=e=>{let t=Q(e),n=Math.max(+t.value||0,+t.min||1);return t.value=String(n),n},t=e(`mapWidth`),n=e(`mapHeight`);if(w.set(e=>{e.generation.graph.width=t,e.generation.graph.height=n}),O.set(`mapWidth`,t),O.set(`mapHeight`,n),options.generation.graph.width>window.innerWidth||options.generation.graph.height>window.innerHeight){let e=`${window.innerWidth} x ${window.innerHeight}`;H(N(`Map size is larger than the window ({{size}}). It can affect performance`,{size:e}),!1,`warn`,4e3)}}function bc(){w.set(e=>{e.generation.graph.width=window.innerWidth,e.generation.graph.height=window.innerHeight}),O.clear(`mapWidth`),O.clear(`mapHeight`),dc()}function xc(e){let t=ps[e];t&&(w.set(e=>Object.assign(e.generation.graph,{sampling:t.sampling,jitter:t.jitter})),uc(`sampling`),uc(`jitter`))}function Sc(e){w.set(t=>t.generation.graph.density=e),mc()}function Cc(e){E.setShape(e);let t=R(`emblemShapeImage`),{shieldPaths:n}=yt,r=n[e];r?t.setAttribute(`d`,r):t.removeAttribute(`d`);let i=[`culture`,`state`,`random`].includes(e)?null:e;if(e===`random`)for(let e of pack.cultures)e.removed||(e.shield=Xr.getRandomShield());for(let e of pack.states){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||E.getShield(e.culture??0);t!==e.coa.shield&&(e.coa.shield=t,yt.trigger(`stateCOA${e.i}`,e.coa))}for(let e of pack.provinces){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||E.getShield(pack.cells.culture[e.center]??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,yt.trigger(`provinceCOA${e.i}`,e.coa))}for(let e of pack.burgs){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||E.getShield(e.culture??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,yt.trigger(`burgCOA${e.i}`,e.coa))}}function wc(e){if(Number.isNaN(e)||e<.5)return;let t=Math.min(e,Tc());Q(`uiSize`).value=String(t),document.body.style.fontSize=`${A(t*10,2)}px`,R(`options`).style.width=`${t*300}px`}var Tc=()=>A(Math.min(window.innerHeight/465,window.innerWidth/302),1);function Ec(e){R(`tooltip`).style.fontSize=`calc(${e}px + 0.5vw)`}function Dc(e,t){w.set(n=>{n.app.ui.themeColor=e,n.app.ui.transparency=t}),Ac(e,t)}function Oc(){Dc(Re,options.app.ui.transparency)}function kc(e){let{s:t,l:n}=I(options.app.ui.themeColor);Dc(I(+e,t,n).hex(),options.app.ui.transparency)}function Ac(e,t){Q(`transparency`).value=String(t);let n=(100-t)/100,r=Math.min(n+.3,1),{h:i,s:a,l:o}=I(e);Q(`themeColor`).value=e,Q(`themeHue`).value=String(i);let s=[[`--bg-opacity`,String(n)],[`--bg-main`,I(i,a,o,n).toString()],[`--bg-lighter`,I(i,a,o+.02,n).toString()],[`--bg-light`,I(i,a-.02,o+.06,n).toString()],[`--light-solid`,I(i,a+.01,o+.05,1).toString()],[`--dark-solid`,I(i,a,o-.2,1).toString()],[`--header`,I(i,a,o-.03,r).toString()],[`--header-active`,I(i,a,o-.09,r).toString()],[`--bg-disabled`,I(i,a-.04,o+.09).toString()],[`--bg-dialogs`,I(0,0,.98,n).toString()]];for(let[e,t]of s)document.documentElement.style.setProperty(e,t)}function jc(e){let t=Q(`zoomExtentMin`),n=Q(`zoomExtentMax`);+t.value>+n.value&&([t.value,n.value]=[n.value,t.value]),Fc(Math.max(+t.value,.01),Math.min(+n.value,200)),or(rt(+e,.01,200))}function Mc(){let e=+Q(`viewportWidth`).value,t=+Q(`viewportHeight`).value;e>0&&t>0&&(Zt(e,t),w.set(e=>e.app.viewport={width:Vn.width,height:Vn.height}))}function Nc(){w.set(e=>e.app.viewport=null),$t()}function Pc(){w.set(e=>e.app.zoomExtent.max=w.getDefaultOptions().app.zoomExtent.max),Q(`zoomExtentMax`).value=String(options.app.zoomExtent.max),Qt(),or(options.app.zoomExtent.min)}function Fc(e,t){w.set(n=>n.app.zoomExtent={min:e,max:t}),Q(`zoomExtentMin`).value=String(e),Q(`zoomExtentMax`).value=String(t),$n(e,t),ir()}function Ic(e){let t=!+(e.dataset.on??0);e.dataset.on=String(+t);let{width:n,height:r}=options.map.graph;t?Qn(-n/2,-r/2,n*1.5,r*1.5):Qn(0,0,n,r)}function Lc(){let e=0,t=Q(`speakerVoice`),n=setInterval(()=>{let r=speechSynthesis.getVoices();if(r.length){clearInterval(n);for(let[e,n]of r.entries())t.options.add(new Option(n.name,String(e)));t.value=options.app.ui.speakerVoice||String(r.findIndex(e=>e.lang===`en-US`))}else{if(++e<10)return;clearInterval(n),t.options.length||t.options.add(new Option(N(`No voices available`),``))}},1e3)}function Rc(){let e=new SpeechSynthesisUtterance(N(`The quick brown fox jumps over the lazy dog`)),t=speechSynthesis.getVoices();t.length&&(e.voice=t[Number(options.app.ui.speakerVoice)]??e.voice),speechSynthesis.speak(e)}function zc(e){let t=e.value;et(t)&&(w.set(e=>e.app.language=t),w.persist(),t!==tt.language&&V.confirm({title:N(`Change language`),message:j(N(`The interface switches to {{language}} after a reload`,{language:Ze[t]}),N(`If you have unsaved changes, save the map first`)),confirm:N(`Reload`),cancel:N(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}))}var Bc=()=>rt(A(window.innerWidth/1280,1),1,Tc());function Vc(){let e=options.generation.template;if(e){let t=Ae[e]?.name||Ys[e]?.name||e;kt(Q(`template`),e,t)}$s(R(`options`),_c),$s(R(fs),_c);let{ui:t,emblems:n}=options.app;E.setShape(n.shape),Ec(t.tooltipSize),Q(`uiSize`).setAttribute(`max`,String(Tc())),wc(t.size??Bc()),Ac(t.themeColor,t.transparency),Ls(),Qt()}var Hc={discord:F(`https://discordapp.com/invite/X7E84HU`,`Discord`),reddit:F(`https://www.reddit.com/r/FantasyMapGenerator`,`Reddit`),patreon:F(`https://www.patreon.com/azgaar`,`Patreon`)},Uc={armoria:F(`https://armoria.azgaarsfmg.com/`,`Armoria`),deorum:F(`https://deorum.vercel.app`,`Deorum`)},Wc=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki`,Gc={quickStart:F(`${Wc}/Quick-Start-Tutorial`,N(`Quick start tutorial`)),qaa:F(`${Wc}/Q&A`,N(`Q&A page`)),video:F(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,N(`Video tutorial`))},Kc=[F(`https://github.com/Azgaar/Fantasy-Map-Generator`,N(`GitHub repository`)),F(`https://github.com/Azgaar/Fantasy-Map-Generator/blob/master/LICENSE`,N(`License`)),F(`${Wc}/Changelog`,N(`Changelog`)),F(`${Wc}/Hotkeys`,N(`Hotkeys`)),F(`https://trello.com/b/7x832DG4/fantasy-map-generator`,N(`Devboard`)),`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${N(`Contact Azgaar`)}</a>`];function qc(){return`${N(`Fantasy Map Generator (FMG) is a free open-source application. It means that you own all created maps and can use them as you wish.`)}

    <p>
      ${N(`The development is community-backed, you can donate on {{- patreon}}. You can also help creating overviews, tutorials and spreding the word about the Generator.`,{patreon:Hc.patreon})}
    </p>

    <p>
      ${N(`The best way to get help is to contact the community on {{- discord}} and {{- reddit}}. Before asking questions, please check out the {{- quickStart}}, the {{- qaa}}, and {{- video}}.`,{...Hc,...Gc})}
    </p>

    <ul style="columns:2">${Kc.map(e=>`<li>${e}</li>`).join(``)}</ul>

    <p>${N(`Check out our other projects`)}:
      <ul>
        <li>${N(`{{- armoria}}: a tool for creating heraldic coats of arms`,{armoria:Uc.armoria})}</li>
        <li>${N(`{{- deorum}}: a vast gallery of customizable fantasy characters`,{deorum:Uc.deorum})}</li>
      </ul>
    </p>`}function Jc(){V.message({message:qc(),title:document.title,width:`28em`})}var Yc=`
  <div id="exportMapData" style="display: none" class="dialog">
    <div style="margin-bottom: 0.3em; font-weight: bold">${N(`Download image`)}</div>
    <div>
      <button data-action="svg" data-tip="${N(`Download the map as vector image (open directly in browser or Inkscape)`)}">.svg</button>
      <button data-action="png" data-tip="${N(`Download visible part of the map as .png (lossless compressed)`)}">.png</button>
      <button data-action="jpeg" data-tip="${N(`Download visible part of the map as .jpeg (lossy compressed) image`)}">.jpeg</button>
      <button data-action="tiles" data-tip="${N(`Split map into smaller png tiles and download as zip archive`)}">${N(`tiles`)}</button>
      <span data-tip="${N(`Check to not allow system to automatically hide labels`)}">
        <input id="showLabels" class="checkbox" type="checkbox" />
        <label for="showLabels" class="checkbox-label">${N(`Show all labels`)}</label>
      </span>
    </div>
    <div
      data-tip="${N(`Define scale of a saved png/jpeg image (e.g. 5x). Saving big images is slow and may cause a browser crash!`)}"
      style="margin-bottom: 0.3em"
    >
      ${N(`PNG / JPEG scale`)}:
      <input id="pngResolutionInput" data-stored="pngResolution" type="range" min="1" max="8" value="1" style="width: 10em" />
      <input id="pngResolutionOutput" data-stored="pngResolution" type="number" min="1" max="8" value="1" />
    </div>
    <p>${N(`Generator uses pop-up window to download files. Please ensure your browser does not block popups.`)}</p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${N(`Export to GeoJSON`)}</div>
    <div>
      <button data-action="geojsonCells" data-tip="${N(`Export to GeoJSON`)}">${N(`Cells`)}</button>
      <button data-action="geojsonRoutes" data-tip="${N(`Export to GeoJSON`)}">${N(`Routes`)}</button>
      <button data-action="geojsonRivers" data-tip="${N(`Export to GeoJSON`)}">${N(`Rivers`)}</button>
      <button data-action="geojsonMarkers" data-tip="${N(`Export to GeoJSON`)}">${N(`Markers`)}</button>
      <button data-action="geojsonZones" data-tip="${N(`Export to GeoJSON`)}">${N(`Zones`)}</button>
    </div>
    <p>
      ${j(N(`GeoJSON format is used in GIS tools such as QGIS.`),N(`Check out {{- wiki}} for guidance.`,{wiki:F(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/GIS-data-export`,N(`wiki`))}))}
    </p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${N(`Export to JSON`)}</div>
    <div>
      <button data-action="jsonFull" data-tip="${N(`Download full data in JSON`)}">${N(`Full`)}</button>
      <button data-action="jsonMinimal" data-tip="${N(`Download minimal data in JSON`)}">${N(`Minimal`)}</button>
      <button data-action="jsonPackCells" data-tip="${N(`Download map metadata and pack cells data in JSON`)}">${N(`Pack cells`)}</button>
      <button data-action="jsonGridCells" data-tip="${N(`Download map metadata and grid cells data in JSON`)}">${N(`Grid cells`)}</button>
    </div>
    <p>${N(`Export in JSON format can be used as an API replacement.`)}</p>
  </div>

  <div id="saveMapData" style="display: none" class="dialog">
    <div style="margin-top: 0.3em">
      <strong>${N(`Save map to`)}</strong>
      <button
        data-action="saveToMachine"
        data-tip="${N(`Save to a new file; Shift-click to overwrite the last saved file`)}"
        data-shortcut="Ctrl + S"
        style="font-weight: 600"
      >
        ${N(`machine`)}
      </button>
      <button id="saveToDropboxButton" data-action="saveToDropbox" data-tip="${N(`Save Map to Dropbox`)}" data-shortcut="Ctrl + C">
        dropbox
      </button>
      <button id="saveToStorageButton" data-action="saveToStorage" data-tip="${N(`Save the project to browser storage only`)}" data-shortcut="F6">${N(`browser`)}</button>
    </div>
    <p>
      ${N(`Each save creates a new file, so earlier saves stay as backups. Where your browser supports it, Shift-click machine or press Ctrl + Shift + S to overwrite the last saved file.`)}
    </p>
    <p>
      ${N(`Maps are saved in .map format, that can be loaded back via the Load in menu. There is no way to restore the progress if file is lost. Please keep old save files on your machine or cloud storage as backups.`)}
    </p>
    <p>
      ${N(`Browser storage is only a backup: the browser can clear it at any time. It keeps one quick save and the latest autosaves, listed in the Load menu.`)}
    </p>
    <div data-tip="${N(`Saved map opens for browsing only, with editing disabled. Not a protection: the file itself can still be changed`)}">
      <input id="saveViewOnly" class="checkbox" type="checkbox" />
      <label for="saveViewOnly" class="checkbox-label">${N(`View-only mode`)}</label>
    </div>
  </div>

  <div id="loadMapData" style="display: none" class="dialog">
    <div>
      <strong>${N(`Load map from`)}</strong>
      <button id="loadMapFromMachine" data-tip="${N(`Load map file (.map or .gz) from your local disk`)}">${N(`machine`)}</button>
      <button data-action="loadFromURL" data-tip="${N(`Load map file (.map or .gz) file from URL. Note that the server should allow CORS`)}">
        URL
      </button>
    </div>
    <p style="margin-bottom: 0.3em"><strong>${N(`Saved in the browser`)}</strong></p>
    <style>
  #browserSaves {
    display: grid;
    grid-template-columns: auto minmax(9em, 1fr) auto auto auto auto;
    row-gap: 0.2em;
    width: auto;
    max-height: 16em;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  .browserSave {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    column-gap: 0.9em;
    padding: 0.3em 0.5em;
    border: 1px solid #00000022;
    cursor: pointer;
  }

  .browserSave:hover {
    border-color: #00000055;
    background-color: #00000010;
  }

  #browserSaves > i {
    grid-column: 1 / -1;
    opacity: 0.7;
  }

  .browserSaveKind {
    padding: 0 0.5em;
    border-radius: 1em;
    font-size: 0.85em;
    text-align: center;
    background-color: #00000014;
  }

  .browserSaveKind.quick {
    background-color: var(--header);
    color: #fff;
  }

  .browserSaveName {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .browserSaveSize {
    text-align: right;
    opacity: 0.7;
  }
</style>
    <div id="browserSaves"></div>
    <div id="loadFromDropbox">
      <p style="margin-bottom: 0.3em">
        <b>${N(`Or load from your Dropbox account`)}</b>
        <button id="dropboxConnectButton" data-action="connectDropbox" data-tip="${N(`Connect your Dropbox account to be able to load maps from it`)}">
          ${N(`Connect`)}
        </button>
      </p>
      <select id="loadFromDropboxSelect" style="width: 22em"></select>
      <div id="loadFromDropboxButtons" style="margin-bottom: 0.6em">
        <button data-action="loadFromDropbox" data-tip="${N(`Load map file (.map or .gz) from your Dropbox`)}">${N(`Load`)}</button>
        <button data-action="shareDropboxLink" data-tip="${N(`Select file and create a link to share with your friends`)}">${N(`Share`)}</button>
      </div>
      <div style="margin-top: 0.3em">
        <div id="sharableLinkContainer" style="display: none">
          <a id="sharableLink" target="_blank"></a>
          <i data-action="copyLink" data-tip="${N(`Copy link to the clipboard`)}" class="icon-clone pointer"></i>
        </div>
      </div>
    </div>
  </div>

  <div id="exportToPngTilesScreen" style="display: none" class="dialog">
    <p>${N(`Map will be split into tiles and downloaded as a single zip file. Avoid saving too large images`)}</p>
    <div data-tip="${N(`Number of columns`)}" style="margin-bottom: 0.3em">
      <div class="label">${N(`Columns`)}:</div>
      <input id="tileColsInput" data-stored="tileCols" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileColsOutput" data-stored="tileCols" type="number" min="2" value="8" />
    </div>
    <div data-tip="${N(`Number of rows`)}" style="margin-bottom: 0.3em">
      <div class="label">${N(`Rows`)}:</div>
      <input id="tileRowsInput" data-stored="tileRows" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileRowsOutput" data-stored="tileRows" type="number" min="2" value="8" />
    </div>
    <div data-tip="${N(`Image scale relative to image size (e.g. 5x)`)}" style="margin-bottom: 0.3em">
      <div class="label">${N(`Scale`)}:</div>
      <input id="tileScaleInput" data-stored="tileScale" type="range" min="1" max="4" value="1" style="width: 10em" />
      <input id="tileScaleOutput" data-stored="tileScale" type="number" min="1" value="1" />
    </div>
    <div data-tip="${N(`Calculated size of image if combined`)}" style="margin-bottom: 0.3em">
      <div class="label">${N(`Total size`)}:</div>
      <div id="tileSize" style="display: inline-block">1000 x 1000 px</div>
    </div>
    <div id="tileStatus" style="font-style: italic"></div>
  </div>
`,Xc={svg:()=>U.ExportMap.exportToSvg(),png:()=>U.ExportMap.exportToPng(),jpeg:()=>U.ExportMap.exportToJpeg(),tiles:()=>ul(),geojsonCells:()=>U.ExportMap.saveGeoJsonCells(),geojsonRoutes:()=>U.ExportMap.saveGeoJsonRoutes(),geojsonRivers:()=>U.ExportMap.saveGeoJsonRivers(),geojsonMarkers:()=>U.ExportMap.saveGeoJsonMarkers(),geojsonZones:()=>U.ExportMap.saveGeoJsonZones(),jsonFull:()=>U.ExportJson.exportToJson(`Full`),jsonMinimal:()=>U.ExportJson.exportToJson(`Minimal`),jsonPackCells:()=>U.ExportJson.exportToJson(`PackCells`),jsonGridCells:()=>U.ExportJson.exportToJson(`GridCells`),saveToMachine:e=>U.Save.toMachine(e.shiftKey,Zc()),saveToDropbox:()=>U.Save.toDropbox(Zc()),saveToStorage:()=>U.Save.toStorage(),loadFromURL:()=>ll(),loadBrowserSave:e=>U.Load.loadFromBrowser(il(e)),downloadBrowserSave:e=>U.BrowserSaves.download(il(e)),removeBrowserSave:e=>al(il(e)),connectDropbox:()=>ol(),loadFromDropbox:()=>U.Load.loadFromDropbox(),shareDropboxLink:()=>U.Load.createSharableDropboxLink(),copyLink:()=>sl()},Zc=()=>R(`saveViewOnly`).checked;function Qc(){R(`saveToStorageButton`).disabled=Zc()}var $c=e=>[{label:N(`Close`),onClick:()=>V.close(e)}];function el(){R(`saveViewOnly`).checked=!1,Qc(),V.open(`saveMapData`,{title:N(`Save map`),width:`25em`,position:{my:`center`,at:`center`,of:`svg`},buttons:$c(`saveMapData`),persistent:!0})}function tl(){R(`showLabels`).checked=options.app.labels.showAll,V.open(`exportMapData`,{title:N(`Export map data`),width:`26em`,position:{my:`center`,at:`center`,of:`svg`},buttons:$c(`exportMapData`),persistent:!0})}async function nl(){if(V.open(`loadMapData`,{title:N(`Load Map`),width:`auto`,position:{my:`center`,at:`center`,of:`svg`},buttons:$c(`loadMapData`),onClose:()=>R(`browserSaves`).replaceChildren(),persistent:!0}),rl(),!L(`loadFromDropbox`))return;R(`sharableLinkContainer`).style.display=`none`;let e=R(`dropboxConnectButton`),t=R(`loadFromDropboxButtons`),n=R(`loadFromDropboxSelect`);if(!await U.Cloud.isConnected()){e.style.display=`inline-block`,t.style.display=`none`,n.style.display=`none`;return}e.style.display=`none`,n.style.display=`block`,n.innerHTML=`<option value="" disabled selected>${N(`Loading`)}…</option>`;let r=await U.Cloud.list();if(!r.length)t.style.display=`none`,n.innerHTML=`<option value="" disabled selected>${N(`Save files to Dropbox first`)}</option>`;else{t.style.display=`block`,n.innerHTML=``;for(let{name:e,updated:t,size:i,path:a}of r){let r=`${new Date(t).toLocaleDateString()}: ${e} [${A(i/1024/1024,2)} MB]`;n.options.add(new Option(r,a))}}}async function rl(){let e=(await U.BrowserSaves.list().catch(()=>[])).map(({id:e,kind:t,name:n,savedAt:r,size:i})=>{let a=r?new Date(r).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`}):``;return`<div data-id="${e}" data-action="loadBrowserSave" data-tip="${N(`Load`)}" class="browserSave">
      <span class="browserSaveKind ${t}">${N(t===`quick`?`Quick save`:`Autosave`)}</span>
      <span class="browserSaveName">${M(n)||`<i>${N(`Unnamed`)}</i>`}</span>
      <span>${a}</span>
      <span class="browserSaveSize">${A(i/1024/1024,1)} MB</span>
      <span data-action="downloadBrowserSave" data-tip="${N(`Download`)}" class="icon-download pointer"></span>
      <span data-action="removeBrowserSave" data-tip="${N(`Remove`)}" class="icon-trash-empty pointer"></span>
    </div>`});R(`browserSaves`).innerHTML=e.join(``)||`<i>${N(`No maps saved in the browser`)}</i>`}var il=e=>e.target.closest(`[data-id]`)?.dataset.id??``;function al(e){V.confirm({title:N(`Remove`),message:`${N(`Are you sure you want to remove this map from the browser storage?`)}<br>${N(`This action cannot be reverted`)}`,confirm:N(`Remove`),onConfirm:async()=>{await U.BrowserSaves.remove(e),V.isOpen(`loadMapData`)&&rl()}})}async function ol(){await U.Cloud.connect(),await U.Cloud.isConnected()&&nl()}function sl(){let e=R(`sharableLink`).getAttribute(`href`)??``;navigator.clipboard.writeText(e).then(()=>H(N(`Link is copied to the clipboard`),!0,`success`,8e3))}var cl=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/;function ll(){V.message({message:`${N(`Provide URL to map file`)}:
    <input id="mapURL" type="url" style="width: 24em" placeholder="https://e-cloud.com/test.map" />
    <br /><i>${N(`Please note server should allow CORS for file to be loaded. If CORS is not allowed, save file to Dropbox and provide a direct link`)}</i>`,title:N(`Load Map from URL`),width:`27em`,buttons:[{label:N(`Load`),onClick:()=>{let e=R(`mapURL`).value;if(!cl.test(e))return H(N(`Please provide a valid URL`),!1,`error`),!1;U.Load.loadMapFromURL(e)}},{label:N(`Cancel`)}]})}function ul(){R(`tileStatus`).innerHTML=``,V.closeAll(),hl();let e=Array.from(R(`exportToPngTilesScreen`).querySelectorAll(`input`));for(let t of e)t.addEventListener(`input`,dl);V.open(`exportToPngTilesScreen`,{title:N(`Download tiles`),width:`23em`,buttons:[{label:N(`Download`),onClick:()=>U.ExportMap.exportToPngTiles()},{label:N(`Cancel`),onClick:()=>{V.close(`exportToPngTilesScreen`)}}],onClose:()=>{for(let t of e)t.removeEventListener(`input`,dl);z(`#debug`).selectAll(`*`).remove()},persistent:!0})}function dl(){let{nextElementSibling:e,previousElementSibling:t}=this;e instanceof HTMLInputElement&&(e.value=this.value),t instanceof HTMLInputElement&&(t.value=this.value),fl(this),hl()}function fl(e){let t=+e.value;t>0&&w.set(n=>{let{tiles:r}=n.app.export;e.dataset.stored===`pngResolution`?n.app.export.pngResolution=t:e.dataset.stored===`tileCols`?r.cols=t:e.dataset.stored===`tileRows`?r.rows=t:e.dataset.stored===`tileScale`&&(r.scale=t)})}var pl=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,ml=e=>(e>=26?pl[Math.floor(e/26)-1]:``)+pl[e%26];function hl(){let{cols:e,rows:t,scale:n}=options.app.export.tiles,r=options.map.graph.width*n*e,i=options.map.graph.height*n*t,a=r*i,o=R(`tileSize`);o.innerHTML=`${r} x ${i} px`,o.style.color=a>1e9?`#d00b0b`:a>1e8?`#9e6409`:`#1a941a`;let s=options.map.graph.width/e|0,c=options.map.graph.height/t|0,l=[],u=[];for(let e=0,t=0;e+c<=options.map.graph.height;e+=c,t++)for(let n=0,r=1;n+s<=options.map.graph.width;n+=s,r++){l.push(`<rect x=${n} y=${e} width=${s} height=${c} />`);let i=`${ml(t)}${r}`;u.push(`<text x=${n+s/2} y=${e+c/2}>${i}</text>`)}z(`#debug`).html(`<g fill="none" stroke="#000">${l.join(``)}</g>
    <g fill="#000" stroke="none" text-anchor="middle" dominant-baseline="central" font-size="18px">${u.join(``)}</g>`)}var gl=Jn(`.map,.gz`);gl.id=`mapToLoad`,gl.onchange=()=>{let e=gl.files?.[0];gl.value=``,V.closeAll(),e&&U.Load.uploadMap(e)};function _l(){gl.click()}function vl(){R(`dialogs`).insertAdjacentHTML(`afterbegin`,Yc);for(let e of[`exportMapData`,`saveMapData`,`loadMapData`])R(e).addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`)?.dataset.action;t&&Xc[t]?.(e)});for(let e of document.querySelectorAll(`[data-stored="pngResolution"]`))e.addEventListener(`input`,()=>{for(let t of document.querySelectorAll(`[data-stored="pngResolution"]`))t.value=e.value;fl(e)});R(`showLabels`).addEventListener(`change`,function(){w.set(e=>e.app.labels.showAll=this.checked),P.draw(`labels`)}),R(`saveViewOnly`).addEventListener(`change`,Qc),R(`loadMapFromMachine`).addEventListener(`click`,_l)}vl();var yl=`input, textarea, button, select, option`,bl=(e,t)=>{let n=e.target;return n.closest(yl)?null:n.closest(t)};function xl(e,t){getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.addEventListener(`mousedown`,e=>{bl(e,t)&&e.preventDefault()}),e.addEventListener(`pointerdown`,n=>{let r=bl(n,t);if(n.button!==0||!r)return;let i=r.getBoundingClientRect(),a=getComputedStyle(e),o={left:parseFloat(a.left)||0,top:parseFloat(a.top)||0};Ht(n,(t,n)=>{let r=o.left+rt(t,-i.left,window.innerWidth-i.right),a=o.top+rt(n,-i.top,window.innerHeight-i.bottom);Object.assign(e.style,{left:`${r}px`,top:`${a}px`,right:`auto`,bottom:`auto`})})})}function Sl(e){let t=e.target;t.tagName===`BUTTON`&&(!t.classList.contains(`pressed`)&&t.id!==`viewStandard`?k.View3d.open(t.id):k.View3d.enterStandard())}var Cl={layersTab:`layersContent`,styleTab:`styleContent`,optionsTab:`optionsContent`,toolsTab:`toolsContent`,aboutTab:`aboutContent`};function wl(e){localStorage.getItem(`fmg-disable-click-arrow-tooltip`)||(Gt(),localStorage.setItem(Jt,`true`),R(`optionsTrigger`).classList.remove(`glow`)),R(`regenerate`).style.display=`none`,R(`options`).style.display=`block`,R(`optionsTrigger`).style.display=`none`,e?.stopPropagation()}function Tl(e){R(`options`).style.display=`none`,R(`optionsTrigger`).style.display=`block`,e?.stopPropagation()}function El(e){R(`options`).style.display===`none`?wl(e):Tl(e)}function Dl(e){wl(),Ol(e)}function Ol(e){let t=R(`options`).querySelector(`.tab > button.active`);if(t?.id===e)return;t?.id===`styleTab`&&k.StyleEditor.close(),t?.classList.remove(`active`),R(e).classList.add(`active`);for(let e of R(`options`).querySelectorAll(`.tabcontent`))e.style.display=`none`;let n=e===`toolsTab`&&options.app.mode===`heightmap`?`heightmapMenu`:Cl[e];n&&(R(n).style.display=`block`),e===`styleTab`&&k.StyleEditor.open()}function kl(e){let t=e.target;if(t.closest(`[data-option]`))return;let{id:n,value:r}=t;if(n.endsWith(`Input`)){let e=L(`${n.slice(0,-5)}Output`);e&&(e.value=r)}else if(n.endsWith(`Output`)){let e=L(`${n.slice(0,-6)}Input`);e&&(e.value=r)}}function Al(){xl(R(`optionsContainer`),`.drag-trigger`),xl(R(`heightmapFinalize`),`div`),localStorage.getItem(`fmg-disable-click-arrow-tooltip`)&&(Gt(),R(`optionsTrigger`).classList.remove(`glow`));let e=R(`optionsTrigger`);e.addEventListener(`mouseenter`,()=>{e.classList.contains(`glow`)||R(`options`).style.display===`none`&&(R(`regenerate`).style.display=`block`)}),R(`collapsible`).addEventListener(`mouseleave`,()=>{R(`regenerate`).style.display=`none`}),R(`options`).querySelector(`div.tab`)?.addEventListener(`click`,e=>{let t=e.target;t.tagName===`BUTTON`&&Ol(t.id)});for(let e of[`options`,`dialogs`])R(e).addEventListener(`input`,kl);R(`sticked`).addEventListener(`click`,e=>{let t=e.target.id;t===`newMapButton`?ds():t===`saveButton`?el():t===`exportButton`?tl():t===`loadButton`?nl():t===`zoomReset`?Zn(1e3):t===`searchButton`&&k.Omnibar.open()}),R(`viewMode`).addEventListener(`click`,Sl),R(`optionsTrigger`).addEventListener(`click`,wl),R(`regenerate`).addEventListener(`click`,()=>ds()),R(`optionsHide`).addEventListener(`click`,Tl)}Al();var jl={political:[`borders`,`burgIcons`,`ice`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],cultural:[`borders`,`burgIcons`,`cultures`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`vignette`],religions:[`borders`,`burgIcons`,`labels`,`lakes`,`religions`,`rivers`,`routes`,`scaleBar`,`vignette`],provinces:[`borders`,`burgIcons`,`labels`,`lakes`,`provinces`,`rivers`,`scaleBar`,`vignette`],biomes:[`biomes`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],heightmap:[`heightmap`,`lakes`,`rivers`,`vignette`],physical:[`coordinates`,`heightmap`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],poi:[`borders`,`burgIcons`,`heightmap`,`ice`,`lakes`,`markers`,`rivers`,`routes`,`scaleBar`,`vignette`],goods:[`borders`,`goods`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],trade:[`borders`,`burgIcons`,`ice`,`lakes`,`markets`,`rivers`,`routes`,`scaleBar`,`trade`,`vignette`],military:[`borders`,`burgIcons`,`labels`,`lakes`,`military`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],emblems:[`borders`,`burgIcons`,`emblems`,`ice`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],landmass:[`scaleBar`]},$={...jl};Ml();function Ml(){let e=JSON.parse(localStorage.getItem(`presets`)||`null`);if(e)for(let t in e)e[t].every(e=>P.has(e))&&($[t]=e[t],jl[t]||R(`layersPreset`).add(new Option(t,t)))}function Nl(){let e=localStorage.getItem(`preset`)||R(`layersPreset`).value,t=e in $?e:`political`;Il(t),P.restore({order:P.state.order,active:$[t]})}function Pl(e){let t=e.get(`layers`);if(t){let e=t.split(`,`).map(e=>e.trim()).filter(e=>P.has(e));e.length?P.set(e):W.error(`URL param layers="${t}" has no valid layer ids`);return}let n=e.get(`preset`),r=n&&Fl(n);r?(Il(r),P.set($[r])):n&&W.error(`URL param preset="${n}" is invalid`)}function Fl(e){let t=e.toLowerCase().trim(),n=Object.keys($).find(e=>e.toLowerCase()===t);if(n)return n;let r=Array.from(R(`layersPreset`).options).find(e=>e.text.toLowerCase()===t);return r?.value&&r.value in $?r.value:void 0}function Il(e){R(`layersPreset`).value=e,localStorage.setItem(`preset`,e),R(`removePresetButton`).style.display=jl[e]?`none`:`inline-block`,R(`savePresetButton`).style.display=`none`}function Ll(e){e in $&&(Il(e),P.set($[e]))}function Rl(){V.confirm({title:N(`Save Layers Preset`),message:`<label>${N(`Preset name`)}: <input id="layersPresetName" type="text" autocomplete="off" /></label>`,confirm:N(`Save`),onConfirm:()=>{let e=R(`layersPresetName`).value.trim();e&&($[e]=P.all.filter(e=>_r.has(e.id)&&P.isOn(e.id)).map(e=>e.id),R(`layersPreset`).add(new Option(e,e,!1,!0)),localStorage.setItem(`presets`,JSON.stringify($)),localStorage.setItem(`preset`,e),R(`removePresetButton`).style.display=`inline-block`,R(`savePresetButton`).style.display=`none`)}}),R(`layersPresetName`).focus()}function zl(){let e=R(`layersPreset`).value;delete $[e],R(`layersPreset`).options.remove(Array.from(R(`layersPreset`).options).findIndex(t=>t.value===e)),R(`layersPreset`).value=`custom`,R(`removePresetButton`).style.display=`none`,R(`savePresetButton`).style.display=`inline-block`,localStorage.setItem(`presets`,JSON.stringify($)),localStorage.removeItem(`preset`)}function Bl(){let e=e=>[...e].sort().join(`,`),t=e(P.all.filter(e=>_r.has(e.id)&&P.isOn(e.id)).map(e=>e.id)),n=Object.keys($).find(n=>e($[n])===t);R(`layersPreset`).value=n??`custom`,R(`removePresetButton`).style.display=n&&!jl[n]?`inline-block`:`none`,R(`savePresetButton`).style.display=n?`none`:`inline-block`}R(`layersPreset`).addEventListener(`change`,e=>{Ll(e.target.value)}),R(`savePresetButton`).addEventListener(`click`,Rl),R(`removePresetButton`).addEventListener(`click`,zl),P.subscribe(Bl);function Vl(e,t){return`<button id="${e}" data-tip="${t}" class="icon-book"></button>`}function Hl(e){return`<span data-col="note" data-tip="${e}" class="icon-book pointer"></span>`}function Ul(e){return`<span id="${e}" data-tip="${N(`Rename`)}" class="icon-pencil pointer"></span>`}var Wl=`renameOffer`;function Gl(e,t,n){V.confirm({id:Wl,title:N(`Rename`),message:N(`Rename {{from}} to {{to}}?`,{from:e,to:t}),confirm:N(`Rename`),onConfirm:n})}var Kl=[`culturesEditorRefresh`,`biomesEditorRefresh`,`diplomacyOverviewRefresh`,`provincesEditorRefresh`,`religionsEditorRefresh`,`statesEditorRefresh`,`zonesEditorRefresh`,`goodsEditorRefresh`,`marketsOverviewRefresh`,`marketOverviewRefresh`,`marketDealsRefresh`,`marketsGoodCompareRefresh`,`burgsOverviewRefresh`,`routesOverviewRefresh`,`riversOverviewRefresh`,`featuresOverviewRefresh`,`militaryOverviewRefresh`,`developmentRefresh`,`regimentsOverviewRefresh`,`markersOverviewRefresh`,`journeysOverviewRefresh`,`chronicleRefresh`];function ql(){let e=document.querySelectorAll(`.burgEconomyDialog, .economyOverviewDialog, .stabilityDialog, [id^='stateEconomy'][id$='Table'], #marketOverview, #marketDeals, #tradeDetails, #stateBudgetEditor, #limitationPicker`);for(let{id:t}of e)V.close(t)}function Jl(){for(let e of Kl)L(e)?.click()}var Yl=e=>e.link===!0,Xl=[{id:`assistant`,name:N(`Azgaar Assistant`),aliases:`help chat question ask faq support how why what ?`,matches:Zl,run:(e,t)=>t&&Zl(t)?k.Assistant.ask(t):k.Assistant.open()},{id:`startTour`,name:N(`Start Interactive Tour`),aliases:`help guide tutorial`,run:()=>U.UiTour.start()},{id:`newMap`,name:N(`Generate New Map`),aliases:`regenerate random create`,run:()=>ds()},{id:`saveToMachine`,name:N(`Save Map File`),aliases:`save .map disk`,run:()=>U.Save.toMachine()},{id:`overwriteMapFile`,name:N(`Overwrite Saved Map File`),aliases:`save same file update replace .map`,run:()=>U.Save.toMachine(!0)},{id:`loadFromFile`,name:N(`Load Map from File`),aliases:`open upload disk`,run:()=>_l()},{id:`quickLoad`,name:N(`Quick Load Map`),aliases:`browser storage restore`,run:()=>U.Load.quickLoad()},{id:`saveToStorage`,name:N(`Save Map to browser storage`),aliases:`browser storage`,run:()=>U.Save.toStorage()},{id:`saveToDropbox`,name:N(`Save Map to Dropbox`),aliases:`cloud`,run:()=>U.Save.toDropbox()},{id:`loadFromURL`,name:N(`Load Map from URL`),aliases:`open link`,run:()=>ll()},{id:`saveButton`,name:N(`Show Save Panel`),link:!0,aliases:`store dialog`,run:()=>el()},{id:`loadButton`,name:N(`Load Map`),aliases:`open dialog`,run:()=>nl()},{id:`exportButton`,name:N(`Show Export Panel`),link:!0,aliases:`map download image data`,run:()=>tl()},{id:`copyMapURL`,name:N(`Copy Map URL`),aliases:`seed link share clipboard`,run:()=>Lo()},{id:`seedHistory`,name:N(`Show Seed History`),link:!0,aliases:`previous maps restore`,run:()=>Ir()},{id:`editStatesButton`,name:N(`States Editor`),link:!0,aliases:`countries kingdoms nations`,run:()=>k.StatesEditor.open()},{id:`overviewBurgsButton`,name:N(`Burgs Overview`),link:!0,aliases:`settlements cities towns villages`,run:()=>k.BurgsOverview.open()},{id:`editCulturesButton`,name:N(`Cultures Editor`),link:!0,aliases:`people`,run:()=>k.CulturesEditor.open()},{id:`editReligions`,name:N(`Religions Editor`),link:!0,aliases:`faith beliefs`,run:()=>k.ReligionsEditor.open()},{id:`editProvincesButton`,name:N(`Provinces Editor`),link:!0,aliases:`territories counties`,run:()=>k.ProvincesEditor.open()},{id:`editHeightmapButton`,name:N(`Edit Heightmap`),link:!0,aliases:`terrain elevation`,run:()=>k.HeightmapEditor.open()},{id:`editBiomesButton`,name:N(`Biomes Editor`),link:!0,aliases:`environment terrain`,run:()=>k.BiomesEditor.open()},{id:`editReliefRules`,name:N(`Relief Rules`),link:!0,aliases:`terrain icons mountains hills trees biome rules`,run:()=>k.ReliefRulesEditor.open()},{id:`editDiplomacyButton`,name:N(`Diplomacy Overview`),link:!0,aliases:`relations allies wars`,run:()=>k.DiplomacyOverview.open()},{id:`overviewFeaturesButton`,name:N(`Geographical Features Overview`),link:!0,aliases:`islands lakes oceans landmasses water bodies continents`,run:()=>k.FeaturesOverview.open()},{id:`overviewRiversButton`,name:N(`Rivers Overview`),link:!0,aliases:`waterways`,run:()=>k.RiversOverview.open()},{id:`overviewRoutesButton`,name:N(`Routes Overview`),link:!0,aliases:`roads paths trails`,run:()=>k.RoutesOverview.open()},{id:`overviewMarkersButton`,name:N(`Markers Overview`),link:!0,aliases:`points of interest`,run:()=>k.MarkersOverview.open()},{id:`overviewLabelsButton`,name:N(`Labels Overview`),link:!0,aliases:`text typography`,run:()=>k.LabelsOverview.open()},{id:`editZonesButton`,name:N(`Zones Editor`),link:!0,aliases:`areas regions`,run:()=>k.ZonesEditor.open()},{id:`overviewMilitaryButton`,name:N(`Military Overview`),link:!0,aliases:`armies regiments`,run:()=>k.MilitaryOverview.open()},{id:`regiments`,name:N(`Regiments Overview`),link:!0,aliases:`military armies`,run:()=>k.RegimentsOverview.open()},{id:`editEmblemButton`,name:N(`Edit Emblem`),link:!0,aliases:`heraldry coat of arms`,run:()=>k.EmblemsEditor.openDefault()},{id:`openChronicleButton`,name:N(`Chronicle`),link:!0,aliases:`history events wars battles alliances relations timeline`,run:()=>k.Chronicle.open()},{id:`editNotesButton`,name:N(`Notes Editor`),link:!0,aliases:`lore descriptions legends`,run:()=>k.NotesEditor.open()},{id:`lore`,name:N(`Setup Lore`),link:!0,aliases:`description history story`,run:()=>k.LoreEditor.open()},{id:`editNamesBaseButton`,name:N(`Namesbases Overview`),link:!0,aliases:`names language`,run:()=>k.NamesbasesOverview.open()},{id:`editUnitsButton`,name:N(`Units Editor`),link:!0,aliases:`scale distance population`,run:()=>k.UnitsEditor.open()},{id:`editCoastlineSettings`,name:N(`Coastline Settings`),link:!0,aliases:`coast islands oceans`,run:()=>k.CoastlineEditor.open()},{id:`editMeasurersButton`,name:N(`Measurers Editor`),link:!0,aliases:`rulers distances`,run:()=>k.MeasurersEditor.open()},{id:`editGoods`,name:N(`Goods Editor`),link:!0,aliases:`resources products economy`,run:()=>k.GoodsEditor.open()},{id:`editDevelopmentButton`,name:N(`Development Editor`),link:!0,aliases:`technology tech level era civilization progress`,run:()=>k.DevelopmentEditor.open()},{id:`eras`,name:N(`Eras`),link:!0,aliases:`development technology rename`,run:()=>k.ErasEditor.open()},{id:`overviewMarketsButton`,name:N(`Markets Overview`),link:!0,aliases:`economy trade`,run:()=>k.MarketsOverview.open()},{id:`productionChains`,name:N(`Production Chains`),link:!0,aliases:`goods recipes economy`,run:()=>k.ProductionChains.open()},{id:`editTradeAnimationButton`,name:N(`Trade Animation Editor`),link:!0,aliases:`economy`,run:()=>k.TradeAnimationEditor.open()},{id:`overviewJourneysButton`,name:N(`Journeys Overview`),link:!0,aliases:`travel quests`,run:()=>k.JourneysOverview.open()},{id:`transports`,name:N(`Transport Types`),link:!0,aliases:`journeys travel speed`,run:()=>k.TransportEditor.open()},{id:`burgGroups`,name:N(`Configure burg groups`),link:!0,aliases:`settlements cities towns villages types`,run:()=>k.BurgGroupEditor.open()},{id:`labelGroups`,name:N(`Configure Label Groups`),link:!0,aliases:`labels text typography fonts`,run:()=>k.LabelGroupsConfigurator.open()},{id:`routeGroups`,name:N(`Edit route groups`),link:!0,aliases:`roads paths trails types`,run:()=>k.RouteGroupsEditor.open()},{id:`riverGroups`,name:N(`Edit river groups`),link:!0,aliases:`rivers streams frozen dry lava types`,run:()=>k.RiverGroupsEditor.open()},{id:`world`,name:N(`World Configurator`),link:!0,aliases:`climate size latitude temperature`,run:()=>k.WorldConfigurator.open()},{id:`overviewCellsButton`,name:N(`Cell Details`),link:!0,aliases:`cell information`,run:()=>k.CellInfo.open()},{id:`overviewChartsButton`,name:N(`Data Charts`),link:!0,aliases:`statistics graphs`,run:()=>k.ChartsOverview.open()},{id:`addBurgTool`,name:N(`Add Burg`),aliases:`add burgs settlement city town village`,run:()=>k.BurgCreator.toggle()},{id:`addLabel`,name:N(`Add Label`),aliases:`text`,run:()=>k.LabelCreator.toggle()},{id:`addMarker`,name:N(`Add Marker`),aliases:`point of interest`,run:()=>k.MarkerCreator.toggle()},{id:`addRiver`,name:N(`Add River`),aliases:`waterway`,run:()=>k.RiverAutoCreator.toggle()},{id:`drawRiver`,name:N(`Draw River`),aliases:`add waterway manually`,run:()=>k.RiverCreator.open()},{id:`addRoute`,name:N(`Add Route`),aliases:`road trail path`,run:()=>k.RouteCreator.open()},{id:`selectHeightmap`,name:N(`Select Heightmap Template`),aliases:`precreated generation options`,run:()=>k.HeightmapSelection.open()},{id:`openSubmapTool`,name:N(`Create Submap`),aliases:`generate region`,run:()=>k.SubmapTool.open()},{id:`openTransformTool`,name:N(`Transform Map`),aliases:`rotate resize`,run:()=>k.TransformTool.open()},{id:`openWrapTool`,name:N(`Wrap Tool`),link:!0,aliases:`reshape cells brush`,run:()=>k.WrapTool.open()},{id:`openMinimapButton`,name:N(`Minimap`),link:!0,aliases:`navigation`,run:()=>k.Minimap.open()},{id:`viewMesh`,name:N(`3D Preview`),link:!0,aliases:`view mode mesh`,run:()=>k.View3d.open(`viewMesh`)},{id:`viewGlobe`,name:N(`Open Globe View`),link:!0,aliases:`view mode planet`,run:()=>k.View3d.open(`viewGlobe`)},{id:`showStatesChart`,name:N(`States bubble chart`),link:!0,aliases:`countries kingdoms area population bubble`,run:()=>k.StatesEditor.showChart()},{id:`showProvincesChart`,name:N(`Provinces chart`),link:!0,aliases:`territories area population treemap`,run:()=>k.ProvincesEditor.showChart()},{id:`showBurgsChart`,name:N(`Burgs bubble chart`),link:!0,aliases:`settlements cities population bubble`,run:()=>k.BurgsOverview.showChart()},{id:`showCulturesHierarchy`,name:N(`Cultures tree`),link:!0,aliases:`people origins tree`,run:()=>k.CulturesEditor.showHierarchy()},{id:`showReligionsHierarchy`,name:N(`Religions tree`),link:!0,aliases:`faith beliefs origins tree`,run:()=>k.ReligionsEditor.showHierarchy()},{id:`regenerateStates`,name:`${N(`Regenerate`)}: ${N(`States`)}`,aliases:`generate countries kingdoms`,run:()=>eu(`regenerateStates`,lu)},{id:`regenerateProvinces`,name:`${N(`Regenerate`)}: ${N(`Provinces`)}`,link:!0,aliases:`generate counties`,run:()=>k.ProvincesRegeneration.open()},{id:`regenerateBurgs`,name:`${N(`Regenerate`)}: ${N(`Burgs`)}`,aliases:`generate settlements cities towns`,run:()=>eu(`regenerateBurgs`,uu)},{id:`regenerateCultures`,name:`${N(`Regenerate`)}: ${N(`Cultures`)}`,aliases:`generate people`,run:()=>eu(`regenerateCultures`,mu)},{id:`regenerateReligions`,name:`${N(`Regenerate`)}: ${N(`Religions`)}`,aliases:`generate faith`,run:()=>eu(`regenerateReligions`,pu)},{id:`regenerateRivers`,name:`${N(`Regenerate`)}: ${N(`Rivers`)}`,aliases:`generate waterways`,run:()=>eu(`regenerateRivers`,su)},{id:`regenerateRoutes`,name:`${N(`Regenerate`)}: ${N(`Routes`)}`,aliases:`generate roads`,run:()=>eu(`regenerateRoutes`,ou)},{id:`regenerateStateLabels`,name:`${N(`Regenerate`)}: ${N(`State Labels`)}`,aliases:`generate text placement`,run:()=>eu(`regenerateStateLabels`,iu)},{id:`regenerateReliefIcons`,name:`${N(`Regenerate`)}: ${N(`Relief`)}`,aliases:`generate mountains forests`,run:()=>eu(`regenerateReliefIcons`,au)},{id:`regenerateEmblems`,name:`${N(`Regenerate`)}: ${N(`Emblems`)}`,aliases:`generate heraldry`,run:()=>eu(`regenerateEmblems`,fu)},{id:`regenerateMarkers`,name:`${N(`Regenerate`)}: ${N(`Markers`)}`,link:!0,aliases:`generate points of interest settings configure multiplier`,run:()=>k.MarkersSettings.open()},{id:`regenerateZones`,name:`${N(`Regenerate`)}: ${N(`Zones`)}`,aliases:`generate regions`,run:e=>eu(`regenerateZones`,()=>gu(e))},{id:`regenerateMilitary`,name:`${N(`Regenerate`)}: ${N(`Military`)}`,aliases:`generate armies regiments`,run:()=>ru()},{id:`regeneratePopulation`,name:`${N(`Regenerate`)}: ${N(`Population`)}`,aliases:`generate people`,run:()=>eu(`regeneratePopulation`,cu)},{id:`regenerateEconomy`,name:`${N(`Regenerate`)}: ${N(`Economy`)}`,aliases:`generate goods resources deposits markets production trade`,run:()=>nu([`production`])},{id:`regenerateIce`,name:`${N(`Regenerate`)}: ${N(`Ice`)}`,aliases:`generate glaciers icebergs`,run:()=>eu(`regenerateIce`,hu)},{id:`zoomReset`,name:N(`Reset Zoom`),aliases:`fit view whole map`,run:()=>Zn(1e3)},{id:`zoomIn`,name:N(`Zoom In`),aliases:`view closer`,run:()=>nr(1.2)},{id:`zoomOut`,name:N(`Zoom Out`),aliases:`view farther`,run:()=>nr(.8)},{id:`toggleOptions`,name:N(`Toggle Menu`),aliases:`options panel show hide`,run:()=>El()},{id:`layersTab`,name:N(`Layers Tab`),link:!0,aliases:`menu panel`,run:()=>Dl(`layersTab`)},{id:`styleTab`,name:N(`Style Tab`),link:!0,aliases:`menu panel editor`,run:()=>Dl(`styleTab`)},{id:`optionsTab`,name:N(`Options Tab`),link:!0,aliases:`menu panel settings`,run:()=>Dl(`optionsTab`)},{id:`toolsTab`,name:N(`Tools Tab`),link:!0,aliases:`menu panel`,run:()=>Dl(`toolsTab`)},{id:`aboutTab`,name:N(`About Tab`),link:!0,aliases:`menu panel info credits`,run:()=>Dl(`aboutTab`)},{id:`exportSvg`,name:N(`Export as SVG`),aliases:`download vector image`,run:()=>U.ExportMap.exportToSvg()},{id:`exportPng`,name:N(`Export as PNG`),aliases:`download image`,run:()=>U.ExportMap.exportToPng()},{id:`exportJpeg`,name:N(`Export as JPEG`),aliases:`download image`,run:()=>U.ExportMap.exportToJpeg()},{id:`exportTiles`,name:N(`Export as PNG Tiles`),aliases:`download zip`,run:()=>ul()},{id:`exportJsonFull`,name:`${N(`Export to JSON`)}: ${N(`Full`)}`,aliases:`download data`,run:()=>U.ExportJson.exportToJson(`Full`)},{id:`exportJsonMinimal`,name:`${N(`Export to JSON`)}: ${N(`Minimal`)}`,aliases:`download data`,run:()=>U.ExportJson.exportToJson(`Minimal`)},{id:`exportJsonPackCells`,name:`${N(`Export to JSON`)}: ${N(`Pack cells`)}`,aliases:`download data`,run:()=>U.ExportJson.exportToJson(`PackCells`)},{id:`exportJsonGridCells`,name:`${N(`Export to JSON`)}: ${N(`Grid cells`)}`,aliases:`download data`,run:()=>U.ExportJson.exportToJson(`GridCells`)},{id:`exportGeoJsonCells`,name:`${N(`Export to GeoJSON`)}: ${N(`Cells`)}`,aliases:`download gis`,run:()=>U.ExportMap.saveGeoJsonCells()},{id:`exportGeoJsonRoutes`,name:`${N(`Export to GeoJSON`)}: ${N(`Routes`)}`,aliases:`download gis`,run:()=>U.ExportMap.saveGeoJsonRoutes()},{id:`exportGeoJsonRivers`,name:`${N(`Export to GeoJSON`)}: ${N(`Rivers`)}`,aliases:`download gis`,run:()=>U.ExportMap.saveGeoJsonRivers()},{id:`exportGeoJsonMarkers`,name:`${N(`Export to GeoJSON`)}: ${N(`Markers`)}`,aliases:`download gis`,run:()=>U.ExportMap.saveGeoJsonMarkers()},{id:`exportGeoJsonZones`,name:`${N(`Export to GeoJSON`)}: ${N(`Zones`)}`,aliases:`download gis`,run:()=>U.ExportMap.saveGeoJsonZones()},{id:`exportCsvBurgs`,name:`${N(`Export to CSV`)}: ${N(`Burgs`)}`,aliases:`download table settlements cities towns`,run:()=>k.BurgsOverview.exportCsv()},{id:`exportCsvBiomes`,name:`${N(`Export to CSV`)}: ${N(`Biomes`)}`,aliases:`download table environment terrain`,run:()=>k.BiomesEditor.exportCsv()},{id:`exportCsvChronicle`,name:`${N(`Export to CSV`)}: ${N(`Chronicle`)}`,aliases:`download table history events wars battles`,run:()=>k.Chronicle.exportCsv()},{id:`exportCsvRelations`,name:`${N(`Export to CSV`)}: ${N(`Relations`)}`,aliases:`download table diplomacy matrix`,run:()=>k.DiplomacyOverview.exportCsv()},{id:`exportCsvGoods`,name:`${N(`Export to CSV`)}: ${N(`Goods`)}`,aliases:`download table resources economy`,run:()=>k.GoodsEditor.exportCsv()},{id:`exportCsvMarkers`,name:`${N(`Export to CSV`)}: ${N(`Markers`)}`,aliases:`download table points of interest`,run:()=>k.MarkersOverview.exportCsv()},{id:`exportCsvMarkets`,name:`${N(`Export to CSV`)}: ${N(`Markets`)}`,aliases:`download table economy trade`,run:()=>k.MarketsOverview.exportCsv()},{id:`exportCsvMilitary`,name:`${N(`Export to CSV`)}: ${N(`Military`)}`,aliases:`download table armies forces`,run:()=>k.MilitaryOverview.exportCsv()},{id:`exportCsvRegiments`,name:`${N(`Export to CSV`)}: ${N(`Regiments`)}`,aliases:`download table military armies`,run:()=>k.RegimentsOverview.exportCsv()},{id:`exportCsvNotes`,name:`${N(`Export to CSV`)}: ${N(`Notes`)}`,aliases:`download table lore legends descriptions`,run:()=>k.NotesEditor.exportCsv()},{id:`exportCsvZones`,name:`${N(`Export to CSV`)}: ${N(`Zones`)}`,aliases:`download table areas regions`,run:()=>k.ZonesEditor.exportCsv()},{id:`showInfo`,name:N(`Show App Info`),link:!0,aliases:`about version help`,run:()=>Jc()},{id:`getApp`,name:N(`Get Desktop App`),aliases:`install download electron`,run:()=>U.AppOffer.open()},{id:`toggleSaveReminder`,name:N(`Toggle Save Reminder`),aliases:`autosave notification`,run:()=>xa()},{id:`optionsReset`,name:N(`Reset Options`),aliases:`restore defaults clear cache reload`,run:()=>Xt()},{id:`savePresetButton`,name:N(`Save Layers Preset`),aliases:`displayed layers`,run:()=>Rl()},...Object.entries(xr).map(([e,t])=>({id:`preset:${e}`,name:N(`Apply Layers Preset: {{- preset}}`,{preset:t}),aliases:`layers preset show`,run:()=>Ll(e)})),...[..._r].map(([e,t])=>({id:`layer:${e}`,name:N(`Toggle {{- layer}}`,{layer:t.label}),aliases:`layer visibility show hide`,layer:e,run:()=>P.toggle(e)}))];function Zl(e){let t=e.trim();return t.includes(`?`)||/^(how|what|why|where|when|which|who|can|could|should|is|are|do|does|did|will|would)\s+\S/i.test(t)}async function Ql(e){await e(),ql(),Jl()}var $l=(e=``,t=``)=>`<div style="display: flex; flex-direction: column; gap: 0.6em;">
    <div>${N(`Regeneration will remove all the custom changes for the element.`)}</div>
    ${e}
    <div>${N(`Are you sure you want to proceed?`)}</div>
    ${t}
  </div>`;function eu(e,t){let n=`regenerateDontAsk-${e}`;if(sessionStorage.getItem(n))return void Ql(t);let r=()=>{L(`regenerateDontAsk`)?.checked&&sessionStorage.setItem(n,`true`)};V.confirm({title:N(`Regenerate element`),message:$l(``,`<div>
        <input id="regenerateDontAsk" class="checkbox" type="checkbox" />
        <label for="regenerateDontAsk" class="checkbox-label"><i>${N(`Do not ask again`)}</i></label>
      </div>`),confirm:N(`Proceed`),onConfirm:()=>{r(),Ql(t)}})}var tu=[`restore`,`deposits`,`markets`,`territories`,`production`];function nu(e){let t={restore:N(`Restore default goods`),deposits:N(`Regenerate good deposits`),markets:N(`Regenerate markets`),territories:N(`Regenerate market areas`),production:N(`Regenerate production and trade deals`)},n=e=>R(`regeneratePart-${e}`);V.confirm({title:N(`Economy Regeneration`),message:$l(`<div style="display: flex; flex-direction: column; gap: 0.3em;">${tu.map(n=>`<div>
      <input id="regeneratePart-${n}" class="checkbox" type="checkbox" ${e.includes(n)?`checked`:``} />
      <label for="regeneratePart-${n}" class="checkbox-label">${t[n]}</label>
    </div>`).join(``)}</div>`),confirm:N(`Proceed`),onConfirm:()=>Ql(()=>du(new Set(tu.filter(e=>n(e).checked))))});for(let[t,r]of[[`restore`,`deposits`],[`markets`,`territories`]]){let i=n(t),a=n(r),o=()=>{a.checked=i.checked||e.includes(r),a.disabled=i.checked};i.addEventListener(`change`,o),o()}}function ru({units:e,stateId:t}={}){let n=t?pack.states[t]:void 0,r=n?[n.i]:void 0,i=e=>()=>Ql(()=>{e(),L(`regimentEditor`)&&V.close(`regimentEditor`),P.draw(`military`)}),a=[{label:N(`Update`),tip:N(`Update troop numbers in existing regiments. New regiments form only where a state has none nearby`),onClick:i(()=>On.raiseUnits(e??options.map.military.units.map(({name:e})=>e),r))},{label:N(`Regenerate`),tip:N(`Regenerate regiments from scratch. Manual changes to them will be lost`),onClick:i(()=>On.regenerate(r))},e?{label:N(`Keep`),tip:N(`Change nothing now. The new settings apply at the next recalculation`)}:{label:N(`Cancel`),tip:``}],o=e?N(`Units are saved. Troops of changed units are not updated yet: {{units}}`,{units:e.join(`, `)}):n?N(`Recalculate military forces of {{state}}?`,{state:M(n.name)}):N(`Are you sure you want to recalculate military forces for all states?`);V.message({title:N(`Recalculate military`),message:[o,...a.filter(({tip:e})=>e).map(({label:e,tip:t})=>`<b>${e}</b>: ${t}`)].join(`<br><br>`),width:`32em`,buttons:a})}function iu(){for(let e of pack.states)e.i&&!e.removed&&e.label&&delete e.label;P.draw(`labels`)}function au(){ie.generate(),P.draw(`relief`)}function ou(){S.regenerate(),P.draw(`routes`,`goods`,`trade`)}function su(){i.regenerate(),Ve.syncPorts(),S.sync(),P.draw(`rivers`,`burgIcons`)}function cu(){b.regenerate(),o.collectStatistics(),P.draw(`population`,`goods`)}function lu(){let{warning:e,error:t}=o.regenerate();if(t)return void H(t,!1,`error`);e&&H(e,!1,`warn`),sn.regenerate(),On.regenerate(),dt(),P.draw(`states`,`borders`,`provinces`,`labels`,`burgIcons`,`military`,`markets`,`goods`,`trade`,`emblems`)}function uu(){Ve.regenerate(),o.collectStatistics(),Oe.regenerate(),sn.regenerate(),P.draw(`burgIcons`,`labels`,`routes`,`population`,`markets`,`goods`,`trade`,`emblems`)}function du(e){let t=e.has(`restore`);if(t){let e=options.map.goods.map(e=>e.i);x.restoreDefaults(),w.save(),o.pruneTariffs({goods:e.filter(e=>!x.get(e))}),x.generate()}else e.has(`deposits`)&&x.regenerate();let n=e.has(`markets`);n?Oe.regenerate():e.has(`territories`)&&Oe.expand(),e.has(`production`)?sn.regenerate():(t||n)&&sn.clear(),P.draw(`markets`,`goods`,`trade`)}function fu(){E.regenerate(),P.draw(`emblems`)}function pu(){oi.regenerate(),P.draw(`religions`,`goods`)}async function mu(){Xr.regenerate(),await u.loadUsed(),Xr.defineNames(),P.draw(`cultures`,`goods`)}function hu(){wn.regenerate(),P.draw(`ice`)}function gu(e){function t(e){Jr.regenerate(e),Jl(),P.draw(`zones`,`goods`)}!e||!Tt(e)?t(pe(1,.5,.6,5,2)):V.prompt(N(`Please provide zones number multiplier`),{default:1,step:.01,min:0,max:100},e=>t(e))}var _u=`
  <div class="separator">${N(`Edit`)}</div>
  <div class="grid">
    <button id="editBiomesButton" data-tip="${N(`Biomes Editor`)}" data-shortcut="Shift + B">
      ${N(`Biomes`)}
    </button>
    <button id="overviewBurgsButton" data-tip="${N(`Burgs Overview`)}" data-shortcut="Shift + T">
      ${N(`Burgs`)}
    </button>
    <button
      id="editCoastlineSettings"
      data-tip="${N(`Coastline Settings`)}"
    >
      ${N(`Coastlines`)}
    </button>
    <button id="openChronicleButton" data-tip="${N(`Chronicle: events history`)}">
      ${N(`Chronicle`)}
    </button>
    <button id="editCulturesButton" data-tip="${N(`Cultures Editor`)}" data-shortcut="Shift + C">
      ${N(`Cultures`)}
    </button>
    <button id="editDevelopmentButton" data-tip="${N(`Development Editor`)}" data-shortcut="Shift + X">
      ${N(`Development`)}
    </button>
    <button
      id="editDiplomacyButton"
      data-tip="${N(`Diplomacy Overview`)}"
      data-shortcut="Shift + D"
    >
      ${N(`Diplomacy`)}
    </button>
    <button id="editEmblemButton" data-tip="${N(`Edit Emblem`)}" data-shortcut="Shift + Y">
      ${N(`Emblems`)}
    </button>
    <button id="overviewFeaturesButton" data-tip="${N(`Geographical Features Overview`)}" data-shortcut="Shift + F">
      ${N(`Features`)}
    </button>
    <button id="editGoods" data-tip="${N(`Goods Editor`)}" data-shortcut="Shift + G">${N(`Goods`)}</button>
    <button
      id="editHeightmapButton"
      data-tip="${N(`Click to open Heightmap customization menu`)}"
      data-shortcut="Shift + H"
    >
      ${N(`Heightmap`)}
    </button>
    <button id="overviewMarkersButton" data-tip="${N(`Markers Overview`)}" data-shortcut="Shift + K">
      ${N(`Markers`)}
    </button>
    <button id="overviewMarketsButton" data-tip="${N(`Markets Overview`)}">
      ${N(`Markets`)}
    </button>
    <button id="editMeasurersButton" data-tip="${N(`Measurers Editor`)}" data-shortcut="Shift + =">
      ${N(`Measurers`)}
    </button>
    <button id="overviewLabelsButton" data-tip="${N(`Labels Overview`)}" data-shortcut="Shift + L">
      ${N(`Labels`)}
    </button>
    <button
      id="overviewMilitaryButton"
      data-tip="${N(`Military Overview`)}"
      data-shortcut="Shift + M"
    >
      ${N(`Military`)}
    </button>
    <button id="editNamesBaseButton" data-tip="${N(`Namesbases Overview`)}" data-shortcut="Shift + N">
      ${N(`Namesbase`)}
    </button>
    <button id="editNotesButton" data-tip="${N(`Notes Editor`)}" data-shortcut="Shift + O">${N(`Notes`)}</button>
    <button id="editProvincesButton" data-tip="${N(`Provinces Editor`)}" data-shortcut="Shift + P">
      ${N(`Provinces`)}
    </button>
    <button id="editReligions" data-tip="${N(`Religions Editor`)}" data-shortcut="Shift + R">
      ${N(`Religions`)}
    </button>
    <button id="overviewRiversButton" data-tip="${N(`Rivers Overview`)}" data-shortcut="Shift + V">
      ${N(`Rivers`)}
    </button>
    <button id="overviewRoutesButton" data-tip="${N(`Routes Overview`)}" data-shortcut="Shift + U">
      ${N(`Routes`)}
    </button>
    <button id="overviewJourneysButton" data-tip="${N(`Journeys Overview`)}" data-shortcut="Shift + J">
      ${N(`Journeys`)}
    </button>
    <button id="editStatesButton" data-tip="${N(`States Editor`)}" data-shortcut="Shift + S">
      ${N(`States`)}
    </button>
    <button id="editTradeAnimationButton" data-tip="${N(`Trade Animation Editor`)}">
      ${N(`Trade`)}
    </button>
    <button id="editUnitsButton" data-tip="${N(`Units Editor`)}" data-shortcut="Shift + Q">${N(`Units`)}</button>
    <button id="editZonesButton" data-tip="${N(`Zones Editor`)}" data-shortcut="Shift + Z">${N(`Zones`)}</button>
  </div>
  <div class="separator">${N(`Regenerate`)}</div>
  <div id="regenerateFeature" class="grid">
    <button
      id="regenerateBurgs"
      data-tip="${j(N(`Click to regenerate all unlocked burgs and routes, then markets and production`),N(`States will remain as they are`),N(`Note: burgs are only generated in populated areas with culture assigned`))}"
    >
      ${N(`Burgs`)}
    </button>
    <button id="regenerateCultures" data-tip="${N(`Click to regenerate non-locked cultures`)}">${N(`Cultures`)}</button>
    <button
      id="regenerateEconomy"
      data-tip="${N(`Open regeneration dialog`)}"
    >
      ${N(`Economy`)}
    </button>
    <button id="regenerateEmblems" data-tip="${N(`Click to regenerate all emblems`)}">${N(`Emblems`)}</button>
    <button id="regenerateIce" data-tip="${N(`Click to regenerate icebergs and glaciers`)}">${N(`Ice`)}</button>
    <button
      id="regenerateStateLabels"
      data-tip="${N(`Click to update state labels placement based on current borders`)}"
    >
      ${N(`State Labels`)}
    </button>
    <button id="regenerateMarkers" data-tip="${N(`Click to configure markers generation and regenerate unlocked markers`)}">
      ${N(`Markers`)}
    </button>
    <button
      id="regenerateMilitary"
      data-tip="${N(`Recalculate military forces based on current options`)}"
    >
      ${N(`Military`)}
    </button>
    <button id="regeneratePopulation" data-tip="${N(`Click to recalculate rural and urban population`)}">
      ${N(`Population`)}
    </button>
    <button
      id="regenerateProvinces"
      data-tip="${j(N(`Click to select states and regenerate their non-locked provinces`),N(`States will remain as they are`))}"
    >
      ${N(`Provinces`)}
    </button>
    <button
      id="regenerateReliefIcons"
      data-tip="${N(`Click to regenerate all relief icons based on current cell biome and elevation`)}"
    >
      ${N(`Relief`)}
    </button>
    <button id="regenerateReligions" data-tip="${N(`Click to regenerate non-locked religions`)}">${N(`Religions`)}</button>
    <button id="regenerateRivers" data-tip="${N(`Click to regenerate all rivers (restore default state)`)}">
      ${N(`Rivers`)}
    </button>
    <button id="regenerateRoutes" data-tip="${N(`Click to regenerate all unlocked routes`)}">${N(`Routes`)}</button>
    <button
      id="regenerateStates"
      data-tip="${N(`Click to regenerate non-locked states. Emblems, military forces and production will be regenerated as well, burgs will remain as they are, but capitals will be different`)}"
    >
      ${N(`States`)}
    </button>
    <button
      id="regenerateZones"
      data-tip="${N(`Click to regenerate zones. Hold Ctrl and click to set zones number multiplier`)}"
    >
      ${N(`Zones`)}
    </button>
  </div>
  <div class="separator">${N(`Add`)}</div>
  <div id="addFeature" class="grid">
    <button
      id="addBurgTool"
      data-tip="${j(N(`Click on map to place a burg`),N(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 1"
    >
      ${N(`Burg`)}
    </button>
    <button
      id="addLabel"
      data-tip="${j(N(`Click on map to place label`),N(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 2"
    >
      ${N(`Label`)}
    </button>
    <button
      id="addMarker"
      data-tip="${j(N(`Click on map to place a marker`),N(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 3"
    >
      ${N(`Marker`)}
    </button>
    <input type="hidden" id="addedMarkerType" name="addedMarkerType" value="" />
    <button
      id="addRiver"
      data-tip="${j(N(`Click on map to place a river`),N(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 4"
    >
      ${N(`River`)}
    </button>
    <button id="addRoute" data-tip="${N(`Open route creation dialog`)}" data-shortcut="Shift + 5">${N(`Route`)}</button>
  </div>
  <div class="separator">${N(`Show`)}</div>
  <div class="grid">
    <button id="overviewCellsButton" data-tip="${N(`Cell Details`)}" data-shortcut="Shift + E">
      ${N(`Cells`)}
    </button>
    <button
      id="overviewChartsButton"
      data-tip="${N(`Data Charts`)}"
      data-shortcut="Shift + A"
    >
      ${N(`Charts`)}
    </button>
    <button id="openMinimapButton" data-tip="${N(`Click to open minimap overview. Click minimap to center view`)}">
      ${N(`Minimap`)}
    </button>
  </div>
  <div class="separator">${N(`Create`)}</div>
  <div class="grid">
    <button id="openSubmapTool" data-tip="${N(`Click to generate a submap from the current viewport`)}">${N(`Submap`)}</button>
    <button id="openTransformTool" data-tip="${N(`Click to transform the map`)}">${N(`Transform`)}</button>
    <button id="openWrapTool" data-tip="${N(`Adjust cell shapes with a brush`)}">${N(`Wrap`)}</button>
  </div>
`;R(`toolsContent`).innerHTML=_u,R(`toolsContent`).addEventListener(`click`,e=>{if(options.app.mode)return H(N(`Exit customization mode first`),!1,`error`);if(!(e instanceof MouseEvent)||!(e.target instanceof HTMLElement)||e.target.tagName!==`BUTTON`)return;let t=Xl.find(t=>t.id===e.target.id);t&&t.run(e)});var vu=`ken burgan
Sera's Nafitlaan
Richard Rogers
Hylobate
Colin deSousa
Aurelia De La Silla
Maciej Kontny
Ricky L Cain
Iggyflare
Garrett Renner
Michael Harris
Joshua Maly
Nigel Guest
Theo Hodges
BERTHEAS Frédéric
lilMoni
Δημήτρης Μάρκογιαννακης
Lee S.
Chris Dibbs
jarrad tait
Jacen Solo
Hannes Rotestam
Preston Hicks
Лонгин
Will Fink
ControlFreq
IllAngel
John Giardina
Thiago Prado
Zhang Dijon
NoBurny
thibault tersinet
scarletsky 
Nich Smith
Omegus
Karl Abrahamsson
Sara Fernandes
peetey897
Cooper Janse
G F
Glen Aultman-Bettridge
Nathan Rogers
Benjamin Mock
CadmiumMan 
Kirk Edwards
Leigh G
Thom Colyer
Frederik
C pstj
Zachary Pecora
Trevor D'Arcey
Ryan Gauvin
Shawn Moore
Jim Channon
Kyarou
Actual_Dio
Jim B Johnson
Robert Rinne
Zion 
Kenji Yamada
DerWolf 
RLKZ1022
Neyimadd
Aaron Blair
Mira Cyr
Bird Law Expert
S A Rudy
Sam Spoerle
angel carrillo
Alden Z
Holly Loveless
Sea Wolf
Atenfox 
Cyberate
E. Jason Davis
Caro Lyns
David Kaul
Charlotte Wiland
Kyle Barrett
Ian Grau-Fay
cameron cannon
RedSpaz
John Wick
Randy Ross
Rita
Ele
Johnathan Xavier Hutchinson
Andrew Stein
Ghettov Milan
Malke
TameMoon
Daniel Cooper
Markus Peham
The Next Level
Alexander Whittaker
Sidr Dim
William Markus
Jordan
Pleaseworkforonce 
Damon Gallaty
Trentin Bergeron
Emarandzeb
Laulajatar
Dale McBane
Chris Kohut
Preston Mitchell
Andrew Kircher
Frank Fewkes
Moist mongol
Joshua Xiong
Jan Bundesmann
www15o
Game Master Pro
jason baldrick
Exp1nt
w 
Shubham Jakhotiya
Braxton Istace
LesterThePossum
Rurikid
ojacid .
james 
A Patreon of the Ahts
BigE0021
Angelique Badger
Jonathan Williams
AntiBlock 
Redsauz
Florian Kelber
John Patrick Callahan Jr
Alexandra Vesey
Bas Kroot
Dzmitry Malyshau
PedanticSteve
Josh Wren
BLRageQuit
Dario Spadavecchia
Neutrix 
Markell
Rocky
Robert Landry
Skylar Mangum-Turner
Nick Mowry
Anjen Pai
Hope You're Well
Alexandre Boivin
Racussa
Mike Conley
Karen Blythe
Mark Sprietsma
Xavier privé
Tommy Mayfield
Václav Švec
Binks
Mackenzie 
Linn Browning
Writer's Consultant Page by George J.Lekkas
Andrew Hines
Wexxler 
Jason Matthew Wuerfel
Milo Cohen
Alan Buehne
Dominick Ormsby
Espen Sæverud
Rasmus Legêne
rbbalderama
Nobody679
Prince of Morgoth
Jaryd Armstrong
Gary Smith
ThyHolyDevil
良义 金
Andrew Pirkola
Dig
Chris Gray
Tyshaun Wise
Phoenix
Ethan Cook
Jordan Bellah
Petro Lombaard
Kass Frisson
Lazer Elf
Gavin Madrigal
Rox
PinkEvil
Martin Lorber
Emanuel Pietri
Alex Beard
Jeffrey Henning
Eric Alexander Cartaya
Dust Bunny
GameNight 
Beingus
Crys Cain
Lon Varnadore
Thomas Mortensen Hansen
Drinarius
Ed Wright
Adrian Wright
Zklaus 
Chris Bloom
PlayByMail.Net
Maxim Lowe
Aquelion
Tiber
Daydream1013
Page One Project
Clonetone
Egoensis 
Brad Wardell
Heaven N Lee
BarnabyJones
Paul Ingram
Lance Saba
Chad Riley
Austin
Rowland Kingman
Decimus Vitalis
Grayson McClead
Battleturtle1
Kristin Chernoff
Justin Mcclain
Patrick Jones
Esther Busch
Chance Mena
JimmyTheBob
Antiroo 
Dalton Clark
Guilherme Aguiar
Simon Drapeau
Akirsop
Radovan Zapletal
Vanessa Anjos
Rikard Wolff
Justa Badge
teco 47
Jake
Miguel Alejandro
Blargh Blarghmoomoo
Jakob Siegel
Grant A. Murray
Jarno Hallikainen
Jan Ka
Joshua Vaught
MaxOliver 
WarWizardGames
Evan-DiLeo 
Eric Moore
Kyle S
Alex Debus
Uniquenameosaurus 
Dean Dunakin
Jack 
Bryan Brake
McNeil Atticus Inksmudge
Char 
Tom Van Orden jr
Kendall Patterson
Akylos 
Barna Csíkos
Nicholas Grabstas
OldFarkas
Riley Seaman
Daniel Gill
Kyle Robertson
Natasha Taylor
Pierrick Bertrand
Jared.K
Dylan Devenny
logic_error
SashaTK
Steve Johnson
MontyBoosh 
Achillain 
Jaden 
Vito Martono
Thirty-OneR 
Eric Foley
ThatGuyGW 
Dee Chiu
James H. Anthony
Kevin Cossutta
MadNomadMedia
Darinius Dragonclaw Studios
Tsahyla (Triston Lightyear)
Christopher Whitney
María Martín López
Annie Rishor
Aram Sabatés
Jeppe Skov Jensen
Martin Seeger
Oneiris (Oni)
EternalDeiwos
Richard Keating
StroboWolf 
Rick Falkvinge
Zewen Senpai
Adam Butler
Kassidy 
Sadie Blackthorne
ErrorForever 
Seth Fusion
Gus 
Paul 
Lucid 
Allen Varney
Hannah May
Sankroh
Eliot Miller
Detocroix 
Meg Ziegler
rob bee
Anoplexian 
Marten F
Erin D. Smale
Johnpaul Morrow
Roekai 
Drunken_Legends 
Jesse Holmes
Maxwell Hill
Jan Dvořák
SirTobit 
G0atfather
Allen S. Rout
Pippa Mitchell
Austin Miller
Caner Oleas Pekgönenç
Alison Bull Bear
Bradley Edwards
Tertiary 
Daniel
Joshua E Goodwin
Shaun Alexander
Ryan Lege
Myrrhlin
Jesper Cockx
Noirbard 
Dice
Brian Drennen
Giant Monster Games
Reya C.
Krk
Endwords 
Jacob Harrington
RK
Michael Greiner
Steven Bennett
Brice Moss
Whakomatic x
Stephen Herron
kosmobius
ZizRenanim
Barished 
Maur Razimtheth
Aaron bateson
Diklyquill
Shawn Taylor
Brady R Rathbun
FlippantFeline 
Shadow
J 
Tamashi Toh
Huw Williams
Graves
ShadeByTheSea
The Dungeon Masters
Valerie Elise
Empi3
William Pucs
Michael Carmody
Marco Veldman
naikibens220
Jordon Phillips
_gfx_ 
F. Casanova
Jared McDaris
BlastWind 
Taldonix
Connor McMartin
Nexoness 
Guy 
Maggie 
AdvancedAzrielAngel
Alfred García
Norbert Žigmund
Jennifer
Titanium Tomes
John Ackley
Invad3r233
Jonathan Killstring
Jessica Thomas
Nikita Kondratjuks
Steve Hyatt
PoliticsBuff 
Ian arless
Karnat 
Hilton Williams
Kevin 
Katharina Haase
Hisham Bedri
Bird
JOSHUA QUALTIERI
Preston Brooks
Troy Schuler
DerGeisterbär 
L. V. Werneck
Marcus Hellyrr
yami
Daniel Eric Crosby
Augusto Chiarle
Doug Churchman
David Roza
Alexander Thomas
Ashley Wilson-Savoury
Nathan L Myers
Theresa Walsh
JP Roberts III
William Henry
OldbeanOldboy
Javasharp
Diagonath 
Gun Metal Games
Scott Marner
Alloyed Clavicle
Valerii Matskevych
Spencer Sherman
Nolan Moore
James Schellenger
Pat 
Dino Princip
Shawn Spencer
Timothée CALLET
KC138
Nylian 
Kate 
Markus Finster
CanadianGold 
AstralJacks 
Keith Marshall
Scott Davis
Joseph Miranda
Shaptarshi Joarder
Branndon
EP
Johan Fröberg
Sasquatch 
Chase Mayers
Sizz_TV 
Ryan Westcott
Nathan Mitchell
Curt Flood
Mikey 
E.M. White
Billy 
Vlad Tomash
Xariun
Luke Nelson
W Maxwell Cassity-Guilliom
Marty H
Aaron Meyer
Max Amillios
chris 
cyninge 
Omegavoid 
Fritjof Olsson
Crazypedia 
Duncan Thomson
William Merriott
Gold Tamarin
Lhoris 
Jonathan
Jon
Massimo Vella
Feuver 
aymeric 
Eric Schumann
Rei 
Fondue 
Paavi1
Wil Sisney
David Patterson
L
Justin Scheffers
Commieboo
Garrison Wood
Emsiron
Frosty
John Joseph Adams
The_Lone_Wanderer
Andrew Stein
Groonfish
soup
Bruno Haack Vilar
Ian Burke
Tentacle Shogun
Andrew Chandler
Fritz Wulfram
Doom Chupacabra
Zakharov
Dylan Fox
Alfred Piccioni
Avery Vreeland
Kennedy
Zack Wolf
Matjam
Jeff Johnston
Hunter Hawthorne
Sunsette 
Travis Love
Dakian Delomast
Kyle
Davis Walker
Naomi
Clément D
Jake Herr
ReV0LT
Jack Dawson
Queso y Libertad
RadioJay21H
NEO
Crecs
A AASD
Mikhail Ushakov
NoFun
AmbiguousCake
Madeline Naiman
2FingerzDown
Josiah Lulf
Vector Tragedy
yann
Blarghle Hargle
Jelke Boonstra
afistupmabum
Rob Frantz
Driver
Tr4v3l3r
Cooper Cantrell
Maximilien Bouillot
J.E. Ellis
Igor
John Todd
burning.rosary
Shane Roppel
Hank Agrippa
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Jesse Luke
Lord_Luce
Neko no Maigo
Hossyboy 
Yasui Masatake
Jesse Roy
Remain
Douglas Rector
J Clark
Raine Logan
Matty Ice
DieMuetze
Dan Popoli
Marwyn
Kederalia
Whyse Wytch
Elliyevee
James Miller
Pirate Fish
David Leitner
Vyritecht
emre
Don't mail me
Isaac Wooten
MisterPete
Johanna Martin
Marmalade_MacGuffin
James Benware
FortunesFaded
breadsticks
Murderbits
Ben Jones
Marco Faltracco
L
silentArtifact
Keith Potter
Morgan Gilbert
Alengork Gamer
Don Johnson
Mish
effervescent
Trevor Sansom
Eric Christian Berg
Jamin
Aurelia De La Sella
morgan
Barry Gill
Wolf
Titan_650
Sebastian Tampu
dr_not_sam
Mie96
Riley
Amber Davis
tomtom1969vlbg
Eric Knight
Adeline Lefizelier
Jerry Palmer
Colin Lewis
ｌうｃｙ
Peyton
Silvershade
jim8333
Kevin
Jeffrey Brown
Tyler Riggs
Justin Warrington
Sovrynth Systems
Coffee
Justin
Paul Facknitz
William Fichou
Morphine
ussis6nad
Ælyndor
Patrick McEntee
y John
Sean O'Daniels
ShadowMole
FlightlessDutchman
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Sable Crow
HaginZuria
Conor Pewterbaugh
Warren
f
YeOldeRaven`,yu=`https://github.com/Azgaar/Fantasy-Map-Generator`,bu=`${yu}/wiki`,xu=`
  <div class="aboutActions">
    <button
      id="startTourButton"
      data-tip="${N(`Take an interactive tour of the map generator`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${N(`Interactive Tour`)}
    </button>
    <button
      id="getAppButton"
      data-tip="${N(`Install the Generator on your computer`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${N(`Desktop App`)}
    </button>
  </div>
  <p>
    ${j(N(`{{- generator}} is an {{- openSource}} tool by Azgaar and Team.`,{generator:F(yu,N(`Fantasy Map Generator`)),openSource:F(`${yu}/blob/master/LICENSE`,N(`open source`))}),N(`You may use maps as they are, edit them or even create a new map from scratch.`),N(`Check out the {{- quickStart}}, {{- qaa}}, {{- video}} and {{- hotkeys}} for guidance.`,{quickStart:F(`${bu}/Quick-Start-Tutorial`,N(`Quick start tutorial`)),qaa:F(`${bu}/Q&A`,N(`Q&A page`)),video:F(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,N(`Video tutorial`)),hotkeys:F(`${bu}/Hotkeys`,N(`hotkeys`))}))}
  </p>
  <p>
    ${j(N(`Join our {{- discord}} and {{- reddit}} to ask questions, get help and share maps.`,{discord:F(`https://discordapp.com/invite/X7E84HU`,N(`Discord server`)),reddit:F(`https://www.reddit.com/r/FantasyMapGenerator/`,N(`Reddit community`))}),N(`The created maps can be used for free, even for commercial purposes.`))}
  </p>
  <p>
    ${j(N(`The project is under active development.`),N(`Creator and main maintainer: Azgaar.`),N(`To track the development progress see the {{- devboard}}.`,{devboard:F(`https://trello.com/b/7x832DG4/fantasy-map-generator`,N(`devboard`))}),N(`For older versions see the {{- changelog}}.`,{changelog:F(`${bu}/Changelog`,N(`changelog`))}),N(`Please report bugs {{- here}}.`,{here:F(`${yu}/issues`,N(`here`))}),N(`You can also contact me directly via {{- email}}.`,{email:`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${N(`email`)}</a>`}))}
  </p>
  <div
    style="
      background-color: #e85b46;
      padding: 0.4em;
      width: max-content;
      margin: 0.6em auto 0 auto;
      border: 1px solid #943838;
    "
  >
    <a
      href="https://www.patreon.com/azgaar"
      target="_blank"
      style="color: white; text-decoration: none; font-family: sans-serif"
    >
      <div>
        <div style="width: 0.8em; display: inline-block; padding: 0 0.2em; fill: white">
          <svg viewBox="0 0 569 546">
            <circle cx="362.589996" cy="204.589996" data-fill="1" id="Oval" r="204.589996" />
            <rect data-fill="2" height="545.799988" id="Rectangle" width="100" x="0" y="0" />
          </svg>
        </div>
        ${N(`SUPPORT ON PATREON`)}
      </div>
    </a>
  </div>
  <p>
    ${N(`Thanks for all supporters on {{- patreon}}!`,{patreon:`<a id="supportersLink" data-tip="${N(`Click to see list of supporters`)}">Patreon</a>`})}
  </p>
  <div style="display: flex; justify-content: center; padding: 0.4em; font-family: cursive">
    <a href="https://u24.gov.ua/" style="width: 80%" data-tip="${N(`Support Ukraine`)}" target="_blank">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">
        <rect width="100%" height="100%" fill="#005bbb"></rect>
        <rect y="50%" width="100%" height="50%" fill="#ffd500"></rect>
        <text x="50%" text-anchor="middle" font-size="5em" y="32%" fill="#f5f5f5">${N(`Support Ukraine`)}</text>
        <text x="50%" text-anchor="middle" font-size="4em" y="78%" fill="#005bdd">u24.gov.ua</text>
      </svg>
    </a>
  </div>
  <div style="text-align: left">
    <p>${N(`Check out our other projects`)}:</p>
    <div>• <a href="https://armoria.azgaarsfmg.com/" target="_blank">Armoria</a>: ${N(`a tool for creating coats of arms`)}</div>
    <div>• <a href="https://deorum.vercel.app" target="_blank">Deorum</a>: ${N(`gallery of fantasy characters`)}</div>
  </div>
  <ul class="share-buttons">
    <li>
      <a
        href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator%2F&quote="
        data-tip="${N(`Share on Facebook`)}"
        target="_blank"
        ><img alt="${N(`Share on Facebook`)}" src="images/Facebook.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="https://twitter.com/intent/tweet?source=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator&text=%23FantasyMapGenerator%0A%0Ahttps%3A//azgaar.github.io/Fantasy-Map-Generator"
        target="_blank"
        data-tip="${N(`Tweet`)}"
        ><img alt="${N(`Tweet`)}" src="images/Twitter.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://pinterest.com/pin/create/button/?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${N(`Pin it`)}"
        ><img alt="${N(`Pin it`)}" src="images/Pinterest.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://www.reddit.com/submit?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${N(`Submit to Reddit`)}"
        ><img alt="${N(`Submit to Reddit`)}" src="images/Reddit.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a href="https://discord.gg/X7E84HU" target="_blank" data-tip="${N(`Join Discord server`)}"
        ><img alt="${N(`Join Discord server`)}" src="images/Discord.png" loading="lazy"
      /></a>
    </li>
  </ul>
`;R(`aboutContent`).innerHTML=xu;function Su(){let e=window.innerWidth<800?2:5,t=vu.split(`
`).sort();V.message({title:N(`Patreon supporters`),width:`min-width`,message:`<ul style="column-count: ${e}; column-gap: 2em">${t.map(e=>`<li>${e}</li>`).join(``)}</ul>`})}R(`startTourButton`).addEventListener(`click`,()=>U.UiTour.start()),R(`getAppButton`).addEventListener(`click`,()=>U.AppOffer.open()),R(`supportersLink`).addEventListener(`click`,Su),document.addEventListener(`keydown`,Cu),document.addEventListener(`keyup`,wu);function Cu(e){if(!ku())return;let{code:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}=e;(n||r)&&t===`KeyS`?(e.preventDefault(),e.repeat||U.Save.toMachine(a)):(i&&!n&&!a&&e.preventDefault(),n&&[`KeyS`,`KeyC`].includes(t)&&e.preventDefault(),[`F1`,`F2`,`F6`,`F9`,`Tab`].includes(t)&&e.preventDefault(),Du(e)&&e.preventDefault())}function wu(e){if(!ku()||(e.stopPropagation(),options.map.viewOnly&&!Eu(e)))return;let{code:t,key:n,ctrlKey:r,metaKey:i,shiftKey:a,altKey:o}=e,s=r||i||n===`Control`;if(s&&t===`KeyS`)return;let c=(a||n===`Shift`)&&!o,l=o&&(a||n===`Shift`)&&!s,u=Sr(t),d=Au();if(Du(e))L(`battleRun`)?.click();else if(t===`Space`)Ou(e);else if(t===`F1`)U.ReleaseNotes.open();else if(t===`F2`)ds();else if(t===`F6`)U.Save.toStorage();else if(t===`F9`)U.Load.quickLoad();else if(t===`Tab`)El(e);else if(t===`Escape`)V.closeAll(void 0,{byEscape:!0}),Tl();else if(t===`Delete`)Nu();else if(t===`KeyO`&&L(`canvas3d`))k.View3d.toggleOptions();else if(s&&t===`KeyQ`)xa();else if(s&&t===`KeyC`)U.Save.toDropbox();else if(s&&t===`KeyZ`)L(`undo`)?.click();else if(s&&t===`KeyY`)L(`redo`)?.click();else if((c||l)&&t===`KeyH`)k.HeightmapEditor.open();else if((c||l)&&t===`KeyB`)k.BiomesEditor.open();else if((c||l)&&t===`KeyS`)k.StatesEditor.open();else if((c||l)&&t===`KeyP`)k.ProvincesEditor.open();else if((c||l)&&t===`KeyD`)k.DiplomacyOverview.open();else if((c||l)&&t===`KeyL`)k.LabelsOverview.open();else if((c||l)&&t===`KeyC`)k.CulturesEditor.open();else if((c||l)&&t===`KeyN`)k.NamesbasesOverview.open();else if((c||l)&&t===`KeyZ`)k.ZonesEditor.open();else if((c||l)&&t===`KeyR`)k.ReligionsEditor.open();else if((c||l)&&t===`KeyY`)k.EmblemsEditor.openDefault();else if((c||l)&&t===`KeyQ`)k.UnitsEditor.open();else if((c||l)&&t===`KeyO`)k.NotesEditor.open();else if((c||l)&&t===`KeyA`)k.ChartsOverview.open();else if((c||l)&&t===`KeyT`)k.BurgsOverview.open();else if((c||l)&&t===`KeyU`)k.RoutesOverview.open();else if((c||l)&&t===`KeyF`)k.FeaturesOverview.open();else if((c||l)&&t===`KeyV`)k.RiversOverview.open();else if((c||l)&&t===`KeyM`)k.MilitaryOverview.open();else if((c||l)&&t===`KeyK`)k.MarkersOverview.open();else if((c||l)&&t===`KeyE`)k.CellInfo.open();else if((c||l)&&t===`KeyG`)k.GoodsEditor.open();else if((c||l)&&t===`KeyJ`)k.JourneysOverview.open();else if((c||l)&&t===`KeyW`)k.WrapTool.open();else if((c||l)&&t===`KeyX`)k.DevelopmentEditor.open();else if((c||l)&&t===`Equal`&&!d)k.MeasurersEditor.open();else if(n===`!`)k.BurgCreator.toggle();else if(n===`@`)k.LabelCreator.toggle();else if(n===`#`)k.MarkerCreator.toggle();else if(n===`$`)k.RiverAutoCreator.toggle();else if(n===`%`)k.RouteCreator.open();else if(t===`BracketRight`)Mu(t);else if(t===`BracketLeft`&&Mu(t))return;else u&&(t!==`Equal`||!options.app.mode&&!d)?P.toggle(u):t===`ArrowLeft`?rr(10,0):t===`ArrowRight`?rr(-10,0):t===`ArrowUp`?rr(0,10):t===`ArrowDown`?rr(0,-10):n===`+`||n===`-`||n===`=`?ju(n,d):n===`0`?Zn(1e3):n===`1`?or(1):n===`2`?or(2):n===`3`?or(3):n===`4`?or(4):n===`5`?or(5):n===`6`?or(6):n===`7`?or(7):n===`8`?or(8):n===`9`&&or(9)}var Tu=[`Space`,`F1`,`F2`,`F9`,`Tab`,`Escape`,`KeyO`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`];function Eu({code:e,key:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}){return n||r||i?!1:Tu.includes(e)?!0:/^[\d=+-]$/.test(t)?!(a&&e===`Equal`):!a&&!!Sr(e)}function Du({code:e,ctrlKey:t,metaKey:n,altKey:r,shiftKey:i}){return e===`Space`&&!t&&!n&&!r&&!i&&V.isOpen(`battleScreen`)}function Ou(e){if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||Au())return;let t=document.activeElement;t&&t!==document.body||k.Omnibar.open()}function ku(){let e=document.activeElement,t=e?.tagName,n=e?.contentEditable;return!([`INPUT`,`SELECT`,`TEXTAREA`].includes(t??``)||t===`DIV`&&n===`true`||document.getSelection()?.toString())}function Au(){return[...document.querySelectorAll(`[data-brush-size]`)].find(e=>e.offsetParent)??null}function ju(e,t=Au()){if(t){let n=Number(t.dataset.keyStep)||5,r=e===`-`?-n:n,i=Number(t.getAttribute(`min`))||5,a=Number(t.getAttribute(`max`))||100;t.value=String(rt(+t.value+r,i,a)),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}else nr(e===`+`?1.2:.8)}function Mu(e){return!L(`brushesButtons`)?.querySelector(`button.pressed`)&&!Au()?!1:(ju(e===`BracketLeft`?`-`:`+`),!0)}function Nu(){let e=Array.from(document.querySelectorAll(`[role='dialog'] .fastDelete`)).find(e=>e.style.display!==`none`);e&&e.click();let t=Array.from(document.querySelectorAll(`[role='dialog']`)).filter(e=>e.style.display!==`none`);t.length&&t.forEach(e=>{e.querySelectorAll(`button`).forEach(e=>{e.textContent===N(`Remove`)&&e.click()})})}var Pu=new WeakMap;function Fu(e,t=`${e}Header`){let n=L(t);if(!n)return;let r=zu(n);Vu(e,n),Ru(n);for(let t of Array.from(n.querySelectorAll(`.sortable`)))t.addEventListener(`click`,()=>Lu(e,t));ur.onReset(e,`sorting`,()=>{Hu(n,r),Ru(n)})}function Iu(e,t){let n=t.classList.contains(`alphabetically`)?`name`:`number`,r=t.className.includes(`icon-sort`),i=t.className.includes(`-down`)?`-up`:`-down`;!r&&n===`name`&&(i=`-up`);let a=t.parentNode;for(let e of Array.from(a.querySelectorAll(`div.sortable`)))for(let t of Array.from(e.classList))t.includes(`icon-sort`)&&e.classList.remove(t);t.classList.add(`icon-sort-${n}${i}`),Bu(e,a)}function Lu(e,t){Iu(e,t),Ru(t.parentNode)}function Ru(e){let t=e.querySelector(`div[class*='icon-sort']`);if(!t)return;let n=t.dataset.sortby,r=t.classList.contains(`alphabetically`),i=t.className.includes(`-down`)?-1:1,a=e.nextElementSibling;Array.from(a.children).sort((e,t)=>{let a=r?e.dataset[n]:Number(e.dataset[n]),o=r?t.dataset[n]:Number(t.dataset[n]);return a===void 0||o===void 0?0:(a>o?1:a<o?-1:0)*i}).forEach(e=>{a.appendChild(e)})}function zu(e){let t=e.querySelector(`div[class*='icon-sort']`);return t?{sortBy:t.dataset.sortby,alphabetically:t.classList.contains(`alphabetically`),direction:t.className.includes(`-down`)?-1:1}:null}function Bu(e,t){let n=zu(t);n&&ur.set(e,`sorting`,n)}function Vu(e,t){let n=ur.get(e,`sorting`,()=>zu(t));n&&(Array.from(t.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===n.sortBy)?Hu(t,n):ur.remove(e,`sorting`))}function Hu(e,t){for(let t of Array.from(e.querySelectorAll(`.sortable`)))for(let e of Array.from(t.classList))e.includes(`icon-sort`)&&t.classList.remove(e);if(!t)return;let n=Array.from(e.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===t.sortBy);if(!n)return;let r=n.classList.contains(`alphabetically`)?`name`:`number`,i=t.direction===-1?`down`:`up`;n.classList.add(`icon-sort-${r}-${i}`)}function Uu(e,t,n){let r=n[t.sortBy];if(!r)return e;let i=e.map(e=>({item:e,key:r(e)}));i.sort((e,n)=>{if(t.alphabetically){let r=String(e.key),i=String(n.key);return(r>i?1:r<i?-1:0)*t.direction}return(Number(e.key)-Number(n.key))*t.direction});for(let t=0;t<i.length;t++)e[t]=i[t].item;return e}function Wu(e,t){let n=R(`${e}Header`),r=zu(n);Vu(e,n);for(let r of Array.from(n.querySelectorAll(`.sortable`)))r.addEventListener(`click`,()=>{Iu(e,r),t()});ur.onReset(e,`sorting`,()=>{Pu.delete(n),Hu(n,r),t()})}function Gu(e,t,n){let r=R(`${e}Header`),i=zu(r);if(!i)return t;let a={};for(let e of n)e.sortBy&&(a[e.key]=e.sortBy);let o=[i,...(Pu.get(r)||[]).filter(e=>e.sortBy!==i.sortBy)];Pu.set(r,o);for(let e of o.toReversed())Uu(t,e,a);return t}var Ku=`
  fill-box:not([disabled]) {
    cursor: pointer;
  }

  fill-box > svg {
    vertical-align: middle;
    pointer-events: none;
  }

  fill-box > svg > rect {
    stroke: #666666;
    stroke-width: 2;
  }
`,qu=document.createElement(`style`);qu.setAttribute(`type`,`text/css`),qu.innerHTML=Ku,document.head.appendChild(qu);var Ju=document.createElement(`template`);Ju.innerHTML=`
  <svg>
    <rect x="0" y="0" width="100%" height="100%">
  </svg>
`;function Yu(){H(this.tip)}var Xu=class extends HTMLElement{constructor(){super(),this.appendChild(Ju.content.cloneNode(!0)),this.querySelector(`rect`)?.setAttribute(`fill`,this.fill),this.querySelector(`svg`)?.setAttribute(`width`,this.size),this.querySelector(`svg`)?.setAttribute(`height`,this.size)}connectedCallback(){this.addEventListener(`mousemove`,Yu)}disconnectedCallback(){this.removeEventListener(`mousemove`,Yu)}get fill(){return this.getAttribute(`fill`)||`#333`}set fill(e){this.setAttribute(`fill`,e),this.querySelector(`rect`)?.setAttribute(`fill`,e)}get size(){return this.getAttribute(`size`)||`1em`}get tip(){return this.dataset.tip||j(N(`Fill style`),N(`Click to change`))}};customElements.define(`fill-box`,Xu);var Zu=`
  slider-input {
    display: flex;
    align-items: center;
    gap: .4em;
  }
`,Qu=document.createElement(`style`);Qu.setAttribute(`type`,`text/css`),Qu.innerHTML=Zu,document.head.appendChild(Qu);var $u=document.createElement(`template`);$u.innerHTML=`
  <input type="range" />
  <input type="number" />
`;var ed=class extends HTMLElement{static observedAttributes=[`min`,`max`,`step`];constructor(){super(),this.appendChild($u.content.cloneNode(!0));let e=this.querySelector(`input[type=range]`),t=this.querySelector(`input[type=number]`);e.min=t.min=this.getAttribute(`min`)||`0`,e.max=t.max=this.getAttribute(`max`)||`100`,e.step=t.step=this.getAttribute(`step`)||`1`,e.value=t.value=this.value||this.getAttribute(`value`)||`50`,e.addEventListener(`input`,this.handleEvent.bind(this)),t.addEventListener(`input`,this.handleEvent.bind(this)),e.addEventListener(`change`,this.handleEvent.bind(this)),t.addEventListener(`change`,this.handleEvent.bind(this))}attributeChangedCallback(e,t,n){if(n!==null)for(let t of this.querySelectorAll(`input`))t.setAttribute(e,n)}handleEvent(e){let t=e.target.value;if(Number.isNaN(Number(t))||t===``)return e.stopPropagation();let n=this.querySelector(`input[type=range]`),r=this.querySelector(`input[type=number]`);this.value=n.value=r.value=t,this.dispatchEvent(new CustomEvent(e.type,{detail:{value:t},bubbles:!0,composed:!0}))}set value(e){let t=this.querySelector(`input[type=range]`),n=this.querySelector(`input[type=number]`);t.value=n.value=e}get value(){return this.querySelector(`input[type=number]`).value}get valueAsNumber(){return this.querySelector(`input[type=number]`).valueAsNumber}};customElements.define(`slider-input`,ed);var td=(e,t)=>{z(`#debug`).selectAll(`text`).remove(),z(`#debug`).selectAll(`text`).data(e).enter().append(`text`).attr(`x`,(e,n)=>t[n][0]).attr(`y`,(e,n)=>t[n][1]).text(e=>e)},nd=(e,t)=>{let n=Pe(e),r=jt(e),i=fr.get(styles.heightmap.groups.landHeights.options.scheme);e=e.map(e=>1-Ye(e,r,n)),z(`#debug`).selectAll(`polygon`).remove(),z(`#debug`).selectAll(`polygon`).data(e).enter().append(`polygon`).attr(`points`,(e,n)=>String(vn.getPolygon(n,t))).attr(`fill`,e=>i(e)).attr(`stroke`,e=>i(e))},rd=e=>{z(`#debug`).select(`#connections`).remove();let t=z(`#debug`).append(`g`).attr(`id`,`connections`).attr(`stroke-width`,.8),n=e.cells.p,r=e.cells.routes;for(let e in r)for(let i in r[e]){let[a,o]=n[e],[s,c]=n[i],[l,u]=[(a+s)/2,(o+c)/2],d=r[e][i];t.append(`line`).attr(`x1`,a).attr(`y1`,o).attr(`x2`,l).attr(`y2`,u).attr(`data-id`,d).attr(`stroke`,Ln[d%12])}},id=([e,t],{color:n=`red`,radius:r=.5})=>{z(`#debug`).append(`circle`).attr(`cx`,e).attr(`cy`,t).attr(`r`,r).attr(`fill`,n)},ad=(e,{color:t=`red`,width:n=.5})=>{let r=It().curve(gr);z(`#debug`).append(`path`).attr(`d`,$e(r(e))).attr(`stroke`,t).attr(`stroke-width`,n).attr(`fill`,`none`)},od=`river-cells.river-points.river-ownership.river-ends.river-parent.river-sea.river-unique.river-outlet.route-points.route-steps.route-links.route-cache.journey-points.journey-steps.marker-cells.burg-cells.burg-positions.burg-features.burg-routes.burg-markets.cell-burgs.state-centers.state-capitals.state-provinces.province-centers.province-capitals.culture-centers.religion-centers.regiment-cells.zone-cells.market-centers.cell-owners.lake-links.cell-arrays.cell-values.feature-data`.split(`.`),sd=[`h`,`t`,`f`,`haven`,`harbor`,`biome`,`pop`,`s`,`culture`,`state`,`province`,`religion`,`burg`,`good`,`r`,`fl`,`conf`,`market`],cd=new class{rules=od;check(){let e=new Map,t=(t,n)=>{let r=e.get(t)??[];r.push(String(n)),e.set(t,r)},{cells:n,features:r}=pack,i=n.i.length,a=e=>Number.isInteger(e)&&e>=0&&e<i,o=e=>a(e)&&!Pt(e,pack),s=(e,t)=>e===t||n.c[e]?.includes(t),c=e=>{let t=-1;for(let n=e.length-1;n>=0;n--){let[r,i,o]=e[n];if(!a(o))return!0;let c=B.findCell(r,i);if(!s(o,c)&&!(a(t)&&s(t,c)))return!0;e[n-1]?.[2]!==o&&(t=o)}return!1},l=(e=[])=>e.filter(e=>e.i&&!e.removed),u=(e,t)=>!(!e[t]?.i||e[t].removed),d=e=>a(e)&&r[n.f[e]]?.type===`ocean`,{width:f,height:p}=options.map.graph,m=(e,t)=>e>0&&e<f&&t>0&&t<p,h=new Set(pack.rivers.map(e=>e.i));for(let e of pack.rivers){if(!Array.isArray(e.cells)){t(`river-cells`,e.i);continue}(e.cells.some(e=>e!==-1&&!a(e))||e.points&&e.points.length!==e.cells.length)&&t(`river-cells`,e.i),e.points?.some((t,n)=>a(e.cells[n])&&B.findCell(...t)!==e.cells[n])&&t(`river-points`,e.i),e.cells.some(e=>o(e)&&!h.has(n.r[e]))&&t(`river-ownership`,e.i),a(e.source)&&(a(e.mouth)||e.mouth===-1)||t(`river-ends`,e.i),e.parent&&!h.has(e.parent)&&t(`river-parent`,e.i),e.cells.slice(0,-1).some(d)&&t(`river-sea`,e.i);let r=e.cells.filter((t,n)=>t!==-1&&t!==e.cells[n-1]);new Set(r).size!==r.length&&t(`river-unique`,e.i);let i=e.cells.indexOf(-1),s=e.points?.at(-1);i!==-1&&(i<e.cells.length-1||s&&m(...s))&&t(`river-outlet`,e.i)}let g=new Set(pack.routes.map(e=>e.i)),_=new Set;for(let e of pack.routes){c(e.points)&&t(`route-points`,e.i);for(let n=1;n<e.points.length;n++){let[r,i]=[e.points[n-1][2],e.points[n][2]];_.add(`${r}-${i}`).add(`${i}-${r}`),a(r)&&a(i)&&!s(r,i)&&t(`route-steps`,e.i)}}for(let[e,r]of Object.entries(n.routes??{}))for(let[n,i]of Object.entries(r))a(+e)&&a(+n)&&g.has(i)&&_.has(`${e}-${n}`)||t(`route-links`,e);let v=S.connections;for(let e of v?.keys()??[])_.has(e)||t(`route-cache`,e);for(let e of pack.journeys??[])for(let n of e.segments){let{points:r}=n;c(r)&&t(`journey-points`,e.i),he.getDomain(n.transport)!==`air`&&r.some(([,,e],t)=>t&&a(e)&&!s(r[t-1][2],e))&&t(`journey-steps`,e.i)}for(let e of pack.markers)a(e.cell)&&B.findCell(e.x,e.y)===e.cell||t(`marker-cells`,e.i);let y=new Set,ee=new Set((pack.markets??[]).map(e=>e.i));for(let e of l(pack.burgs)){(!o(e.cell)||n.burg[e.cell]!==e.i||y.has(e.cell))&&t(`burg-cells`,e.i),y.add(e.cell),a(e.cell)&&B.findCell(e.x,e.y)!==e.cell&&t(`burg-positions`,e.i);let i=e.port?r[e.port]:void 0;(e.feature!==n.f[e.cell]||e.port&&(!i||i.land))&&t(`burg-features`,e.i),a(e.cell)&&!Object.keys(n.routes?.[e.cell]??{}).length&&t(`burg-routes`,e.i),ee.has(n.market?.[e.cell]??0)||t(`burg-markets`,e.i)}for(let e=0;e<i;e++){let r=n.burg[e];r&&(!u(pack.burgs,r)||pack.burgs[r].cell!==e)&&t(`cell-burgs`,e)}for(let e of l(pack.states)){let r=pack.burgs[e.capital];!e.capital||!u(pack.burgs,e.capital)?t(`state-capitals`,e.i):e.center!==r.cell&&t(`state-centers`,e.i),!e.capital&&n.state[e.center]!==e.i&&t(`state-centers`,e.i),e.provinces?.some(e=>!u(pack.provinces,e))&&t(`state-provinces`,e.i);for(let n of e.military??[])a(n.cell)||t(`regiment-cells`,`${e.i}-${n.i}`)}for(let e of l(pack.provinces)){e.burg&&!u(pack.burgs,e.burg)&&t(`province-capitals`,e.i);let r=n.province[e.center]===e.i;(!a(e.center)||!r&&pack.burgs[e.burg]?.cell!==e.center)&&t(`province-centers`,e.i)}for(let e of l(pack.cultures))o(e.center)||t(`culture-centers`,e.i);for(let e of l(pack.religions))o(e.center)||t(`religion-centers`,e.i);for(let e of pack.zones)e.cells.some(e=>!a(e))&&t(`zone-cells`,e.i);for(let e of pack.markets??[])u(pack.burgs,e.centerBurgId)||t(`market-centers`,e.i);let te=[[n.state,pack.states],[n.culture,pack.cultures],[n.province,pack.provinces],[n.religion,pack.religions]];for(let[e,n]of te)for(let r=0;r<i;r++)e?.[r]&&!u(n,e[r])&&t(`cell-owners`,r);for(let e of r)e?.type===`lake`&&(e.outlet&&!h.has(e.outlet)||e.inlets?.some(e=>!h.has(e)))&&t(`lake-links`,e.i);for(let e of sd)n[e]?.length!==i&&t(`cell-arrays`,e);for(let e=0;e<i;e++)(!Number.isFinite(n.pop?.[e])||o(e)&&!n.biome?.[e])&&t(`cell-values`,e);for(let e of r)e&&(!e.name||e.type!==`ocean`&&!e.group)&&t(`feature-data`,e.i);return od.flatMap(t=>{let n=e.get(t);return n?[{rule:t,count:n.length,examples:n.slice(0,5)}]:[]})}},ld=new class{smoothHeightmap(){grid.cells.h.forEach((e,t)=>{let n=[e,...grid.cells.c[t].map(e=>grid.cells.h[e])],r=be(n);grid.cells.h[t]=Pt(t,grid)?Math.min(r,19):Math.max(r,20)})}resamplePrimaryGridData(e,t,n,r){grid.cells.h=new Uint8Array(grid.points.length),grid.cells.temp=new Int8Array(grid.points.length),grid.cells.prec=new Uint8Array(grid.points.length);let i=Mt(t.cells.p.map(([e,t],n)=>[e,t,n]));grid.points.forEach(([r,a],o)=>{let[s,c]=n(r,a),l=i.find(s,c,1/0)?.[2];if(l===void 0)return;let u=t.cells.g[l];grid.cells.h[o]=e.cells.h[u],grid.cells.temp[o]=e.cells.temp[u],grid.cells.prec[o]=e.cells.prec[u]}),r>=2&&this.smoothHeightmap()}process(e){let{projection:t,inverse:n,scale:r}=e,i=structuredClone(grid),a=pr.snapshot();if(options.map.graph.points=ge(options.generation.graph.density),grid=vn.generate(options.map.seed),pack={},this.resamplePrimaryGridData(i,a.pack,n,r),He.markupGrid(),vn.addDeepDepressionLakes(),vn.openNearSeaLakes(),Me.calculate(),Tn.generate(),B.generate(),!pack.cells.i.length)throw Error(`The area holds no land`);He.markupPack(),wn.generate(),an.createDefaultRuler(),pr.restore(a,{projection:t,inverse:n,scale:r,rivers:`restore`,relief:!1})}},ud=e=>{let t=new SpeechSynthesisUtterance(e),n=speechSynthesis.getVoices();n.length&&(t.voice=n[Number(options.app.ui.speakerVoice)]??t.voice),speechSynthesis.speak(t)},dd={get pack(){return pack},get grid(){return grid},get options(){return options},get styles(){return styles},...xt,...Fn,...Ct,...qn,...Nt,...Te,...Ot,...qe,...Ce,...p,...ze,...it,...gn,speak:ud,getFileName:mr,VERSION:Yt,DEAL_KINDS:Le,mapHistory:Vt,log:W,fonts:Wn,heightmapTemplates:Ae,precreatedHeightmaps:Ys,Accounts:Dn,AddedLabels:rn,Biomes:Sn,Burgs:Ve,Coastline:re,Coordinates:Me,Cultures:Xr,CustomIcons:ke,Deals:ve,Development:y,EconomyDebug:on,Emblems:E,ErasePipeline:Zi,Features:He,GenerationPipeline:Xi,Goods:x,Corruption:ln,GraphOverride:hn,Grid:vn,HeightmapGenerator:Cn,Ice:wn,IconSets:me,Icons:xe,Journeys:zn,Labels:l,Lakes:_,Legends:gt,Dates:oe,Events:a,Lore:si,MapEntities:Ue,MapIntegrity:cd,MapRestoration:pr,Markers:Yi,Markets:Oe,Measurers:an,Military:On,NameBases:u,Names:t,Notes:Bn,Ocean:ct,Options:w,Output:dn,Pack:B,Pins:O,Population:b,Precipitation:st,Production:sn,Prosperity:fn,Provinces:ne,Relief:ie,Religions:oi,Resample:ld,Rivers:i,Routes:S,Stability:kn,StateOrders:un,States:o,Styles:G,Tags:s,Taxes:mn,Temperature:Tn,Trade:cn,TradeRoutes:pn,TradeTraffic:_t,Transports:he,Zones:Jr,Layers:P,ViewportLayers:bt,TradeAnimation:pt,EmblemRenderer:yt,getLabelsData:ft,fitLegendBox:ht,Controllers:k,Services:U,tip:H,clearMainTip:Gt,Dialog:V,zoomTo:tr,resetZoom:Zn,setMapZoom:or,setZoomExtent:$n,setTranslateExtent:Qn,invokeActiveZooming:er,regenerateMap:us,regeneratePrompt:ds,generateMapWithSeed:Fr,restoreSeed:Lr,showSeedHistoryDialog:Ir,applyLayersPreset:Nl,applyURLLayers:Pl,toggleOptions:El,hideOptions:Tl,changeCellsDensity:Sc,initiateAutosave:_a,toggleSaveReminder:xa,copyMapURL:Lo,cleanupData:qt,drawCellsValue:(e,t=pack.cells.p)=>td(e,t),drawPolygons:e=>nd(e,grid),drawRouteConnections:()=>rd(pack),drawPoint:id,drawPath:ad,getVertexPath:e=>ae(e,pack)};Object.defineProperty(window,"FMG",{value:dd}),Oo({generate:ls,regenerateMap:us,regeneratePrompt:ds,syncOptionInputs:dc,changeCellsDensity:Sc,openTab:Dl,pickMapFile:_l,showExportPane:tl,applyLayersPreset:Nl,applyURLLayers:Pl,mapCommands:Xl,openEconomyRegeneration:nu,openMilitaryRegeneration:ru,isLinkable:Yl});export{_r as $,ro as A,ha as B,Ao as C,Za as D,uo as E,Ua as F,ta as G,sa as H,ao as I,Ki as J,Zi as K,Ma as L,Aa as M,Qa as N,eo as O,no as P,Jr as Q,pa as R,Po as S,wa as T,aa as U,oa as V,ra as W,oi as X,si as Y,Xr as Z,Ys as _,Fu as a,as as b,cs as boot,Wl as c,Vl as d,yr as et,Hl as f,$s as g,Sl as h,Ru as i,ho as j,to as k,ql as l,Jl as m,ld as n,Wu as o,Gl as p,Yi as q,cd as r,Gu as s,ud as t,gr as tt,Ul as u,Ls as v,Do as w,Fo as x,es as y,da as z};