import{Ar as e,Br as t,Fr as n,Gt as r,Ir as i,Lr as a,Mr as o,Nr as s,jr as c,zr as l}from"./options-model-5xFa6JmK.js";import{t as u}from"./dialog-BN3orRyU.js";import{s as d}from"./tooltips-i3Zr-sKu.js";import{_ as f,n as p,p as m,r as h}from"./index-B8E37wA2.js";import{n as g}from"./logger-mqc6L8RD.js";var _=n().int().min(0).optional(),v=n().min(0).max(1).optional(),y=t([n(),n()]),b=c(i({match:l(),replace:l()})).optional(),x=i({names:c(l()),mode:e([`chain`,`pick`]).optional(),length:y.optional()}),S=i({form:l().min(1),weight:_,position:e([`first`,`last`,`word`,`stem`]).optional(),short:l().optional(),class:l().optional(),hyphen:o().optional()}),C=i({match:l(),replace:l(),at:s(`join`).optional(),when:e([`long`,`foreign`]).optional(),chance:v,as:l().optional()}),w=i({classes:a(l(),l()).optional(),endings:a(l(),a(l(),l())).optional(),derive:i({stem:b,first:b}).optional()}),T=i({parts:l(),weight:_}),E=i({weight:_,female:v,templates:c(T).optional()}),D=i({id:l().regex(/^[\p{L}\p{N}-]+$/u),name:l().min(1),description:l().optional(),length:y,extends:l().optional(),places:x,waters:x.optional(),people:i({male:x.optional(),female:x.optional()}).optional(),rules:c(C).optional(),joining:c(l()).optional(),grammar:w.optional(),settled:v,caps:o().optional(),lexicon:a(l(),c(S)).optional(),patterns:a(l(),E).optional()});function O(e){return`[\n${e.map(e=>JSON.stringify(e)).join(`,
`)}\n]`}function k(e){let t=[],n=/^\s*[[{]/.test(e)?N(e):P(e,t);return t.length?F(t,n.length):n.length||d(p(h(`Cannot load a namesbase`),h(`Please check the data format`)),!1,`error`),n}function A(e,t){let n=[...t];return e.map(e=>{let t=n.includes(e.id)?r.uniqueId(e.name,n):e.id;return n.push(t),{...e,id:t}})}function j(e,t){let n=t?options.map.nameBases.filter(e=>r.isChanged(e)):options.map.nameBases,i=r.ids().filter(e=>!t||r.isBuiltIn(e));return[...n,...A(e,i)]}async function M(e){let t=e=>JSON.stringify(D.parse(e)),n=await Promise.all(e.map(({id:e})=>r.asShipped(e)));return e.filter((e,r)=>!n[r]||t(n[r])!==t(e))}function N(e){let t=f(e),{data:n=[]}=c(D).safeParse(Array.isArray(t)?t:[t]);return A(n,[])}function P(e,t){let n=[];return e.replace(/\r\n|\r/g,`
`).split(`
`).filter(Boolean).flatMap((e,i)=>{try{let[t,i,a,o,,s]=e.split(`|`);if(!t)throw Error(h(`Name is missing`));if(!s)throw Error(h(`Names are missing`));let c=r.uniqueId(t,n);return n.push(c),r.compose(c,t,[+i,+a],s.split(`,`),o)}catch(n){return t.push({id:i+1,line:e,error:n.message}),g.error(n),[]}})}function F(e,t){g.error(`Namesbase upload errors`,e);let n=e.map(({id:e,line:t,error:n})=>`<li style="padding:0.6em 0;border-top:1px solid #ddd;">
            <div>
              ${h(`Line {{number}}`,{number:e})}:
              <span style="color:#8b0000">${m(n)}.</span> ${h(`Data`)}:
            </div>
            <div style="margin-top:0.35em;font-family:var(--font-monospace,monospace);line-height:1.4;word-break:break-word;color:#333;">
              ${m(t)||`<i>${h(`empty line`)}</i>`}
            </div>
          </li>`).join(``);u.message({message:`<div>
        <p style="margin:0.75em;">
          <strong>${h(`File parsing error. Only {{added}} out of {{total}} namebases added.`,{added:t,total:t+e.length})}</strong>
          ${h(`Each namebase should be on its own line and follow the format: name|min|max|duplication|m|names. Parameters should be separated with the | character, and this character should not be used within the parameters. Another prohibited character is /. The most common issue is names and other parameters being on two separate lines.`)}
          <ul style="margin:0.5em;">
            <li><code>name</code>: ${h(`name of the base.`)}</li>
            <li><code>min</code>: ${h(`minimal recommended length of generated names. It should be a number.`)}</li>
            <li><code>max</code>: ${h(`maximal recommended length of generated names. It should be a number greater than minimal length.`)}</li>
            <li><code>duplication</code>: ${h(`characters that can be duplicated in generated names. For example lkd means names like “Kalla”, “Mikkor”, “Dalddur” are possible. This parameter can be empty.`)}</li>
            <li><code>m</code>: ${h(`unused parameter, populate with 0.`)}</li>
            <li><code>names</code>: ${h(`names data, separated with commas. It should contain at least 3 names to be valid.`)}</li>
          </ul>
        </p>
        <div>
          <ul style="margin:0;padding-left:1.5em;">
            ${n}
          </ul>
        </div>
      </div>`,title:h(`Parsing error`),width:`min(72vw, 68em)`,position:{my:`center center-4em`,at:`center`,of:`svg`},buttons:[{label:h(`Continue`)}]})}var I={format:O,parse:k,merge:j,withoutShipped:M};export{I as t};