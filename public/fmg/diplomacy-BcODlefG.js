import{T as e,i as t}from"./node-utils-B_ltDMkX.js";import{W as n,bt as r}from"./options-model-5xFa6JmK.js";var i=`diplomacyMark`,a=0;function o(n){for(let i of pack.states){if(!i.i||i.removed)continue;let a=i.diplomacy?.[n],o=a&&r[a]?.color||`#4682b4`;t(`state${i.i}`)?.setAttribute(`fill`,o),t(`state-gap${i.i}`)?.setAttribute(`stroke`,o),t(`state-border${i.i}`)?.setAttribute(`stroke`,e(o).darker().hex())}s(n)}function s(e){if(e===a&&t(i))return;c(),a=e;let{cells:r}=pack,o=[];for(let t of r.i)r.state[t]===e&&o.push(t);let s=n(o,pack);s&&t(`debug`)?.insertAdjacentHTML(`beforeend`,`<g id="${i}" pointer-events="none" fill="none">
      <path d="${s}" stroke="#fff" stroke-width="3" stroke-opacity=".8" />
      <path d="${s}" stroke="#000" stroke-width="2" stroke-dasharray="8 6">
        <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="0.7s" repeatCount="indefinite" />
      </path>
    </g>`)}function c(){a=0,t(i)?.remove()}export{o as n,c as t};