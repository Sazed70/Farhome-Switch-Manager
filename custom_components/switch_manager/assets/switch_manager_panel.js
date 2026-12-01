/*! Farhome modifications 2026-11-06; based on Home Assistant Switch Manager. GPLv3; third-party terms: assets/THIRD_PARTY_NOTICES.txt. */
function t(t,e,i,s){var a,o=arguments.length,n=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var r=t.length-1;r>=0;r--)(a=t[r])&&(n=(o<3?a(n):o>3?a(e,i,n):a(e,i))||n);return o>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),a=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)},r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,v=g.trustedTypes,b=v?v.emptyScript:"",m=g.reactiveElementPolyfillSupport,f=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?b:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!l(t,e),x={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=x){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);a?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),a=e.litNonce;void 0!==a&&s.setAttribute("nonce",a),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const o=a.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const o=this.constructor;if(!1===s&&(a=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??y)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[f("elementProperties")]=new Map,$[f("finalized")]=new Map,m?.({ReactiveElement:$}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,k=t=>t,C=w.trustedTypes,A=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+D,z=`<${E}>`,L=document,M=()=>L.createComment(""),H=t=>null===t||"object"!=typeof t&&"function"!=typeof t,V=Array.isArray,T="[ \t\n\f\r]",q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,N=/>/g,B=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,R=/"/g,O=/^(?:script|style|textarea|title)$/i,U=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),j=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),W=new WeakMap,Z=L.createTreeWalker(L,129);function Q(t,e){if(!V(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,o=0;const n=t.length-1,r=this.parts,[l,c]=((t,e)=>{const i=t.length-1,s=[];let a,o=2===e?"<svg>":3===e?"<math>":"",n=q;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===q?"!--"===l[1]?n=P:void 0!==l[1]?n=N:void 0!==l[2]?(O.test(l[2])&&(a=RegExp("</"+l[2],"g")),n=B):void 0!==l[3]&&(n=B):n===B?">"===l[0]?(n=a??q,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?B:'"'===l[3]?R:I):n===R||n===I?n=B:n===P||n===N?n=q:(n=B,a=void 0);const h=n===B&&t[e+1].startsWith("/>")?" ":"";o+=n===q?i+z:c>=0?(s.push(r),i.slice(0,c)+S+i.slice(c)+D+h):i+D+(-2===c?e:h)}return[Q(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]})(t,e);if(this.el=K.createElement(l,i),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Z.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=c[o++],i=s.getAttribute(t).split(D),n=/([.?@])?(.*)/.exec(e);r.push({type:1,index:a,name:n[2],strings:i,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?it:X}),s.removeAttribute(t)}else t.startsWith(D)&&(r.push({type:6,index:a}),s.removeAttribute(t));if(O.test(s.tagName)){const t=s.textContent.split(D),e=t.length-1;if(e>0){s.textContent=C?C.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],M()),Z.nextNode(),r.push({type:2,index:++a});s.append(t[e],M())}}}else if(8===s.nodeType)if(s.data===E)r.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(D,t+1));)r.push({type:7,index:a}),t+=D.length-1}a++}}static createElement(t,e){const i=L.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,s){if(e===j)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const o=H(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=J(t,a._$AS(t,e.values),a,s)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??L).importNode(e,!0);Z.currentNode=s;let a=Z.nextNode(),o=0,n=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new Y(a,a.nextSibling,this,t):1===r.type?e=new r.ctor(a,r.name,r.strings,this,t):6===r.type&&(e=new st(a,this,t)),this._$AV.push(e),r=i[++n]}o!==r?.index&&(a=Z.nextNode(),o++)}return Z.currentNode=L,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Y{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),H(t)?t===F||null==t||""===t?(this._$AH!==F&&this._$AR(),this._$AH=F):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>V(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==F&&H(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new G(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new K(t)),e}k(t){V(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new Y(this.O(M()),this.O(M()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=F,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(t,e=this,i,s){const a=this.strings;let o=!1;if(void 0===a)t=J(this,t,e,0),o=!H(t)||t!==this._$AH&&t!==j,o&&(this._$AH=t);else{const s=t;let n,r;for(t=a[0],n=0;n<a.length-1;n++)r=J(this,s[i+n],e,n),r===j&&(r=this._$AH[n]),o||=!H(r)||r!==this._$AH[n],r===F?t=F:t!==F&&(t+=(r??"")+a[n+1]),this._$AH[n]=r}o&&!s&&this.j(t)}j(t){t===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===F?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==F)}}class it extends X{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??F)===j)return;const i=this._$AH,s=t===F&&i!==F||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==F&&(i===F||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const at={I:Y},ot=w.litHtmlPolyfillSupport;ot?.(K,Y),(w.litHtmlVersions??=[]).push("3.3.2");const nt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let rt=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new Y(e.insertBefore(M(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};rt._$litElement$=!0,rt.finalized=!0,nt.litElementHydrateSupport?.({LitElement:rt});const lt=nt.litElementPolyfillSupport;lt?.({LitElement:rt}),(nt.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:y},ht=(t=dt,e,i)=>{const{kind:s,metadata:a}=i;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return pt({...t,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const gt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function vt(t,e){return(i,s,a)=>{const o=e=>e.renderRoot?.querySelector(t)??null;if(e){const{get:t,set:e}="object"==typeof s?i:a??(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return gt(i,s,{get(){let i=t.call(this);return void 0===i&&(i=o(this),(null!==i||this.hasUpdated)&&e.call(this,i)),i}})}return gt(i,s,{get(){return o(this)}})}}function bt(t,e){return Promise.race([t,new Promise((t,i)=>setTimeout(()=>i(new Error(`Timeout ${e}`)),1e4))])}const mt={title:"Pulsanti",rooms:"Stanze",no_room:"Senza stanza",unassociated:"Da associare",gestures:"Gesti",function:"Funzione",target:"Destinatario",target_type:"Tipo di destinatario",light:"Luce",fan:"Ventilatore",switch:"Presa / interruttore",scene:"Scena",script:"Script",action_toggle:"Accendi / spegni",action_on:"Accendi",action_off:"Spegni",action_increase:"Aumenta",action_decrease:"Riduci",action_activate:"Attiva scena",action_run:"Esegui script",save:"Salva gesti",cancel:"Annulla",back:"Indietro",loading:"Caricamento…",retry:"Riprova",managed:"Configurato in Farhome",external:"Gestito esternamente",unknown:"Da verificare",verified:"Blueprint verificato",unverified:"Compatibilità da verificare",advanced:"Sequenza avanzata",dirty:"Modifiche non salvate",empty_room:"Nessun pulsante in questa stanza.",select_device:"Scegli un pulsante per configurare i gesti.",legacy:"Editor originale",unavailable:"Non disponibile",mode:"Modalità",step_brightness:"Passo luminosità (%)",step_speed:"Passo velocità (%)",transition:"Transizione (s)",brightness:"Luminosità (%)",kelvin:"Temperatura colore (K)",percentage:"Velocità (%)"},ft={title:"Buttons",rooms:"Rooms",no_room:"No room",unassociated:"Unassigned",gestures:"Gestures",function:"Function",target:"Target",target_type:"Target type",light:"Light",fan:"Fan",switch:"Plug / switch",scene:"Scene",script:"Script",action_toggle:"Toggle",action_on:"Turn on",action_off:"Turn off",action_increase:"Increase",action_decrease:"Decrease",action_activate:"Activate scene",action_run:"Run script",save:"Save gestures",cancel:"Cancel",back:"Back",loading:"Loading…",retry:"Retry",managed:"Configured in Farhome",external:"Managed externally",unknown:"To verify",verified:"Verified blueprint",unverified:"Compatibility unverified",advanced:"Advanced sequence",dirty:"Unsaved changes",empty_room:"No buttons in this room.",select_device:"Choose a button to configure its gestures.",legacy:"Original editor",unavailable:"Unavailable",mode:"Mode",step_brightness:"Brightness step (%)",step_speed:"Speed step (%)",transition:"Transition (s)",brightness:"Brightness (%)",kelvin:"Color temperature (K)",percentage:"Speed (%)"},_t={selector:["Selettore di luci","Light selector"],helper:["Helper luci","Light helper"],link_helper:["Collega helper esistente","Link existing helper"],helper_pending:["Salva gesti per registrare il collegamento.","Save gestures to keep the link."],helper_requires_disabled:["Disattiva la configurazione prima di collegare un elenco.","Disable the configuration before linking a list."],create_light_list:["Crea nuovo elenco","Create a new list"],light_list_name:["Nome elenco luci","Light list name"],create_and_link:["Crea e collega","Create and link"],create_list_note:["I nuovi elenchi compaiono nella categoria Farhome degli Helper di Home Assistant. Usa Salva gesti per registrare il collegamento al pulsante.","New lists appear in the Farhome category on the Home Assistant Helpers page. Save gestures to keep the link to this controller."],helper_name_exists:["Esiste già un elenco con questo nome. Cambia nome oppure collega l’elenco esistente.","A list with this name already exists. Choose another name or link the existing list."],helper_created_unavailable:["L’elenco risulta salvato, ma l’entità helper non è ancora disponibile. Riprova o cercalo tra gli helper esistenti.","The list was saved, but the helper entity is unavailable. Try again or look for it among existing helpers."],ordered_lights:["Elenco ordinato","Ordered lights"],active_light:["Luce attiva","Active light"],initial_light:["Luce iniziale","Initial light"],active_missing:["Destinatario attivo non disponibile","Active target unavailable"],no_initial:["Nessuna luce iniziale configurata","No initial light configured"],apply_list:["Applica elenco","Apply list"],list_applied:["Elenco applicato","List applied"],reload_list:["Ricarica elenco","Reload list"],add_light:["Aggiungi luce","Add light"],light_to_add:["Luce da aggiungere","Light to add"],up:["Sposta su","Move up"],down:["Sposta giù","Move down"],remove:["Rimuovi","Remove"],yaml_readonly:["Definito in YAML o origine non risolta: elenco in sola lettura.","Defined in YAML or unresolved origin: read-only list."],controller_readonly:["Il controller deve essere attivo e migrato per modificare l’elenco.","The controller must be active and migrated to edit the list."],known_dependencies:["Riferimenti conosciuti","Known references"],dependencies_notice:["Questo elenco può essere usato anche altrove. I riferimenti mostrati non sono un inventario completo delle dipendenze.","This list may be used elsewhere. The references shown are not a complete dependency inventory."],dependencies_ack:["Ho verificato le dipendenze note di questo helper.","I have checked this helper’s known dependencies."],list_invalid:["Scegli almeno una luce esistente, senza duplicati, e sostituisci le selezioni rimosse.","Choose at least one existing light without duplicates, and replace removed selections."],helper_draft_pending:["Applica l’elenco o scartane la bozza prima di uscire; Salva gesti non modifica l’helper.","Apply the list or discard its draft before leaving; Save gestures does not change the helper."],fixed_target:["Destinatario fisso","Fixed target"],use_selector:["Usa selettore per questo gesto","Use selector for this gesture"],confirm_selector:["Conferma gesto selettore","Confirm selector gesture"],all_lights_in:["Tutte le luci di:","All lights in:"],all_devices_in:["Tutti i dispositivi di:","All devices in:"],individual_entities:["Dispositivi singoli","Single devices"],light_tone:["Tonalità della luce","Light tone"],light_white:["Bianco","White"],light_color:["Colore","Color"],light_default:["Predefinita","Default"],light_use_default:["Usa valore predefinito","Use default value"],light_default_tone:["Tonalità predefinita","Default tone"],light_preview:["Anteprima sul pannello","On-screen preview"],light_warm:["Calda","Warm"],light_cool:["Fredda","Cool"],light_custom_color:["Colore personalizzato","Custom color"],light_palette:["Tavolozza","Palette"],light_blue:["Azzurro","Sky blue"],light_lavender:["Lavanda","Lavender"],light_pink:["Rosa","Pink"],light_amber:["Ambra","Amber"],selector_function:["Funzione selettore","Selector function"],next_light:["Seleziona luce successiva","Select next light"],dim_up:["Aumenta luminosità selezionata","Increase selected brightness"],dim_down:["Riduci luminosità selezionata","Decrease selected brightness"],selector_summary:["Verrà sostituito soltanto questo gesto. Gli altri gesti, inclusi doppio click, pressione prolungata e feedback avanzati, restano invariati.","Only this gesture will be replaced. Other gestures, including double click, hold and advanced feedback, stay unchanged."],selector_no_dim:["La regolazione luminosità è disponibile solo se tutte le luci dell’elenco la supportano.","Brightness dimming is available only when every light in the list supports it."],configuration:["Configurazione","Configuration"],choose_configuration:["Scegli una configurazione","Choose a configuration"],add_button:["Aggiungi pulsante","Add controller"],registered_device:["Dispositivo registrato","Registered device"],add_to_list:["Aggiungi alla lista","Add to list"],associate_device:["Dispositivo da associare","Device to associate"],link_config:["Collega configurazione","Link configuration"],no_unassociated:["Nessuna configurazione da associare.","No unassigned configurations."],blueprint:["Modello / blueprint","Model / blueprint"],identifier:["Identificatore eventi","Event identifier"],name:["Nome","Name"],blueprint_use:["Usa suggerimento","Use suggestion"],blueprint_search:["Cerca blueprint","Search blueprints"],blueprint_no_results:["Nessun blueprint corrispondente.","No matching blueprints."],blueprint_change:["Cambia blueprint","Change blueprint"],blueprint_change_preview:["Anteprima cambio blueprint","Blueprint change preview"],blueprint_change_apply:["Applica cambio alla bozza","Apply change to draft"],blueprint_change_notice:["Dopo il salvataggio, la configurazione andrà riattivata.","After saving, enable the configuration again."],blueprint_change_keep:["Azioni mantenute","Actions kept"],blueprint_change_removed:["Gesti da riconfigurare","Gestures to configure again"],blueprint_change_identifier:["Inserisci l’identificatore eventi del nuovo blueprint.","Enter the new blueprint’s event identifier."],blueprint_suggested:["Blueprint suggerito","Suggested blueprint"],blueprint_assigned:["Blueprint associato","Assigned blueprint"],blueprint_model_match:["Corrisponde al modello rilevato.","Matches the detected model."],blueprint_mode_match:["Corrisponde al modello e alla modalità Zigbee2MQTT","Matches the model and Zigbee2MQTT mode"],blueprint_mode_unknown:["La modalità Zigbee2MQTT non è ancora disponibile. Scegli il profilo in base alla modalità del dispositivo.","The Zigbee2MQTT mode is not available yet. Choose the profile for the device mode."],blueprint_if_event:["Se è in modalità eventi (event)","If set to event mode"],blueprint_if_command:["Se è in modalità a comandi","If set to command mode"],blueprint_no_suggestion:["Nessun blueprint suggerito. Verifica il modello e la modalità prima di scegliere dal catalogo.","No blueprint suggested. Check the model and mode before choosing from the catalog."],create_draft:["Crea bozza disabilitata","Create disabled draft"],prepare:["Prepara configurazione Farhome","Prepare Farhome configuration"],external_notice:["La gestione esterna resta attiva. Puoi preparare una configurazione Farhome disabilitata; il passaggio richiede una verifica separata.","External management remains active. Prepare a disabled Farhome configuration; switching requires a separate check."],no_config:["Non ci sono configurazioni associate a questo dispositivo.","No configuration is associated with this device."],choose:["Scegli…","Choose…"],button:["Tasto","Button"],configure_quick:["Configura azione rapida","Configure quick action"],other_actions:["Altre azioni","Other actions"],no_action:["Nessuna azione","No action"],advanced_notice:["Questa sequenza viene conservata integralmente. Puoi modificarla nell’editor Home Assistant.","This sequence is preserved in full. Edit it with the Home Assistant editor."],replace_advanced:["Sostituire la sequenza avanzata di questo gesto? Ritardi, condizioni e altre azioni saranno sostituiti dalla nuova azione rapida.","Replace this gesture’s advanced sequence? Delays, conditions and other actions will be replaced by the new quick action."],replace:["Sostituisci questo gesto","Replace this gesture"],saved:["Salvato","Saved"],saving:["Salvataggio…","Saving…"],reload:["Ricarica dal server","Reload from server"],stay:["Resta","Stay"],discard:["Scarta","Discard"],save_leave:["Salva e prosegui","Save and continue"],leave_question:["Ci sono modifiche non salvate. Come vuoi proseguire?","There are unsaved changes. How do you want to continue?"],setup:["Associazione e attivazione","Binding and activation"],verify_activation:["Verifica prima di attivare","Verify before enabling"],verify_activation_details:["Controlla che dispositivo, blueprint e identificatore corrispondano e che nessun’altra automazione attiva usi questi eventi.","Check that the device, blueprint and identifier match and that no other active automation uses these events."],confirm_activation:["Conferma e attiva","Confirm and enable"],enable:["Attiva configurazione","Enable configuration"],disable:["Disattiva configurazione","Disable configuration"],disabled:["Disabilitata","Disabled"],enabled:["Attiva","Enabled"],delete_configuration:["Elimina configurazione","Delete configuration"],delete_configuration_confirm:["Elimina definitivamente","Delete permanently"],delete_configuration_notice:["La configurazione selezionata e i suoi gesti verranno eliminati definitivamente.","The selected configuration and its gestures will be permanently deleted."],delete_configuration_error:["Impossibile eliminare la configurazione.","Could not delete the configuration."],invalid_form:["Controlla destinatario, funzione e parametri prima di salvare.","Check target, function and parameters before saving."],load_error:["Lettura non riuscita. Riprova.","Could not load. Try again."],save_error:["Salvataggio non riuscito.","Could not save."],activation_error:["Impossibile cambiare lo stato della configurazione.","Could not change the configuration status."],error_conflict:["I dati sono stati modificati altrove. Ricarica prima di riprovare.","The data changed elsewhere. Reload before trying again."],error_not_found:["L’elemento richiesto non è più disponibile.","The requested item is no longer available."],error_validation:["I dati non sono validi. Controlla la configurazione e riprova.","The data is invalid. Check the configuration and try again."],error_activation_blocked:["Controlla il dispositivo, il blueprint e le automazioni che usano gli stessi eventi. Il collegamento di un helper richiede una configurazione attiva e verificata.","Check the device, the blueprint and automations that use the same events. Linking a helper requires an active, verified configuration."],error_activation_conflict:["Un’altra configurazione o automazione usa questi eventi. Controlla i gestori esistenti prima di attivare.","Another configuration or automation uses these events. Check the existing handlers before enabling."],error_partial_write:["Le modifiche potrebbero essere state salvate solo in parte. Ricarica e verifica lo stato prima di riprovare.","Some changes may have been saved. Reload and check the current state before trying again."],error_read_only:["L’elemento è in sola lettura.","This item is read-only."],error_dependencies:["Conferma di aver controllato i riferimenti condivisi prima di applicare le modifiche.","Confirm that you checked the shared references before applying changes."],error_replacement:["Scegli le luci attiva e iniziale prima di rimuoverle dall’elenco.","Choose replacements for the active and initial lights before removing them."],error_helper:["Impossibile completare la richiesta al gestore degli helper.","Could not complete the request to the helper manager."],error_unauthorized:["Questa operazione richiede i permessi di amministratore.","This operation requires administrator permissions."],mqtt_unavailable:["MQTT non è disponibile.","MQTT is unavailable."],zigbee2mqtt_not_discovered:["Nessuna istanza Zigbee2MQTT rilevata.","No Zigbee2MQTT instance detected."],zigbee2mqtt_definitions_timeout:["Zigbee2MQTT non ha inviato tutti i dati dei dispositivi in tempo.","Zigbee2MQTT did not send all device data in time."],inventory_warning:["Alcuni dati dei dispositivi non sono disponibili.","Some device data is unavailable."],config_count_one:["configurazione","configuration"],config_count_many:["configurazioni","configurations"],reference_automation:["Automazione","Automation"],reference_config:["Configurazione","Configuration"],custom_zigbee2mqtt_image:["Zigbee2MQTT · Immagine personalizzata","Zigbee2MQTT · Custom image"],mode_single:["Singola","Single"],mode_restart:["Riavvia","Restart"],mode_queued:["In coda","Queued"],mode_parallel:["In parallelo","Parallel"],no_blueprint:["Blueprint non disponibile. Puoi sceglierne un altro in Associazione e attivazione.","Blueprint unavailable. Choose another in Binding and activation."],mismatch_notice:["I pulsanti salvati non corrispondono al blueprint attuale. Allinea la configurazione prima di modificare i gesti.","Saved buttons do not match the current blueprint. Align the configuration before editing gestures."],fix_mismatch:["Allinea al blueprint","Align with blueprint"],migration_draft:["Bozza Farhome disabilitata: nessun gestore esterno viene modificato.","Disabled Farhome draft: external handlers are unchanged."],no_options:["Nessuna azione supportata per questo destinatario.","No supported action for this target."],loop:["Ripeti fino al rilascio","Repeat until release"],loop_interval:["Intervallo ripetizione (ms)","Repeat interval (ms)"],empty_list:["Nessun controller rilevato. Puoi aggiungerne uno dal registro dispositivi.","No controllers detected. Add one from the device registry."]};function yt(t){return"it"===t?.toLowerCase().split("-")[0]?"it":"en"}function xt(t,e){const i="it"===yt(t);return e in _t?_t[e][i?0:1]:(i?mt:ft)[e]}const $t={conflict:"error_conflict",not_found:"error_not_found",validation_error:"error_validation",invalid_format:"error_validation",activation_blocked:"error_activation_blocked",activation_conflict:"error_activation_conflict",partial_write:"error_partial_write",persistence_failed:"save_error",read_only:"error_read_only",dependencies_acknowledgment_required:"error_dependencies",replacement_required:"error_replacement",helper_api_error:"error_helper",unauthorized:"error_unauthorized",helper_name_exists:"helper_name_exists",helper_created_unavailable:"helper_created_unavailable"};function wt(t,e){const i=t?.code;return"string"==typeof i&&Object.hasOwn($t,i)?$t[i]:e}const kt={press:"Pressione singola","single press":"Pressione singola",single:"Pressione singola","press 2x":"Doppia pressione","double press":"Doppia pressione",double:"Doppia pressione","press 3x":"Tripla pressione","press 4x":"Quattro pressioni","press 5x":"Cinque pressioni","press >4x":"Più di quattro pressioni","press many times":"Pressioni ripetute",hold:"Pressione prolungata",long:"Pressione prolungata","long press":"Pressione prolungata","hold (released)":"Rilascio dopo pressione prolungata",release:"Rilascio",released:"Rilascio","hold (1s)":"Pressione prolungata (1 s)","either hold":"Pressione prolungata di un tasto","hold (step down)":"Pressione prolungata per diminuire","hold (step up)":"Pressione prolungata per aumentare","press (delayed)":"Pressione ritardata","press (on)":"Pressione di accensione","press (off)":"Pressione di spegnimento","both press":"Pressione di entrambi i tasti","both press 2x":"Doppia pressione di entrambi i tasti","both press 3x":"Tripla pressione di entrambi i tasti","both hold":"Pressione prolungata di entrambi i tasti","both init":"Inizio della pressione di entrambi i tasti",init:"Inizio pressione",rotate:"Rotazione","rotate right":"Rotazione oraria","rotate left":"Rotazione antioraria","rotate (stopped)":"Fine rotazione","rotate clockwise start":"Inizio rotazione oraria","rotate clockwise stop":"Fine rotazione oraria","rotate anti-clockwise start":"Inizio rotazione antioraria","rotate anti-clockwise stop":"Fine rotazione antioraria","brightness step up":"Aumento luminosità","brightness step down":"Riduzione luminosità","color temperature step up":"Aumento temperatura colore","color temperature step down":"Riduzione temperatura colore","saturation move":"Variazione saturazione","hue move":"Variazione tonalità","hue stop":"Fine variazione tonalità",toggle:"Accensione / spegnimento","toggle s1":"Commutazione S1","toggle s2":"Commutazione S2",on:"Accensione",off:"Spegnimento",shake:"Scuotimento",fast:"Veloce",slow:"Lento",start:"Avvio",step:"Passo","step up":"Aumento","step down":"Riduzione",repeat:"Ripetizione",motion:"Movimento",person:"Presenza di una persona"};function Ct(t,e){const i=e.trim().toLowerCase();return"it"===yt(t)&&Object.hasOwn(kt,i)?kt[i]:e}const At="switch_manager",St=["single","restart","queued","parallel"];function Dt(t){return t?`/${At}/${t}`:`/${At}`}function Et(t){return`/assets/${At}/${t}`}function zt(t){return`${At}/${t}`}function Lt(t){history.pushState(null,"",t);const e=new Event("location-changed");window.dispatchEvent(e)}function Mt(t){Lt(Dt(`configuration/${encodeURIComponent(t)}`))}async function Ht(t,e,i,s,a=()=>t.isConnected){let o;try{({metadata:o}=await e.callWS({type:zt("configs"),config_id:i}))}catch{return void(a()&&Pt(t,xt(e.language,"load_error")))}a()&&(o?.verified&&o.device_id?Nt(t,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return si}),{title:xt(e.language,"verify_activation"),text:xt(e.language,"verify_activation_details"),confirmText:xt(e.language,"confirm_activation"),dismissText:xt(e.language,"cancel"),confirm:()=>{a()&&s()}}):Mt(i))}function Vt(t){const e={id:null,name:"New Switch",enabled:!0,identifier:"",blueprint:t,valid_blueprint:!0,buttons:[],is_mismatch:!1,rotate:0};return t.buttons.forEach((t,i)=>{e.buttons[i]={actions:[]},t.actions.forEach((t,s)=>{e.buttons[i].actions[s]={mode:St[0],sequence:[]}})}),e}function Tt(t,e,i){const s=new CustomEvent(e,{bubbles:!0,composed:!0,detail:i});t.dispatchEvent(s)}function qt(t){Tt(t,"dialog-closed",{dialog:t.localName})}function Pt(t,e){Tt(t,"hass-notification",{message:e})}function Nt(t,e,i,s){Tt(t,"show-dialog",{dialogTag:e,dialogImport:i,dialogParams:s})}let Bt=class extends rt{constructor(){super(...arguments),this.heading="",this._pressOnBackdrop=!1,this._onKeydown=t=>{"Escape"===t.key&&this._close()}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._onKeydown)}render(){return U`
      <div
        class="backdrop"
        @pointerdown=${this._onBackdropPress}
        @click=${this._onBackdropClick}
      >
        <div class="surface" @click=${this._stop}>
          <div class="header">
            <span class="title">${this.heading}</span>
            <ha-icon-button
              .path=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"}
              label="Close"
              @click=${this._close}
            ></ha-icon-button>
          </div>
          <div class="content"><slot></slot></div>
          <div class="actions"><slot name="actions"></slot></div>
        </div>
      </div>
    `}_stop(t){t.stopPropagation()}_onBackdropPress(t){this._pressOnBackdrop=t.target===t.currentTarget}_onBackdropClick(t){const e=this._pressOnBackdrop;this._pressOnBackdrop=!1,t.target===t.currentTarget&&e&&this._close()}_close(){this.dispatchEvent(new CustomEvent("closed"))}static{this.styles=n`
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .surface {
      background: var(--card-background-color, #1c1c1c);
      color: var(--primary-text-color);
      border-radius: 12px;
      min-width: 300px;
      max-width: 90vw;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 11px 15px -7px rgba(0, 0, 0, 0.2),
        0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);
    }
    .header {
      display: flex;
      align-items: center;
      padding: 12px 12px 0 24px;
    }
    .title {
      flex: 1;
      font-size: 1.25rem;
      font-weight: 500;
    }
    .content {
      padding: 8px 24px 16px;
      overflow-y: auto;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 8px 16px 16px;
    }
    ::slotted(button) {
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      text-transform: uppercase;
      font-weight: 500;
      color: var(--primary-color);
      padding: 8px 12px;
      border-radius: 4px;
    }
    ::slotted(button:hover) {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    ::slotted(button.destructive) {
      color: var(--error-color, #db4437);
    }
  `}};t([pt()],Bt.prototype,"heading",void 0),Bt=t([ct("switch-manager-dialog")],Bt);let It=class extends rt{constructor(){super(...arguments),this._blueprints=[],this._filter="",this._protocol=""}showDialog(t){this._params=t,this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,this._loadBlueprints()}closeDialog(){this._params&&(this._params=void 0,this._blueprints=[],this._filter="",this._protocol="",qt(this))}_protoKey(t){return"event_entity"===t.event_type?(t.service||"").toLowerCase():(t.event_type||"").split(/[._]/)[0]}async _loadBlueprints(){const t=await this.hass.callWS({type:zt("blueprints")});this._blueprints=Object.values(t.blueprints)}render(){if(!this._params)return U``;const t=new Map;for(const e of this._blueprints){const i=this._protoKey(e);i&&t.set(i,(t.get(i)||0)+1)}const e=[...t.entries()].sort((t,e)=>e[1]-t[1]),i=this._blueprints.filter(t=>{const e=!this._filter||t.name.toLowerCase().includes(this._filter.toLowerCase())||t.service.toLowerCase().includes(this._filter.toLowerCase()),i=!this._protocol||this._protoKey(t)===this._protocol;return e&&i});return U`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Select Blueprint">
        <input
          class="search"
          type="text"
          placeholder="Search"
          .value=${this._filter}
          @input=${t=>this._filter=t.target.value}
        />
        <select
          class="protocol"
          .value=${this._protocol}
          @change=${t=>this._protocol=t.target.value}
        >
          <option value="">All (${this._blueprints.length})</option>
          ${e.map(([t,e])=>U`<option value=${t}>${t} (${e})</option>`)}
        </select>
        <div class="blueprints">
          ${i.map(t=>U`
              <ha-card
                outlined
                class="blueprint-item"
                @click=${()=>this._selectBlueprint(t)}
              >
                <div class="card-content">
                  <div class="image">
                    ${t.has_image?U`<img src="${Et(t.id+".png")}" />`:U`<ha-svg-icon
                          .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}
                        ></ha-svg-icon>`}
                  </div>
                  <div class="info">
                    <div class="name">${t.name}</div>
                    <div class="service">${t.service}</div>
                  </div>
                </div>
              </ha-card>
            `)}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
      </switch-manager-dialog>
    `}_selectBlueprint(t){Lt(Dt(`new/${t.id}`)),this.closeDialog()}static{this.styles=n`
    .blueprints {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 8px;
      padding: 8px 0;
      max-height: 60vh;
      overflow-y: auto;
    }
    .blueprint-item {
      cursor: pointer;
    }
    .blueprint-item:hover {
      background: var(--secondary-background-color);
    }
    .card-content {
      text-align: center;
      padding: 8px;
    }
    .image {
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .image img {
      max-width: 100%;
      max-height: 80px;
    }
    .image ha-svg-icon {
      fill: var(--primary-color);
      width: 60px;
      height: 60px;
    }
    .name {
      font-weight: 500;
      margin-top: 8px;
    }
    .service {
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .search,
    .protocol {
      display: block;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 8px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
  `}};t([ut()],It.prototype,"_params",void 0),t([ut()],It.prototype,"_blueprints",void 0),t([ut()],It.prototype,"_filter",void 0),t([ut()],It.prototype,"_protocol",void 0),It=t([ct("switch-manager-dialog-blueprint-selector")],It);var Rt=Object.freeze({__proto__:null,get SwitchManagerDialogBlueprintSelector(){return It}});let Ot=class extends rt{constructor(){super(...arguments),this.path="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",this.label="Menu",this.align="left",this._open=!1,this._onDocClick=t=>{t.composedPath().includes(this)||(this._open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocClick)}render(){return U`
      <ha-icon-button
        .path=${this.path}
        .label=${this.label}
        @click=${this._toggle}
      ></ha-icon-button>
      <div
        class="surface ${this.align}"
        ?hidden=${!this._open}
        @click=${this._onSurfaceClick}
      >
        <slot></slot>
      </div>
    `}_toggle(t){t.stopPropagation(),this._open=!this._open}_onSurfaceClick(t){const e=t.target.closest(".menu-item");e&&e.hasAttribute("disabled")?t.stopPropagation():this._open=!1}static{this.styles=n`
    :host {
      position: relative;
      display: inline-flex;
    }
    .surface {
      position: absolute;
      top: 100%;
      z-index: 9;
      min-width: 200px;
      padding: 8px 0;
      background: var(--card-background-color, var(--paper-card-background-color, #1c1c1c));
      border-radius: 8px;
      box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);
      color: var(--primary-text-color);
    }
    .surface.left {
      right: 0;
    }
    .surface.right {
      left: 0;
    }
    .surface[hidden] {
      display: none;
    }
    ::slotted(.menu-item) {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 0 16px;
      height: 48px;
      cursor: pointer;
      white-space: nowrap;
      box-sizing: border-box;
    }
    ::slotted(.menu-item:hover) {
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.05));
    }
    ::slotted(.menu-item[disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
    ::slotted(.menu-divider) {
      height: 1px;
      margin: 8px 0;
      background: var(--divider-color, rgba(255, 255, 255, 0.12));
    }
    ::slotted(.menu-item.warning) {
      color: var(--error-color, #db4437);
    }
  `}};t([pt()],Ot.prototype,"path",void 0),t([pt()],Ot.prototype,"label",void 0),t([pt()],Ot.prototype,"align",void 0),t([ut()],Ot.prototype,"_open",void 0),Ot=t([ct("switch-manager-menu")],Ot);let Ut=class extends rt{constructor(){super(...arguments),this.label="",this.path="",this.disabled=!1}render(){return U`
      <button type="button" ?disabled=${this.disabled} aria-label=${this.label}>
        <ha-svg-icon .path=${this.path}></ha-svg-icon>
        <span>${this.label}</span>
      </button>
    `}static{this.styles=n`
    :host {
      display: inline-block;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      height: 48px;
      padding: 0 20px 0 16px;
      border: none;
      border-radius: 16px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.1px;
      cursor: pointer;
      box-shadow:
        0 3px 5px -1px rgba(0, 0, 0, 0.2),
        0 6px 10px 0 rgba(0, 0, 0, 0.14),
        0 1px 18px 0 rgba(0, 0, 0, 0.12);
      transition: box-shadow 0.2s;
      white-space: nowrap;
    }
    button:hover,
    button:focus-visible {
      box-shadow:
        0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14),
        0 3px 14px 2px rgba(0, 0, 0, 0.12);
      outline: none;
    }
    button:disabled {
      cursor: default;
      opacity: 0.6;
      box-shadow: none;
    }
    ha-svg-icon {
      width: 24px;
      height: 24px;
    }
  `}};t([pt()],Ut.prototype,"label",void 0),t([pt()],Ut.prototype,"path",void 0),t([pt({type:Boolean,reflect:!0})],Ut.prototype,"disabled",void 0),Ut=t([ct("switch-manager-fab")],Ut);let jt=class extends rt{constructor(){super(...arguments),this.narrow=!1,this._data=[],this._filter="",this._sortColumn="name",this._sortDirection="asc",this._revisions={}}connectedCallback(){super.connectedCallback();try{const t=JSON.parse(localStorage.getItem("switchManagerSort")||"{}");t.column&&(this._sortColumn=t.column),t.direction&&(this._sortDirection=t.direction)}catch{}this._populateSwitches()}get _filteredSortedData(){let t=this._data;if(this._filter){const e=this._filter.toLowerCase();t=t.filter(t=>t.name.toLowerCase().includes(e)||t.service.toLowerCase().includes(e)||t.type.toLowerCase().includes(e))}const e=this._sortColumn,i="asc"===this._sortDirection?1:-1;return[...t].sort((t,s)=>{if("enabled"===e)return((t.enabled?1:0)-(s.enabled?1:0))*i;const a=String(t[e]||"").toLowerCase(),o=String(s[e]||"").toLowerCase();return a.localeCompare(o)*i})}_toggleSort(t){this._sortColumn===t?this._sortDirection="asc"===this._sortDirection?"desc":"asc":(this._sortColumn=t,this._sortDirection="asc"),localStorage.setItem("switchManagerSort",JSON.stringify({column:this._sortColumn,direction:this._sortDirection}))}_sortIcon(t){return this._sortColumn!==t?F:U`<ha-svg-icon
      .path=${"asc"===this._sortDirection?"M7,15L12,10L17,15H7Z":"M7,10L12,15L17,10H7Z"}
    ></ha-svg-icon>`}_getOverflowItems(t){return[{path:t.enabled?"M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9":"M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z",label:t.enabled?"Disable":"Enable",action:()=>this._toggleEnabled(t.switch_id,t.enabled)},{path:"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",label:"Duplicate",action:()=>this._duplicate(t.switch_id)},{path:"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",label:"Delete",action:()=>this._deleteConfirm(t),warning:!0}]}render(){const t=this._filteredSortedData;return U`
      <div class="toolbar">
        <ha-menu-button
          .hass=${this.hass}
          .narrow=${this.narrow}
        ></ha-menu-button>
        <div class="main-title">Switch Manager</div>
        <div class="version">v${this.panel.config.version}</div>
      </div>
      <div class="view">
          <div class="content">
            <div class="search-bar">
              <ha-svg-icon .path=${"M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"}></ha-svg-icon>
              <input
                type="text"
                placeholder="Search"
                .value=${this._filter}
                @input=${t=>{this._filter=t.target.value}}
              />
            </div>
            <div class="table">
              <div class="thead">
                <div class="tr">
                  <div class="th col-image"></div>
                  <div
                    class="th col-name sortable"
                    @click=${()=>this._toggleSort("name")}
                  >
                    Name ${this._sortIcon("name")}
                  </div>
                  ${this.narrow?F:U`
                        <div
                          class="th col-service sortable"
                          @click=${()=>this._toggleSort("service")}
                        >
                          Service ${this._sortIcon("service")}
                        </div>
                        <div
                          class="th col-type sortable"
                          @click=${()=>this._toggleSort("type")}
                        >
                          Type ${this._sortIcon("type")}
                        </div>
                      `}
                  <div class="th col-actions"></div>
                </div>
              </div>
              <div class="tbody">
                ${0===t.length?U`<div class="empty">
                      ${0===this._data.length?"No Switches configured":"No matches found"}
                    </div>`:t.map(t=>U`
                        <div
                          class="tr row-item"
                          @click=${()=>this._editSwitch(t.switch_id)}
                        >
                          <div class="td col-image">
                            ${t.switch.valid_blueprint&&t.switch.blueprint.has_image?U`<img
                                  src="${Et(t.blueprint_id+".png")}"
                                />`:U`<ha-svg-icon
                                  .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}
                                ></ha-svg-icon>`}
                          </div>
                          <div class="td col-name">
                            <span class="name-text">
                              ${t.error?U`<span class="error"
                                    >${t.name} (${t.error})</span
                                  >`:t.name}
                            </span>
                            ${t.enabled?F:U`<span class="disabled-badge"
                                  >Disabled</span
                                >`}
                          </div>
                          ${this.narrow?F:U`
                                <div class="td col-service">
                                  ${t.service}
                                </div>
                                <div class="td col-type">${t.type}</div>
                              `}
                          <div class="td col-actions" @click=${t=>t.stopPropagation()}>
                            <switch-manager-menu align="left">
                              ${this._getOverflowItems(t).map(t=>U`
                                  <div
                                    class="menu-item ${t.warning?"warning":""}"
                                    @click=${t.action}
                                  >
                                    <ha-svg-icon .path=${t.path}></ha-svg-icon>
                                    ${t.label}
                                  </div>
                                `)}
                            </switch-manager-menu>
                          </div>
                        </div>
                      `)}
              </div>
            </div>
            <div class="fab-container">
              <switch-manager-fab
                label="Add Switch"
                .path=${"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"}
                @click=${this._showBlueprintDialog}
              ></switch-manager-fab>
            </div>
          </div>
      </div>
    `}_populateSwitches(){this.hass.callWS({type:zt("configs")}).then(t=>{this._revisions=t.revisions||{};const e=[];Object.values(t.configs).forEach(t=>{const i=t.valid_blueprint?t.blueprint:{id:t.blueprint,service:"",name:""};e.push({switch:t,blueprint_id:i.id,switch_id:t.id,error:t._error,enabled:t.enabled,name:t.name,service:i.service||"",type:i.name||"",actions:t.id})}),this._data=e})}_editSwitch(t){Lt(Dt(`edit/${t}`))}async _toggleEnabled(t,e){e?await this._applyEnabled(t,!1):await Ht(this,this.hass,t,()=>this._applyEnabled(t,!0))}async _applyEnabled(t,e){try{const i=await this.hass.callWS({type:zt("config/enabled"),enabled:e,config_id:t,expected_revision:this._revisions[t],conflict_check:e});this._populateSwitches(),Pt(this,"Switch "+(i.enabled?"Enabled":"Disabled"))}catch(i){e&&"activation_blocked"===i.code&&this.isConnected?Mt(t):Pt(this,i.message)}}async _duplicate(t){try{const e=await this.hass.callWS({type:zt("config/duplicate"),config_id:t,expected_revision:this._revisions[t]});Pt(this,"Switch Duplicated"),Lt(Dt(`edit/${e.config_id}`))}catch(t){Pt(this,t.message)}}async _deleteConfirm(t){Nt(this,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return si}),{title:"Delete switch?",text:`${t.name} will be permanently deleted.`,confirmText:"Delete",dismissText:"Cancel",confirm:()=>this._delete(t.switch_id),confirmation:!0,destructive:!0})}async _delete(t){try{await this.hass.callWS({type:zt("config/delete"),config_id:t.toString(),expected_revision:this._revisions[t]}),this._populateSwitches(),Pt(this,"Switch Deleted")}catch(t){Pt(this,t.message)}}_showBlueprintDialog(){Nt(this,"switch-manager-dialog-blueprint-selector",()=>Promise.resolve().then(function(){return Rt}),{})}static{this.styles=n`
    :host {
      display: block;
    }
    .view {
      display: block;
      height: calc(100vh - var(--header-height, 56px));
      overflow-y: auto;
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      box-sizing: border-box;
      padding: 0 12px;
      background-color: var(
        --app-header-background-color,
        var(--primary-color)
      );
      color: var(--app-header-text-color, var(--text-primary-color, #fff));
      font-size: 20px;
      font-weight: 400;
    }
    .toolbar .main-title {
      flex: 1;
      margin: 0 16px;
    }
    .toolbar .version {
      font-size: 14px;
      opacity: 0.8;
    }
    .menu-item ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .menu-item.warning,
    .menu-item.warning ha-svg-icon {
      color: var(--error-color, #db4437);
    }
    .content {
      padding: 0;
    }

    /* Search */
    .search-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: var(--card-background-color, var(--ha-card-background, var(--secondary-background-color)));
      border-bottom: 1px solid var(--divider-color);
      color: var(--secondary-text-color);
    }
    .search-bar ha-svg-icon {
      flex-shrink: 0;
      --mdc-icon-size: 24px;
    }
    .search-bar input {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      font-size: 1em;
      color: var(--primary-text-color);
      font-family: inherit;
    }
    .search-bar input::placeholder {
      color: var(--secondary-text-color);
    }

    /* Table */
    .table {
      width: 100%;
    }
    .thead {
      border-bottom: 1px solid var(--divider-color);
    }
    .tr {
      display: flex;
      align-items: center;
    }
    .th {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--primary-text-color);
      padding: 8px 16px;
      user-select: none;
    }
    .th.sortable {
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .th.sortable:hover {
      color: var(--primary-color);
    }
    .th ha-svg-icon {
      width: 16px;
      height: 16px;
    }
    .row-item {
      border-bottom: 1px solid var(--divider-color);
      cursor: pointer;
    }
    .row-item:hover {
      background: var(--secondary-background-color);
    }
    .td {
      padding: 0 16px;
    }

    /* Columns */
    .col-image {
      width: 90px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .col-image img {
      max-width: 100%;
      max-height: 48px;
      display: block;
    }
    .col-image ha-svg-icon {
      color: var(--primary-color);
      width: 40px;
      height: 40px;
    }
    .col-name {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .name-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .disabled-badge {
      flex-shrink: 0;
      font-size: 0.75rem;
      padding: 2px 8px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .col-service {
      width: 15%;
      flex-shrink: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .col-type {
      width: 15%;
      flex-shrink: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .col-actions {
      width: 48px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
    }

    .error {
      color: var(--error-color, red);
    }
    .warning {
      color: var(--error-color);
    }
    .empty {
      text-align: center;
      padding: 32px;
      color: var(--secondary-text-color);
      font-size: 1.2em;
    }
    .fab-container {
      position: fixed;
      right: 0;
      bottom: 0;
      padding: 1.2em;
      z-index: 1;
    }
  `}};t([pt({attribute:!1})],jt.prototype,"hass",void 0),t([pt({type:Boolean})],jt.prototype,"narrow",void 0),t([pt({attribute:!1})],jt.prototype,"panel",void 0),t([pt({attribute:!1})],jt.prototype,"route",void 0),t([ut()],jt.prototype,"_data",void 0),t([ut()],jt.prototype,"_filter",void 0),t([ut()],jt.prototype,"_sortColumn",void 0),t([ut()],jt.prototype,"_sortDirection",void 0),jt=t([ct("switch-manager-index")],jt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ft=1,Wt=2,Zt=3,Qt=4,Kt=t=>(...e)=>({_$litDirective$:t,values:e});let Jt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Gt=Kt(class extends Jt{constructor(t){if(super(t),t.type!==Ft||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const s=!!e[t];s===this.st.has(t)||this.nt?.has(t)||(s?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return j}});let Yt=class extends rt{constructor(){super(...arguments),this.index=0}render(){return!this.blueprint_actions||this.blueprint_actions.length<=1?U``:U`
      <div class="tabs" role="tablist">
        ${this.blueprint_actions.map((t,e)=>{const i=this.config_actions?.[e]?.sequence?.length||0;return U`
            <button
              class="tab ${e===this.index?"selected":""}"
              role="tab"
              index="${e}"
              @click=${()=>this._select(e)}
            >
              <span class="title">${t.title}</span>
              ${i?U`<span class="chip">${i}</span>`:""}
              ${"init"===t.title?U`<ha-svg-icon
                    class="init-icon"
                    .path=${"M7,8L2.5,12L7,16V8M17,8V16L21.5,12L17,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"}
                  ></ha-svg-icon>`:""}
            </button>
          `})}
      </div>
    `}flash(t){const e=this.tabs?.querySelector(`[index="${t}"]`);e&&(e.removeAttribute("feedback"),e.setAttribute("feedback",""),setTimeout(()=>e.removeAttribute("feedback"),1e3))}_select(t){this.dispatchEvent(new CustomEvent("changed",{detail:{index:t}}))}static{this.styles=n`
    @keyframes feedback {
      to {
        border-color: #00e903;
        color: #00e903;
      }
    }
    :host {
      display: flex;
      justify-content: center;
    }
    .tabs {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 4px;
      max-width: 100%;
      overflow-x: auto;
      margin: 0 10px;
    }
    .tab {
      position: relative;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--secondary-text-color);
      font: inherit;
      text-transform: uppercase;
      padding: 12px 32px;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .tab.selected {
      border-bottom-color: var(--primary-color);
      color: var(--primary-color);
    }
    .tab[feedback] {
      animation: 0.4s feedback;
      animation-iteration-count: 2;
      animation-direction: alternate;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 10px;
      font-size: 12px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .init-icon {
      --mdc-icon-size: 18px;
    }
  `}};t([pt({attribute:!1})],Yt.prototype,"hass",void 0),t([pt({attribute:!1})],Yt.prototype,"blueprint_actions",void 0),t([pt({attribute:!1})],Yt.prototype,"config_actions",void 0),t([pt({type:Number,reflect:!0})],Yt.prototype,"index",void 0),t([vt(".tabs",!0)],Yt.prototype,"tabs",void 0),Yt=t([ct("switch-manager-button-actions")],Yt);let Xt=class extends rt{constructor(){super(...arguments),this.narrow=!1,this.disabled=!1,this.sequence=[],this.button_index=0,this.action_index=0,this.is_new=!0,this._is_yaml=!1,this._dirty=!1,this._debug=!1,this._block_save=!1}render(){if(!this.config)return U``;const t=!!this.config._error;return U`
      <div class="toolbar">
        <ha-menu-button
          .hass=${this.hass}
          .narrow=${this.narrow}
        ></ha-menu-button>
        <ha-icon-button
          .path=${"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"}
          @click=${this._backTapped}
        ></ha-icon-button>
        <div class="main-title">Switch Manager - ${this.config?.name}</div>
        <switch-manager-menu align="left">
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${()=>this._showIdentifierAutoDiscoveryDialog()}
          >
            <ha-svg-icon .path=${"M10 7V9H9V15H10V17H6V15H7V9H6V7H10M16 7C17.11 7 18 7.9 18 9V15C18 16.11 17.11 17 16 17H12V7M16 9H14V15H16V9Z"}></ha-svg-icon>
            Identifier
          </div>
          <div class="menu-item" @click=${()=>this._showRenameDialog()}>
            <ha-svg-icon .path=${"M18,17H10.5L12.5,15H18M6,17V14.5L13.88,6.65C14.07,6.45 14.39,6.45 14.59,6.65L16.35,8.41C16.55,8.61 16.55,8.92 16.35,9.12L8.47,17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z"}></ha-svg-icon>
            Rename
          </div>
          <div class="menu-item" @click=${this._rotate}>
            <ha-svg-icon .path=${"M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z"}></ha-svg-icon>
            Rotate
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${this._showVariablesEditorDialog}
          >
            <ha-svg-icon .path=${"M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z"}></ha-svg-icon>
            Variables
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${this._showCopyFromDialog}
          >
            <ha-svg-icon .path=${"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"}></ha-svg-icon>
            Copy From
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||this.is_new||t}
            @click=${this._toggleEnabled}
          >
            <ha-svg-icon .path=${"M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9"}></ha-svg-icon>
            ${this.config?.enabled?"Disable":"Enable"}
          </div>
          <div class="menu-divider"></div>
          <div
            class="menu-item"
            ?disabled=${!this.config||this.is_new||t}
            @click=${this._toggleDebug}
          >
            <ha-svg-icon .path=${"M14,12H10V10H14M14,16H10V14H14M20,8H17.19C16.74,7.22 16.12,6.55 15.37,6.04L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.04,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6.04C7.88,6.55 7.26,7.22 6.81,8H4V10H6.09C6.04,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.04,15.67 6.09,16H4V18H6.81C7.85,19.79 9.78,21 12,21C14.22,21 16.15,19.79 17.19,18H20V16H17.91C17.96,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.96,10.33 17.91,10H20V8Z"}></ha-svg-icon>
            Debug
          </div>
          <div class="menu-divider"></div>
          <div
            class="menu-item ${Gt({warning:!this.is_new})}"
            ?disabled=${this.is_new}
            @click=${this._deleteConfirm}
          >
            <ha-svg-icon .path=${"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"}></ha-svg-icon>
            Delete
          </div>
        </switch-manager-menu>
      </div>

      <div class="view">
          ${t?F:U`<h3 id="blueprint-name">${this.blueprint?.service} / ${this.blueprint?.name}</h3>`}

          <div id="switch-image" rotate="${this.config.rotate}">
            ${!this.blueprint||this.blueprint?.has_image?U`<svg id="switch-svg"></svg>`:U`<ha-svg-icon .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}></ha-svg-icon>`}
          </div>

          ${t?F:U`
            <switch-manager-button-actions
              .hass=${this.hass}
              .blueprint_actions=${this.blueprint?.buttons[this.button_index]?.actions}
              .config_actions=${this.config.buttons[this.button_index]?.actions}
              .index=${this.action_index}
              @changed=${this._actionChanged}
            ></switch-manager-button-actions>
          `}

          <ha-card outlined>
            <div class="card-content">
              ${this._errors?U`
                    <ha-alert alert-type="error">
                      ${this._errors}
                      ${this.config.is_mismatch?U`<button slot="action" class="alert-action" @click=${this._fixMismatch}>Fix</button>`:""}
                    </ha-alert>
                  `:""}
              ${this.config&&!this.config.enabled?U`
                    <ha-alert alert-type="info">
                      Switch is disabled
                      <button slot="action" class="alert-action" @click=${this._toggleEnabled}>Enable</button>
                    </ha-alert>
                  `:""}
              ${t?F:U`
                <div id="sequence-container">
                  <div class="header">
                    <h2 id="sequence-heading" class="name">
                      Sequence
                      <ha-selector-select
                        id="mode-selector"
                        .hass=${this.hass}
                        .value=${this.config?.buttons[this.button_index]?.actions[this.action_index]?.mode}
                        label="Mode"
                        .selector=${{select:{mode:"dropdown",options:St.map(t=>({label:t.charAt(0).toUpperCase()+t.slice(1),value:t}))}}}
                        @value-changed=${this._modeValueChanged}
                      ></ha-selector-select>
                      ${this._canLoop()?U`
                            <span id="loop-options">
                              <ha-formfield
                                label="Repeat until ${this._releaseTitle()}"
                                title="Run the sequence again and again until the release event of this button arrives"
                              >
                                <ha-switch
                                  .checked=${!!this._currentAction()?.loop}
                                  @change=${this._loopChanged}
                                ></ha-switch>
                              </ha-formfield>
                              ${this._currentAction()?.loop?U`<label id="loop-interval">
                                    <span>Interval (ms)</span>
                                    <input
                                      type="number"
                                      min="50"
                                      max="5000"
                                      step="50"
                                      .value=${String(this._currentAction()?.loop_interval??250)}
                                      @change=${this._loopIntervalChanged}
                                    />
                                  </label>`:F}
                            </span>
                          `:F}
                    </h2>
                    <switch-manager-menu align="left">
                      <div class="menu-item" @click=${this._toggleYaml}>
                        <ha-svg-icon .path=${this._is_yaml?"M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z":"M8,12H16V14H8V12M10,20H6V4H13V9H18V12.1L20,10.1V8L14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H10V20M8,18H12.1L13,17.1V16H8V18M20.2,13C20.3,13 20.5,13.1 20.6,13.2L21.9,14.5C22.1,14.7 22.1,15.1 21.9,15.3L20.9,16.3L18.8,14.2L19.8,13.2C19.9,13.1 20,13 20.2,13M20.2,16.9L14.1,23H12V20.9L18.1,14.8L20.2,16.9Z"}></ha-svg-icon>
                        ${this._is_yaml?"Visual Editor":"Yaml Editor"}
                      </div>
                    </switch-manager-menu>
                  </div>
                  ${this._is_yaml?U`<ha-yaml-editor
                        .hass=${this.hass}
                        .value=${this.sequence}
                        @value-changed=${this._configSequenceChanged}
                      ></ha-yaml-editor>`:U`<ha-automation-action
                        .hass=${this.hass}
                        role="region"
                        aria-labelledby="sequence-heading"
                        .actions=${this.sequence}
                        @value-changed=${this._configSequenceChanged}
                        .narrow=${this.narrow}
                        .disabled=${this.disabled}
                      ></ha-automation-action>`}
                </div>
              `}
            </div>
          </ha-card>

          ${t?F:U`
            <div class="fab-container">
              <switch-manager-fab
                label="Save"
                .path=${"M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z"}
                collapse
                @click=${this._save}
                class=${Gt({dirty:this._dirty,blocked:this._block_save})}
              ></switch-manager-fab>
            </div>
          `}
        </div>
    `}connectedCallback(){super.connectedCallback(),this._loadConfig(),this._startListeners()}disconnectedCallback(){this._killListener("_reloadListener"),this._killListener("_subscribedMonitor"),super.disconnectedCallback()}_killListener(t){return!!this[t]&&(this[t](),this[t]=void 0,!0)}async _startListeners(){this._reloadListener=await this.hass.connection.subscribeEvents(t=>{"switch_manager"===t.data.domain&&"reload"===t.data.service&&this._loadConfig()},"call_service")}_loadConfig(){this.config&&this._dirty?this._errors="La configurazione remota è cambiata. Conserva la bozza e ricarica prima di salvare.":"id"in this.params?(this.is_new=!1,this.hass.callWS({type:zt("configs"),config_id:this.params.id}).then(t=>{this.config&&this._dirty?this._errors="La configurazione remota è cambiata. La bozza è stata conservata.":(this._revision=t.revision,this._setConfig(t.config))})):(this.is_new=!0,this._dirty=!0,"blueprint"in this.params&&this._loadBlueprint(this.params.blueprint).then(t=>{this._setConfig(Vt(t.blueprint)),this._showRenameDialog(!0)}))}_loadBlueprint(t){return this.hass.callWS({type:zt("blueprints"),blueprint_id:t})}_setConfig(t){if(this.config=t,t._error)return this._errors=t._error,void(this._block_save=!0);this._setBlueprint(t.blueprint),this._updateSequence(),this._monitor()}async _monitor(){this.is_new||(this._killListener("_subscribedMonitor"),this._subscribedMonitor=await this.hass.connection.subscribeMessage(t=>{if("action_triggered"===t.event){if(!this.config?.identifier)return;if(t.button===this.button_index&&(this.blueprint?.buttons[this.button_index]?.actions.length??0)>1&&this.button_actions.flash(t.action),1===this.blueprint?.buttons?.length)return void Pt(this,"Button Pressed");const e=this.svg?.querySelector(`[index="${t.button}"]`);e&&(e.removeAttribute("pressed"),e.setAttribute("pressed",""),setTimeout(()=>e.removeAttribute("pressed"),1e3))}"incoming"!==t.event&&"action_triggered"!==t.event||!this._debug||console.log(t)},{type:zt("config/monitor"),config_id:this.config.id}))}_setBlueprint(t){this.blueprint=t,this.requestUpdate(),this._drawSVG()}async _drawSVG(){if(!this.blueprint?.has_image)return;await this.updateComplete;const t=this.svg;if(t){const e=t.cloneNode(!1);t.parentNode.replaceChild(e,t)}const e=new Image;e.src=Et(`${this.blueprint.id}.png`),e.onload=()=>{const t=this.svg;if(!t)return;t.setAttributeNS(null,"viewBox",`0 0 ${e.width} ${e.height}`);const i=document.createElementNS("http://www.w3.org/2000/svg","image");i.setAttributeNS(null,"x","0"),i.setAttributeNS(null,"y","0"),i.setAttributeNS(null,"width",e.width.toString()),i.setAttributeNS(null,"height",e.height.toString()),i.setAttributeNS("http://www.w3.org/1999/xlink","href",e.src),i.setAttributeNS(null,"visibility","visible"),t.prepend(i)},this.blueprint.buttons.length>1&&this.blueprint.buttons.forEach((t,e)=>{let i;if(t.x>-1&&t.y>-1&&t.width>0&&t.height>0)i=document.createElementNS("http://www.w3.org/2000/svg","rect"),i.setAttributeNS(null,"x",t.x.toString()),i.setAttributeNS(null,"y",t.y.toString()),i.setAttributeNS(null,"width",t.width.toString()),i.setAttributeNS(null,"height",t.height.toString());else if(t.x>-1&&t.y>-1&&t.width>0)i=document.createElementNS("http://www.w3.org/2000/svg","circle"),i.setAttributeNS(null,"cx",t.x.toString()),i.setAttributeNS(null,"cy",t.y.toString()),i.setAttributeNS(null,"r",t.width.toString());else{if(!t.d)return;i=document.createElementNS("http://www.w3.org/2000/svg","path"),i.setAttributeNS(null,"d",t.d.toString())}i.setAttribute("class","button"),i.setAttribute("index",e.toString()),this.button_index===e&&i.setAttribute("selected",""),this._buttonTotalSequence(this.config.buttons[e])||i.setAttribute("empty",""),i.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),this._setButtonIndex(parseInt(t.target.getAttribute("index")))}),this.svg?.append(i)})}_buttonTotalSequence(t){let e=0;return t.actions.forEach(t=>e+=t.sequence.length),e}_updateSequence(t){t&&(this.config.buttons[this.button_index].actions[this.action_index].sequence=t),this.sequence=[...this.config?.buttons[this.button_index]?.actions[this.action_index]?.sequence||[]]}_validate(){return this._errors=void 0,!!this.config?.identifier||(this._showIdentifierAutoDiscoveryDialog({continueSave:!0}),!1)}_save(){!this._block_save&&this._validate()&&this.config&&!this.config._error&&(this._block_save=!0,this._dirty=!1,this.hass.callWS({type:zt("config/save"),expected_revision:this._revision,config:{...this.config,blueprint:this.config.blueprint.id}}).then(t=>{this._revision=t.revision,this.is_new&&(this.is_new=!1,this.config.id=t.config_id,Lt(Dt(`edit/${t.config_id}`))),this._dirty?this.config&&(this.config.enabled=t.config.enabled):this._setConfig(t.config),Pt(this,this._dirty?"Salvato. Le modifiche successive restano nella bozza.":"Switch Saved")}).catch(t=>{Pt(this,t.message),this._errors=t.message,this._dirty=!0}).finally(()=>this._block_save=!1))}_backTapped(){Lt(Dt())}_actionChanged(t){this._setActionIndex(t.detail.index)}_setButtonIndex(t){t!==this.button_index&&(this.button_index=t,this.svg?.querySelector("[selected]")?.removeAttribute("selected"),this.svg?.querySelector(`[index="${t}"]`)?.setAttribute("selected",""),this._setActionIndex(0))}_setActionIndex(t){this.action_index=t,this._updateSequence(),this._is_yaml&&this._yamlEditor?.setValue(this.sequence)}_configSequenceChanged(t){let e=t.detail.value;!this._is_yaml||e&&Array.isArray(e)||(e=[]),this.requestUpdate("config"),this._updateSequence(e),this._errors=void 0,this._dirty=!0}_rotate(){this.config.rotate=this.config.rotate>=3?0:this.config.rotate+1,this.requestUpdate("config"),this._dirty=!0}_toggleDebug(){this._debug=!this._debug,Pt(this,"Debug "+(this._debug?"Enabled. View dev console":"Disabled"))}_toggleYaml(){this._is_yaml=!this._is_yaml,this.updateComplete.then(()=>{this._is_yaml&&this._yamlEditor?.setValue(this.sequence)})}_currentAction(){return this.config?.buttons[this.button_index]?.actions[this.action_index]}_currentBlueprintAction(){return this.blueprint?.buttons[this.button_index]?.actions[this.action_index]}_canLoop(){const t=this._currentBlueprintAction()?.release_index;return null!=t}_releaseTitle(){const t=this._currentBlueprintAction()?.release_index;return null==t?"release":this.blueprint?.buttons[this.button_index]?.actions[t]?.title??"release"}_loopChanged(t){const e=this._currentAction();if(!e)return;const i=t.target.checked;!!e.loop!==i&&(e.loop=i,i&&!e.loop_interval&&(e.loop_interval=250),this.requestUpdate("config"),this._dirty=!0)}_loopIntervalChanged(t){const e=this._currentAction();if(!e)return;let i=parseInt(t.target.value,10);isNaN(i)&&(i=250),i=Math.min(5e3,Math.max(50,i)),e.loop_interval!==i&&(e.loop_interval=i,this.requestUpdate("config"),this._dirty=!0)}_modeValueChanged(t){const e=this.config?.buttons[this.button_index]?.actions[this.action_index]?.mode;e!==t.detail.value&&(this.config.buttons[this.button_index].actions[this.action_index].mode=t.detail.value,this.requestUpdate("config"),this._dirty=!0)}_toggleEnabled(){if(this.config&&null!=this.config.id&&!this.is_new)if(this._dirty||this._block_save)Pt(this,"Salva o annulla le modifiche prima di cambiare attivazione.");else{if(!this.config.enabled){const t=String(this.config.id);return void Ht(this,this.hass,t,()=>this._applyEnabled(!0),()=>this.isConnected&&String(this.config?.id)===t&&!this._dirty&&!this._block_save)}this._applyEnabled(!1)}}async _applyEnabled(t){const e=this.config.id;this._block_save=!0;try{const i=await this.hass.callWS({type:zt("config/enabled"),enabled:t,config_id:e,expected_revision:this._revision,conflict_check:t});this._revision=i.revision,this._setConfig(i.config)}catch(i){t&&"activation_blocked"===i.code&&this.isConnected?Mt(String(e)):(this._errors=i.message,Pt(this,i.message))}finally{this._block_save=!1}}_fixMismatch(){this.config&&this.hass.callWS({type:zt("config/save"),config:{...this.config,blueprint:this.config.blueprint.id},fix_mismatch:!0,expected_revision:this._revision}).then(t=>{this._errors=void 0,this._block_save=!1,this.button_index=0,this.action_index=0,this._setConfig(t.config),this._revision=t.revision,Pt(this,"Mismatch Fixed")}).catch(t=>{this._errors=t.message,Pt(this,t.message)})}_deleteConfirm(){this.is_new||Nt(this,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return si}),{title:"Delete switch?",text:`${this.config?.name} will be permanently deleted.`,confirmText:"Delete",dismissText:"Cancel",confirm:()=>{this.hass.callWS({type:zt("config/delete"),config_id:this.config.id.toString(),expected_revision:this._revision}).then(()=>Lt(Dt()))},confirmation:!0,destructive:!0})}_showIdentifierAutoDiscoveryDialog({continueSave:t=!1,creating:e=!1}={}){Nt(this,"switch-manager-dialog-identifier-auto-discovery",()=>Promise.resolve().then(function(){return ri}),{switch_id:this.config?.id,identifier:this.config?.identifier,blueprint:this.blueprint,required:t,update:e=>{this.config.identifier=e.identifier,this._dirty=!0,this.requestUpdate(),t&&e.identifier&&this._save()},onClose:t=>{!e||t||this.config?.identifier||Lt(Dt())}})}_showRenameDialog(t=!1){Nt(this,"switch-manager-dialog-rename-switch",()=>Promise.resolve().then(function(){return ci}),{config:this.config,update:t=>{this.config.name=t.name,this._dirty=!0,this.requestUpdate()},onClose:e=>{t&&(e?this._showIdentifierAutoDiscoveryDialog({creating:!0}):Lt(Dt()))}})}_showCopyFromDialog(){Nt(this,"switch-manager-dialog-copy-from",()=>Promise.resolve().then(function(){return hi}),{blueprint_id:this.config?.blueprint?.id,current_switch_id:this.config?.id,update:t=>{this.config.buttons=t.buttons,!1!==t.variables&&(this.config.variables=t.variables),this._dirty=!0,this._updateSequence(),this._drawSVG()},onClose:()=>{}})}_showVariablesEditorDialog(){Nt(this,"switch-manager-dialog-variables-editor",()=>Promise.resolve().then(function(){return ui}),{config:this.config,update:t=>{this.config.variables=t.variables,this._dirty=!0,this.requestUpdate()},onClose:()=>{}})}static{this.styles=n`
    @keyframes pressed {
      to {
        fill: #3ff17975;
        stroke: #00e903;
      }
    }
    :host {
      --max-width: 1040px;
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      box-sizing: border-box;
      padding: 0 12px;
      background-color: var(
        --app-header-background-color,
        var(--app-header-background-color, var(--primary-color))
      );
      color: var(--app-header-text-color, var(--text-primary-color, #fff));
      font-size: 20px;
      font-weight: 400;
      position: sticky;
      top: 0;
      z-index: 5;
    }
    .toolbar .main-title {
      flex: 1;
      margin: 0 16px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .menu-item ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .menu-item.warning,
    .menu-item.warning ha-svg-icon {
      color: var(--error-color, #db4437);
    }
    .alert-action {
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      text-transform: uppercase;
      font-weight: 500;
      color: var(--primary-color);
      padding: 8px 12px;
    }
    ha-card {
      margin: 0 auto;
      max-width: var(--max-width);
      --mdc-select-fill-color: transparent;
    }
    switch-manager-button-actions {
      max-width: var(--max-width);
      margin: 0 auto;
    }
    h3 {
      padding-left: 25px;
    }
    .view {
      height: calc(100vh - var(--header-height, 56px));
      display: block;
      overflow-y: auto;
      padding-bottom: 3em;
      box-sizing: border-box;
    }
    .header {
      display: flex;
      align-items: center;
    }
    .header:first-child {
      margin-top: -16px;
    }
    .header .name {
      font-size: 20px;
      font-weight: 400;
      flex: 1;
      margin-top: 0;
    }
    #switch-image {
      max-height: 380px;
      display: flex;
      margin: 1em;
      justify-content: center;
    }
    #switch-image[rotate="1"] svg {
      rotate: 90deg;
      max-width: 380px;
    }
    #switch-image[rotate="2"] svg {
      rotate: 180deg;
    }
    #switch-image[rotate="3"] svg {
      rotate: 270deg;
      max-width: 380px;
    }
    #sequence-container {
      padding: 28px 20px 0;
    }
    #mode-selector {
      display: inline-block;
      margin-left: 20px;
    }
    #loop-options {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-left: 20px;
      font-size: 14px;
      font-weight: normal;
      vertical-align: middle;
    }
    #loop-interval {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    #loop-interval input {
      width: 80px;
      padding: 6px 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    #loop-interval input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    #switch-image > svg {
      overflow: visible;
      max-width: 800px;
    }
    #switch-image ha-svg-icon {
      fill: var(--primary-color);
      width: 260px;
      height: 260px;
    }
    #switch-image svg image {
      filter: drop-shadow(0px 0px 8px #00000033);
    }
    #switch-image svg .button {
      fill: #00000000;
      stroke: #00adff3d;
      stroke-width: 3;
      cursor: pointer;
    }
    #switch-image svg .button[empty] {
      fill: #cfcfcf66;
    }
    #switch-image svg .button[selected] {
      fill: #6bd3ff75;
      stroke: #0082e9;
    }
    #switch-image svg .button[pressed] {
      animation: 0.4s pressed;
      animation-iteration-count: 2;
      animation-direction: alternate;
    }
    .warning {
      color: var(--error-color);
    }
    .fab-container {
      position: fixed;
      right: 0;
      bottom: 0;
      overflow: hidden;
      padding: 1.2em;
      z-index: 1;
    }
    switch-manager-fab {
      position: relative;
    }
    switch-manager-fab[collapse] {
      bottom: calc(-80px - env(safe-area-inset-bottom));
      transition: bottom 0.3s;
    }
    switch-manager-fab.dirty {
      bottom: 0;
    }
    switch-manager-fab.blocked {
      bottom: calc(-80px - env(safe-area-inset-bottom));
    }
  `}};t([pt({attribute:!1})],Xt.prototype,"hass",void 0),t([pt({type:Boolean})],Xt.prototype,"narrow",void 0),t([pt({attribute:!1})],Xt.prototype,"panel",void 0),t([pt({attribute:!1})],Xt.prototype,"route",void 0),t([pt({attribute:!1})],Xt.prototype,"params",void 0),t([pt({attribute:!1})],Xt.prototype,"blueprint",void 0),t([pt({attribute:!1})],Xt.prototype,"config",void 0),t([pt({type:Boolean})],Xt.prototype,"disabled",void 0),t([ut()],Xt.prototype,"_subscribedMonitor",void 0),t([ut()],Xt.prototype,"_reloadListener",void 0),t([ut()],Xt.prototype,"sequence",void 0),t([ut()],Xt.prototype,"button_index",void 0),t([ut()],Xt.prototype,"action_index",void 0),t([ut()],Xt.prototype,"is_new",void 0),t([ut()],Xt.prototype,"_is_yaml",void 0),t([ut()],Xt.prototype,"_dirty",void 0),t([ut()],Xt.prototype,"_debug",void 0),t([ut()],Xt.prototype,"_block_save",void 0),t([ut()],Xt.prototype,"_errors",void 0),t([vt("#switch-svg")],Xt.prototype,"svg",void 0),t([vt("switch-manager-button-actions")],Xt.prototype,"button_actions",void 0),t([vt("ha-yaml-editor")],Xt.prototype,"_yamlEditor",void 0),Xt=t([ct("switch-manager-switch-editor")],Xt);class te{constructor(t){this.hass=t}snapshot(){return this.hass.callWS({type:"switch_manager/farhome/snapshot"})}get(t){return this.hass.callWS({type:"switch_manager/farhome/config/get",config_id:t})}deleteConfig(t,e){return this.hass.callWS({type:"switch_manager/config/delete",config_id:t,expected_revision:e})}save(t,e,i,s=[],a=[],o=!1){return this.hass.callWS({type:"switch_manager/farhome/config/save",config:{...t,blueprint:"string"==typeof t.blueprint?t.blueprint:t.blueprint.id},metadata:e,expected_revision:i,quick_actions:s,selector_actions:a,...o?{fix_mismatch:!0}:{}})}setEnabled(t,e,i,s){return this.hass.callWS({type:"switch_manager/farhome/config/enabled",config_id:t,enabled:e,expected_revision:i,manual_confirmation:s})}saveMetadata(t,e){return this.hass.callWS({type:"switch_manager/farhome/metadata/save",patch:t,expected_revision:e})}getSelector(t,e){return this.hass.callWS({type:"switch_manager/farhome/selector/get",entity_id:t,config_id:e})}createSelector(t,e,i){return this.hass.callWS({type:"switch_manager/farhome/selector/create",name:t,options:e,initial:i})}updateSelector(t,e,i,s,a,o){return this.hass.callWS({type:"switch_manager/farhome/selector/update",entity_id:t.entity_id,config_id:e,options:i,active:s,initial:a,expected_revision:t.revision,dependencies_acknowledged:o})}}const ee=n`
  :host{
    --fh-bg:var(--primary-background-color,#f4f6f8);
    --fh-surface:var(--card-background-color,#fff);
    --fh-surface-subtle:var(--secondary-background-color,var(--primary-background-color,#f0f2f5));
    --fh-border:var(--divider-color,rgba(0,0,0,.12));
    --fh-accent:var(--primary-color,#03a9f4);
    --fh-accent-fg:var(--text-primary-color,#fff);
    --fh-muted:var(--secondary-text-color,#6b7280);
    --fh-danger:var(--error-color,#db4437);
    --fh-success:var(--success-color,#10b981);
    --fh-warning:var(--warning-color,#f59e0b);
    --fh-radius:14px;
    --fh-radius-sm:10px;
    --fh-radius-pill:999px;
    display:block;min-width:0;color:var(--primary-text-color);font:inherit;
  }
  *{box-sizing:border-box}
  button,input,select{font:inherit;color:inherit;max-width:100%}
  button,a,input,select{touch-action:manipulation}
  button{
    min-height:40px;padding:9px 14px;border:1px solid var(--fh-border);border-radius:var(--fh-radius-sm);
    background:var(--fh-surface);cursor:pointer;text-align:center;font-weight:500;
    transition:background-color .15s ease,border-color .15s ease,color .15s ease,box-shadow .15s ease,opacity .15s ease;
  }
  button:hover:not(:disabled){background:var(--fh-surface-subtle)}
  button:disabled{opacity:.48;cursor:default}
  button.primary{color:var(--fh-accent-fg);background:var(--fh-accent);border-color:var(--fh-accent);font-weight:600}
  button.primary:hover:not(:disabled){filter:brightness(1.06);background:var(--fh-accent)}
  button.ghost{border-color:transparent;background:transparent;color:var(--fh-muted)}
  button.ghost:hover:not(:disabled){color:var(--primary-text-color);background:var(--fh-surface-subtle)}
  button.danger-ghost{border-color:transparent;background:transparent;color:var(--fh-danger)}
  button.danger-ghost:hover:not(:disabled){background:color-mix(in srgb,var(--fh-danger) 10%,transparent)}
  :focus-visible{outline:2px solid var(--fh-accent);outline-offset:2px}
  ::selection{background:var(--fh-accent);color:var(--fh-accent-fg)}
  input,select{
    width:100%;min-width:0;min-height:40px;border:1px solid var(--fh-border);border-radius:var(--fh-radius-sm);
    padding:8px 12px;background:var(--fh-surface);caret-color:var(--fh-accent);
    transition:border-color .15s ease,box-shadow .15s ease;
  }
  input:focus-visible,select:focus-visible{border-color:var(--fh-accent)}
  input[type=checkbox]{width:18px;min-height:18px;flex:none;accent-color:var(--fh-accent);cursor:pointer}
  label{display:grid;gap:6px;font-size:13px;font-weight:500;color:var(--fh-muted);min-width:0}
  label>input,label>select{color:var(--primary-text-color);font-weight:400}
  label.check{display:flex;align-items:center;gap:10px;line-height:1.5;color:var(--primary-text-color);font-weight:400;cursor:pointer}
  h1,h2,h3,p{margin:0}
  h1{font-size:22px;font-weight:600;letter-spacing:-.02em}
  h2{font-size:18px;font-weight:600;letter-spacing:-.01em}
  h3{font-size:15px;font-weight:600}
  p{line-height:1.55;overflow-wrap:anywhere}
  a{color:var(--fh-accent);text-underline-offset:3px;overflow-wrap:anywhere}
  .muted,small{color:var(--fh-muted)}
  small{font-size:12px;line-height:1.45}
  .row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .stack{display:grid;gap:16px}
  .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:14px}
  .notice{padding:12px 14px;background:var(--fh-surface-subtle);border:1px solid var(--fh-border);border-radius:var(--fh-radius-sm);line-height:1.55;font-size:13px;overflow-wrap:anywhere}
  [role=alert]{color:var(--fh-danger);border-color:color-mix(in srgb,var(--fh-danger) 35%,var(--fh-border))}
  .status{font-size:12px;color:var(--fh-muted)}
  .actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .badge{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:var(--fh-radius-pill);font-size:12px;font-weight:500;line-height:1.4;font-variant-numeric:tabular-nums;background:var(--fh-surface-subtle);color:var(--fh-muted);border:1px solid var(--fh-border)}
  .badge.active{background:color-mix(in srgb,var(--fh-success) 14%,transparent);color:var(--fh-success);border-color:color-mix(in srgb,var(--fh-success) 28%,transparent)}
  .badge.inactive{background:var(--fh-surface-subtle);color:var(--fh-muted)}
  .badge-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}
  .segmented{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border-radius:var(--fh-radius-sm);background:var(--fh-surface);border:1px solid var(--fh-border)}
  .segmented button{min-height:34px;padding:6px 12px;border:0;border-radius:7px;background:transparent;color:var(--fh-muted);font-size:13px}
  .segmented button:hover:not(:disabled){color:var(--primary-text-color);background:var(--fh-surface-subtle)}
  .segmented button[aria-pressed=true]{background:var(--fh-accent);color:var(--fh-accent-fg);font-weight:600}
  details.card{border:1px solid var(--fh-border);border-radius:var(--fh-radius);background:var(--fh-surface-subtle);padding:0 16px}
  details.card>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;min-height:46px;padding:12px 0;font-size:14px;font-weight:600}
  details.card>summary::-webkit-details-marker{display:none}
  details.card>summary .chevron{width:18px;height:18px;color:var(--fh-muted);flex:none;transition:transform .16s ease}
  details.card[open]>summary .chevron{transform:rotate(180deg)}
  details.card>.details-body{padding:4px 0 16px;border-top:1px solid var(--fh-border)}
  dialog{margin:auto;width:min(100% - 32px,440px);background:var(--fh-surface);color:var(--primary-text-color);border:1px solid var(--fh-border);padding:24px;border-radius:16px;box-shadow:0 16px 40px rgba(0,0,0,.28)}
  dialog[open]{display:grid;gap:16px}
  dialog:modal{overscroll-behavior:contain}
  dialog::backdrop{background:rgba(0,0,0,.45);backdrop-filter:blur(4px);overflow:hidden;overscroll-behavior:contain}
  dialog h3{font-size:16px;font-weight:600}
  .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
  @media(prefers-reduced-motion:no-preference){dialog[open]{animation:fh-dialog-in .15s cubic-bezier(.16,1,.3,1)}@keyframes fh-dialog-in{from{opacity:0;transform:scale(.96) translateY(4px)}to{opacity:1;transform:scale(1) translateY(0)}}}
  @media(pointer:coarse){button,input,select{min-height:44px}}
`;function ie(t,e){t&&(e&&!t.open?t.showModal():!e&&t.open&&t.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:se}=at,ae=t=>t,oe=()=>document.createComment(""),ne=(t,e,i)=>{const s=t._$AA.parentNode,a=void 0===e?t._$AB:e._$AA;if(void 0===i){const e=s.insertBefore(oe(),a),o=s.insertBefore(oe(),a);i=new se(e,o,t,t.options)}else{const e=i._$AB.nextSibling,o=i._$AM,n=o!==t;if(n){let e;i._$AQ?.(t),i._$AM=t,void 0!==i._$AP&&(e=t._$AU)!==o._$AU&&i._$AP(e)}if(e!==a||n){let t=i._$AA;for(;t!==e;){const e=ae(t).nextSibling;ae(s).insertBefore(t,a),t=e}}}return i},re=(t,e,i=t)=>(t._$AI(e,i),t),le={},ce=(t,e=le)=>t._$AH=e,de=t=>{t._$AR(),t._$AA.remove()},he=Kt(class extends Jt{constructor(t){if(super(t),t.type!==Zt&&t.type!==Ft&&t.type!==Qt)throw Error("The `live` directive is not allowed on child or event bindings");if(!(t=>void 0===t.strings)(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===j||e===F)return e;const i=t.element,s=t.name;if(t.type===Zt){if(e===i[s])return j}else if(t.type===Qt){if(!!e===i.hasAttribute(s))return j}else if(t.type===Ft&&i.getAttribute(s)===e+"")return j;return ce(t),e}}),pe=Kt(class extends Jt{constructor(){super(...arguments),this.key=F}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(ce(t),this.key=e),i}}),ue=(t,e,i)=>{const s=new Map;for(let a=e;a<=i;a++)s.set(t[a],a);return s},ge=Kt(class extends Jt{constructor(t){if(super(t),t.type!==Wt)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let s;void 0===i?i=e:void 0!==e&&(s=e);const a=[],o=[];let n=0;for(const e of t)a[n]=s?s(e,n):n,o[n]=i(e,n),n++;return{values:o,keys:a}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,s]){const a=(t=>t._$AH)(t),{values:o,keys:n}=this.dt(e,i,s);if(!Array.isArray(a))return this.ut=n,o;const r=this.ut??=[],l=[];let c,d,h=0,p=a.length-1,u=0,g=o.length-1;for(;h<=p&&u<=g;)if(null===a[h])h++;else if(null===a[p])p--;else if(r[h]===n[u])l[u]=re(a[h],o[u]),h++,u++;else if(r[p]===n[g])l[g]=re(a[p],o[g]),p--,g--;else if(r[h]===n[g])l[g]=re(a[h],o[g]),ne(t,l[g+1],a[h]),h++,g--;else if(r[p]===n[u])l[u]=re(a[p],o[u]),ne(t,a[h],a[p]),p--,u++;else if(void 0===c&&(c=ue(n,u,g),d=ue(r,h,p)),c.has(r[h]))if(c.has(r[p])){const e=d.get(n[u]),i=void 0!==e?a[e]:null;if(null===i){const e=ne(t,a[h]);re(e,o[u]),l[u]=e}else l[u]=re(i,o[u]),ne(t,a[h],i),a[e]=null;u++}else de(a[p]),p--;else de(a[h]),h++;for(;u<=g;){const e=ne(t,l[g+1]);re(e,o[u]),l[u++]=e}for(;h<=p;){const t=a[h++];null!==t&&de(t)}return this.ut=n,ce(t,l),j}});
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ve(t){return JSON.stringify([t.event_type,t.identifier_key,t.mqtt_topic_format,!!t.mqtt_sub_topics])}function be(t,e){return!!t&&ve(t)===ve(e)}function me(t){const{release_index:e,...i}=t;return i}function fe(t){const e=new Map;return t.buttons.forEach((t,i)=>t.actions.forEach((s,a)=>{const o=null==s.release_index?void 0:t.actions[s.release_index],n=JSON.stringify([t.conditions,me(s),o?me(o):null]);e.set(n,[...e.get(n)||[],`${i}:${a}`])})),e}const _e=["single","restart","queued","parallel"],ye=["light","fan","switch","scene","script"],xe=/^(light|fan|switch|scene|script)\.[a-z0-9_]+$/,$e=/^[a-z0-9_]+$/,we=t=>!!t&&"object"==typeof t&&!Array.isArray(t),ke=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),Ce=(t,e,i=1/0)=>"number"==typeof t&&Number.isFinite(t)&&t>=e&&t<=i,Ae=(t,e)=>Object.keys(t).every(t=>e.includes(t)),Se=["hs","xy","rgb","rgbw","rgbww"];function De(t){return Array.isArray(t)&&3===t.length&&Array.from(t).every(t=>Number.isInteger(t)&&t>=0&&t<=255)}function Ee(t,e){return"scene"===t?"activate"===e?"scene.turn_on":null:"script"===t?"run"===e?"script.turn_on":null:"toggle"===e?`${t}.toggle`:"on"===e||"off"===e?`${t}.turn_${e}`:"light"!==t||"increase"!==e&&"decrease"!==e?"fan"!==t||"increase"!==e&&"decrease"!==e?null:`fan.${e}_speed`:"light.turn_on"}function ze(t){if(!t||!ye.includes(t.domain)||!_e.includes(t.mode))throw new Error("invalid_quick_action");const e=!!t.area_id,i=!!t.entity_id;if(e&&i||!e&&!i)throw new Error("invalid_quick_action");if(e){if(!$e.test(t.area_id)||!["light","fan","switch"].includes(t.domain)||!["toggle","on","off"].includes(t.kind))throw new Error("invalid_quick_action")}else if(!xe.test(t.entity_id)||!t.entity_id.startsWith(t.domain+"."))throw new Error("invalid_quick_action");const s=Ee(t.domain,t.kind);if(!s)throw new Error("invalid_quick_action");const a=["domain","kind","entity_id","area_id","mode","loop","loop_interval","alias","service_key","data_present"];if("light"===t.domain&&a.push("transition"),"increase"!==t.kind&&"decrease"!==t.kind||a.push("step"),"light"===t.domain&&["on","toggle"].includes(t.kind)&&(a.push("brightness_pct","color_temp_kelvin"),e||a.push("rgb_color")),"fan"!==t.domain||"on"!==t.kind||e||a.push("percentage"),!Ae(t,a)||ke(t,"rgb_color")&&ke(t,"color_temp_kelvin"))throw new Error("invalid_quick_parameters");if(void 0!==t.loop&&"boolean"!=typeof t.loop)throw new Error("invalid_loop");if(!(void 0===t.loop_interval||Ce(t.loop_interval,50,5e3)&&Number.isInteger(t.loop_interval)))throw new Error("invalid_loop_interval");if(void 0!==t.alias&&"string"!=typeof t.alias)throw new Error("invalid_alias");if(void 0!==t.service_key&&!["action","service"].includes(t.service_key))throw new Error("invalid_service_key");if(void 0!==t.data_present&&"boolean"!=typeof t.data_present)throw new Error("invalid_data_flag");const o={};if("increase"===t.kind||"decrease"===t.kind){if("light"===t.domain&&void 0===t.step)throw new Error("missing_step");if(void 0!==t.step){if(!Ce(t.step,Number.MIN_VALUE,100))throw new Error("invalid_step");o["light"===t.domain?"brightness_step_pct":"percentage_step"]="light"===t.domain&&"decrease"===t.kind?-t.step:t.step}}for(const e of["transition","brightness_pct","color_temp_kelvin","percentage"]){const i=t[e];if(void 0!==i){if(!Ce(i,"color_temp_kelvin"===e?Number.MIN_VALUE:0,["brightness_pct","percentage"].includes(e)?100:1/0))throw new Error("invalid_parameter");o[e]=i}}if(ke(t,"rgb_color")){if(!De(t.rgb_color))throw new Error("invalid_parameter");o.rgb_color=[...t.rgb_color]}const n=e?{area_id:t.area_id}:{entity_id:t.entity_id},r={[t.service_key||"action"]:s,target:n};(Object.keys(o).length||t.data_present)&&(r.data=o),void 0!==t.alias&&(r.alias=t.alias);const l={mode:t.mode,sequence:[r]};return void 0!==t.loop&&(l.loop=t.loop),void 0!==t.loop_interval&&(l.loop_interval=t.loop_interval),l}function Le(t){const e=t.attributes.supported_color_modes;return Array.isArray(e)&&e.some(t=>["brightness","color_temp","white",...Se].includes(t))}function Me(t){const e=t.attributes.supported_color_modes;return Array.isArray(e)&&e.some(t=>Se.includes(t))}function He(t){const e=t.attributes.supported_color_modes;return Array.isArray(e)&&e.includes("color_temp")}function Ve(t){return Boolean(32&Number(t.attributes.supported_features))}function Te(t){const{min_color_temp_kelvin:e,max_color_temp_kelvin:i}=t.attributes;return Ce(e,1)&&Ce(i,e)?[e,i]:[2e3,6535]}function qe(t,e,i=10,s=.1,a="restart"){if(!(/^input_select\.[a-z0-9_]+$/.test(t)&&["next","brightness_up","brightness_down"].includes(e)&&Ce(i,Number.MIN_VALUE,100)&&Ce(s,0,3600)&&_e.includes(a)))throw new Error("invalid_selector_action");return{mode:"next"===e?"queued":a,sequence:"next"===e?[{action:"input_select.select_next",target:{entity_id:t},data:{cycle:!0}},{variables:{farhome_selected_light:`{{ states('${t}') }}`}},{condition:"template",value_template:`{{ farhome_selected_light is string and farhome_selected_light is match('^light[.][a-z0-9_]+$') and farhome_selected_light in (state_attr('${t}', 'options') or []) and has_value(farhome_selected_light) }}`},{action:"light.toggle",target:{entity_id:"{{ farhome_selected_light }}"}},{delay:{milliseconds:500}},{action:"light.toggle",target:{entity_id:"{{ farhome_selected_light }}"}}]:[{variables:{farhome_selected_light:`{{ states('${t}') }}`}},{condition:"template",value_template:`{{ farhome_selected_light is string and farhome_selected_light is match('^light[.][a-z0-9_]+$') and farhome_selected_light in (state_attr('${t}', 'options') or []) and has_value(farhome_selected_light) }}`},{action:"light.turn_on",target:{entity_id:"{{ farhome_selected_light }}"},data:{brightness_step_pct:"brightness_up"===e?i:-i,transition:s}}]}}function Pe(t){if(!(we(t)&&Ae(t,["mode","sequence","loop","loop_interval"])&&_e.includes(t.mode)&&!0!==t.loop&&Array.isArray(t.sequence)))return null;const e=t.sequence;for(const i of["next","brightness_up","brightness_down"]){let s,a=10,o=.1;if("next"===i)s=e[0]?.target?.entity_id;else{s=/^\{\{ states\('(input_select\.[a-z0-9_]+)'\) \}\}$/.exec(e[0]?.variables?.farhome_selected_light||"")?.[1];const t=e[2]?.data;a=Math.abs(t?.brightness_step_pct),o=t?.transition}if(s)try{const e=qe(s,i,a,o,t.mode),n=t=>JSON.stringify(t,(t,e)=>we(e)?Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]])):e),r=n(t.sequence);if(n(e.sequence)===r)return{helper_id:s,kind:i,step:a,transition:o,mode:e.mode};if("next"===i&&n([{action:"input_select.select_next",target:{entity_id:s},data:{cycle:!0}}])===r)return{helper_id:s,kind:i,step:a,transition:o,mode:t.mode}}catch{}}return null}function Ne(t,e){if(!t)return[];const i=t.entity_id.split(".")[0];if(!ye.includes(i))return[];const s="scene"===i?["activate"]:"script"===i?["run"]:["toggle","on","off","increase","decrease"],a=Number(t.attributes.supported_features)||0;return s.filter(s=>{const o=Ee(i,s);if(!o||!e[i]?.[o.split(".")[1]])return!1;if("fan"===i){if(["increase","decrease"].includes(s)&&!(1&a))return!1;if("on"===s&&!(32&a))return!1;if("off"===s&&!(16&a))return!1;if("toggle"===s&&48&~a)return!1}return!("light"===i&&["increase","decrease"].includes(s)&&!Le(t))}).map(t=>({kind:t,label_key:`action_${t}`}))}let Be=class extends rt{constructor(){super(...arguments),this.entityId="",this.configId="",this.allowed=!1,this.creating=!1,this.suggestedName="",this.options=[],this.active=null,this.initial=null,this.adding="",this.listName="",this.ack=!1,this.dirty=!1,this.busy=!1,this.loading=!1,this.applied=!1,this.token=0,this.text=t=>xt(this.hass?.language,t)}get editable(){return!!this.snapshot?.editable&&this.allowed}get api(){return new te(this.hass)}name(t){return String(this.hass.states[t]?.attributes.friendly_name||t)}get hasDirty(){return this.dirty}get saving(){return this.busy}updated(t){this.creating&&t.has("creating")&&(this.listName=this.suggestedName),this.creating||!t.has("entityId")&&!t.has("configId")||this.reload()}notifyDraft(){this.dispatchEvent(new CustomEvent("helper-dirty-changed",{detail:{dirty:this.dirty,busy:this.busy},bubbles:!0,composed:!0}))}emitDirty(t){this.dirty=t,this.applied=!1,this.notifyDraft()}adopt(t){this.snapshot=t,this.options=[...t.options],this.active=null,this.initial=null,this.ack=!1,this.adding="",this.emitDirty(!1)}discard(){this.snapshot&&this.adopt(this.snapshot)}async reload(){if(!this.entityId||!this.configId)return;const t=++this.token;this.loading=!0,this.error=void 0;try{const e=await this.api.getSelector(this.entityId,this.configId);t===this.token&&this.adopt(e)}catch(e){t===this.token&&(this.error=wt(e,"load_error"))}finally{t===this.token&&(this.loading=!1)}}validDraft(){const t=this.snapshot;if(!t)return!1;const e=""===this.initial?null:this.initial??t.initial;return this.options.length>0&&new Set(this.options).size===this.options.length&&this.options.every(t=>/^light\.[a-z0-9_]+$/.test(t)&&!!this.hass.states[t])&&this.options.includes(this.active??t.active)&&(null===e||this.options.includes(e))}move(t,e){const i=[...this.options];[i[t],i[t+e]]=[i[t+e],i[t]],this.options=i,this.emitDirty(!0),this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-option="${i[t+e]}"] [data-direction="${e}"]`)?.focus())}async apply(){if(this.editable&&this.snapshot&&this.validDraft()&&!this.busy&&(this.ack||!(this.snapshot.known_references.length>1))){this.busy=!0,this.error=void 0,this.emitDirty(!0);try{const t=await this.api.updateSelector(this.snapshot,this.configId,this.options,this.active,this.initial,this.ack);this.adopt(t),this.applied=!0}catch(t){this.error=wt(t,"save_error")}finally{this.busy=!1,this.notifyDraft()}}}get canCreate(){return!!this.listName.trim()&&this.options.length>0&&this.options.every(t=>!!this.hass.states[t])}async create(){if(!this.busy&&this.canCreate){this.busy=!0,this.error=void 0,this.notifyDraft();try{const t=await this.api.createSelector(this.listName.trim(),this.options,this.initial);this.dirty=!1,this.dispatchEvent(new CustomEvent("selector-created",{detail:t}))}catch(t){this.error=wt(t,"save_error")}finally{this.busy=!1,this.notifyDraft()}}}lightList(t){return U`<h3>${this.text("ordered_lights")}</h3><ol>${this.options.map((e,i)=>U`<li data-option=${e}>
      <div class="light-name"><span>${this.name(e)}</span><small>${e}${this.hass.states[e]&&"unavailable"!==this.hass.states[e].state?"":" · "+this.text("unavailable")}</small></div>
      ${t?U`<div class="list-actions">
        <button type="button" data-direction="-1" aria-label=${this.text("up")+" "+this.name(e)} ?disabled=${this.busy||0===i} @click=${()=>this.move(i,-1)}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 14 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
        <button type="button" data-direction="1" aria-label=${this.text("down")+" "+this.name(e)} ?disabled=${this.busy||i===this.options.length-1} @click=${()=>this.move(i,1)}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 10 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
        <button type="button" aria-label=${this.text("remove")+" "+this.name(e)} ?disabled=${this.busy} @click=${()=>{this.options=this.options.filter(t=>t!==e),this.creating&&this.initial===e&&(this.initial=null),this.emitDirty(!0)}}>${this.text("remove")}</button>
      </div>`:F}</li>`)}</ol>`}lightPicker(){const t=Object.keys(this.hass.states).filter(t=>/^light\.[a-z0-9_]+$/.test(t)&&!this.options.includes(t)).sort((t,e)=>this.name(t).localeCompare(this.name(e),this.hass.language));return U`<div class="fields">
      <label>${this.text("light_to_add")}<select aria-label=${this.text("light_to_add")} ?disabled=${this.busy} @change=${t=>this.adding=t.target.value}>
        <option value="" .selected=${!this.adding}>${this.text("choose")}</option>
        ${t.map(t=>U`<option value=${t} .selected=${this.adding===t}>${this.name(t)}</option>`)}
      </select></label>
      <button type="button" ?disabled=${this.busy||!t.includes(this.adding)||this.options.length>=500} @click=${()=>{this.options=[...this.options,this.adding],this.adding="",this.emitDirty(!0)}}>${this.text("add_light")}</button>
    </div>`}creationForm(){return U`<form class="stack" @submit=${t=>{t.preventDefault(),this.create()}}>
      <p class="muted">${this.text("create_list_note")}</p>
      ${this.error?U`<p class="notice" role="alert">${this.text(this.error)}</p>`:F}
      <label>${this.text("light_list_name")}<input required maxlength="255" .value=${this.listName} ?disabled=${this.busy} @input=${t=>this.listName=t.target.value}></label>
      ${this.lightPicker()}
      ${this.options.length?this.lightList(!0):F}
      ${this.options.length?U`<label>${this.text("initial_light")}<select aria-label=${this.text("initial_light")} ?disabled=${this.busy} @change=${t=>this.initial=t.target.value||null}>
        <option value="" .selected=${null===this.initial}>${this.text("no_initial")}</option>
        ${this.options.map(t=>U`<option value=${t} .selected=${this.initial===t}>${this.name(t)}</option>`)}
      </select></label>`:F}
      <div class="actions"><button class="primary" type="submit" ?disabled=${this.busy||!this.canCreate}>${this.text("create_and_link")}</button>
        <button type="button" ?disabled=${this.busy} @click=${()=>this.dispatchEvent(new Event("selector-create-cancel"))}>${this.text("cancel")}</button></div>
    </form>`}render(){if(this.creating)return this.creationForm();const t=this.snapshot,e=this.hass.states[this.entityId],i=e?.state,s=i?this.hass.states[i]:void 0,a=e?.attributes.options,o=!!s&&"unavailable"!==s.state&&"unknown"!==s.state&&Array.isArray(a)&&a.includes(i);return U`<div class="stack">
    ${this.loading?U`<p role="status">${this.text("loading")}</p>`:F}
    ${this.error?U`<p class="notice" role="alert">${this.text(this.error)}</p>`:F}
    ${t?U`
      <div><h3>${this.text("active_light")}</h3><p>${o?this.name(i):this.text("active_missing")} <small>${i}</small></p></div>
      ${this.editable?F:U`<p class="notice">${this.text("yaml_or_unknown"===t.origin?"yaml_readonly":"controller_readonly")}</p>`}
      ${this.lightList(this.editable)}
      ${this.editable?U`
        ${this.lightPicker()}
        <div class="fields">${["active","initial"].map(e=>{const i="active"===e?this.active??t.active:""===this.initial?null:this.initial??t.initial;return U`<label>${this.text("active"===e?"active_light":"initial_light")}<select aria-label=${this.text("active"===e?"active_light":"initial_light")} ?disabled=${this.busy} @change=${t=>{const i=t.target.value;"active"===e?this.active=i||null:this.initial=i,this.emitDirty(!0)}}><option value="" .selected=${null===i||!this.options.includes(i)}>${this.text("initial"===e&&null===i?"no_initial":"choose")}</option>${this.options.map(t=>U`<option value=${t} .selected=${i===t}>${this.name(t)}</option>`)}</select></label>`})}</div>
        ${this.validDraft()?F:U`<p class="notice">${this.text("list_invalid")}</p>`}
      `:F}
      <details class="card"><summary><span>${this.text("known_dependencies")} · ${t.known_references.length}</span><svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="details-body stack"><p class="muted">${this.text("dependencies_notice")}</p><ul>${t.known_references.map(t=>U`<li>${this.text("automation"===t.type?"reference_automation":"reference_config")} · ${t.id}</li>`)}</ul></div></details>
      ${this.editable&&t.known_references.length>1?U`<label class="check"><input type="checkbox" .checked=${this.ack} ?disabled=${this.busy} @change=${t=>this.ack=t.target.checked}>${this.text("dependencies_ack")}</label>`:F}
    `:F}
    <div class="actions">${this.editable?U`<button ?disabled=${this.busy||!this.dirty||!this.validDraft()||!this.ack&&t.known_references.length>1} @click=${this.apply}>${this.text("apply_list")}</button><button ?disabled=${this.busy||!this.dirty} @click=${this.discard}>${this.text("cancel")}</button>`:F}<button ?disabled=${this.busy||this.loading} @click=${this.reload}>${this.text("reload_list")}</button></div>
    <span role="status">${this.applied?this.text("list_applied"):this.dirty?this.text("dirty"):""}</span>
  </div>`}static{this.styles=[ee,n`
    ol{margin:0;padding:0;list-style:none;display:grid;gap:8px}
    ol li{display:flex;align-items:center;gap:12px;border:1px solid var(--fh-border);border-radius:var(--fh-radius-sm);background:var(--fh-surface);padding:10px 12px}
    .light-name{display:grid;gap:3px;min-width:0;flex:1;overflow-wrap:anywhere}
    .list-actions{display:flex;gap:6px}
    .list-actions button{min-height:34px;padding:6px 10px;font-size:13px}
    .fields{align-items:end}
    ul{margin:0;padding-left:20px;overflow-wrap:anywhere}
    @media(max-width:500px){ol li{flex-wrap:wrap}.light-name{flex-basis:100%}.list-actions{margin-left:auto}}
  `]}};t([pt({attribute:!1})],Be.prototype,"hass",void 0),t([pt()],Be.prototype,"entityId",void 0),t([pt()],Be.prototype,"configId",void 0),t([pt({type:Boolean})],Be.prototype,"allowed",void 0),t([pt({type:Boolean})],Be.prototype,"creating",void 0),t([pt()],Be.prototype,"suggestedName",void 0),t([ut()],Be.prototype,"snapshot",void 0),t([ut()],Be.prototype,"options",void 0),t([ut()],Be.prototype,"active",void 0),t([ut()],Be.prototype,"initial",void 0),t([ut()],Be.prototype,"adding",void 0),t([ut()],Be.prototype,"listName",void 0),t([ut()],Be.prototype,"ack",void 0),t([ut()],Be.prototype,"dirty",void 0),t([ut()],Be.prototype,"busy",void 0),t([ut()],Be.prototype,"loading",void 0),t([ut()],Be.prototype,"error",void 0),t([ut()],Be.prototype,"applied",void 0),Be=t([ct("farhome-selector-editor")],Be);
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ie="important",Re=" !"+Ie,Oe=Kt(class extends Jt{constructor(t){if(super(t),t.type!==Ft||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const s=t[i];return null==s?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const s=e[t];if(null!=s){this.ft.add(t);const e="string"==typeof s&&s.endsWith(Re);t.includes("-")||e?i.setProperty(t,e?s.slice(0,-11):s,e?Ie:""):i[t]=s}}return j}}),Ue=[["light_blue",[105,184,255]],["light_lavender",[168,139,255]],["light_pink",[255,146,159]],["light_amber",[255,189,101]]],je=t=>"#"+t.map(t=>t.toString(16).padStart(2,"0")).join(""),Fe=(t,e,i)=>Math.min(i,Math.max(e,t)),We=(t,e)=>Number.parseInt(t.slice(e,e+2),16);function Ze(t){const e=Fe((t-2e3)/1400,0,1);if(t<=3400)return`color-mix(in srgb, #ffb679, #ffe1bf ${100*e}%)`;return`color-mix(in srgb, #ffe1bf, #d6e6ff ${100*Fe((t-3400)/3200,0,1)}%)`}let Qe=class extends rt{constructor(){super(...arguments),this.disabled=!1}willUpdate(t){const e=t.get("entity");t.has("entity")&&e?.entity_id!==this.entity?.entity_id&&(this.lastBrightness=void 0,this.lastKelvin=void 0,this.lastColor=void 0)}text(t){return xt(this.language,t)}get previewBrightness(){const t=this.entity.attributes.brightness;return"number"==typeof t&&Number.isFinite(t)?Math.round(100*Fe(t,0,255)/255):65}get preferredColor(){const t=this.entity.attributes.rgb_color;return this.lastColor??(De(t)?t:Ue[0][1])}updateAction(t){this.disabled||this.dispatchEvent(new CustomEvent("light-settings-change",{detail:t}))}useDefaultBrightness(t){const e={...this.value};t?(this.lastBrightness=e.brightness_pct,delete e.brightness_pct):e.brightness_pct=this.lastBrightness??this.previewBrightness,this.updateAction(e)}setTone(t){const e={...this.value};void 0!==e.color_temp_kelvin&&(this.lastKelvin=e.color_temp_kelvin),e.rgb_color&&(this.lastColor=e.rgb_color),delete e.color_temp_kelvin,delete e.rgb_color,"number"==typeof t?e.color_temp_kelvin=t:t&&(e.rgb_color=t),this.updateAction(e)}render(){if(!this.value||!this.entity)return F;const t=Le(this.entity),e=He(this.entity),i=Me(this.entity);if(!t&&!e&&!i)return F;const{brightness_pct:s,color_temp_kelvin:a,rgb_color:o}=this.value,[n,r]=Te(this.entity),l=this.entity.attributes.color_temp_kelvin,c="number"==typeof l&&Number.isFinite(l)?l:3400,d=a??Fe(this.lastKelvin??c,n,r),h=s??this.previewBrightness,p=je(o??this.preferredColor),u=o?"color":void 0!==a?"white":"default",g=void 0===s?this.text("light_default"):new Intl.NumberFormat(yt(this.language),{maximumFractionDigits:6}).format(s)+"%",v="white"===u?`${d} K`:"color"===u?p.toUpperCase():this.text("light_default_tone"),b=Oe({"--lamp-color":"color"===u?p:Ze("white"===u?d:c),"--lamp-level":String(h/100)});return U`
      <div class="light-settings">
        <div class="parameters">
          ${t?U`
            <div class="setting">
              <div class="setting-label"><label for="brightness">${this.text("brightness")}</label><span>${g}</span></div>
              <input type="range" id="brightness" min="0" max="100" step=${Number.isInteger(h)?"1":"any"} .value=${String(h)}
                style=${Oe({"--filled":`${h}%`})}
                ?disabled=${this.disabled||void 0===s}
                @input=${t=>this.updateAction({...this.value,brightness_pct:t.target.valueAsNumber})}>
              <label class="check"><input type="checkbox" .checked=${void 0===s} ?disabled=${this.disabled}
                @change=${t=>this.useDefaultBrightness(t.target.checked)}>${this.text("light_use_default")}</label>
            </div>`:F}
          ${e||i?U`
            <div class="setting tone-setting">
              <h3>${this.text("light_tone")}</h3>
              <div class="tone-options" role="group" aria-label=${this.text("light_tone")}>
                ${e?U`<button type="button" aria-pressed=${"white"===u} ?disabled=${this.disabled} @click=${()=>{"white"!==u&&this.setTone(d)}}>${this.text("light_white")}</button>`:F}
                ${i?U`<button type="button" aria-pressed=${"color"===u} ?disabled=${this.disabled} @click=${()=>{"color"!==u&&this.setTone(this.preferredColor)}}>${this.text("light_color")}</button>`:F}
                <button type="button" aria-pressed=${"default"===u} ?disabled=${this.disabled} @click=${()=>{"default"!==u&&this.setTone()}}>${this.text("light_default")}</button>
              </div>
              ${"white"===u&&e?U`
                <div class="setting-label tone-value"><label for="kelvin">${this.text("kelvin")}</label><span>${d} K</span></div>
                <input type="range" id="kelvin" min=${n} max=${r} step=${Number.isInteger(d)?"1":"any"}
                  .value=${String(d)} ?disabled=${this.disabled}
                  @input=${t=>this.setTone(t.target.valueAsNumber)}>
                <div class="range-ends" aria-hidden="true"><span>${this.text("light_warm")}</span><span>${this.text("light_cool")}</span></div>`:F}
              ${"color"===u&&i?U`
                <div class="setting-label tone-value"><label for="rgb">${this.text("light_custom_color")}</label><span>${p.toUpperCase()}</span></div>
                <div class="palette" role="group" aria-label=${this.text("light_palette")}>
                  ${Ue.map(([t,e])=>U`<button type="button" aria-label=${this.text(t)} aria-pressed=${p===je(e)}
                    style=${Oe({"--swatch":je(e)})} ?disabled=${this.disabled} @click=${()=>this.setTone(e)}></button>`)}
                  <input type="color" id="rgb" .value=${p} ?disabled=${this.disabled}
                    @input=${t=>{const e=t.target.value;this.setTone([We(e,1),We(e,3),We(e,5)])}}>
                </div>`:F}
            </div>`:F}
        </div>
        <figure class="light-preview">
          <div class="light-stage" style=${b} aria-hidden="true">
            <div class="light-pool"></div><div class="lamp-stem"></div><div class="lamp-body"></div><div class="lamp-lens"></div>
          </div>
          <figcaption><span>${this.text("light_preview")}</span><strong aria-live="polite">${t?`${g} · ${v}`:v}</strong></figcaption>
        </figure>
      </div>`}static{this.styles=[ee,n`
    :host{container-type:inline-size}
    .light-settings{display:grid;grid-template-columns:minmax(0,1.23fr) minmax(0,1fr);gap:18px}
    .parameters{display:grid;align-content:start;gap:14px;min-width:0}
    .setting-label,.range-ends{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .setting-label span,figcaption strong{font-variant-numeric:tabular-nums;font-weight:600}
    .setting-label label{font-weight:600}
    .tone-value{margin-top:12px}
    .tone-value label{font-weight:400}
    .range-ends,.check,figcaption{color:var(--secondary-text-color)}
    .range-ends{font-size:12px}
    .setting+.setting{padding-top:14px;border-top:1px solid var(--divider-color)}
    input[type=range]{appearance:none;display:block;margin:0;padding:0;border:0;min-height:44px;background:transparent;accent-color:var(--primary-color)}
    input[type=range]::-webkit-slider-runnable-track{height:7px;border-radius:4px;background:var(--divider-color)}
    #brightness::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--primary-color) var(--filled),var(--divider-color) var(--filled))}
    input[type=range]::-moz-range-track{height:7px;border-radius:4px;background:var(--divider-color)}
    input[type=range]::-moz-range-progress{height:7px;border-radius:4px;background:var(--primary-color)}
    input[type=range]::-webkit-slider-thumb{appearance:none;width:18px;height:18px;margin-top:-5.5px;border:2px solid var(--card-background-color);border-radius:50%;background:var(--primary-color);box-shadow:0 0 0 1px var(--primary-color)}
    input[type=range]::-moz-range-thumb{width:15px;height:15px;border:2px solid var(--card-background-color);border-radius:50%;background:var(--primary-color)}
    input[type=range]:disabled{opacity:.5}
    #kelvin::-webkit-slider-runnable-track{background:linear-gradient(90deg,#e89a57,#efd2aa 40%,#dceaff 77%,#a2c9f7)}
    #kelvin::-moz-range-track{background:linear-gradient(90deg,#e89a57,#efd2aa 40%,#dceaff 77%,#a2c9f7)}
    .tone-options,.palette{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}
    .tone-options button{flex:1 0 auto;padding:8px 11px}
    button[aria-pressed=true]{border-color:var(--primary-color);font-weight:600}
    .palette button,.palette input{width:44px;height:44px;padding:5px}
    .palette button::before{content:"";display:block;height:100%;background:var(--swatch);border-radius:4px}
    .palette button[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--primary-color)}
    .light-preview{margin:0;min-width:0;display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--divider-color);border-radius:10px}
    .light-stage{position:relative;min-height:128px;flex:1;display:grid;place-items:center;isolation:isolate;overflow:hidden;background:#292b2e}
    .light-pool{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,var(--lamp-color),color-mix(in srgb,var(--lamp-color),transparent 42%) 32%,transparent 72%);opacity:var(--lamp-level)}
    .lamp-stem{position:absolute;top:0;height:38%;width:3px;background:#17191b}
    .lamp-body{position:absolute;top:35%;width:84px;height:33px;border-radius:50% 50% 23% 23% / 86% 86% 20% 20%;background:#17191b}
    .lamp-lens{position:absolute;top:calc(35% + 26px);width:63px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--lamp-color) calc(100% * var(--lamp-level)),#424446)}
    figcaption{display:grid;gap:2px;padding:10px 12px;font-size:12px}
    figcaption strong{color:var(--primary-text-color);font-size:14px}
    @container(max-width:500px){.light-settings{grid-template-columns:minmax(0,1fr);gap:14px}.light-preview{grid-row:1}.light-stage{min-height:100px}}
  `]}};t([pt({attribute:!1})],Qe.prototype,"value",void 0),t([pt({attribute:!1})],Qe.prototype,"entity",void 0),t([pt()],Qe.prototype,"language",void 0),t([pt({type:Boolean})],Qe.prototype,"disabled",void 0),Qe=t([ct("farhome-light-settings")],Qe);let Ke=class extends rt{constructor(){super(...arguments),this.asset=null,this.large=!1,this.failed=!1}willUpdate(t){t.has("asset")&&(this.failed=!1)}render(){const t=this.asset?.url;return t&&(/^https:\/\//.test(t)||/^\/assets\/switch_manager\//.test(t))&&!this.failed?U`<img src=${t} alt="" loading="lazy" referrerpolicy="no-referrer" @error=${()=>this.failed=!0}>`:U`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="6" width="30" height="36" rx="6"/><circle cx="24" cy="24" r="8"/><path d="M24 19v10"/></svg>`}static{this.styles=n`:host{display:grid;place-items:center;width:48px;height:48px;flex:none;border-radius:12px;background:var(--secondary-background-color,var(--primary-background-color));border:1px solid var(--divider-color);padding:6px}:host([large]){width:72px;height:72px;border-radius:16px;padding:8px}img{width:100%;height:100%;object-fit:contain}svg{width:32px;height:32px;fill:none;stroke:var(--secondary-text-color);stroke-width:2}`}};t([pt({attribute:!1})],Ke.prototype,"asset",void 0),t([pt({type:Boolean,reflect:!0})],Ke.prototype,"large",void 0),t([ut()],Ke.prototype,"failed",void 0),Ke=t([ct("farhome-thumbnail")],Ke);let Je=class extends rt{constructor(){super(...arguments),this.areas=[],this.narrow=!1,this.loading=!1,this.busy=!1,this.saved=!1,this.dirty=!1,this.selected="0:0",this.pickedConfig="",this.blueprints={},this.newBlueprint="",this.newIdentifier="",this.newName="",this.blueprintSearch="",this.changingBlueprint=!1,this.preparing=!1,this.showAdvanced=!1,this.replacePending=!1,this.activationPending=!1,this.deletePending=!1,this.helperChoice="",this.creatingSelector=!1,this.helperDirty=!1,this.helperBusy=!1,this.selectorPending=!1,this.selectorKind="next",this.selectorStep=10,this.selectorTransition=.1,this.quick=new Map,this.selectors=new Map,this.token=0,this.suggestedIdentifier=!1,this.cachedByDomain=new Map,this.text=t=>xt(this.hass?.language,t)}get api(){return new te(this.hass)}ensureStatesCache(){this.cachedStates===this.hass.states&&this.cachedLanguage===this.hass.language||(this.cachedStates=this.hass.states,this.cachedLanguage=this.hass.language,this.cachedByDomain.clear(),this.cachedHelpers=void 0)}domainEntities(t){this.ensureStatesCache();let e=this.cachedByDomain.get(t);return e||(e=Object.values(this.hass.states).filter(e=>e.entity_id.startsWith(t+".")).sort((t,e)=>String(t.attributes.friendly_name||t.entity_id).localeCompare(String(e.attributes.friendly_name||e.entity_id),this.hass.language)),this.cachedByDomain.set(t,e)),e}helperEntities(){return this.ensureStatesCache(),this.cachedHelpers||(this.cachedHelpers=Object.values(this.hass.states).filter(t=>/^input_select\.[a-z0-9_]+$/.test(t.entity_id)&&Array.isArray(t.attributes.options)&&t.attributes.options.length>0&&t.attributes.options.every(t=>"string"==typeof t&&/^light\.[a-z0-9_]+$/.test(t)&&!!this.hass.states[t]))),this.cachedHelpers}get showsSetupForm(){return!this.draft&&!this.loading&&!this.readonly&&(!this.controller.config_ids.length||this.preparing)}blueprintHint(){const t=this.controller.blueprint_suggestion,e=this.blueprint;if(!t)return e?U`<p class="muted">${this.text("blueprint_assigned")} · ${e.name}</p>`:this.controller.config_ids.length?F:U`<p class="muted">${this.text("blueprint_no_suggestion")}</p>`;const i="mode_unknown"===t.reason,s="mode"===t.reason?`${this.text("blueprint_mode_match")} «${t.mode}».`:"gestures"===t.reason?void 0:this.text(i?"blueprint_mode_unknown":"blueprint_model_match"),a=t.alternative?[t,t.alternative]:[t];return U`<div class="notice">
      <h3>${this.text("blueprint_suggested")}</h3>
      ${s?U`<p class="muted">${s}</p>`:F}
      ${a.map(t=>U`<div class="row blueprint-choice">
        <p>${i?`${this.text("event"===t.mode?"blueprint_if_event":"blueprint_if_command")} · `:F}<strong>${t.name}</strong></p>
        ${this.showsSetupForm?U`<button type="button" aria-label=${`${this.text("blueprint_use")} · ${t.name}`}
          ?disabled=${!this.blueprints[t.id]} @click=${()=>this.applySuggestion(t)}>${this.text("blueprint_use")}</button>`:F}
      </div>`)}
      ${e?U`<p>${this.text("blueprint_assigned")} · ${e.name}</p>`:F}
    </div>`}get hasDirty(){return this.dirty||this.hasHelperDirty}get hasHelperDirty(){return this.helperDirty||this.creatingSelector}get saving(){return this.busy||this.helperBusy}get readonly(){return"external"===this.controller.management&&!this.preparing}get blueprint(){return"object"==typeof this.draft?.blueprint?this.draft.blueprint:void 0}get indices(){return this.selected.split(":").map(Number)}get action(){const[t,e]=this.indices;return this.draft?.buttons[t]?.actions[e]}get currentQuick(){const t=this.quick.get(this.selected);if(t)return t;const e=this.action?function(t){if(!(we(t)&&Ae(t,["mode","sequence","loop","loop_interval"])&&_e.includes(t.mode)&&Array.isArray(t.sequence)&&1===t.sequence.length))return null;const e=t.sequence[0];if(!we(e)||!Ae(e,["action","service","target","data","alias"])||ke(e,"action")===ke(e,"service")||!we(e.target))return null;const i="string"==typeof e.target.entity_id&&xe.test(e.target.entity_id),s="string"==typeof e.target.area_id&&$e.test(e.target.area_id);if(i&&s||!i&&!s)return null;if(i&&!Ae(e.target,["entity_id"]))return null;if(s&&!Ae(e.target,["area_id"]))return null;const a=ke(e,"action")?"action":"service",o=e[a];if("string"!=typeof o)return null;const n=o.split(".")[0];if(!ye.includes(n))return null;if(i&&!e.target.entity_id.startsWith(n+"."))return null;if(s&&!["light","fan","switch"].includes(n))return null;if(ke(e,"data")&&!we(e.data))return null;const r=e.data||{};let l;const c=o.slice(n.length+1);if("scene"===n&&"turn_on"===c)l="activate";else if("script"===n&&"turn_on"===c)l="run";else if("fan"===n&&["increase_speed","decrease_speed"].includes(c))l="increase_speed"===c?"increase":"decrease";else if("light"===n&&"turn_on"===c&&ke(r,"brightness_step_pct"))l=r.brightness_step_pct>0?"increase":"decrease";else{if(!["light","fan","switch"].includes(n)||!["toggle","turn_on","turn_off"].includes(c))return null;l="toggle"===c?"toggle":"turn_on"===c?"on":"off"}if(s&&!["toggle","on","off"].includes(l))return null;const d={domain:n,kind:l,mode:t.mode,service_key:a};i&&(d.entity_id=e.target.entity_id),s&&(d.area_id=e.target.area_id),ke(t,"loop")&&(d.loop=t.loop),ke(t,"loop_interval")&&(d.loop_interval=t.loop_interval),ke(e,"alias")&&(d.alias=e.alias),ke(e,"data")&&(d.data_present=!0);const h=[];if(["increase","decrease"].includes(l)){const t="light"===n?"brightness_step_pct":"percentage_step";if(ke(r,t)){if("number"!=typeof r[t])return null;d.step="light"===n?Math.abs(r[t]):r[t],h.push(t)}}if("light"===n&&h.push("transition"),"light"===n&&["on","toggle"].includes(l)&&(h.push("brightness_pct","color_temp_kelvin"),i&&h.push("rgb_color")),"fan"!==n||"on"!==l||s||h.push("percentage"),!Ae(r,h))return null;for(const t of["transition","brightness_pct","color_temp_kelvin","percentage"])ke(r,t)&&(d[t]=r[t]);if(ke(r,"rgb_color")){const t=r.rgb_color;if(!De(t))return null;d.rgb_color=[...t]}try{return ze(d),d}catch{return null}}(this.action):null;if(e?.rgb_color){const t=e.entity_id?this.hass.states[e.entity_id]:void 0;if(!t||!Me(t))return null}return e}updated(t){if(t.has("controller")){const e=t.get("controller");(e?.device_id!==this.controller.device_id||!this.draft&&e.config_ids.length!==this.controller.config_ids.length)&&this.openController()}t.has("configurationId")&&this.configurationId&&this.configurationId!==this.pickedConfig&&this.controller?.config_ids.includes(this.configurationId)&&this.load(this.configurationId),ie(this.deleteDialog,this.deletePending&&!!this.envelope),ie(this.activationDialog,this.activationPending),ie(this.replaceDialog,this.replacePending)}async openController(){this.deletePending=!1,this.token++,this.envelope=void 0,this.draft=void 0,this.binding=void 0,this.error=void 0,this.saved=!1,this.loading=!1,this.preparing=!1,this.pickedConfig="",this.activationPending=!1,this.creatingSelector=!1,this.helperDirty=!1,this.helperBusy=!1,this.helperChoice="",this.quick.clear(),this.selectors.clear(),this.resetSetupForm(),this.markDirty(!1);const t=this.controller.config_ids;this.configurationId&&t.includes(this.configurationId)?await this.load(this.configurationId):1===t.length?await this.load(t[0]):this.controller.config_ids.length||await this.loadBlueprints()}async loadBlueprints(){try{const t=await this.hass.callWS({type:"switch_manager/blueprints"});this.blueprints=t.blueprints}catch(t){this.error=wt(t,"load_error")}}adopt(t){this.deletePending=!1,this.envelope=t,this.pickedConfig=t.config_id,this.draft=structuredClone(t.config),this.binding={...t.metadata||{device_id:this.controller.device_id}},this.quick.clear(),this.selectors.clear(),this.markDirty(!1),this.activationPending=!1,this.changingBlueprint=!1,this.selected="0:0",this.showAdvanced=!1,this.selectorPending=!1}async load(t){if(!t)return;const e=++this.token;this.pickedConfig=t,this.loading=!0,this.error=void 0;try{const i=await this.api.get(t);e===this.token&&this.adopt(i)}catch(t){e===this.token&&(this.pickedConfig=this.envelope?.config_id??"",this.error=wt(t,"load_error"))}finally{e===this.token&&(this.loading=!1)}}emitDirty(){this.dispatchEvent(new CustomEvent("dirty-changed",{detail:{dirty:this.hasDirty},bubbles:!0,composed:!0}))}markDirty(t=!0){this.dirty=t,this.saved=!1,this.emitDirty()}changed(){this.draft={...this.draft},this.markDirty()}setQuick(t){if(!this.busy&&!this.readonly){this.quick.set(this.selected,t),this.selectors.delete(this.selected);try{const[e,i]=this.indices;this.draft.buttons[e].actions[i]=ze(t),this.error=void 0}catch{this.error="invalid_form"}this.showAdvanced=!1,this.changed()}}useQuick(){!this.action?.sequence.length||this.currentQuick?this.replaceWithQuick():this.replacePending=!0}replaceWithQuick(){this.replacePending=!1;const t=Object.values(this.hass.states).find(t=>Ne(t,this.hass.services).length),e=t?.entity_id.split(".")[0]||"light";this.setQuick({domain:e,entity_id:t?.entity_id||"",kind:t?Ne(t,this.hass.services)[0].kind:"on",mode:this.action?.mode||"restart"})}changeTarget(t,e){if(e.startsWith("area:")){const i=e.slice(5),{step:s,entity_id:a,percentage:o,rgb_color:n,...r}=t,l={...r,area_id:i};return["toggle","on","off"].includes(l.kind)||(l.kind="toggle"),void this.setQuick(l)}const{area_id:i,...s}=t,a={...s,entity_id:e};i&&(delete a.brightness_pct,delete a.color_temp_kelvin,delete a.transition);const o=this.hass.states[e];if("light"===a.domain&&o&&(Le(o)||delete a.brightness_pct,Ve(o)||delete a.transition,Me(o)||delete a.rgb_color,void 0!==a.color_temp_kelvin)){const[t,e]=Te(o);(!He(o)||a.color_temp_kelvin<t||a.color_temp_kelvin>e)&&delete a.color_temp_kelvin}const n=Ne(o,this.hass.services);!n.length||n.some(t=>t.kind===a.kind)?this.setQuick(a):this.changeKind(a,n[0].kind)}selectDomain(t,e){const i=Object.values(this.hass.states).find(t=>t.entity_id.startsWith(e+".")&&Ne(t,this.hass.services).length),s=Ne(i,this.hass.services)[0]?.kind??("scene"===e?"activate":"script"===e?"run":"on"),{step:a,transition:o,brightness_pct:n,color_temp_kelvin:r,rgb_color:l,percentage:c,area_id:d,...h}=t;this.setQuick({...h,domain:e,entity_id:i?.entity_id||"",kind:s,...["increase","decrease"].includes(s)?{step:10}:{}})}changeKind(t,e){const{step:i,brightness_pct:s,color_temp_kelvin:a,rgb_color:o,percentage:n,...r}=t,l={...r,kind:e};"increase"!==e&&"decrease"!==e||(l.step=i??10),"light"!==t.domain||"on"!==e&&"toggle"!==e||(void 0!==s&&(l.brightness_pct=s),void 0!==a&&(l.color_temp_kelvin=a),void 0!==o&&(l.rgb_color=o)),"fan"===t.domain&&"on"===e&&void 0!==n&&(l.percentage=n),this.setQuick(l)}advancedChanged(t){if(this.busy||this.readonly||!this.action||!Array.isArray(t.detail.value))return;const[e,i]=this.indices;this.draft.buttons[e].actions[i]={...this.action,sequence:structuredClone(t.detail.value)},this.quick.delete(this.selected),this.selectors.delete(this.selected),this.changed()}numeric(t,e,i,s,a,o=!1){return U`<label>${this.text(t)}<input type="number" min=${s} max=${a??F} step="any" .value=${String(i[e]??"")} ?required=${!o} ?disabled=${this.busy||this.readonly} @input=${t=>{const s=t.target,a={...i};if(o&&!s.value)delete a[e];else{if(!Number.isFinite(s.valueAsNumber))return;a[e]=s.valueAsNumber}this.setQuick(a)}}></label>`}quickForm(t){const e=!!t.area_id,i=!e&&t.entity_id?this.hass.states[t.entity_id]:void 0,s=e?[{kind:"toggle",label_key:"action_toggle"},{kind:"on",label_key:"action_on"},{kind:"off",label_key:"action_off"}]:Ne(i,this.hass.services),a=e?`area:${t.area_id}`:t.entity_id||"",o=this.areas||[],n="light"===t.domain?this.text("all_lights_in"):this.text("all_devices_in"),r="light"===t.domain&&["on","toggle"].includes(t.kind);return U`<div class="fields">
      <label>${this.text("target_type")}<select aria-label=${this.text("target_type")} ?disabled=${this.busy||this.readonly} @change=${e=>this.selectDomain(t,e.target.value)}>${["light","fan","switch","scene","script"].map(e=>U`<option value=${e} .selected=${e===t.domain}>${this.text(e)}</option>`)}</select></label>
      <label>${this.text("target")}<select aria-label=${this.text("target")} ?disabled=${this.busy||this.readonly} @change=${e=>this.changeTarget(t,e.target.value)}>
        <option value="" .selected=${!a}>${this.text("choose")}</option>
        ${["light","fan","switch"].includes(t.domain)&&o.length?U`
          <optgroup label=${this.text("rooms")}>
            ${o.map(t=>U`<option value=${`area:${t.id}`} .selected=${a===`area:${t.id}`}>${n} ${t.name}</option>`)}
          </optgroup>`:F}
        <optgroup label=${this.text("individual_entities")}>
          ${i||e||!t.entity_id?F:U`<option value=${t.entity_id} .selected=${!0}>${t.entity_id} · ${this.text("unavailable")}</option>`}
          ${this.domainEntities(t.domain).map(e=>U`<option value=${e.entity_id} .selected=${e.entity_id===t.entity_id}>${e.attributes.friendly_name||e.entity_id}${"unavailable"===e.state?" · "+this.text("unavailable"):""}</option>`)}
        </optgroup>
      </select></label>
      <label>${this.text("function")}<select aria-label=${this.text("function")} ?disabled=${this.busy||this.readonly||!s.length} @change=${e=>this.changeKind(t,e.target.value)}>${s.some(e=>e.kind===t.kind)?F:U`<option value=${t.kind} .selected=${!0}>${this.text("action_"+t.kind)} · ${this.text("unavailable")}</option>`}${s.map(e=>U`<option value=${e.kind} .selected=${e.kind===t.kind}>${this.text(e.label_key)}</option>`)}</select></label>
      ${!e&&["increase","decrease"].includes(t.kind)?this.numeric("fan"===t.domain?"step_speed":"step_brightness","step",t,.1,100):F}
      ${"light"===t.domain&&(e||i&&Ve(i))?this.numeric("transition","transition",t,0,3600,!0):F}
      ${r&&e?this.numeric("brightness","brightness_pct",t,0,100,!0):F}
      ${r&&e?this.numeric("kelvin","color_temp_kelvin",t,1,void 0,!0):F}
      ${"fan"===t.domain&&"on"===t.kind&&1&Number(i?.attributes.supported_features)?this.numeric("percentage","percentage",t,0,100,!0):F}
    </div>${r&&i&&Le(i)?pe(`${this.draft?.id}:${this.selected}:${i.entity_id}`,U`
      <farhome-light-settings .value=${t} .entity=${i} .language=${this.hass.language} .disabled=${this.busy||this.readonly}
        @light-settings-change=${t=>this.setQuick(t.detail)}></farhome-light-settings>`):F}
    ${s.length?F:U`<p class="notice">${this.text("no_options")}</p>`}`}async prepare(){this.preparing=!0,this.error=void 0,this.draft?(this.draft={...structuredClone(this.draft),id:null,enabled:!1,name:this.draft.name+" Farhome"},this.envelope=void 0,this.binding={device_id:this.controller.device_id,verified:!1},this.markDirty()):await this.loadBlueprints()}resetSetupForm(){this.newName="",this.newBlueprint="",this.newIdentifier="",this.blueprintSearch="",this.changingBlueprint=!1,this.suggestedIdentifier=!1}selectBlueprint(t){t!==this.newBlueprint&&this.suggestedIdentifier&&(this.newIdentifier="",this.suggestedIdentifier=!1),this.newBlueprint=t,this.markDirty()}applySuggestion(t){this.selectBlueprint(t.id),this.newName.trim()||(this.newName=this.controller.name.slice(0,255)),t.identifier&&t.identifier.length<=1024&&(this.newIdentifier=t.identifier,this.suggestedIdentifier=!0),this.blueprintSearch="",this.error=void 0}blueprintPicker(t){const e=this.blueprintSearch.trim().toLocaleLowerCase(this.hass.language).split(/\s+/).filter(Boolean),i=this.controller.blueprint_suggestion,s=Object.values(this.blueprints).sort((t,e)=>t.name.localeCompare(e.name,this.hass.language)||t.service.localeCompare(e.service,this.hass.language)),a=s.filter(t=>{const s=t.id===i?.id||t.id===i?.alternative?.id?this.controller.model:"",a=`${t.name} ${t.id} ${t.service} ${s}`.toLocaleLowerCase(this.hass.language);return e.every(t=>a.includes(t))}),o=this.blueprints[this.newBlueprint],n=o&&!a.includes(o)?[o,...a]:a;return U`
      <label>${this.text("blueprint_search")}<input type="search" .value=${this.blueprintSearch}
        @input=${t=>this.blueprintSearch=t.target.value}
        @keydown=${t=>{"Enter"===t.key&&t.preventDefault()}}></label>
      <label>${this.text("blueprint")}<select required @change=${e=>t(e.target.value)}>
        <option value="" .selected=${he(!this.newBlueprint)}>${this.text("choose")}</option>
        ${ge(n,t=>t.id,t=>U`<option value=${t.id} .selected=${he(t.id===this.newBlueprint)}>${t.name} · ${t.service}</option>`)}
      </select></label>
      ${e.length&&!a.length?U`<p class="muted" role="status">${this.text("blueprint_no_results")}</p>`:F}`}setupForm(){return U`<form class="stack" @submit=${t=>{t.preventDefault(),this.createDraft()}}>
      <p>${this.text("no_config")}</p>
      <label>${this.text("name")}<input required maxlength="255" .value=${this.newName} @input=${t=>{this.newName=t.target.value,this.markDirty()}}></label>
      ${this.blueprintPicker(t=>this.selectBlueprint(t))}
      <label>${this.text("identifier")}<input required maxlength="1024" .value=${this.newIdentifier} @input=${t=>{this.newIdentifier=t.target.value,this.suggestedIdentifier=!1,this.markDirty()}}></label>
      <button type="submit">${this.text("create_draft")}</button>
    </form>`}async openBlueprintChange(){this.newBlueprint=this.blueprint?.id||"",this.blueprintSearch="",this.changingBlueprint=!0,this.error=void 0,await this.loadBlueprints()}blueprintChange(){const t=this.blueprints[this.newBlueprint],e=this.blueprint,i=t&&t.id!==e?.id,s=i?function(t,e){const i=new Map;if(!t||!be(t,e)||JSON.stringify(t.conditions)!==JSON.stringify(e.conditions))return i;const s=fe(e);for(const[e,a]of fe(t)){const t=s.get(e);1===a.length&&1===t?.length&&i.set(a[0],t[0])}return i}(e,t):new Map,a=this.draft.buttons.flatMap((t,i)=>t.actions.flatMap((t,s)=>t.sequence.length?[{b:i,a:s,key:`${i}:${s}`,title:e?.buttons[i]?.actions[s]?.title}]:[])),o=a.filter(t=>!s.has(t.key));return U`<section class="notice stack" aria-label=${this.text("blueprint_change_preview")}>
      ${this.blueprintPicker(t=>this.newBlueprint=t)}
      ${i?U`<p>${this.text("blueprint_change_notice")}</p>
        <p>${this.text("blueprint_change_keep")} · ${a.length-o.length}</p>
        ${o.length?U`<div><p>${this.text("blueprint_change_removed")} · ${o.length}</p><ul>
          ${o.map(({b:t,a:e,title:i})=>U`<li>${this.text("button")} ${t+1} · ${i?Ct(this.hass.language,i):e+1}</li>`)}
        </ul></div>`:F}`:F}
      <div class="actions"><button ?disabled=${!i||this.saving||this.hasHelperDirty} @click=${()=>this.applyBlueprintChange(t,s)}>${this.text("blueprint_change_apply")}</button>
        <button @click=${()=>this.changingBlueprint=!1}>${this.text("cancel")}</button></div>
    </section>`}applyBlueprintChange(t,e){const i=this.draft,s=Vt(t),a=this.blueprint,o=new Map,n=new Map;for(const[t,a]of e){const[e,r]=t.split(":").map(Number),[l,c]=a.split(":").map(Number),d=i.buttons[e]?.actions[r];if(!d)continue;s.buttons[l].actions[c]=d;const h=this.quick.get(t);h&&o.set(a,h);const p=this.selectors.get(t);p&&n.set(a,{...p,button:l,action:c})}const r=this.controller.blueprint_suggestion,l=r?.id===t.id?r:r?.alternative?.id===t.id?r.alternative:void 0,c=be(a,t)&&i.identifier?i.identifier:l?.identifier||"";this.draft={...i,blueprint:t,buttons:s.buttons,enabled:!1,identifier:c,valid_blueprint:!0,is_mismatch:!1},this.quick=o,this.selectors=n,this.selected=e.get(this.selected)||"0:0",this.showAdvanced=!1,this.selectorPending=!1,this.changingBlueprint=!1,this.error=void 0,this.markDirty()}async createDraft(){const t=this.blueprints[this.newBlueprint];t&&this.newIdentifier.trim()&&this.newName.trim()?(this.draft={...Vt(t),id:null,name:this.newName,identifier:this.newIdentifier,enabled:!1},this.binding={device_id:this.controller.device_id,verified:!1},this.selected="0:0",this.showAdvanced=!1,this.selectorPending=!1,this.preparing=!0,this.markDirty()):this.error="invalid_form"}async fixMismatch(){if(this.envelope&&this.draft&&!this.loading&&!this.saving&&!this.readonly&&!this.hasHelperDirty){this.busy=!0,this.error=void 0;try{const t=await this.api.save(structuredClone(this.draft),this.binding,this.envelope.revision,[],[],!0),e=this.selected;this.adopt(t),this.selected=e,this.saved=!0,this.dispatchEvent(new CustomEvent("save",{detail:t,bubbles:!0,composed:!0}))}catch(t){this.error=wt(t,"save_error")}finally{this.busy=!1}}}async save(t=!1){if(this.creatingSelector||t&&this.helperDirty)return this.error="helper_draft_pending",!1;if(this.loading||this.saving||!this.draft||this.readonly||this.changingBlueprint)return!1;if(!this.draft.identifier.trim())return this.error="blueprint_change_identifier",!1;const e=this.renderRoot.querySelectorAll("input");for(const t of e)if(!t.reportValidity())return!1;this.busy=!0,this.error=void 0;try{const t=Array.from(this.quick,([t,e])=>{ze(e);const[i,s]=t.split(":").map(Number);return{button:i,action:s,value:e}}),e=await this.api.save(structuredClone(this.draft),this.binding,this.envelope?.revision,t,Array.from(this.selectors.values())),i=this.selected;return this.adopt(e),this.selected=i,this.saved=!0,this.dispatchEvent(new CustomEvent("save",{detail:e,bubbles:!0,composed:!0})),!0}catch(t){return this.error=wt(t,"save_error"),!1}finally{this.busy=!1}}discard(){this.renderRoot.querySelector("farhome-selector-editor")?.discard(),this.creatingSelector=!1,this.helperDirty=!1,this.envelope?this.adopt(this.envelope):(this.draft=void 0,this.resetSetupForm(),this.markDirty(!1)),this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}))}async toggle(t=!1){if(this.envelope&&!this.loading&&!this.hasDirty&&!this.saving){this.activationPending=!1,this.busy=!0,this.error=void 0;try{const e=await this.api.setEnabled(this.envelope.config_id,!this.draft.enabled,this.envelope.revision,t);this.adopt(e),this.dispatchEvent(new CustomEvent("save",{detail:e,bubbles:!0,composed:!0}))}catch(e){t||"activation_confirmation_required"!==e?.code?this.error=wt(e,"activation_error"):this.activationPending=!0}finally{this.busy=!1}}}get canDelete(){return!(!this.envelope||this.loading||this.saving||this.hasDirty||this.changingBlueprint)}closeDeleteConfirmation(){this.deletePending=!1,this.updateComplete.then(()=>this.renderRoot.querySelector("[data-delete-configuration]")?.focus())}async deleteConfiguration(){if(!this.canDelete)return;const t=this.envelope;this.deletePending=!1,this.busy=!0,this.error=void 0;try{await this.api.deleteConfig(t.config_id,t.revision),this.envelope=void 0,this.draft=void 0,this.binding=void 0,this.pickedConfig="",this.dispatchEvent(new Event("delete",{bubbles:!0,composed:!0}))}catch(t){this.error=wt(t,"delete_configuration_error")}finally{this.busy=!1}}get canEditHelper(){return!!(this.envelope&&this.draft?.enabled&&this.binding?.verified&&this.binding?.conflicts_checked)}setCreatingSelector(t){this.creatingSelector=t,this.helperDirty=!1,this.emitDirty()}helperDraftChanged(t){this.helperDirty=t.detail.dirty,this.helperBusy=t.detail.busy,this.emitDirty()}linkSelector(t){const e=this.binding.selector_helper;t!==e&&(this.draft.buttons.forEach((i,s)=>i.actions.forEach((a,o)=>{const n=Pe(a);if(!n||n.helper_id!==e)return;const{kind:r,step:l,transition:c,mode:d}=n,h=qe(t,r,l,c,d);i.actions[o]={...a,...h},this.selectors.set(`${s}:${o}`,{button:s,action:o,kind:r,step:l,transition:c,mode:h.mode})})),this.binding={...this.binding,selector_helper:t},this.helperChoice="",this.changed())}selectorSection(){if(this.readonly)return F;const t=this.binding?.selector_helper,e=this.envelope?.metadata?.selector_helper,i=!this.draft?.enabled||this.canEditHelper,s=this.saving||this.helperDirty,a=this.helperEntities();return U`<details class="card" open=${!(!t&&!this.creatingSelector)||F}><summary><span>${this.text("selector")}${t?U` <small class="muted">· ${t}</small>`:F}</span><svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="details-body stack setup">
      ${i?this.creatingSelector?U`<farhome-selector-editor creating .hass=${this.hass} .suggestedName=${`${this.draft.name} · ${this.text("selector")}`.slice(0,255)}
        @selector-created=${t=>{this.setCreatingSelector(!1),this.linkSelector(t.detail.entity_id)}}
        @selector-create-cancel=${()=>this.setCreatingSelector(!1)} @helper-dirty-changed=${this.helperDraftChanged}></farhome-selector-editor>`:U`
        <div class="fields"><label>${this.text("helper")}<select aria-label=${this.text("helper")} ?disabled=${s} @change=${t=>this.helperChoice=t.target.value}>
          <option value="" .selected=${!this.helperChoice}>${this.text("choose")}</option>
          ${a.map(t=>U`<option value=${t.entity_id} .selected=${t.entity_id===this.helperChoice}>${t.attributes.friendly_name||t.entity_id}</option>`)}
        </select></label><button ?disabled=${s||!a.some(e=>e.entity_id===this.helperChoice&&t!==this.helperChoice)} @click=${()=>this.linkSelector(this.helperChoice)}>${this.text("link_helper")}</button></div>
        <div class="actions"><button ?disabled=${s} @click=${()=>this.setCreatingSelector(!0)}>${this.text("create_light_list")}</button></div>`:U`<p class="muted">${this.text("helper_requires_disabled")}</p>`}
      ${t?U`<p class="muted">${this.hass.states[t]?.attributes.friendly_name||t}</p>`:F}
      ${t&&t!==e?U`<p class="notice">${this.text("helper_pending")}</p>`:F}
      ${!this.creatingSelector&&t&&t===e&&this.envelope?U`<farhome-selector-editor .hass=${this.hass} .entityId=${t} .configId=${this.envelope.config_id} .allowed=${this.canEditHelper&&!this.busy} @helper-dirty-changed=${this.helperDraftChanged}></farhome-selector-editor>`:F}
    </div></details>`}applySelector(){const t=this.binding?.selector_helper;if(!this.busy&&!this.readonly&&t&&this.action)try{const[e,i]=this.indices,s={button:e,action:i,kind:this.selectorKind,step:this.selectorStep,transition:this.selectorTransition,mode:this.action.mode},a=qe(t,s.kind,s.step,s.transition,s.mode);this.draft.buttons[e].actions[i]=a,this.quick.delete(this.selected),this.selectors.set(this.selected,{...s,mode:a.mode}),this.selectorPending=!1,this.showAdvanced=!1,this.changed()}catch{this.error="invalid_form"}}selectorGesture(){const t=this.binding?.selector_helper;if(!t||this.readonly||!this.action)return F;const e=Pe(this.action),i=this.hass.states[t]?.attributes.options,s=Array.isArray(i)&&i.length>0&&i.every(t=>"string"==typeof t&&this.hass.states[t]&&Le(this.hass.states[t])),a=s?this.selectorKind:"next";return U`${e?U`<p class="notice">${this.text("selector")} · ${e.helper_id} · ${this.text("next"===e.kind?"next_light":"brightness_up"===e.kind?"dim_up":"dim_down")}</p>`:F}
      <button ?disabled=${this.busy} @click=${()=>{this.selectorKind=s&&e?.kind||"next",this.selectorStep=e?.step??10,this.selectorTransition=e?.transition??.1,this.selectorPending=!this.selectorPending}}>${this.text("use_selector")}</button>
      ${this.selectorPending?U`<div class="notice stack"><p>${this.text("selector_summary")}</p><label>${this.text("selector_function")}<select aria-label=${this.text("selector_function")} ?disabled=${this.busy} @change=${t=>this.selectorKind=t.target.value}>${["next","brightness_up","brightness_down"].map(t=>U`<option value=${t} ?disabled=${"next"!==t&&!s} .selected=${t===a}>${this.text("next"===t?"next_light":"brightness_up"===t?"dim_up":"dim_down")}</option>`)}</select></label>${s?F:U`<p class="muted">${this.text("selector_no_dim")}</p>`}${"next"!==a?U`<div class="fields"><label>${this.text("step_brightness")}<input type="number" min="0.1" max="100" step="any" .value=${String(this.selectorStep)} ?disabled=${this.busy} @input=${t=>{const e=t.target.valueAsNumber;Number.isFinite(e)&&(this.selectorStep=e)}}></label><label>${this.text("transition")}<input type="number" min="0" max="3600" step="any" .value=${String(this.selectorTransition)} ?disabled=${this.busy} @input=${t=>{const e=t.target.valueAsNumber;Number.isFinite(e)&&(this.selectorTransition=e)}}></label></div>`:F}<button ?disabled=${this.busy} @click=${()=>{s||(this.selectorKind="next"),this.applySelector()}}>${this.text("confirm_selector")}</button></div>`:F}`}render(){if(!this.controller)return F;const t=this.blueprint,e=this.action,i=this.currentQuick,s=e&&Pe(e),a="next"===s?.kind&&e.sequence.length>1;return U`<section class="stack editor-root" aria-label=${this.controller.name}>
      <header class="device-heading">
        <div class="device-heading-main">
          <farhome-thumbnail large .asset=${this.controller.image}></farhome-thumbnail>
          <div class="device-heading-copy">
            <div class="row">
              <h2>${this.controller.name}</h2>
              ${!this.loading&&this.draft?U`<span class="badge ${this.draft.enabled?"active":"inactive"}"><span class="badge-dot" aria-hidden="true"></span>${this.text(this.draft.enabled?"enabled":"disabled")}</span>`:F}
            </div>
            <p class="muted">${this.controller.manufacturer} ${this.controller.model}</p>
            <p class="status">${this.text("farhome"===this.controller.management?"managed":"external"===this.controller.management?"external":"unknown")} · ${this.text("verified"===this.controller.compatibility?"verified":"unverified")}</p>
          </div>
        </div>
        ${!this.loading&&!this.readonly&&this.envelope&&this.draft?U`<button ?disabled=${this.saving||this.hasDirty||this.changingBlueprint} @click=${()=>this.toggle()}>${this.text(this.draft.enabled?"disable":"enable")}</button>`:F}
      </header>
      ${this.loading?F:this.blueprintHint()}
      ${this.error?U`<div id="editor-error" class="notice" role="alert">${this.text(this.error)}${!this.draft&&this.controller.config_ids.length<2?U` <button type="button" @click=${()=>this.controller.config_ids.length?this.load(this.controller.config_ids[0]):this.loadBlueprints()}>${this.text("retry")}</button>`:F}</div>`:F}
      ${this.loading?U`<p role="status">${this.text("loading")}</p>`:F}
      ${this.controller.config_ids.length>1?U`<label>${this.text("configuration")}
        <select .value=${he(this.pickedConfig)} ?disabled=${this.loading||this.hasDirty||this.saving}
          aria-describedby=${"load_error"===this.error?"editor-error":F}
          @change=${t=>this.load(t.target.value)}>
          <option value="" disabled selected>${this.text("choose_configuration")}</option>
          ${this.controller.config_ids.map(t=>U`<option value=${t}>${t}</option>`)}
        </select></label>`:F}
      ${this.readonly?U`<p class="notice">${this.text("external_notice")}</p><button ?disabled=${this.busy||this.loading} @click=${this.prepare}>${this.text("prepare")}</button>`:F}
      ${this.showsSetupForm?this.setupForm():F}
      ${!this.loading&&this.draft?U`
        ${t?U`
          ${this.draft.is_mismatch?U`<div class="notice stack"><p>${this.text("mismatch_notice")}</p>${!this.readonly&&this.envelope?U`<div><button type="button" ?disabled=${this.saving||this.hasHelperDirty} @click=${this.fixMismatch}>${this.text("fix_mismatch")}</button></div>`:F}</div>`:F}
          <div class="gesture-tabs" role="group" aria-label=${this.text("gestures")}>${t.buttons.flatMap((e,i)=>e.actions.map((e,s)=>{const a=`${i}:${s}`,o=(this.draft?.buttons[i]?.actions[s]?.sequence.length||0)>0||this.quick.has(a)||this.selectors.has(a);return U`<button class=${o?"configured":""} data-gesture=${a} aria-pressed=${a===this.selected} ?disabled=${this.busy} @click=${()=>{this.selected=a,this.showAdvanced=!1,this.selectorPending=!1}}>${t.buttons.length>1?`${this.text("button")} ${i+1} · `:""}${Ct(this.hass.language,e.title)}</button>`}))}</div>
          ${e?U`<div class="gesture-editor stack">
            <div class="gesture-header">
              <h3>${Ct(this.hass.language,t.buttons[this.indices[0]].actions[this.indices[1]].title)}</h3>
              <div class="segmented">
                ${this.readonly?F:U`<button type="button" aria-pressed=${!!i&&!this.showAdvanced} @click=${this.useQuick} ?disabled=${this.busy}>${this.text("configure_quick")}</button>`}
                <button type="button" aria-pressed=${this.showAdvanced} @click=${()=>this.showAdvanced=!this.showAdvanced} ?disabled=${this.busy}>${this.text("other_actions")}</button>
              </div>
            </div>
            ${i&&!this.showAdvanced?this.quickForm(i):s&&!this.showAdvanced?F:U`<p>${this.text(e.sequence.length?"advanced":"no_action")}</p>${e.sequence.length?U`<p class="muted">${this.text("advanced_notice")}</p>`:F}`}
            ${this.selectorGesture()}
            ${this.showAdvanced?U`<ha-automation-action .hass=${this.hass} .actions=${e.sequence} .disabled=${this.busy||this.readonly} .narrow=${this.narrow} @value-changed=${this.advancedChanged}></ha-automation-action>`:F}
            <label>${this.text("mode")}<select aria-label=${this.text("mode")} ?disabled=${this.busy||this.readonly||a} @change=${t=>{e.mode=t.target.value,i&&this.quick.set(this.selected,{...i,mode:e.mode});const s=this.selectors.get(this.selected);s&&this.selectors.set(this.selected,{...s,mode:e.mode}),this.changed()}}>${["single","restart","queued","parallel"].map(t=>U`<option value=${t} .selected=${t===(a?"queued":e.mode)}>${this.text(`mode_${t}`)}</option>`)}</select></label>
            ${null!=t.buttons[this.indices[0]].actions[this.indices[1]].release_index?U`<label class="check"><input type="checkbox" .checked=${!!e.loop} ?disabled=${this.busy||this.readonly} @change=${t=>{e.loop=t.target.checked,i&&this.quick.set(this.selected,{...i,loop:e.loop}),this.changed()}}>${this.text("loop")}</label>${e.loop?U`<label>${this.text("loop_interval")}<input type="number" min="50" max="5000" step="1" .value=${String(e.loop_interval??250)} ?disabled=${this.busy||this.readonly} @input=${t=>{const s=t.target.valueAsNumber;Number.isFinite(s)&&(e.loop_interval=s,i&&this.quick.set(this.selected,{...i,loop_interval:s}),this.changed())}}></label>`:F}`:F}
          </div>`:F}`:U`<p class="notice">${this.text("no_blueprint")}</p>`}
        ${this.selectorSection()}
        ${this.readonly?F:U`<details class="card" ?open=${this.changingBlueprint||!this.draft.identifier.trim()}>
          <summary><span>${this.text("setup")}</span><svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="details-body stack setup">
          <label>${this.text("name")}<input .value=${this.draft.name} maxlength="255" required ?disabled=${this.busy} @input=${t=>{this.draft.name=t.target.value,this.changed()}}></label>
          <label>${this.text("identifier")}<input .value=${this.draft.identifier} maxlength="1024" required ?disabled=${this.busy} @input=${t=>{this.draft.identifier=t.target.value,this.changed()}}></label>
          ${this.changingBlueprint?this.blueprintChange():U`<div><button ?disabled=${this.saving||this.hasHelperDirty} @click=${this.openBlueprintChange}>${this.text("blueprint_change")}</button></div>`}
          </div></details>`}
        <footer class="sticky-footer">
          <div class="row">
            ${this.readonly?F:U`
              <button class="primary" ?disabled=${this.saving||this.creatingSelector||this.changingBlueprint||!this.dirty||!t} @click=${()=>this.save()}>${this.text("save")}</button>
              <button ?disabled=${this.saving||!this.dirty} @click=${this.discard}>${this.text("cancel")}</button>
            `}
            <span class=${"status-pill "+(this.dirty?"dirty":"")} role="status">${this.text(this.busy?"saving":this.saved?"saved":this.dirty?"dirty":this.draft.enabled?"enabled":"disabled")}</span>
          </div>
          ${this.envelope?U`<button class="danger-ghost" data-delete-configuration ?disabled=${!this.canDelete} @click=${()=>this.deletePending=!0}>${this.text("delete_configuration")}</button>`:F}
        </footer>
      `:F}
      ${this.envelope?U`<dialog class="delete-dialog" aria-label=${this.text("delete_configuration")} @cancel=${t=>{t.preventDefault(),this.closeDeleteConfirmation()}}>
        <h3>${this.text("delete_configuration")}</h3>
        <p><strong>${this.envelope.config.name} · ID ${this.envelope.config_id}</strong></p>
        <p class="muted">${this.text("delete_configuration_notice")}</p>
        <div class="actions">
          <button class="delete-confirm" @click=${this.deleteConfiguration}>${this.text("delete_configuration_confirm")}</button>
          <button autofocus @click=${this.closeDeleteConfirmation}>${this.text("cancel")}</button>
        </div>
      </dialog>`:F}
      <dialog class="activation-dialog" aria-label=${this.text("verify_activation")} @cancel=${t=>{t.preventDefault(),this.activationPending=!1}}>
        <h3>${this.text("verify_activation")}</h3>
        <p class="muted">${this.text("verify_activation_details")}</p>
        <div class="actions">
          <button class="primary" @click=${()=>this.toggle(!0)}>${this.text("confirm_activation")}</button>
          <button autofocus @click=${()=>this.activationPending=!1}>${this.text("cancel")}</button>
        </div>
      </dialog>
      <dialog class="replace-dialog" aria-label=${this.text("replace")} @cancel=${t=>{t.preventDefault(),this.replacePending=!1}}>
        <h3>${this.text("replace")}</h3>
        <p class="muted">${this.text("replace_advanced")}</p>
        <div class="actions">
          <button class="primary" @click=${this.replaceWithQuick}>${this.text("replace")}</button>
          <button autofocus @click=${()=>this.replacePending=!1}>${this.text("cancel")}</button>
        </div>
      </dialog>
    </section>`}static{this.styles=[ee,n`
    .editor-root{padding:24px 28px 0}
    section.notice{padding:14px}
    .delete-confirm{background:var(--fh-danger);border-color:var(--fh-danger);color:#fff;font-weight:600}
    .delete-confirm:hover:not(:disabled){filter:brightness(1.06);background:var(--fh-danger)}
    .blueprint-choice{margin-top:8px;justify-content:space-between}
    .device-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:18px;border-bottom:1px solid var(--fh-border)}
    .device-heading-main{display:flex;align-items:center;gap:16px;min-width:0}
    .device-heading-copy{min-width:0;display:grid;gap:4px}
    h2{overflow-wrap:anywhere;line-height:1.35}
    .gesture-tabs{display:flex;gap:8px;flex-wrap:wrap}
    .gesture-tabs button{display:inline-flex;align-items:center;gap:8px;font-size:13px;text-align:left;min-height:36px;padding:6px 12px;border-radius:var(--fh-radius-pill)}
    .gesture-tabs button::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--fh-border);flex:none}
    .gesture-tabs button.configured::before{background:var(--fh-accent)}
    .gesture-tabs [aria-pressed=true]{color:var(--fh-accent);border-color:var(--fh-accent);background:color-mix(in srgb,var(--fh-accent) 10%,var(--fh-surface));font-weight:600}
    .gesture-editor{padding:18px 20px;border-radius:var(--fh-radius);background:var(--fh-surface-subtle);border:1px solid var(--fh-border)}
    .gesture-header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .sticky-footer{position:sticky;bottom:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:4px -28px 0;padding:14px 28px;background:var(--fh-surface);border-top:1px solid var(--fh-border)}
    .status-pill{font-size:12px;color:var(--fh-muted);font-weight:500}
    .status-pill.dirty{color:var(--fh-warning);font-weight:600}
    .setup{padding-top:12px}
    ha-automation-action{min-width:0}
    @media(max-width:600px){
      .editor-root{padding:18px 16px 0}
      .sticky-footer{margin:4px -16px 0;padding:12px 16px}
      .device-heading{align-items:flex-start;gap:12px}
      .device-heading h2{font-size:18px}
      farhome-thumbnail[large]{width:60px;height:60px}
    }
  `]}};t([pt({attribute:!1})],Je.prototype,"hass",void 0),t([pt({attribute:!1})],Je.prototype,"configurationId",void 0),t([pt({attribute:!1})],Je.prototype,"controller",void 0),t([pt({attribute:!1})],Je.prototype,"route",void 0),t([pt({attribute:!1})],Je.prototype,"areas",void 0),t([pt({type:Boolean})],Je.prototype,"narrow",void 0),t([ut()],Je.prototype,"envelope",void 0),t([ut()],Je.prototype,"draft",void 0),t([ut()],Je.prototype,"binding",void 0),t([ut()],Je.prototype,"loading",void 0),t([ut()],Je.prototype,"busy",void 0),t([ut()],Je.prototype,"error",void 0),t([ut()],Je.prototype,"saved",void 0),t([ut()],Je.prototype,"dirty",void 0),t([ut()],Je.prototype,"selected",void 0),t([ut()],Je.prototype,"pickedConfig",void 0),t([ut()],Je.prototype,"blueprints",void 0),t([ut()],Je.prototype,"newBlueprint",void 0),t([ut()],Je.prototype,"newIdentifier",void 0),t([ut()],Je.prototype,"newName",void 0),t([ut()],Je.prototype,"blueprintSearch",void 0),t([ut()],Je.prototype,"changingBlueprint",void 0),t([ut()],Je.prototype,"preparing",void 0),t([ut()],Je.prototype,"showAdvanced",void 0),t([ut()],Je.prototype,"replacePending",void 0),t([ut()],Je.prototype,"activationPending",void 0),t([ut()],Je.prototype,"deletePending",void 0),t([ut()],Je.prototype,"helperChoice",void 0),t([ut()],Je.prototype,"creatingSelector",void 0),t([ut()],Je.prototype,"helperDirty",void 0),t([ut()],Je.prototype,"helperBusy",void 0),t([ut()],Je.prototype,"selectorPending",void 0),t([ut()],Je.prototype,"selectorKind",void 0),t([ut()],Je.prototype,"selectorStep",void 0),t([ut()],Je.prototype,"selectorTransition",void 0),t([vt("dialog.delete-dialog")],Je.prototype,"deleteDialog",void 0),t([vt("dialog.activation-dialog")],Je.prototype,"activationDialog",void 0),t([vt("dialog.replace-dialog")],Je.prototype,"replaceDialog",void 0),Je=t([ct("farhome-device-editor")],Je);const Ge="_no_area",Ye="_unassociated";let Xe=class extends rt{constructor(){super(...arguments),this.narrow=!1,this.loading=!1,this.path="",this.pending="",this.dirty=!1,this.add=!1,this.adding="",this.mutation=!1,this.associations=new Map,this.text=t=>xt(this.hass?.language,t),this.beforeUnload=t=>{this.dirty&&(t.preventDefault(),t.returnValue="")}}connectedCallback(){super.connectedCallback(),window.addEventListener("beforeunload",this.beforeUnload)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("beforeunload",this.beforeUnload)}firstUpdated(){this.path=this.route?.path||"",this.refresh()}updated(t){t.has("route")&&this.route?.path!==this.path&&this.navigate(this.route?.path||"",!0),t.has("pending")&&ie(this.leaveDialog,!!this.pending)}allowRoute(t){return!this.dirty&&!this.editor?.saving||(this.pending=t,!1)}get api(){return new te(this.hass)}get parts(){return this.path.split("/").filter(Boolean).map(t=>{try{return decodeURIComponent(t)}catch{return t}})}get configurationId(){return"configuration"===this.parts[0]?this.parts[1]:void 0}get configurationController(){const t=this.configurationId;return t?this.snapshot?.controllers.find(e=>e.config_ids.includes(t)):void 0}get area(){if(this.configurationId){const t=this.configurationController;return t?t.area_id||Ge:Ye}return this.parts[1]||this.snapshot?.areas[0]?.id||Ge}get deviceId(){return this.configurationId?this.configurationController?.device_id:"device"===this.parts[2]?this.parts[3]:void 0}roomPath(t){return`/rooms/${encodeURIComponent(t)}`}async refresh(){this.loading=!0,this.error=void 0;try{this.snapshot=await this.api.snapshot()}catch(t){this.error=wt(t,"load_error")}finally{this.loading=!1}}commitPath(t,e=!1){this.path=t,this.pending="",this.dirty=!1,e||(history.pushState(null,"","/switch_manager"+t),window.dispatchEvent(new CustomEvent("location-changed")))}navigate(t,e=!1){if(t!==this.path){if(!this.dirty&&!this.editor?.saving)return"/legacy"===t?(history.pushState(null,"","/switch_manager/legacy"),void window.dispatchEvent(new CustomEvent("location-changed"))):void this.commitPath(t,e);this.pending=t}}stay(){this.pending="",history.replaceState(null,"","/switch_manager"+this.path),window.dispatchEvent(new CustomEvent("location-changed"))}leave(){this.editor?.discard();const t=this.pending;this.commitPath(t)}async saveLeave(){if(await(this.editor?.save(!0))){const t=this.pending;this.commitPath(t)}}async metadata(t){if(this.snapshot&&!this.mutation){this.mutation=!0,this.error=void 0;try{await this.api.saveMetadata(t,this.snapshot.metadata_revision),await this.refresh(),this.add=!1,this.adding=""}catch(t){this.error=wt(t,"save_error")}finally{this.mutation=!1}}}group(t){const e=[...t].sort((t,e)=>t.manufacturer.localeCompare(e.manufacturer,this.hass.language)||t.model.localeCompare(e.model,this.hass.language)||t.name.localeCompare(e.name,this.hass.language)),i=new Map;for(const t of e){const e=[t.manufacturer,t.model].filter(Boolean).join(" · ")||this.text("unknown");i.set(e,[...i.get(e)||[],t])}return Array.from(i)}deviceRow(t){const e=this.text("farhome"===t.management?"managed":"external"===t.management?"external":"unknown"),i=this.text("verified"===t.compatibility?"verified":"unverified"),s=`${t.config_ids.length} ${this.text(1===t.config_ids.length?"config_count_one":"config_count_many")}`;return U`<button class="device" data-device=${t.device_id} aria-pressed=${t.device_id===this.deviceId} @click=${()=>this.navigate(`${this.roomPath(this.area)}/device/${encodeURIComponent(t.device_id)}`)}>
      <farhome-thumbnail .asset=${t.image}></farhome-thumbnail>
      <span class="device-copy">
        <span class="device-title-row"><strong>${t.name}</strong><span class="device-dot ${t.config_ids.length?"configured":""}" aria-hidden="true"></span></span>
        <small>${i} · ${s}</small>
        <span class="device-chip">${e}</span>
      </span>
    </button>`}render(){const t=this.snapshot,e=t?.controllers.find(t=>t.device_id===this.deviceId),i=t?.controllers.filter(t=>(t.area_id||Ge)===this.area)||[],s=t?.unassociated_configs||[],a=s.find(t=>t.config_id===this.configurationId),o=a?[a]:s,n=this.area===Ge?this.text("no_room"):this.area===Ye?this.text("unassociated"):t?.areas.find(t=>t.id===this.area)?.name||this.text("rooms"),r=[...t?.areas||[],{id:Ge,name:this.text("no_room")},{id:Ye,name:this.text("unassociated")}],l=e=>e===Ye?t?.unassociated_configs.length||0:t?.controllers.filter(t=>(t.area_id||Ge)===e).length||0;return U`<main lang=${yt(this.hass?.language)} class=${e?"has-device":""}>
      <header class="top"><ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button><div class="title-wrap"><h1>${this.text("title")}</h1></div><button class="ghost legacy" @click=${()=>this.navigate("/legacy")}>${this.text("legacy")}</button></header>
      ${this.error?U`<div class="notice global-error" role="alert">${this.text(this.error)} <button @click=${this.refresh}>${this.text("retry")}</button></div>`:F}
      ${!t&&this.loading?U`<p class="placeholder" role="status">${this.text("loading")}</p>`:F}
      ${t?U`<nav aria-label=${this.text("rooms")}>${r.map(t=>U`<button aria-label=${t.name} aria-current=${t.id===this.area?"page":F} @click=${()=>this.navigate(this.roomPath(t.id))}><span>${t.name}</span><span class="room-count" aria-hidden="true">${l(t.id)}</span></button>`)}</nav>
        ${t.warnings.length?U`<p class="warnings muted">${t.warnings.map(t=>this.text(function(t){switch(t){case"mqtt_unavailable":case"zigbee2mqtt_not_discovered":case"zigbee2mqtt_definitions_timeout":return t;default:return"inventory_warning"}}(t))).join(" · ")}</p>`:F}
        <div class="workspace"><section class="inventory" aria-label=${n}><div class="room-heading"><div><h2>${n}</h2><small class="muted">${this.area===Ye?o.length:l(this.area)} ${this.area===Ye?this.text(1===o.length?"config_count_one":"config_count_many"):""}</small></div><button @click=${()=>this.add=!this.add}>${this.text("add_button")}</button></div>
          ${this.add?U`<form class="stack manual" @submit=${e=>{e.preventDefault(),this.adding&&this.metadata({controllers:{[this.adding]:{...t.metadata.controllers[this.adding],manual:!0}}})}}><label>${this.text("registered_device")}<select required .value=${this.adding} @change=${t=>this.adding=t.target.value}><option value="">${this.text("choose")}</option>${t.available_devices.map(t=>U`<option value=${t.id}>${t.name_by_user||t.name||t.id} · ${t.model||""}</option>`)}</select></label><button type="submit" ?disabled=${this.mutation||!this.adding}>${this.text("add_to_list")}</button></form>`:F}
          ${this.area===Ye?U`${o.length?o.map(e=>U`<form class="stack unassociated" @submit=${i=>{i.preventDefault();const s=this.associations.get(e.config_id);s&&this.metadata({bindings:{[e.config_id]:{...t.metadata.bindings[e.config_id],device_id:s,verified:!1,conflicts_checked:!1}}})}}><h3>${e.name}</h3><label>${this.text("associate_device")}<select required @change=${t=>this.associations.set(e.config_id,t.target.value)}><option value="">${this.text("choose")}</option>${t.controllers.map(t=>U`<option value=${t.device_id}>${t.name}</option>`)}</select></label><button type="submit" ?disabled=${this.mutation}>${this.text("link_config")}</button></form>`):U`<p class="placeholder">${this.text("no_unassociated")}</p>`}`:U`${this.group(i).map(([t,e])=>U`<section class="model-group"><h3>${t}</h3>${e.map(t=>this.deviceRow(t))}</section>`)}${i.length?F:U`<p class="placeholder">${this.text("empty_room")}</p>`}`}
        </section><section class="detail">${e?U`<button class="mobile-back" @click=${()=>this.navigate(this.roomPath(this.area))}>${this.text("back")} · ${n}</button><farhome-device-editor .hass=${this.hass} .controller=${e} .route=${this.route} .configurationId=${this.configurationId} .narrow=${this.narrow} .areas=${t.areas} @dirty-changed=${t=>{this.dirty=t.detail.dirty,this.requestUpdate()}} @save=${()=>this.refresh()} @delete=${()=>this.refresh()}></farhome-device-editor>${e.image&&/^https:\/\//.test(e.image.source_url)?U`<p class="credit"><a href=${e.image.source_url} target="_blank" rel="noopener noreferrer">${"Zigbee2MQTT · personalizzata"===e.image.source_label?this.text("custom_zigbee2mqtt_image"):e.image.source_label}</a></p>`:F}`:U`<p class="placeholder">${this.text("select_device")}</p>`}</section></div>
      `:F}
      <dialog class="leave-dialog" aria-label=${this.text("dirty")} @cancel=${t=>{t.preventDefault(),this.stay()}}>
        <h3>${this.text("dirty")}</h3>
        <p class="muted">${this.text("leave_question")}</p>
        ${this.editor?.hasHelperDirty?U`<p class="notice">${this.text("helper_draft_pending")}</p>`:F}
        <div class="actions">
          <button class="primary" ?disabled=${this.editor?.saving||this.editor?.hasHelperDirty} @click=${this.saveLeave}>${this.text("save_leave")}</button>
          <button ?disabled=${this.editor?.saving} @click=${this.leave}>${this.text("discard")}</button>
          <button autofocus @click=${this.stay}>${this.text("stay")}</button>
        </div>
      </dialog>
    </main>`}static{this.styles=[ee,n`
    :host{background:var(--fh-bg);min-height:100vh}
    main{max-width:1520px;margin:auto;padding-bottom:28px}
    .top{display:flex;align-items:center;gap:12px;padding:18px 28px 14px}
    .title-wrap{flex:1;min-width:0}
    .legacy{font-size:13px;min-height:36px;padding:6px 12px}
    .global-error{margin:0 28px 16px}
    nav{display:flex;gap:8px;overflow:auto;padding:0 28px 18px;scrollbar-color:var(--fh-border) transparent}
    nav button{
      display:inline-flex;align-items:center;gap:8px;white-space:nowrap;min-height:38px;padding:7px 14px;
      border-radius:var(--fh-radius-pill);background:var(--fh-surface);border-color:var(--fh-border);font-size:13px;
    }
    nav button:hover:not(:disabled){background:var(--fh-surface-subtle)}
    nav [aria-current=page]{background:var(--fh-accent);border-color:var(--fh-accent);color:var(--fh-accent-fg);font-weight:600}
    .room-count{padding:1px 7px;border-radius:var(--fh-radius-pill);font-size:12px;font-variant-numeric:tabular-nums;background:var(--fh-surface-subtle);color:var(--fh-muted)}
    nav [aria-current=page] .room-count{background:rgba(0,0,0,.18);color:var(--fh-accent-fg)}
    .workspace{display:grid;grid-template-columns:minmax(290px,350px) minmax(0,1fr);gap:20px;align-items:start;margin:0 28px}
    .inventory,.detail{min-width:0;background:var(--fh-surface);border:1px solid var(--fh-border);border-radius:16px}
    .inventory{padding:16px;display:grid;gap:14px}
    .detail{overflow:clip}
    .room-heading{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:4px 4px 2px}
    .room-heading button{font-size:13px;min-height:36px;padding:6px 12px}
    .model-group{display:grid;gap:8px}
    .model-group h3{padding:8px 4px 2px;font-size:12px;color:var(--fh-muted);font-weight:600;text-transform:uppercase;letter-spacing:.03em}
    .device{
      display:flex;width:100%;align-items:center;gap:12px;text-align:left;padding:12px;
      border-radius:12px;border:1px solid var(--fh-border);background:transparent;
    }
    .device:hover:not(:disabled){background:var(--fh-surface-subtle)}
    .device[aria-pressed=true]{background:var(--fh-surface-subtle);border-color:var(--fh-accent)}
    .device-copy{display:grid;gap:4px;min-width:0;flex:1}
    .device-title-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
    .device-copy strong{font-size:14px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}
    .device-dot{width:8px;height:8px;border-radius:50%;background:var(--fh-border);flex:none}
    .device-dot.configured{background:var(--fh-success)}
    .device-chip{justify-self:start;font-size:12px;padding:2px 8px;border-radius:6px;background:var(--fh-bg);border:1px solid var(--fh-border);color:var(--fh-muted)}
    .placeholder{padding:28px;color:var(--fh-muted);line-height:1.6}
    .manual,.unassociated{padding:14px;border:1px solid var(--fh-border);border-radius:12px;background:var(--fh-surface-subtle)}
    .credit{padding:0 28px 24px;font-size:12px}
    .warnings{padding:0 28px 16px;font-size:13px}
    .mobile-back{display:none}
    @media(max-width:860px){
      .top{padding:14px 16px}
      .top h1{font-size:20px}
      nav{padding:0 16px 14px}
      .workspace{display:block;margin:0 12px}
      .detail{display:none}
      .has-device .inventory{display:none}
      .has-device .detail{display:block}
      .mobile-back{display:inline-flex;align-items:center;margin:16px 16px 0;min-height:36px;font-size:13px}
      .legacy{max-width:120px;line-height:1.25;padding:6px 10px}
      .global-error{margin:0 12px 14px}
      .warnings{padding-inline:16px}
      .credit{padding-inline:16px}
    }
    @media(prefers-reduced-motion:no-preference){.workspace{animation:appear .16s ease-out}@keyframes appear{from{opacity:.85}to{opacity:1}}}
  `]}};t([pt({attribute:!1})],Xe.prototype,"hass",void 0),t([pt({attribute:!1})],Xe.prototype,"route",void 0),t([pt({type:Boolean})],Xe.prototype,"narrow",void 0),t([ut()],Xe.prototype,"snapshot",void 0),t([ut()],Xe.prototype,"loading",void 0),t([ut()],Xe.prototype,"error",void 0),t([ut()],Xe.prototype,"path",void 0),t([ut()],Xe.prototype,"pending",void 0),t([ut()],Xe.prototype,"dirty",void 0),t([ut()],Xe.prototype,"add",void 0),t([ut()],Xe.prototype,"adding",void 0),t([ut()],Xe.prototype,"mutation",void 0),t([vt("farhome-device-editor")],Xe.prototype,"editor",void 0),t([vt("dialog.leave-dialog")],Xe.prototype,"leaveDialog",void 0),Xe=t([ct("farhome-panel")],Xe);const ti=["ha-automation-action","ha-service-control","ha-selector","ha-yaml-editor","ha-card","ha-alert","ha-svg-icon","ha-icon-button","ha-menu-button","ha-switch","ha-formfield"];let ei=class extends rt{constructor(){super(...arguments),this.narrow=!1,this._params={},this._componentsLoaded=!1}set route(t){const e=this.renderRoot?.querySelector("farhome-panel");if(/^\/(legacy|new|edit)(\/|$)/.test(t.path)&&e&&!e.allowRoute(t.path))return;this._route=t;const i=t.path.split("/");"new"===i[1]?this._params={action:"new",blueprint:i[2]}:"edit"===i[1]?this._params={action:"edit",id:i[2]}:this._params={}}get route(){return this._route}render(){return this._componentsLoaded?"action"in this._params?U`
        <switch-manager-switch-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .route=${this._route}
          .panel=${this.panel}
          .params=${this._params}
        ></switch-manager-switch-editor>
      `:this._route?.path.startsWith("/legacy")?U`
      <switch-manager-index
        .hass=${this.hass}
        .narrow=${this.narrow}
        .route=${this._route}
        .panel=${this.panel}
      ></switch-manager-index>
    `:U`<farhome-panel .hass=${this.hass} .narrow=${this.narrow} .route=${this._route}></farhome-panel>`:U`<div class="loading" role="status">${xt(this.hass?.language,"loading")}</div>`}async firstUpdated(){this.hass.loadFragmentTranslation("config"),this.hass.loadBackendTranslation("title"),this.hass.loadBackendTranslation("device_automation"),this.hass.loadBackendTranslation("config"),this.hass.loadBackendTranslation("services"),this.hass.loadBackendTranslation("selector"),this.hass.loadBackendTranslation("entity_component"),this._applyTheme();try{await async function(t){if(t.every(t=>customElements.get(t)))return;await bt(customElements.whenDefined("partial-panel-resolver"),"waiting for partial-panel-resolver");const e=document.createElement("partial-panel-resolver"),i=[{url_path:"tmp",component_name:"config"}];let s;if("function"==typeof e._getRoutes)s=e._getRoutes(i);else{if("function"!=typeof e._updateRoutes)throw new Error("partial-panel-resolver has neither _getRoutes nor _updateRoutes");e.hass={panels:i,auth:{},config:{state:"RUNNING"}},e._updateRoutes(),s=e.routerOptions}const a=s?.routes?.tmp;if(!a?.load)throw new Error("no tmp route in partial-panel-resolver");await bt(a.load(),"loading the config panel"),await bt(customElements.whenDefined("ha-panel-config"),"waiting for ha-panel-config");const o=document.createElement("ha-panel-config"),n=o.routerOptions?.routes?.automation;if(!n?.load)throw new Error("no automation route in ha-panel-config");await bt(n.load(),"loading the automation editor");const r=t.filter(t=>!customElements.get(t));if(r.length)throw new Error(`Failed to load components: ${r.join(", ")}`)}(ti)}catch(t){console.error("switch_manager: loadHaComponents failed",t)}this._componentsLoaded=!0}updated(t){super.updated(t);const e=t.get("hass");e&&e.themes!==this.hass.themes&&this._applyTheme()}provideHass(t){t.hass=this.hass}_applyTheme(){this.style.backgroundColor="var(--primary-background-color)",this.style.color="var(--primary-text-color)",this.style.fontFamily="var(--mdc-typography-headline6-font-family, var(--mdc-typography-font-family, Roboto, sans-serif))"}static{this.styles=n`
    :host {
      display: block;
    }
    .loading {
      padding: 24px;
      color: var(--secondary-text-color);
    }
  `}};t([pt({attribute:!1})],ei.prototype,"hass",void 0),t([pt({type:Boolean})],ei.prototype,"narrow",void 0),t([pt({attribute:!1})],ei.prototype,"panel",void 0),t([ut()],ei.prototype,"_params",void 0),t([ut()],ei.prototype,"_componentsLoaded",void 0),t([pt({attribute:!1})],ei.prototype,"route",null),ei=t([ct("switch-manager-panel")],ei);let ii=class extends rt{showDialog(t){this._params=t}closeDialog(){this._params&&(this._params=void 0,qt(this))}render(){return this._params?U`
      <switch-manager-dialog
        @closed=${this._dismiss}
        .heading=${this._params.title||"Confirm"}
      >
        <div>${this._params.text||""}</div>
        ${this._params.prompt?U`<input
              id="prompt-input"
              class="text-input"
              type="text"
              .value=${this._params.promptValue||""}
            />`:""}
        <button slot="actions" @click=${this._dismiss}>
          ${this._params.dismissText||"Cancel"}
        </button>
        <button
          slot="actions"
          @click=${this._confirm}
          class=${this._params.destructive?"destructive":""}
        >
          ${this._params.confirmText||"OK"}
        </button>
      </switch-manager-dialog>
    `:U``}_dismiss(){this._params?.cancel?.(),this.closeDialog()}_confirm(){this._params?.confirm?.(),this.closeDialog()}static{this.styles=n`
    .text-input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 8px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
  `}};t([ut()],ii.prototype,"_params",void 0),ii=t([ct("switch-manager-dialog-confirm")],ii);var si=Object.freeze({__proto__:null,get SwitchManagerDialogConfirm(){return ii}});const ai="__all__",oi="__custom__";let ni=class extends rt{constructor(){super(...arguments),this._identifier="",this._discovered=[],this._listening=!1,this._instances=[],this._instanceChoice=ai,this._customBaseTopic="",this._instancesLoading=!1,this._error=""}showDialog(t){this._params=t,this._identifier=t.identifier||"",this._discovered=[],this._instances=[],this._instanceChoice=ai,this._customBaseTopic="",this._error="",this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,t.blueprint?.is_zigbee2mqtt?this._loadInstances().then(()=>this._startDiscovery()):this._startDiscovery()}async _loadInstances(){this._instancesLoading=!0;try{const t=await this.hass.callWS({type:zt("zigbee2mqtt/instances")});this._instances=t.instances||[]}catch{this._instances=[]}finally{this._instancesLoading=!1}}_baseTopics(){if(this._params?.blueprint?.is_zigbee2mqtt){if(this._instanceChoice===oi){const t=this._customBaseTopic.trim().replace(/^\/+|\/+$/g,"");return t?[t]:void 0}return this._instanceChoice===ai?this._instances.length?this._instances:void 0:[this._instanceChoice]}}_discoveryTopics(){const t=this._params?.blueprint?.mqtt_topic_format||"",e=this._baseTopics();if(!e)return[t];const i=t.split("/").slice(1).join("/");return e.map(t=>i?`${t}/${i}`:t)}_onInstanceChange(t){this._instanceChoice=t.target.value,this._restartDiscovery()}_onCustomBaseTopicChange(t){this._customBaseTopic=t.target.value,this._restartDiscovery()}_restartDiscovery(){this._stopDiscovery(),this._discovered=[],this._startDiscovery()}closeDialog(){this._close(!1)}_close(t){if(!this._params)return;this._stopDiscovery();const e=this._params;this._params=void 0,e.onClose?.(t),qt(this)}async _startDiscovery(){const t=this._params.blueprint;if(t){this._listening=!0;try{this._unsubscribe=await this.hass.connection.subscribeMessage(t=>{t.identifier&&!this._discovered.some(e=>e.identifier===t.identifier)&&(this._discovered=[...this._discovered,{identifier:t.identifier,name:t.name}],this._identifier||this._selectIdentifier(t.identifier))},{type:zt("blueprints/auto_discovery"),blueprint_id:t.id,...this._baseTopics()?{base_topics:this._baseTopics()}:{}})}catch{this._listening=!1}}}_stopDiscovery(){this._unsubscribe?.(),this._unsubscribe=void 0,this._listening=!1}render(){return this._params?U`
      <switch-manager-dialog
        @closed=${this.closeDialog}
        heading="Switch Identifier"
      >
        <div class="content">
          <input
            class="text-input"
            type="text"
            placeholder="Identifier"
            .value=${this._identifier}
            @input=${t=>{this._identifier=t.target.value,this._error=""}}
          />
          ${this._error?U`<div class="error">${this._error}</div>`:""}
          ${this._params.required&&!this._identifier?U`<div class="identifier-ref hint">
                A switch needs an identifier before it can be saved. Press a
                button on the switch and pick it from the list below, or type
                the identifier yourself.
              </div>`:""}

          ${"event_entity"===this._params.blueprint?.event_type?U`<div class="identifier-ref">
                Identifier is the Home Assistant <b>device id</b> of the remote;
                its <code>event.*</code> entities are used.
                |
                <a href="/config/devices/dashboard" target="_blank" rel="noreferrer"
                  >Devices</a
                >
              </div>`:this._params.blueprint?.mqtt_topic_format?U`${this._params.blueprint.is_zigbee2mqtt?this._renderInstanceSelector():""}
                <div class="identifier-ref">
                  MQTT Discovery Topic${this._discoveryTopics().length>1?"s":""}:
                  <b>${this._discoveryTopics().join(", ")}</b>
                  |
                  <a href="/config/mqtt" target="_blank" rel="noreferrer"
                    >MQTT Tool</a
                  >
                </div>`:this._params.blueprint?.event_type?U`<div class="identifier-ref">
                Event Type: <b>${this._params.blueprint.event_type}</b>
                |
                <a href="/developer-tools/event" target="_blank" rel="noreferrer"
                  >Event Tool</a
                >
              </div>`:""}

          ${this._listening?U`
                <div class="discovery">
                  <p>
                    Press a button on your switch to auto-discover its
                    identifier...
                  </p>
                  <div class="spinner"></div>
                  ${this._discovered.length?U`
                        <div class="discovered-list">
                          ${this._discovered.map(t=>U`
                              <div
                                class="list-item ${t.identifier===this._identifier?"selected":""}"
                                @click=${()=>this._selectIdentifier(t.identifier)}
                              >
                                ${t.name?U`<b>${t.name}</b>
                                      <span class="list-item-sub">${t.identifier}</span>`:t.identifier}
                              </div>
                            `)}
                        </div>
                      `:""}
                </div>
              `:""}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:U``}_renderInstanceSelector(){return this._instancesLoading?U`<div class="identifier-ref">Looking for Zigbee2MQTT instances...</div>`:U`
      <div class="instance-select">
        <label>
          Zigbee2MQTT instance
          <select .value=${this._instanceChoice} @change=${this._onInstanceChange}>
            ${this._instances.length?U`<option value=${ai}>
                    All (${this._instances.length} found)
                  </option>
                  ${this._instances.map(t=>U`<option value=${t}>${t}</option>`)}`:U`<option value=${ai}>
                  Default (${"zigbee2mqtt"})
                </option>`}
            <option value=${oi}>Custom base topic...</option>
          </select>
        </label>
        ${this._instanceChoice===oi?U`<input
              class="text-input"
              type="text"
              placeholder="Base topic, e.g. zigbee2mqtt"
              .value=${this._customBaseTopic}
              @change=${this._onCustomBaseTopicChange}
            />`:""}
        ${this._instances.length?"":U`<div class="identifier-ref hint">
              No Zigbee2MQTT instance detected on the broker (no retained
              <code>+/bridge/state</code>). Listening on the blueprint default;
              pick "Custom base topic..." if yours differs.
            </div>`}
      </div>
    `}_selectIdentifier(t){this._identifier=t,this._error=""}_save(){const t=this._identifier.trim();t?(this._params?.update?.({identifier:t}),this._close(!0)):this._error="Enter an identifier or press a button on the switch and select it below."}static{this.styles=n`
    .content {
      min-width: 300px;
    }
    .text-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .text-input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .instance-select {
      margin-top: 16px;
    }
    .instance-select label {
      display: block;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .instance-select select {
      display: block;
      width: 100%;
      box-sizing: border-box;
      margin-top: 4px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .instance-select select:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .instance-select .text-input {
      margin-top: 8px;
    }
    .identifier-ref.hint {
      margin-top: 8px;
    }
    .error {
      margin-top: 8px;
      font-size: 0.9em;
      color: var(--error-color, #db4437);
    }
    .identifier-ref {
      margin-top: 16px;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .identifier-ref a {
      color: var(--primary-color);
    }
    .discovery {
      margin-top: 16px;
      text-align: center;
    }
    .discovered-list {
      margin-top: 8px;
      text-align: left;
    }
    .list-item {
      cursor: pointer;
      padding: 12px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      margin-top: 4px;
    }
    .list-item.selected {
      border-color: var(--primary-color);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .list-item-sub {
      display: block;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      word-break: break-all;
    }
    .list-item:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .spinner {
      width: 32px;
      height: 32px;
      margin: 12px auto;
      border: 3px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-top-color: var(--primary-color);
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `}};t([ut()],ni.prototype,"_params",void 0),t([ut()],ni.prototype,"_identifier",void 0),t([ut()],ni.prototype,"_discovered",void 0),t([ut()],ni.prototype,"_listening",void 0),t([ut()],ni.prototype,"_instances",void 0),t([ut()],ni.prototype,"_instanceChoice",void 0),t([ut()],ni.prototype,"_customBaseTopic",void 0),t([ut()],ni.prototype,"_instancesLoading",void 0),t([ut()],ni.prototype,"_error",void 0),ni=t([ct("switch-manager-dialog-identifier-auto-discovery")],ni);var ri=Object.freeze({__proto__:null,get SwitchManagerDialogIdentifierAutoDiscovery(){return ni}});let li=class extends rt{constructor(){super(...arguments),this._name=""}showDialog(t){this._params=t,this._name=t.config?.name||""}closeDialog(){this._close(!1)}_close(t){if(!this._params)return;const e=this._params;this._params=void 0,e.onClose?.(t),qt(this)}render(){return this._params?U`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Rename Switch">
        <input
          class="text-input"
          type="text"
          placeholder="Name"
          .value=${this._name}
          autofocus
          @input=${t=>this._name=t.target.value}
        />
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:U``}_save(){this._name.trim()&&this._params?.update?.({name:this._name.trim()}),this._close(!0)}static{this.styles=n`
    .text-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .text-input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
  `}};t([ut()],li.prototype,"_params",void 0),t([ut()],li.prototype,"_name",void 0),li=t([ct("switch-manager-dialog-rename-switch")],li);var ci=Object.freeze({__proto__:null,get SwitchManagerDialogRenameSwitch(){return li}});let di=class extends rt{constructor(){super(...arguments),this._switches=[],this._copyVariables=!0}showDialog(t){this._params=t,this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,this._loadSwitches()}closeDialog(){if(!this._params)return;const t=this._params;this._params=void 0,this._switches=[],t.onClose?.(),qt(this)}async _loadSwitches(){const t=await this.hass.callWS({type:zt("copy_from_list"),blueprint_id:this._params.blueprint_id,skip_config_id:this._params.current_switch_id||""});this._switches=t.switches}render(){return this._params?U`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Copy From">
        <div class="content">
          ${0===this._switches.length?U`<p>No other switches with this blueprint found.</p>`:U`
                <label class="checkbox">
                  <input
                    type="checkbox"
                    .checked=${this._copyVariables}
                    @change=${t=>this._copyVariables=t.target.checked}
                  />
                  Copy variables
                </label>
                <div class="switch-list">
                  ${this._switches.map(t=>U`
                      <div
                        class="list-item"
                        @click=${()=>this._selectSwitch(t)}
                      >
                        ${t.name}
                      </div>
                    `)}
                </div>
              `}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
      </switch-manager-dialog>
    `:U``}_selectSwitch(t){this._params?.update?.({buttons:JSON.parse(JSON.stringify(t.buttons)),variables:!!this._copyVariables&&JSON.parse(JSON.stringify(t.variables||{}))}),this.closeDialog()}static{this.styles=n`
    .content {
      min-width: 300px;
    }
    .switch-list {
      margin-top: 8px;
    }
    .list-item {
      cursor: pointer;
      padding: 12px 8px;
      border-radius: 4px;
    }
    .list-item:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      cursor: pointer;
    }
  `}};t([ut()],di.prototype,"_params",void 0),t([ut()],di.prototype,"_switches",void 0),t([ut()],di.prototype,"_copyVariables",void 0),di=t([ct("switch-manager-dialog-copy-from")],di);var hi=Object.freeze({__proto__:null,get SwitchManagerDialogCopyFrom(){return di}});let pi=class extends rt{constructor(){super(...arguments),this._variables={}}showDialog(t){this._params=t,this._variables=JSON.parse(JSON.stringify(t.config?.variables||{})),this.updateComplete.then(()=>this._yamlEditor?.setValue(this._variables))}closeDialog(){if(!this._params)return;const t=this._params;this._params=void 0,t.onClose?.(),qt(this)}render(){return this._params?U`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Variables">
        <div class="content">
          <ha-yaml-editor
            .defaultValue=${this._variables}
            @value-changed=${t=>this._variables=t.detail.value}
          ></ha-yaml-editor>
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:U``}_save(){this._params?.update?.({variables:this._variables}),this.closeDialog()}static{this.styles=n`
    .content {
      min-width: 400px;
    }
  `}};t([ut()],pi.prototype,"_params",void 0),t([ut()],pi.prototype,"_variables",void 0),t([vt("ha-yaml-editor")],pi.prototype,"_yamlEditor",void 0),pi=t([ct("switch-manager-dialog-variables-editor")],pi);var ui=Object.freeze({__proto__:null,get SwitchManagerDialogVariablesEditor(){return pi}});export{ei as SwitchManagerPanel};
