import{t as e}from"./controllers-NJDjIYWt.js";import{$ as t,A as n,Dn as r,Gt as i,Kt as a,M as o,an as s,dr as ee,et as c,fr as l,k as u,n as d,pr as te,qt as f,tt as p}from"./options-model-5xFa6JmK.js";import{_ as ne}from"./pack-generator-3uC3ZCaw.js";import{r as m}from"./name-concepts-B6wqJbI6.js";import{a as h}from"./viewport-DOuzjlWk.js";import{n as re}from"./file-name-B95gRTjS.js";import{t as g}from"./dialog-BN3orRyU.js";import{s as _}from"./tooltips-i3Zr-sKu.js";import{b as v,h as ie}from"./notices-D7fQ2RK_.js";import{r as ae}from"./local-db-TeeI9UQv.js";import{D as y,d as oe,p as b,r as x}from"./index-B8E37wA2.js";import{i as S,r as C}from"./node-utils-B_ltDMkX.js";import{t as se}from"./namesbase-file-_qG6exao.js";var w=`green`,T=`#b36b00`,E=`#b20000`;function D(e){return e<30?{label:x(`not enough`),color:E,tip:x(`Namesbase contains < 30 names - not enough to generate reasonable data`)}:e<100?{label:x(`low`),color:T,tip:x(`Namesbase contains < 100 names - not enough to generate good names`)}:e<=400?{label:x(`good`),color:w,tip:x(`Namesbase contains a reasonable number of samples`)}:{label:x(`overmuch`),color:T,tip:x(`Namesbase contains > 400 names. That is too much, try to reduce it to ~300 names`)}}function ce(e){return e<15?{label:x(`low`),color:E,tip:x(`Namesbase average variety < 15 - generated names will be too repetitive`)}:e<30?{label:x(`mean`),color:T,tip:x(`Namesbase average variety < 30 - names can be too repetitive`)}:{label:x(`good`),color:w,tip:x(`Namesbase variety is good`)}}function le(e,t){let n=t.map(e=>e.toLowerCase()),r=n.map(({length:e})=>e),i=y(l(Object.values(p.chainOf(n)),e=>e.length)??0),a=(e,t=`, `)=>b(e.join(t))||x(`none`),o=v(n.join(``).match(/[\u0080-￿]/gu)??[]),s=n.flatMap(e=>e.match(/[^\w\s]|(.)(?=\1)/g)??[]),c=v(s).filter(e=>s.filter(t=>t===e).length>3),u=v(n.filter((e,t)=>n.indexOf(e)!==t)),d=p.mineEndings(n).slice(0,10),f=(l(n,e=>+e.includes(` `))??0)*100,m=({label:e,color:t,tip:n})=>`<span data-tip="${n}" style="color: ${t}">(${e})</span>`,h=[[x(`Namesbase length`),`${n.length} ${m(D(n.length))}`,``],[x(`Namesbase variety`),`${i} ${m(ce(i))}`,x(`Average number of generation variants for each key in the chain`)],[x(`Length`),`${ne(r)}–${te(r)}`,``],[x(`Mean name length`),y(l(r)??0,1),``],[x(`Median name length`),ee(r)??0,``],[x(`Multi-word names`),`${y(f,1)}%`,``],[x(`Non-basic chars`),a(o,``),x(`Characters outside of Basic Latin have bad font support`)],[x(`Doubled chars`),a(c,``),x(`Characters that are frequently (more than 3 times) doubled`)],[x(`Duplicates`),a(u),``],[x(`Common endings`),a(d.map(e=>`-${e}`)),``]].map(([e,t,n])=>`<div data-tip="${n}">${e}:</div><div data-tip="${n}">${t}</div>`);g.message({id:`namesbaseAnalysis`,title:e,message:`<div style="display: grid; grid-template-columns: auto 1fr; gap: 0.3em 1em; max-width: 26em">${h.join(``)}</div>`,width:`auto`})}var O={open:le,judgeLength:D},k=`namesbaseEditor`,ue=3,A={names:{label:x(`Names`),render:Ee,onRender:q,onChange:De},lexicon:{label:x(`Lexicon`),render:Oe,onRender:Z,onChange:ke},patterns:{label:x(`Patterns`),render:Ae,onChange:je},rules:{label:x(`Rules`),render:Me,onChange:Ne}},de={places:x(`Places`),waters:x(`Rivers and lakes`),male:x(`Male names`),female:x(`Female names`)},j={settlement:x(`Settlements`),generic:x(`Places`),modifier:x(`Modifiers`),numeral:x(`Numerals`),land:x(`Lands`)},M=``,N=!1,P=0,F=`names`,I=`all`;async function fe(e){if(options.app.mode)return;let t=i.all[e];if(!t)return;await i.load([t.id]);let n=i.find(t.id);n?(g.closeAll(`#${k}, .stable`),S(k)?.querySelector(`:focus`)?.blur(),M=n.id,N=!1,ge(n),g.open(k,{title:x(`Namesbase Editor`),resizable:!0,width:Math.min(h.width*.94,960),height:Math.min(h.height*.75,640),position:{my:`center`,at:`center`,of:`svg`},onClose:pe})):_(x(`Namesbase {{base}} is not defined`,{base:t.name}),!1,`error`)}function pe(){M=``,g.destroy(k)}var L=()=>i.find(M),me=()=>!N&&i.isShipped(L()),he=`<style>
  #namesbaseLayout { display: flex; flex-direction: column; gap: 0.4em; height: 100%; width: auto; }
  #namesbaseHead { display: grid; grid-template-columns: auto 12em auto 12em 1fr; gap: 0.3em 0.5em; align-items: center; flex-shrink: 0; }
  #namesbaseHead > input, #namesbaseHead > select { width: 100%; }
  #namesbaseHead > #namesbaseDescription { grid-column: 2 / -1; }
  #namesbaseLock { display: flex; flex-wrap: wrap; gap: 0.3em 0.6em; align-items: center; flex-shrink: 0; }
  #namesbaseLock[hidden] { display: none; }
  #namesbaseCultures { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: italic; color: #666; }
  #namesbaseMain { display: grid; grid-template-columns: 1fr 18em; gap: 0.8em; flex: 1; min-height: 0; }
  #namesbaseWork { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
  #namesbaseTabs { flex-shrink: 0; border-bottom: 0; gap: 2px; }
  #namesbaseTabs > button { padding: 0.4em; transition: none; }
  #namesbaseTabs > button:not(.active, :hover) { background: #e3dee3; color: #333; }
  #namesbasePane { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding-top: 0.4em; }
  #namesbasePane textarea { resize: none; line-height: 1.4; }
  #namesbasePane .notation { font-family: var(--monospace); font-size: 0.95em; }
  #namesbasePane input[type="number"] { width: 3.6em; }
  #namesbasePane h4 { margin: 0; font-size: 1em; }
  #namesbasePane .muted, #namesbaseSamples i { color: #666; }
  #namesbaseSide { display: flex; flex-direction: column; min-height: 0; padding-left: 0.8em; border-left: 1px solid #ccc; }
  #namesbaseSideHead { display: flex; justify-content: space-between; padding: 0.4em; margin-bottom: 0.4em; background: #e3dee3; }
  #namesbaseSamples { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; line-height: 1.5; padding-right: 0.3em; user-select: text; }
  #namesbaseSamples h4 { margin: 0.5em 0 0; font-size: 1em; }
  #namesbaseSamples h4:first-child { margin-top: 0; }
  #namesbaseSamples .named { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.6em; }
  #namesbaseFooter { display: flex; gap: 3px; flex-shrink: 0; }
  .namesbaseLists { display: grid; grid-template: 1fr 1fr 1fr / 3fr 2fr; gap: 0.5em 0.8em; height: 100%; }
  .namesbaseLists > div { display: flex; flex-direction: column; min-height: 4.5em; }
  .namesbaseLists > div:first-child { grid-row: 1 / -1; }
  .namesbaseLists textarea { flex: 1; min-height: 0; }
  .namesbaseLists .listHead { display: flex; flex-wrap: wrap; align-items: center; gap: 0.1em 0.4em; margin-bottom: 0.2em; }
  .namesbaseLists .listHead > span:last-child { margin-left: auto; white-space: nowrap; }
  #namesbaseLexicon { display: flex; flex-direction: column; height: 100%; }
  #namesbaseFilter { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4em; margin-bottom: 0.4em; }
  #namesbaseFilter > input { flex: 0 1 12em; min-width: 6em; }
  #namesbaseFilter > span { margin-left: auto; }
  #namesbaseConcepts { flex: 1; min-height: 8em; overflow-y: auto; scrollbar-width: thin; }
  #namesbaseConcepts > label { display: grid; grid-template-columns: 6.5em 1fr 10em; gap: 0.5em; align-items: center; margin-bottom: 2px; }
  #namesbaseConcepts > [hidden] { display: none; }
  #namesbaseConcepts > h4 { position: sticky; top: 0; padding: 0.2em 0; background: #f3f4f7; }
  .namesbasePatterns { display: grid; grid-template-columns: 9em 3.6em minmax(0, 1fr) 12em; gap: 2px 0.5em; align-items: center; }
  .namesbasePatterns > input.notation { width: 100%; min-width: 0; }
  .namesbasePatterns > h4 { grid-column: 1 / -1; margin-top: 0.5em !important; }
  .namesbaseShares { display: grid; grid-template-columns: auto 1fr; gap: 0.3em 0.8em; align-items: center; margin-top: 1em; }
  #namesbaseRulesPane { display: grid; grid-template: auto 1fr auto / 1fr 1fr; gap: 0.3em 0.8em; height: 100%; }
  #namesbaseRulesPane > div:last-child { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 0.3em 1.2em; }
  #namesbaseRulesPane textarea { min-height: 8em; white-space: pre; }
  #namesbaseConcepts i, .namesbasePatterns i { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 700px) {
    #namesbaseMain { grid-template-columns: 1fr; grid-template-rows: 1fr 9em; }
    #namesbaseSide { padding: 0.3em 0 0; border-left: 0; border-top: 1px solid #ccc; }
    #namesbaseHead { grid-template-columns: auto 1fr; }
    #namesbaseHead > #namesbaseCultures { grid-column: 1 / -1; }
    .namesbaseLists { grid-template: none / 1fr; height: auto; }
    .namesbaseLists > div:first-child { grid-row: auto; }
    .namesbaseLists textarea { min-height: 6em; }
    #namesbaseConcepts > label { grid-template-columns: 5.5em 1fr; }
    #namesbaseConcepts > label > i { grid-column: 2; }
    .namesbasePatterns { grid-template-columns: 8em 3.6em minmax(0, 1fr); }
    .namesbasePatterns > i { grid-column: 3; }
    #namesbaseRulesPane { display: flex; flex-direction: column; }
  }
</style>`;function ge(t){g.destroy(k);let n=Object.entries(A).map(([e,{label:t}])=>`<button class="options" data-tab="${e}">${t}</button>`),r=`<div id="${k}" class="dialog stable">
      ${he}
      <div id="namesbaseLayout" data-no-clipped-tip>
        <div id="namesbaseHead">
          <b>${x(`Name`)}:</b>
          <input id="namesbaseName" autocorrect="off" spellcheck="false" />
          <b>${x(`Extends`)}:</b>
          <select id="namesbaseExtends" data-tip="${x(`Fills in what this base lacks`)}"></select>
          <div id="namesbaseCultures"></div>
          <b>${x(`Description`)}:</b>
          <input id="namesbaseDescription" autocorrect="off" spellcheck="false" />
        </div>
        <div id="namesbaseLock">
          <span>${x(`A built-in namesbase is improved with each app update`)}</span>
          <button id="namesbaseEditCopy">${x(`Edit a copy`)}</button>
          <button id="namesbaseEditAnyway">${x(`Edit anyway`)}</button>
        </div>
        <div id="namesbaseMain">
          <div id="namesbaseWork">
            <div id="namesbaseTabs" class="tab">${n.join(``)}</div>
            <div id="namesbasePane"></div>
          </div>
          <div id="namesbaseSide">
            <div id="namesbaseSideHead"><b>${x(`Examples`)}</b><span id="namesbaseRoll" data-tip="${x(`Examples. Click to re-generate`)}" class="icon-shuffle pointer"></span></div>
            <div id="namesbaseSamples"></div>
          </div>
        </div>
        <div id="namesbaseFooter">
          <button id="namesbaseAnalyze" data-tip="${x(`Analyze namesbase to get a validity and quality overview`)}" class="icon-flask"></button>
          <button id="namesbaseCopy" data-tip="${x(`Duplicate`)}" class="icon-clone"></button>
          <button id="namesbaseDownload" data-tip="${x(`Download`)}" class="icon-download"></button>
          <button id="namesbaseReset" data-tip="${x(`Restore default namesbase`)}" class="icon-retweet"></button>
          <button id="namesbaseOverview" data-tip="${x(`Namesbases Overview`)}" class="icon-list-bullet"></button>
          <button id="namesbaseWiki" data-tip="${x(`Open the wiki page`)}" class="icon-info"></button>
        </div>
      </div>
    </div>`;C(`dialogs`).insertAdjacentHTML(`beforeend`,r),C(`namesbaseName`).addEventListener(`change`,Se),C(`namesbaseExtends`).addEventListener(`change`,we),C(`namesbaseDescription`).addEventListener(`change`,Ce),C(`namesbaseTabs`).addEventListener(`click`,ve),C(`namesbasePane`).addEventListener(`change`,ye),C(`namesbasePane`).addEventListener(`input`,be),C(`namesbaseRoll`).addEventListener(`click`,xe),C(`namesbaseAnalyze`).addEventListener(`click`,()=>O.open(L().name,L().places.names)),C(`namesbaseCopy`).addEventListener(`click`,Fe),C(`namesbaseEditCopy`).addEventListener(`click`,Fe),C(`namesbaseEditAnyway`).addEventListener(`click`,Ie),C(`namesbaseDownload`).addEventListener(`click`,Le),C(`namesbaseReset`).addEventListener(`click`,Re),C(`namesbaseOverview`).addEventListener(`click`,()=>void e.NamesbasesOverview.open()),C(`namesbaseWiki`).addEventListener(`click`,()=>ie(`Names`)),R(t)}function R(e){C(`namesbaseName`).value=e.name,C(`namesbaseDescription`).value=e.description??``;let t=i.sorted(i.all.filter(({id:t})=>t!==e.id)),n=C(`namesbaseExtends`);n.replaceChildren(new Option(x(`none`),``),...t.map(({id:e,name:t})=>new Option(t,e))),n.value=e.extends??``;let r=pack.cultures.filter(t=>!t.removed&&t.base===e.id),a=C(`namesbaseCultures`);a.textContent=`${x(`Cultures`)}: ${r.map(({name:e})=>e).join(`, `)||x(`none`)}`,a.dataset.tip=a.textContent,C(`namesbaseLock`).hidden=!me(),z(),H()}function _e(){let e=me(),t=C(k).querySelectorAll(`#namesbaseName, #namesbaseDescription, #namesbaseExtends, #namesbasePane [data-field]`);for(let n of t)n instanceof HTMLSelectElement?(e||n.id)&&(n.disabled=e):n.readOnly=e}function ve({target:e}){let{tab:t}=e.dataset;t&&(F=t,z())}function z(){for(let e of C(`namesbaseTabs`).querySelectorAll(`[data-tab]`))e.classList.toggle(`active`,e.dataset.tab===F);let{render:e,onRender:t}=A[F],n=C(`namesbasePane`);n.innerHTML=e(L()),n.scrollTop=0,t?.(),_e(),U()}function ye({target:e}){let t=e;t.dataset.field&&(i.edit(M),A[F].onChange(t),B())}function be({target:e}){let{id:t}=e;t===`namesbaseSearch`||t===`namesbaseShown`?Z():t===`namesbaseTry`&&Pe()}function B(){i.dropUnchanged(M),d.save(),H(),U(),S(`namesbasesOverview`)&&e.NamesbasesOverview.refresh()}var V=(e,t)=>s(`${M}|${P}|${e}`,t);function H(){let e=L(),r=(e,t,n)=>Array.from({length:e},(e,r)=>V(`${t}${r}`,n)),a=({name:e,meaning:t})=>`<div class="named"><span>${b(e)}</span><i>${t.pattern===`proper`?``:b(n.gloss(t))}</i></div>`,o=e=>()=>b(e()),s=[[x(`Burgs`),r(9,`burg`,()=>a(u.sample(e))).join(``)],[x(`Lands`),r(4,`land`,()=>a(u.sampleLand(e))).join(``)],[x(`Rivers and lakes`),r(5,`water`,o(()=>t.getWater(e.id))).join(`, `)],[x(`Personal names`),r(5,`person`,o(()=>t.getPerson(e.id))).join(`, `)],[x(`Names without meaning`),r(5,`plain`,o(()=>t.getBase(e.id))).join(`, `)]];C(`namesbaseSamples`).innerHTML=s.map(([e,t])=>`<h4>${e}</h4>${t}`).join(``),C(`namesbaseReset`).disabled=!i.isChanged(e)}function xe(){P++,H(),U()}function U(){let e=L();for(let t of C(`namesbasePane`).querySelectorAll(`[data-example]`)){if(t.closest(`[hidden]`))continue;let{concept:r,pattern:i}=t.dataset,{name:a,meaning:o}=V(`${r}|${i}`,()=>u.sample(e,{concept:r,pattern:i}));t.textContent=a,t.dataset.tip=`${a}: ${n.gloss(o)}`}}function Se(){let e=i.edit(M);e.name=this.value=this.value.trim()||e.name,B()}function Ce(){let e=i.edit(M);e.description=this.value.trim(),e.description||delete e.description,B()}async function we(){let e=i.edit(M);this.value?e.extends=this.value:delete e.extends,await i.load([e.id]),S(k)&&(z(),B())}function W(e,t){return t===`places`||t===`waters`?e[t]:e.people?.[t]}function G(e,t,n){t===`places`?e.places=n:t===`waters`?e.waters=n:e.people={...e.people,[t]:n},e.waters||delete e.waters,e.people?.male||delete e.people?.male,e.people?.female||delete e.people?.female,e.people&&!Object.keys(e.people).length&&delete e.people}function K(e,t){return t===`male`||t===`female`?c:t===`waters`?i.placeLength(e):e.length}function Te(e,t){if(t===`places`)return``;let n=t!==`waters`;if(n&&e.people)return``;let r={...e,waters:void 0,people:void 0},a=i.lineage(r).find(e=>n?e.people:e.waters);return a?x(`Taken from {{- base}}`,{base:a.name}):x(`Place names stand in`)}function Ee(){return`<div class="namesbaseLists">${Object.keys(de).map(e=>{let t=`<select data-field="mode">
        <option value="chain">${x(`Generated`)}</option>
        <option value="pick">${x(`Picked`)}</option>
      </select>`;return`<div data-list="${e}">
        <div class="listHead">
          <b>${de[e]}</b> <span data-count></span>
          <span>
            ${t}
            <input data-field="min" type="number" min="1" max="100" data-tip="${x(`Min name length`)}" />
            – <input data-field="max" type="number" min="1" max="100" data-tip="${x(`Max name length`)}" />
          </span>
        </div>
        <textarea data-field="names" autocorrect="off" spellcheck="false" data-tip="${x(`Names data: a comma separated list of source names used for names generation`)}"></textarea>
      </div>`}).join(``)}</div>`}function q(){let e=L();for(let t of C(`namesbasePane`).querySelectorAll(`[data-list]`)){let n=t.dataset.list,r=W(e,n),[i,a]=K(e,n);for(let o of t.querySelectorAll(`[data-field]`)){let{field:t}=o.dataset;o.value=t===`names`?r?.names.join(`, `)??``:t===`mode`?r?.mode??`chain`:String(r?.length?.[t===`min`?0:1]??``),o instanceof HTMLTextAreaElement?o.placeholder=Te(e,n):o.disabled=!r,o instanceof HTMLInputElement&&(o.placeholder=String(t===`min`?i:a))}let o=t.querySelector(`[data-count]`),s=r&&r.mode!==`pick`?O.judgeLength(r.names.length):void 0;o.textContent=String(r?.names.length??0),o.style.color=s?.color??`#666`,o.dataset.tip=s?.tip??``}}function De(e){let t=L(),n=e.closest(`[data-list]`),r=n.dataset.list,i=W(t,r),a=e.dataset.field;if(a===`names`){let n=e.value.split(/[,\n]/).map(e=>e.trim()).filter(Boolean);r===`places`&&n.length<ue?_(x(`The names data provided is too short or incorrect`),!1,`error`):G(t,r,n.length?{...i,names:n}:void 0)}else if(i&&a===`mode`)G(t,r,{...i,mode:e.value});else if(i){let e=K(t,r),a=J(n,e),o=a?.every((t,n)=>t===e[n]);if(a&&a[0]>a[1])_(x(`Minimal length cannot be greater than maximal`),!1,`error`);else{let{length:e,...n}=i;G(t,r,a&&!o?{...n,length:a}:n)}}q()}function J(e,t){let[n,r]=[`min`,`max`].map(t=>e.querySelector(`[data-field="${t}"]`).value);return n||r?[+(n||t[0]),+(r||t[1])]:void 0}function Oe(e){let t=[[`all`,x(`All`)],[`written`,x(`Written`)],[`unwritten`,x(`Not written`)],...Object.entries(j)],n=Object.keys(j).map(e=>`<h4 data-kind="${e}">${j[e]}</h4>${m(e).map(r).join(``)}`);return`<div id="namesbaseLexicon">
      <div id="namesbaseFilter">
        <input id="namesbaseSearch" type="search" placeholder="${x(`Search`)}" />
        <select id="namesbaseShown">
          ${t.map(([e,t])=>`<option value="${e}" ${e===I?`selected`:``}>${t}</option>`).join(``)}
        </select>
        <span id="namesbaseCoverage" class="muted" data-tip="${x(`Grey forms are inherited or generated`)}">${Y(e)}</span>
      </div>
      <div id="namesbaseConcepts">${n.join(``)}</div>
    </div>`;function r(t){return`<label data-concept="${t}">
        <span>${t}</span>
        <input class="notation" data-field="forms" value="${b(f.formatFormants(e.lexicon?.[t]))}"
          placeholder="${b(f.formatFormants(o.standInForms(e,t)))}" data-tip="${b(X(e,t))}"
          autocorrect="off" autocapitalize="off" spellcheck="false" />
        <i data-example data-concept="${t}"></i>
      </label>`}}function Y(e){let t=Object.keys(j).flatMap(m).length;return x(`Concepts written: {{written}} of {{all}}`,{written:o.writtenConcepts(e).size,all:t})}function X(e,t){let n=o.derivedForms(e,t,e.lexicon?.[t]??[]);return n.length?x(`Made by the grammar: {{- forms}}`,{forms:f.formatFormants(n)}):``}function Z(){let e=L(),t=C(`namesbaseSearch`).value.trim().toLowerCase();I=C(`namesbaseShown`).value;let n=o.writtenConcepts(e),r=C(`namesbaseConcepts`);for(let e of Object.keys(j)){let i=!1;for(let a of m(e)){let o=r.querySelector(`label[data-concept="${a}"]`),s=o.querySelector(`input`).value;o.hidden=I!==`all`&&I!==e&&I!==(n.has(a)?`written`:`unwritten`)||!`${a} ${s}`.toLowerCase().includes(t),i||=!o.hidden}r.querySelector(`h4[data-kind="${e}"]`).hidden=!i}U()}function ke(e){let t=L(),n=e.closest(`[data-concept]`).dataset.concept,r=f.parseFormants(e.value);t.lexicon={...t.lexicon,[n]:r},r.length||delete t.lexicon[n],Object.keys(t.lexicon).length||delete t.lexicon,e.value=f.formatFormants(r),e.dataset.tip=X(t,n),C(`namesbaseCoverage`).textContent=Y(t)}function Ae(e){let t={...e,patterns:{},settled:void 0},n=r.map(([n,r])=>`<h4>${n}</h4>${r.map(([n,r])=>{let{weight:i,templates:a}=e.patterns?.[n]??{},s=`<input data-field="weight" data-pattern="${n}" type="number" min="0" value="${i??``}"
          placeholder="${o.patternWeight(t,n)}" data-tip="${x(`Weight`)}" />`;return`<span data-tip="${r}">${n}</span>
        ${n===`proper`||n===`description`?`<span></span>`:s}
        <input class="notation" data-field="templates" data-pattern="${n}" value="${b(f.formatTemplates(a))}"
          placeholder="${b(f.formatTemplates(o.templatesOf(t,n)))}" autocorrect="off" spellcheck="false"
          data-tip="${x(`Templates, commas between`)}" />
        <i data-example data-pattern="${n}"></i>`}).join(``)}`),a=e=>e===void 0?``:Math.round(e*100);return`<div class="namesbasePatterns">${n.join(``)}</div>
    <div class="namesbaseShares">
      <span>${x(`Name length`)}:</span>
      <span>
        <input data-field="min" type="number" min="1" max="100" value="${e.length[0]}" data-tip="${x(`Min name length`)}" />
        – <input data-field="max" type="number" min="1" max="100" value="${e.length[1]}" data-tip="${x(`Max name length`)}" />
      </span>
      <span>${x(`Names ending in the burg's group`)}:</span>
      <span><input data-field="settled" type="number" min="0" max="100" value="${a(e.settled)}" placeholder="${a(u.settledShare(t))}" /> %</span>
      <span data-tip="${x(`Empty: by the sizes of the two lists`)}">${x(`Founders who are women`)}:</span>
      <span><input data-field="female" type="number" min="0" max="100" value="${a(e.patterns?.[`owner-generic`]?.female)}" placeholder="${a(i.femaleFounders(t))}" /> %</span>
    </div>`}function je(e){let t=L(),{field:n,pattern:r}=e.dataset,i=e.value===``?void 0:Math.max(Math.round(+e.value),0),a=i===void 0?void 0:Math.min(i,100),o=a===void 0?void 0:a/100;if(n===`min`||n===`max`){let e=J(C(`namesbasePane`),t.length)??t.length;e[0]>e[1]?_(x(`Minimal length cannot be greater than maximal`),!1,`error`):t.length=e;for(let[e,n]of[`min`,`max`].entries())$(n,String(t.length[e]))}else if(n===`settled`)t.settled=o,o===void 0&&delete t.settled,e.value=String(a??``);else if(n===`female`)Q(t,`owner-generic`,{female:o}),e.value=String(a??``);else if(n===`weight`)Q(t,r,{weight:i}),e.value=String(i??``);else{let n=f.parseTemplates(e.value);Q(t,r,{templates:n.length?n:void 0}),e.value=f.formatTemplates(n)}}function Q(e,t,n){let r=Object.entries({...e.patterns?.[t],...n}).filter(([,e])=>e!==void 0),{[t]:i,...a}=e.patterns??{};e.patterns=r.length?{...e.patterns,[t]:Object.fromEntries(r)}:a,Object.keys(e.patterns).length||delete e.patterns}function Me(e){let t=o.grammarOf({...e,grammar:void 0}),n=i.joiningOf({...e,joining:void 0}).join(`, `);return`<div id="namesbaseRulesPane">
      <h4 data-tip="${x(`Regex rewrites, applied in order`)}">${x(`Sound rules`)}</h4>
      <h4 data-tip="${x(`Noun classes, endings and form rules`)}">${x(`Grammar`)}</h4>
      <textarea class="notation" data-field="rules" autocorrect="off" spellcheck="false">${b(f.formatRules(e.rules))}</textarea>
      <textarea class="notation" data-field="grammar" autocorrect="off" spellcheck="false" placeholder="${b(f.formatGrammar(t))}">${b(f.formatGrammar(e.grammar))}</textarea>
      <div>
        <label data-tip="${x(`Populate with letters that can be used twice in a row (geminates)`)}">${x(`Doubled letters`)}:
          <input data-field="doubled" class="notation" style="width: 10em" value="${b(a.getDoubles(e))}" autocorrect="off" spellcheck="false" /></label>
        <label data-tip="${x(`Words that stay lowercase between others, commas between: -sur- only between dashes, d' cut short before the next word`)}">${x(`Joining words`)}:
          <input data-field="joining" class="notation" style="width: 14em" value="${b(e.joining?.join(`, `)??``)}" placeholder="${b(n)}" autocorrect="off" spellcheck="false" /></label>
        <label data-tip="${x(`Put + where parts join`)}">${x(`Try a name`)}:
          <input id="namesbaseTry" class="notation" style="width: 12em" placeholder="novo+gorod" autocorrect="off" spellcheck="false" />
          <b id="namesbaseTried"></b></label>
      </div>
    </div>`}function Ne(e){let t=L(),{field:n}=e.dataset;if(n===`rules`){let n=f.parseRules(e.value),r=n.filter(({match:e})=>!oe(e,`gu`)).map(({match:e})=>e);r.length&&_(x(`Rules that are no valid regex are skipped: {{rules}}`,{rules:r.join(`, `)}),!1,`error`),t.rules=n,$(`doubled`,a.getDoubles(t))}else if(n===`grammar`)t.grammar=f.parseGrammar(e.value),t.grammar||delete t.grammar;else if(n===`joining`){let n=e.value.split(`,`).flatMap(e=>e.trim().toLowerCase()||[]);n.length?t.joining=n:delete t.joining}else a.setDoubles(t,e.value),$(`rules`,f.formatRules(t.rules));Pe()}function $(e,t){C(`namesbasePane`).querySelector(`[data-field="${e}"]`).value=t}function Pe(){let e=L(),t=C(`namesbaseTry`).value.trim().toLowerCase(),n=t=>t.length<=e.length[1],r=i.rulesOf(e),o=r.map(()=>0),s=t.includes(`+`)?a.join(t,r,{rolls:o,fits:n}):a.apply(t,r);C(`namesbaseTried`).textContent=i.capitalize(s,e)}function Fe(){let e=L(),t=i.copy(e,`${e.name} copy`);M=t.id,R(t),B(),C(`namesbaseName`).select()}function Ie(){g.confirm({title:x(`Edit anyway`),message:x(`Your version will replace the built-in one and get no updates until restored`),confirm:x(`Edit anyway`),onConfirm:()=>{S(k)&&(N=!0,R(L()))}})}function Le(){let e=L();ae(se.format([e]),`${re(`Namesbase ${e.name}`)}.json`,`application/json`)}function Re(){g.confirm({title:x(`Restore default data`),message:x(`Are you sure you want to restore default namesbase?`),confirm:x(`Restore`),onConfirm:async()=>{let e=M;await i.reset(e),d.save(),M===e&&(i.isChanged(L())?_(x(`Cannot load a namesbase`),!1,`error`):(N=!1,R(L()),B()))}})}var ze={open:fe};export{ze as NamesbaseEditor};