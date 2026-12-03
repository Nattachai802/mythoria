import{a as e,r as t,z as n}from"./node-utils-B_ltDMkX.js";import{t as r}from"./controllers-NJDjIYWt.js";import{n as i}from"./named-places-CVqXiBWC.js";import{A as a,Ft as o,k as s,ln as c,v as l}from"./options-model-5xFa6JmK.js";import{n as ee}from"./prosperity-CB44SBAb.js";import{h as te,n as ne,w as re}from"./units-CvfTCmFj.js";import{ot as u,t as d,ut as f}from"./layers-XYyzdWve.js";import{i as ie}from"./development-view-Cz-bWGsV.js";import{t as p}from"./dialog-BN3orRyU.js";import{c as ae,d as oe,l as m,p as se,u as ce,y as le}from"./app-DRbdg5Qe.js";import{M as ue,N as de,i as h}from"./economy-view-B9Kkw_Wu.js";import{m as fe}from"./zoom-Bs2pVsgk.js";import{s as g,t as _}from"./tooltips-i3Zr-sKu.js";import{f as v}from"./notices-D7fQ2RK_.js";import{D as y,f as pe,n as b,r as x,w as S}from"./index-B8E37wA2.js";var C={k:1,x:0,y:0};function w({k:e,x:t,y:n},r){return{k:e,x:S(t,r.width*(1-e),0),y:S(n,r.height*(1-e),0)}}function T(e,t,n,r,i=32){let a=S(e.k*n,1,Math.max(1,i)),o=a/e.k;return w({k:a,x:t.x-(t.x-e.x)*o,y:t.y-(t.y-e.y)*o},r)}function me(e,t,n,r){return w({k:e.k,x:e.x+t,y:e.y+n},r)}var E=null,D=null,O={...C},k=32,A=1,j=0,M=!1;function N(e){options.app.mode||(p.closeAll(`.stable`),d.show(`burgIcons`,`labels`),D=+e,E=n(`#labels`).select(`[data-label-type='burg'][data-id='${e}']`),E.size()||(E=n(`#burgIcons`).select(`[data-id='${e}']`)),P(),t(`burgEditor`).dataset.entity=`burg:${D}`,I(),p.open(`burgEditor`,{title:x(`Edit Burg`),onClose:He,position:{my:`left top`,at:`left+10 top+10`,of:`svg`}}),L())}function P(){p.destroy(`burgEditor`);let e=`<div id="burgEditor" class="dialog" data-burg-id="${F()}">
      <div id="burgBody" style="padding-bottom: 0.3em">
        <div style="display: flex; align-items: center">
          <svg data-tip="${b(x(`Burg emblem`),x(`Click to edit`))}" class="pointer" viewBox="0 0 200 200" width="13em" height="13em">
            <use id="burgEmblem"></use>
          </svg>
          <div style="display: grid; grid-auto-rows: minmax(2em, auto)">
            <div id="burgProvinceAndState" style="font-weight: bold; max-width: 16em"></div>
            <div>
              <div class="label">${x(`Name`)}:</div>
              <div id="burgNameBlock">
                <span id="burgName"></span>
                ${ce(`burgNameEdit`)}
                <div id="burgMeaning" data-tip="${x(`Meaning`)}"></div>
              </div>
            </div>
            <div data-tip="${x(`Select burg group. Groups defines burg icon, label size and style`)}">
              <div class="label">${x(`Group`)}:</div>
              <select id="burgGroup" style="width: 9em"></select>
              <span id="burgGroupConfigure" data-tip="${x(`Configure burg groups`)}" class="icon-cog pointer"></span>
            </div>
            <div data-tip="${x(`Select burg type. Type slightly affects emblem generation`)}">
              <div class="label">${x(`Type`)}:</div>
              <select id="burgType" style="width: 9em">
                <option value="Generic">${x(`Generic`)}</option>
                <option value="River">${x(`River`)}</option>
                <option value="Lake">${x(`Lake`)}</option>
                <option value="Naval">${x(`Naval`)}</option>
                <option value="Nomadic">${x(`Nomadic`)}</option>
                <option value="Hunting">${x(`Hunting`)}</option>
                <option value="Highland">${x(`Highland`)}</option>
              </select>
            </div>
            <div data-tip="${x(`Select dominant culture`)}">
              <div class="label">${x(`Culture`)}:</div>
              <select id="burgCulture" style="width: 9em"></select>
            </div>
            <div data-tip="${x(`Set burg population`)}">
              <div class="label">${x(`Population`)}:</div>
              <input id="burgPopulation" type="number" min="0" step="1" style="width: 9em" />
            </div>
            <div data-tip="${x(`Burg average yearly temperature`)}" style="display: flex; justify-content: space-between">
              <div>
                <div class="label">${x(`Temperature`)}:</div>
                <span id="burgTemperature"></span>
              </div>
              <div style="display: flex; gap: 0.5em">
                <i class="icon-info-circled" id="burgTemperatureLikeIn"></i>
                <i
                  id="burgTemperatureGraph"
                  data-tip="${x(`Show temperature graph for the burg`)}"
                  class="icon-chart-area pointer"
                ></i>
              </div>
            </div>
            <div data-tip="${x(`Burg height above mean sea level`)}">
              <div class="label">${x(`Elevation`)}:</div>
              <span id="burgElevation"></span> ${x(`above sea level`)}
            </div>
            <div>
              <div class="label">${x(`Features`,{context:`burg`})}:</div>
              <span
                id="burgCapital"
                data-tip="${b(x(`Shows whether the burg is a state capital`),x(`Click to toggle`))}"
                data-feature="capital"
                class="burgFeature icon-star"
              ></span>
              <span
                id="burgPort"
                data-tip="${b(x(`Shows whether the burg is a port`),x(`Click to toggle`))}"
                data-feature="port"
                class="burgFeature icon-anchor"
              ></span>
              <span
                id="burgCitadel"
                data-tip="${b(x(`Shows whether the burg has a citadel (castle)`),x(`Click to toggle`))}"
                data-feature="citadel"
                class="burgFeature icon-chess-rook"
                style="font-size: 1.1em"
              ></span>
              <span
                id="burgWalls"
                data-tip="${b(x(`Shows whether the burg is walled`),x(`Click to toggle`))}"
                data-feature="walls"
                class="burgFeature icon-fort-awesome"
              ></span>
              <span
                id="burgPlaza"
                data-tip="${b(x(`Shows whether the burg is a trade center (market center)`),x(`Click to toggle`))}"
                data-feature="plaza"
                class="burgFeature icon-store"
                style="font-size: 1em"
              ></span>
              <span
                id="burgTemple"
                data-tip="${b(x(`Shows whether the burg is a religious center`),x(`Click to toggle`))}"
                data-feature="temple"
                class="burgFeature icon-chess-bishop"
                style="font-size: 1.1em; margin-left: 3px"
              ></span>
              <span
                id="burgShanty"
                data-tip="${b(x(`Shows whether the burg has a shanty town`),x(`Click to toggle`))}"
                data-feature="shanty"
                class="burgFeature icon-campground"
                style="font-size: 1em"
              ></span>
            </div>
            <div id="burgDevelopmentLine" data-tip="${x(`Development of the burg's land, 0–100, and its era: what it can make`)}">
              <div class="label">${x(`Development`)}:</div>
              <span id="burgDevelopment"></span>
            </div>
            <div id="burgProsperityLine">
              <div class="label">${x(`Prosperity`)}:</div>
              <span id="burgProsperity"></span>
            </div>
            <div data-tip="${b(h.wealth(),h.product())}">
              <div class="label">${x(`Wealth`)}:</div>
              <span id="burgWealth"></span>
              <span id="burgWealthEconomy" data-tip="${h.open()}" class="icon-chart-bar pointer" style="margin-left: 0.3em"></span>
            </div>
            <div data-tip="${x(`Burg tags (comma-separated)`)}">
              <div class="label"><label for="burgTags">${x(`Tags`)}:</label></div>
              <input
                id="burgTags"
                placeholder="${x(`Tags`)}"
                autocorrect="off"
                spellcheck="false"
                style="width: 9em"
              />
            </div>
          </div>
        </div>
        <div id="burgPreviewSection" data-tip="${x(`Burg map preview: scroll to zoom, drag to pan`)}" style="display: flex; flex-direction: column">
          <div style="display: flex; justify-content: space-between">
            <span>${x(`Burg preview`)}:</span>
            <div style="display: flex; gap: 0.5em">
              <i id="burgPreviewReset" data-tip="${x(`Reset preview zoom`)}" class="icon-ccw pointer"></i>
              <i id="burgLinkOpen" data-tip="${x(`Open burg map in a new tab`)}" class="icon-link-ext pointer"></i>
            </div>
          </div>
          <div
            id="burgPreviewObject"
            style="overflow: hidden; position: relative; touch-action: none; height: 320px; max-width: 60vw; max-height: 60vh"
          ></div>
        </div>
      </div>
      <div id="burgBottom">
        <button id="burgStyleShow" data-tip="${x(`Show`)}" class="icon-brush"></button>
        <div id="burgStyleSection" style="display: none">
          <button id="burgStyleHide" data-tip="${x(`Hide`)}" class="icon-brush"></button>
          <button
            id="burgEditLabelStyle"
            data-tip="${x(`Edit label style for burg group in Style Editor`)}"
            class="icon-font"
          ></button>
          <button
            id="burgEditGroupStyle"
            data-tip="${x(`Edit icon and anchor style for the burg group in Style Editor`)}"
            class="icon-dot-circled"
          ></button>
        </div>
        <button id="burgEditLabel" data-tip="${x(`Edit this burg label`)}" class="icon-font"></button>
        <button id="burgEditEmblem" data-tip="${x(`Edit Emblem`)}" class="icon-shield-alt"></button>
        <button id="burgSetPreviewLink" data-tip="${x(`Set custom burg map URL`)}" class="icon-map-o"></button>
        <button id="burgLocate" data-tip="${x(`Zoom map and center view in the burg`)}" class="icon-target"></button>
        <button
          id="burgEconomyButton"
          data-tip="${h.open()}"
          class="icon-chart-bar"
        ></button>
        <button
          id="burgRelocate"
          data-tip="${x(`Relocate burg. Click on map to move the burg`)}"
          class="icon-map-pin"
        ></button>
        ${oe(`burglLegend`,x(`Edit free text notes (legend)`))}
        <button id="burgLock" class="icon-lock-open" data-lock-tip></button>
        <button
          id="burgRemove"
          data-tip="${x(`Remove`)}"
          data-shortcut="Delete"
          class="icon-trash fastDelete"
        ></button>
      </div>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`burgNameEdit`).addEventListener(`click`,z),t(`burgGroup`).addEventListener(`change`,he),t(`burgGroupConfigure`).addEventListener(`click`,Ve),t(`burgType`).addEventListener(`change`,ge),t(`burgCulture`).addEventListener(`change`,_e),t(`burgPopulation`).addEventListener(`change`,ve),t(`burgWealthEconomy`).addEventListener(`click`,$),t(`burgTags`).addEventListener(`change`,ye),t(`burgBody`).querySelectorAll(`.burgFeature`).forEach(e=>void e.addEventListener(`click`,be)),t(`burgLinkOpen`).addEventListener(`click`,Fe),t(`burgPreviewReset`).addEventListener(`click`,G),t(`burgPreviewObject`).addEventListener(`wheel`,Ae,{passive:!1}),t(`burgPreviewObject`).addEventListener(`dblclick`,je),t(`burgPreviewObject`).addEventListener(`pointerdown`,Me),t(`burgStyleShow`).addEventListener(`click`,Te),t(`burgStyleHide`).addEventListener(`click`,Ee),t(`burgEditLabelStyle`).addEventListener(`click`,De),t(`burgEditGroupStyle`).addEventListener(`click`,ke),t(`burgEmblem`).addEventListener(`click`,Y),t(`burgSetPreviewLink`).addEventListener(`click`,Ie),t(`burgEditEmblem`).addEventListener(`click`,Y),t(`burgLocate`).addEventListener(`click`,Le),t(`burgEditLabel`).addEventListener(`click`,Oe),t(`burgRelocate`).addEventListener(`click`,Z),t(`burglLegend`).addEventListener(`click`,Q),t(`burgLock`).addEventListener(`click`,we),t(`burgRemove`).addEventListener(`click`,Be),t(`burgTemperatureGraph`).addEventListener(`click`,ze),t(`burgEconomyButton`).addEventListener(`click`,$)}function F(){return D??+E.attr(`data-id`)}function I(){let e=t(`burgGroup`);e.options.length=0;for(let{name:t}of options.map.burgs.groups)e.options.add(new Option(t,t))}function L(){let e=F(),n=pack.burgs[e],r=pack.cells.province[n.cell],i=r?`${pack.provinces[r].fullName}, `:``,a=pack.states[n.state].fullName||pack.states[n.state].name;t(`burgProvinceAndState`).textContent=i+a,R(n),t(`burgGroup`).value=n.group,t(`burgType`).value=n.type||`Generic`,t(`burgPopulation`).value=String(y(n.population*options.map.units.population.scale*options.map.units.population.urbanization.rate)),t(`burgWealth`).innerHTML=`🟡 ${y(n.population>0?(n.product||0)/n.population:0,2)}`,t(`burgTags`).value=o.format(n.tags);let s=t(`burgCulture`);s.options.length=0,pack.cultures.filter(e=>!e.removed).forEach(e=>void s.options.add(new Option(e.name,String(e.i),!1,e.i===n.culture)));let c=grid.cells.temp[pack.cells.g[n.cell]];t(`burgTemperature`).innerHTML=ne(c),t(`burgTemperatureLikeIn`).dataset.tip=x(`Average yearly temperature is like in {{place}}`,{place:re(c)}),t(`burgElevation`).innerHTML=te(pack.cells.h[n.cell]),t(`burgCapital`).classList.toggle(`inactive`,!n.capital),t(`burgPort`).classList.toggle(`inactive`,!n.port),t(`burgCitadel`).classList.toggle(`inactive`,!n.citadel),t(`burgWalls`).classList.toggle(`inactive`,!n.walls),t(`burgPlaza`).classList.toggle(`inactive`,!n.plaza),t(`burgTemple`).classList.toggle(`inactive`,!n.temple),t(`burgShanty`).classList.toggle(`inactive`,!n.shanty);let l=ee.getBurg(n.i);t(`burgProsperity`).innerHTML=l?de(l.prosperity):`—`,t(`burgProsperityLine`).dataset.tip=l?ue(l.prosperity):h.noData();let u=pack.cells.development?.[n.cell];t(`burgDevelopment`).textContent=u===void 0?`—`:ie(u),V();let d=`burgCOA${e}`;f.trigger(d,n.coa),t(`burgEmblem`).setAttribute(`href`,`#${d}`),J(n)}function R(e){t(`burgName`).textContent=e.name;let n=e.meaning&&(e.meaning.pattern!==`proper`||e.meaning.gloss);t(`burgMeaning`).textContent=n?a.gloss(e.meaning):``}function z(){let e=pack.burgs[F()];r.NameEditor.openPlace(`burg`,e.i,{owner:`burgEditor`,onApply:()=>{R(e),d.draw(`labels`)}})}function he(){let e=F(),t=pack.burgs[e],n=t.group;l.changeGroup(t,this.value),d.draw(`burgIcons`,`labels`);let r=s.regrouped(t,n);if(!r)return void p.close(ae);se(t.name,r.name,()=>{l.setName(t.i,r),p.isOpen(`burgEditor`)&&F()===t.i&&R(t),d.draw(`labels`)})}function ge(){let e=F();l.setType(e,this.value)}function _e(){let e=pack.burgs[F()],{base:t}=pack.cultures[e.culture];l.setCulture(e.i,+this.value),i([{type:`burg`,id:e.i}],t,()=>{p.isOpen(`burgEditor`)&&F()===e.i&&R(e),d.draw(`labels`)})}function ve(){let e=F(),n=pack.burgs[e],r=t(`burgPopulation`).valueAsNumber;Number.isFinite(r)&&r>=0&&l.setPopulation(e,r),J(n)}function ye(){let e=pack.burgs[F()];if(!e)return;let n=t(`burgTags`);o.set(e,n.value),n.value=o.format(e.tags)}function be(){let e=F(),t=pack.burgs[e],n=this.dataset.feature,r=Number(this.classList.contains(`inactive`));if(n===`plaza`&&!r){let t=pack.markets?.find(t=>t.centerBurgId===e);if(t){xe(t);return}}n===`port`?Se(e):n===`capital`?Ce(e):l.setBuilding(e,n,!!r),this.classList.toggle(`inactive`,!t[n]),J(t)}function xe(e){p.confirm({title:x(`Remove`),message:`${x(`This burg is the center of the market “{{market}}”. Remove the market?`,{market:c.getName(e)})}<br>${x(`This action cannot be reverted`)}`,confirm:x(`Remove`),onConfirm:()=>{c.removeMarket(e.i),m(),d.draw(`markets`,`goods`,`trade`),L()}})}function Se(e){B(()=>l.setPort(e,!pack.burgs[e].port))&&d.draw(`burgIcons`)}function Ce(e){pack.burgs[e].capital?g(x(`To change capital please assign a capital status to another burg of this state`),!1,`error`):B(()=>l.setCapital(e))&&d.draw(`burgIcons`,`labels`)}function B(e){try{return e(),!0}catch(e){return g(pe(e),!1,`error`),!1}}function we(){let e=F();l.setLocked(e,!pack.burgs[e].lock),V()}function V(){let e=F();pack.burgs[e].lock?(t(`burgLock`).classList.remove(`icon-lock-open`),t(`burgLock`).classList.add(`icon-lock`)):(t(`burgLock`).classList.remove(`icon-lock`),t(`burgLock`).classList.add(`icon-lock-open`))}function Te(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`none`}),t(`burgStyleSection`).style.display=`inline-block`}function Ee(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`inline-block`}),t(`burgStyleSection`).style.display=`none`}function De(){let e=pack.burgs[F()];p.closeAll(`.stable`),r.StyleEditor.open(`labels`,e.label?.group||e.group)}function Oe(){let e=F();p.close(`burgEditor`),r.LabelsEditor.open(`burg`,e)}function ke(){let e=pack.burgs[F()];p.closeAll(`.stable`),r.StyleEditor.open(`burgIcons`,e.group)}function H(){let e=t(`burgPreviewObject`);return{width:e.clientWidth,height:e.clientHeight}}function U(){let e=t(`burgPreviewObject`),n=e.querySelector(`iframe`);if(!n)return;let{k:r,x:i,y:a}=O;n.style.transformOrigin=`0 0`,n.style.transform=`translate(${i}px, ${a}px) scale(${r/A})`,n.style.left=`0`,n.style.top=`0`,e.style.cursor=r>1?`grab`:`default`,clearTimeout(j),M||(j=window.setTimeout(W,200))}function W(){if(M)return;let e=t(`burgPreviewObject`).querySelector(`iframe`);if(!e)return;let{k:n,x:r,y:i}=O;A=n,e.style.width=`${n*100}%`,e.style.height=`${n*100}%`,e.style.transform=`none`,e.style.left=`${r}px`,e.style.top=`${i}px`}function G(){O={...C},clearTimeout(j),M?U():W(),t(`burgPreviewObject`).style.cursor=`default`}function K(e){let n=t(`burgPreviewObject`).getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function Ae(e){e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002));O=T(O,K(e),t,H(),k),U()}function je(e){O=T(O,K(e),2,H(),k),U()}function Me(e){if(O.k<=1)return;e.preventDefault();let n=t(`burgPreviewObject`);n.setPointerCapture(e.pointerId),n.style.cursor=`grabbing`;let r={x:e.clientX,y:e.clientY},i=e=>{let t=e;O=me(O,t.clientX-r.x,t.clientY-r.y,H()),r={x:t.clientX,y:t.clientY},U()},a=()=>{n.removeEventListener(`pointermove`,i),n.removeEventListener(`pointerup`,a),n.removeEventListener(`pointercancel`,a),n.style.cursor=`grab`};n.addEventListener(`pointermove`,i),n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a)}var q=0;function Ne(){if(!q){let e=document.createElement(`canvas`).getContext(`webgl`);q=e?e.getParameter(e.MAX_TEXTURE_SIZE):4096}return q}function Pe(){let{width:e,height:t}=H(),n=Math.max(e,t,1);return Ne()/2/(devicePixelRatio*n)}function J(e){let n=l.getPreview(e).preview;if(!n){t(`burgPreviewSection`).style.display=`none`;return}t(`burgPreviewSection`).style.display=`block`;let r=t(`burgPreviewObject`);r.innerHTML=``;let i=document.createElement(`iframe`);if(i.style.position=`absolute`,i.style.border=`none`,i.style.pointerEvents=`none`,i.setAttribute(`sandbox`,`allow-scripts allow-same-origin`),i.src=n,r.insertBefore(i,null),M=n.includes(`watabou.github.io`),M){let e=Math.max(1,Math.min(4,Pe()));A=e,i.style.width=`${e*100}%`,i.style.height=`${e*100}%`,k=Math.min(32,e*2.5)}else A=1,k=32;G()}function Fe(){let e=F(),t=pack.burgs[e],n=l.getPreview(t).link;n&&v(n)}function Ie(){let e=F(),t=pack.burgs[e];p.prompt(x(`Provide custom URL to the burg map. It can be a link to a generator or just an image. Leave empty to use the default map preview`),{default:l.getPreview(t).link||``,required:!1},n=>{try{l.setLink(e,String(n??``))}catch(e){g(e.message,!1,`error`)}J(t)})}function Y(){let e=F(),t=pack.burgs[e];r.EmblemsEditor.open(`burg`,`burgCOA${e}`,t)}function Le(){let e=F(),t=pack.burgs[e];fe(t.x,t.y,8,2e3)}var X=!1;function Z(){t(`burgRelocate`).classList.toggle(`pressed`),t(`burgRelocate`).classList.contains(`pressed`)?(n(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Re),g(x(`Click on map to relocate burg. Hold Shift for continuous move`),!0),d.isOn(`cells`)||(d.show(`cells`),X=!0)):(_(),le(),X&&=(d.hide(`cells`),!1))}function Re(t){let[n,r]=e(t,this);B(()=>l.move(F(),n,r))&&(d.draw(`burgIcons`,`labels`,`routes`,`goods`,`markets`,`trade`),t.shiftKey===!1&&Z())}function Q(){r.NotesEditor.open({type:`burg`,id:F()})}function ze(){let e=F();r.TemperatureGraph.open(e)}function $(){let e=F();r.BurgEconomyOverview.open(e)}function Be(){let e=F();pack.burgs[e].capital?p.message({message:`${b(x(`You cannot remove the capital`),x(`You must change the state capital first`))}`,title:x(`Remove`)}):pack.markets?.some(t=>t.centerBurgId===e)?p.message({message:`${x(`You cannot remove a market center burg. Please remove the market first`)}`,title:x(`Remove`)}):p.confirm({title:x(`Remove`),message:`${x(`Are you sure you want to remove the burg?`)}<br>${x(`This action cannot be reverted`)}`,confirm:x(`Remove`),onConfirm:()=>{l.remove(e),m(),u(`burg`,e),d.draw(`burgIcons`,`labels`,`goods`,`trade`),p.close(`burgEditor`)}})}function Ve(){r.BurgGroupEditor.open()}function He(){clearTimeout(j),t(`burgRelocate`).classList.contains(`pressed`)&&Z(),E=null,t(`burgPreviewObject`).replaceChildren(),p.destroy(`burgEditor`)}var Ue={open:N,refreshName:()=>R(pack.burgs[F()])};export{Ue as BurgEditor};