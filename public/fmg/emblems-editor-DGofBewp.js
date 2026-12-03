import{i as e,r as t,z as n}from"./node-utils-B_ltDMkX.js";import{IconPicker as r}from"./icon-picker-WwZu0L16.js";import{n as i,t as a}from"./pictures-co8f5qpO.js";import{t as o}from"./tinctures-CsgIeV6I.js";import{Ir as s,Nr as c,g as l,m as u,nt as d,zr as f}from"./options-model-5xFa6JmK.js";import{t as p}from"./drag-BXCN7TKi.js";import{it as m,lt as ee,ut as h,vt as g}from"./layers-XYyzdWve.js";import{cloneEmblem as te,emblemURL as ne,loadEmblemIcons as _}from"./emblem-image-DgLoclGO.js";import{n as v}from"./file-name-B95gRTjS.js";import{t as y}from"./dialog-BN3orRyU.js";import{r as re}from"./highlight-DyxbT3Zr.js";import{s as b,t as ie}from"./tooltips-i3Zr-sKu.js";import{f as ae}from"./notices-D7fQ2RK_.js";import{r as oe}from"./local-db-TeeI9UQv.js";import{D as x,p as S,r as C,u as w,w as T}from"./index-B8E37wA2.js";import{t as se}from"./drawability-DB-r3Q1K.js";var ce=s({type:c(`armoria:coa`),version:c(1),session:f(),coa:i.schema,svg:f()}),le=class{sessions=new Map;start(e,t,n,r=new URL(i.GUI).origin){for(let[e,n]of this.sessions)n.key===t&&this.sessions.delete(e);let a=crypto.randomUUID();return this.sessions.set(a,{target:e,key:t,map:n,origin:r}),a}receive(e,t){let n=ce.safeParse(e.data);if(!n.success)return null;let{session:r,coa:i,svg:a}=n.data,o=this.sessions.get(r);return!o||e.origin!==o.origin||o.map!==t?null:{target:o.target,coa:i,svg:a}}},ue=C(`Size of this emblem, 0 hides it. Change a whole category in Menu ⭢ Style ⭢ Emblems`),de=`
  #emblemEditor { padding: .5em .7em .6em; }
  #emblemEditor > div { width: auto; }
  #emblemEditor .preview { width: 12em; height: 12em; margin: 0 auto .2em; }
  #emblemEditor .preview svg { width: 100%; height: 100%; overflow: visible; }
  #emblemArmiger { display: block; margin-bottom: .5em; text-align: center; }
  #emblemEditor .fields { display: grid; grid-template-columns: 6.4em minmax(0, 1fr); align-items: center; gap: .3em .4em; }
  #emblemEditor .fields .row { display: contents; }
  #emblemEditor .fields .row.hidden { display: none; }
  #emblemEditor .tincture { display: flex; align-items: center; gap: .35em; }
  #emblemEditor .tincture select { flex: 1; min-width: 0; }
  #emblemEditor .swatch { flex: none; width: 1.1em; height: 1.1em; border: 1px solid #0006; border-radius: 2px; }
  #emblemEditor .fields label { white-space: nowrap; padding: .15em .35em; border-radius: 3px; transition: background-color .3s ease-out; }
  #emblemEditor .fields label.active { background-color: #54ca7733; font-weight: bold; }
  #emblemEditor .fields select { width: 100%; min-width: 0; margin: 0; }
  #emblemEditor .fields hr { grid-column: 1 / -1; width: 100%; margin: .2em 0; border: 0; border-top: 1px solid #0000001f; }
  #emblemEditor .size { display: flex; align-items: center; gap: .4em; }
  #emblemEditor .size input[type="range"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .size input[type="number"] { width: 3.8em; margin: 0; }
  #emblemEditor .armoria { margin-top: .6em; }
  #emblemEditor .armoria button { width: 100%; margin: 0; padding: .4em; font-weight: bold; }
  #emblemEditor .armoria p { margin: .3em 0 0; font-size: .85em; opacity: .75; text-align: center; }
  #emblemEditor .toolbar { display: grid; grid-template-columns: repeat(7, 1fr); gap: .25em; margin-top: .7em; }
  #emblemEditor .control { display: flex; align-items: center; gap: .3em; margin-top: .4em; }
  #emblemEditor .control.hidden { display: none; }
  #emblemEditor .control input[type="text"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .control input[type="number"] { width: 4.6em; margin: 0; }
  #emblemEditor .control button { margin: 0; }
  #emblemEditor #emblemDownloadControl button { flex: 1; }
  #emblemEditor #emblemPasteControl { flex-direction: column; align-items: stretch; }
  #emblemPaste { box-sizing: border-box; width: 100%; height: 18em; margin: 0; resize: vertical; font: .85em/1.3 monospace; white-space: pre; tab-size: 2; }
`,E,D,O,k,A=new le,j=i.GUI;async function fe(){let e=pack.states.find(e=>e.i&&!e.removed&&e.coa),t=pack.burgs.find(e=>e.i&&!e.removed&&e.coa),n=e?`state`:`burg`,r=e??t;if(!r?.coa){b(C(`No emblems to edit, please generate states and burgs first`),!1,`error`);return}let i=`${n}COA${r.i}`;await h.trigger(i,r.coa),M(n,i,r)}function M(e,t,n,r){if(!options.app.mode){if(!t&&r)me(r);else{if(!e||!t||!n?.coa)return;E=e,D=t,O=n}pe(),Ne(),k?.(),k=ee(Ne),N(),y.open(`emblemEditor`,{title:C(`Edit Emblem`),resizable:!0,width:`22em`,height:`auto`,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},onClose:Pe})}}function pe(){y.destroy(`emblemEditor`);let e=`<div id="emblemEditor" class="dialog stable">
      <style>${de}</style>
      <div class="preview"><svg viewBox="0 0 200 200"><use id="emblemImage"></use></svg></div>
      <b id="emblemArmiger"></b>
      <div class="fields">
        <label for="emblemStates" data-tip="${C(`Select state`)}">${C(`State`)}</label>
        <select id="emblemStates" data-tip="${C(`Select state`)}"></select>
        <label for="emblemProvinces" data-tip="${C(`Select province in state`)}">${C(`Province`)}</label>
        <select id="emblemProvinces" data-tip="${C(`Select province in state`)}"></select>
        <label for="emblemBurgs" data-tip="${C(`Select burg in province or state`)}">${C(`Burg`)}</label>
        <select id="emblemBurgs" data-tip="${C(`Select burg in province or state`)}"></select>
        <hr />
        <div id="emblemShapeRow" class="row">
        <label for="emblemShapeSelector" data-tip="${C(`Select shape of the emblem`)}">${C(`Shape`)}</label>
          <select id="emblemShapeSelector" data-tip="${C(`Select shape of the emblem`)}">
            <option value="">${C(`None`)}</option>
            <optgroup label="${C(`Basic`)}">
              <option value="heater">${C(`Heater`)}</option>
              <option value="spanish">${C(`Spanish`)}</option>
              <option value="french">${C(`French`)}</option>
            </optgroup>
            <optgroup label="${C(`Regional`)}">
              <option value="horsehead">${C(`Horsehead`)}</option>
              <option value="horsehead2">${C(`Horsehead Edgy`)}</option>
              <option value="polish">${C(`Polish`)}</option>
              <option value="hessen">${C(`Hessen`)}</option>
              <option value="swiss">${C(`Swiss`)}</option>
            </optgroup>
            <optgroup label="${C(`Historical`)}">
              <option value="boeotian">${C(`Boeotian`)}</option>
              <option value="roman">${C(`Roman`)}</option>
              <option value="kite">${C(`Kite`)}</option>
              <option value="oldFrench">${C(`Old French`)}</option>
              <option value="renaissance">${C(`Renaissance`)}</option>
              <option value="baroque">${C(`Baroque`)}</option>
            </optgroup>
            <optgroup label="${C(`Specific`)}">
              <option value="targe">${C(`Targe`)}</option>
              <option value="targe2">${C(`Targe`)} 2</option>
              <option value="pavise">${C(`Pavise`)}</option>
              <option value="wedged">${C(`Wedged`)}</option>
              <option value="embowed">${C(`Embowed`)}</option>
            </optgroup>
            <optgroup label="${C(`Banner`)}">
              <option value="flag">${C(`Flag`)}</option>
              <option value="pennon">${C(`Pennon`)}</option>
              <option value="guidon">${C(`Guidon`)}</option>
              <option value="banner">${C(`Banner`)}</option>
              <option value="dovetail">${C(`Dovetail`)}</option>
              <option value="gonfalon">${C(`Gonfalon`)}</option>
              <option value="pennant">${C(`Pennant`)}</option>
            </optgroup>
            <optgroup label="${C(`Simple`)}">
              <option value="round">${C(`Round`)}</option>
              <option value="oval">${C(`Oval`)}</option>
              <option value="vesicaPiscis">${C(`Vesica Piscis`)}</option>
              <option value="square">${C(`Square`)}</option>
              <option value="diamond">${C(`Diamond`)}</option>
              <option value="hexagon">${C(`Hexagon`)}</option>
            </optgroup>
            <optgroup label="${C(`Fantasy`)}">
              <option value="fantasy1">${C(`Fantasy`)} 1</option>
              <option value="fantasy2">${C(`Fantasy`)} 2</option>
              <option value="fantasy3">${C(`Fantasy`)} 3</option>
              <option value="fantasy4">${C(`Fantasy`)} 4</option>
              <option value="fantasy5">${C(`Fantasy`)} 5</option>
            </optgroup>
            <optgroup label="${C(`Middle Earth`)}">
              <option value="noldor">${C(`Noldor`)}</option>
              <option value="gondor">${C(`Gondor`)}</option>
              <option value="easterling">${C(`Easterling`)}</option>
              <option value="erebor">${C(`Erebor`)}</option>
              <option value="ironHills">${C(`Iron Hills`)}</option>
              <option value="urukHai">${C(`UrukHai`)}</option>
              <option value="moriaOrc">${C(`Moria Orc`)}</option>
            </optgroup>
          </select>
        </div>
        <div id="emblemFieldRow" class="row">
          <label for="emblemField" data-tip="${C(`Tincture of the field`)}">${C(`Field`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemField"></select></div>
        </div>
        <div id="emblemChargeRows" class="row">
          <label for="emblemChargeTincture" data-tip="${C(`Tincture of the main charge. A raster picture keeps its own colours`)}">${C(`Charge`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemChargeTincture"></select></div>
          <label for="emblemChargeSizeNumber" data-tip="${C(`Size of the main charge`)}">${C(`Charge size`)}</label>
          <div class="size" data-tip="${C(`Size of the main charge`)}">
            <input id="emblemChargeSizeSlider" type="range" min=".2" max="3" step=".05" />
            <input id="emblemChargeSizeNumber" type="number" min=".2" max="3" step=".05" />
          </div>
        </div>
        <label for="emblemSizeNumber" data-tip="${ue}">${C(`Map size`,{context:`emblem`})}</label>
        <div class="size" data-tip="${ue}">
          <input id="emblemSizeSlider" type="range" min="0" max="5" step=".1" />
          <input id="emblemSizeNumber" type="number" min="0" max="5" step=".1" />
        </div>
      </div>
      <div class="armoria">
        <button id="emblemsArmoria" type="button" data-tip="${C(`Open the emblem in Armoria, the heraldry editor: your changes show on the map as you make them`)}"><span class="icon-font"></span> ${C(`Edit in Armoria`)}</button>
      </div>
      <div class="toolbar">
        <button id="emblemsPaste" data-tip="${C(`Edit the COA string by hand, or paste an Armoria edit link, API link or COA string`)}" class="icon-pencil"></button>
        <button id="emblemsCharge" data-tip="${C(`Set the charge: choose, link or upload a picture to place on the field`)}" class="icon-chess-knight"></button>
        <button id="emblemsUpload" data-tip="${C(`Replace the whole emblem with a picture: choose, link or upload an image, such as a ready coat of arms`)}" class="icon-shield-alt"></button>
        <button id="emblemsDownload" data-tip="${C(`Download the emblem as an image`)}" class="icon-download"></button>
        <button id="emblemsGallery" data-tip="${C(`Download all emblems as an HTML gallery (open it in a browser; preparing takes a while)`)}" class="icon-layer-group"></button>
        <button id="emblemsRegenerate" data-tip="${C(`Regenerate the emblem`)}" class="icon-shuffle"></button>
        <button id="emblemsFocus" data-tip="${C(`Show the area or place of the emblem`)}" class="icon-target"></button>
      </div>
      <div id="emblemPasteControl" class="control hidden">
        <textarea id="emblemPaste" spellcheck="false" placeholder="${C(`Armoria link or COA string`)}" data-tip="${C(`The emblem's COA string: edit it, or replace it with an Armoria link or COA string, then Apply`)}"></textarea>
        <button id="emblemPasteApply" type="button" data-tip="${C(`Apply the pasted emblem`)} (Ctrl+Enter)">${C(`Apply`)}</button>
      </div>
      <div id="emblemDownloadControl" class="control hidden">
        <input id="emblemsDownloadSize" data-tip="${C(`Image size in pixels`)}" type="number" value="500" step="100" min="100" max="10000" />
        <span>px</span>
        <button id="emblemsDownloadSVG" data-tip="${C(`Scalable vector image: best quality, opens in a browser or Inkscape`)}">SVG</button>
        <button id="emblemsDownloadPNG" data-tip="${C(`Lossless raster image with a transparent background`)}">PNG</button>
        <button id="emblemsDownloadJPG" data-tip="${C(`Compressed raster image on a white background`)}">JPG</button>
      </div>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`emblemStates`).oninput=he,t(`emblemProvinces`).oninput=ge,t(`emblemBurgs`).oninput=_e,t(`emblemShapeSelector`).oninput=ve,t(`emblemField`).oninput=ye,t(`emblemChargeTincture`).oninput=be,t(`emblemChargeSizeSlider`).oninput=L,t(`emblemChargeSizeNumber`).oninput=L,t(`emblemSizeSlider`).oninput=V,t(`emblemSizeNumber`).oninput=V,t(`emblemsRegenerate`).onclick=we,t(`emblemsArmoria`).onclick=Te,t(`emblemsCharge`).onclick=()=>J(`charge`),t(`emblemsUpload`).onclick=()=>J(`whole`),t(`emblemsPaste`).onclick=()=>Y(`emblemPasteControl`),t(`emblemPasteApply`).onclick=()=>void W();let n=t(`emblemPaste`);n.onkeydown=e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&W()},n.onpaste=()=>setTimeout(U),n.onchange=U,t(`emblemsDownload`).onclick=()=>Y(`emblemDownloadControl`),t(`emblemsDownloadSVG`).onclick=()=>X(`svg`),t(`emblemsDownloadPNG`).onclick=()=>X(`png`),t(`emblemsDownloadJPG`).onclick=()=>X(`jpeg`),t(`emblemsGallery`).onclick=ke,t(`emblemsFocus`).onclick=Ce}function me(e){let t=e.parentNode,n=t.id===`burgEmblems`?`burg`:t.id===`provinceEmblems`?`province`:`state`,r=+e.dataset.i,i=Q(n,r);if(!i)throw Error(`Cannot edit ${n} emblem ${r}`);E=n,D=`${E}COA${r}`,O=i}function N(){let e=E,n=O,r=t(`emblemStates`),i=t(`emblemProvinces`),a=t(`emblemBurgs`),o=0,s=0,c=0;for(let[t,n]of[[r,`state`],[i,`province`],[a,`burg`]])t.previousElementSibling?.classList.toggle(`active`,e===n);e===`state`?o=n.i:e===`province`?(s=n.i,o=pack.states[n.state].i):(c=n.i,s=pack.cells.province[n.cell]?pack.provinces[pack.cells.province[n.cell]].i:0,o=n.state??0);let l=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);r.options.length=0,l.filter(e=>!e.state).length&&r.options.add(new Option(pack.states[0].name,`0`,!1,!o)),pack.states.filter(e=>e.i&&!e.removed).forEach(e=>{r.options.add(new Option(e.name,String(e.i),!1,e.i===o))}),i.options.length=0,i.options.add(new Option(``,`0`,!1,!s)),pack.provinces.filter(e=>!e.removed&&e.state===o).forEach(e=>{i.options.add(new Option(e.name,String(e.i),!1,e.i===s))}),a.options.length=0,a.options.add(new Option(``,`0`,!1,!c)),l.filter(e=>s?pack.cells.province[e.cell]===s:e.state===o).forEach(e=>{a.options.add(new Option(e.capital?`👑 ${e.name}`:e.name,String(e.i),!1,e.i===c))}),a.options[0].disabled=!0,h.trigger(D,n.coa),P()}function P(){let e=O;if(!e.coa)return;t(`emblemImage`).setAttribute(`href`,`#${D}`);let n=e.fullName||e.name;E===`burg`&&(n=C(`Burg of {{- burg}}`,{burg:n})),t(`emblemArmiger`).textContent=n??``;let r=t(`emblemShapeSelector`);r.value=e.coa.shield??(`icon`in e.coa?``:`heater`);let i=e.coa,a=I(),o=!!a&&!d.chargeIcon(a.charge)&&!!l.kind(a.charge);t(`emblemShapeRow`).classList.toggle(`hidden`,!o&&!(`icon`in i)),t(`emblemFieldRow`).classList.toggle(`hidden`,!o),t(`emblemChargeRows`).classList.toggle(`hidden`,!o),o&&!(`icon`in i)&&B(`emblemField`,i.t1),o&&a&&(B(`emblemChargeTincture`,a.t),t(`emblemChargeSizeSlider`).value=String(a.size??1),t(`emblemChargeSizeNumber`).value=String(a.size??1));let s=t(`emblemPaste`);if(document.activeElement!==s){let e=H(i);s.value=e?JSON.stringify(e,null,2):``}let c=e.coa.size??1;t(`emblemSizeSlider`).value=String(c),t(`emblemSizeNumber`).value=String(c)}function he(){let e=+t(`emblemStates`).value;if(e){if(!$(`state`,e))return}else{let e=pack.burgs.filter(e=>e.i&&!e.removed&&!e.state);if(!e.length||!$(`burg`,e[0].i))return}N()}function ge(){let e=+t(`emblemProvinces`).value;if(e){if(!$(`province`,e))return}else if(!$(`state`,+t(`emblemStates`).value))return;N()}function _e(){$(`burg`,+t(`emblemBurgs`).value)&&N()}function ve(){let n=t(`emblemShapeSelector`),r=n.value,i=O.coa;if(r)`icon`in i?O.coa=F(i.icon,r,i):i.shield=r;else if(!(`icon`in i)){let e=i.charges?.[0]&&d.chargeArt(i.charges[0].charge);if(!e){n.value=i.shield??`heater`,b(C(`Only an emblem with a charge can show it without a shield`),!1,`warn`);return}O.coa={icon:e,...d.placement(i)}}K(i),e(D)?.remove(),h.trigger(D,O.coa),m(E,O.i),P()}function F(e,t,n){return{t1:`argent`,shield:t,charges:[{charge:d.chargeOf(e),t:`gules`,p:`e`,size:1.5}],...d.placement(n)}}function I(){let e=O.coa;return`icon`in e?void 0:e.charges?.[0]}function ye(){let e=O.coa;`icon`in e||(e.t1=t(`emblemField`).value,R())}function be(){let e=I();e&&(e.t=t(`emblemChargeTincture`).value,R())}function L(e){let t=I(),n=+e.currentTarget.value;t&&n>0&&(t.size=n,R())}function R(){h.trigger(D,O.coa),P()}var z=[[C(`Metals`),o.metals],[C(`Colours`),o.colours],[C(`Stains`),o.stains]];function B(e,n){let r=t(e);r.innerHTML=(z.some(([,e])=>n in e)?``:`<option value="${S(n)}">${S(xe(n))}</option>`)+z.map(([e,t])=>`<optgroup label="${e}">${Object.keys(t).map(e=>`<option value="${e}">${w(e)}</option>`).join(``)}</optgroup>`).join(``),r.value=n,r.previousElementSibling.style.background=Se(n)}function xe(e){let[t,n,r]=e.split(`-`);return r?`${w(t.replace(`semy_of_`,`semy of `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}: ${n} and ${r}`:e}function Se(e){let[,t,n]=e.split(`-`);return n?`repeating-linear-gradient(45deg, ${g[t]??t} 0 3px, ${g[n]??n} 3px 6px)`:g[e]??e}function Ce(){re(E,O)}function V(e){let n=T(+e.currentTarget.value||0,0,5);t(`emblemSizeSlider`).value=String(n),t(`emblemSizeNumber`).value=String(n);let{x:r,y:i}=O.coa;d.place(`${E}:${O.i}`,r??null,i??null,n),m(E,O.i)}function we(){let e=O.coa;d.regenerateOne(`${E}:${O.i}`),K(e),h.trigger(D,O.coa),m(E,O.i),P()}function H(e){if(`icon`in e)return i.pictureCoa(u.get(e.icon));let{size:t,x:n,y:r,...a}=e;return a}function Te(){let e=H(O.coa)??{t1:`sable`};e.charges?.some(({charge:e})=>!d.chargeIcon(e)&&l.kind(e))&&b(C(`Armoria cannot show pictures from the icon library: those charges are missing there`),!1,`warn`,6e3);let t=A.start({type:E,id:O.i,entity:O,queue:Promise.resolve()},`${E}:${O.i}`,options.map,new URL(j).origin),n=new URL(j);n.searchParams.set(`coa`,JSON.stringify(e)),n.searchParams.set(`from`,`FMG`),n.searchParams.set(`session`,t),n.searchParams.set(`returnOrigin`,location.origin),ae(n.href)}function U(){let e=t(`emblemPaste`);try{e.value=JSON.stringify(i.parse(e.value),null,2)}catch{}}async function W(){try{let e=t(`emblemPaste`).value;await G(E,O.i,i.parse(e))}catch(e){b(e.message,!1,`error`,6e3)}}async function G(e,t,n,r){let i=Q(e,t);if(!i)return;let o=options.map,s=i.coa;if(se(n))i.coa={...n,...d.placement(s)};else{if(!r)throw Error(C(`This COA uses art FMG cannot draw`));let t=Ee(s),c=t??u.newId(),l=new File([r],`armoria.svg`,{type:`image/svg+xml`}),f=await a.fromFile(l,c,`emblem`);if(options.map!==o||Q(e,i.i)!==i)return;t?u.update(t,{...f,coa:n}):u.add({id:c,...f,coa:n}),i.coa={icon:c,...d.placement(i.coa)},t||b(C(`This COA uses art FMG cannot draw`),!1,`warn`,5e3)}K(s),q(e,t)&&(h.trigger(D,i.coa),P()),m(e,t)}function Ee(e){if(`icon`in e&&i.pictureCoa(u.get(e.icon)))return Object.values(l.uses(e.icon)).reduce((e,t)=>e+(t??0),0)===1?e.icon:void 0}function K(e){`icon`in e&&i.pictureCoa(u.get(e.icon))&&(Object.keys(l.uses(e.icon)).length||u.remove(e.icon))}function q(e,t){return y.isOpen(`emblemEditor`)&&E===e&&O.i===t}window.addEventListener(`message`,e=>{let t=A.receive(e,options.map);if(!t)return;let n=t.target;n.queue=n.queue.then(async()=>{Q(n.type,n.id)===n.entity&&await G(n.type,n.id,t.coa,t.svg)}).catch(e=>b(e.message,!1,`error`,6e3))});function J(e){let t=O,n=E,a=D,o=options.map,s=t.coa,c=`icon`in s?``:s.charges?.[0]?d.chargeArt(s.charges[0].charge)??``:``;r.open({current:`icon`in s?s.icon:e===`charge`?c:``,preferCustom:!0,profile:`emblem`,onPick:r=>{if(!r||options.map!==o||Q(n,t.i)!==t)return;let s=t.coa,c=i.pictureCoa(u.get(r));if(c&&se(c))t.coa={...c,...d.placement(s)},K({icon:r});else if(e===`whole`||c)t.coa={icon:r,...d.placement(s)};else if(`icon`in s){let e=s.shield??d.getShield(t.culture??0,t.state);t.coa=F(r,e,s)}else{let e=d.chargeOf(r);s.charges?.length?s.charges[0]={...s.charges[0],charge:e}:s.charges=[{charge:e,t:/^(argent|or)$/.test(s.t1)?`gules`:`or`,p:`e`,size:1.5}]}K(s),h.trigger(a,t.coa),m(n,t.i),q(n,t.i)&&P()}})}function Y(e){for(let[n,r]of Object.entries({emblemPasteControl:`emblemsPaste`,emblemDownloadControl:`emblemsDownload`})){let i=n===e&&t(n).classList.contains(`hidden`);if(t(n).classList.toggle(`hidden`,!i),t(r).classList.toggle(`pressed`,i),!i)continue;let a=t(n).querySelector(`input, textarea`);a instanceof HTMLTextAreaElement&&a.setSelectionRange(0,0),a?.focus()}}async function X(e){await h.trigger(D,O.coa);let n=t(D);await _([n]);let r=+t(`emblemsDownloadSize`).value,i=await ne(n,r,e!==`svg`),a=document.createElement(`a`);a.download=`${v(`Emblem ${O.fullName||O.name}`)}.${e}`,e===`svg`?De(i,a):Oe(e,i,a,r),Y(`emblemDownloadControl`)}function De(e,t){t.href=e,t.click()}function Oe(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`);i.width=r,i.height=r;let o=new Image;o.src=t,o.onload=()=>{e===`jpeg`&&(a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height)),a.drawImage(o,0,0,i.width,i.height);let t=i.toDataURL(`image/${e}`,.92);n.href=t,n.click(),window.setTimeout(()=>window.URL.revokeObjectURL(t),6e3)}}function Z(e,t){return new XMLSerializer().serializeToString(te(e,t))}async function ke(){let n=v(`Emblems Gallery`),r=pack.states.filter(e=>e.i&&!e.removed&&e.coa),i=pack.provinces.filter(e=>e.i&&!e.removed&&e.coa),a=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);await Ae(r,i,a),await _([...document.querySelectorAll(`#coas > svg`)]);let o=`<a href="javascript:history.back()">${C(`Go Back`)}</a>`,s=`<div><h2>${C(`States`)}</h2>${r.map(e=>{let n=t(`stateCOA${e.i}`);return`<figure id="state_${e.i}"><a href="#provinces_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(n,200)}</a></figure>`}).join(``)}</div>`,c=r.map(e=>{let n=i.filter(t=>t.state===e.i),r=n.map(e=>{let n=t(`provinceCOA${e.i}`);return`<figure id="province_${e.i}"><a href="#burgs_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(n,200)}</a></figure>`}).join(``);return n.length?`<div id="provinces_${e.i}">${o}<h2>${e.fullName} provinces</h2>${r}</div>`:``}).join(``),l=r.map(t=>{let n=a.filter(e=>e.state===t.i),r=i.filter(e=>e.state===t.i).map(t=>{let r=n.filter(e=>pack.cells.province[e.cell]===t.i),i=r.map(t=>{let n=e(`burgCOA${t.i}`);return n?`<figure id="burg_${t.i}"><figcaption>${t.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return r.length?`<div id="burgs_${t.i}">${o}<h2>${t.fullName} burgs</h2>${i}</div>`:``}).join(``),s=n.filter(e=>!pack.cells.province[e.cell]).map(t=>{let n=e(`burgCOA${t.i}`);return n?`<figure id="burg_${t.i}"><figcaption>${t.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return s&&(r+=`<div><h2>${t.fullName} burgs under direct control</h2>${s}</div>`),r}).join(``),u=a.filter(e=>!e.state),d=u.length?`<div><h2>${C(`Independent burgs`)}</h2>${u.map(t=>{let n=e(`burgCOA${t.i}`);return n?`<figure id="burg_${t.i}"><figcaption>${t.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``)}</div>`:``,f=`<a href="https://azgaar.github.io/Fantasy-Map-Generator" target="_blank">${C(`Azgaar's Fantasy Map Generator`)}</a>`,p=`<a target="_blank" href="https://github.com/Azgaar/Armoria#license">${C(`the license`)}</a>`,m=`<!DOCTYPE html>
    <html>
      <head>
        <title>${C(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</title>
      </head>
      <style type="text/css">
        body { margin: 0; padding: 1em; font-family: serif; }
        h1, h2 { font-family: "Forum"; }
        div { width: 100%; max-width: 1018px; margin: 0 auto; border-bottom: 1px solid #ddd; }
        figure { margin: 0 0 2em; display: inline-block; transition: 0.2s; }
        figure:hover { background-color: #f6f6f6; }
        figcaption { text-align: center; margin: 0.4em 0; width: 200px; font-family: "Overlock SC"; }
        address { width: 100%; max-width: 1018px; margin: 0 auto; }
        a { color: black; }
        figure > a { text-decoration: none; }
        div > a { float: right; font-family: var(--monospace); margin-top: 0.8em; }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Forum&family=Overlock+SC" rel="stylesheet" />
      <body>
        <div><h1>${C(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</h1></div>
        ${s} ${c} ${l} ${d}
        <address>${C(`Generated by {{- generator}}. The tool is free, but images may be copyrighted, see {{- license}}`,{generator:f,license:p})}</address>
      </body>
    </html>`;oe(m,`${n}.html`,`text/plain`)}async function Ae(e,t,n){b(C(`Preparing for download...`),!0,`warn`);let r=e.map(e=>h.trigger(`stateCOA${e.i}`,e.coa)),i=t.map(e=>h.trigger(`provinceCOA${e.i}`,e.coa)),a=n.map(e=>h.trigger(`burgCOA${e.i}`,e.coa)),o=[...r,...i,...a];await Promise.allSettled(o),ie()}function je(e){let t=Number(this.getAttribute(`x`))-e.x,n=Number(this.getAttribute(`y`))-e.y;e.on(`drag`,function(e){this.setAttribute(`x`,String(t+e.x)),this.setAttribute(`y`,String(n+e.y))}),e.on(`end`,function(e){let r=Number(this.parentNode.getAttribute(`font-size`))*Number.parseFloat(this.getAttribute(`width`)||`1`)/2,i=Me(this.parentElement?.id),a=Number(this.dataset.i),o=i&&Number.isInteger(a)?Q(i,a):void 0;if(!i||!o)return;let{width:s,height:c}=options.map.graph,l=T(x(t+e.x+r,2),0,s),u=T(x(n+e.y+r,2),0,c);d.place(`${i}:${a}`,l,u,o.coa.size??null),m(i,a)})}function Me(e){if(e===`burgEmblems`)return`burg`;if(e===`provinceEmblems`)return`province`;if(e===`stateEmblems`)return`state`}function Q(e,t){let n=e===`burg`?pack.burgs[t]:e===`province`?pack.provinces[t]:pack.states[t];return n?.coa?n:void 0}function $(e,t){let n=Q(e,t);return n?(E=e,D=`${e}COA${t}`,O=n,!0):!1}function Ne(){n(`#emblems`).selectAll(`use`).call(p().on(`drag`,je)).classed(`draggable`,!0)}function Pe(){k?.(),k=void 0,n(`#emblems`).selectAll(`use`).on(`.drag`,null).attr(`class`,null),O=null,y.destroy(`emblemEditor`)}var Fe={open:M,openDefault:fe};export{Fe as EmblemsEditor};