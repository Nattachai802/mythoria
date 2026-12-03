import{r as e,z as t}from"./node-utils-B_ltDMkX.js";import{t as n}from"./controllers-NJDjIYWt.js";import{_ as r}from"./pack-generator-3uC3ZCaw.js";import{E as i,Ft as a,fr as o,w as s,xn as c}from"./options-model-5xFa6JmK.js";import{t as l}from"./styles-C8X8y3js.js";import{h as u,o as d,s as f}from"./units-CvfTCmFj.js";import{t as p}from"./layers-XYyzdWve.js";import{t as m}from"./dialog-BN3orRyU.js";import{d as h,u as g}from"./app-DRbdg5Qe.js";import{s as _}from"./tooltips-i3Zr-sKu.js";import{O as v,n as y,r as b}from"./index-B8E37wA2.js";function x(e){for(var t=-1,n=e.length,r=e[n-1],i,a,o=r[0],s=r[1],c=0;++t<n;)i=o,a=s,r=e[t],o=r[0],s=r[1],i-=o,a-=s,c+=Math.hypot(i,a);return c}var S;function C(e){options.app.mode||(m.closeAll(`.stable`),p.hide(`cells`),w(),S=t(e),E(),j(),m.open(`lakeEditor`,{title:b(`Edit Lake`),position:{my:`center top+20`,at:`top`,of:`svg`},onClose:z}))}function w(){m.destroy(`lakeEditor`);let t=`<div id="lakeEditor" class="dialog">
    <div id="lakeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${b(`Name`)}:</div>
        <span id="lakeName"></span>
        ${g(`lakeNameEdit`)}
      </div>
      <div data-tip="${b(`Lake subtype. Generators read it: burgs cannot port on dry, frozen or lava lakes`)}">
        <div class="label" style="width: 7em">${b(`Subtype`)}:</div>
        <select id="lakeSubtype" data-tip="${b(`Select lake subtype`)}">
          ${i.map(e=>`<option value="${e}">${c[e]??e}</option>`).join(``)}
        </select>
      </div>
      <div data-tip="${y(b(`Rendering group: the svg group the lake is drawn in`),b(`Does not affect generation`))}">
        <div class="label" style="width: 4.8em">${b(`Group`)}:</div>
        <span id="lakeGroupRemove" data-tip="${b(`Remove`)}" class="icon-trash-empty pointer"></span>
        <span id="lakeGroupAdd" data-tip="${b(`Create a new group for the lake`)}" class="icon-plus pointer"></span>
        <select id="lakeGroup" data-tip="${b(`Select lake rendering group`)}"></select>
        <input id="lakeGroupName" placeholder="${b(`Group name`)}" data-tip="${b(`Provide a name for the new group`)}" style="display: none" />
        <span id="lakeEditStyle" data-tip="${b(`Edit style in Style Editor`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${b(`Lake tags (comma-separated)`)}">
        <div class="label" style="width: 4.8em">${b(`Tags`)}:</div>
        <input
          id="lakeTags"
          placeholder="${b(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${b(`Lake area in selected units`)}">
        <div class="label">${b(`Area`)}:</div>
        <span id="lakeArea"></span>
      </div>
      <div data-tip="${b(`Lake shore length in selected units`)}">
        <div class="label">${b(`Shore length`)}:</div>
        <span id="lakeShoreLength"></span>
      </div>
      <div data-tip="${b(`Lake elevation in selected units`)}">
        <div class="label">${b(`Elevation`)}:</div>
        <span id="lakeElevation"></span>
      </div>
      <div data-tip="${b(`Lake average depth in selected units`)}">
        <div class="label">${b(`Average depth`)}:</div>
        <span id="lakeAverageDepth"></span>
      </div>
      <div data-tip="${b(`Lake maximum depth in selected units`)}">
        <div class="label">${b(`Max depth`)}:</div>
        <span id="lakeMaxDepth"></span>
      </div>
      <div data-tip="${b(`Lake water supply. If supply > evaporation and there is an outlet, the lake water is fresh. If supply is very low, the lake becomes dry`)}">
        <div class="label">${b(`Supply`)}:</div>
        <span id="lakeFlux"></span>
      </div>
      <div data-tip="${b(`Evaporation from lake surface. If evaporation > supply, the lake water is saline. If difference is high, the lake becomes dry`)}">
        <div class="label">${b(`Evaporation`)}:</div>
        <span id="lakeEvaporation"></span>
      </div>
      <div data-tip="${b(`Number of lake inlet rivers`)}">
        <div class="label">${b(`Inlets`)}:</div>
        <span id="lakeInlets"></span>
      </div>
      <div data-tip="${b(`Lake outlet river`)}">
        <div class="label">${b(`Outlet`)}:</div>
        <span id="lakeOutlet"></span>
      </div>
    </div>
    <div id="lakeBottom">
      ${h(`lakeLegend`,b(`Edit free text notes (legend)`))}
    </div>
  </div>`;e(`dialogs`).insertAdjacentHTML(`beforeend`,t),e(`lakeNameEdit`).addEventListener(`click`,D),e(`lakeSubtype`).addEventListener(`change`,O),e(`lakeGroup`).addEventListener(`change`,M),e(`lakeGroupAdd`).addEventListener(`click`,N),e(`lakeGroupName`).addEventListener(`change`,P),e(`lakeGroupRemove`).addEventListener(`click`,F),e(`lakeEditStyle`).addEventListener(`click`,I),e(`lakeTags`).addEventListener(`change`,L),e(`lakeLegend`).addEventListener(`click`,R)}function T(){let e=+S.attr(`data-f`);return pack.features.find(t=>t.i===e)}function E(){let{cells:t,vertices:n,rivers:i}=pack,s=T();e(`lakeName`).textContent=s.name,e(`lakeSubtype`).value=s.subtype||`freshwater`,e(`lakeTags`).value=a.format(s.tags),e(`lakeArea`).textContent=`${v(d(s.area))} ${f()}`;let c=x(s.vertices.map(e=>n.p[e]));e(`lakeShoreLength`).textContent=`${v(c*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;let l=Array.from(t.i.filter(e=>t.f[e]===s.i)).map(e=>t.h[e]);e(`lakeElevation`).textContent=u(s.height),e(`lakeAverageDepth`).textContent=u(o(l)??0,!0),e(`lakeMaxDepth`).textContent=u(r(l)??0,!0),e(`lakeFlux`).textContent=String(s.flux),e(`lakeEvaporation`).textContent=String(s.evaporation);let p=s.inlets?.map(e=>i.find(t=>t.i===e)?.name),m=s.outlet?i.find(e=>e.i===s.outlet)?.name:`no`,h=e(`lakeInlets`);h.textContent=p?String(p.length):`no`,h.title=p?p.join(`, `):``,e(`lakeOutlet`).textContent=m??`no`}function D(){n.NameEditor.openPlace(`feature`,T().i,{owner:`lakeEditor`,onApply:t=>{e(`lakeName`).textContent=t}})}function O(){s.setSubtype(T().i,this.value)}var k=e=>e in l.defaults.lakes.groups,A=e=>pack.features.filter(t=>t?.type===`lake`&&t.group===e);function j(){let t=T().group,n=e(`lakeGroup`);n.options.length=0;for(let e of Object.keys(styles.lakes.groups))n.options.add(new Option(e,e,!1,e===t))}function M(){T().group=this.value,p.draw(`lakes`)}function N(){let t=e(`lakeGroupName`),n=e(`lakeGroup`);t.style.display===`none`?(t.style.display=`inline-block`,t.focus(),n.style.display=`none`):(t.style.display=`none`,n.style.display=`inline-block`)}function P(){if(!this.value){_(b(`Invalid group name`));return}let t=this.value.toLowerCase().replace(/ /g,`_`).replace(/[^\w\s]/gi,``);if(Object.hasOwn(styles.lakes.groups,t)){_(b(`Element with this name already exists. Provide a unique name`),!1,`error`);return}if(Number.isFinite(+t.charAt(0))){_(b(`Group name should start with a letter`),!1,`error`);return}let n=T(),r=n.group,i=styles.lakes.groups,a=e(`lakeGroup`);if(!k(r)&&A(r).length===1){let e=Object.entries(i);for(let[t]of e)delete i[t];for(let[n,a]of e)i[n===r?t:n]=a;a.selectedOptions[0].remove()}else i[t]=structuredClone(i[r]||i.freshwater);a.options.add(new Option(t,t,!1,!0)),n.group=t,p.draw(`lakes`),N(),e(`lakeGroupName`).value=``}function F(){let t=T().group;if(k(t)){_(b(`This is one of the default groups, it cannot be removed`),!1,`error`);return}let n=A(t).length;m.confirm({title:b(`Remove`),message:y(b(`Are you sure you want to remove the group?`),b(`All lakes of the group ({{lakes}}) will be turned into Freshwater`,{lakes:n})),confirm:b(`Remove`),onConfirm:()=>{for(let e of A(t))e.group=`freshwater`;delete styles.lakes.groups[t],p.draw(`lakes`),e(`lakeGroup`).selectedOptions[0].remove(),e(`lakeGroup`).value=`freshwater`}})}function I(){n.StyleEditor.open(`lakes`,T().group)}function L(){let e=T();e&&(a.set(e,this.value),this.value=a.format(e.tags))}function R(){n.NotesEditor.open({type:`feature`,id:T().i})}function z(){m.destroy(`lakeEditor`),S=null}var B={open:C};export{B as LakesEditor};