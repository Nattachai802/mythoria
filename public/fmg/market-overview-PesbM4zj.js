import{a as e,i as t,r as n,z as r}from"./node-utils-B_ltDMkX.js";import{t as i}from"./controllers-NJDjIYWt.js";import{at as a,g as o,ln as s}from"./options-model-5xFa6JmK.js";import{a as c}from"./prosperity-CB44SBAb.js";import{t as l}from"./pack-generator-3uC3ZCaw.js";import{i as u}from"./units-CvfTCmFj.js";import{t as d,tt as f,ut as p}from"./layers-XYyzdWve.js";import{t as m}from"./csv-BIk37V5S.js";import{t as h}from"./dialog-BN3orRyU.js";import{d as g,o as _,s as v,y}from"./app-DRbdg5Qe.js";import{a as b,i as x,n as S,r as C}from"./table-DyDeYpbw.js";import{h as w,u as T}from"./economy-view-B9Kkw_Wu.js";import{s as E,t as D}from"./tooltips-i3Zr-sKu.js";import{D as O,n as k,p as A,r as j}from"./index-B8E37wA2.js";var M=0,N=`marketOverview`,P={my:`right top`,at:`right-10 top+10`,of:`svg`},F=[{key:`icon`,width:`1.8em`,permanent:!0},{key:`good`,label:j(`Good`),width:`8em`,permanent:!0,sortBy:e=>e.good,sortType:`alpha`},{key:`stock`,label:j(`Stock`),width:`6em`,sortBy:e=>e.stock,defaultSort:`desc`},{key:`price`,label:j(`Price`),width:`6em`,sortBy:e=>e.price},{key:`actions`,width:`1.4em`,permanent:!0,hidden:!0}],I=C({dialogId:N,getData:U,onUpdate:G});function L(e){if(o.retry(`goods`),options.app.mode)return;let n=s.get(e);n?(M=e,h.closeAll(`#${N}, .stable`),t(`marketOverviewRelocate`)?.classList.contains(`pressed`)&&K(),R(),I.reset(),z(n),h.open(N,{title:j(`Market Stock: {{- market}}`,{market:s.getName(n)}),width:`auto`,onClose:Y,position:P})):E(k(j(`Invalid market`),j(`The selected market does not exist`)),!0,`error`,5e3)}function R(){h.destroy(N);let e=`<div id="${N}" class="dialog stable editorDialog">
        <div id="marketOverviewNameLine" style="display: flex; align-items: center; margin-bottom: 0.4em">
        <div class="label">${j(`Name`)}:</div>
        <input
          id="marketOverviewName"
          data-tip="${j(`Market name. Clear to reset`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em; margin-left: 0.3em;"
        />
        <span
          id="marketOverviewNameReset"
          data-tip="${j(`Reset to the default name (center burg name)`)}"
          class="icon-ccw pointer"
          style="margin-left: 0.3em"
        ></span>
      </div>
      <div id="marketOverviewInfo" style="margin-bottom: 0.3em"></div>
      ${x({dialogId:N,columns:F})}
      <div id="marketOverviewGoodsBody" class="table" style="max-height:40em"></div>
      <div id="marketOverviewSummary" class="totalLine"></div>
      <div id="marketOverviewBottom">
        <button id="marketOverviewRefresh" data-tip="${j(`Refresh`)}" class="icon-cw"></button>
        <button id="marketOverviewOpenDeals" data-tip="${j(`View market deals`)}" class="icon-list-bullet"></button>
        ${g(`marketOverviewLegend`,j(`Edit free text notes (legend)`))}
        <button
          id="marketOverviewRelocate"
          data-tip="${j(`Relocate the market: click a burg`)}"
          class="icon-map-pin"
        ></button>
        <button id="marketOverviewExport" data-tip="${j(`Save data as a CSV file`)}" class="icon-download"></button>
        ${w(`marketOverviewWiki`)}
      </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),_(N,I.reset),S({dialogId:N,columns:F,onUpdate:()=>h.update(N,{width:`fit-content`,position:P})}),n(`marketOverviewRefresh`).addEventListener(`click`,I.refresh),T(`marketOverviewWiki`),n(`marketOverviewExport`).addEventListener(`click`,J),n(`marketOverviewOpenDeals`).addEventListener(`click`,()=>i.MarketDealsOverview.open(M)),n(`marketOverviewRelocate`).addEventListener(`click`,K),n(`marketOverviewLegend`).addEventListener(`click`,B),n(`marketOverviewGoodsBody`).addEventListener(`click`,e=>{let t=e.target.closest(`.marketGoodPrice`)?.dataset.goodId;t&&i.ComparePrices.open(+t,`#${N}`)}),n(`marketOverviewName`).addEventListener(`input`,V),n(`marketOverviewNameReset`).addEventListener(`click`,H)}function z(e){let t=n(`marketOverviewName`);t.value=e.name||``,t.placeholder=pack.burgs[e.centerBurgId]?.name||`Market ${e.i}`}function B(){i.NotesEditor.open({type:`market`,id:M})}function V(){let e=s.get(M);e&&(s.rename(e.i,this.value),h.update(`marketOverview`,{title:j(`Market Stock: {{- market}}`,{market:s.getName(e)})}))}function H(){let e=s.get(M);e&&(s.rename(e.i,``),n(`marketOverviewName`).value=``,h.update(`marketOverview`,{title:j(`Market Stock: {{- market}}`,{market:s.getName(e)})}))}function U(){let e=s.get(M);if(!e)return E(k(j(`Invalid market`),j(`The selected market does not exist`)),!0,`error`,5e3),[];let t=pack.burgs[e.centerBurgId];if(!t||t.removed)return E(k(j(`Invalid market`),j(`The selected market has no center burg`)),!0,`error`,5e3),[];let n=Object.entries(e.goods).flatMap(([e,t])=>{let n=a.get(+e);return n?[{goodId:+e,good:n.name,stock:t.stock,price:t.price}]:[]});return v(N,n,F)}var W=(e,t)=>k(`${j(`Market price`)}: ${u(e)}`,`${j(`Base good price`)}: ${u(t)}`,j(`Click to compare prices across markets`));function G(e){let t=s.get(M);if(!t)return;let r=e.rows.map(e=>{let t=a.get(e.goodId);return`<div class="states marketGood"
      data-good="${A(t.name)}"
      data-stock="${O(e.stock,2)}"
      data-price="${O(e.price,2)}">
      <svg data-col="icon" data-tip="${j(`Good icon`)}" width="1.6em" height="1.6em" class="goodIcon">
        ${f(t)}
      </svg>
      <div data-col="good" data-tip="${j(`Name`)}" class="goodName">${A(t.name)}</div>
      <div data-col="stock" data-tip="${j(`Good stock`)}" class="marketGoodStock">${O(e.stock,2)}</div>
      <div data-col="price" data-tip="${W(e.price,t.value)}" class="marketGoodPrice pointer" data-good-id="${t.i}">${u(e.price)}</div>
    </div>`});n(`marketOverviewGoodsBody`).innerHTML=r.join(``)||j(`No goods available`);let i=pack.burgs[t.centerBurgId],o=pack.states[i?.state||0],c=`stateCOA${o.i}`;o&&p.trigger(c,o.coa),n(`marketOverviewInfo`).innerHTML=`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#${c}"></use></svg><b>${j(`Owner`)}:</b> ${A(o.fullName||o.name)}`;let l=pack.burgs.filter(e=>e.i&&!e.removed&&pack.cells.market[e.cell]===t.i),d=e.all.reduce((e,t)=>e+t.stock,0);n(`marketOverviewSummary`).innerHTML=`
    <div style="margin-left:5px">${j(`Cells`)}: ${pack.cells.market.reduce((e,n)=>e+ +(n===t.i),0)}</div>
    <div style="margin-left:12px">${j(`Burgs`)}: ${l.length}</div>
    <div data-col="stock" style="margin-left:12px">${j(`Stock`)}: ${O(d,2)}</div>
    <div data-tip="${j(`It buys this much below its prices and sells this much above; a dear market license raises it`)}" style="margin-left:12px">${j(`Market margin`)}: ${O(s.getMarginRate(t)*100,1)}%</div>`,b(n(`marketOverviewSummary`),e,I.goto),h.update(N,{width:`fit-content`,position:P})}function K(){let e=n(`marketOverviewRelocate`);e.classList.toggle(`pressed`),e.classList.contains(`pressed`)?(r(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,q),E(j(`Click on a burg on the map to relocate the market center`),!0)):(D(),y())}function q(t){let n=s.get(M);if(!n)return;let[r,i]=e(t,this),a=l.findCell(r,i);if(a===void 0)return;let o=pack.cells.burg[a],c=pack.burgs[o];!o||!c||c.removed?E(j(`No valid burg in this cell. Click on a cell with a burg`),!1,`error`):o===n.centerBurgId?E(j(`This burg is already a market center`),!1,`error`):pack.markets.some(e=>e.centerBurgId===o)?E(j(`This burg is already a center of another market`),!1,`error`):s.relocateMarket(M,o)&&(K(),d.draw(`markets`),z(n),h.update(`marketOverview`,{title:j(`Market Stock: {{- market}}`,{market:s.getName(n)})}),I.refresh())}function J(){let e=s.get(M);if(!e)return;let t=Object.entries(e.goods).flatMap(([t,n])=>{let r=a.get(Number(t));if(!r)return[];let i=O(c.customerBuyPrice(e,n.price),2),o=O(c.customerSellPrice(e,n.price),2);return[[r.name,O(n.stock,2),i,o]]});m.download(`Market`,[`Good`,`Stock`,`Buy Price`,`Sell Price`],t)}function Y(){n(`marketOverviewRelocate`).classList.contains(`pressed`)&&K(),h.destroy(N),M=0}var X={open:L};export{X as MarketOverview};