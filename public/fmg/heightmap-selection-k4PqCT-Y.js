import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{v as t}from"./pack-generator-3uC3ZCaw.js";import{t as n}from"./controllers-NJDjIYWt.js";import{Cn as r,Qt as i,ai as a,n as o,ni as s,s as c}from"./options-model-5xFa6JmK.js";import{_ as l,w as u}from"./app-DRbdg5Qe.js";import{k as d}from"./units-CvfTCmFj.js";import{t as f}from"./heightmap-generator-CXMxQZZq.js";import{n as p,o as m}from"./draw-heightmap-DCg0BCmL.js";import{t as h}from"./dialog-BN3orRyU.js";import{n as g,r as _}from"./index-B8E37wA2.js";import{i as v,r as y}from"./node-utils-B_ltDMkX.js";var b=e(t()),x=i(),S=null,C=null;function w(){h.closeAll(`.stable`),S=M(),C=N(),E(),D(),O(),A(options.generation.template),y(`heightmapSelection`).style.setProperty(`--preview-aspect-ratio`,`${S.width}/${S.height}`),L(),h.open(`heightmapSelection`,{title:_(`Select Heightmap`),position:{my:`center`,at:`center`,of:`svg`},onClose:T,buttons:[{label:_(`Cancel`),onClick:()=>{h.close(`heightmapSelection`)}},{label:_(`Select`),onClick:()=>{let e=k();e&&(o.set(t=>t.generation.template=e),u.syncOptionInputs(),c.set(`template`,options.generation.template),h.close(`heightmapSelection`))}},{label:_(`New Map`),onClick:()=>{let e=k();if(!e)return;o.set(t=>t.generation.template=e),u.syncOptionInputs(),c.set(`template`,options.generation.template);let t=j(),n=C,r=S;h.close(`heightmapSelection`),n&&r&&u.regeneratePrompt({seed:t,graph:n,...r})}}]})}function T(){h.destroy(`heightmapSelection`),v(`heightmapSelectionStyle`)?.remove(),C=null,S=null,f.clearData()}function E(){if(v(`heightmapSelectionStyle`))return;let e=document.createElement(`style`);e.id=`heightmapSelectionStyle`,e.textContent=`
    div.dialog > div.heightmap-selection {
      width: 70vw;
      height: 70vh;
    }

    .heightmap-selection_container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      grid-gap: 6px;
    }

    @media (max-width: 600px) {
      .heightmap-selection_container {
        grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
        grid-gap: 4px;
      }
    }

    @media (min-width: 2000px) {
      .heightmap-selection_container {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        grid-gap: 8px;
      }
    }

    .heightmap-selection_options {
      display: grid;
      grid-template-columns: 2fr 1fr;
    }

    .heightmap-selection_options > div:first-child {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      align-items: center;
      justify-self: start;
      justify-items: start;
    }

    @media (max-width: 600px) {
      .heightmap-selection_options {
        grid-template-columns: 3fr 1fr;
      }

      .heightmap-selection_options > div:first-child {
        display: block;
      }
    }

    .heightmap-selection_options > div:last-child {
      justify-self: end;
    }

    .heightmap-selection article {
      padding: 4px;
      border-radius: 8px;
      transition: all 0.1s ease-in-out;
      filter: drop-shadow(1px 1px 4px #999);
    }

    .heightmap-selection article:hover {
      background-color: #ddd;
      filter: drop-shadow(1px 1px 8px #999);
      cursor: pointer;
    }

    .heightmap-selection article.selected {
      background-color: #ccc;
      outline: 1px solid var(--dark-solid);
      filter: drop-shadow(1px 1px 8px #999);
    }

    .heightmap-selection article > div {
      display: flex;
      justify-content: space-between;
      padding: 2px 1px;
    }

    .heightmap-selection article > img {
      width: 100%;
      aspect-ratio: var(--preview-aspect-ratio);
      border-radius: 8px;
      object-fit: fill;
    }

    .heightmap-selection article .regeneratePreview {
      outline: 1px solid #bbb;
      padding: 1px 3px;
      border-radius: 4px;
      transition: all 0.1s ease-in-out;
    }

    .heightmap-selection article .regeneratePreview:hover {
      outline: 1px solid #666;
    }

    .heightmap-selection article .regeneratePreview:active {
      outline: 1px solid #333;
      color: #000;
      transform: rotate(45deg);
    }
  `,document.head.appendChild(e)}function D(){h.destroy(`heightmapSelection`);let e=C,t=S;if(!e||!t)return;let n=m.names().map(e=>`<option value="${e}">${r[e]??e}</option>`).join(``),i=`<div id="heightmapSelection" class="dialog stable">
    <div class="heightmap-selection">
      <section data-tip="${_(`Select heightmap template – template provides unique, but similar-looking maps on generation`)}">
        <header><h1>${_(`Heightmap templates`)}</h1></header>
        <div class="heightmap-selection_container"></div>
      </section>
      <section data-tip="${_(`Select precreated heightmap – it will be the same for each map`)}">
        <header><h1>${_(`Precreated heightmaps`)}</h1></header>
        <div class="heightmap-selection_container"></div>
      </section>
      <section>
        <header><h1>${_(`Options`)}</h1></header>
        <div class="heightmap-selection_options">
          <div>
            <label data-tip="${_(`Rerender all preview images`)}" class="checkbox-label" id="heightmapSelectionRedrawPreview">
              <i class="icon-cw"></i>
              ${_(`Redraw preview`)}
            </label>
            <div>
              <input id="heightmapSelectionRenderOcean" class="checkbox" type="checkbox" />
              <label data-tip="${_(`Draw heights of water cells`)}" for="heightmapSelectionRenderOcean" class="checkbox-label">${_(`Render ocean heights`)}</label>
            </div>
            <div data-tip="${_(`Color scheme used for heightmap preview`)}">
              ${_(`Color scheme`)}
              <select id="heightmapSelectionColorScheme">${n}</select>
            </div>
          </div>
          <div>
            <button data-tip="${_(`Template Editor`)}" data-tool="templateEditor" id="heightmapSelectionEditTemplates">${_(`Edit Templates`)}</button>
            <button data-tip="${_(`Image Converter`)}" data-tool="imageConverter" id="heightmapSelectionImportHeightmap">${_(`Import Heightmap`)}</button>
          </div>
        </div>
      </section>
    </div>
  </div>`;y(`dialogs`).insertAdjacentHTML(`beforeend`,i);let a=document.getElementsByClassName(`heightmap-selection_container`);a[0].innerHTML=Object.keys(s).map(n=>{let r=s[n].name;return Math.random=(0,b.default)(x),`<article data-id="${n}" data-seed="${x}">
        <img src="${z(f.fromTemplate(e,n,t))}" alt="${r}" />
        <div>
          ${r}
          <span data-tip="${_(`Regenerate preview`)}" class="icon-cw regeneratePreview"></span>
        </div>
      </article>`}).join(``),a[1].innerHTML=Object.keys(l).map(e=>{let t=l[e].name;return F(e),`<article data-id="${e}" data-seed="${x}">
        <img alt="${t}" />
        <div>${t}</div>
      </article>`}).join(``)}function O(){y(`heightmapSelection`).addEventListener(`click`,e=>{let t=e.target,n=t.closest(`#heightmapSelection article`);if(!n)return;let r=n.dataset.id;r&&(t.matches(`span.icon-cw`)&&I(n,r),A(r))}),y(`heightmapSelectionRenderOcean`).addEventListener(`change`,L),y(`heightmapSelectionColorScheme`).addEventListener(`change`,L),y(`heightmapSelectionRedrawPreview`).addEventListener(`click`,L),y(`heightmapSelectionEditTemplates`).addEventListener(`click`,e=>R(e.currentTarget)),y(`heightmapSelectionImportHeightmap`).addEventListener(`click`,e=>R(e.currentTarget))}function k(){return y(`heightmapSelection`).querySelector(`.selected`)?.dataset?.id}function A(e){let t=y(`heightmapSelection`);t.querySelector(`.selected`)?.classList?.remove(`selected`),t.querySelector(`[data-id="${e}"]`)?.classList?.add(`selected`)}function j(){return y(`heightmapSelection`).querySelector(`.selected`)?.dataset?.seed}function M(){let{width:e,height:t,density:n,sampling:r,jitter:i}=options.generation.graph;return{width:e,height:t,points:a(n),sampling:r,jitter:i}}function N(){let e=S??M(),t=options.map.graph;if([`width`,`height`,`points`,`sampling`,`jitter`].some(n=>t[n]!==e[n]))return d.generate(x,e);let n=structuredClone(grid);return d.resetHeights(n),n}function P(e){let t=C,n=S;if(!t||!n)return;let r=z(f.fromTemplate(t,e,n));y(`heightmapSelection`).querySelector(`[data-id="${e}"]`)?.querySelector(`img`)?.setAttribute(`src`,r)}async function F(e){let t=C,n=S;if(!t||!n)return;let r=await f.fromPrecreated(t,e,n);if(t!==C)return;let i=z(r);y(`heightmapSelection`).querySelector(`[data-id="${e}"]`)?.querySelector(`img`)?.setAttribute(`src`,i)}function I(e,t){if(!C)return;d.resetHeights(C);let n=i();e.dataset.seed=n,Math.random=(0,b.default)(n),P(t)}function L(){if(!C)return;d.resetHeights(C);let e=y(`heightmapSelection`).querySelectorAll(`article`);for(let t of e){let{id:e,seed:n}=t.dataset;e&&n&&(Math.random=(0,b.default)(n),e in s?P(e):F(e))}}function R(e){let t=e.dataset.tool;t&&h.confirm({title:e.dataset.tip??``,message:g(_(`Opening the tool will erase the current map`),_(`Are you sure you want to proceed?`)),confirm:_(`Continue`),onConfirm:()=>n.HeightmapEditor.open({mode:`erase`,tool:t})})}function z(e){if(!C||!S||!e?.length)return``;let t=m.get(y(`heightmapSelectionColorScheme`).value),n=y(`heightmapSelectionRenderOcean`).checked;return p({heights:e,raster:d.getRaster(C,S.width,S.height),scheme:t,renderOcean:n})}var B={open:w};export{B as HeightmapSelection};