import{t as e}from"./controllers-NJDjIYWt.js";import{En as t,Gr as n,Tn as r,Wr as i,n as a}from"./options-model-5xFa6JmK.js";import{$ as o,et as s}from"./app-DRbdg5Qe.js";import{_ as c,g as l,t as u}from"./layers-XYyzdWve.js";import{t as d}from"./dialog-BN3orRyU.js";import{s as f}from"./tooltips-i3Zr-sKu.js";import{n as p,r as m}from"./index-B8E37wA2.js";import{r as h}from"./node-utils-B_ltDMkX.js";function g(){options.app.mode||(d.closeAll(`.stable`),_(),v(),d.open(`labelGroupsConfigurator`,{title:m(`Configure Label Groups`),maxHeight:Math.max(window.innerHeight-40,300),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:A,buttons:[{label:m(`Apply`),onClick:()=>{h(`labelGroupsForm`).requestSubmit()}},{label:m(`Add`),onClick:()=>{h(`labelGroupsBody`).insertAdjacentHTML(`beforeend`,x({name:``,type:`state`,zoom:{min:null,max:null}},!0,0))}},{label:m(`Restore`),onClick:()=>{let e=n.getDefaultOptions();h(`labelsShowAll`).checked=e.showAll,v(e.groups)}},{label:m(`Cancel`),onClick:()=>{d.close(`labelGroupsConfigurator`)}}]}))}function _(){d.destroy(`labelGroupsConfigurator`);let t=`<div id="labelGroupsConfigurator" class="dialog stable">
    <form id="labelGroupsForm">
      <table class="table" style="white-space:nowrap; overflow-x:auto; max-width:100%">
        <colgroup>
          <col style="width:2.5em">
          <col style="width:8em">
          <col style="width:5.5em">
          <col style="width:4em">
          <col style="width:3.5em">
          <col style="width:3.5em">
          <col style="width:8.5em">
          <col style="width:3.5em">
          <col style="width:3.2em">
          <col style="width:3.2em">
        </colgroup>
        <thead>
          <tr>
            <th data-tip="${p(m(`Activate/deactivate group`),m(`Deactivated group labels are not visible`))}">${m(`Active`)}</th>
            <th data-tip="${p(m(`Group name`),m(`Must start with a letter or underscore, followed by letters, digits, underscores, or dashes`))}">${m(`Group`)}</th>
            <th data-tip="${m(`Label type, fixed after creation`)}">${m(`Type`)}</th>
            <th data-tip="${m(`Name display mode. Only applicable to States and Provinces`)}">${m(`Mode`)}</th>
            <th data-tip="${m(`Minimum zoom level to show the group`)}">${m(`Zoom min`)}</th>
            <th data-tip="${m(`Maximum zoom level to show the group`)}">${m(`Zoom max`)}</th>
            <th data-tip="${m(`Layer that must be toggled on for this group to be shown`)}">${m(`Layer dependency`)}</th>
            <th data-tip="${p(m(`Number of labels currently assigned to this group`),m(`Click the list icon to see them`))}">${m(`Labels`)}</th>
            <th data-tip="${m(`Rendering order: lower groups are rendered on top`)}">${m(`Order`)}</th>
            <th data-tip="${m(`Edit style or remove group`)}">${m(`Actions`)}</th>
          </tr>
        </thead>
        <tbody id="labelGroupsBody"></tbody>
      </table>
      <div id="labelGroupsMissingWrapper" style="display:none; gap:.4em; align-items:center; margin:.6em 0 0">
        <label data-tip="${m(`Groups referenced by labels but not defined here. Such labels are not rendered until they are reassigned to an existing group`)}"><strong>${m(`Missing groups`)}:</strong> <span id="labelGroupsMissing"></span></label>
      </div>
      <div style="display:flex; gap:1.2em; align-items:center; margin:.6em 0 0">
        <label data-tip="${m(`Ignore zoom bounds and show all labels regardless of the current zoom level`)}"><input id="labelsShowAll" class="checkbox" type="checkbox" ${options.app.labels.showAll?`checked`:``}><span class="checkbox-label">${m(`Show all labels`)} <small>[${m(`slow`)}]</small></span></label>
        <div style="padding: 0.5em 0; font-style: italic;">${m(`To change Burg Groups open {{- configurator}}.`,{configurator:`<a id="labelGroupsBurgGroupsLink" style="text-decoration: underline;">${m(`Burg Group Configurator`)}</a>`})}</div>
      </div>
    </form>
  </div>`;h(`dialogs`).insertAdjacentHTML(`beforeend`,t);let n=h(`labelGroupsForm`);n.addEventListener(`change`,D),n.addEventListener(`submit`,O),h(`labelGroupsBody`).addEventListener(`click`,w),h(`labelGroupsBody`).addEventListener(`change`,S),h(`labelGroupsBurgGroupsLink`).addEventListener(`click`,()=>e.BurgGroupEditor.open()),h(`labelGroupsMissing`).addEventListener(`click`,C)}function v(e=options.map.labels.groups){let t=b();h(`labelGroupsBody`).innerHTML=e.map(e=>x(e,!1,t.get(e.name)??0)).join(``),y(t,e)}function y(e,t){let n=new Set(t.map(({name:e})=>e)),r=[...e.entries()].filter(([e])=>!n.has(e)).sort();h(`labelGroupsMissingWrapper`).style.display=r.length?`flex`:`none`,h(`labelGroupsMissing`).innerHTML=r.map(([e,t])=>`${e} (${t})
        <button type="button" name="missing" data-group="${e}" class="icon-list-bullet"
          data-tip="${m(`Show labels of the {{group}} group in Labels Overview to reassign them`,{group:e})}"></button>`).join(`, `)}function b(){let e=new Map,t=t=>e.set(t,(e.get(t)??0)+1);return l().forEach(e=>void t(e.group)),e}function x(e,n=!1,a=0){let c=[`auto`,`short`,`full`],l=!!e.isDefault,u=l?m(`Default group for this type, can't be renamed`):p(m(`Group name`),m(`Must start with a letter or underscore, followed by letters, digits, underscores, or dashes`)),d=E(e.type),f=m(d?`Name display mode: auto picks the best fit, short/full force a specific name form`:`Name display mode. Only applicable to States and Provinces`),h=[...o.keys()].sort();return`<tr data-group="${n?``:e.name}" data-is-default="${l?`1`:``}">
      <td data-tip="${m(`Activate/deactivate group`)}"><input type="checkbox" name="active" class="native" ${e.active===!1?``:`checked`}></td>
      <td data-tip="${u}"><input type="text" name="name" value="${e.name}" ${l?`disabled`:`required`}></td>
      <td data-tip="${m(`Label type, fixed after creation`)}"><select name="type" ${n?``:`disabled`}>
        ${i.map(n=>`<option value="${n}" ${e.type===n?`selected`:``}>${t[n]}</option>`).join(``)}
      </select></td>
      <td data-tip="${f}"><select name="mode" ${d?``:`disabled`}>
        ${c.map(t=>`<option value="${t}" ${(e.mode||`auto`)===t?`selected`:``}>${r[t]??t}</option>`).join(``)}
      </select></td>
      <td data-tip="${m(`Minimum zoom to show the group, leave empty for no limit`)}"><input type="number" name="zoom-min" min="0.01" max="200" step=".01" value="${e.zoom.min??``}"></td>
      <td data-tip="${m(`Maximum zoom to show the group, leave empty for no limit`)}"><input type="number" name="zoom-max" min="0.01" max="200" step=".01" value="${e.zoom.max??``}"></td>
      <td data-tip="${m(`Layer that must be toggled on for this group to be shown`)}"><select name="dependency">
        <option value="">${m(`None`)}</option>
        ${h.map(t=>`<option value="${t}" ${e.layerDependency===t?`selected`:``}>${s(t)}</option>`).join(``)}
      </select></td>
      <td data-tip="${m(`Number of labels currently assigned to this group`)}" style="text-align:center">
        <div style="min-width:2em; display:inline-block">${a}</div>
        <button type="button" name="list" class="icon-list-bullet" data-tip="${m(`Show labels of this group in Labels Overview`)}"></button>
      </td>
      <td data-tip="${m(`Assignment order: move group up or down`)}"><button type="button" name="up" class="icon-up-open" data-tip="${m(`Move up`)}"></button><button type="button" name="down" class="icon-down-open" data-tip="${m(`Move down`)}"></button></td>
      <td><button type="button" name="style" class="icon-brush" data-tip="${m(`Edit style`)}"></button><span data-tip="${m(l?`Default groups can't be removed`:`Remove`)}"><button type="button" name="remove" class="icon-trash-empty" ${l?`disabled`:``}></button></span></td>
    </tr>`}function S(e){let t=e.target;if(!(t instanceof HTMLSelectElement)||t.name!==`type`)return;let n=t.closest(`tr`)?.querySelector(`[name="mode"]`);if(!n)return;let r=E(t.value);n.disabled=!r,r||(n.value=`auto`)}function C(t){let n=t.target.closest(`button[name='missing']`);n?.dataset.group&&e.LabelsOverview.open(n.dataset.group)}function w(t){let n=t.target.closest(`button[name]`);if(!n||n.disabled)return;let r=n.closest(`tr`);if(r){if(n.name===`up`){let e=r.previousElementSibling;e&&r.parentNode.insertBefore(r,e)}else if(n.name===`down`){let e=r.nextElementSibling;e&&r.parentNode.insertBefore(e,r)}else if(n.name===`style`){let t=r.querySelector(`[name="name"]`).value.trim();t&&e.StyleEditor.open(`labels`,t)}else if(n.name===`list`){let t=r.dataset.group;t&&e.LabelsOverview.open(t)}else n.name===`remove`&&T(r)}}function T(e){h(`labelGroupsBody`).children.length<2?f(m(`At least one group should be defined`),!1,`error`):d.confirm({title:m(`Remove`),message:m(`Remove the group? This won't affect labels unless the changes are applied.`),confirm:m(`Remove`),onConfirm:()=>{e.remove(),D()}})}function E(e){return[`state`,`province`].includes(e)}function D(){let e=h(`labelGroupsForm`),t=Array.from(e.querySelectorAll(`input[name="name"]`)),n=t.map(e=>e.value.trim());t.forEach(e=>{if(e.disabled){e.setCustomValidity(``);return}let t=``,r=e.value.trim(),i=/^[\p{L}_][\p{L}\p{N}_-]*$/u.test(r),a=n.filter(e=>e===r).length===1;i||(t=m(`Group name must start with a letter or underscore and not contain special characters`)),a||(t=m(`Group name should be unique`)),e.setCustomValidity(t)});let r=e.checkValidity();return r||e.reportValidity(),r}function O(e){if(e.preventDefault(),!D())return;let t=Array.from(h(`labelGroupsBody`).children);if(!t.length)return void f(m(`At least one group should be defined`),!1,`error`);let r=new Set;t.forEach(e=>{let t=e.dataset.group,i=k(e);r.add(i.name),i.name!==t&&(t?(n.regroup(t,i.name),styles.labels.groups[i.name]=styles.labels.groups[t],delete styles.labels.groups[t]):styles.labels.groups[i.name]=c(i))}),options.map.labels.groups.forEach(e=>{if(r.has(e.name))return;let t=n.getFallbackGroup(e.type);n.regroup(e.name,t.name),delete styles.labels.groups[e.name]}),options.map.labels.groups=t.map(k),a.set(e=>e.app.labels.showAll=h(`labelsShowAll`).checked);for(let e of options.map.labels.groups)styles.labels.groups[e.name]??=c(e);u.draw(`labels`),d.close(`labelGroupsConfigurator`)}function k(e){let t=e.querySelector(`[name="name"]`).value.trim(),n=e.querySelector(`[name="type"]`).value,r=e.querySelector(`[name="active"]`).checked,i=e.querySelector(`[name="mode"]`).value,a=e.querySelector(`[name="zoom-min"]`),o=e.querySelector(`[name="zoom-max"]`),s=e.querySelector(`[name="dependency"]`).value.trim(),c={name:t,type:n,zoom:{min:a.value===``?null:a.valueAsNumber,max:o.value===``?null:o.valueAsNumber}};return r||(c.active=!1),i!==`auto`&&(c.mode=i),u.has(s)&&(c.layerDependency=s),e.dataset.isDefault===`1`&&(c.isDefault=!0),c}function A(){d.destroy(`labelGroupsConfigurator`)}var j={open:g};export{j as LabelGroupsConfigurator};