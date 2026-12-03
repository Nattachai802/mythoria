import{a as e,r as t,z as n}from"./node-utils-B_ltDMkX.js";import{t as r}from"./controllers-NJDjIYWt.js";import{t as i}from"./added-labels-YaN-H7xo.js";import{$ as a,Gr as o,b as s,k as c,wt as l}from"./options-model-5xFa6JmK.js";import{s as u}from"./draw-heightmap-DCg0BCmL.js";import{t as d,u as f}from"./pack-generator-3uC3ZCaw.js";import{t as p}from"./drag-BXCN7TKi.js";import{d as m,l as h,m as g,p as _,t as v}from"./layers-XYyzdWve.js";import{t as y}from"./dialog-BN3orRyU.js";import{d as b,u as ee,y as x}from"./app-DRbdg5Qe.js";import{o as S,s as C}from"./tooltips-i3Zr-sKu.js";import{D as w,g as T,n as E,r as D}from"./index-B8E37wA2.js";var O=``,k;function A(e,t){if(options.app.mode)return;y.closeAll(`.stable`),v.show(`labels`);let r=document.querySelector(`#labels text[data-label-type='${e}'][data-id='${t}']`);if(!r)return;let i=h(e,t);i&&(k={...i},$(r.id),n(`#viewbox`).on(`touchmove mousemove`,L),te(),y.open(`labelEditor`,{title:D(`Edit Label`),width:`fit-content`,position:{my:`center top+10`,at:`bottom`,of:r},onClose:ye}),R(),j(k.group),P(),M())}function te(){y.destroy(`labelEditor`);let e=`<div id="labelEditor" class="dialog">
      <button id="labelGroupShow" data-tip="${D(`Show`)}" class="icon-tags"></button>
      <div id="labelGroupSection" style="display: none">
        <button id="labelGroupHide" data-tip="${D(`Hide`)}" class="icon-tags"></button>
        <select id="labelGroupSelect" data-tip="${D(`Select a group for this label`)}" style="width: 10em"></select>
        <button
          id="labelGroupsConfigure"
          data-tip="${D(`Open the Label Groups Configurator to create, edit and reorder groups`)}"
          class="icon-cog"
        ></button>
      </div>
      <button id="labelTextShow" data-tip="${D(`Show`)}" class="icon-pencil"></button>
      <div id="labelTextSection" style="display: none">
        <button id="labelTextHide" data-tip="${D(`Hide`)}" class="icon-pencil"></button>
        <input
          id="labelText"
          data-tip="${D(`Type to change the label. Enter “|” to move to a new line`)}"
          style="width: 12em"
        />
        ${ee(`labelTextEdit`)}
      </div>
      <button id="labelEditStyle" data-tip="${D(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="labelPathToggle"></button>
      <button id="labelSizeShow" data-tip="${D(`Show`)}" class="icon-text-height"></button>
      <div id="labelSizeSection" style="display: none">
        <button id="labelSizeHide" data-tip="${D(`Hide`)}" class="icon-text-height"></button>
        <span data-tip="${D(`Set relative size for the particular label (% of group default)`)}">${D(`Size`)}:</span>
        <input
          id="labelRelativeSize"
          data-tip="${D(`Set relative size for the particular label (% of group default)`)}"
          type="number"
          min="30"
          max="300"
          step="1"
          style="width: 4.5em"
        />
      </div>
      <button id="labelOffsetShow" data-tip="${D(`Show`)}" class="icon-sliders"></button>
      <div id="labelOffsetSection" style="display: none">
        <button id="labelOffsetHide" data-tip="${D(`Hide`)}" class="icon-sliders"></button>
        <span data-tip="${D(`Set starting offset for the particular label (% along the path)`)}">${D(`Offset`)}:</span>
        <input
          id="labelStartOffset"
          data-tip="${D(`Set starting offset for the particular label (% along the path)`)}"
          type="range"
          min="20"
          max="80"
          style="width: 8em"
        />
        <input
          id="labelStartOffsetValue"
          type="number"
          min="20"
          max="80"
          step="1"
          style="width: 3.5em"
          data-tip="${D(`Set starting offset numerically`)}"
        />
      </div>
      <button id="labelLetterSpacingShow" data-tip="${D(`Show`)}" class="icon-text-width"></button>
      <div id="labelLetterSpacingSection" style="display: none">
        <button
          id="labelLetterSpacingHide"
          data-tip="${D(`Hide`)}"
          class="icon-text-width"
        ></button>
        <slider-input
          id="labelLetterSpacingSize"
          style="display: inline-block"
          data-tip="${D(`Set the letter spacing size for this label`)}"
          min="0"
          max="20"
          step=".01"
          value="0"
        ></slider-input>
      </div>
      <button id="labelVisibility"></button>
      ${b(`labelLegend`,D(`Edit free text notes (legend)`))}
      <button id="labelReset" data-tip="${D(`Reset to default`)}" class="icon-arrows-cw"></button>
      <button
        id="labelRemoveSingle"
        data-tip="${D(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`labelGroupShow`).addEventListener(`click`,G),t(`labelGroupHide`).addEventListener(`click`,K),t(`labelGroupSelect`).addEventListener(`change`,q),t(`labelGroupsConfigure`).addEventListener(`click`,()=>void r.LabelGroupsConfigurator.open()),t(`labelTextShow`).addEventListener(`click`,J),t(`labelTextHide`).addEventListener(`click`,Y),t(`labelText`).addEventListener(`input`,X),t(`labelTextEdit`).addEventListener(`click`,Z),t(`labelEditStyle`).addEventListener(`click`,re),t(`labelSizeShow`).addEventListener(`click`,ie),t(`labelSizeHide`).addEventListener(`click`,ae),t(`labelOffsetShow`).addEventListener(`click`,oe),t(`labelOffsetHide`).addEventListener(`click`,se),t(`labelStartOffset`).addEventListener(`input`,ue),t(`labelStartOffsetValue`).addEventListener(`input`,de),t(`labelRelativeSize`).addEventListener(`input`,fe),t(`labelLetterSpacingShow`).addEventListener(`click`,ce),t(`labelLetterSpacingHide`).addEventListener(`click`,le),t(`labelLetterSpacingSize`).addEventListener(`input`,pe),t(`labelPathToggle`).addEventListener(`click`,me),t(`labelVisibility`).addEventListener(`click`,he),t(`labelLegend`).addEventListener(`click`,ge),t(`labelReset`).addEventListener(`click`,ve),t(`labelRemoveSingle`).addEventListener(`click`,_e)}function j(e){O=e,K();let n=t(`labelGroupSelect`);n.options.length=0;for(let t of options.map.labels.groups)n.options.add(new Option(t.name,t.name,!1,t.name===e))}function M(){let e=N(),n=!t(`labelEditor`).classList.contains(`section-open`);t(`labelOffsetShow`).style.display=n&&e?`inline-block`:`none`,t(`labelRemoveSingle`).style.display=n&&k.type===`added`?`inline-block`:`none`,t(`labelReset`).style.display=n&&o.hasOverride(k.type,k.entityId)?`inline-block`:`none`;let r=t(`labelPathToggle`);r.className=e?`icon-resize-horizontal`:`icon-bezier-curve`,r.dataset.tip=D(e?`Remove the label path, render the label as a straight text`:`Curve the label along a path`);let i=t(`labelVisibility`);i.className=k.hidden?`icon-eye-off`:`icon-eye`,i.dataset.tip=k.hidden?D(`Show`):E(D(`Hide`),D(`You can toggle it on later in Labels Overview`))}function N(){return!!k.pathPoints?.length}function P(){let e=k.startOffset||50;t(`labelText`).value=k.text||``,t(`labelStartOffset`).value=String(e),t(`labelStartOffsetValue`).value=String(e),t(`labelRelativeSize`).value=String(k.fontSize??100),t(`labelLetterSpacingSize`).value=String(k.letterSpacing??0)}function F(){t(`labelEditor`).classList.add(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`none`})}function I(){t(`labelEditor`).classList.remove(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`inline-block`}),M()}function L(e){S();let t=e.target,n=t.parentNode;t.closest(`#${k.id}`)?C(D(`Drag to move the label`)):n?.id===`controlPoints`&&(t.tagName===`circle`&&C(D(`Drag to move, click to delete the control point`)),t.tagName===`path`&&C(D(`Click to add a control point`)))}function R(){if(n(`#debug`).select(`#controlPoints`).remove(),!N())return;let e=k.dx||k.dy?`translate(${k.dx||0}, ${k.dy||0})`:null;n(`#debug`).append(`g`).attr(`id`,`controlPoints`).attr(`transform`,e).append(`path`).attr(`d`,_(k)).on(`click`,U),k.pathPoints?.forEach(z)}function z(e){n(`#debug`).select(`#controlPoints`).append(`circle`).attr(`cx`,e[0]).attr(`cy`,e[1]).call(p().on(`drag`,B)).on(`click`,H)}function B(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),V()}function V(){let e=[];n(`#debug > #controlPoints`).selectAll(`circle`).each(function(){let t=w(+this.getAttribute(`cx`),2),n=w(+this.getAttribute(`cy`),2);e.push([t,n])});let t=f().curve(u),r=T(t(e)||``);n(`#debug`).select(`#controlPoints > path`).attr(`d`,r),k.pathPoints=e,Q(),e.length||R()}function H(){this.remove(),V()}function U(t){let r=e(t,this),i=[];n(`#debug #controlPoints`).selectAll(`circle`).each(function(){let e=+this.getAttribute(`cx`),t=+this.getAttribute(`cy`);i.push((r[0]-e)**2+(r[1]-t)**2)});let a=i.length;if(i.length>1){let e=i.slice(0).sort((e,t)=>e-t),t=i.indexOf(e[0]),n=i.indexOf(e[1]);a=t<=n?t+1:n+1}let o=`:nth-child(${a+2})`;n(`#debug`).select(`#controlPoints`).insert(`circle`,o).attr(`cx`,r[0]).attr(`cy`,r[1]).call(p().on(`drag`,B)).on(`click`,H),V()}function W(e){let t=(k.dx||0)-e.x,r=(k.dy||0)-e.y;e.on(`drag`,e=>{k.dx=w(t+e.x,2),k.dy=w(r+e.y,2);let i=`translate(${k.dx}, ${k.dy})`;this.setAttribute(`transform`,i),n(`#debug #controlPoints`).attr(`transform`,i)}),e.on(`end`,()=>Q())}function G(){F(),t(`labelGroupSection`).style.display=`inline-block`}function K(){I(),t(`labelGroupSection`).style.display=`none`}function q(){let e=this.value,t=options.map.labels.groups.find(t=>t.name===e)?.type,n=()=>{O=e,k.group=e,Q()};if(t===k.type)return void n();y.confirm({title:D(`Assign cross-type Label Group`),message:E(D(`Assign this {{type}} label to the {{targetType}} group “{{group}}”?`,{type:k.type,targetType:t,group:e}),D(`It's better to avoid such cross-type assignment`)),confirm:D(`Assign`),onConfirm:n,onCancel:()=>{this.value=k.group}})}function J(){F(),t(`labelTextSection`).style.display=`inline-block`}function Y(){I(),t(`labelTextSection`).style.display=`none`}function X(){let e=t(`labelText`).value;k.text=e,Q(),k.type===`state`&&C(D(`Use States Editor to change the actual state name, not just a label`),!1,`warn`),k.type===`province`&&C(D(`Use Provinces Editor to change the actual province name, not just a label`),!1,`warn`)}var ne={burg:({entityId:e},t)=>c.properFor(`burg`,e,t),state:({entityId:e},t)=>c.properFor(`state`,e,t),province:({entityId:e},t)=>c.properFor(`province`,e,t),river:({entityId:e},t)=>c.properFor(`river`,e,t),added:(e,t)=>a.getBase(t),route:e=>{let t=pack.routes.find(t=>t.i===e.entityId)?.points??[];return s.generateName({group:e.group,points:t})||`Unnamed route segment`}};function Z(){let e=d.findCell(...k.anchor);r.NameEditor.open({owner:`labelEditor`,name:k.text||``,baseId:pack.cultures[e?pack.cells.culture[e]:0]?.base,proper:e=>ne[k.type](k,e),onApply:({name:e})=>{t(`labelText`).value=e,X()}})}function re(){r.StyleEditor.open(`labels`,k.group)}function ie(){F(),t(`labelSizeSection`).style.display=`inline-block`}function ae(){I(),t(`labelSizeSection`).style.display=`none`}function oe(){F(),t(`labelOffsetSection`).style.display=`inline-block`}function se(){I(),t(`labelOffsetSection`).style.display=`none`}function ce(){F(),t(`labelLetterSpacingSection`).style.display=`inline-block`}function le(){I(),t(`labelLetterSpacingSection`).style.display=`none`}function ue(){if(!N())return;let e=this.value;t(`labelStartOffsetValue`).value=e,k.startOffset=+e,Q(),C(D(`Label offset: {{value}}%`,{value:e}))}function de(){if(!N())return;let e=Math.min(80,Math.max(20,+this.value));t(`labelStartOffset`).value=String(e),this.value=String(e),k.startOffset=e,Q(),C(D(`Label offset: {{value}}%`,{value:e}))}function fe(){k.fontSize=+this.value,Q(),C(D(`Label relative size: {{value}}%`,{value:this.value}))}function pe(){k.letterSpacing=+this.value,Q(),C(D(`Label letter-spacing size: {{value}}px`,{value:this.value}))}function me(){k.pathPoints=N()?[]:g(k),Q(),R()}function he(){k.hidden?delete k.hidden:k.hidden=!0,Q()}function ge(){let e=l.resolveElement(k.id);e&&r.NotesEditor.open(e)}function _e(){y.confirm({title:D(`Remove`),message:D(`Are you sure you want to remove the label?`),confirm:D(`Remove`),onConfirm:()=>{k.type===`added`&&(i.remove(k.entityId),v.draw(`labels`),y.close(`labelEditor`))}})}function Q(){let e=o.getEntity(k.type,k.entityId);e&&(e.label=be(),m(k),$(k.id),M())}function $(e){n(`#${e}`).call(p().on(`start`,W)).classed(`draggable`,!0)}function ve(){let{type:e,entityId:t}=k;o.reset(e,t),v.draw(`labels`),k={...h(e,t)??k},$(k.id),j(k.group),P(),M(),R()}function ye(){n(`#debug`).select(`#controlPoints`).remove(),n(`#${k.id}`).on(`.drag`,null).classed(`draggable`,!1),x(),k=null,y.destroy(`labelEditor`)}function be(){return{text:k.text,group:k.group,dx:k.dx,dy:k.dy,fontSize:k.fontSize,letterSpacing:k.letterSpacing,pathPoints:k.pathPoints??[],startOffset:k.startOffset,hidden:k.hidden}}var xe={open:A,getLastSelectedGroup:()=>O};export{xe as LabelsEditor};