import{t as e}from"./controllers-NJDjIYWt.js";import{Ft as t,_n as n,at as r,g as i,n as a,ot as o,st as s,vn as c,zn as l}from"./options-model-5xFa6JmK.js";import{b as u,l as d,u as f}from"./units-CvfTCmFj.js";import{nt as p,t as m}from"./layers-XYyzdWve.js";import{m as h,w as g}from"./app-DRbdg5Qe.js";import{n as _}from"./development-view-Cz-bWGsV.js";import{t as v}from"./dialog-BN3orRyU.js";import{h as y,u as b}from"./economy-view-B9Kkw_Wu.js";import{s as x}from"./tooltips-i3Zr-sKu.js";import{c as S}from"./color-utils-WXTirorG.js";import{D as C,n as w,p as T,r as E,u as D}from"./index-B8E37wA2.js";import{i as O,r as k}from"./node-utils-B_ltDMkX.js";import{interpretDistribution as A}from"./goods-distribution-editor-CzPW6Oyw.js";function j(n,l){let S={...n?.demandCoverage||{}},j={...n?.biomeOutput||{}},R=()=>{let e=s.map(e=>[e,S[e]??0]).filter(([,e])=>e>0);return e.length?e.map(([e,t])=>`${o[e]} ${D(c[e])}: ${t}`).join(`, `):E(`None`)},z=()=>{let e=Object.entries(j).filter(([,e])=>(e??0)>0);return e.length?e.map(([e,t])=>`${pack.biomes[Number(e)].name}: ${t}`).join(`, `):E(`None`)},B={cultureType:{...n?.multipliers?.cultureType??{}},culture:{...n?.multipliers?.culture??{}},state:{...n?.multipliers?.state??{}},religion:{...n?.multipliers?.religion??{}},biome:{...n?.multipliers?.biome??{}},zone:{...n?.multipliers?.zone??{}}},V=e=>{let t=B[e]??{},n=Object.entries(t).filter(([,e])=>e!==1);return n.length?n.map(([t,n])=>`${P(e,t)} ×${C(n,2)}`).join(`, `):E(`None`)},H=(e,t)=>`
      <label class="ge-top" data-tip="${w(E(`Production multiplier by {{dimension}}`,{dimension:t.toLowerCase()}),M)}">${t}</label>
      <span id="mSummary_${e}" class="ge-summary">${V(e)}</span>
      <button class="mEdit icon-pencil ge-edit ge-top" data-dim="${e}" data-tip="${E(`Edit {{dimension}} multipliers`,{dimension:t})}"></button>`,U=structuredClone(n?.recipes??[]),W=n?.icon||`goods-unknown`,G=n?.distribution??``,K;q(),i.retry(r.iconSet.id),v.open(`goodEditor`,{width:`36em`,title:E(n?`Edit good`:`Add`),footer:y(`goodEditorWiki`),buttons:[{label:E(`Cancel`),onClick:()=>{v.close(`goodEditor`)}},{label:E(n?`Apply`:`Add`),onClick:()=>{let e=[],i=k(`newGoodName`).value.trim(),o=k(`newGoodTags`).value.trim(),s=t.parse(o),c=+k(`newGoodValue`).value,u=+k(`newGoodCarriage`).value,d=+k(`newGoodDevelopment`).value,f=[+k(`newGoodDepositsMin`).value,+k(`newGoodDepositsMax`).value],p=+k(`newGoodDepositYield`).value,_=+k(`newGoodClustering`).value,y=k(`newGoodUnit`).value.trim(),b=k(`newGoodColor`).value;if(i||e.push(E(`Name is required`)),(!Number.isFinite(c)||c<0)&&e.push(E(`Value must be a valid non-negative number`)),(!Number.isFinite(u)||u<0)&&e.push(E(`Carriage price must be a valid non-negative number`)),(!Number.isInteger(d)||d<0||d>100)&&e.push(E(`Development must be a whole number from 0 to 100`)),(f.some(e=>!Number.isFinite(e)||e<0)||f[0]>f[1])&&e.push(E(`Deposits must be a range of non-negative numbers, the minimum first`)),(!Number.isFinite(p)||p<0)&&e.push(E(`Deposit yield must be a valid non-negative number`)),(!Number.isFinite(_)||_<0||_>1)&&e.push(E(`Clustering must be a number from 0 to 1`)),G)try{let e=r.getMethods(),t=`{${Object.keys(e).join(`, `)}}`;Function(t,`return ${G}`)(e)}catch(t){e.push(E(`Distribution function is invalid: {{- error}}`,{error:t.message||String(t)}))}for(let t of U){for(let[n,i]of Object.entries(t)){let t=Number(n),a=r.get(t);a||e.push(E(`Recipe references unknown good id: {{- id}}`,{id:t}));let o=Number(i);(Number.isNaN(o)||!Number.isFinite(o)||o<=0)&&e.push(E(`Invalid recipe amount for good {{- good}}`,{good:a?.name}))}Object.keys(t).length||e.push(E(`Each recipe must have at least one ingredient`))}if(k(`newGoodError`).textContent=e.join(`. `),e.length)return;function C(){let e={};for(let[t,n]of Object.entries(B)){let r=Object.fromEntries(Object.entries(n??{}).filter(([,e])=>e!==void 0&&e!==1));Object.keys(r).length&&(e[t]=r)}return Object.keys(e).length?e:void 0}if(n){let e=n.i,t=G!==(n.distribution??``)||String(G?f:void 0)!==String(n.deposits)||_!==(n.clustering??.5);r.rename(e,i),r.setTags(e,s),r.setIcon(e,W),r.recolor(e,b),r.setPrice(e,c),r.setCarriage(e,u),r.setDevelopment(e,d),r.setUnit(e,y),r.setProduction(e,{deposits:G?f:null,depositYield:G&&p!==1?p:null,clustering:G&&_!==.5?_:null,demandCoverage:S,multipliers:C()??null,biomeOutput:Object.keys(j).length?j:null,recipes:U.length?U:null}),n.distribution=G||void 0,r.sync(),t&&r.regeneratePlacement(n.i),m.draw(`markets`,`goods`,`trade`),h()}else{let e={i:(()=>{let e=new Set(options.map.military.units.flatMap(e=>e.goods??[])),t=options.map.goods.at(-1)?.i??1;for(;r.get(t)||e.has(t);)t++;return t})(),name:i,tags:s,icon:W,color:b,value:c,carriage:u,development:d||void 0,deposits:G?f:void 0,depositYield:G&&p!==1?p:void 0,clustering:G&&_!==.5?_:void 0,unit:y,demandCoverage:S,multipliers:C(),distribution:G||void 0,biomeOutput:Object.keys(j).length?j:void 0,recipes:U.length?U:void 0};a.set(({map:t})=>t.goods.push(e)),r.regeneratePlacement(e.i)}x(E(n?`Good is updated`:`Good is added`),!1,`success`,5e3),l?.(),v.close(`goodEditor`),n&&g.openEconomyRegeneration([`production`])}}]}),b(`goodEditorWiki`);function q(){v.destroy(`goodEditor`),k(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="goodEditor" class="dialog">
    <style>
      .ge                 { display:flex; width:auto !important; flex-direction:column; gap:10px; max-height:72vh; overflow-y:auto; padding-right:2px; }
      .ge-section-title   { display:flex; align-items:center; justify-content:space-between; min-height:1.6em; font-weight:bold; text-transform:uppercase; font-size:.8em; letter-spacing:.06em; margin-bottom:6px; padding-bottom:3px; border-bottom:1px solid #666; }
      .ge-grid            { display:grid; grid-template-columns:9.5em minmax(0, 1fr) 1.8em; column-gap:.5em; row-gap:.35em; align-items:center; }
      .ge-grid > *        { min-width:0; }
      .ge-grid > label    { color:#555; }
      .ge-grid > .ge-top  { align-self:start; }
      .ge-field           { width:100%; box-sizing:border-box; }
      input.ge-num        { width:5em; }
      .ge-inline          { display:flex; flex-wrap:wrap; align-items:center; gap:.4em; }
      .ge-badge           { width:2em; height:2em; flex-shrink:0; }
      .ge-color           { width:2.4em; height:1.4em; padding:0; border:none; }
      .ge-edit            { justify-self:end; }
      .ge-summary         { line-height:1.35; }
      .ge-dist            { color:#555; line-height:1.35; }
      .ge-note            { color:#777; font-style:italic; font-size:.9em; }
      .ge-error           { color:#b20000; min-height:1.2em; }
      .ge-recipe-list     { display:flex; flex-direction:column; gap:.45em; }
      .ge-recipe          { border:1px solid #ccc; border-radius:3px; }
      .ge-recipe-head     { display:flex; align-items:center; justify-content:space-between; padding:.2em .3em; }
      .ge-recipe-actions  { display:flex; gap:.3em; }
      .ge-recipe-ings     { display:flex; flex-direction:column; gap:.2em; padding:.3em .4em; }
      .ge-recipe-ing      { display:grid; grid-template-columns:1fr 5em 1.5em; gap:.25em; align-items:center; }
    </style>

    <div class="ge">
      <div>
        <div class="ge-section-title">${E(`General`)}</div>
        <div class="ge-grid">
          <label for="newGoodName">${E(`Name`)}*</label>
          <input id="newGoodName" class="ge-field" value="${T(n?.name||``)}" />
          <span></span>

          <label for="newGoodTags">${E(`Tags`)}</label>
          <input id="newGoodTags" class="ge-field" value="${t.format(n?.tags)}" placeholder="${E(`comma separated`)}" />
          <span></span>

          <label for="newGoodIconEdit">${E(`Icon`)}*</label>
          <span class="ge-inline">
            <svg class="ge-badge">
              <circle id="newGoodIconCircle" cx="50%" cy="50%" r="42%" fill="${n?.color||`#ff5959`}" stroke="${r.getStroke(n?.color||`#ff5959`)}"/>
              <use id="newGoodIconPreview" href="${T(i.href(W))}" x="10%" y="10%" width="80%" height="80%"${p()}/>
            </svg>
            <input id="newGoodColor" class="ge-color" type="color" data-tip="${E(`Color`)}" value="${n?.color||`#ff5959`}" />
          </span>
          <button id="newGoodIconEdit" type="button" class="icon-pencil ge-edit" data-tip="${E(`Select the good's icon`)}"></button>

          <label for="newGoodValue" data-tip="${E(`Price of one unit in {{money}}, the price markets start from`,{money:u()})}">${E(`Base Price`)}*</label>
          <span class="ge-inline"><input id="newGoodValue" class="ge-num" type="number" min="0" step="1" value="${n?.value??1}" /> 🟡</span>
          <span></span>

          <label for="newGoodCarriage" data-tip="${E(`Carriage: price of one unit per decima ({{distance}})`,{distance:f(d())})}">${E(`Carriage Price`)}*</label>
          <span class="ge-inline"><input id="newGoodCarriage" class="ge-num" type="number" min="0" step="0.1" value="${n?.carriage??.5}" /> 🟡</span>
          <span></span>

          <label for="newGoodDevelopment" data-tip="${E(`The least development, 0–100, a land needs to produce the good; 0 for none`)}">${E(`Development`)}</label>
          <span class="ge-inline"><input id="newGoodDevelopment" class="ge-num" type="number" min="0" max="100" step="1" value="${n?.development??0}" /> <span id="newGoodEra">${T(_(n?.development??0))}</span></span>
          <span></span>

          <label for="newGoodUnit">${E(`Unit`)}</label>
          <input id="newGoodUnit" class="ge-field" placeholder="${E(`e.g. wagon, barrel`)}" value="${T(n?.unit||``)}" />
          <span></span>

          <label class="ge-top" data-tip="${E(`Needs one unit covers. Click the pencil to edit`)}">${E(`Demand Coverage`)}</label>
          <span id="demandCoverageSummary" class="ge-summary">${R()}</span>
          <button class="dcEdit icon-pencil ge-edit ge-top" data-tip="${E(`Edit demand coverage`)}"></button>
        </div>
      </div>

      <div>
        <div class="ge-section-title">${E(`Raw Production`)}</div>
        <div class="ge-grid">
          <label class="ge-top" data-tip="${E(`For raw resources: sets the baseline production per biome`)}">${E(`Rural production`)}</label>
          <span id="biomeProductionSummary" class="ge-summary">${z()}</span>
          <button class="bpEdit icon-pencil ge-edit ge-top" data-tip="${E(`Edit biome baseline production`)}"></button>

          <label class="ge-top" data-tip="${E(`Where the raw good is produced`)}">${E(`Deposit distribution`)}</label>
          <div id="newGoodDistribution" class="ge-dist" data-tip="${T(G)}">${T(A(G))}</div>
          <button id="newGoodDistributionEditor" class="icon-pencil ge-edit ge-top" data-tip="${E(`Open the Distribution visual editor`)}"></button>

          <label data-tip="${E(`Deposits placed on the map, minimum to maximum`)}">${E(`Deposits`)}</label>
          <span class="ge-inline">
            <input id="newGoodDepositsMin" class="ge-num" type="number" min="0" step="1" value="${n?.deposits?.[0]??1}" />
            –
            <input id="newGoodDepositsMax" class="ge-num" type="number" min="0" step="1" value="${n?.deposits?.[1]??2}" />
            ${E(`on the map`)}
          </span>
          <span></span>

          <label for="newGoodDepositYield" data-tip="${E(`Multiplier on each deposit's output: below 1 for poorer deposits, above 1 for richer`)}">${E(`Deposit yield`)}</label>
          <span class="ge-inline"><input id="newGoodDepositYield" class="ge-num" type="number" min="0" step="0.1" value="${n?.depositYield??1}" /> ×</span>
          <span></span>

          <label for="newGoodClustering" data-tip="${E(`Chance a deposit lands beside the previous one: 0 scatters deposits, 1 keeps them in one patch`)}">${E(`Clustering`)}</label>
          <input id="newGoodClustering" class="ge-num" type="number" min="0" max="1" step="0.1" value="${n?.clustering??.5}" />
          <span></span>
        </div>
        <div id="newGoodRawNote" class="ge-note"></div>
      </div>

      <div>
        <div class="ge-section-title">
          <span data-tip="${E(`Ingredients to make the good`)}">${E(`Recipes`)}</span>
          <button id="newGoodAddRecipe" class="icon-plus" data-tip="${E(`Add`)}"></button>
        </div>
        <div id="newGoodRecipeList" class="ge-recipe-list"></div>
        <div id="newGoodRecipeNote" class="ge-note"></div>
      </div>

      <div>
        <div class="ge-section-title">
          <span data-tip="${w(E(`Per-dimension production multipliers`),M)}">${E(`Multipliers`)}</span>
        </div>
        <div class="ge-grid">
          ${H(`cultureType`,N.cultureType)}
          ${H(`culture`,N.culture)}
          ${H(`state`,N.state)}
          ${H(`religion`,N.religion)}
          ${H(`biome`,N.biome)}
          ${H(`zone`,N.zone)}
        </div>
      </div>

      <div id="newGoodError" class="ge-error"></div>
    </div>
  </div>`),K=k(`goodEditor`);let a=k(`newGoodRecipeList`),o=options.map.goods[0]?.i??0,s=[...options.map.goods].sort((e,t)=>e.name.localeCompare(t.name)),c=()=>!Object.values(j).some(e=>(e??0)>0)&&!G,l=()=>{let e=c(),t=U.length===0,n=O(`newGoodRecipeNote`);if(!n)return;n.textContent=E(`This good is raw-only: gathered from the environment.`),n.style.display=t&&!e?``:`none`;let r=k(`newGoodRawNote`);r.textContent=E(`This good is manufactured-only: made from recipes in burgs.`),r.style.display=e&&!t?``:`none`},m=()=>{a.innerHTML=U.map((e,t)=>`
          <div class="recipeOption ge-recipe" data-recipe-index="${t}" >
            <div class="ge-recipe-head">
              <span>${E(`Recipe {{number}}`,{number:t+1})}</span>
              <div class="ge-recipe-actions">
                <span class="recipeAddIngredient icon-plus pointer" data-recipe-index="${t}" data-tip="${E(`Add`)}"></span>
                <span class="recipeRemoveOption icon-trash-empty pointer" data-recipe-index="${t}" data-tip="${E(`Remove`)}"></span>
              </div>
            </div>
            <div class="recipeIngredients ge-recipe-ings">
              ${Object.entries(e).map(([e,n],r)=>`
                    <div class="ge-recipe-ing" data-recipe-index="${t}" data-ingredient-index="${r}">
                      <select class="recipeGoodSelect" data-recipe-index="${t}" data-ingredient-index="${r}">${s.map(t=>`<option value="${t.i}" ${t.i===Number(e)?`selected`:``}>${T(t.name)}</option>`).join(``)}</select>
                      <input class="recipeAmountInput" data-recipe-index="${t}" data-ingredient-index="${r}" type="number" min="1" step="1" value="${n}" />
                      <span class="recipeRemoveIngredient icon-trash-empty pointer" data-recipe-index="${t}" data-ingredient-index="${r}" data-tip="${E(`Remove`)}" />
                    </div>`).join(``)}
            </div>
          </div>
        `).join(``),a.querySelectorAll(`.recipeGoodSelect`).forEach(e=>{e.onchange=()=>{let t=+e.value,n=+e.dataset.recipeIndex,r=+e.dataset.ingredientIndex,i=U[n],a=Number(Object.keys(i)[r]),o=i[a];delete i[a],i[t]=o,m()}}),a.querySelectorAll(`.recipeAmountInput`).forEach(e=>{e.onchange=()=>{let t=+e.dataset.recipeIndex,n=+e.dataset.ingredientIndex,r=U[t],i=Number(Object.keys(r)[n]);r[i]=+e.value}}),a.querySelectorAll(`.recipeAddIngredient`).forEach(e=>{e.onclick=t=>{t.preventDefault();let r=+e.dataset.recipeIndex,i=U[r],a=s.find(e=>!(e.i in i)&&e.i!==n?.i);a&&(i[a.i]=1,m())}}),a.querySelectorAll(`.recipeRemoveIngredient`).forEach(e=>{e.onclick=t=>{t.preventDefault();let n=+e.dataset.recipeIndex,r=+e.dataset.ingredientIndex,i=U[n];if(Object.keys(i).length>1){let e=Number(Object.keys(i)[r]);delete i[e],m()}}}),a.querySelectorAll(`.recipeRemoveOption`).forEach(e=>{e.onclick=t=>{t.preventDefault();let n=+e.dataset.recipeIndex;U.splice(n,1),m()}}),l()};m(),K.querySelectorAll(`.mEdit`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dim;F(t,B[t]??{},e=>{B[t]=e;let n=O(`mSummary_${t}`);n&&(n.textContent=V(t))})})}),K.querySelector(`.dcEdit`).addEventListener(`click`,()=>{I({...S},e=>{Object.keys(S).forEach(e=>void delete S[e]),Object.assign(S,e);let t=O(`demandCoverageSummary`);t&&(t.textContent=R())})}),K.querySelector(`.bpEdit`).addEventListener(`click`,()=>{L({...j},e=>{Object.keys(j).forEach(e=>void delete j[+e]),Object.assign(j,e);let t=O(`biomeProductionSummary`);t&&(t.textContent=z()),l()})}),k(`newGoodAddRecipe`).addEventListener(`click`,e=>{e.preventDefault(),U.push({[o]:1}),m()}),k(`newGoodDistributionEditor`).addEventListener(`click`,()=>{e.DistributionEditor.open(e=>{G=e.trim();let t=k(`newGoodDistribution`);t.textContent=A(G),t.dataset.tip=G,l()},G)});let h=e=>{W=e,k(`newGoodIconPreview`).setAttribute(`href`,i.href(e))};k(`newGoodIconEdit`).onclick=()=>e.IconPicker.open({current:W,onPick:h});let g=k(`newGoodColor`);g.oninput=()=>{let e=k(`newGoodIconCircle`);e.setAttribute(`fill`,g.value),e.setAttribute(`stroke`,r.getStroke(g.value))};let y=k(`newGoodDevelopment`);y.oninput=()=>{k(`newGoodEra`).textContent=_(+y.value)}}}var M=`1 = ${E(`no effect`)}, 0 = ${E(`fully suppressed`)}`,N={cultureType:E(`Culture type`),culture:E(`Culture`),state:E(`State`),religion:E(`Religion`),biome:E(`Biome`),zone:E(`Zone`)};function P(e,t){return e===`cultureType`?n[t]??t:e===`culture`?pack.cultures[+t]?.name??`Culture ${t}`:e===`state`?pack.states[+t]?.name??`State ${t}`:e===`religion`?pack.religions[+t]?.name??`Religion ${t}`:e===`zone`?pack.zones.find(e=>e.i===+t)?.name??`Zone ${t}`:pack.biomes[+t]?.name??`Biome ${t}`}function F(e,t,r){let i,a;switch(e){case`cultureType`:i=l.map(e=>({id:e,name:n[e]??e})),a=N.cultureType;break;case`culture`:i=pack.cultures.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.name,color:e.color})),a=N.culture;break;case`state`:i=pack.states.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.fullName||e.name,color:e.color})),a=N.state;break;case`religion`:i=pack.religions.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.name,color:e.color})),a=N.religion;break;case`biome`:i=pack.biomes.filter(e=>!e.removed).map(({i:e,name:t,color:n})=>({id:String(e),name:t,color:n})),a=N.biome;break;case`zone`:i=pack.zones.map(e=>({id:String(e.i),name:e.name,color:e.color})),a=N.zone}i.sort((e,t)=>e.name.localeCompare(t.name));let o=i.map(e=>{let n=t[e.id]??1;return`${`<fill-box fill="${e.color||S()}" size="1em" disabled data-tip="${T(e.name)}"></fill-box>`}<span>${T(e.name)}</span><input type="number" class="mPopupInput" data-id="${e.id}" min="0" step="0.1" style="width:5em;" value="${n}" />`}),s=document.createElement(`div`);s.innerHTML=`<div style="max-height:320px; overflow-y:auto; padding:.2em;">${o.length?`<div style="display:grid; grid-template-columns:auto 1fr 5em; gap:.3em .5em; align-items:center;">${o.join(``)}</div>`:`<div style="color:#777; font-style:italic;">${E(`No options available`)}</div>`}</div>`,v.message({id:`goodMultipliers`,message:s,title:E(`{{- dimension}} multipliers`,{dimension:a}),width:`22em`,buttons:[{label:E(`Cancel`)},{label:E(`Apply`),onClick:()=>{let e=Array.from(s.querySelectorAll(`.mPopupInput`)),t={};for(let n of e){let e=n.dataset.id,r=Number(n.value);Number.isFinite(r)&&r>=0&&r!==1&&(t[e]=r)}r(t)}}]})}function I(e,t){let n=s.map(t=>{let n=e[t]??0;return`<span>${o[t]} ${D(c[t])}</span><input type="number" class="dcPopupInput" data-cat="${t}" min="0" step="0.05" style="width:5em;" value="${n}" />`}).join(``),r=document.createElement(`div`);r.innerHTML=`<div style="display:grid;grid-template-columns:1fr 5em;gap:.3em .5em;align-items:center;padding:.2em;">${n}</div>`,v.message({id:`goodDemandCoverage`,message:r,title:E(`Demand Coverage`),width:`18em`,buttons:[{label:E(`Cancel`)},{label:E(`Apply`),onClick:()=>{let e={};r.querySelectorAll(`.dcPopupInput`).forEach(t=>{let n=t.dataset.cat,r=Number(t.value);Number.isFinite(r)&&r>0&&(e[n]=r)}),t(e)}}]})}function L(e,t){let n=pack.biomes.filter(e=>!e.removed).map(({i:t,name:n})=>{let r=e[t]??0;return`<span>${T(n)}</span><input type="number" class="bpPopupInput" data-id="${t}" min="0" step="0.01" style="width:5em;" value="${r}" />`}).join(``),r=document.createElement(`div`);r.innerHTML=`<div style="max-height:320px;overflow-y:auto;padding:.2em;"><div style="display:grid;grid-template-columns:1fr 5em;gap:.3em .5em;align-items:center;">${n}</div></div>`,v.message({id:`goodBiomeProduction`,message:r,title:E(`Biome Baseline Production`),width:`22em`,buttons:[{label:E(`Cancel`)},{label:E(`Apply`),onClick:()=>{let e={};r.querySelectorAll(`.bpPopupInput`).forEach(t=>{let n=Number(t.dataset.id),r=Number(t.value);Number.isFinite(r)&&r>0&&(e[n]=r)}),t(e)}}]})}var R={open:j};export{R as GoodEditor};