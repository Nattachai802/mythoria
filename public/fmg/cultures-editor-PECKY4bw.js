import{a as e,d as t,i as n,r,z as i}from"./node-utils-B_ltDMkX.js";import{t as a}from"./controllers-NJDjIYWt.js";import{n as o}from"./named-places-CVqXiBWC.js";import{$ as s,Ft as c,Gt as l,Nn as u,Q as d,_n as f,k as ee,nt as p,v as te,zn as ne}from"./options-model-5xFa6JmK.js";import{a as re,t as ie}from"./pack-generator-3uC3ZCaw.js";import{Z as m,f as ae,o as oe,s as se,y as ce}from"./app-DRbdg5Qe.js";import{t as le}from"./drag-BXCN7TKi.js";import{o as h,s as g}from"./units-CvfTCmFj.js";import{kt as ue,n as de,t as _,ut as fe}from"./layers-XYyzdWve.js";import{t as v}from"./csv-BIk37V5S.js";import{n as y}from"./development-view-Cz-bWGsV.js";import{t as b}from"./dialog-BN3orRyU.js";import{t as pe}from"./highlighting-CdyF2EFP.js";import{t as x}from"./state-B2hBYDzv.js";import{a as me,i as he,n as ge,o as _e,r as ve}from"./table-DyDeYpbw.js";import{n as ye}from"./highlight-DyxbT3Zr.js";import{s as S,t as be}from"./tooltips-i3Zr-sKu.js";import{a as C,v as xe}from"./notices-D7fQ2RK_.js";import{D as w,O as T,f as E,h as Se,n as D,r as O}from"./index-B8E37wA2.js";var k=`culturesEditor`;function A(e){let t=N[e.i],n=d.ofCulture(e),r=[O(`Heartland: {{level}}, {{era}}`,{level:w(n),era:y(n)}),t===void 0?``:O(`People's average: {{level}}, {{era}}`,{level:w(t),era:y(t)})];return e.i?`<div data-col="development">
    <input data-tip="${D(O(`Development at the culture's center, 1–100`),...r,O(`Regenerate development in the Development Editor to apply`))}" class="cultureDevelopment" type="number" min="1" max="100" step="1" value="${e.development??33}" />
  </div>`:t===void 0?`<div class="placeholder" data-col="development"></div>`:`<div data-tip="${D(...r)}" data-col="development">${w(t)}</div>`}var Ce=`Cultures`,j={my:`right top`,at:`right-10 top+10`,of:`svg`},M,N=[],P=[`Id`,`Name`,`Ancestry`,`Color`,`Cells`,`Expansionism`,`Development`,`Type`,`Area`,`Population`,`Namesbase`,`Emblems Shape`,`Origins`,`Tags`],F=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:O(`Culture`),width:`10em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`ancestry`,label:O(`Ancestry`),width:`7.5em`,mobileHidden:!0,sortBy:e=>e.ancestry||``,sortType:`alpha`},{key:`type`,label:O(`Type`),width:`7.5em`,mobileHidden:!0,sortBy:e=>e.type||``,sortType:`alpha`},{key:`base`,label:O(`Namesbase`),width:`9em`,mobileHidden:!0,sortBy:e=>l.all.find(({id:t})=>t===e.base)?.name??``,sortType:`alpha`},{key:`cells`,label:O(`Cells`),width:`5em`,hidden:!0,sortBy:e=>e.cells||0},{key:`expansionism`,label:O(`Expansion`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansionism||0},{key:`area`,label:O(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>e.area||0},{key:`population`,label:O(`Population`),width:`6em`,defaultSort:`desc`,sortBy:e=>(e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`development`,label:O(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:O(`Development at the culture's center, 1–100; the heartland and the people's average in the tip`),sortBy:e=>e.i?e.development??33:N[0]??-1},{key:`emblems`,label:O(`Emblems`),width:`7em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.shield||``,sortType:`alpha`},{key:`tags`,label:O(`Tags`),width:`9em`,hidden:!0,sortBy:e=>c.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}];function we(){let e=M?.search?.toLowerCase().trim(),t=pack.cultures.filter(e=>!e.removed);return e?t.filter(t=>c.matches(e,t.name,t.tags,[t.ancestry,t.type])):t}var I=ve({dialogId:k,getData:()=>(N=d.getAverages(pack.cells.culture),se(k,we(),F)),onUpdate:De});function L(){options.app.mode||(M=x.get(k,`filters`,()=>({search:``})),b.closeAll(`#${k}, .stable`),_.show(`cultures`),_.hide(`states`,`biomes`),_.hide(`religions`,`provinces`),Ee(),z(),q(),I.reset(),b.open(k,{title:O(`Cultures Editor`),width:`fit-content`,onClose:Xe,position:j}))}function Te(){M.search=r(`culturesSearch`).value,x.set(k,`filters`,M),I.reset()}function Ee(){let e=pack.cultures.some(e=>e.i&&!e.removed&&!!e.ancestry?.trim()),t=F.find(e=>e.key===`ancestry`);t&&(t.hidden=!e),b.destroy(`culturesEditor`);let n=`<div id="culturesEditor" class="dialog stable editorDialog">
    <div id="culturesBody" class="table" data-type="absolute">${he({dialogId:k,columns:F})}</div>
    <div id="culturesFilters" data-tip="${O(`Apply a filter`)}" class="editorFilters">
      <label for="culturesSearch" data-tip="${O(`Filter by name, ancestry, type, or tag`)}">
        ${O(`Search`)}: <input id="culturesSearch" type="search" />
      </label>
    </div>

    <div id="culturesFooter" class="totalLine">
      <div data-tip="${O(`Cultures number`)}" style="margin-left: 12px">${O(`Cultures`)}:&nbsp;<span id="culturesFooterCultures">0</span></div>
      <div data-tip="${O(`Number of land cells`)}" style="margin-left: 12px" data-col="cells">${O(`Cells`)}:&nbsp;<span id="culturesFooterCells">0</span></div>
      <div data-tip="${O(`Total land area`)}" style="margin-left: 12px" data-col="area">${O(`Land area`)}:&nbsp;<span id="culturesFooterArea">0</span></div>
      <div data-tip="${O(`Total population`)}" style="margin-left: 12px" data-col="population">${O(`Population`)}:&nbsp;<span id="culturesFooterPopulation">0</span></div>
    </div>

    <div id="culturesBottom" class="editorToolbar">
      <button id="culturesEditorRefresh" data-tip="${O(`Refresh`)}" class="icon-cw"></button>
      <button id="culturesEditStyle" data-tip="${O(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="culturesLegend" data-tip="${O(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="culturesPercentage" data-tip="${O(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="culturesHeirarchy" data-tip="${O(`Cultures tree`)}" class="icon-sitemap"></button>
      <button id="culturesManually" data-tip="${O(`Manually re-assign cultures`)}" class="icon-brush"></button>
      <button id="culturesEditNamesBase" data-tip="${O(`Edit a database used for names generation`)}" class="icon-font"></button>
      <button id="culturesAdd" data-tip="${D(O(`Add`),O(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="culturesExport" data-tip="${O(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="culturesImport" data-tip="${O(`Upload data from a CSV file`)}" class="icon-upload"></button>
      <button id="culturesRecalculate" data-tip="${O(`Recalculate cultures based on current values of growth-related attributes`)}" class="icon-retweet"></button>
      <span
        data-tip="${O(`Allow culture centers, expansion and type changes to take an immediate effect`)}"
        class="editorToolbarPanel"
        style="display: inline-flex"
      >
        <input id="culturesAutoChange" class="checkbox" type="checkbox" />
        <label for="culturesAutoChange" class="checkbox-label"><i>${O(`auto-apply changes`)}</i></label>
      </span>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,n),r(`culturesSearch`).value=M.search,r(`culturesSearch`).addEventListener(`input`,Te),oe(k,I.reset),pe(k,({cellId:e})=>pack.cells.culture[e]),r(`culturesEditorRefresh`).addEventListener(`click`,R),ge({dialogId:k,columns:F,onUpdate:()=>b.update(k,{width:`fit-content`,position:j})}),r(`culturesEditStyle`).addEventListener(`click`,()=>void a.StyleEditor.open(`cultures`)),r(`culturesLegend`).addEventListener(`click`,Ge),r(`culturesPercentage`).addEventListener(`click`,J),r(`culturesHeirarchy`).addEventListener(`click`,Y),r(`culturesRecalculate`).addEventListener(`click`,()=>X(!0)),r(`culturesManually`).addEventListener(`click`,Z),r(`culturesEditNamesBase`).addEventListener(`click`,()=>a.NamesbasesOverview.open()),r(`culturesAdd`).addEventListener(`click`,qe),r(`culturesExport`).addEventListener(`click`,Ye),r(`culturesImport`).addEventListener(`click`,()=>v.pick(Qe))}function R(){z(),I.refresh(),q()}function z(){let{cells:e,cultures:t,burgs:n}=pack;t.forEach(e=>{e.cells=e.area=e.rural=e.urban=0});for(let r of e.i){if(e.h[r]<20)continue;let i=e.culture[r];t[i].cells+=1,t[i].area+=e.area[r],t[i].rural+=e.pop[r];let a=e.burg[r];a&&(t[i].urban+=n[a].population)}}function De(e){let t=g(),n=``,i=0,a=0;for(let t of e.all)i+=h(t.area??0),a+=w((t.rural??0)*options.map.units.population.scale+(t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate);for(let r of e.rows){let e=h(r.area??0),i=(r.rural??0)*options.map.units.population.scale,a=(r.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=w(i+a),s=D(`${O(`Total population`)}: ${T(o)}`,`${O(`Rural population`)}: ${T(i)}`,`${O(`Urban population`)}: ${T(a)}`,O(`Click to edit`));r.i?n+=`<div
        class="states"
        data-id="${r.i}"
        data-name="${r.name}"
        data-ancestry="${r.ancestry||``}"
        data-color="${r.color}"
        data-cells="${r.cells}"
        data-area="${e}"
        data-population="${o}"
        data-base="${r.base}"
        data-type="${r.type}"
        data-expansionism="${r.expansionism}"
        data-emblems="${r.shield}"
      >
        <fill-box fill="${r.color}" data-col="color"></fill-box>
        <div data-col="name">
          <input data-tip="${D(O(`Name`),O(`Click and type to change`))}" class="cultureName"
            value="${r.name}" autocorrect="off" spellcheck="false" />
          <span data-tip="${O(`Regenerate culture name`)}" class="icon-cw hiddenIcon" style="visibility: hidden"></span>
        </div>
        <div data-col="ancestry">
          <input data-tip="${D(O(`Ancestry`),O(`Culture ancestry or race`),O(`Click and type to change`))}" class="cultureAncestry"
            value="${r.ancestry||``}" autocorrect="off" spellcheck="false" />
        </div>
        <select data-tip="${D(O(`Culture type`),O(`Defines growth model`),O(`Click to change`))}"
          class="cultureType" data-col="type">${B(r.type)}</select>
        <div data-col="base">
          <span data-tip="${O(`Click to re-generate names for burgs with this culture assigned`)}" class="icon-arrows-cw"></span>
          <select data-tip="${D(O(`Culture namesbase`),O(`Click to change`),O(`Click on arrows to re-generate names`))}"
            class="cultureBase">${V(r.base)}</select>
        </div>
        <div data-col="cells">
          <span data-tip="${O(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${O(`Number of cells`)}" class="cultureCells">${r.cells}</div>
        </div>
        <div data-col="expansionism">
          <span data-tip="${D(O(`Culture expansionism`),O(`Defines competitive size`))}" class="icon-resize-full"></span>
          <input
            data-tip="${D(O(`Culture expansionism`),O(`Defines competitive size`),O(`Click to change, then click Recalculate to apply`))}"
            class="cultureExpan"
            type="number"
            min="0"
            max="99"
            step=".1"
            value=${r.expansionism}
          />
        </div>
        <div data-col="area">
          <span data-tip="${O(`Culture area`)}" class="icon-map-o"></span>
          <div data-tip="${O(`Culture area`)}" class="cultureArea">${T(e)} ${t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${s}" class="icon-male"></span>
          <div data-tip="${s}" class="culturePopulation pointer">${T(o)}</div>
        </div>
        ${A(r)}
        <div data-col="emblems">${H(p.isDiversiform,r.shield)}</div>
        <div data-col="tags">
          <input data-tip="${D(O(`Culture tags`),O(`Click and type to change`))}" class="cultureTags"
            value="${c.format(r.tags)}" autocorrect="off" spellcheck="false" />
        </div>
        ${ae(O(`Edit free text notes (legend)`))}
        <span data-col="locate" data-tip="${O(`Locate on map`)}" class="icon-target"></span>
        <span data-col="lock" data-tip="${O(`Lock`)}" class="icon-lock${r.lock?``:`-open`}"></span>
        <span data-col="remove" data-tip="${O(`Remove`)}" class="icon-trash-empty"></span>
      </div>`:n+=`<div
          class="states"
          data-id="${r.i}"
          data-name="${r.name}"
          data-color=""
          data-cells="${r.cells}"
          data-area="${e}"
          data-population="${o}"
          data-base="${r.base}"
          data-type=""
          data-expansionism=""
          data-emblems="${r.shield}"
        >
          <svg width="11" height="11" class="placeholder" data-col="color"></svg>
          <div data-col="name">
            <input data-tip="${D(O(`Neutral culture name`),O(`Click and type to change`))}" class="cultureName italic"
              value="${r.name}" autocorrect="off" spellcheck="false" />
            <span class="icon-cw placeholder"></span>
          </div>
          <div data-col="ancestry"></div>
          <select class="cultureType placeholder" data-col="type">${B(r.type)}</select>
          <div data-col="base">
            <span data-tip="${O(`Click to re-generate names for burgs with this culture assigned`)}" class="icon-arrows-cw"></span>
            <select data-tip="${D(O(`Culture namesbase`),O(`Click to change`),O(`Click on arrows to re-generate names`))}"
              class="cultureBase">${V(r.base)}</select>
          </div>
          <div data-col="cells">
            <span data-tip="${O(`Number of cells`)}" class="icon-check-empty"></span>
            <div data-tip="${O(`Number of cells`)}" class="cultureCells">${r.cells}</div>
          </div>
          <div data-col="expansionism">
            <span class="icon-resize-full placeholder"></span>
            <input class="cultureExpan placeholder" type="number" />
          </div>
          <div data-col="area">
            <span data-tip="${O(`Culture area`)}" class="icon-map-o"></span>
            <div data-tip="${O(`Culture area`)}" class="cultureArea">${T(e)} ${t}</div>
          </div>
          <div data-col="population">
            <span data-tip="${s}" class="icon-male"></span>
            <div data-tip="${s}" class="culturePopulation pointer">${T(o)}</div>
          </div>
          ${A(r)}
          <div data-col="emblems">${H(p.isDiversiform,r.shield)}</div>
          <div data-col="tags"></div>
          <div data-col="note"></div>
          <div data-col="locate"></div>
          <div data-col="lock"></div>
          <div data-col="remove"></div>
        </div>`}let o=r(`culturesBody`);o.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),o.insertAdjacentHTML(`beforeend`,n),r(`culturesFooterCultures`).innerHTML=String(pack.cultures.filter(e=>e.i&&!e.removed).length),r(`culturesFooterCells`).innerHTML=String(pack.cells.h.filter(e=>e>=20).length),r(`culturesFooterArea`).innerHTML=`${T(i)} ${t}`,r(`culturesFooterPopulation`).innerHTML=T(a),r(`culturesFooterArea`).dataset.area=String(i),r(`culturesFooterPopulation`).dataset.population=String(a),me(r(`culturesFooter`),e,I.goto),r(`culturesBody`).querySelectorAll(`:scope > div.states`).forEach(e=>{e.addEventListener(`mouseenter`,G),e.addEventListener(`mouseleave`,K)}),r(`culturesBody`).querySelectorAll(`fill-box`).forEach(e=>void e.addEventListener(`click`,Oe)),r(`culturesBody`).querySelectorAll(`div > input.cultureName`).forEach(e=>void e.addEventListener(`input`,ke)),r(`culturesBody`).querySelectorAll(`div > input.cultureAncestry`).forEach(e=>void e.addEventListener(`input`,Ae)),r(`culturesBody`).querySelectorAll(`div > input.cultureTags`).forEach(e=>void e.addEventListener(`change`,je)),r(`culturesBody`).querySelectorAll(`div > span.icon-cw`).forEach(e=>void e.addEventListener(`click`,Me)),r(`culturesBody`).querySelectorAll(`div > input.cultureExpan`).forEach(e=>void e.addEventListener(`change`,Ne)),r(`culturesBody`).querySelectorAll(`div > input.cultureDevelopment`).forEach(e=>void e.addEventListener(`change`,Pe)),r(`culturesBody`).querySelectorAll(`div > select.cultureType`).forEach(e=>void e.addEventListener(`change`,Fe)),r(`culturesBody`).querySelectorAll(`div > select.cultureBase`).forEach(e=>void e.addEventListener(`change`,Ie)),r(`culturesBody`).querySelectorAll(`div > select.cultureEmblems`).forEach(e=>void e.addEventListener(`change`,Le)),r(`culturesBody`).querySelectorAll(`div > div.culturePopulation`).forEach(e=>void e.addEventListener(`click`,Re)),r(`culturesBody`).querySelectorAll(`div > span.icon-arrows-cw`).forEach(e=>void e.addEventListener(`click`,ze)),r(`culturesBody`).querySelectorAll(`div > span.icon-book`).forEach(e=>void e.addEventListener(`click`,Ve)),r(`culturesBody`).querySelectorAll(`div > span.icon-target`).forEach(e=>void e.addEventListener(`click`,He)),r(`culturesBody`).querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,Ue)),r(`culturesBody`).querySelectorAll(`div > span.icon-lock`).forEach(e=>void e.addEventListener(`click`,$)),r(`culturesBody`).querySelectorAll(`div > span.icon-lock-open`).forEach(e=>void e.addEventListener(`click`,$)),_e(k,p.isDiversiform?[]:[`emblems`]),r(`culturesBody`).dataset.type===`percentage`&&(r(`culturesBody`).dataset.type=`absolute`,J()),b.update(k,{width:`fit-content`,position:j})}function B(e){let t=``;return ne.forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${f[n]??n}</option>`}),t}function V(e){let t=``;for(let{id:n,name:r}of l.sorted(l.all))t+=`<option ${e===n?`selected`:``} value="${n}">${r}</option>`;return l.has(e)||(t+=`<option selected value="${e}">${O(`removed`)}</option>`),t}function H(e,t){if(!e)return``;let n=Object.keys(p.shields.types).flatMap(e=>Object.keys(p.shields[e])).map(e=>`<option ${e===t?`selected`:``} value="${e}">${u[e]??e}</option>`);return`<select data-tip="${D(O(`Emblem shape associated with culture`),O(`Click to change`))}" class="cultureEmblems">${n}</select>`}var U=e=>Number(`data`in e?e.id:e.target?.dataset.id),W=e=>`data`in e&&e.data.shadow?e.data.name:null,G=C(e=>{if(!_.isOn(`cultures`)||options.app.mode)return;let n=t().duration(2e3).ease(ue),r=W(e);if(r!==null){let e=pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===r);for(let t of e)i(`#cults`).select(`#culture${t.i}`).raise().transition(n).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),i(`#debug`).select(`#cultureCenter${t.i}`).raise().transition(n).attr(`r`,`6em`).attr(`stroke`,`#d0240f`);return}let a=U(e);i(`#cults`).select(`#culture${a}`).raise().transition(n).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),i(`#debug`).select(`#cultureCenter${a}`).raise().transition(n).attr(`r`,`6em`).attr(`stroke`,`#d0240f`)},200);function K(e){if(!_.isOn(`cultures`))return;let t=W(e);if(t!==null){let e=pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===t);for(let t of e)i(`#cults`).select(`#culture${t.i}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),i(`#debug`).select(`#cultureCenter${t.i}`).transition().attr(`r`,`4em`).attr(`stroke`,null);return}let n=U(e);i(`#cults`).select(`#culture${n}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),i(`#debug`).select(`#cultureCenter${n}`).transition().attr(`r`,`4em`).attr(`stroke`,null)}function Oe(){let e=this.getAttribute(`fill`)||`#ffffff`,t=+this.parentNode.dataset.id;a.ColorPicker.open(e,e=>{this.fill=e,pack.cultures[t].color=e,i(`#cults`).select(`#culture${t}`).attr(`fill`,e),i(`#debug`).select(`#cultureCenter${t}`).attr(`fill`,e)})}function ke(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.name=this.value,this.value.trim()&&m.rename(t,this.value)}function Ae(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.ancestry=this.value.trim(),m.setAncestry(t,this.value)}function je(){let e=+this.closest(`.states`).dataset.id;c.set(pack.cultures[e],this.value),this.value=c.format(pack.cultures[e].tags),M.search&&I.refresh()}function Me(){let e=+this.closest(`.states`).dataset.id;if(!l.has(pack.cultures[e].base)){S(O(`Namesbase is not defined, please select a valid namesbase`),!1,`error`,5e3);return}let t=s.getPeople(pack.cultures[e].base);this.parentNode.querySelector(`input.cultureName`).value=t,m.rename(e,t)}function Ne(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansionism=this.value,+this.value>=0&&+this.value<=99&&(m.setExpansionism(t,+this.value),X())}function Pe(){let e=pack.cultures[+this.closest(`.states`).dataset.id],t=Math.round(+this.value);t>=1&&t<=100&&m.setDevelopment(e.i,t),this.value=String(e.development??33)}function Fe(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.type=this.value;let t=this.value;pack.cultures[e].type=t,X()}async function Ie(){let e=this.closest(`.states`),t=+e.dataset.id,n=e.dataset.base;m.setBase(t,this.value),await l.loadUsed(),e.dataset.base=this.value,o(ee.placesOf(t),n,()=>_.draw(`labels`))}function Le(){let e=this.closest(`.states`),t=+e.dataset.id;m.setEmblemShape(t,this.value),e.dataset.emblems=pack.cultures[t].shield;let r=(e,t)=>{let r=n(e);r&&t&&(r.remove(),fe.trigger(e,t))};for(let e of pack.states)e.i&&e.culture===t&&r(`stateCOA${e.i}`,e.coa);for(let e of pack.provinces)e.i&&pack.cells.culture[e.center]===t&&r(`provinceCOA${e.i}`,e.coa);for(let e of pack.burgs)e?.i&&e.culture===t&&r(`burgCOA${e.i}`,e.coa)}function Re(){let e=+this.closest(`.states`).dataset.id,t=pack.cultures[e];if(!t.cells){S(O(`No cells, cannot change population`),!1,`error`);return}let n=w((t.rural??0)*options.map.units.population.scale),i=w((t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+i,o=e=>Number(e).toLocaleString(),s=pack.burgs.filter(t=>!t.removed&&t.culture===e);b.message({message:`<div>
    <i>${O(`Change population of all cells assigned to the culture`)}</i>
    <div style="margin: 0.5em 0">
      ${O(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" />
      ${O(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${i} style="width:6em"
        ${s.length?``:`disabled`} />
    </div>
    <div>${O(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:O(`Change culture population`),width:`24em`,buttons:[{label:O(`Apply`),onClick:()=>{try{m.setPopulation(e,+c.value||0,+l.value||0)}catch(e){return S(E(e),!1,`error`),!1}_.draw(`population`),R()}},{label:O(`Cancel`)}]});let c=r(`ruralPop`),l=r(`urbanPop`),u=r(`totalPop`),d=r(`totalPopPerc`),f=()=>{let e=c.valueAsNumber+l.valueAsNumber;Number.isNaN(e)||(u.innerHTML=o(e),d.innerHTML=String(w(e/a*100)))};c.oninput=()=>f(),l.oninput=()=>f()}function ze(){let e=+this.closest(`.states`).dataset.id;if(!l.has(pack.cultures[e].base)){S(O(`Namesbase is not defined, please select a valid namesbase`),!1,`error`,5e3);return}let t=pack.burgs.filter(t=>t.i&&t.culture===e&&!t.removed&&!t.lock);te.regenerateNames(t),_.draw(`labels`),S(O(`Burg names regenerated: {{burgs}}`,{burgs:t.length}),!1,`success`)}function Be(e){i(`#cults`).select(`#culture${e}`).remove(),i(`#debug`).select(`#cultureCenter${e}`).remove(),m.remove(e),R()}function Ve(){let e=+this.closest(`.states`).dataset.id;a.NotesEditor.open({type:`culture`,id:e})}function He(){let e=+this.closest(`.states`).dataset.id;ye(i(`#cults`).select(`#culture${e}`).node(),4)}function Ue(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id;b.confirm({title:O(`Remove`),message:`${O(`Are you sure you want to remove the culture?`)}<br>${O(`This action cannot be reverted`)}`,confirm:O(`Remove`),onConfirm:()=>Be(e)})}function q(){let e=O(`Drag to move the culture center (ancestral home)`),t=i(`#debug`);t.select(`#cultureCenters`).remove();let n=t.append(`g`).attr(`id`,`cultureCenters`).attr(`stroke`,`#444444`).style(`cursor`,`move`),a=pack.cultures.filter(e=>e.i&&!e.removed);n.selectAll(`circle`).data(a).enter().append(`circle`).attr(`id`,e=>`cultureCenter${e.i}`).attr(`data-id`,e=>e.i).attr(`r`,`4em`).attr(`fill`,e=>e.color??null).attr(`cx`,e=>pack.cells.p[e.center][0]).attr(`cy`,e=>pack.cells.p[e.center][1]).on(`mouseenter`,(t,n)=>{S(e,!0),r(`culturesBody`).querySelector(`div[data-id='${n.i}']`)?.classList.add(`selected`),G(t)}).on(`mouseleave`,(e,t)=>{S(``,!0),r(`culturesBody`).querySelector(`div[data-id='${t.i}']`)?.classList.remove(`selected`),K(e)}).call(le().on(`start`,We))}function We(e){let t=+this.id.slice(13),n=Se(this.getAttribute(`transform`)),r=+n[0]-e.x,i=+n[1]-e.y;function a(e){let{x:n,y:a}=e;this.setAttribute(`transform`,`translate(${r+n},${i+a})`);let o=ie.findCell(n,a);if(!(o==null||pack.cells.h[o]<20)){try{m.moveCenter(t,n,a)}catch(e){S(e instanceof Error?e.message:String(e),!1,`error`,2e3);return}X()}}let o=C(a,50);e.on(`drag`,o)}function Ge(){de.toggle(Ce,()=>pack.cultures.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),O(`No cultures to show`))}function J(){if(r(`culturesBody`).dataset.type===`absolute`){r(`culturesBody`).dataset.type=`percentage`;let e=+r(`culturesFooterCells`).textContent,t=+r(`culturesFooterArea`).dataset.area,n=+r(`culturesFooterPopulation`).dataset.population;r(`culturesBody`).querySelectorAll(`:scope > div.states`).forEach(r=>{let{cells:i,area:a,population:o}=r.dataset;r.querySelector(`.cultureCells`).textContent=`${w(+i/e*100)}%`,r.querySelector(`.cultureArea`).textContent=`${w(+a/t*100)}%`,r.querySelector(`.culturePopulation`).textContent=`${w(+o/n*100)}%`})}else r(`culturesBody`).dataset.type=`absolute`,I.refresh()}async function Y(){options.app.mode||a.HierarchyTree.open({type:`cultures`,data:pack.cultures,onNodeEnter:G,onNodeLeave:K,getDescription:e=>{if(e.shadow)return O(`{{- ancestry}} ancestry`,{ancestry:e.name});let{name:t,type:n,rural:r,urban:i}=e,a=(r??0)*options.map.units.population.scale+(i??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=a>0?O(`{{- population}} people`,{population:T(w(a))}):O(`Extinct`);return D(O(`{{- culture}} culture`,{culture:t}),f[n]??n,o)},getShape:({type:e,shadow:t})=>{if(t||e===`Generic`)return`circle`;if(e===`River`)return`diamond`;if(e===`Lake`)return`hexagon`;if(e===`Naval`)return`square`;if(e===`Highland`)return`concave`;if(e===`Nomadic`)return`octagon`;if(e===`Hunting`)return`pentagon`}})}function X(e){(e||r(`culturesAutoChange`).checked)&&(m.recalculate(),_.draw(`cultures`),R())}function Z(){_.show(`cultures`),a.PaintEditor.open({title:O(`Paint Cultures`),parentDialogId:k,onClose:L,items:pack.cultures.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.culture[e],filterCell:e=>re(e,pack),onApply:Ke})}function Ke(e){for(let[t,n]of xe(e))m.setCells(t,n);e.size&&(_.draw(`cultures`),n(k)&&R())}function qe(){this.classList.contains(`pressed`)?Q():(options.app.mode=`addCulture`,this.classList.add(`pressed`),S(O(`Click on the map to add a new culture`),!0),i(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Je),r(`culturesBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function Q(){options.app.mode=null,ce(),be(),r(`culturesBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=r(`culturesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}async function Je(t){let[n,r]=e(t,this);try{m.add(n,r)}catch(e){S(E(e),!1,`error`);return}t.shiftKey===!1&&Q(),await l.loadUsed(),q(),I.refresh()}function Ye(){let e=g(`2`),t=P.map(t=>t===`Area`?`Area ${e}`:t),n=I.view().all.map(e=>{let t=h(e.area??0),n=w((e.rural??0)*options.map.units.population.scale+(e.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),r=l.all.find(({id:t})=>t===e.base)?.name??``,i=(e.origins??[]).filter(e=>!!e).map(e=>pack.cultures[e].name);return[e.i,e.name,e.i&&e.ancestry||``,e.i&&e.color||``,e.cells||0,e.i?e.expansionism||0:``,e.i?e.development??33:``,e.i?e.type:``,t,n,r,e.shield,i.join(`, `),c.format(e.tags)]});v.download(`Cultures`,t,n)}function Xe(){i(`#debug #cultureCenters`).remove(),options.app.mode===`addCulture`&&Q(),N=[],b.destroy(`culturesEditor`)}var Ze=e=>(e.origins??[]).filter(e=>!!e).map(e=>pack.cultures[e].name).join(`, `);async function Qe(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.cultures[e]?.removed?void 0:pack.cultures[e],i=pack.cultures.filter(e=>!e.removed),o=new Map(i.map(e=>[e.i,Ze(e)])),s=new Map(i.map(e=>[e.name,e.i])),u=e=>s.get(e)??v.byName(pack.cultures,e).i;await a.CsvUpload.update(e,P,{find:r,units:[`Area`],text:[`Name`,`Ancestry`,`Tags`]},(e,i)=>{let a=r(e);i.apply(`Name`,t=>m.rename(e,t),a.name),i.apply(`Ancestry`,t=>m.setAncestry(e,t),a.ancestry),i.apply(`Color`,t=>m.recolor(e,t),a.color),i.apply(`Expansionism`,t=>m.setExpansionism(e,+t),a.expansionism),i.apply(`Development`,t=>m.setDevelopment(e,+t),a.development),i.apply(`Type`,t=>m.setType(e,t),a.type),i.apply(`Namesbase`,t=>m.setBase(e,v.byName(l.all,t).id),l.all.find(({id:e})=>e===a.base)?.name),i.apply(`Emblems Shape`,t=>m.setEmblemShape(e,t),a.shield),i.assign(`Origins`,t=>m.setOrigins(e,t?t.split(`,`).map(e=>u(e.trim())):[0]),o.get(e)),i.assign(`Tags`,e=>c.set(a,e),c.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>m.setPopulation(e,t,n),[`Population`])})&&(await l.loadUsed(),_.draw(`cultures`,`emblems`),R())}function $(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id,t=this.classList;m.setLocked(e,!pack.cultures[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}var $e={open:L,showHierarchy:Y};export{$e as CulturesEditor};