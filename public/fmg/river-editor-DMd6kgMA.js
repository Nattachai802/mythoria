import{a as e,i as t,r as n,z as r}from"./node-utils-B_ltDMkX.js";import{t as i}from"./controllers-NJDjIYWt.js";import{t as a}from"./pack-generator-3uC3ZCaw.js";import{C as o,Ft as s}from"./options-model-5xFa6JmK.js";import{D as c,O as l,t as u}from"./layers-XYyzdWve.js";import{t as d}from"./dialog-BN3orRyU.js";import{t as f}from"./drag-BXCN7TKi.js";import{d as p,u as m}from"./app-DRbdg5Qe.js";import{s as h,t as g}from"./tooltips-i3Zr-sKu.js";import{l as _}from"./notices-D7fQ2RK_.js";import{D as v,n as y,r as b}from"./index-B8E37wA2.js";var x,S=!1;function C(e){if(options.app.mode||t(`riverEditor`)&&e===x.attr(`id`))return;d.closeAll(`.stable`),u.show(`rivers`),S=!u.isOn(`cells`),u.show(`cells`),l(Number(e.slice(5))),x=r(`#${e}`).on(`click`,L),h(y(b(`Drag control points to change the river course`),b(`Click on point to remove it`),b(`Click on river to add additional control point`),b(`For major changes please create a new river instead`)),!0),r(`#debug`).append(`g`).attr(`id`,`controlCells`),r(`#debug`).append(`g`).attr(`id`,`controlPoints`),w(),n(`riverEditor`).dataset.entity=`river:${Number(e.slice(5))}`,O();let{cells:i,points:a}=D();N(o.getRiverPoints(i,a??null)),P(i),d.open(`riverEditor`,{title:b(`Edit River`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Y})}function w(){d.destroy(`riverEditor`);let e=`<div id="riverEditor" class="dialog">
    <div id="riverBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${b(`Name`)}:</div>
        <span id="riverName"></span>
        ${m(`riverNameEdit`)}
      </div>
      <div data-tip="${b(`Type to change river type (e.g. fork, creek, river, brook, stream)`)}">
        <div class="label">${b(`Type`)}:</div>
        <input id="riverType" autocorrect="off" spellcheck="false" />
      </div>
      <div data-tip="${y(b(`Rendering group: the svg group the river is drawn in`),b(`Does not affect generation`))}">
        <div class="label">${b(`Group`)}:</div>
        <select id="riverGroup"></select>
        <span id="riverGroupEdit" data-tip="${b(`Edit river groups`)}" class="icon-pencil pointer"></span>
      </div>
      <div data-tip="${b(`River tags (comma-separated)`)}">
        <div class="label">${b(`Tags`)}:</div>
        <input
          id="riverTags"
          placeholder="${b(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${b(`Select parent river`)}">
        <div class="label">${b(`Mainstem`)}:</div>
        <select id="riverMainstem"></select>
      </div>
      <div data-tip="${b(`River drainage basin (watershed)`)}">
        <div class="label">${b(`Basin`)}:</div>
        <span id="riverBasin"></span>
      </div>
      <div data-tip="${b(`River discharge (flux power)`)}">
        <div class="label">${b(`Discharge`)}:</div>
        <span id="riverDischarge"></span>
      </div>
      <div data-tip="${b(`River length in selected units`)}">
        <div class="label">${b(`Length`)}:</div>
        <span id="riverLength"></span>
      </div>
      <div data-tip="${b(`River mouth width in selected units`)}">
        <div class="label">${b(`Mouth width`)}:</div>
        <span id="riverWidth"></span>
      </div>
      <div data-tip="${b(`River source additional width. Default value is 0`)}">
        <div class="label">${b(`Source width`)}:</div>
        <input id="riverSourceWidth" type="number" min="0" max="3" step=".01" />
      </div>
      <div data-tip="${b(`River width multiplier. Default value is 1`)}">
        <div class="label">${b(`Width modifier`)}:</div>
        <input id="riverWidthFactor" type="number" min=".1" max="4" step=".1" />
      </div>
    </div>
    <div id="riverBottom">
      <button id="riverCreateSelectingCells" data-tip="${b(`Create a new river selecting river cells`)}" class="icon-map-pin"></button>
      <button id="riverEditStyle" data-tip="${b(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="riverElevationProfile" data-tip="${b(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`riverLegend`,b(`Edit free text notes (legend)`))}
      <button id="riverLock" class="icon-lock-open" data-lock-tip></button>
      <button id="riverRemove" data-tip="${b(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`riverCreateSelectingCells`).addEventListener(`click`,T),n(`riverEditStyle`).addEventListener(`click`,E),n(`riverElevationProfile`).addEventListener(`click`,K),n(`riverLegend`).addEventListener(`click`,q),n(`riverLock`).addEventListener(`click`,k),n(`riverRemove`).addEventListener(`click`,J),n(`riverNameEdit`).addEventListener(`click`,H),n(`riverType`).addEventListener(`input`,z),n(`riverGroup`).addEventListener(`change`,B),n(`riverGroupEdit`).addEventListener(`click`,()=>void i.RiverGroupsEditor.open()),n(`riverTags`).addEventListener(`change`,V),n(`riverMainstem`).addEventListener(`change`,U),n(`riverSourceWidth`).addEventListener(`input`,W),n(`riverWidthFactor`).addEventListener(`input`,G)}function T(){i.RiverCreator.open()}function E(){i.StyleEditor.open(`rivers`,D().group)}function D(){let e=+x.attr(`id`).slice(5);return pack.rivers.find(t=>t.i===e)}function O(){let e=D();n(`riverName`).textContent=e.name,n(`riverType`).value=e.type;let t=n(`riverGroup`);t.options.length=0;for(let n of Object.keys(styles.rivers.groups))t.options.add(new Option(n,n,!1,n===e.group));n(`riverTags`).value=s.format(e.tags),A(e);let r=n(`riverMainstem`);r.options.length=0;let i=e.parent||e.i;pack.rivers.slice().sort((e,t)=>e.name>t.name?1:-1).forEach(e=>{let t=new Option(e.name,String(e.i),!1,e.i===i);r.options.add(t)}),n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name,n(`riverDischarge`).textContent=`${e.discharge} m³/s`,n(`riverSourceWidth`).value=String(e.sourceWidth),n(`riverWidthFactor`).value=String(e.widthFactor),j(e),o.updateWidth(e),M(e)}function k(){let e=D();o.setLocked(e.i,!e.lock),A(e)}function A(e){n(`riverLock`).className=e.lock?`icon-lock`:`icon-lock-open`}function j(e){e.length=v(x.node().getTotalLength()/2,2);let t=`${v(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;n(`riverLength`).textContent=t}function M(e){let t=`${v(e.width*options.map.units.distance.scale,3)} ${options.map.units.distance.unit}`;n(`riverWidth`).textContent=t}function N(e){r(`#controlPoints`).selectAll(`circle`).data(e).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(f().on(`start`,F)).on(`click`,R)}function P(e){let t=[...new Set(e)].filter(e=>pack.cells.i[e]);r(`#controlCells`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(a.getPolygon(e)))}function F(e){let{r:t,fl:n}=pack.cells,i=D(),{x:o,y:s}=e,c=a.findCell(o,s),l=null;e.on(`drag`,function(e){let{x:t,y:n}=e,o=a.findCell(t,n);l=c===o?null:o,this.setAttribute(`cx`,String(t)),this.setAttribute(`cy`,String(n)),r(this).datum([v(t,1),v(n,1)]),I(),P(i.cells)}),e.on(`end`,()=>{if(l&&!t[l]){t[c]=0,t[l]=i.i;let e=n[c];n[c]=n[l],n[l]=e,I()}})}function I(){let e=D();e.points=r(`#controlPoints`).selectAll(`*`).data(),e.cells=e.points.map(([e,t])=>a.findCell(e,t)),c(e),j(e),u.draw(`labels`),t(`elevationProfile`)&&K()}function L(t){let[n,i]=e(t,this),a=[v(n,1),v(i,1)],o=D();o.points||=r(`#controlPoints`).selectAll(`*`).data();let s=_(o.points,a,2);o.points.splice(s,0,a),N(o.points),I()}function R(){if(D().cells.length<=2)return void h(b(`A path needs at least two points.`),!1,`error`);this.remove(),I();let{cells:e}=D();P(e)}function z(){this.value.trim()&&(o.setType(D().i,this.value),u.draw(`labels`))}function B(){let e=D();o.setGroup(e.i,this.value),c(e)}function V(){let e=D();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function H(){let e=D();i.NameEditor.openPlace(`river`,e.i,{owner:`riverEditor`,onApply:e=>{n(`riverName`).textContent=e,u.draw(`labels`)}})}function U(){let e=D();try{o.setParent(e.i,+this.value)}catch(t){h(t.message,!1,`error`),this.value=String(e.parent||e.i);return}n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name}function W(){let e=D();o.setWidth(e.i,Math.max(0,+this.value||0),e.widthFactor),M(e),I()}function G(){let e=D();o.setWidth(e.i,e.sourceWidth??0,Math.max(0,+this.value||0)),M(e),I()}function K(){let e=r(`#controlPoints`).selectAll(`*`).data().map(([e,t])=>a.findCell(e,t)),t=D(),n=v(t.length*options.map.units.distance.scale);i.ElevationProfile.open(e,n,!0)}function q(){i.NotesEditor.open({type:`river`,id:D().i})}function J(){d.confirm({title:b(`Remove`),message:b(`Are you sure you want to remove the river? All tributaries will be auto-removed`),confirm:b(`Remove`),width:`22em`,onConfirm:()=>{let e=+x.attr(`id`).slice(5);o.remove(e),d.close(`riverEditor`),u.draw(`rivers`,`labels`)}})}function Y(){r(`#controlPoints`).remove(),r(`#controlCells`).remove(),x.on(`click`,null),l(null),g(),S&&u.hide(`cells`),S=!1,d.destroy(`riverEditor`),x=null}var X={open:C};export{X as RiverEditor};