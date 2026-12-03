import{a as e,i as t,r as n,t as r,z as i}from"./node-utils-B_ltDMkX.js";import{t as a}from"./controllers-NJDjIYWt.js";import{n as o}from"./named-places-CVqXiBWC.js";import{A as s,At as c,F as l,Ft as u,P as d,Q as f,_n as p,_t as m,bn as h,pr as g,v as _}from"./options-model-5xFa6JmK.js";import{n as v}from"./military-generator-C-a2n4sV.js";import{c as y}from"./prosperity-CB44SBAb.js";import{a as b,t as x}from"./pack-generator-3uC3ZCaw.js";import{n as S}from"./stability-DWf864uY.js";import{o as C,s as w}from"./units-CvfTCmFj.js";import{t as ee}from"./stratify-CGdiYggi.js";import{t as te}from"./pack-CyBKcrr4.js";import{c as T,it as E,n as ne,ot as D,s as re,t as O,ut as ie}from"./layers-XYyzdWve.js";import{t as k}from"./csv-BIk37V5S.js";import{f as ae,l as oe,m as se,o as ce,s as le,t as ue,u as de,y as fe}from"./app-DRbdg5Qe.js";import{t as pe}from"./development-view-Cz-bWGsV.js";import{t as A}from"./dialog-BN3orRyU.js";import{t as j}from"./highlighting-CdyF2EFP.js";import{t as M}from"./state-B2hBYDzv.js";import{a as me,i as he,n as ge,r as _e}from"./table-DyDeYpbw.js";import{F as N,M as ve,c as ye,i as P,l as F,s as be,x as xe}from"./economy-view-B9Kkw_Wu.js";import{t as Se}from"./annex-mode-B5VVkXKB.js";import{i as Ce,n as we}from"./highlight-DyxbT3Zr.js";import{m as Te}from"./zoom-Bs2pVsgk.js";import{s as I,t as Ee}from"./tooltips-i3Zr-sKu.js";import{v as De}from"./notices-D7fQ2RK_.js";import{D as L,O as R,f as z,n as B,p as Oe,r as V}from"./index-B8E37wA2.js";var H=`statesEditor`,U={my:`right top`,at:`right-10 top+10`,of:`svg`},W,G=[],K=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:V(`State`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:V(`Form`),width:`8em`,mobileHidden:!0,sortBy:e=>e.i&&e.formName||``,sortType:`alpha`},{key:`capital`,label:V(`Capital`),width:`10em`,sortBy:e=>e.i&&pack.burgs[e.capital]?.name||``,sortType:`alpha`},{key:`culture`,label:V(`Culture`),width:`6em`,mobileHidden:!0,sortBy:e=>e.i&&pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`burgs`,label:V(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs||0},{key:`cells`,label:V(`Cells`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.cells||0},{key:`area`,label:V(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:e=>C(e.area||0)},{key:`population`,label:V(`Population`),width:`6em`,sortBy:e=>L((e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate)},{key:`treasury`,label:V(`Balance`),width:`6em`,hidden:!0,mobileHidden:!0,tip:B(P.stateTreasury(),P.openValue()),sortBy:e=>e.economy.treasury||0},{key:`burden`,label:V(`Tax burden`),width:`6em`,hidden:!0,mobileHidden:!0,tip:B(V(`Tax burden: the taxes' share of the product`),P.openValue()),sortBy:e=>{let t=e.i?v.ofState(e.i):null;return t?.product?t.taxes/t.product*100:-1}},{key:`corruption`,label:V(`Corruption`),width:`6em`,hidden:!0,mobileHidden:!0,tip:B(P.corruption(),P.openValue()),sortBy:e=>e.i?y.ofState(e,e.economy.collected):0},...m.map(e=>({key:e,label:h[e],width:`6em`,hidden:!0,mobileHidden:!0,tip:B(P.expenseTip(e),P.openValue()),sortBy:t=>t.i?t.economy.budget[e]:-1})),{key:`prosperity`,label:V(`Prosperity`),width:`6em`,mobileHidden:!0,tip:B(P.prosperity(),P.openValue()),sortBy:e=>v.ofState(e.i)?.prosperity??-1},{key:`stability`,label:V(`Stability`),width:`6em`,mobileHidden:!0,tip:B(P.stability(),V(`Click a value to open the stability overview`)),sortBy:e=>S.get(e.i)?.stability??-1},{key:`product`,label:V(`Product`),width:`6em`,hidden:!0,mobileHidden:!0,tip:B(P.stateProduct(),P.openValue()),sortBy:e=>v.ofState(e.i)?.product??0},{key:`wealth`,label:V(`Wealth`),width:`6em`,hidden:!0,mobileHidden:!0,tip:B(P.wealth(),P.openValue()),sortBy:e=>v.ofState(e.i)?.wealth??0},{key:`development`,label:V(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:V(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>G[e.i]??-1},{key:`type`,label:V(`Type`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.type||``,sortType:`alpha`},{key:`expansionism`,label:V(`Expansion`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.expansionism||0},{key:`tags`,label:V(`Tags`),width:`10em`,hidden:!0,sortBy:e=>u.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],q=`Id.State.Meaning.Full Name.Form.Color.Capital.Culture.Type.Expansionism.Cells.Burgs.Area.Total Population.Rural Population.Urban Population.Provinces.Neighbors.Sales Tax.Poll Tax.Market License.Adjustments.Court.Administration.Infrastructure.Military.Corruption.Treasury.Tags`.split(`.`);function ke(){let e=W?.search,t=pack.states.filter(e=>!e.removed);return e?t.filter(t=>t.i?u.matches(e,t.name,t.tags,[t.fullName]):u.matches(e,t.name)):t}var J=_e({dialogId:H,getData:()=>(G=f.getAverages(pack.cells.state),le(H,ke(),K)),onUpdate:Fe});function Ae(){options.app.mode||(W=M.get(H,`filters`,()=>({search:``})),A.closeAll(`#${H}, .stable`),O.show(`states`,`borders`),O.hide(`cultures`,`biomes`,`religions`),je(),l.collectStatistics(),J.reset(),A.open(H,{title:V(`States Editor`),resizable:!1,position:U,onClose:Pe}))}function je(){A.destroy(H);let e=`<div id="${H}" class="dialog stable editorDialog">
    <div id="statesBodySection" class="table" data-type="absolute">
      ${he({dialogId:H,columns:K})}
    </div>

    <div id="statesFilters" class="editorFilters">
      <label for="statesSearch" data-tip="${V(`Filter by name or tag`)}">${V(`Search`)}: <input id="statesSearch" type="search" autocomplete="off" /></label>
    </div>

    <div id="statesFooter" class="totalLine">
      <div data-tip="${V(`States number`)}" style="margin-left: 5px">${V(`States`)}:&nbsp;<span id="statesFooterStates">0</span></div>
      <div data-tip="${V(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">${V(`Burgs`)}:&nbsp;<span id="statesFooterBurgs">0</span></div>
      <div data-tip="${V(`Total land area`)}" style="margin-left: 12px" data-col="area">${V(`Land area`)}:&nbsp;<span id="statesFooterArea">0</span></div>
      <div data-tip="${V(`Total population`)}" style="margin-left: 12px" data-col="population">${V(`Population`)}:&nbsp;<span id="statesFooterPopulation">0</span></div>
      <div data-tip="${P.stateTreasury()}" style="margin-left: 12px" data-col="treasury">${V(`Avg balance`)}:&nbsp;<span id="statesFooterTreasury">0</span></div>
      <div data-tip="${P.prosperity()}" style="margin-left: 12px" data-col="prosperity">${V(`Avg prosperity`)}:&nbsp;<span id="statesFooterProsperity">—</span></div>
    </div>

    <div id="statesBottom" class="editorToolbar">
      <button id="statesEditorRefresh" data-tip="${V(`Refresh`)}" class="icon-cw"></button>
      <button id="statesEditStyle" data-tip="${V(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="statesLegend" data-tip="${V(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="statesPercentage" data-tip="${V(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="statesChart" data-tip="${V(`States bubble chart`)}" class="icon-chart-area"></button>

      <button id="statesRegenerate" data-tip="${V(`Show`)}" class="icon-cog-alt"></button>
      <div id="statesRegenerateButtons" style="display: none">
        <button id="statesRegenerateBack" data-tip="${V(`Hide`)}" class="icon-cog-alt"></button>
        <button id="statesRandomize" data-tip="${V(`Randomize states Expansion value and re-calculate states and provinces`)}" class="icon-shuffle"></button>
        <button id="statesRecalculate" data-tip="${V(`Recalculate states based on current values of growth-related attributes`)}" class="icon-retweet"></button>
        <div data-tip="${V(`Allow states neutral distance, expansion and type changes to take an immediate effect`)}" style="display: inline-block">
          <input id="statesAutoChange" class="checkbox" type="checkbox" />
          <label for="statesAutoChange" class="checkbox-label"><i>${V(`auto-apply changes`)}</i></label>
        </div>
        <div data-tip="${V(`Allow system to change state labels when states data is change`)}" style="display: inline-block">
          <input id="adjustLabels" class="checkbox" type="checkbox" />
          <label for="adjustLabels" class="checkbox-label"><i>${V(`auto-change labels`)}</i></label>
        </div>
      </div>

      <button id="statesManually" data-tip="${V(`Manually re-assign states`)}" class="icon-brush"></button>

      <button id="statesAdd" data-tip="${B(V(`Add`),V(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="statesMerge" data-tip="${V(`Merge several states into one`)}" class="icon-layer-group"></button>
      <button id="statesAnnex" data-tip="${B(V(`Annex states: click the annexing state, then the states it absorbs`),V(`Hold Shift to keep annexing`))}" class="icon-crown"></button>
      <button id="statesExport" data-tip="${V(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="statesImport" data-tip="${V(`Upload data from a CSV file`)}" class="icon-upload"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`statesSearch`).value=W.search,ce(H,J.reset),j(H,({cellId:e})=>pack.cells.h[e]<20?void 0:pack.cells.state[e]),ge({dialogId:H,columns:K,onUpdate:()=>A.update(H,{width:`fit-content`,position:U})}),n(`statesSearch`).addEventListener(`input`,Me),n(`statesEditorRefresh`).addEventListener(`click`,Y),n(`statesEditStyle`).addEventListener(`click`,()=>void a.StyleEditor.open(`states`)),n(`statesLegend`).addEventListener(`click`,Ze),n(`statesPercentage`).addEventListener(`click`,Qe),n(`statesChart`).addEventListener(`click`,$e),n(`statesRegenerate`).addEventListener(`click`,et),n(`statesRegenerateBack`).addEventListener(`click`,nt),n(`statesRecalculate`).addEventListener(`click`,()=>Z(!0)),n(`statesRandomize`).addEventListener(`click`,tt),n(`statesManually`).addEventListener(`click`,rt),n(`statesAdd`).addEventListener(`click`,at),n(`statesMerge`).addEventListener(`click`,st),n(`statesAnnex`).addEventListener(`click`,lt.toggle),n(`statesExport`).addEventListener(`click`,dt),n(`statesImport`).addEventListener(`click`,()=>k.pick(ft)),n(`statesBodySection`).addEventListener(`click`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let o=Number(r.dataset.id);t.tagName===`FILL-BOX`?ze(t):n.contains(`stateForm`)?Ve(o):n.contains(`name`)?Be(o):n.contains(`coaIcon`)?a.EmblemsEditor.open(`state`,`stateCOA${o}`,pack.states[o]):n.contains(`icon-star-empty`)?We(o):n.contains(`icon-dot-circled`)?a.BurgsOverview.open({stateId:o}):n.contains(`statePopulation`)?Ue(o):t.closest(`.stateEconomy`)?a.EconomyOverview.open(`state`,o):t.closest(`.stateStability`)?a.StabilityOverview.open(o):n.contains(`icon-book`)?a.NotesEditor.open({type:`state`,id:o}):n.contains(`icon-pin`)?Je(o,n):n.contains(`icon-target`)?we(i(`#regions`).select(`#state${o}`).node(),4):n.contains(`icon-trash-empty`)?Ye(o):(n.contains(`icon-lock`)||n.contains(`icon-lock-open`))&&pt(o,n)}),n(`statesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`stateCulture`)?Ge(i,r,t.value):n.contains(`cultureType`)?Ke(i,r,t.value):n.contains(`statePower`)?qe(i,r,t.value):n.contains(`stateTags`)&&Ne(i,r,t)})}function Me(e){W.search=e.target.value,M.set(H,`filters`,W),J.reset()}function Ne(e,t,n){let r=pack.states[e];r&&(u.set(r,n.value),n.value=u.format(r.tags),t.dataset.tags=u.format(r.tags),W.search&&J.refresh())}function Pe(){options.app.mode===`addState`&&Q(),lt.exit(),a.ColorPicker.close(),i(`#debug`).selectAll(`.highlight`).remove(),G=[]}function Y(){l.collectStatistics(),A.isOpen(H)&&J.refresh()}function Fe(e){let t=w(),r=0,a=0,o=0;for(let t of e.all){r+=C(t.area||0);let e=(t.rural||0)*options.map.units.population.scale,n=(t.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate;a+=L(e+n),o+=t.burgs||0}let s=``;for(let n of e.rows){let e=C(n.area||0),r=(n.rural||0)*options.map.units.population.scale,a=(n.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=L(r+a),c=B(`${V(`Total population`)}: ${R(o)}`,`${V(`Rural population`)}: ${R(r)}`,`${V(`Urban population`)}: ${R(a)}`,V(`Click to edit`)),l=i(`#deftemp`).select(`#fog #focusState${n.i}`).size(),d=B(P.stateTreasury(),V(`Sales tax: {{rate}}%`,{rate:L((n.economy.salesTax||0)*100,1)}),V(`Poll tax: {{rate}} a head`,{rate:L(n.economy.pollTax||0,2)}),V(`Market license: {{fee}}`,{fee:L(n.economy.marketFee||0,2)}),V(`Corruption: {{rate}}%`,{rate:L(y.ofState(n,n.economy.collected))}),P.open()),f=n.i?v.ofState(n.i):null,p=S.get(n.i),h=n.economy.budget,g=n.i?null:v.ofState(0);if(!n.i){s+=`<div
        class="states"
        data-id=${n.i}
        data-name="${n.name}"
        data-cells=${n.cells}
        data-area=${e}
        data-population=${o}
        data-burgs=${n.burgs}
        data-treasury="0"
        data-prosperity="${g?.prosperity??``}"
        data-product="${g?.product??``}"
        data-wealth="${g?.wealth??``}"
        data-color=""
        data-form=""
        data-capital=""
        data-culture=""
        data-type=""
        data-expansionism=""
        data-tags=""
      >
        <svg width="1em" height="1em" class="placeholder" data-col="color"></svg>
        <input data-tip="${B(V(`Neutral lands name`),V(`Click to change`))}" class="stateName name pointer italic" value="${n.name}" readonly data-col="name" />
        <svg class="coaIcon placeholder" viewBox="0 0 200 200" data-col="emblem"></svg>
        <input class="stateForm placeholder" value="none" data-col="form" />
        <div data-col="capital">
          <span class="icon-star-empty placeholder"></span>
          <div class="stateCapital placeholder"></div>
        </div>
        <select class="stateCulture placeholder" data-col="culture">${Ie(0)}</select>
        <div data-col="burgs">
          <span data-tip="${V(`Click to overview neutral burgs`)}" class="icon-dot-circled pointer" style="padding-right: 1px"></span>
          <div data-tip="${V(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
        </div>
        <div data-col="cells">
          <span data-tip="${V(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${V(`Number of cells`)}" class="stateCells">${n.cells}</div>
        </div>
        <div data-col="area">
          <span data-tip="${V(`Neutral lands area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${V(`Neutral lands area`)}" class="stateArea">${R(e)} ${t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${c}" class="icon-male"></span>
          <div data-tip="${c}" class="statePopulation pointer">${R(o)}</div>
        </div>
        <div data-tip="${V(`Neutrals collect no taxes`)}" class="stateTreasury placeholder" data-col="treasury"></div>
        <div data-tip="${V(`Neutrals collect no taxes`)}" class="placeholder" data-col="burden"></div>
        <div data-tip="${V(`Neutrals collect no taxes`)}" class="placeholder" data-col="corruption"></div>
        ${m.map(e=>`<div data-tip="${V(`Neutrals collect no taxes`)}" class="placeholder" data-col="${e}"></div>`).join(``)}
        ${n.cells||n.burgs?`<div data-tip="${B(P.prosperity(),P.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${g?.prosperity==null?`—`:N(g.prosperity)}</div>
        <div data-tip="${V(`Neutral lands have no government`)}" class="placeholder" data-col="stability"></div>
        <div data-tip="${B(P.stateProduct(),P.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(g?.product??0)}</div>
        <div data-tip="${B(P.wealth(),P.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(g?.wealth??0,2)}</div>`:`<div class="stateProsperity placeholder" data-col="prosperity"></div>
        <div class="placeholder" data-col="stability"></div>
        <div class="stateProduct placeholder" data-col="product"></div>
        <div class="stateWealth placeholder" data-col="wealth"></div>`}
        <div class=${G[0]?``:`placeholder`} data-tip="${pe(G[0])}" data-col="development">${G[0]?L(G[0]):``}</div>
        <select class="cultureType placeholder" data-col="type">${Le(0)}</select>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="statePower placeholder" type="number" value="0" />
        </div>
        <div data-col="tags" class="placeholder"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="focus"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`;continue}let _=pack.burgs[n.capital].name;ie.trigger(`stateCOA${n.i}`,n.coa);let b=f?.product?f.taxes/f.product*100:null,x=G[n.i];s+=`<div
      class="states"
      data-id=${n.i}
      data-name="${n.name}"
      data-form="${n.formName||``}"
      data-capital="${_}"
      data-color="${n.color}"
      data-cells=${n.cells}
      data-area=${e}
      data-population=${o}
      data-burgs=${n.burgs}
      data-treasury="${n.economy.treasury}"
      data-prosperity="${f?.prosperity??``}"
      data-product="${f?.product??``}"
      data-wealth="${f?.wealth??``}"
      data-culture=${pack.cultures[n.culture].name}
      data-type=${n.type}
      data-expansionism=${n.expansionism}
      data-tags="${u.format(n.tags)}"
    >
      <fill-box fill="${n.color}" data-col="color"></fill-box>
      <input data-tip="${B(V(`Name`),V(`Click to change`))}" class="stateName name pointer" value="${n.name}" readonly data-col="name" />
      <svg data-tip="${V(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200" data-col="emblem"><use href="#stateCOA${n.i}"></use></svg>
      <input data-tip="${B(V(`Form name`),V(`Click to change`))}" class="stateForm name pointer" value="${n.formName||``}" readonly data-col="form" />
      <div data-col="capital">
        <span data-tip="${B(V(`State capital`),V(`Click to zoom`))}" class="icon-star-empty pointer"></span>
        <div data-tip="${V(`Capital name`)}" class="stateCapital">${Oe(_??``)}</div>
      </div>
      <select data-tip="${B(V(`Dominant culture`),V(`Click to change`))}" class="stateCulture" data-col="culture">${Ie(n.culture)}</select>
      <div data-col="burgs">
        <span data-tip="${V(`Click to overview state burgs`)}" style="padding-right: 1px" class="icon-dot-circled pointer"></span>
        <div data-tip="${V(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
      </div>
      <div data-col="cells">
        <span data-tip="${V(`Number of cells`)}" class="icon-check-empty"></span>
        <div data-tip="${V(`Number of cells`)}" class="stateCells">${n.cells}</div>
      </div>
      <div data-col="area">
        <span data-tip="${V(`State area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${V(`State area`)}" class="stateArea">${R(e)} ${t}</div>
      </div>
      <div data-col="population">
        <span data-tip="${c}" class="icon-male"></span>
        <div data-tip="${c}" class="statePopulation pointer">${R(o)}</div>
      </div>
      <div data-tip="${d}" class="stateTreasury stateEconomy pointer" data-col="treasury">🟡 ${R(n.economy.treasury)}</div>
      <div data-tip="${B(V(`Tax burden: the taxes' share of the product`),P.open())}" class="stateEconomy pointer" data-col="burden">${b===null?`—`:`${L(b,1)}%`}</div>
      <div data-tip="${B(P.corruption(),V(`Before administration: {{rate}}%`,{rate:L(y.getStateTendency(n))}),P.open())}" class="stateEconomy pointer" data-col="corruption">${L(y.ofState(n,n.economy.collected))}%</div>
      ${m.map(e=>`<div data-tip="${B(P.expenseTip(e),P.open())}" class="stateEconomy pointer" data-col="${e}">${h[e]}%</div>`).join(``)}
      <div data-tip="${f?.prosperity==null?P.noData():B(ve(f.prosperity),P.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${f?.prosperity==null?`—`:N(f.prosperity)}</div>
      <div data-tip="${p?B(P.stability(),V(`Click to open the stability overview`)):P.noData()}" class="stateStability pointer" data-col="stability">${p?`${L(p.stability*100)}%`:`—`}</div>
      <div data-tip="${B(P.stateProduct(),P.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(f?.product??0)}</div>
      <div data-tip="${B(P.wealth(),P.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(f?.wealth??0,2)}</div>
      <div class=${x?``:`placeholder`} data-tip="${pe(x??0)}" data-col="development">${x?L(x):``}</div>
      <select data-tip="${B(V(`State type`),V(`Defines growth model`),V(`Click to change`))}" class="cultureType" data-col="type">${Le(n.type)}</select>
      <div data-col="expansionism">
        <span data-tip="${V(`State expansionism`)}" class="icon-resize-full"></span>
        <input data-tip="${V(`Expansionism (defines competitive size). Change to re-calculate states based on new value`)}"
          class="statePower" type="number" min="0" max="99" step=".1" value=${n.expansionism} />
      </div>
      <div data-col="tags">
        <input data-tip="${B(V(`State tags`),V(`Comma-separated list of tags`))}" class="stateTags" placeholder="${V(`none`)}" value="${u.format(n.tags)}" />
      </div>
      ${ae(V(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${V(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${V(`Toggle state focus`)}" class="icon-pin ${l?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${V(`Lock`)}" class="icon-lock${n.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${V(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}let c=n(`statesBodySection`);c.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),c.insertAdjacentHTML(`beforeend`,s);let l=pack.states.filter(e=>e.i&&!e.removed).length,d=e.all.filter(e=>e.i&&!e.removed).length;n(`statesFooterStates`).innerHTML=d===l?String(l):V(`{{shown}} of {{total}}`,{shown:d,total:l}),n(`statesFooterBurgs`).innerHTML=String(o),n(`statesFooterArea`).innerHTML=R(r)+t,n(`statesFooterArea`).dataset.area=String(r),n(`statesFooterPopulation`).innerHTML=R(a),n(`statesFooterPopulation`).dataset.population=String(a);let f=e.all.filter(e=>e.i&&!e.removed),p=f.reduce((e,t)=>e+(t.economy.treasury||0),0);n(`statesFooterTreasury`).innerHTML=`🟡 ${R(f.length?p/f.length:0)}`;let h=f.flatMap(e=>{let t=v.ofState(e.i);return t?.prosperity==null?[]:[{people:t.people,prosperity:t.prosperity}]}),g=h.reduce((e,t)=>e+t.people,0);n(`statesFooterProsperity`).innerHTML=g?N(h.reduce((e,t)=>e+t.people*t.prosperity,0)/g):`—`,me(n(`statesFooter`),e,J.goto),n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,Re),e.addEventListener(`mouseleave`,X)}),n(`statesBodySection`).dataset.type===`percentage`&&(n(`statesBodySection`).dataset.type=`absolute`,Qe()),A.update(H,{width:`fit-content`,position:U})}function Ie(e){let t=``;return pack.cultures.forEach(n=>{n.removed||(t+=`<option ${n.i===e?`selected`:``} value="${n.i}">${n.name}</option>`)}),t}function Le(e){let t=``;return[`Generic`,`River`,`Lake`,`Naval`,`Nomadic`,`Hunting`,`Highland`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${p[n]??n}</option>`}),t}function Re(e){if(!O.isOn(`states`)||i(`#deftemp`).select(`#fog path`).size())return;let t=Number(e.target.dataset.id);!options.app.mode&&t&&Ce(i(`#regions`).select(`#state${t}`).attr(`d`))}function X(){i(`#debug`).selectAll(`.highlight`).each(function(){i(this).transition().duration(1e3).attr(`opacity`,0).remove()})}function ze(e){let t=e.getAttribute(`fill`)||`#ffffff`,n=+e.closest(`.states`).dataset.id;a.ColorPicker.open(t,t=>{e.fill=t,pack.states[n].color=t,O.draw(`states`),O.draw(`military`)})}function Be(e){let t=pack.states[e];a.NameEditor.openPlace(`state`,e,{owner:H,full:e?{name:t.fullName??t.name,edit:()=>Ve(e)}:void 0,onApply:()=>{O.draw(`labels`),Y()}})}function Ve(e){He();let t=pack.states[e],i=n(`stateFormEditorSelect`),a=n(`stateFormEditorCustom`),o=n(`stateFormEditorFull`);n(`stateFormEditor`).dataset.state=String(e),n(`stateFormEditorName`).textContent=t.name,r(i,t.formName||``),o.value=t.fullName||``,A.open(`stateFormEditor`,{resizable:!1,title:V(`Form and full name`),buttons:[{label:V(`Apply`),onClick:()=>{d(),A.close(`stateFormEditor`)}},{label:V(`Cancel`),onClick:()=>A.close(`stateFormEditor`)}],position:{my:`center`,at:`center`,of:`svg`}}),n(`stateFormEditorNameEdit`).addEventListener(`click`,()=>{d(),A.close(`stateFormEditor`),Be(e)}),n(`stateFormEditorAdd`).addEventListener(`click`,s),a.addEventListener(`change`,s),n(`stateFormEditorFullRegenerate`).addEventListener(`click`,u),n(`stateFormEditorFullSpeak`).addEventListener(`click`,()=>ue(o.value));function s(){let e=a.value,t=a.style.display===`inline-block`;a.style.display=t?`none`:`inline-block`,i.style.display=t?`inline-block`:`none`,e&&t&&r(i,e),a.value=``}function u(){let e=i.value,r=n(`stateFormEditorFullRegenerate`),a=+r.dataset.tick;r.dataset.tick=String(a+1),o.value=e?a%2?`${c(t.name)} ${e}`:`${e} of ${t.name}`:t.name}function d(){let e=i.value,r=o.value.trim(),a=e!==(t.formName??``)||r!==t.fullName;e!==(t.formName??``)&&l.setForm(t.i,e),r&&r!==t.fullName&&l.setFullName(t.i,r),a&&n(`stateFormEditorUpdateLabel`).checked&&(t.label?.text&&delete t.label.text,O.draw(`labels`)),Y()}}function He(){A.destroy(`stateFormEditor`);let e=`<div id="stateFormEditor" class="dialog" data-state="0">
      <div>
        <div class="label">${V(`Short name`)}:</div>
        <span id="stateFormEditorName"></span>
        ${de(`stateFormEditorNameEdit`)}
      </div>
      <div data-tip="${V(`Select form name`)}">
        <div data-tip="${V(`Form name`)}" class="label">${V(`Form name`)}:</div>
        <select id="stateFormEditorSelect" style="width: 11em">
          <option value="">${V(`blank`)}</option>
          ${Object.entries(d).map(([e,t])=>`<optgroup label="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</optgroup>`).join(``)}
        </select>
        <input
          id="stateFormEditorCustom"
          placeholder="${V(`Enter custom form name`)}"
          data-tip="${V(`Enter custom form name`)}"
          style="display: none; width: 11em"
        />
        <span
          id="stateFormEditorAdd"
          data-tip="${V(`Click to add custom state form name to the list`)}"
          class="icon-plus pointer"
        ></span>
      </div>
      <div>
        <div data-tip="${V(`Full name`)}" class="label">${V(`Full name`)}:</div>
        <input
          id="stateFormEditorFull"
          data-tip="${V(`Type to change the full name`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em"
        />
        <span id="stateFormEditorFullSpeak" data-tip="${B(V(`Speak the name`),V(`You can change voice and language in options`))}" class="speaker">🔊</span>
        <span
          id="stateFormEditorFullRegenerate"
          data-tip="${V(`Click to re-generate full name`)}"
          data-tick="0"
          class="icon-arrows-cw pointer"
        ></span>
      </div>
      <div data-tip="${V(`Uncheck to not update state label on name change`)}" style="padding-block: 0.2em">
        <input id="stateFormEditorUpdateLabel" class="checkbox" type="checkbox" checked />
        <label for="stateFormEditorUpdateLabel" class="checkbox-label"><i>${V(`Update label on Apply`)}</i></label>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e)}function Ue(e){let t=pack.states[e];if(!t.cells){I(V(`No cells, cannot change population`),!1,`error`);return}let r=L((t.rural||0)*options.map.units.population.scale),i=L((t.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=r+i,o=e=>Number(e).toLocaleString();A.message({message:`<div>
    <i>${V(`Change population of all cells assigned to the state`)}</i>
    <div style="margin: 0.5em 0">
      ${V(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${r} style="width:6em" />
      ${V(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${i} style="width:6em" />
    </div>
    <div>${V(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:V(`Change state population`),width:`24em`,buttons:[{label:V(`Apply`),onClick:()=>{p()}},{label:V(`Cancel`)}]});let s=n(`ruralPop`),c=n(`urbanPop`),u=n(`totalPop`),d=n(`totalPopPerc`),f=()=>{let e=s.valueAsNumber+c.valueAsNumber;Number.isNaN(e)||(u.innerHTML=o(e),d.innerHTML=String(L(e/a*100)))};s.oninput=()=>f(),c.oninput=()=>f();function p(){try{l.setPopulation(e,+s.value||0,+c.value||0)}catch(e){I(z(e),!1,`error`);return}O.draw(`population`),Y()}}function We(e){let t=pack.states[e].capital,{x:n,y:r}=pack.burgs[t];Te(n,r,8,2e3)}function Ge(e,t,n){let r=pack.states[e],{base:i}=pack.cultures[r.culture];l.setCulture(e,+n),t.dataset.base=String(+n),o([{type:`state`,id:e}],i,()=>{Y(),O.draw(`labels`)})}function Ke(e,t,n){l.setType(e,n),t.dataset.type=n,Z()}function qe(e,t,n){let r=Number(n);r>=0&&r<=99&&(l.setExpansionism(e,r),t.dataset.expansionism=n,Z())}function Je(e,t){if(options.app.mode)return;let n=i(`#statesBody`).select(`#state${e}`).attr(`d`),r=`focusState${e}`;t.contains(`inactive`)?re(r,n):T(r),t.toggle(`inactive`)}function Ye(e){options.app.mode||A.confirm({title:V(`Remove`),message:`${V(`Are you sure you want to remove the state?`)}<br>${V(`This action cannot be reverted`)}`,confirm:V(`Remove`),onConfirm:()=>Xe(e)})}function Xe(e){T(`focusState${e}`),D(`state`,e);for(let t of pack.states[e].provinces||[])D(`province`,t);l.remove(e),oe(),i(`#debug`).selectAll(`.highlight`).remove(),O.draw(`burgIcons`,`labels`,`military`,`borders`,`provinces`,`states`),se()}function Ze(){ne.toggle(`States`,()=>pack.states.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),V(`No states to show`))}function Qe(){if(n(`statesBodySection`).dataset.type===`absolute`){n(`statesBodySection`).dataset.type=`percentage`;let e=+n(`statesFooterBurgs`).textContent,t=+n(`statesFooterArea`).dataset.area,r=+n(`statesFooterPopulation`).dataset.population,i=pack.states.reduce((e,t)=>e+(t.i&&!t.removed?Math.abs(t.economy.treasury||0):0),0),a=v.getWorld(),o=pack.states.reduce((e,t)=>e+(t.i&&!t.removed&&t.cells||0),0);n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(n=>{let{burgs:s,area:c,population:l,treasury:u,cells:d}=n.dataset;n.querySelector(`.stateBurgs`).textContent=`${L(+s/e*100)}%`,n.querySelector(`.stateCells`).textContent=`${L(+d/o*100)}%`,n.querySelector(`.stateArea`).textContent=`${L(+c/t*100)}%`,n.querySelector(`.statePopulation`).textContent=`${L(+l/r*100)}%`,n.querySelector(`.stateTreasury`).textContent=`${L(+u/(i||1)*100,2)}%`;let{prosperity:f,product:p,wealth:m}=n.dataset,h=(e,t)=>e&&t?`${L(+e/t*100,1)}%`:`—`,g=e=>n.querySelector(e);g(`.stateProduct`)&&(g(`.stateProduct`).textContent=h(p,a?.product)),g(`.stateWealth`)&&(g(`.stateWealth`).textContent=h(m,a?.wealth)),g(`.stateProsperity`)&&(g(`.stateProsperity`).textContent=h(f,a?.prosperity))})}else n(`statesBodySection`).dataset.type=`absolute`,J.refresh()}function $e(){let e=pack.states.filter(e=>!e.removed);if(e.length<2){I(V(`No states to show`),!1,`error`);return}let r=ee().id(e=>String(e.i)).parentId(e=>e.i?`0`:null)(e).sum(e=>e.area??0).sort((e,t)=>t.value-e.value),a=150+200*n(`uiSize`).valueAsNumber,o={top:0,right:-50,bottom:0,left:-50},s=a-o.left-o.right,c=a-o.top-o.bottom,l=te().size([s,c]).padding(3),u=document.createElement(`div`);u.innerHTML=`<select id="statesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${V(`Area`)}</option>
    <option value="population">${V(`Total population`)}</option>
    <option value="rural">${V(`Rural population`)}</option>
    <option value="urban">${V(`Urban population`)}</option>
    <option value="burgs">${V(`Number of burgs`)}</option>
  </select><div id='statesInfo' class='chartInfo'>&#8205;</div>`;let d=i(u).insert(`svg`,`#statesInfo`).attr(`id`,`statesTree`).attr(`width`,a).attr(`height`,a).style(`font-family`,`Almendra SC`).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).append(`g`).attr(`transform`,`translate(-50, 0)`);u.querySelector(`#statesTreeType`).addEventListener(`change`,v);let f=d.selectAll(`g`).data(l(r).leaves()).enter().append(`g`).attr(`transform`,e=>`translate(${e.x},${e.y})`).attr(`data-id`,e=>e.data.i).on(`mouseenter`,(e,t)=>h(e,t)).on(`mouseleave`,e=>_(e));f.append(`circle`).attr(`fill`,e=>e.data.color??null).attr(`r`,e=>e.r);let p=/(?=[A-Z][^A-Z])/g,m=e=>(g(e.split(p).map(e=>e.length))??0)+1;f.append(`text`).attr(`text-rendering`,`optimizeSpeed`).style(`font-size`,e=>`${L(e.r**.97*4/m(e.data.name),2)}px`).selectAll(`tspan`).data(e=>e.data.name.split(p)).join(`tspan`).attr(`x`,0).text(e=>e).attr(`dy`,(e,t,n)=>`${t?1:(n.length-1)/-2}em`);function h(e,t){i(e.target).select(`circle`).classed(`selected`,!0);let r=t.data.fullName,a=`${C(t.data.area)} ${w()}`,o=L(t.data.rural*options.map.units.population.scale),s=L(t.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),c=n(`statesTreeType`).value,l=c===`area`?`${V(`Area`)}: ${a}`:c===`rural`?`${V(`Rural population`)}: ${R(o)}`:c===`urban`?`${V(`Urban population`)}: ${R(s)}`:c===`burgs`?V(`Burgs number: {{burgs}}`,{burgs:t.data.burgs}):`${V(`Population`)}: ${R(o+s)}`;n(`statesInfo`).innerHTML=`${r}. ${l}`,Re(e)}function _(e){X(),t(`statesInfo`)&&(n(`statesInfo`).innerHTML=`&#8205;`,i(e.target).select(`circle`).classed(`selected`,!1))}function v(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:this.value===`burgs`?e=>e.burgs??0:e=>(e.rural??0)+(e.urban??0);r.sum(e),f.data(l(r).leaves()),f.transition().duration(1500).attr(`transform`,e=>`translate(${e.x},${e.y})`),f.select(`circle`).transition().duration(1500).attr(`r`,e=>e.r),f.select(`text`).transition().duration(1500).style(`font-size`,e=>`${L(e.r**.97*4/m(e.data.name),2)}px`)}A.message({message:u,title:V(`States bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function et(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`none`}),n(`statesRegenerateButtons`).style.display=`block`}function Z(e){if(e||n(`statesAutoChange`).checked){if(l.recalculate(),O.draw(`states`,`borders`,`provinces`,`goods`,`emblems`),n(`adjustLabels`).checked){for(let e of pack.states)e.label&&(e.label.pathPoints=void 0);O.draw(`labels`)}Y()}}function tt(){pack.states.forEach(e=>{if(!e.i||e.removed)return;let t=L(Math.random()*4+1,1);e.expansionism=t;let r=n(`statesBodySection`).querySelector(`div.states[data-id='${e.i}'] input.statePower`);r&&(r.value=String(t))}),Z(!0)}function nt(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`inline-block`}),n(`statesRegenerateButtons`).style.display=`none`}function rt(){O.show(`states`);let e=n(`adjustLabels`).checked;a.PaintEditor.open({title:V(`Paint States`),parentDialogId:H,onClose:Ae,items:pack.states.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.state[e],filterCell:(e,t)=>b(e,pack)&&e!==pack.states[t].center,onApply:t=>it(t,e)})}function it(e,n){if(!e.size)return;let r=new Set;for(let[t,n]of De(e)){for(let e of n)r.add(pack.cells.state[e]).add(t);l.setCells(t,n)}if(O.draw(`states`,`borders`,`provinces`,`emblems`),n){for(let e of r)delete pack.states[e].label;O.draw(`labels`)}t(H)&&Y()}function at(){this.classList.contains(`pressed`)?Q():(options.app.mode=`addState`,this.classList.add(`pressed`),I(V(`Click on the map to create a new capital or promote an existing burg`),!0),i(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ot),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function ot(t){let[n,r]=e(t,this),i=pack.cells.burg[x.findCell(n,r)],a;try{a=l.add(n,r)}catch(e){I(z(e),!1,`error`);return}t.shiftKey===!1&&Q(),i||E(`burg`,pack.states[a].capital),E(`state`,a),O.hide(`provinces`),O.draw(`burgIcons`,`labels`,`routes`,`states`,`borders`),J.refresh()}function Q(){options.app.mode=null,fe(),Ee(),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=n(`statesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}var $=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${e}"></use></svg>`;function st(){let e=pack.states.filter(e=>e.i&&!e.removed).map(e=>`
      <div data-id="${e.i}" style="cursor:default">
        <input type="radio" name="rulingState" value="${e.i}" />
        <input id="selectState${e.i}" class="checkbox" type="checkbox" name="statesToMerge" value="${e.i}" />
        <label for="selectState${e.i}" class="checkbox-label"><fill-box fill="${e.color}" disabled></fill-box>${$(e.i)}${e.fullName}</label>
      </div>
    `).join(``);A.message({id:`mergeStates`,message:`
    <form id='mergeStatesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <p style="margin:0">
        ${V(`Check the checkbox next to each state you want to merge. Use the radio button to pick the ruling state that will absorb all others (its name, color, and capital will be kept). Hover over a row to highlight the state on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${e}
      </main>
    </form>
  `,width:600,title:V(`Merge states`),onClose:X,buttons:[{label:V(`Merge`),onClick:()=>{let e=new FormData(n(`mergeStatesForm`)),t=Number(e.get(`rulingState`));if(!t)return I(V(`Please select a state to merge into`),!1,`error`),!1;let r=e.getAll(`statesToMerge`).map(Number).filter(e=>e!==t);return r.length?(ct(r,t,()=>A.close(`mergeStates`)),!1):(I(V(`Please select several states to merge`),!1,`error`),!1)}},{label:V(`Cancel`)}]}),n(`mergeStatesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,t),e.addEventListener(`mouseleave`,X)}),j(`mergeStates`,({cellId:e})=>pack.cells.state[e]);function t(e){if(!O.isOn(`states`))return;let t=Number(e.currentTarget.dataset.id);if(!t)return;let n=i(`#regions`).select(`#state${t}`).attr(`d`);n&&(X(),Ce(n))}}function ct(e,t,r){let i=pack.states[t],a=`${$(i.i)}${i.name}`;A.confirm({title:V(`Merge states`),message:`
      <p>${V(`The following states will be removed`)}: ${e.map(e=>`${$(e)}${pack.states[e].name}`).join(`, `)}.</p>
      <p>${V(`Removed states data (burgs, provinces, regiments) will be assigned to {{- ruler}}.`,{ruler:a})}</p>
      <label style="display: flex; align-items: center"><input id="mergeStatesAsProvinces" class="checkbox native" type="checkbox"> ${V(`Keep each removed state as a province of {{- ruler}}, replacing its own provinces`,{ruler:a})}</label>
      <p>${B(V(`Are you sure you want to merge states?`),V(`This action cannot be reverted`))}</p>`,confirm:V(`Merge`),onConfirm:()=>{ut(e,t,n(`mergeStatesAsProvinces`).checked),r?.()}})}var lt=Se({buttonId:`statesAnnex`,bodySectionId:`statesBodySection`,tips:{start:B(V(`Click the state that annexes, then the states it absorbs`),V(`Hold Shift to keep annexing`)),pickLand:V(`Click on a land cell to pick a state`),nothingHere:V(`There is no state here`),annexing:e=>B(V(`Annexing into {{state}}`,{state:e}),V(`Click the states to annex`),V(`Hold Shift to keep annexing`)),isParent:e=>V(`{{state}} is the annexing state`,{state:e})},ownerOf:e=>pack.cells.state[e],colorOf:e=>pack.states[e].color??`#999999`,nameOf:e=>pack.states[e].name,commit:(e,t)=>ct(t,e)});function ut(e,t,n=!1){for(let t of e)D(`state`,t);l.merge(t,e,n),oe(),T(),i(`#debug`).selectAll(`.highlight`).remove(),O.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`),n&&O.show(`provinces`),se()}function dt(){let{scale:e,urbanization:t}=options.map.units.population,n=[...q,...be].map(e=>e===`Area`?`Area ${w(`2`)}`:e),r=J.view().all.map(n=>{let r=Math.round((n.rural||0)*e),i=Math.round((n.urban||0)*e*t.rate),a=(n.neighbors||[]).filter(e=>e&&!pack.states[e]?.removed);return[n.i,n.name,n.i&&n.meaning?s.write(n.meaning):``,n.i&&n.fullName||``,n.i&&n.formName||``,n.i&&n.color||``,n.i&&pack.burgs[n.capital].name||``,n.i?pack.cultures[n.culture].name:``,n.i?n.type:``,n.i?n.expansionism:``,n.cells||0,n.burgs||0,C(n.area||0),r+i,r,i,n.i?(n.provinces||[]).filter(e=>!pack.provinces[e]?.removed).length:``,n.i?a.map(e=>pack.states[e].name).join(`;`):``,n.i?n.economy.salesTax||0:``,n.i?n.economy.pollTax||0:``,n.i?n.economy.marketFee||0:``,n.i?F(n.economy.adjustments):``,...m.map(e=>n.i?n.economy.budget[e]:``),n.i?n.economy.budget.corruption||0:``,n.i?n.economy.treasury||0:``,n.i?(n.tags||[]).join(`;`):``,...xe(n.i)]});k.download(`States`,n,r)}async function ft(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.states[e]?.removed?void 0:pack.states[e];await a.CsvUpload.update(e,[...q,...be],{find:r,units:[`Area`],text:[`State`,`Meaning`,`Full Name`,`Form`,`Tags`]},(e,i)=>{let a=r(e),o=a.fullName;if(e){i.apply(`Culture`,t=>l.setCulture(e,k.byName(pack.cultures,t).i),pack.cultures[a.culture]?.name),i.named(`State`,`state`,a),i.apply(`Form`,t=>l.setForm(e,t),a.formName),i.apply(`Full Name`,t=>l.setFullName(e,t),o),i.apply(`Color`,t=>l.recolor(e,t),a.color),i.apply(`Capital`,t=>_.setCapital(k.byName(pack.burgs,t,t=>t.state===e).i),pack.burgs[a.capital]?.name),i.apply(`Type`,t=>l.setType(e,t),a.type),i.apply(`Expansionism`,t=>l.setExpansionism(e,+t),a.expansionism),i.apply(`Sales Tax`,t=>l.setTaxes(e,+t,a.economy.pollTax||0),a.economy.salesTax||0),i.apply(`Poll Tax`,t=>l.setTaxes(e,a.economy.salesTax||0,+t),a.economy.pollTax||0),i.apply(`Market License`,t=>l.setMarketFee(e,+t),a.economy.marketFee||0);let t=a.economy.budget,n={court:`Court`,administration:`Administration`,infrastructure:`Infrastructure`,military:`Military`};for(let r of m)i.apply(n[r],t=>l.setBudget(e,{[r]:+t}),t[r]);i.apply(`Corruption`,t=>l.setCorruption(e,+t),a.economy.budget.corruption||0),i.assign(`Adjustments`,t=>l.setAdjustments(e,ye(t)),F(a.economy.adjustments)),i.assign(`Tags`,t=>l.setTags(e,t),(a.tags??[]).join(`;`))}else{i.apply(`State`,t=>l.rename(e,t),a.name);for(let e of[`Meaning`,`Full Name`,`Form`,`Color`,`Capital`,`Culture`,`Type`,`Expansionism`,`Sales Tax`,`Poll Tax`,`Market License`,`Adjustments`,`Court`,`Administration`,`Infrastructure`,`Military`,`Corruption`,`Tags`])i.apply(e,()=>{throw Error(V(`Neutral lands have no government`))})}i.population([Math.round((a.rural||0)*t),Math.round((a.urban||0)*t*n.rate)],(t,n)=>l.setPopulation(e,t,n))})&&(O.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`,`population`),Y())}function pt(e,t){l.setLocked(e,!pack.states[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}var mt={open:Ae,showChart:$e,refresh:Y};export{mt as StatesEditor};