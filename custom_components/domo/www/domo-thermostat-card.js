var No=Object.defineProperty;var Io=(i,t,e)=>t in i?No(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var d=(i,t,e)=>Io(i,typeof t!="symbol"?t+"":t,e);var Et="domo-thermostat-card",Yt="domo-thermostat-card-editor",qt=["climate","water_heater"],Be="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",Ve="ha-state-control-climate-temperature",Ye="ha-state-control-water_heater-temperature",Jt="Jolly",F="var(--state-climate-jolly-color, #ffd600)",X=["monday","tuesday","wednesday","thursday","friday","saturday","sunday","jolly"],Wt=[15,30,60],Gt=60,be=["auto","jolly","heat_cool","heat","cool","dry","fan_only","off"],Kt={auto:"mdi:thermostat-auto",jolly:"mdi:star-outline",heat_cool:"mdi:sun-snowflake-variant",heat:"mdi:fire",cool:"mdi:snowflake",dry:"mdi:water-percent",fan_only:"mdi:fan",off:"mdi:power"},St="domo-thermostat-minimal-card",Zt="domo-thermostat-minimal-card-editor",qe=.1656,Je={auto:"Auto",jolly:"Jolly",heat:"Man",cool:"Man",off:"Off"},Xt={auto:"mdi:fan-auto",low:"mdi:fan-speed-1",medium:"mdi:fan-speed-2",high:"mdi:fan-speed-3"},We=["off","fan_only","dry","cool","heat","heat_cool","auto"];var Qt=globalThis,te=Qt.ShadowRoot&&(Qt.ShadyCSS===void 0||Qt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xe=Symbol(),Ge=new WeakMap,At=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(te&&t===void 0){let o=e!==void 0&&e.length===1;o&&(t=Ge.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Ge.set(e,t))}return t}toString(){return this.cssText}},Ke=i=>new At(typeof i=="string"?i:i+"",void 0,xe),_=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((o,s,r)=>o+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+i[r+1],i[0]);return new At(e,i,xe)},Ze=(i,t)=>{if(te)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let o=document.createElement("style"),s=Qt.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=e.cssText,i.appendChild(o)}},$e=te?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let o of t.cssRules)e+=o.cssText;return Ke(e)})(i):i;var{is:Uo,defineProperty:jo,getOwnPropertyDescriptor:Ho,getOwnPropertyNames:Fo,getOwnPropertySymbols:Do,getPrototypeOf:Bo}=Object,P=globalThis,Xe=P.trustedTypes,Vo=Xe?Xe.emptyScript:"",Yo=P.reactiveElementPolyfillSupport,Ct=(i,t)=>i,we={toAttribute(i,t){switch(t){case Boolean:i=i?Vo:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},to=(i,t)=>!Uo(i,t),Qe={attribute:!0,type:String,converter:we,reflect:!1,useDefault:!1,hasChanged:to};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),P.litPropertyMetadata??(P.litPropertyMetadata=new WeakMap);var M=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Qe){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,e);s!==void 0&&jo(this.prototype,t,s)}}static getPropertyDescriptor(t,e,o){let{get:s,set:r}=Ho(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let n=s?.call(this);r?.call(this,a),this.requestUpdate(t,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Qe}static _$Ei(){if(this.hasOwnProperty(Ct("elementProperties")))return;let t=Bo(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ct("properties"))){let e=this.properties,o=[...Fo(e),...Do(e)];for(let s of o)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[o,s]of e)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[e,o]of this.elementProperties){let s=this._$Eu(e,o);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)e.unshift($e(s))}else t!==void 0&&e.push($e(t));return e}static _$Eu(t,e){let o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ze(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:we).toAttribute(e,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:we;this._$Em=s;let n=a.fromAttribute(e,r.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,o,s=!1,r){if(t!==void 0){let a=this.constructor;if(s===!1&&(r=this[t]),o??(o=a.getPropertyOptions(t)),!((o.hasChanged??to)(r,e)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:s,wrapped:r},a){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:a}=r,n=this[s];a!==!0||this._$AL.has(s)||n===void 0||this.C(s,void 0,r,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(e)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};M.elementStyles=[],M.shadowRootOptions={mode:"open"},M[Ct("elementProperties")]=new Map,M[Ct("finalized")]=new Map,Yo?.({ReactiveElement:M}),(P.reactiveElementVersions??(P.reactiveElementVersions=[])).push("2.1.2");var Ot=globalThis,eo=i=>i,ee=Ot.trustedTypes,oo=ee?ee.createPolicy("lit-html",{createHTML:i=>i}):void 0,lo="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,co="?"+L,qo=`<${co}>`,V=document,kt=()=>V.createComment(""),Mt=i=>i===null||typeof i!="object"&&typeof i!="function",ke=Array.isArray,Jo=i=>ke(i)||typeof i?.[Symbol.iterator]=="function",Ee=`[ 	
\f\r]`,Tt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,io=/-->/g,so=/>/g,D=RegExp(`>|${Ee}(?:([^\\s"'>=/]+)(${Ee}*=${Ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ro=/'/g,ao=/"/g,ho=/^(?:script|style|textarea|title)$/i,Me=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),c=Me(1),Ui=Me(2),ji=Me(3),C=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),no=new WeakMap,B=V.createTreeWalker(V,129);function po(i,t){if(!ke(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return oo!==void 0?oo.createHTML(t):t}var Wo=(i,t)=>{let e=i.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",a=Tt;for(let n=0;n<e;n++){let l=i[n],u,p,f=-1,w=0;for(;w<l.length&&(a.lastIndex=w,p=a.exec(l),p!==null);)w=a.lastIndex,a===Tt?p[1]==="!--"?a=io:p[1]!==void 0?a=so:p[2]!==void 0?(ho.test(p[2])&&(s=RegExp("</"+p[2],"g")),a=D):p[3]!==void 0&&(a=D):a===D?p[0]===">"?(a=s??Tt,f=-1):p[1]===void 0?f=-2:(f=a.lastIndex-p[2].length,u=p[1],a=p[3]===void 0?D:p[3]==='"'?ao:ro):a===ao||a===ro?a=D:a===io||a===so?a=Tt:(a=D,s=void 0);let A=a===D&&i[n+1].startsWith("/>")?" ":"";r+=a===Tt?l+qo:f>=0?(o.push(u),l.slice(0,f)+lo+l.slice(f)+L+A):l+L+(f===-2?n:A)}return[po(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Rt=class i{constructor({strings:t,_$litType$:e},o){let s;this.parts=[];let r=0,a=0,n=t.length-1,l=this.parts,[u,p]=Wo(t,e);if(this.el=i.createElement(u,o),B.currentNode=this.el.content,e===2||e===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(s=B.nextNode())!==null&&l.length<n;){if(s.nodeType===1){if(s.hasAttributes())for(let f of s.getAttributeNames())if(f.endsWith(lo)){let w=p[a++],A=s.getAttribute(f).split(L),j=/([.?@])?(.*)/.exec(w);l.push({type:1,index:r,name:j[2],strings:A,ctor:j[1]==="."?Ae:j[1]==="?"?Ce:j[1]==="@"?Te:tt}),s.removeAttribute(f)}else f.startsWith(L)&&(l.push({type:6,index:r}),s.removeAttribute(f));if(ho.test(s.tagName)){let f=s.textContent.split(L),w=f.length-1;if(w>0){s.textContent=ee?ee.emptyScript:"";for(let A=0;A<w;A++)s.append(f[A],kt()),B.nextNode(),l.push({type:2,index:++r});s.append(f[w],kt())}}}else if(s.nodeType===8)if(s.data===co)l.push({type:2,index:r});else{let f=-1;for(;(f=s.data.indexOf(L,f+1))!==-1;)l.push({type:7,index:r}),f+=L.length-1}r++}}static createElement(t,e){let o=V.createElement("template");return o.innerHTML=t,o}};function Q(i,t,e=i,o){if(t===C)return t;let s=o!==void 0?e._$Co?.[o]:e._$Cl,r=Mt(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(i),s._$AT(i,e,o)),o!==void 0?(e._$Co??(e._$Co=[]))[o]=s:e._$Cl=s),s!==void 0&&(t=Q(i,s._$AS(i,t.values),s,o)),t}var Se=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:o}=this._$AD,s=(t?.creationScope??V).importNode(e,!0);B.currentNode=s;let r=B.nextNode(),a=0,n=0,l=o[0];for(;l!==void 0;){if(a===l.index){let u;l.type===2?u=new Pt(r,r.nextSibling,this,t):l.type===1?u=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(u=new Oe(r,this,t)),this._$AV.push(u),l=o[++n]}a!==l?.index&&(r=B.nextNode(),a++)}return B.currentNode=V,s}p(t){let e=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}},Pt=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),Mt(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Jo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&Mt(this._$AH)?this._$AA.nextSibling.data=t:this.T(V.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Rt.createElement(po(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new Se(s,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=no.get(t.strings);return e===void 0&&no.set(t.strings,e=new Rt(t)),e}k(t){ke(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,o,s=0;for(let r of t)s===e.length?e.push(o=new i(this.O(kt()),this.O(kt()),this,this.options)):o=e[s],o._$AI(r),s++;s<e.length&&(this._$AR(o&&o._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let o=eo(t).nextSibling;eo(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},tt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,s,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(t,e=this,o,s){let r=this.strings,a=!1;if(r===void 0)t=Q(this,t,e,0),a=!Mt(t)||t!==this._$AH&&t!==C,a&&(this._$AH=t);else{let n=t,l,u;for(t=r[0],l=0;l<r.length-1;l++)u=Q(this,n[o+l],e,l),u===C&&(u=this._$AH[l]),a||(a=!Mt(u)||u!==this._$AH[l]),u===h?t=h:t!==h&&(t+=(u??"")+r[l+1]),this._$AH[l]=u}a&&!s&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ae=class extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},Ce=class extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},Te=class extends tt{constructor(t,e,o,s,r){super(t,e,o,s,r),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??h)===C)return;let o=this._$AH,s=t===h&&o!==h||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==h&&(o===h||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Oe=class{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}};var Go=Ot.litHtmlPolyfillSupport;Go?.(Rt,Pt),(Ot.litHtmlVersions??(Ot.litHtmlVersions=[])).push("3.3.3");var uo=(i,t,e)=>{let o=e?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=e?.renderBefore??null;o._$litPart$=s=new Pt(t.insertBefore(kt(),r),r,void 0,e??{})}return s._$AI(i),s};var Lt=globalThis,g=class extends M{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=uo(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};g._$litElement$=!0,g.finalized=!0,Lt.litElementHydrateSupport?.({LitElement:g});var Ko=Lt.litElementPolyfillSupport;Ko?.({LitElement:g});(Lt.litElementVersions??(Lt.litElementVersions=[])).push("4.2.2");var ot=i=>i.split(".")[0];function v(i,t,e={}){i.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}function it(i,t,e){if(typeof i.formatEntityName=="function")try{return i.formatEntityName(t,e)}catch{}return typeof e=="string"&&e?e:t.attributes.friendly_name??t.entity_id}function mo(i){let t=ot(i.entity_id);return i.state==="unavailable"?"var(--state-unavailable-color)":i.state==="unknown"?"var(--state-unknown-color)":i.state==="off"?`var(--state-${t}-off-color, var(--state-inactive-color))`:`var(--state-${t}-${i.state}-color, var(--state-${t}-active-color, var(--state-active-color)))`}function oe(i,t){return i.localize("ui.panel.lovelace.warning.entity_not_found",{entity:t||"[empty]"})}function ie(i,t,e){if((i.__appliedThemeVars||[]).forEach(u=>i.style.removeProperty(u)),i.__appliedThemeVars=[],!e||e==="default"||!t?.themes?.[e])return;let s=t.themes[e],r=t.darkMode,{modes:a,...n}=s,l={...n,...a?a[r?"dark":"light"]:{}};Object.entries(l).forEach(([u,p])=>{let f=`--${u}`;i.style.setProperty(f,String(p)),i.__appliedThemeVars.push(f)})}async function zt(i){let t=["ha-card","ha-icon-button","hui-card-features",Ve,Ye],e=()=>t.filter(s=>!customElements.get(s));if(!e().length)return;try{(await window.loadCardHelpers?.())?.createCardElement({type:"thermostat",entity:i})}catch{}let o=new Promise(s=>setTimeout(s,5e3));await Promise.race([Promise.all(e().map(s=>customElements.whenDefined(s))),o])}async function go(){if(customElements.get("hui-card-features-editor"))return;try{let t=await window.loadCardHelpers?.();customElements.get("hui-thermostat-card")||t?.createCardElement({type:"thermostat",entity:""});let e=new Promise(o=>setTimeout(o,5e3));await Promise.race([customElements.whenDefined("hui-thermostat-card"),e]),await customElements.get("hui-thermostat-card")?.getConfigElement?.()}catch{}let i=new Promise(t=>setTimeout(t,5e3));await Promise.race([customElements.whenDefined("hui-card-features-editor"),i])}var et=null;function se(i,t){let e=i?.shadowRoot;if(!e||!("adoptedStyleSheets"in e))return;et||(et=new CSSStyleSheet,et.replaceSync(`ha-control-circular-slider{--control-circular-slider-color:${F} !important;--control-circular-slider-low-color:${F} !important;--control-circular-slider-high-color:${F} !important;--state-color:${F} !important;}`));let o=e.adoptedStyleSheets.includes(et);t&&!o?e.adoptedStyleSheets=[...e.adoptedStyleSheets,et]:!t&&o&&(e.adoptedStyleSheets=e.adoptedStyleSheets.filter(s=>s!==et))}function re(i,t,e){if(!i||!t||!e)return;let o=i.getBoundingClientRect(),s=t.getBoundingClientRect(),r=Math.max(0,s.width-16),a=s.top-o.top+8+r/2;e.style.left=`${s.left-o.left+s.width/2}px`,e.style.top=`${a-2*qe*r}px`}var _o={heating:"mdi:fire",cooling:"mdi:snowflake",drying:"mdi:water-percent",fan:"mdi:fan",idle:"mdi:clock-outline",off:"mdi:power",preheating:"mdi:heat-wave",defrosting:"mdi:snowflake-melt"},Re="var(--state-climate-heat-color, #ff8100)",Zo="var(--state-climate-cool-color, #2b9af9)",fo="var(--state-inactive-color, #9e9e9e)",Xo={heating:Re,preheating:Re,defrosting:Re,cooling:Zo,drying:"var(--state-climate-dry-color, #efbd07)",fan:"var(--state-climate-fan_only-color, #8ac24a)",idle:fo,off:fo},yo=i=>Xo[i]||null;var vo={it:{monday:"LUN",tuesday:"MAR",wednesday:"MER",thursday:"GIO",friday:"VEN",saturday:"SAB",sunday:"DOM",jolly:"JOLLY",copy:"Copia",copyTo:"Copia su",apply:"Applica",cancel:"Annulla",copyTitle:"Copia {day} su:",dayTitle:"Seleziona il giorno",save:"Salva",saveClose:"Salva e chiudi",closeNoSave:"Chiudi senza salvare",program:"Crono",zoomIn:"Ingrandisci",hour:"Ora",fan:"Fan",featureModes:"Modalit\xE0",featureFan:"Ventilatore",featureButtons:"Pulsanti modalit\xE0",featureFanModes:"Modalit\xE0 ventilatore climatico",featureTargetTemp:"Temperatura di destinazione",featureProgram:"Programmazione cronotermostato",showButton:"Mostra il pulsante {mode}",showJolly:"Mostra il pulsante Jolly",jollyLabel:"Jolly",curTemp:"Temperatura attuale",curHum:"Umidit\xE0 attuale",close:"Chiudi",history:"Storico",settings:"Impostazioni",more:"Altro",missing:"Aggiorna climate.py: mancano i dati del profilo"},en:{monday:"MON",tuesday:"TUE",wednesday:"WED",thursday:"THU",friday:"FRI",saturday:"SAT",sunday:"SUN",jolly:"JOLLY",copy:"Copy",copyTo:"Copy to",apply:"Apply",cancel:"Cancel",copyTitle:"Copy {day} to:",dayTitle:"Select day",save:"Save",saveClose:"Save and close",closeNoSave:"Close without saving",program:"Sched.",zoomIn:"Zoom",hour:"Hour",fan:"Fan",featureModes:"Mode",featureFan:"Fan",featureButtons:"Mode buttons",featureFanModes:"Climate fan modes",featureTargetTemp:"Target temperature",featureProgram:"Thermostat schedule",showButton:"Show the {mode} button",showJolly:"Show the Jolly button",jollyLabel:"Jolly",curTemp:"Current temperature",curHum:"Current humidity",close:"Close",history:"History",settings:"Settings",more:"More",missing:"Update climate.py: profile data missing"},de:{monday:"MO",tuesday:"DI",wednesday:"MI",thursday:"DO",friday:"FR",saturday:"SA",sunday:"SO",jolly:"JOLLY",copy:"Kopieren",copyTo:"Kopieren auf",apply:"\xDCbernehmen",cancel:"Abbrechen",copyTitle:"{day} kopieren auf:",dayTitle:"Tag w\xE4hlen",save:"Speichern",saveClose:"Speichern und schlie\xDFen",closeNoSave:"Schlie\xDFen ohne Speichern",program:"Zeitpl.",zoomIn:"Vergr\xF6\xDFern",hour:"Stunde",fan:"L\xFCfter",featureModes:"Modus",featureFan:"Ventilator",featureButtons:"Modus-Tasten",featureFanModes:"Klima-L\xFCftermodi",featureTargetTemp:"Zieltemperatur",featureProgram:"Thermostat-Zeitplan",showButton:"Taste {mode} anzeigen",showJolly:"Jolly-Taste anzeigen",jollyLabel:"Jolly",curTemp:"Aktuelle Temperatur",curHum:"Aktuelle Luftfeuchtigkeit",close:"Schlie\xDFen",history:"Verlauf",settings:"Einstellungen",more:"Mehr",missing:"climate.py aktualisieren: Profildaten fehlen"},es:{monday:"LUN",tuesday:"MAR",wednesday:"MI\xC9",thursday:"JUE",friday:"VIE",saturday:"S\xC1B",sunday:"DOM",jolly:"JOLLY",copy:"Copiar",copyTo:"Copiar en",apply:"Aplicar",cancel:"Cancelar",copyTitle:"Copiar {day} en:",dayTitle:"Elegir d\xEDa",save:"Guardar",saveClose:"Guardar y cerrar",closeNoSave:"Cerrar sin guardar",program:"Prog.",zoomIn:"Ampliar",hour:"Hora",fan:"Ventilador",featureModes:"Modo",featureFan:"Ventilador",featureButtons:"Botones de modo",featureFanModes:"Modos de ventilador del clima",featureTargetTemp:"Temperatura objetivo",featureProgram:"Programaci\xF3n del cronotermostato",showButton:"Mostrar el bot\xF3n {mode}",showJolly:"Mostrar el bot\xF3n Jolly",jollyLabel:"Jolly",curTemp:"Temperatura actual",curHum:"Humedad actual",close:"Cerrar",history:"Historial",settings:"Ajustes",more:"M\xE1s",missing:"Actualiza climate.py: faltan los datos del perfil"},fr:{monday:"LUN",tuesday:"MAR",wednesday:"MER",thursday:"JEU",friday:"VEN",saturday:"SAM",sunday:"DIM",jolly:"JOLLY",copy:"Copier",copyTo:"Copier vers",apply:"Appliquer",cancel:"Annuler",copyTitle:"Copier {day} vers :",dayTitle:"Choisir le jour",save:"Enregistrer",saveClose:"Enregistrer et fermer",closeNoSave:"Fermer sans enregistrer",program:"Prog.",zoomIn:"Agrandir",hour:"Heure",fan:"Ventilateur",featureModes:"Mode",featureFan:"Ventilateur",featureButtons:"Boutons de mode",featureFanModes:"Modes de ventilateur du climatiseur",featureTargetTemp:"Temp\xE9rature cible",featureProgram:"Programmation du chronothermostat",showButton:"Afficher le bouton {mode}",showJolly:"Afficher le bouton Jolly",jollyLabel:"Jolly",curTemp:"Temp\xE9rature actuelle",curHum:"Humidit\xE9 actuelle",close:"Fermer",history:"Historique",settings:"Param\xE8tres",more:"Plus",missing:"Mettez \xE0 jour climate.py : donn\xE9es du profil manquantes"},ru:{monday:"\u041F\u041D",tuesday:"\u0412\u0422",wednesday:"\u0421\u0420",thursday:"\u0427\u0422",friday:"\u041F\u0422",saturday:"\u0421\u0411",sunday:"\u0412\u0421",jolly:"JOLLY",copy:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",copyTo:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0430",apply:"\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C",cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",copyTitle:"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C {day} \u043D\u0430:",dayTitle:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u043D\u044C",save:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",saveClose:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044C",closeNoSave:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u0435\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F",program:"\u041F\u0440\u043E\u0433\u0440.",zoomIn:"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",hour:"\u0427\u0430\u0441",fan:"\u0412\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440",featureModes:"\u0420\u0435\u0436\u0438\u043C",featureFan:"\u0412\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440",featureButtons:"\u041A\u043D\u043E\u043F\u043A\u0438 \u0440\u0435\u0436\u0438\u043C\u043E\u0432",featureFanModes:"\u0420\u0435\u0436\u0438\u043C\u044B \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440\u0430 \u043A\u043B\u0438\u043C\u0430\u0442\u0430",featureTargetTemp:"\u0426\u0435\u043B\u0435\u0432\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",featureProgram:"\u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0442\u0435\u0440\u043C\u043E\u0441\u0442\u0430\u0442\u0430",showButton:"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0443 \xAB{mode}\xBB",showJolly:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0443 Jolly",jollyLabel:"Jolly",curTemp:"\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",curHum:"\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u044C",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",history:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F",settings:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",more:"\u0415\u0449\u0451",missing:"\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 climate.py: \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0444\u0438\u043B\u044F"}},bo=i=>{let t=String(i?.language||"it").toLowerCase().split(/[-_]/)[0];return vo[t]?t:"en"},m=(i,t)=>vo[bo(i)][t]??t,Qo={low:"Basso",medium:"Medio",high:"Alto"},ae=(i,t)=>bo(i)==="it"?Qo[t]:void 0;var st=i=>i.attributes.preset_mode===Jt||i.attributes.mode==="jolly",Pe=i=>(i.attributes.preset_modes||[]).includes(Jt);var S=i=>st(i)?"jolly":i.state;function ti(i,t,e){if(e==="jolly")return m(i,"jollyLabel");let o=i.formatEntityState?.(t,e);return o||e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g," ")}function ne(i,t,e,o=!1){let s=e?.hvac_modes,r=(t.attributes.hvac_modes||[]).filter(n=>!s||s.includes(n));Pe(t)&&(!s||s.includes("jolly"))&&(r=[...r,"jolly"]);let a=n=>{let l=be.indexOf(n);return l===-1?be.length:l};return r.sort((n,l)=>a(n)-a(l)).map(n=>({value:n,label:o&&Je[n]||ti(i,t,n),icon:Kt[n]||"mdi:thermostat"}))}function rt(i,t){return t==="jolly"?["climate","set_preset_mode",{entity_id:i,preset_mode:Jt}]:["climate","set_hvac_mode",{entity_id:i,hvac_mode:t}]}var le=72,y=[256,256,328,400,472],ei=228,at=_`
  :host {
    --season: var(--state-climate-auto-color, #4caf50);
  }
  :host {
    --lvl1: color-mix(in srgb, var(--season) 50%, transparent);
    --lvl2: var(--lvl1);
    --lvl3: var(--lvl1);
  }
`,xo=1.5,nt={1:"1",2:"3",3:"5"},oi={1:1,2:1,3:2,4:2,5:3},Y=3.75,$=(i,t)=>{let e=t*Math.PI/180;return[i*Math.sin(e),-i*Math.cos(e)]},b=i=>i.toFixed(2),q=(i,t,e,o)=>{let[s,r]=$(t,e),[a,n]=$(t,o),[l,u]=$(i,o),[p,f]=$(i,e),w=o-e>180?1:0;return`M${b(s)} ${b(r)}A${t} ${t} 0 ${w} 1 ${b(a)} ${b(n)}L${b(l)} ${b(u)}A${i} ${i} 0 ${w} 0 ${b(p)} ${b(f)}Z`},ze=i=>oi[i]||1,$o=i=>typeof i=="string"&&i.length===96,wo=(()=>{let i="";for(let t=0;t<24;t++){let[e,o]=$(ei,t*15);i+=`<text x="${b(e)}" y="${b(o)}">${t}</text>`}return i})(),Le=Math.PI/180,ii=(i,t,e)=>{let o=(t-i)/2,s=Math.sin(e*Le/2),r=i*s/(1-s),a=(i+t)/2*e*Le/2;return Math.max(0,Math.min(o,a,r*.98))},Nt=(i,t,e,o,s=!0,r=!0)=>{let a=ii(i,t,o-e),n=s?a:0,l=r?a:0,u=(H,k,ve)=>Math.asin(k/(ve?H-k:H+k))/Le,p=(H,k,ve)=>{let De=ve?H-k:H+k;return Math.sqrt(De*De-k*k)},f=(H,k)=>$(H,k).map(b).join(" "),w=e+(n>0?u(t,n,!0):0),A=o-(l>0?u(t,l,!0):0),j=e+(n>0?u(i,n,!1):0),Fe=o-(l>0?u(i,l,!1):0),Z=n>0?`M${f(p(t,n,!0),e)}A${b(n)} ${b(n)} 0 0 1 ${f(t,w)}`:`M${f(t,e)}`;return Z+=`A${t} ${t} 0 ${A-w>180?1:0} 1 ${f(t,A)}`,l>0?Z+=`A${b(l)} ${b(l)} 0 0 1 ${f(p(t,l,!0),o)}L${f(p(i,l,!1),o)}A${b(l)} ${b(l)} 0 0 1 ${f(i,Fe)}`:Z+=`L${f(i,o)}`,Z+=`A${i} ${i} 0 ${Fe-j>180?1:0} 0 ${f(i,j)}`,n>0&&(Z+=`A${b(n)} ${b(n)} 0 0 1 ${f(p(i,n,!1),e)}`),`${Z}Z`},Eo=i=>{let t=i.length,e=i.map(ze),o=-1;for(let a=0;a<t;a++)if(e[a]!==e[(a+t-1)%t]){o=a;break}if(o<0)return[{lvl:e[0],start:0,len:t,full:!0}];let s=[],r=null;for(let a=0;a<t;a++){let n=(o+a)%t;r&&r.lvl===e[n]?r.len++:(r={lvl:e[n],start:n,len:1},s.push(r))}return s};var ce=_`
  :host {
    display: block;
    width: 100%;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .row {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    height: var(--feature-height, 42px);
    padding: 0 12px;
    border-radius: var(--feature-border-radius, 12px);
    background: none;
    overflow: hidden;
    text-align: start;
    color: var(--primary-text-color);
    line-height: var(--ha-line-height-condensed, 1.2);
  }
  .row::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  .row:hover::before {
    opacity: 0.28;
  }
  .row:active::before {
    opacity: 0.36;
  }
  .row > * {
    position: relative;
  }
  .row.center {
    justify-content: center;
    text-align: center;
  }
  .row.center .text {
    align-items: center;
  }
  .row.center .text {
    flex: none;
  }
  ha-icon {
    --mdc-icon-size: 24px;
    flex: none;
    color: var(--secondary-text-color);
  }
  .text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    flex: 1 1 auto;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .label {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-normal, 400);
    color: var(--secondary-text-color);
  }
`;var lt=class extends g{constructor(){super(),this.lines=[],this.center=!1}render(){return c`<button class="row ${this.center?"center":""}">
      ${this.icon?c`<ha-icon .icon=${this.icon}></ha-icon>`:h}
      ${this.lines.length?c`<span class="text" style=${this.center?"flex:none":""}>
            ${this.lines.map((t,e)=>c`<span class=${this.labelFirst&&e===0?"label":""}>${t}</span>`)}
          </span>`:h}
    </button>`}};d(lt,"properties",{icon:{type:String},lines:{attribute:!1},center:{type:Boolean},disabled:{type:Boolean,reflect:!0},labelFirst:{type:Boolean,attribute:"label-first"}}),d(lt,"styles",[ce,_`
      :host([disabled]) {
        opacity: 0.4;
        pointer-events: none;
      }
    `]);var ct=class extends g{constructor(){super(),this.options=[]}get _current(){return this.options.find(t=>t.value===this.value)}_open(){if(this.disabled)return;let t=this.renderRoot.querySelector(".row"),e=this.renderRoot.querySelector(".menu"),o=t.getBoundingClientRect();e.style.minWidth=`${o.width}px`,e.style.left=`${o.left}px`,e.showPopover();let s=e.offsetHeight,r=window.innerHeight-o.bottom;e.style.top=r<s+8&&o.top>s+8?`${o.top-s-4}px`:`${o.bottom+4}px`}_pick(t){this.renderRoot.querySelector(".menu").hidePopover(),t!==this.value&&this.dispatchEvent(new CustomEvent("selected",{detail:{value:t}}))}render(){let t=this._current,e=this.caption??t?.label??this.value??"";return c`
      <button
        class="row ${this.compact?"center":""}"
        ?disabled=${this.disabled}
        aria-label=${this.label}
        @click=${this._open}
      >
        <ha-icon .icon=${t?.icon||"mdi:thermostat"}></ha-icon>
        ${this.iconOnly?h:c`<span class="text">
              ${this.compact?h:c`<span class="label">${this.label}</span>`}
              <span>${e}</span>
            </span>`}
        ${this.compact?h:c`<ha-icon class="arrow" icon="mdi:menu-down"></ha-icon>`}
      </button>
      <div class="menu" popover="auto">
        ${this.options.map(o=>c`<button
            class="opt ${o.value===this.value?"sel":""}"
            @click=${()=>this._pick(o.value)}
          >
            <ha-icon .icon=${o.icon}></ha-icon><span>${o.label}</span>
          </button>`)}
      </div>
    `}};d(ct,"properties",{label:{type:String},options:{attribute:!1},value:{type:String},disabled:{type:Boolean},compact:{type:Boolean},caption:{type:String},iconOnly:{type:Boolean,attribute:"icon-only"}}),d(ct,"styles",[ce,_`
      .arrow {
        margin-inline-start: auto;
      }
      .menu {
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 6px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
        border-radius: var(--feature-border-radius, 12px);
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: var(--ha-card-box-shadow, 0 6px 24px rgba(0, 0, 0, 0.35));
        max-height: 60vh;
        overflow: auto;
      }
      .menu:popover-open {
        display: flex;
        flex-direction: column;
      }
      .opt {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 8px;
        background: none;
        color: var(--primary-text-color);
        font-size: var(--ha-font-size-m, 14px);
        text-align: start;
      }
      .opt:hover {
        background: rgba(var(--rgb-primary-text-color, 127, 127, 127), 0.06);
      }
      .opt.sel {
        color: var(--primary-color);
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.14);
      }
      .opt.sel ha-icon {
        color: var(--primary-color);
      }
    `]);var dt=i=>({windowOpen:i?.attributes?.window_open===!0,absent:i?.attributes?.occupied===!1}),ht=class extends g{render(){return this.hidden=!this.windowOpen&&!this.absent,c`
      ${this.windowOpen?c`<ha-icon icon="mdi:window-open-variant"></ha-icon>`:h}
      ${this.absent?c`<ha-icon icon="mdi:motion-sensor-off"></ha-icon>`:h}
    `}};d(ht,"properties",{windowOpen:{type:Boolean,attribute:"window-open"},absent:{type:Boolean}}),d(ht,"styles",_`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--error-color, #db4437);
      pointer-events: none;
    }
    :host(.floating) {
      position: absolute;
      transform: translate(-50%, -50%);
    }
    :host([hidden]) {
      display: none;
    }
    ha-icon {
      --mdc-icon-size: 24px;
      display: flex;
    }
  `);var pt=class extends g{constructor(){super(),this._selected=new Set}_toggle(t){let e=new Set(this._selected);e.has(t)?e.delete(t):e.add(t),this._selected=e}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}render(){return c`<div class="panel">
      <div class="title">${m(this.hass,"copyTitle").replace("{day}",m(this.hass,this.day))}</div>
      <div class="chips">
        ${X.filter(t=>t!==this.day).map(t=>c`<button
            class="chip ${this._selected.has(t)?"on":""}"
            @click=${()=>this._toggle(t)}
          >
            ${m(this.hass,t)}
          </button>`)}
      </div>
      <div class="btns">
        <button class="no" @click=${()=>this._fire("cancel")}>${m(this.hass,"cancel")}</button>
        <button class="ok" @click=${()=>this._fire("apply",[...this._selected])}>
          ${m(this.hass,"apply")}
        </button>
      </div>
    </div>`}};d(pt,"properties",{hass:{attribute:!1},day:{type:String},_selected:{state:!0}}),d(pt,"styles",_`
    :host {
      position: absolute;
      inset: 0;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.55);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .panel {
      width: 86%;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 16px;
      padding: 20px;
      box-sizing: border-box;
    }
    .title {
      font-size: 1.15rem;
      font-weight: 600;
      text-align: center;
      margin-bottom: 16px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
    }
    .chip {
      flex: 0 0 calc((100% - 30px) / 4);
      min-width: 0;
      padding: 9px 4px;
      border-radius: 24px;
      border: 2px solid transparent;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.2));
      font-weight: 700;
      text-align: center;
    }
    .chip.on {
      color: var(--primary-color);
      background-image: linear-gradient(rgba(var(--rgb-primary-color, 3, 169, 244), 0.14), rgba(var(--rgb-primary-color, 3, 169, 244), 0.14));
    }
    .btns {
      display: flex;
      gap: 12px;
      margin-top: 20px;
    }
    .btns button {
      flex: 1;
      padding: 11px;
      border-radius: 24px;
      font-weight: 700;
      color: var(--primary-color);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.14);
    }
  `);var he={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ft=i=>(...t)=>({_$litDirective$:i,values:t}),ut=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,o){this._$Ct=t,this._$AM=e,this._$Ci=o}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var J=class extends ut{constructor(t){if(super(t),this.it=h,t.type!==he.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===h||t==null)return this._t=void 0,this.it=t;if(t===C)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};J.directiveName="unsafeHTML",J.resultType=1;var Cs=ft(J);var It=class extends J{};It.directiveName="unsafeSVG",It.resultType=2;var x=ft(It);var si=2e3,ri=[1,2,3].map(i=>`<circle class="track" r="${(y[i]+y[i+1])/2}" stroke-width="${le}"/>`).join(""),ai=[2,3].map(i=>`<circle class="sep" r="${y[i]}"/>`).join(""),ni=(()=>{let i="";for(let t=0;t<24;t++){let[e,o]=$(y[1],t*15),[s,r]=$(y[4],t*15);i+=`<line x1="${e.toFixed(2)}" y1="${o.toFixed(2)}" x2="${s.toFixed(2)}" y2="${r.toFixed(2)}"/>`}return i})(),li=(()=>{let i="";for(let t of[y[2],y[3]])for(let e=0;e<24;e++){let[o,s]=$(t,e*15);i+=`<circle cx="${o.toFixed(2)}" cy="${s.toFixed(2)}" r="${xo}"/>`}return i})(),mt=class extends g{constructor(){super(),this.profile="",this.stepMinutes=60,this.highlightHour=-1,this._spokes=!1,this._drag=null}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._spokesTimer)}_runs(){let t=this.stepMinutes/15,e=[...this.profile||"1".repeat(96)];if(this._drag)for(let[o,s]of this._drag.cells)for(let r=0;r<t;r++)e[o+r]=nt[s];return Eo(e)}_cellsSvg(t){let e="";for(let o of t){if(o.full){e+=`<circle class="full full${o.lvl}" r="${(y[o.lvl]+y[o.lvl+1])/2}" stroke-width="${le}"/>`;continue}let s=Nt(y[o.lvl],y[o.lvl+1],o.start*Y,(o.start+o.len)*Y);e+=`<path class="run${o.lvl}" d="${s}"/>`}return e}_darkSvg(t){let e=this.highlightHour;if(!(e>=0&&e<24))return"";let o="";for(let s of t)s.full?o+=`<circle r="${(y[s.lvl]+y[s.lvl+1])/2}" stroke-width="${le}"/>`:o+=`<path d="${Nt(y[s.lvl],y[s.lvl+1],s.start*Y,(s.start+s.len)*Y)}"/>`;return`<defs><clipPath id="nowclip"><path d="${q(y[1],y[4],e*15,(e+1)*15)}"/></clipPath></defs><g class="dk" clip-path="url(#nowclip)">${o}</g>`}_tlabelsSvg(){return[1,2,3].map(t=>`<text x="0" y="${(-(y[t]+y[t+1])/2).toFixed(2)}">T${t}</text>`).join("")}_previewSvg(){if(!this._drag)return"";let t=this.stepMinutes/15,e="";for(let[o,s]of this._drag.cells)e+=`<path class="hl-light" d="${q(y[s],y[s+1],o*Y,(o+t)*Y)}"/>`;return e}_nowSvg(){let t=this.highlightHour;return t>=0&&t<24?`<path class="now" d="${q(y[1],y[4],t*15,(t+1)*15)}"/>`:""}_pos(t){let e=this.renderRoot.querySelector(".ringsvg").getBoundingClientRect(),o=1080/e.width,s=(t.clientX-e.left)*o-540,r=(t.clientY-e.top)*o-540,a=Math.atan2(s,-r)*180/Math.PI;return a<0&&(a+=360),{r:Math.hypot(s,r),a}}_onDown(t){if(this.locked)return;let e=this._pos(t);if(!(e.r<y[1]||e.r>y[4]+25)){t.preventDefault();try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this._drag={cells:new Map,id:t.pointerId},clearTimeout(this._spokesTimer),this._spokes=!0,this._paint(e)}}_onMove(t){if(!this._drag||t.pointerId!==this._drag.id)return;let e=this._pos(t);e.r<y[1]||this._paint(e)}_paint(t){let e=t.r<y[2]?1:t.r<y[3]?2:3,o=this.stepMinutes/15,s=Math.min(Math.floor(t.a*4/this.stepMinutes)*o,96-o);this._drag.cells.get(s)!==e&&(this._drag.cells.set(s,e),this.requestUpdate())}_onUp(t){let e=this._drag;if(!e||t.pointerId!==e.id)return;this._drag=null,clearTimeout(this._spokesTimer),this._spokesTimer=setTimeout(()=>this._spokes=!1,si);try{t.currentTarget.releasePointerCapture(t.pointerId)}catch{}if(!this.profile||!e.cells.size)return;let o=this.stepMinutes/15,s=[...this.profile];for(let[a,n]of e.cells)for(let l=0;l<o;l++)s[a+l]=nt[n];let r=s.join("");r!==this.profile&&this.dispatchEvent(new CustomEvent("profile-change",{detail:{profile:r}}))}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}render(){let t=this._runs();return c`
      ${this.action?c`<div class="glow"></div>`:h}
      <svg
        class="ringsvg"
        viewBox="-540 -540 1080 1080"
        @pointerdown=${this._onDown}
        @pointermove=${this._onMove}
        @pointerup=${this._onUp}
        @pointercancel=${this._onUp}
      >
        <circle class="hit" r=${y[4]+25}></circle>
        <g class="tracks">${x(ri)}</g>
        ${x(this._nowSvg())}
        <g class="cells">${x(this._cellsSvg(t))}</g>
        ${x(this._darkSvg(t))}
        <g class="seps">${x(ai)}</g>
        <g class="spokes ${this._spokes?"on":""}">${x(ni)}</g>
        <g class="dots">${x(li)}</g>
        ${x(this._previewSvg())}
        <g class="tl">${x(this._tlabelsSvg())}</g>
        <g class="labels">${x(wo)}</g>
      </svg>
      ${this.warning?c`<div class="warn">${this.warning}</div>`:h}
      <div class="center">
        ${this.action&&this.actionLabel?c`<span class="actlbl">${this.actionLabel}</span>`:h}
        <button class="daybtn" @click=${()=>this._fire("day-open")}>
          <span class="daylbl">${this.dayLabel}</span>
        </button>
      </div>
    `}};d(mt,"properties",{profile:{type:String},stepMinutes:{type:Number,attribute:"step-minutes"},dayLabel:{type:String,attribute:"day-label"},season:{type:String,reflect:!0},action:{type:String,reflect:!0},actionLabel:{type:String,attribute:"action-label"},warning:{type:String},locked:{type:Boolean},highlightHour:{type:Number,attribute:"highlight-hour"},_drag:{state:!0},_spokes:{state:!0}}),d(mt,"styles",[at,_`
    :host {
      display: block;
      position: relative;
      width: var(--dial-size, 100%);
      height: var(--dial-size, 100%);
      color: var(--primary-text-color);
      font-family: inherit;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      --u: calc(var(--dial-size, 1080px) / 1080);
    }
    svg {
      display: block;
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .ringsvg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      touch-action: none;
      font-family: inherit;
      pointer-events: none;
    }
    .hit {
      fill: transparent;
      pointer-events: all;
    }
    .track {
      fill: none;
      stroke: var(--disabled-color, #888);
      stroke-opacity: 0.3;
    }
    .sep {
      fill: none;
      stroke: var(--card-background-color, #1c1c1c);
      stroke-width: 3;
    }
    .spokes {
      opacity: 0;
      transition: opacity 180ms ease-in-out;
    }
    .spokes.on {
      opacity: 1;
    }
    .spokes line {
      stroke: var(--card-background-color, #1c1c1c);
      stroke-width: 3;
    }
    .run1 {
      fill: var(--lvl1);
    }
    .run2 {
      fill: var(--lvl2);
    }
    .run3 {
      fill: var(--lvl3);
    }
    .full {
      fill: none;
    }
    .full1 {
      stroke: var(--lvl1);
    }
    .full2 {
      stroke: var(--lvl2);
    }
    .full3 {
      stroke: var(--lvl3);
    }
    /* Ora attuale: ombreggiatura neutra; con riscaldamento o raffrescamento in corso prende
       la tinta arancione o azzurra della ghiera ufficiale. */
    :host([action="heat"]) {
      --now-tint: var(--state-climate-heat-color, #ff8100);
      --now-opacity: 0.14;
    }
    :host([action="cool"]) {
      --now-tint: var(--state-climate-cool-color, #2b9af9);
      --now-opacity: 0.14;
    }
    .now {
      fill: var(--now-tint, var(--primary-text-color));
      fill-opacity: var(--now-opacity, 0.12);
      stroke: none;
    }
    .hl-light {
      fill: var(--primary-text-color);
      fill-opacity: 0.18;
    }
    /* Ora attuale: le barre colorate di quell'ora vengono scurite un poco. */
    .dk path {
      fill: #000;
      fill-opacity: 0.16;
    }
    .dk circle {
      fill: none;
      stroke: #000;
      stroke-opacity: 0.16;
    }
    .dots circle {
      fill: var(--primary-text-color);
      fill-opacity: 0.5;
    }
    .tl text {
      font-size: 34px;
      font-weight: 700;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .tl text {
      fill: var(--primary-text-color);
    }
    .labels text {
      fill: var(--secondary-text-color);
      font-size: 31px;
      font-weight: 600;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .warn {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      transform: translateY(calc(var(--u) * 150));
      text-align: center;
      font-size: calc(var(--u) * 30);
      color: var(--warning-color, #ffb74d);
      padding: 0 calc(var(--u) * 200);
      pointer-events: none;
    }
    .center {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: calc(var(--u) * 400);
      text-align: center;
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .center > * {
      pointer-events: auto;
    }
    /* Alone al centro: stessa sfumatura della ghiera ufficiale (radial-gradient 50% 50%, dal colore
       pieno al centro a trasparente ai bordi), grande come lo slider nativo (il quadrante è 1,121 volte
       più largo dello slider). Compare solo con riscaldamento o raffrescamento in corso. */
    :host([action="heat"]) {
      --glow-color: rgb(255, 111, 34);
    }
    :host([action="cool"]) {
      --glow-color: var(--state-climate-cool-color, #2b9af9);
    }
    .glow {
      position: absolute;
      left: 50%;
      top: 50%;
      width: calc(var(--dial-size, 1080px) / 1.1212);
      height: calc(var(--dial-size, 1080px) / 1.1212);
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(50% 50%, var(--glow-color) 0%, transparent 100%);
      opacity: var(--glow-opacity, 0.15);
      pointer-events: none;
    }
    .center {
      flex-direction: column;
      align-items: center;
      gap: calc(var(--u) * 6);
    }
    .actlbl {
      font-size: calc(var(--u) * 40);
      font-weight: 500;
      line-height: calc(var(--u) * 50);
      color: var(--now-tint, var(--secondary-text-color));
      white-space: nowrap;
      pointer-events: none;
    }
    .daybtn {
      padding: calc(var(--u) * 10) calc(var(--u) * 30);
      border-radius: 12px;
      position: relative;
      overflow: hidden;
    }
    .daybtn::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--disabled-color, rgba(127, 127, 127, 0.5));
      opacity: 0.2;
      transition: opacity 180ms ease-in-out;
    }
    .daybtn:hover::before {
      opacity: 0.28;
    }
    .daylbl {
      position: relative;
      display: block;
      font-size: calc(var(--u) * 60);
      font-weight: 800;
      line-height: calc(var(--u) * 80);
      white-space: nowrap;
    }
  `]);var ci=1080,de=994,jt=360,hi=(de-jt)/3,E=30,z=4,W=E*2/z,T=i=>jt+hi*i,O=i=>i.toFixed(2),Ut=i=>String(i).padStart(2,"0"),di=(i,t,e)=>{let[o,s]=$(i,t),[r,a]=$(i,e);return`M${O(o)} ${O(s)}A${i} ${i} 0 0 1 ${O(r)} ${O(a)}`},pi=[1,2,3].map(i=>`<path class="track" d="${q(T(i-1),T(i),-E,E)}"/>`).join(""),ui=[1,2].map(i=>`<path d="${di(T(i),-E,E)}"/>`).join(""),fi=(()=>{let i="";for(let t=1;t<z;t++){let e=-E+t*W,[o,s]=$(jt,e),[r,a]=$(de,e);i+=`<line x1="${O(o)}" y1="${O(s)}" x2="${O(r)}" y2="${O(a)}"/>`}return i})(),gt=class extends g{constructor(){super(),this.profile="",this.hour=0,this._drag=null}_qOf(t){return this.hour*4+t}_cellsSvg(){let t=[...this.profile||"1".repeat(96)],e="";if(this._drag)for(let[a,n]of this._drag.cells){t[a]=nt[n];let l=-E+(a-this.hour*4)*W;e+=`<path class="hl-light" d="${q(T(n-1),T(n),l,l+W)}"/>`}let o=t.map(ze),s=this.hour*4,r="";for(let a=1;a<=3;a++){let n=0;for(;n<z;){if(o[s+n]!==a){n++;continue}let l=n;for(;l+1<z&&o[s+l+1]===a;)l++;let u=n===0&&o[(s-1+96)%96]===a,p=l===z-1&&o[(s+z)%96]===a,f=Nt(T(a-1),T(a),-E+n*W,-E+(l+1)*W,!u,!p);r+=`<path class="run${a}" d="${f}"/>`,n=l+1}}return r+e}_tlabelsSvg(){return[1,2,3].map(t=>`<text x="0" y="${O(-(T(t-1)+T(t))/2)}">T${t}</text>`).join("")}_timesSvg(){let t="";for(let e=0;e<=z;e++){let o=-E+e*W,[s,r]=$((de+ci)/2,o),a=this.hour*60+e*15,n=e===0?"start":e===z?"end":"middle";t+=`<text x="${O(s)}" y="${O(r)}" text-anchor="${n}">${Ut(Math.floor(a/60)%24)}:${Ut(a%60)}</text>`}return t}_pos(t){let e=this.renderRoot.querySelector("svg").getBoundingClientRect(),o=1080/e.width,s=(t.clientX-e.left)*o-540,r=(t.clientY-e.top)*o-1080;return{r:Math.hypot(s,r),a:Math.atan2(s,-r)*180/Math.PI}}_onDown(t){let e=this._pos(t);if(!(e.r<jt||e.r>de+20||Math.abs(e.a)>E)){t.preventDefault();try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}this._drag={cells:new Map,id:t.pointerId},this._paint(e)}}_onMove(t){if(!this._drag||t.pointerId!==this._drag.id)return;let e=this._pos(t);e.r<jt||this._paint(e)}_paint(t){let e=t.r<T(1)?1:t.r<T(2)?2:3,o=Math.max(-E,Math.min(E-.001,t.a)),s=Math.floor((o+E)/W),r=this._qOf(s);this._drag.cells.get(r)!==e&&(this._drag.cells.set(r,e),this.requestUpdate())}_onUp(t){let e=this._drag;if(!e||t.pointerId!==e.id)return;this._drag=null;try{t.currentTarget.releasePointerCapture(t.pointerId)}catch{}if(!this.profile||!e.cells.size)return;let o=[...this.profile];for(let[r,a]of e.cells)o[r]=nt[a];let s=o.join("");s!==this.profile&&this.dispatchEvent(new CustomEvent("profile-change",{detail:{profile:s}}))}_setHour(t){let e=(Math.round(t)%24+24)%24;this.dispatchEvent(new CustomEvent("hour-change",{detail:{hour:e}}))}_typed(t){let e=parseInt(t.target.value,10);if(Number.isNaN(e)){t.target.value=Ut(this.hour);return}this._setHour(Math.min(23,Math.max(0,e))),t.target.value=Ut(Math.min(23,Math.max(0,e)))}render(){return c`
      <svg
        viewBox="-540 -1080 1080 1080"
        @pointerdown=${this._onDown}
        @pointermove=${this._onMove}
        @pointerup=${this._onUp}
        @pointercancel=${this._onUp}
      >
        <g class="tracks">${x(pi)}</g>
        <g class="cells">${x(this._cellsSvg())}</g>
        <g class="seps">${x(ui)}</g>
        <g class="spokes">${x(fi)}</g>
        <g class="tl">${x(this._tlabelsSvg())}</g>
        <g class="times">${x(this._timesSvg())}</g>
        <text class="day" x="0" y="-262">${this.dayLabel}</text>
      </svg>
      <div class="controls">
        <button aria-label="-" @click=${()=>this._setHour(this.hour-1)}>
          <ha-icon icon="mdi:minus"></ha-icon>
        </button>
        <input
          type="text"
          inputmode="numeric"
          maxlength="2"
          aria-label=${this.hourLabel}
          .value=${Ut(this.hour)}
          @focus=${t=>t.target.select()}
          @change=${this._typed}
          @keydown=${t=>t.key==="Enter"&&t.target.blur()}
        />
        <button aria-label="+" @click=${()=>this._setHour(this.hour+1)}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
    `}};d(gt,"properties",{profile:{type:String},hour:{type:Number},dayLabel:{type:String,attribute:"day-label"},hourLabel:{type:String,attribute:"hour-label"},season:{type:String,reflect:!0},_drag:{state:!0}}),d(gt,"styles",[at,_`
    :host {
      display: block;
      position: relative;
      width: var(--dial-size, 100%);
      height: var(--dial-size, 100%);
      color: var(--primary-text-color);
      font-family: inherit;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      --u: calc(var(--dial-size, 1080px) / 1080);
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      touch-action: none;
      font-family: inherit;
    }
    .track {
      fill: var(--disabled-color, #888);
      fill-opacity: 0.3;
    }
    .seps path,
    .spokes line {
      fill: none;
      stroke: var(--card-background-color, #1c1c1c);
      stroke-width: 3;
    }
    .run1 {
      fill: var(--lvl1);
    }
    .run2 {
      fill: var(--lvl2);
    }
    .run3 {
      fill: var(--lvl3);
    }
    .hl-light {
      fill: var(--primary-text-color);
      fill-opacity: 0.18;
    }
    .tl text {
      font-size: 100px;
      font-weight: 700;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .tl text {
      fill: var(--primary-text-color);
    }
    .times text {
      fill: var(--secondary-text-color);
      font-size: 31px;
      font-weight: 600;
      dominant-baseline: central;
    }
    .day {
      fill: var(--primary-text-color);
      font-size: 64px;
      font-weight: 800;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .controls {
      position: absolute;
      left: 50%;
      bottom: calc(var(--u) * 20);
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: calc(var(--u) * 28);
    }
    button {
      font: inherit;
      color: var(--secondary-text-color);
      background: none;
      cursor: pointer;
      width: calc(var(--u) * 150);
      height: calc(var(--u) * 150);
      border-radius: 50%;
      border: 1px solid var(--secondary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }
    button ha-icon {
      --mdc-icon-size: calc(var(--u) * 80);
      display: flex;
    }
    input {
      font: inherit;
      font-size: calc(var(--u) * 100);
      font-weight: 600;
      width: calc(var(--u) * 190);
      height: calc(var(--u) * 150);
      box-sizing: border-box;
      text-align: center;
      color: var(--primary-text-color);
      background: none;
      border: 1px solid var(--divider-color, var(--secondary-text-color));
      border-radius: calc(var(--u) * 28);
      padding: 0;
      outline: none;
    }
    input:focus {
      border-color: var(--primary-color);
    }
  `]);var G=["t1","t2","t3"],Ne={min:5,max:35,step:.1};function So(i,t){let e=i?.entities?.[t]?.device_id;if(!e)return null;let o={};for(let[s,r]of Object.entries(i.entities)){if(!s.startsWith("number.")||r.device_id!==e)continue;let a=String(i.states[s]?.attributes?.friendly_name||"").trim().toLowerCase(),n=s.split(".")[1];for(let l of G)(a===l||a.endsWith(` ${l}`)||n.endsWith(`_${l}`))&&(o[l]=s)}return G.every(s=>o[s])?o:null}function pe(i,t){let e={};for(let o of G){let s=i.states[t[o]],r=s?parseFloat(s.state):NaN;e[o]=Number.isNaN(r)?null:r}return e}function Ao(i,t){let e=i.states[t]?.attributes||{};return{min:Number(e.min??Ne.min),max:Number(e.max??Ne.max),step:Number(e.step??Ne.step)}}var Ht=i=>Math.round(i*10)/10;function Co(i,t,e,o){let{t1:s,t2:r,t3:a}=e,{min:n,max:l,step:u}=o,p=Ht(Math.round(t/u)*u);return i==="t1"&&r!=null&&p>=r?p=Ht(r-u):i==="t2"?s!=null&&p<=s?p=Ht(s+u):a!=null&&p>=a&&(p=Ht(a-u)):i==="t3"&&r!=null&&p<=r&&(p=Ht(r+u)),Math.max(n,Math.min(l,p))}function To(i,t){let e=["t3","t2","t1"].filter(s=>s in i&&i[s]>(t[s]??-1/0)),o=["t1","t2","t3"].filter(s=>s in i&&!e.includes(s));return[...e,...o]}var Oo=.5,mi=c`<svg viewBox="0 0 24 24"><path d="M19,13H5V11H19V13Z" /></svg>`,gi=c`<svg viewBox="0 0 24 24"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>`,_t=class extends g{_fmt(t){return t==null?"--":Number(t).toLocaleString(this.language||"it",{minimumFractionDigits:1,maximumFractionDigits:1})}_emit(t,e){Number.isNaN(e)||this.dispatchEvent(new CustomEvent("temp-change",{detail:{key:t,value:e}}))}_typed(t,e){let o=parseFloat(String(e.target.value).replace(",","."));e.target.value=this._fmt(this.values?.[t]),e.target.style.width=`${Math.max(2,e.target.value.length)}ch`,this._emit(t,o)}render(){return c`${G.map(t=>{let e=this.values?.[t];return c`<div class="cell">
        <span class="lbl">${t.toUpperCase()}</span>
        <div class="box">
        <button class="minus" aria-label="-" @click=${()=>e!=null&&this._emit(t,e-Oo)}>
          ${mi}
        </button>
        <span class="val">
          <input
            inputmode="decimal"
            aria-label=${t.toUpperCase()}
            .value=${this._fmt(e)}
            style="width:${Math.max(2,this._fmt(e).length)}ch"
            @input=${o=>o.target.style.width=`${Math.max(2,o.target.value.length)}ch`}
            @focus=${o=>o.target.select()}
            @change=${o=>this._typed(t,o)}
            @keydown=${o=>o.key==="Enter"&&o.target.blur()}
          /><span class="deg">°</span>
        </span>
        <button class="plus" aria-label="+" @click=${()=>e!=null&&this._emit(t,e+Oo)}>
          ${gi}
        </button>
        </div>
      </div>`})}`}};d(_t,"properties",{values:{attribute:!1},language:{type:String},disabled:{type:Boolean},season:{type:String,reflect:!0}}),d(_t,"styles",[at,_`
    /* La fascia sopra il quadrante resta alta come prima (45 px): le barre, alte come i pulsanti
       sotto (--feature-height), partono dall'alto senza spostare nulla. */
    :host {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: 12px;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      padding: 0 16px;
      font-family: inherit;
      --mdc-icon-size: 16px;
    }
    /* Come ha-control-number-buttons: sfondo --disabled-color al 20%, − e + larghi 35 px ai lati. */
    /* Contenitore: tiene l'etichetta fuori dalla barra, nel margine sopra, senza spostare la barra. */
    .cell {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      max-width: 190px;
    }
    .box {
      position: relative;
      width: 100%;
      height: var(--feature-height, 48px);
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--feature-border-radius, 12px);
      overflow: hidden;
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .box::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--disabled-color, rgba(127, 127, 127, 0.5));
      opacity: 0.2;
    }
    .box:focus-within {
      box-shadow: 0 0 0 2px var(--secondary-text-color);
    }
    .lbl {
      position: absolute;
      bottom: 100%;
      margin-bottom: 3px;
      left: 0;
      width: 35px;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      line-height: 12px;
      color: var(--primary-text-color);
      pointer-events: none;
    }
    .val {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: var(--ha-font-size-l, 16px);
    }
    button {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 35px;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      -webkit-tap-highlight-color: transparent;
    }
    button.minus {
      left: 0;
    }
    button.plus {
      right: 0;
    }
    button:active {
      background: rgba(127, 127, 127, 0.25);
    }
    button svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    input {
      font: inherit;
      color: inherit;
      min-width: 0;
      text-align: center;
      background: none;
      border: 0;
      outline: none;
      padding: 0;
    }
    .deg {
      width: 0.5em;
    }
    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
  `]);var _i=["auto","jolly","heat","cool"],yi=i=>String(i).charAt(0).toUpperCase()+String(i).slice(1).replace(/_/g," "),vi=.98125/.87519,yt=class extends g{constructor(){super(),this.stepMinutes=60,this._program=!1,this._zoom=!1,this._zoomHour=0,this._temps={},this._day=null,this._drafts={},this._copyOpen=!1,this._dayOpen=!1,this._saving=!1,this._resizeObserver=new ResizeObserver(()=>this._placeProgramDial())}get _stateObj(){return this.hass?.states[this.entityId]}firstUpdated(){this.openProgram&&this._openProgram(),this.renderRoot.querySelector("dialog").showModal(),this._resizeObserver.observe(this.renderRoot.querySelector("dialog"))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver.disconnect()}updated(t){(t.has("_program")||t.has("_zoom")||t.has("hass")||t.has("_day"))&&this._placeProgramDial()}_placeProgramDial(){let t=this.renderRoot?.querySelector(".dial-area"),e=t?.querySelector(".control");if(!e)return;let o=this._stateObj,s=()=>se(e,!!o&&st(o));s(),e.updateComplete?.then(s),re(t,e,t.querySelector(".status"));let r=t.querySelector(".program");if(!r)return;let a=t.getBoundingClientRect(),n=e.getBoundingClientRect();r.style.left=`${n.left-a.left}px`,r.style.top=`${n.top-a.top}px`,r.style.width=`${n.width}px`,r.style.height=`${n.height}px`;let l=Math.max(0,Math.min(n.width,n.height)-16),u=r.firstElementChild,p=u?.localName==="domo-program-dial"?vi:1;u?.style.setProperty("--dial-size",`${l*p}px`)}_close(){this.renderRoot.querySelector("dialog")?.close()}_onClosed(){this.dispatchEvent(new CustomEvent("closed"))}_backdrop(t){t.target===t.currentTarget&&this._close()}_native(t){this._close(),v(this,"hass-more-info",{entityId:this.entityId,...t?{view:t}:{}})}_deviceInfo(){let t=this.hass.entities?.[this.entityId]?.device_id;if(!t){this._native();return}this._close(),history.pushState(null,"",`/config/devices/device/${t}`),v(window,"location-changed",{replace:!1})}_toast(t){v(this,"hass-notification",{message:t&&t.message||String(t)})}_call(t,e,o){return this.hass.callService(t,e,o).catch(s=>this._toast(s))}_todayKey(){return X[(new Date().getDay()+6)%7]}_openProgram(){let t=this._stateObj;this._day=t&&st(t)?"jolly":this._todayKey(),this._drafts={},this._copyOpen=!1,this._dayOpen=!1,this._zoom=!1,this._temps={},this._program=!0}_openZoom(){this._zoomHour=new Date().getHours(),this._zoom=!0}_tempEntities(){return So(this.hass,this.entityId)}_tempValues(t){let e=pe(this.hass,t),o={};return G.forEach(s=>{o[s]=this._temps[s]??e[s]}),o}_tempChanged(t){let e=this._tempEntities();if(!e)return;let{key:o,value:s}=t.detail,r=Co(o,s,this._tempValues(e),Ao(this.hass,e[o]));this._temps={...this._temps,[o]:r}}_profileOf(t){let e=this._drafts[t]??this._stateObj?.attributes.profile_by_day?.[t];return $o(e)?e:null}_applyCopy(t){let e=this._profileOf(this._day);if(this._copyOpen=!1,this._dayOpen=!1,!e)return;let o={...this._drafts};t.detail.forEach(s=>{o[s]=e}),this._drafts=o}_nowAction(){let t=this._stateObj?.attributes.hvac_action;return t==="heating"||t==="preheating"||t==="defrosting"?"heat":t==="cooling"?"cool":""}_nowActionLabel(){let t=this._stateObj,e=t?.attributes.hvac_action;return this._nowAction()?this.hass.formatEntityAttributeValue?.(t,"hvac_action")||e:""}_isDirty(){let t=this._stateObj?.attributes.profile_by_day||{};if(Object.entries(this._drafts).some(([s,r])=>r!==t[s]))return!0;let e=this._tempEntities();if(!e)return!1;let o=pe(this.hass,e);return Object.entries(this._temps).some(([s,r])=>r!==o[s])}_closeProgram(){this._drafts={},this._temps={},this._copyOpen=!1,this._dayOpen=!1,this._zoom=!1,this._program=!1}async _save(){if(this._saving)return;this._saving=!0;let t=this._stateObj?.attributes.profile_by_day||{};for(let[o,s]of Object.entries(this._drafts)){if(s===t[o])continue;try{await this.hass.callService("domo","set_thermal_profile",{entity_id:this.entityId,day:o,profile:s})}catch(n){this._toast(n),this._saving=!1;return}let{[o]:r,...a}=this._drafts;this._drafts=a}this._drafts={};let e=this._tempEntities();if(e&&Object.keys(this._temps).length){let o=pe(this.hass,e);for(let s of To(this._temps,o))if(this._temps[s]!==o[s])try{await this.hass.callService("number","set_value",{entity_id:e[s],value:this._temps[s]})}catch(r){this._toast(r),this._saving=!1;return}}this._temps={},this._copyOpen=!1,this._dayOpen=!1,this._zoom=!1,this._program=!1,this._saving=!1}_areaName(){let t=this.hass,e=t.entities?.[this.entityId];if(!e)return null;let o=e.area_id||e.device_id&&t.devices?.[e.device_id]?.area_id;return o&&t.areas?.[o]?.name||null}_statsHtml(t){let e=t.attributes,o=this.hass.config?.unit_system?.temperature||"\xB0C",s=(n,l)=>Number(n).toLocaleString(this.hass.language||"it",{minimumFractionDigits:l,maximumFractionDigits:l}),r=e.current_temperature,a=e.current_humidity;return c`<div class="stats">
      <div>
        <div class="l">${this.hass.formatEntityAttributeName?.(t,"current_temperature")||m(this.hass,"curTemp")}</div>
        <div class="v">${r!=null?`${s(r,1)} ${o}`:"--"}</div>
      </div>
      ${a!=null?c`<div>
            <div class="l">${this.hass.formatEntityAttributeName?.(t,"current_humidity")||m(this.hass,"curHum")}</div>
            <div class="v">${Math.round(a)}%</div>
          </div>`:h}
    </div>`}_listSelect(t,e,o,s,r,a,n={}){let l=t.attributes[`${e}s`]||[];if(!l.length)return h;let u=l.map(p=>({value:p,label:e==="fan_mode"&&ae(this.hass,p)||this.hass.formatEntityAttributeValue?.(t,e,p)||yi(p),icon:s(p)}));return c`<domo-feature-select
      ?compact=${n.compact}
      ?icon-only=${n.iconOnly}
      .caption=${n.caption}
      .label=${this.hass.localize(r)}
      .options=${u}
      .value=${t.attributes[e]}
      ?disabled=${t.state==="unavailable"}
      @selected=${p=>this._call("climate",o,{entity_id:this.entityId,[a]:p.detail.value})}
    ></domo-feature-select>`}_programDial(){let t=this._profileOf(this._day),e=o=>{this._drafts={...this._drafts,[this._day]:o.detail.profile}};return this._zoom?c`<div class="program">
        <domo-hour-zoom
          .profile=${t||""}
          .hour=${this._zoomHour}
          day-label=${m(this.hass,this._day)}
          hour-label=${m(this.hass,"hour")}
          @profile-change=${e}
          @hour-change=${o=>{this._zoomHour=o.detail.hour}}
        ></domo-hour-zoom>
      </div>`:c`<div class="program">
      <domo-program-dial
        action=${this._nowAction()}
        action-label=${this._nowActionLabel()}
        .profile=${t||""}
        .highlightHour=${this._day===this._todayKey()?new Date().getHours():-1}
        step-minutes=${this.stepMinutes}
        day-label=${m(this.hass,this._day)}
        .warning=${t?"":m(this.hass,"missing")}
        ?locked=${!t}
        @profile-change=${o=>{this._drafts={...this._drafts,[this._day]:o.detail.profile}}}
        @day-open=${()=>{this._dayOpen=!0}}
      ></domo-program-dial>
    </div>`}render(){let t=this._stateObj;if(!this.hass||!t)return c`<dialog @close=${this._onClosed}></dialog>`;let e=dt(t),o=this._areaName(),s=it(this.hass,t,void 0);return c`
      <dialog @close=${this._onClosed} @click=${this._backdrop}>
        <div class="surface">
          <div class="header">
            <ha-icon-button class="close" .label=${m(this.hass,"close")} @click=${this._close}>
              <ha-icon icon="mdi:close"></ha-icon>
            </ha-icon-button>
            <div class="titles">
              ${o?c`<div class="area">${o}</div>`:h}
              <div class="name">${s}</div>
            </div>
            <ha-icon-button .label=${m(this.hass,"history")} @click=${()=>this._native("history")}>
              <ha-icon icon="mdi:chart-box-outline"></ha-icon>
            </ha-icon-button>
            <ha-icon-button .label=${m(this.hass,"settings")} @click=${()=>this._native("settings")}>
              <ha-icon icon="mdi:cog-outline"></ha-icon>
            </ha-icon-button>
            <ha-icon-button .label=${m(this.hass,"more")} @click=${this._deviceInfo}>
              <ha-icon icon="mdi:dots-vertical"></ha-icon>
            </ha-icon-button>
          </div>

          <div class="top">
            ${this._program&&this._tempEntities()?c`<domo-temp-fields
                  .language=${this.hass.language}
                  .values=${this._tempValues(this._tempEntities())}
                  ?disabled=${this._saving}
                  @temp-change=${this._tempChanged}
                ></domo-temp-fields>`:this._statsHtml(t)}
          </div>

          <div class="dial-area">
            <ha-state-control-climate-temperature
              class="control ${this._program?"hidden":""}"
              prevent-interaction-on-scroll
              .hass=${this.hass}
              .stateObj=${t}
            ></ha-state-control-climate-temperature>
            ${this._program?this._programDial():c`<domo-status-icons
                  class="floating status"
                  ?window-open=${e.windowOpen}
                  ?absent=${e.absent}
                ></domo-status-icons>`}
          </div>

          <div class="chips-area ${this._program?"program":""}">
            <div class="chips">
              <domo-feature-select
                compact
                .label=${this.hass.localize("ui.card.climate.operation")}
                .options=${ne(this.hass,t,void 0,!0)}
                .value=${S(t)}
                ?disabled=${t.state==="unavailable"}
                @selected=${r=>this._call(...rt(this.entityId,r.detail.value))}
              ></domo-feature-select>
              <domo-feature-button
                center
                icon="mdi:clock-outline"
                .lines=${[m(this.hass,"program")]}
                @click=${this._openProgram}
              ></domo-feature-button>
              ${_i.includes(S(t))?this._listSelect(t,"fan_mode","set_fan_mode",r=>Xt[r]||"mdi:fan","ui.card.climate.fan_mode","fan_mode",{compact:!0,caption:m(this.hass,"fan")}):h}
              ${this._listSelect(t,"swing_mode","set_swing_mode",()=>"mdi:arrow-oscillating","ui.card.climate.swing_mode","swing_mode",{compact:!0})}
            </div>
            ${this._program?c`<div class="save-slot">
                  ${this._zoom?c`<domo-feature-button
                        class="lens"
                        center
                        icon="mdi:magnify-minus-outline"
                        aria-label=${m(this.hass,"close")}
                        .lines=${[]}
                        @click=${()=>{this._zoom=!1}}
                      ></domo-feature-button>`:c`<domo-feature-button
                          class="lens"
                          center
                          icon="mdi:magnify-plus-outline"
                          aria-label=${m(this.hass,"zoomIn")}
                          .lines=${[]}
                          @click=${this._openZoom}
                        ></domo-feature-button>
                        <domo-feature-button
                          class="lens"
                          center
                          icon="mdi:content-copy"
                          aria-label=${m(this.hass,"copy")}
                          ?disabled=${!this._profileOf(this._day)}
                          .lines=${[]}
                          @click=${()=>{this._copyOpen=!0}}
                        ></domo-feature-button>
                        ${this._isDirty()?c`<domo-feature-button
                                class="lens"
                                center
                                icon="mdi:check"
                                aria-label=${m(this.hass,"saveClose")}
                                .lines=${[]}
                                @click=${this._save}
                              ></domo-feature-button>
                              <domo-feature-button
                                class="lens"
                                center
                                icon="mdi:close"
                                aria-label=${m(this.hass,"closeNoSave")}
                                .lines=${[]}
                                @click=${this._closeProgram}
                              ></domo-feature-button>`:c`<domo-feature-button
                              class="lens"
                              center
                              icon="mdi:close"
                              aria-label=${m(this.hass,"close")}
                              .lines=${[]}
                              @click=${this._closeProgram}
                            ></domo-feature-button>`}`}
                </div>`:h}
          </div>

          ${this._program&&!this._zoom&&this._dayOpen?c`<domo-day-dialog
                .hass=${this.hass}
                .day=${this._day}
                @cancel=${()=>this._dayOpen=!1}
                @select=${r=>{this._day=r.detail,this._dayOpen=!1}}
              ></domo-day-dialog>`:h}
          ${this._program&&!this._zoom&&this._copyOpen?c`<domo-copy-dialog
                .hass=${this.hass}
                .day=${this._day}
                @cancel=${()=>this._copyOpen=!1}
                @apply=${this._applyCopy}
              ></domo-copy-dialog>`:h}
        </div>
      </dialog>
    `}};d(yt,"properties",{hass:{attribute:!1},entityId:{type:String,attribute:"entity-id"},stepMinutes:{type:Number,attribute:"step-minutes"},openProgram:{type:Boolean,attribute:"open-program"},_program:{state:!0},_zoom:{state:!0},_zoomHour:{state:!0},_temps:{state:!0},_day:{state:!0},_drafts:{state:!0},_copyOpen:{state:!0},_dayOpen:{state:!0},_saving:{state:!0}}),d(yt,"styles",_`
    :host {
      display: contents;
      --feature-height: 48px;
      --feature-border-radius: 12px;
    }
    dialog {
      width: min(580px, 100vw);
      max-width: 100vw;
      max-height: 100vh;
      margin: auto;
      padding: 0;
      border: 0;
      overflow: auto;
      color: var(--primary-text-color);
      background: var(--ha-dialog-surface-background, var(--mdc-theme-surface, var(--card-background-color, #fff)));
      border-radius: var(--ha-dialog-border-radius, 28px);
      box-shadow: var(--ha-dialog-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.4));
      font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    }
    dialog::backdrop {
      background: var(--ha-dialog-scrim-color, rgba(0, 0, 0, 0.32));
      backdrop-filter: var(--dialog-backdrop-filter, none);
    }
    .surface {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: inherit;
      overflow: hidden;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 12px 12px 0 12px;
      min-height: 64px;
      box-sizing: border-box;
    }
    .titles {
      flex: 1;
      min-width: 0;
      margin-inline-start: 12px;
      line-height: 1.2;
    }
    .area {
      font-size: var(--ha-font-size-m, 14px);
      color: var(--secondary-text-color);
    }
    .name {
      font-size: var(--ha-font-size-xl, 20px);
      font-weight: var(--ha-font-weight-medium, 500);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    ha-icon-button {
      --mdc-icon-button-size: 48px;
      color: var(--secondary-text-color);
    }
    ha-icon-button.close {
      color: var(--primary-text-color);
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 24px;
      height: calc((var(--ha-font-size-l, 16px) + var(--ha-font-size-xl, 20px)) * 1.25);
    }
    .stats {
      display: flex;
      justify-content: center;
      gap: 48px;
      text-align: center;
      line-height: 1.25;
    }
    .stats .l {
      font-size: var(--ha-font-size-l, 16px);
      color: var(--secondary-text-color);
    }
    .stats .v {
      font-size: var(--ha-font-size-xl, 20px);
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .dial-area {
      position: relative;
      display: flex;
      justify-content: center;
      margin-top: 8px;
    }
    .control {
      display: block;
      width: 100%;
      max-width: 344px;
      padding: 8px;
      box-sizing: border-box;
    }
    .control.hidden {
      visibility: hidden;
    }
    .dial-area > .program {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
    }
    /* Il quadrante può essere più grande del riquadro: niente restringimento automatico. */
    .dial-area > .program > * {
      flex: none;
    }
    .chips-area {
      position: relative;
      padding: 8px 24px 24px 24px;
    }
    .chips {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      justify-content: center;
      gap: 12px;
      width: max-content;
      max-width: 100%;
      margin: 0 auto;
    }
    .chips > * {
      width: auto;
      min-width: 0;
    }
    .dial-area > .status {
      position: absolute;
      padding: 0;
    }
    .chips-area.program .chips {
      visibility: hidden;
    }
    .save-slot {
      position: absolute;
      inset: 8px 24px 24px 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .save-slot {
      gap: 12px;
    }
    .save-slot domo-feature-button.lens {
      width: var(--feature-height, 48px);
      min-width: var(--feature-height, 48px);
    }
  `);var N="domo-thermostat-crono-feature",bi="domo-open-program",Dt=(i,t)=>{let e=t?.entity_id?i?.states?.[t.entity_id]:void 0;return!!e&&e.entity_id.startsWith("climate.")&&e.attributes.profile_by_day!==void 0},Ft=class extends g{constructor(){super(),this._open=!1}static getStubConfig(){return{type:`custom:${N}`}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config=t}_press(){let t=new CustomEvent(bi,{bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(t)&&(this._open=!0)}render(){let t=this.context?.entity_id;if(!this.hass||!Dt(this.hass,this.context))return h;let e=this.hass.states[t];return c`
      <domo-feature-button
        center
        icon="mdi:clock-outline"
        .lines=${[m(this.hass,"program")]}
        ?disabled=${e.state==="unavailable"}
        @click=${this._press}
      ></domo-feature-button>
      ${this._open?c`<domo-thermostat-dialog
            .hass=${this.hass}
            entity-id=${t}
            open-program
            @closed=${()=>{this._open=!1}}
          ></domo-thermostat-dialog>`:h}
    `}};d(Ft,"properties",{hass:{attribute:!1},context:{attribute:!1},color:{attribute:!1},position:{attribute:!1},_config:{state:!0},_open:{state:!0}});var K="domo-thermostat-fan-feature",xi=["auto","jolly","heat","cool"],Ie=i=>!!i&&(i.attributes.fan_modes||[]).length>0&&xi.includes(S(i)),$i=i=>String(i).charAt(0).toUpperCase()+String(i).slice(1).replace(/_/g," "),Bt=class extends g{static getStubConfig(){return{type:`custom:${K}`}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config=t}_select(t){this.hass.callService("climate","set_fan_mode",{entity_id:this.context.entity_id,fan_mode:t.detail.value}).catch(e=>{v(this,"hass-notification",{message:e&&e.message||String(e)})})}render(){let t=this.context?.entity_id?this.hass?.states[this.context.entity_id]:void 0;if(!t||!t.entity_id.startsWith("climate.")||!Ie(t))return h;let o=(t.attributes.fan_modes||[]).map(s=>({value:s,label:ae(this.hass,s)||this.hass.formatEntityAttributeValue?.(t,"fan_mode",s)||$i(s),icon:Xt[s]||"mdi:fan"}));return c`<domo-feature-select
      compact
      .caption=${m(this.hass,"fan")}
      .label=${this.hass.localize("ui.card.climate.fan_mode")}
      .options=${o}
      .value=${t.attributes.fan_mode}
      ?disabled=${t.state==="unavailable"}
      @selected=${this._select}
    ></domo-feature-select>`}};d(Bt,"properties",{hass:{attribute:!1},context:{attribute:!1},color:{attribute:!1},position:{attribute:!1},_config:{state:!0}});var I="domo-thermostat-modes-feature",Vt=class extends g{static getStubConfig(){return{type:`custom:${I}`}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config=t}_select(t){let e=this.context.entity_id;this.hass.callService(...rt(e,t.detail.value)).catch(o=>{v(this,"hass-notification",{message:o&&o.message||String(o)})})}render(){let t=this.context?.entity_id?this.hass?.states[this.context.entity_id]:void 0;return!t||!t.entity_id.startsWith("climate.")?h:c`<domo-feature-select
      compact
      .label=${this.hass.localize("ui.card.climate.operation")}
      .options=${ne(this.hass,t,void 0,!0)}
      .value=${S(t)}
      ?disabled=${t.state==="unavailable"}
      @selected=${this._select}
    ></domo-feature-select>`}};d(Vt,"properties",{hass:{attribute:!1},context:{attribute:!1},color:{attribute:!1},position:{attribute:!1},_config:{state:!0}});var wi={auto:"var(--state-climate-auto-color, #4caf50)",heat_cool:"var(--state-climate-heat_cool-color, #4caf50)",heat:"var(--state-climate-heat-color, #ff8100)",cool:"var(--state-climate-cool-color, #2b9af9)",dry:"var(--state-climate-dry-color, #efbd07)",fan_only:"var(--state-climate-fan_only-color, #8ac24a)",off:"var(--state-climate-off-color, var(--state-inactive-color, #9e9e9e))"},ue=i=>i==="jolly"?F:wi[i]||"var(--state-climate-active-color, var(--state-active-color))";var R="domo-thermostat-mosaic-buttons-feature",Ue=(i,t)=>{let e=s=>{let r=We.indexOf(s);return r===-1?-1:r},o=[...i.attributes.hvac_modes||[]].sort((s,r)=>e(s)-e(r));return t.show_jolly!==!1&&Pe(i)&&o.push("jolly"),o},vt=class extends g{static getStubConfig(){return{type:`custom:${R}`}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config=t}willUpdate(t){if(t.has("hass")&&this._pending!==void 0){let e=t.get("hass"),o=this.context?.entity_id;e?.states?.[o]!==this.hass?.states?.[o]&&(this._pending=void 0)}}async _pick(t){let e=this.hass.states[this.context.entity_id];if(!(!e||t===S(e))){this._pending=t;try{await this.hass.callService(...rt(this.context.entity_id,t))}catch(o){this._pending=void 0,v(this,"hass-notification",{message:o&&o.message||String(o)})}}}render(){let t=this.context?.entity_id?this.hass?.states[this.context.entity_id]:void 0;if(!this._config||!t||!t.entity_id.startsWith("climate."))return h;let e=Ue(t,this._config);if(!e.length)return h;let o=this._pending??S(t),s=ue(S(t)),r=t.state==="unavailable";return c`<div class="modes" style="--btn-color: ${s}">
      ${e.map(a=>c`<button
          class=${a===o?"sel":""}
          ?disabled=${r}
          aria-label=${a}
          @click=${()=>this._pick(a)}
        >
          <ha-icon .icon=${Kt[a]||"mdi:thermostat"}></ha-icon>
        </button>`)}
    </div>`}};d(vt,"properties",{hass:{attribute:!1},context:{attribute:!1},color:{attribute:!1},position:{attribute:!1},_config:{state:!0},_pending:{state:!0}}),d(vt,"styles",_`
    :host {
      display: block;
    }
    .modes {
      position: relative;
      display: flex;
      height: var(--feature-height, 42px);
      border-radius: var(--feature-border-radius, 12px);
      overflow: hidden;
    }
    .modes::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--disabled-color);
      opacity: 0.2;
    }
    button {
      position: relative;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 0;
      background: none;
      color: var(--primary-text-color);
      cursor: pointer;
      border-radius: var(--feature-border-radius, 12px);
      -webkit-tap-highlight-color: transparent;
    }
    button[disabled] {
      cursor: default;
      opacity: 0.5;
    }
    button::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: var(--btn-color);
      opacity: 0;
      transition:
        background-color 180ms ease-in-out,
        opacity 80ms ease-in-out;
    }
    button.sel {
      color: var(--white-color, #fff);
    }
    /* Stesso ordine e stessa precedenza del selettore nativo: il selezionato vince sul tocco. */
    button:hover::before {
      opacity: 0.2;
    }
    button[disabled]:hover::before {
      opacity: 0;
    }
    button.sel::before,
    button.sel:hover::before {
      opacity: 1;
    }
    /* Icona da 20 px come nel selettore nativo (ha-control-select). */
    ha-icon {
      --mdc-icon-size: 20px;
      position: relative;
      display: flex;
    }
  `);var me=(i,t)=>!!t?.entity_id&&t.entity_id.startsWith("climate.")&&!!i?.states?.[t.entity_id],Ro=(i,t)=>i.states[t.entity_id].attributes,ko=(i,t)=>me(i,t)&&(Ro(i,t).fan_modes||[]).length>0,Ei=(i,t)=>me(i,t)&&((Ro(i,t).supported_features||0)&3)!==0,fe=i=>`custom:${i}`,Mo={thermostat:[[fe(I),"featureModes",me],[fe(N),"featureProgram",Dt],[fe(K),"featureFan",ko]],mosaic:[[fe(R),"featureButtons",me],["climate-fan-modes","featureFanModes",ko],["target-temperature","featureTargetTemp",Ei]]},bt=class extends g{get _catalog(){return Mo[this.kind]||Mo.thermostat}_label(t){let e=this._catalog.find(([o])=>o===t);return e?m(this.hass,e[1]):t}_supported(t){let e=this._catalog.find(([o])=>o===t);return!!e&&e[2](this.hass,this.context)}_emit(t){v(this,"features-changed",{features:t})}_add(t){let e=t.detail?.item?.value;e&&this._emit([...this.features||[],{type:e}])}_remove(t){let e=(this.features||[]).concat();e.splice(t,1),this._emit(e)}_moved(t){t.stopPropagation();let{oldIndex:e,newIndex:o}=t.detail,s=(this.features||[]).concat();s.splice(o,0,s.splice(e,1)[0]),this._emit(s)}render(){if(!this.hass)return h;let t=this.features||[],e=t.map(s=>s.type),o=this._catalog.filter(([s,,r])=>!e.includes(s)&&r(this.hass,this.context));return c`
      <ha-sortable handle-selector=".handle" @item-moved=${this._moved}>
        <div class="features">
          ${t.map((s,r)=>c`
              <div class="feature">
                <div class="handle">
                  <ha-icon icon="mdi:drag-horizontal-variant"></ha-icon>
                </div>
                <div class="feature-content">
                  <span>${this._label(s.type)}</span>
                  ${this.context?.entity_id&&!this._supported(s.type)?c`<span class="secondary">
                        ${this.hass.localize("ui.panel.lovelace.editor.features.not_compatible")}
                      </span>`:h}
                </div>
                <ha-icon-button
                  .label=${this.hass.localize("ui.panel.lovelace.editor.features.remove")}
                  @click=${()=>this._remove(r)}
                >
                  <ha-icon icon="mdi:delete"></ha-icon>
                </ha-icon-button>
              </div>
            `)}
        </div>
      </ha-sortable>
      ${o.length?c`<ha-dropdown @wa-select=${this._add}>
            <ha-button slot="trigger" appearance="filled" size="s">
              <ha-icon slot="start" icon="mdi:plus"></ha-icon>
              ${this.hass.localize("ui.panel.lovelace.editor.features.add")}
            </ha-button>
            ${o.map(([s,r])=>c`<ha-dropdown-item .value=${s}>
                ${m(this.hass,r)}
              </ha-dropdown-item>`)}
          </ha-dropdown>`:h}
    `}};d(bt,"properties",{hass:{attribute:!1},context:{attribute:!1},features:{attribute:!1},kind:{attribute:!1}}),d(bt,"styles",_`
    .feature {
      display: flex;
      align-items: center;
    }
    .handle {
      cursor: move;
      padding-inline-end: 8px;
      color: var(--secondary-text-color);
      display: flex;
    }
    .feature-content {
      flex: 1;
      min-width: 0;
    }
    .secondary {
      display: block;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }
    ha-icon-button {
      color: var(--secondary-text-color);
    }
    ha-dropdown {
      display: block;
      margin-top: 8px;
    }
  `);var je=(i,t)=>{if(t!=="inline")return{inline:[],below:i||[],columns:1};let e=(i||[]).slice(0,1),o=(i||[]).slice(1);return{inline:e,below:o,columns:Math.min(o.length,2)}},Po=(i,t)=>{let{below:e,columns:o}=je(i,t);return Math.ceil(e.length/Math.max(o,1))};var U=class extends g{constructor(){super();d(this,"_computeLabel",e=>e.name==="show_current_as_primary"?this.hass.localize("ui.panel.lovelace.editor.card.thermostat.show_current_as_primary"):e.name==="show_jolly"?m(this.hass,"showJolly"):this.hass.localize(`ui.panel.lovelace.editor.card.generic.${e.name}`)||e.name);this._featuresReady=!1}get schema(){return[{name:"entity",required:!0,selector:{entity:{domain:qt}}},{name:"name",selector:{text:{}}},{name:"theme",selector:{theme:{}}},{name:"show_current_as_primary",selector:{boolean:{}}}]}get formData(){return this._config}get showFeatures(){return!0}get featuresKind(){return"thermostat"}get keepEmptyFeatures(){return!1}_featuresExtra(){return h}connectedCallback(){super.connectedCallback(),this.showFeatures&&go().then(()=>{this._featuresReady=!0})}setConfig(e){this._config=e}_valueChanged(e){v(this,"config-changed",{config:e.detail.value})}_featuresChanged(e){if(e.stopPropagation(),!this._config||!this.hass)return;let o=e.detail.features,s={...this._config,features:o};o.length===0&&!this.keepEmptyFeatures&&delete s.features,v(this,"config-changed",{config:s})}_featuresPanel(){return!this.showFeatures||ot(this._config.entity||"")==="water_heater"?h:c`
      <ha-expansion-panel outlined>
        <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
        <h3 slot="header">
          ${this.hass.localize("ui.panel.lovelace.editor.card.generic.features")}
        </h3>
        <div class="content">
          ${this._featuresReady?c`<domo-features-editor
                .hass=${this.hass}
                .context=${{entity_id:this._config.entity}}
                .features=${this._config.features??[]}
                .kind=${this.featuresKind}
                @features-changed=${this._featuresChanged}
              ></domo-features-editor>`:h}
          ${this._featuresExtra()}
        </div>
      </ha-expansion-panel>
    `}render(){return!this.hass||!this._config?h:c`
      <ha-form
        .hass=${this.hass}
        .data=${this.formData}
        .schema=${this.schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
      ${this._featuresPanel()}
    `}};d(U,"properties",{hass:{attribute:!1},_config:{state:!0},_featuresReady:{state:!0}}),d(U,"styles",_`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
      border-radius: 6px;
      --ha-card-border-radius: 6px;
    }
    ha-expansion-panel ha-icon {
      color: var(--secondary-text-color);
    }
    h3 {
      margin: 0;
      font-size: inherit;
      font-weight: inherit;
    }
    .content {
      padding: 12px;
    }
  `);var Si=`custom:${R}`,ge=class extends U{constructor(){super(...arguments);d(this,"_computeLabel",e=>{let o=this.hass;return e.name==="show_jolly"?m(o,"showJolly"):e.name==="content_layout"||e.name==="features_position"?o.localize(`ui.panel.lovelace.editor.card.tile.${e.name}`):o.localize(`ui.panel.lovelace.editor.card.generic.${e.name}`)||e.name})}get featuresKind(){return"mosaic"}get keepEmptyFeatures(){return!0}_hasButtons(){let e=this._config?.features;return!Array.isArray(e)||e.some(o=>o.type===Si)}get schema(){let e=this._hasButtons(),o=`${this.hass?.language}|${e}`;if(this._schemaKey===o)return this._schemaCache;let s=this.hass.localize.bind(this.hass);return this._schemaKey=o,this._schemaCache=[{name:"entity",required:!0,selector:{entity:{domain:["climate"]}}},{name:"name",selector:{text:{}}},{name:"theme",selector:{theme:{}}},...e?[{name:"show_jolly",selector:{boolean:{}}}]:[],{name:"content",type:"expandable",flatten:!0,icon:"mdi:text-short",schema:[{name:"content_layout",required:!0,selector:{select:{mode:"box",options:["horizontal","vertical"].map(r=>({label:s(`ui.panel.lovelace.editor.card.tile.content_layout_options.${r}`),value:r,image:{src:`/static/images/form/tile_content_layout_${r}.svg`,src_dark:`/static/images/form/tile_content_layout_${r}_dark.svg`,flip_rtl:!0}}))}}}]}],this._schemaCache}get formData(){return{show_jolly:!0,...this._config,content_layout:this._config.vertical?"vertical":"horizontal"}}_valueChanged(e){let o={...e.detail.value};o.content_layout&&(o.vertical=o.content_layout==="vertical",delete o.content_layout),super._valueChanged({detail:{value:o}})}_featuresExtra(){if(!(this._config.features?.length>0))return h;let e=this.hass.localize.bind(this.hass),o=!!this._config.vertical,s=[{name:"features_position",required:!0,selector:{select:{mode:"box",options:["bottom","inline"].map(a=>({label:e(`ui.panel.lovelace.editor.card.tile.features_position_options.${a}`),description:e(`ui.panel.lovelace.editor.card.tile.features_position_options.${a}_description`),value:a,image:{src:`/static/images/form/tile_features_position_${a}.svg`,src_dark:`/static/images/form/tile_features_position_${a}_dark.svg`,flip_rtl:!0},disabled:o&&a==="inline"}))}}}],r={features_position:o?"bottom":this._config.features_position||"bottom"};return c`<ha-form
      style="display:block;margin-top:24px;margin-bottom:0"
      .hass=${this.hass}
      .data=${r}
      .schema=${s}
      .computeLabel=${this._computeLabel}
      .computeHelper=${a=>o&&a.name==="features_position"?e("ui.panel.lovelace.editor.card.tile.features_position_helper_vertical"):void 0}
      @value-changed=${this._positionChanged}
    ></ha-form>`}_positionChanged(e){e.stopPropagation(),v(this,"config-changed",{config:{...this._config,features_position:e.detail.value.features_position}})}};var _e=`custom:${R}`,Ai=i=>i.state==="unavailable"||i.state==="unknown",xt=class extends g{constructor(){super(),this._dialogOpen=!1}static getConfigElement(){return document.createElement(Zt)}static getStubConfig(t,e,o){let r=[...e||[],...o||[]].find(a=>a.startsWith("climate."))||Object.keys(t?.states||{}).find(a=>a.startsWith("climate."));return{type:`custom:${St}`,entity:r||"",features:[{type:_e}]}}setConfig(t){if(!t||!t.entity||!t.entity.startsWith("climate."))throw new Error("Specify an entity from within the climate domain");let e=Number(t.step_minutes),o={show_jolly:t.show_jolly!==!1},s=Array.isArray(t.features)?t.features:[{type:_e}];this._features=s.map(r=>r.type===_e?{...r,...o}:r),this._layoutSig=void 0,this._featureContext={entity_id:t.entity},this._config={...t,show_jolly:t.show_jolly!==!1,vertical:!!t.vertical,step_minutes:Wt.includes(e)?e:Gt}}_featurePosition(){return this._config.vertical?"bottom":this._config.features_position||"bottom"}_visibleFeatures(t){return(this._features||[]).filter(e=>e.type!==_e||!t||Ue(t,e).length>0)}_layout(t){let e=this._visibleFeatures(t),o=this._featurePosition(),s=`${e.map(r=>this._features.indexOf(r)).join(",")}|${o}`;return(this._layoutSig!==s||!this._layoutCache)&&(this._layoutSig=s,this._layoutCache=je(e,o)),this._layoutCache}_featureRows(){let t=this.hass?.states?.[this._config?.entity];return Po(this._visibleFeatures(t),this._featurePosition())}getCardSize(){return 1+(this._config?.vertical?1:0)+this._featureRows()}getGridOptions(){let t=this.hass?.states?.[this._config?.entity],e=1,o=6;return this._config&&this._visibleFeatures(t).length&&(this._featurePosition()==="inline"&&(o=12),e+=this._featureRows()),this._config?.vertical&&(e++,o=3),{columns:6,rows:e,min_columns:o,min_rows:e}}connectedCallback(){super.connectedCallback(),this._config&&zt(this._config.entity)}disconnectedCallback(){super.disconnectedCallback(),this._dialogOpen=!1}updated(t){if(!(!this._config||!this.hass)&&(t.has("hass")||t.has("_config"))){let e=t.get("hass"),o=t.get("_config");(!e||!o||e.themes!==this.hass.themes||o.theme!==this._config.theme)&&ie(this,this.hass.themes,this._config.theme)}}_secondary(t){let e=this.hass,s=(t.attributes.hvac_action?e.formatEntityAttributeValue?.(t,"hvac_action"):null)||e.formatEntityState?.(t)||t.state,r=t.attributes.current_temperature!=null?e.formatEntityAttributeValue?.(t,"current_temperature"):null;return[s,r].filter(Boolean).join(" \xB7 ")}render(){if(!this.hass||!this._config)return h;let t=this.hass.states[this._config.entity];if(!t)return c`<hui-warning>${oe(this.hass,this._config.entity)}</hui-warning>`;let e=dt(t),o=t.attributes.hvac_action,s=Ai(t)?null:_o[o],r=S(t),a=t.state==="unavailable",n=this._layout(t),l=a?"var(--state-unavailable-color)":ue(r);return c`
      <ha-card style="--tile-color: ${l}">
        <div
          class="background"
          role="button"
          tabindex="0"
          @click=${()=>this._dialogOpen=!0}
          @keydown=${u=>{(u.key==="Enter"||u.key===" ")&&(this._dialogOpen=!0)}}
        ></div>
        <div
          class="container ${n.inline.length?"inline":""} ${n.inline.length&&n.below.length?"has-features-below":""}"
        >
          <div class="row">
          <div class="content ${this._config.vertical?"vertical":""}">
            <div class="icon">
              <ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>
              ${s?c`<div class="badge" style="--badge-color: ${yo(o)}">
                    <ha-icon .icon=${s}></ha-icon>
                  </div>`:h}
            </div>
            <div class="info">
              <span class="primary">${it(this.hass,t,this._config.name)}</span>
              <span class="secondary">${this._secondary(t)}</span>
            </div>
            <domo-status-icons
              ?window-open=${e.windowOpen}
              ?absent=${e.absent}
            ></domo-status-icons>
          </div>
          ${n.inline.length?c`<hui-card-features
                class="features-inline"
                .hass=${this.hass}
                .context=${this._featureContext}
                .color=${this._config.color}
                .features=${n.inline}
              ></hui-card-features>`:h}
          </div>
          ${n.below.length?c`<hui-card-features
                class="features"
                .columns=${n.columns}
                .hass=${this.hass}
                .context=${this._featureContext}
                .color=${this._config.color}
                .features=${n.below}
              ></hui-card-features>`:h}
        </div>
        ${this._dialogOpen?c`<domo-thermostat-dialog
              .hass=${this.hass}
              entity-id=${this._config.entity}
              step-minutes=${this._config.step_minutes}
              @closed=${()=>this._dialogOpen=!1}
            ></domo-thermostat-dialog>`:h}
      </ha-card>
    `}};d(xt,"properties",{hass:{attribute:!1},_config:{state:!0},_dialogOpen:{state:!0}}),d(xt,"styles",_`
    :host {
      display: block;
    }
    ha-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      overflow: hidden;
    }
    .background {
      position: absolute;
      inset: 0;
      margin: calc(-1 * var(--ha-card-border-width, 1px));
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
      overflow: hidden;
      cursor: pointer;
      transition: background-color 180ms ease-in-out;
    }
    .background:active {
      background: rgba(var(--rgb-primary-text-color, 127, 127, 127), 0.06);
    }
    .container {
      position: relative;
      margin: calc(-1 * var(--ha-card-border-width, 1px));
      display: flex;
      flex-direction: column;
      flex: 1;
      pointer-events: none;
    }
    .content {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 10px;
      min-height: var(--row-height, 56px);
      min-width: 0;
      box-sizing: border-box;
    }
    .content.vertical {
      flex-direction: column;
      text-align: center;
      justify-content: center;
      padding: 10px var(--ha-space-2, 8px);
    }
    .content.vertical .info {
      flex: none;
      width: 100%;
      align-items: center;
    }
    .content.vertical .info > * {
      max-width: 100%;
    }
    .content.vertical domo-status-icons {
      position: absolute;
      top: 8px;
      right: 8px;
    }
    .icon {
      position: relative;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    }
    .icon ha-state-icon {
      position: relative;
      --mdc-icon-size: 24px;
      color: var(--tile-color);
      --icon-primary-color: var(--tile-color);
      transition: color 180ms ease-in-out;
    }
    .badge {
      position: absolute;
      top: -3px;
      right: -3px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: var(--badge-color);
      color: var(--white-color, #fff);
      transition: background-color 180ms ease-in-out;
    }
    .badge ha-icon {
      --mdc-icon-size: 12px;
      display: flex;
    }
    .info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .primary,
    .secondary {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .primary {
      font-size: var(--ha-font-size-m, 14px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: var(--ha-line-height-normal, 1.5);
      letter-spacing: 0.1px;
      color: var(--primary-text-color);
    }
    .secondary {
      font-size: var(--ha-font-size-s, 12px);
      font-weight: var(--ha-font-weight-normal, 400);
      line-height: var(--ha-line-height-condensed, 1.2);
      letter-spacing: 0.4px;
      color: var(--primary-text-color);
    }
    domo-status-icons {
      flex: none;
    }
    .row {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .container.inline .row {
      flex-direction: row;
    }
    hui-card-features {
      --feature-color: var(--tile-color);
      pointer-events: auto;
    }
    .features {
      padding: 0 12px 12px 12px;
    }
    .container.inline .content {
      flex: 1;
    }
    .features-inline {
      flex: none;
      align-self: center;
      width: calc(50% - 12px);
      --feature-columns: 2;
      --feature-height: 36px;
      padding: 0 12px 0 0;
    }
    .container.inline.has-features-below .features {
      --ha-card-feature-column-gap: 24px;
    }
  `);var $t=class extends g{_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}render(){return c`<div class="panel">
      <div class="title">${m(this.hass,"dayTitle")}</div>
      <div class="chips">
        ${X.map(t=>c`<button class="chip ${t===this.day?"on":""}" @click=${()=>this._fire("select",t)}>
            ${m(this.hass,t)}
          </button>`)}
      </div>
      <div class="btns">
        <button @click=${()=>this._fire("cancel")}>${m(this.hass,"cancel")}</button>
      </div>
    </div>`}};d($t,"properties",{hass:{attribute:!1},day:{type:String}}),d($t,"styles",_`
    :host {
      position: absolute;
      inset: 0;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.55);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .panel {
      width: 86%;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 16px;
      padding: 20px;
      box-sizing: border-box;
    }
    .title {
      font-size: 1.15rem;
      font-weight: 600;
      text-align: center;
      margin-bottom: 16px;
    }
    .chips {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
    }
    .chip {
      min-width: 0;
      padding: 9px 4px;
      border-radius: 24px;
      border: 2px solid transparent;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.2));
      font-weight: 700;
      text-align: center;
    }
    .chip.on {
      color: var(--primary-color);
      background-image: linear-gradient(rgba(var(--rgb-primary-color, 3, 169, 244), 0.14), rgba(var(--rgb-primary-color, 3, 169, 244), 0.14));
    }
    .btns {
      display: flex;
      margin-top: 20px;
    }
    .btns button {
      flex: 1;
      padding: 11px;
      border-radius: 24px;
      font-weight: 700;
      color: var(--primary-color);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.14);
    }
  `);var Lo="important",Ci=" !"+Lo,ye=ft(class extends ut{constructor(i){if(super(i),i.type!==he.ATTRIBUTE||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((t,e)=>{let o=i[e];return o==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(i,[t]){let{style:e}=i.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?e.removeProperty(o):e[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(Ci);o.includes("-")||r?e.setProperty(o,r?s.slice(0,-11):s,r?Lo:""):e[o]=s}}return C}});var zo=_`
  :host {
    position: relative;
    display: block;
    height: 100%;
  }
  ha-card {
    position: relative;
    height: 100%;
    width: 100%;
    padding: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }

  .title {
    width: 100%;
    font-size: var(--ha-font-size-l, 16px);
    line-height: var(--ha-line-height-expanded, 1.5);
    padding: 8px 30px 8px 30px;
    margin: 0;
    text-align: center;
    box-sizing: border-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex: none;
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    max-width: 100%;
    box-sizing: border-box;
    flex: 1;
  }

  .container:before {
    content: "";
    display: block;
    padding-top: 100%;
  }

  .container > * {
    padding: 8px;
  }

  .container > .status {
    position: absolute;
    padding: 0;
  }

  .more-info {
    position: absolute;
    cursor: pointer;
    top: 0;
    right: 0;
    inset-inline-end: 0px;
    inset-inline-start: initial;
    border-radius: var(--ha-border-radius-pill, 9999px);
    color: var(--secondary-text-color);
    direction: var(--direction);
  }

  .chips {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    justify-content: center;
    gap: 12px;
    width: max-content;
    max-width: 100%;
    box-sizing: border-box;
    flex: none;
    padding: 0 12px 12px 12px;
  }
  .chips > * {
    display: block;
    width: auto;
    min-width: 0;
  }

  hui-card-features {
    width: 100%;
    flex: none;
    padding: 0 12px 12px 12px;
  }
`;var He=[I,N,K].map(i=>`custom:${i}`),wt=class extends g{static getConfigElement(){return document.createElement(Yt)}static getStubConfig(t,e,o){let r=[...e||[],...o||[]].find(n=>n.startsWith("climate.")),a=Object.keys(t?.states||{}).find(n=>n.startsWith("climate."));return{type:`custom:${Et}`,entity:r||a||""}}constructor(){super(),this._featureContext={},this._ready=!1,this._dialogOpen=!1,this._dialogProgram=!1,this._resizeObserver=new ResizeObserver(()=>this._measure())}getCardSize(){return 7}setConfig(t){if(!t||!t.entity||!qt.includes(t.entity.split(".")[0]))throw new Error("Specify an entity from within the climate or water_heater domain");let e=Number(t.step_minutes);this._config={...t,step_minutes:Wt.includes(e)?e:Gt},this._featureContext={entity_id:t.entity}}_renderOwnFeatures(){let t=this._config.entity,e=this.hass.states[t];if(!e)return h;let o=(this._config.features||[]).map(s=>s.type).filter((s,r,a)=>He.includes(s)&&a.indexOf(s)===r).map(s=>s===`custom:${I}`?c`<domo-thermostat-modes-feature
            .hass=${this.hass}
            .context=${this._featureContext}
          ></domo-thermostat-modes-feature>`:s===`custom:${N}`?Dt(this.hass,this._featureContext)?c`<domo-thermostat-crono-feature
                .hass=${this.hass}
                .context=${this._featureContext}
              ></domo-thermostat-crono-feature>`:h:Ie(e)?c`<domo-thermostat-fan-feature
              .hass=${this.hass}
              .context=${this._featureContext}
            ></domo-thermostat-fan-feature>`:h);return o.length?c`<div class="chips">${o}</div>`:h}getGridOptions(){let e=5,o=2,s=6,r=this._config?.features||[],a=r.filter(l=>He.includes(l.type)).length,n=r.length-a+(a?1:0);if(n){let l=Math.ceil(n*2/3);e+=l,o+=l}return{columns:12,rows:e,min_columns:s,min_rows:o}}connectedCallback(){super.connectedCallback(),this._resizeObserver.observe(this),this._config&&zt(this._config.entity).then(()=>{this._ready=!0})}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver.disconnect(),this._dialogOpen=!1,this._dialogProgram=!1}_measure(){let e=this.shadowRoot?.querySelector(".container")?.clientHeight;this._controlMaxWidth=e?`${e}px`:void 0,this._placeOverlays()}_placeOverlays(){let t=this.shadowRoot?.querySelector(".container"),e=t?.querySelector("ha-state-control-climate-temperature");if(!e)return;let o=this.hass?.states[this._config.entity],s=()=>se(e,!!o&&st(o));s(),e.updateComplete?.then(s),re(t,e,t.querySelector(".status"))}_handleMoreInfo(){ot(this._config.entity)==="climate"?(this._dialogProgram=!1,this._dialogOpen=!0):v(this,"hass-more-info",{entityId:this._config.entity})}_handleOpenProgram(t){t.preventDefault(),t.stopPropagation(),this._dialogProgram=!0,this._dialogOpen=!0}updated(t){if(super.updated(t),!this._config||!this.hass||((t.has("_ready")||t.has("_config"))&&this._measure(),t.has("hass")&&this._placeOverlays(),!t.has("hass")&&!t.has("_config")))return;let e=t.get("hass"),o=t.get("_config");(!e||!o||e.themes!==this.hass.themes||o.theme!==this._config.theme)&&ie(this,this.hass.themes,this._config.theme)}render(){let t=(this._config?.features||[]).filter(l=>!He.includes(l.type));if(!this.hass||!this._config)return h;let e=this.hass.states[this._config.entity];if(!e)return c`<hui-warning>
        ${oe(this.hass,this._config.entity)}
      </hui-warning>`;this._ready||zt(this._config.entity).then(()=>{this._ready=!0});let o=ot(e.entity_id),s=it(this.hass,e,this._config.name),r=mo(e),a=this._controlMaxWidth,n=o==="climate"?dt(e):{};return c`
      <ha-card @domo-open-program=${this._handleOpenProgram}>
        <p class="title">${s}</p>
        <div class="container">
          ${o==="water_heater"?c`<ha-state-control-water_heater-temperature
                style=${ye({maxWidth:a})}
                prevent-interaction-on-scroll
                show-current
                .stateObj=${e}
              ></ha-state-control-water_heater-temperature>`:c`<ha-state-control-climate-temperature
                style=${ye({maxWidth:a})}
                prevent-interaction-on-scroll
                .hass=${this.hass}
                .showCurrentAsPrimary=${this._config.show_current_as_primary}
                show-secondary
                .stateObj=${e}
              ></ha-state-control-climate-temperature>`}
          ${o==="climate"?c`<domo-status-icons
                class="floating status"
                ?window-open=${n.windowOpen}
                ?absent=${n.absent}
              ></domo-status-icons>`:h}
        </div>
        <ha-icon-button
          class="more-info"
          .label=${this.hass.localize("ui.panel.lovelace.cards.show_more_info")}
          .path=${Be}
          @click=${this._handleMoreInfo}
          tabindex="0"
        ></ha-icon-button>
        ${this._renderOwnFeatures()}
        ${t.length?c`<hui-card-features
              style=${ye({"--feature-color":r})}
              .hass=${this.hass}
              .context=${this._featureContext}
              .features=${t}
            ></hui-card-features>`:h}
        ${this._dialogOpen?c`<domo-thermostat-dialog
              .hass=${this.hass}
              entity-id=${this._config.entity}
              step-minutes=${this._config.step_minutes}
              ?open-program=${this._dialogProgram}
              @closed=${()=>{this._dialogOpen=!1,this._dialogProgram=!1}}
            ></domo-thermostat-dialog>`:h}
      </ha-card>
    `}};d(wt,"properties",{hass:{attribute:!1},_config:{state:!0},_featureContext:{state:!0},_controlMaxWidth:{state:!0},_ready:{state:!0},_dialogOpen:{state:!0},_dialogProgram:{state:!0}}),d(wt,"styles",zo);var Ti=[["domo-status-icons",ht],["domo-feature-button",lt],["domo-feature-select",ct],["domo-program-dial",mt],["domo-hour-zoom",gt],["domo-temp-fields",_t],["domo-copy-dialog",pt],["domo-day-dialog",$t],["domo-thermostat-dialog",yt],[I,Vt],[N,Ft],[K,Bt],[R,vt],["domo-features-editor",bt],[Yt,U],[Zt,ge],[Et,wt],[St,xt]],Oi=[[Et,"Domo Thermostat","Replica della Thermostat Card nativa per i termostati dell'integrazione domo."],[St,"Domo Thermostat Mosaico","Replica della card Mosaico nativa con caratteristiche (pulsanti modalit\xE0, ventilatore, temperatura), Jolly e icone finestra/presenza."]],ki=1e4;async function Mi(){await Promise.race([window.customElements.whenDefined("home-assistant"),new Promise(i=>setTimeout(i,ki))]);for(let[i,t]of Ti)window.customElements.get(i)||window.customElements.define(i,t);window.customCards=window.customCards||[];for(let[i,t,e]of Oi)window.customCards.some(o=>o.type===i)||window.customCards.push({type:i,name:t,description:e,preview:!0})}Mi();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/unsafe-svg.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
