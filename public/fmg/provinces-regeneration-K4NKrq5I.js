import{R as e}from"./options-model-5xFa6JmK.js";import{c as t,t as n,ut as r}from"./layers-XYyzdWve.js";import{t as i}from"./dialog-BN3orRyU.js";import{l as a,m as o}from"./app-DRbdg5Qe.js";import{s}from"./tooltips-i3Zr-sKu.js";import{r as c}from"./index-B8E37wA2.js";import{r as l}from"./node-utils-B_ltDMkX.js";var u=`provincesRegeneration`;function d(){options.app.mode||(i.destroy(u),l(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${u}" class="dialog"></div>`),f(),i.open(u,{title:c(`Regenerate Provinces`),width:`32em`,maxHeight:600,position:{my:`center`,at:`center`,of:`svg`},buttons:[{label:c(`Regenerate`),onClick:p},{label:c(`Close`),onClick:()=>{i.close(u)}}]}))}function f(){let e=pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name.localeCompare(t.name)),t=e=>pack.provinces.filter(t=>t.i&&!t.removed&&t.state===e).length;for(let{i:t,coa:n}of e)n&&r.trigger(`stateCOA${t}`,n);let n=e.map(({i:e,name:n,fullName:r,color:i})=>`<div data-tip="${r||n}">
      <input id="${u}State${e}" class="checkbox" type="checkbox" value="${e}" checked />
      <label for="${u}State${e}" class="checkbox-label">
        <fill-box fill="${i}" disabled></fill-box>
        <svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${e}"></use></svg>${n} (${t(e)})
      </label>
    </div>`),i=l(u);i.innerHTML=`
    <p style="margin-top: 0">${c(`Select states to regenerate provinces for. Locked provinces will remain as they are`)}</p>
    <div style="margin-bottom: 0.4em">
      <input id="${u}All" class="checkbox" type="checkbox" />
      <label for="${u}All" class="checkbox-label"><b>${c(`All states`)}</b></label>
    </div>
    <div class="stateList" style="width: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 0.3em">
      ${n.join(``)||c(`No states to regenerate provinces for`)}
    </div>`;let a=l(`${u}All`),o=Array.from(i.querySelectorAll(`.stateList input`)),s=()=>{let e=o.filter(e=>e.checked).length;a.checked=e===o.length,a.indeterminate=e>0&&e<o.length};s(),a.addEventListener(`change`,()=>{for(let e of o)e.checked=a.checked});for(let e of o)e.addEventListener(`change`,s)}function p(){let r=l(u).querySelectorAll(`.stateList input:checked`),d=Array.from(r,e=>Number(e.value));if(!d.length)return void s(c(`Please select at least one state`),!1,`error`);e.regenerate(!0,d),t(),n.draw(`borders`,`provinces`,`labels`,`emblems`),a(),o(),i.close(u)}var m={open:d};export{m as ProvincesRegeneration};