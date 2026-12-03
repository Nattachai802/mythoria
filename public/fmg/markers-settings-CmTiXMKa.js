import{t as e}from"./controllers-NJDjIYWt.js";import{g as t}from"./options-model-5xFa6JmK.js";import{m as n,q as r}from"./app-DRbdg5Qe.js";import{t as i}from"./layers-XYyzdWve.js";import{t as a}from"./dialog-BN3orRyU.js";import{p as o,r as s}from"./index-B8E37wA2.js";import{r as c}from"./node-utils-B_ltDMkX.js";var l=`markersSettings`;function u(){options.app.mode||(a.destroy(l),c(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${l}" class="dialog"></div>`),f(),a.open(l,{title:s(`Markers generation settings`),maxHeight:600,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},buttons:[{label:s(`Regenerate`),tip:s(`Apply changes and regenerate markers`),onClick:()=>{d(),r.regenerate(),i.draw(`markers`),n(),a.close(l)}},{label:s(`Close`),tip:s(`Close the window`),onClick:()=>a.close(l)}],onClose:p}))}function d(){let e=c(l).querySelectorAll(`tbody > tr`),t=Array.from(e).map(e=>{let t=e.querySelector(`.type`),n=e.querySelector(`.changeIcon`),r=e.querySelector(`.multiplier`);if(!t||!n||!r)throw Error(`Invalid markers configuration row`);return{type:t.value,icon:n.dataset.icon??``,multiplier:r.valueAsNumber}});r.setConfig(r.getConfig().map((e,n)=>({...e,...t[n]})))}function f(){let n=`<thead style='font-weight:bold'><tr>
    <td data-tip="${s(`Name`)}">${s(`Type`)}</td>
    <td data-tip="${s(`Marker icon`)}">${s(`Icon`)}</td>
    <td data-tip="${s(`Marker number multiplier`)}">${s(`Multiplier`)}</td>
    <td data-tip="${s(`Number of markers of that type on the current map`)}">${s(`Number`)}</td>
  </tr></thead>`,i=r.getConfig().map(({type:e,icon:n,multiplier:r})=>`<tr>
      <td><input class="type" value="${e}" /></td>
      <td>
        <button class="changeIcon" data-icon="${o(n)}" data-tip="${s(`Change the icon`)}" style="font-size: 1.2em">${t.html(n)}</button>
      </td>
      <td><input class="multiplier" type="number" min="0" max="100" step="0.1" value="${r}" /></td>
      <td style="text-align:center">${pack.markers.filter(t=>t.type===e).length}</td>
    </tr>`),a=c(l);a.innerHTML=`<table class="table">${n}<tbody>${i.join(``)}</tbody></table>`,a.querySelectorAll(`button.changeIcon`).forEach(n=>{n.addEventListener(`click`,()=>{e.IconPicker.open({current:n.dataset.icon??``,onPick:e=>{n.dataset.icon=e,n.innerHTML=t.html(e)}})})})}function p(){a.destroy(l)}var m={open:u};export{m as MarkersSettings};