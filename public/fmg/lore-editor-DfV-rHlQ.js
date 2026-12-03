import{$ as e,k as t,n,s as r}from"./options-model-5xFa6JmK.js";import{Y as i,g as a,m as o}from"./app-DRbdg5Qe.js";import{t as s}from"./dialog-BN3orRyU.js";import{r as c}from"./index-B8E37wA2.js";import{i as l,r as u}from"./node-utils-B_ltDMkX.js";var d=`loreEditor`,f=`
  <style>
    #${d} .le { display: grid; grid-template-columns: 1em 5.6em minmax(0, 1fr) 1.2em; gap: .3em; align-items: center; width: 23em; }
    #${d} .le > label[for="loreDescription"] { align-self: start; padding-top: .35em; }
    #${d} .le-era { display: flex; align-items: center; gap: .4em; min-width: 0; }
    #${d} .le-era > input:first-child { flex: 1; min-width: 0; }
    #${d} .le-era > input:last-child { flex: 0 0 3.4em; }
    #${d} input, #${d} textarea { width: 100%; box-sizing: border-box; font: inherit; }
    #${d} textarea { resize: vertical; }
    #${d} .le > i { cursor: pointer; justify-self: center; }
    #${d} .le > i[data-locked] { font-size: .8em; color: #626573; }
  </style>

  <div class="le">
    <i data-locked="0" id="lock_mapName" class="icon-lock-open"></i>
    <label for="loreMapName">${c(`Map name`)}:</label>
    <input
      id="loreMapName"
      data-tip="${c(`Name of the map. Used to name the files it is downloaded as`)}"
      autocorrect="off"
      spellcheck="false"
      type="text"
    />
    <i data-tip="${c(`Generate a new map name`)}" id="loreMapNameRegenerate" class="icon-arrows-cw"></i>

    <i data-locked="0" id="lock_year" class="icon-lock-open"></i>
    <label for="loreYear">${c(`Year`)}:</label>
    <input
      id="loreYear"
      data-tip="${c(`Current year. Dates state history and battle reports`)}"
      type="number"
      step="1"
    />
    <span></span>

    <i data-locked="0" id="lock_era" data-ids="era,eraShort" class="icon-lock-open"></i>
    <label for="loreEra">${c(`Era`)}:</label>
    <span class="le-era" data-tip="${c(`Name of the era the current year belongs to, and its abbreviation`)}">
      <input id="loreEra" autocorrect="off" spellcheck="false" type="text" placeholder="${c(`Winter Era`)}" />
      <input id="loreEraShort" autocorrect="off" spellcheck="false" type="text" placeholder="${c(`WE`)}" />
    </span>
    <i data-tip="${c(`Generate a new era`)}" id="loreEraRegenerate" class="icon-arrows-cw"></i>

    <span></span>
    <label for="loreDescription">${c(`Description`)}:</label>
    <textarea
      id="loreDescription"
      rows="5"
      data-tip="${c(`Your own description of this world. Free text, carried in the map file`)}"
      placeholder="${c(`Describe the map, its age, its peoples – whatever the map should carry with it.`)}"
    ></textarea>
    <span></span>
  </div>
`;function p(){s.closeAll(`#loreEditor, .stable`),m(),s.open(d,{title:c(`Setup Lore`),width:`auto`,minWidth:340,position:{my:`right top`,at:`right-10 top+10`,of:`svg`}})}function m(){s.destroy(d),u(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${d}" class="dialog stable">${f}</div>`),g(),_(),a(u(d),h)}function h(e){let{name:t,calendar:n}=options.map.lore;if(e===`mapName`)return t;if(e===`year`)return n.year;if(e===`era`)return n.era;if(e===`eraShort`)return n.eraShort}function g(){let{name:e,description:t,calendar:n}=options.map.lore;u(`loreMapName`).value=e,u(`loreYear`).value=String(n.year),u(`loreEra`).value=n.era,u(`loreEraShort`).value=n.eraShort,u(`loreDescription`).value=t}function _(){u(d).addEventListener(`change`,v),u(`loreMapNameRegenerate`).addEventListener(`click`,y),u(`loreEraRegenerate`).addEventListener(`click`,b)}function v(e){let t=e.target,a=t.value,{lore:s}=options.map;switch(t.id){case`loreMapName`:if(!a.trim())return;i.rename(a),r.set(`mapName`,s.name);break;case`loreYear`:if(!a||Number.isNaN(+a))return;i.setYear(+a),r.set(`year`,s.calendar.year);break;case`loreEra`:if(!a.trim())return;i.setEra(a),r.set(`era`,s.calendar.era),r.set(`eraShort`,s.calendar.eraShort),u(`loreEraShort`).value=s.calendar.eraShort;break;case`loreEraShort`:if(!a.trim())return;i.setEra(s.calendar.era,a),r.set(`eraShort`,s.calendar.eraShort);break;case`loreDescription`:i.setDescription(a);break;default:return}n.save(),t.id!==`loreDescription`&&t.id!==`loreMapName`&&o()}function y(){r.clear(`mapName`),i.rename(t.mapName()),n.save(),g()}function b(){r.clear(`era`),r.clear(`eraShort`),i.setEra(e.getEra()),n.save(),g(),o()}function x(){l(d)&&g()}var S={open:p,refresh:x};export{S as LoreEditor};