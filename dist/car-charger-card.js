var B=globalThis,W=B.ShadowRoot&&(B.ShadyCSS===void 0||B.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y=Symbol(),ut=new WeakMap,M=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==Y)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(W&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=ut.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&ut.set(e,t))}return t}toString(){return this.cssText}},gt=i=>new M(typeof i=="string"?i:i+"",void 0,Y),P=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,r,n)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[n+1],i[0]);return new M(e,i,Y)},mt=(i,t)=>{if(W)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),r=B.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}},Z=W?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return gt(e)})(i):i;var{is:Ut,defineProperty:Rt,getOwnPropertyDescriptor:Ot,getOwnPropertyNames:Nt,getOwnPropertySymbols:zt,getPrototypeOf:It}=Object,$=globalThis,_t=$.trustedTypes,Dt=_t?_t.emptyScript:"",Ft=$.reactiveElementPolyfillSupport,L=(i,t)=>i,G={toAttribute(i,t){switch(t){case Boolean:i=i?Dt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},bt=(i,t)=>!Ut(i,t),ft={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),$.litPropertyMetadata??($.litPropertyMetadata=new WeakMap);var v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ft){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&Rt(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){let{get:r,set:n}=Ot(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){let c=r?.call(this);n?.call(this,a),this.requestUpdate(t,c,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ft}static _$Ei(){if(this.hasOwnProperty(L("elementProperties")))return;let t=It(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(L("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L("properties"))){let e=this.properties,s=[...Nt(e),...zt(e)];for(let r of s)this.createProperty(r,e[r])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let r of s)e.unshift(Z(r))}else t!==void 0&&e.push(Z(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return mt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:G).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let n=s.getPropertyOptions(r),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:G;this._$Em=r;let c=a.fromAttribute(e,n.type);this[r]=c??this._$Ej?.get(r)??c,this._$Em=null}}requestUpdate(t,e,s,r=!1,n){if(t!==void 0){let a=this.constructor;if(r===!1&&(n=this[t]),s??(s=a.getPropertyOptions(t)),!((s.hasChanged??bt)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:n},a){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,n]of s){let{wrapped:a}=n,c=this[r];a!==!0||this._$AL.has(r)||c===void 0||this.C(r,void 0,n,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[L("elementProperties")]=new Map,v[L("finalized")]=new Map,Ft?.({ReactiveElement:v}),($.reactiveElementVersions??($.reactiveElementVersions=[])).push("2.1.2");var U=globalThis,vt=i=>i,V=U.trustedTypes,$t=V?V.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ct="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,St="?"+x,jt=`<${St}>`,E=document,R=()=>E.createComment(""),O=i=>i===null||typeof i!="object"&&typeof i!="function",nt=Array.isArray,Bt=i=>nt(i)||typeof i?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xt=/-->/g,yt=/>/g,w=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wt=/'/g,At=/"/g,kt=/^(?:script|style|textarea|title)$/i,at=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),u=at(1),ie=at(2),re=at(3),C=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Et=new WeakMap,A=E.createTreeWalker(E,129);function Tt(i,t){if(!nt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return $t!==void 0?$t.createHTML(t):t}var Wt=(i,t)=>{let e=i.length-1,s=[],r,n=t===2?"<svg>":t===3?"<math>":"",a=H;for(let c=0;c<e;c++){let o=i[c],h,p,l=-1,g=0;for(;g<o.length&&(a.lastIndex=g,p=a.exec(o),p!==null);)g=a.lastIndex,a===H?p[1]==="!--"?a=xt:p[1]!==void 0?a=yt:p[2]!==void 0?(kt.test(p[2])&&(r=RegExp("</"+p[2],"g")),a=w):p[3]!==void 0&&(a=w):a===w?p[0]===">"?(a=r??H,l=-1):p[1]===void 0?l=-2:(l=a.lastIndex-p[2].length,h=p[1],a=p[3]===void 0?w:p[3]==='"'?At:wt):a===At||a===wt?a=w:a===xt||a===yt?a=H:(a=w,r=void 0);let m=a===w&&i[c+1].startsWith("/>")?" ":"";n+=a===H?o+jt:l>=0?(s.push(h),o.slice(0,l)+Ct+o.slice(l)+x+m):o+x+(l===-2?c:m)}return[Tt(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},N=class i{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let n=0,a=0,c=t.length-1,o=this.parts,[h,p]=Wt(t,e);if(this.el=i.createElement(h,s),A.currentNode=this.el.content,e===2||e===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=A.nextNode())!==null&&o.length<c;){if(r.nodeType===1){if(r.hasAttributes())for(let l of r.getAttributeNames())if(l.endsWith(Ct)){let g=p[a++],m=r.getAttribute(l).split(x),b=/([.?@])?(.*)/.exec(g);o.push({type:1,index:n,name:b[2],strings:m,ctor:b[1]==="."?et:b[1]==="?"?st:b[1]==="@"?it:k}),r.removeAttribute(l)}else l.startsWith(x)&&(o.push({type:6,index:n}),r.removeAttribute(l));if(kt.test(r.tagName)){let l=r.textContent.split(x),g=l.length-1;if(g>0){r.textContent=V?V.emptyScript:"";for(let m=0;m<g;m++)r.append(l[m],R()),A.nextNode(),o.push({type:2,index:++n});r.append(l[g],R())}}}else if(r.nodeType===8)if(r.data===St)o.push({type:2,index:n});else{let l=-1;for(;(l=r.data.indexOf(x,l+1))!==-1;)o.push({type:7,index:n}),l+=x.length-1}n++}}static createElement(t,e){let s=E.createElement("template");return s.innerHTML=t,s}};function S(i,t,e=i,s){if(t===C)return t;let r=s!==void 0?e._$Co?.[s]:e._$Cl,n=O(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(i),r._$AT(i,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=r:e._$Cl=r),r!==void 0&&(t=S(i,r._$AS(i,t.values),r,s)),t}var tt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,r=(t?.creationScope??E).importNode(e,!0);A.currentNode=r;let n=A.nextNode(),a=0,c=0,o=s[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new z(n,n.nextSibling,this,t):o.type===1?h=new o.ctor(n,o.name,o.strings,this,t):o.type===6&&(h=new rt(n,this,t)),this._$AV.push(h),o=s[++c]}a!==o?.index&&(n=A.nextNode(),a++)}return A.currentNode=E,r}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},z=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),O(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Bt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=N.createElement(Tt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new tt(r,this),a=n.u(this.options);n.p(e),this.T(a),this._$AH=n}}_$AC(t){let e=Et.get(t.strings);return e===void 0&&Et.set(t.strings,e=new N(t)),e}k(t){nt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,r=0;for(let n of t)r===e.length?e.push(s=new i(this.O(R()),this.O(R()),this,this.options)):s=e[r],s._$AI(n),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=vt(t).nextSibling;vt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,r){let n=this.strings,a=!1;if(n===void 0)t=S(this,t,e,0),a=!O(t)||t!==this._$AH&&t!==C,a&&(this._$AH=t);else{let c=t,o,h;for(t=n[0],o=0;o<n.length-1;o++)h=S(this,c[s+o],e,o),h===C&&(h=this._$AH[o]),a||(a=!O(h)||h!==this._$AH[o]),h===d?t=d:t!==d&&(t+=(h??"")+n[o+1]),this._$AH[o]=h}a&&!r&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},et=class extends k{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},st=class extends k{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},it=class extends k{constructor(t,e,s,r,n){super(t,e,s,r,n),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??d)===C)return;let s=this._$AH,r=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==d&&(s===d||r);r&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},rt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var Vt=U.litHtmlPolyfillSupport;Vt?.(N,z),(U.litHtmlVersions??(U.litHtmlVersions=[])).push("3.3.3");var Mt=(i,t,e)=>{let s=e?.renderBefore??t,r=s._$litPart$;if(r===void 0){let n=e?.renderBefore??null;s._$litPart$=r=new z(t.insertBefore(R(),n),n,void 0,e??{})}return r._$AI(i),r};var I=globalThis,_=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Mt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};_._$litElement$=!0,_.finalized=!0,I.litElementHydrateSupport?.({LitElement:_});var Kt=I.litElementPolyfillSupport;Kt?.({LitElement:_});(I.litElementVersions??(I.litElementVersions=[])).push("4.2.2");var qt={switch:"switch.3_5kw_ev_charger_switch",mode:"select.garazh_car_charger_charging_mode",current:"number.garazh_car_charger_charging_current",status:"sensor.garazh_car_charger_status",total_energy:"sensor.garazh_car_charger_total_energy",session_energy:"sensor.garazh_car_charger_session_energy",power:"sensor.garazh_car_charger_total_power",temperature:"sensor.garazh_car_charger_temperature"},ot={current_min:6,current_max:16,current_step:1},K={charge_now:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",charge_pct:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0434\u043E %",charge_energy:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0434\u043E kWh",charge_schedule:"\u041F\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E"},lt={charger_free:{label:"\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",tone:"neutral"},charger_insert:{label:"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",tone:"info"},charger_free_fault:{label:"\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F",tone:"bad"},charger_wait:{label:"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435",tone:"info"},charger_charging:{label:"\u0417\u0430\u0440\u044F\u0434\u043A\u0430",tone:"good"},charger_pause:{label:"\u041F\u0430\u0443\u0437\u0430",tone:"warn"},charger_end:{label:"\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E",tone:"good"},charger_fault:{label:"\u041E\u0448\u0438\u0431\u043A\u0430",tone:"bad"}},Jt={section_info:"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E\u0431 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",section_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",section_sensors:"\u0421\u0435\u043D\u0441\u043E\u0440\u044B",section_diagnostics:"\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",switch:"\u0412\u044B\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C",mode:"\u0420\u0435\u0436\u0438\u043C \u0437\u0430\u0440\u044F\u0434\u043A\u0438",current:"\u0422\u043E\u043A \u0437\u0430\u0440\u044F\u0434\u043A\u0438",status:"\u0421\u0442\u0430\u0442\u0443\u0441",total_energy:"\u0412\u0441\u0435\u0433\u043E \u044D\u043D\u0435\u0440\u0433\u0438\u044F",session_energy:"\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430",power:"\u041E\u0431\u0449\u0430\u044F \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",diagnostics:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",modes:K,statuses:lt};function q(i={}){let t=i.limits??{},e=D(t.current_min,ot.current_min),s=Math.max(e+1,D(t.current_max,ot.current_max)),r=Math.max(.1,D(t.current_step,ot.current_step)),n=i.labels??{},a={...lt,...n.statuses??{}};return{type:i.type??"custom:car-charger-card",title:i.title??"Car Charger",area:i.area??"\u0413\u0430\u0440\u0430\u0436",device_id:i.device_id??"a43bf5c12f9f7ca53d3cf8ce4f874884",device_label:i.device_label??"3.5KW EV Charger (t9e1rwpqlttrk39u)",integration:i.integration??"Tuya",entities:{...qt,...i.entities??{}},limits:{current_min:e,current_max:s,current_step:r,allowed_modes:t.allowed_modes?.length?[...t.allowed_modes]:void 0},labels:{...Jt,...Xt(n),modes:{...K,...n.modes??{}},statuses:a},expanded:i.expanded??!1,max_power:Math.max(.1,D(i.max_power,3.5)),confirm_power_toggle:i.confirm_power_toggle??!1,show_diagnostics_button:i.show_diagnostics_button??!0,energy_decimals:ct(i.energy_decimals,2),power_decimals:ct(i.power_decimals,2),temperature_decimals:ct(i.temperature_decimals,1)}}function Xt(i){let{modes:t,statuses:e,...s}=i??{};return s}function D(i,t){let e=typeof i=="number"?i:Number(i);return Number.isFinite(e)?e:t}function ct(i,t){let e=Math.trunc(D(i,t));return Math.min(4,Math.max(0,e))}function f(i){return!!(i&&i.state&&i.state!=="unavailable"&&i.state!=="unknown")}function dt(i){let t=typeof i=="number"?i:Number(i);return i==null||i===""||!Number.isFinite(t)?null:t}function J(i,t){let e=dt(i);if(e===null)return null;let s=Math.min(t.current_max,Math.max(t.current_min,e)),r=Math.round((s-t.current_min)/t.current_step),n=t.current_min+r*t.current_step;return Math.round(Math.min(t.current_max,Math.max(t.current_min,n))*100)/100}function Yt(i,t){let e=dt(i);return e===null?"\u2014":new Intl.NumberFormat("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}).format(e)}function T(i,t,e){let s=Yt(i,e);return s==="\u2014"?s:t?`${s} ${t}`:s}function ht(i,t){if(!i||!f({entity_id:"",state:i}))return{label:"\u2014",tone:"neutral"};let e=t[i];return typeof e=="string"?{label:e,tone:"neutral"}:e&&typeof e=="object"?e:lt[i]??{label:i,tone:"neutral"}}function Pt(i,t,e){let s=Array.isArray(i)?i.filter(a=>typeof a=="string"):[],r=s.length?s:Object.keys(K),n=t.allowed_modes;return r.filter(a=>!n||n.includes(a)).map(a=>({value:a,label:e[a]??K[a]??a}))}function y(i){let t=i?.attributes?.unit_of_measurement;return typeof t=="string"?t:void 0}function Lt(i,t,e){let s=dt(i);if(s===null||!Number.isFinite(e)||e<=0)return 0;let r=t==="W"?s/1e3:t==="MW"?s*1e3:s;return Math.round(Math.min(100,Math.max(0,r/e*100))*10)/10}var Zt=[{key:"switch",label:"\u0412\u044B\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C",domain:"switch"},{key:"mode",label:"\u0420\u0435\u0436\u0438\u043C \u0437\u0430\u0440\u044F\u0434\u043A\u0438",domain:"select"},{key:"current",label:"\u0422\u043E\u043A \u0437\u0430\u0440\u044F\u0434\u043A\u0438",domain:"number"},{key:"status",label:"\u0421\u0442\u0430\u0442\u0443\u0441",domain:"sensor"},{key:"total_energy",label:"\u0412\u0441\u0435\u0433\u043E \u044D\u043D\u0435\u0440\u0433\u0438\u044F",domain:"sensor"},{key:"session_energy",label:"\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430",domain:"sensor"},{key:"power",label:"\u041E\u0431\u0449\u0430\u044F \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",domain:"sensor"},{key:"temperature",label:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",domain:"sensor"}],F=class extends _{setConfig(t){this._draft=q(t)}_emit(){this._draft&&this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._draft}},bubbles:!0,composed:!0}))}_setField(t,e){this._draft&&(this._draft={...this._draft,[t]:e},this._emit())}_setEntity(t,e){if(!this._draft)return;let s={...this._draft.entities};e?s[t]=e:delete s[t],this._setField("entities",s)}_setLimit(t,e){if(!this._draft)return;let s=Number(e);Number.isFinite(s)&&this._setField("limits",{...this._draft.limits,[t]:s})}render(){let t=this._draft;return t?u`
      <div class="editor">
        <div class="group">
          <div class="group-title">Основное</div>
          <label class="field">
            <span>Заголовок</span>
            <input type="text" .value=${t.title} @input=${e=>this._setField("title",e.target.value)} />
          </label>
          <label class="field">
            <span>Зона / локация</span>
            <input type="text" .value=${t.area??""} @input=${e=>this._setField("area",e.target.value)} />
          </label>
          <label class="field">
            <span>Device ID (для диагностики)</span>
            <input type="text" .value=${t.device_id??""} @input=${e=>this._setField("device_id",e.target.value)} />
          </label>
        </div>

        <div class="group">
          <div class="group-title">Сущности</div>
          ${Zt.map(({key:e,label:s,domain:r})=>u`
            <div class="entity-field">
              <span>${s}</span>
              <ha-entity-picker
                .hass=${this.hass}
                .value=${t.entities[e]??""}
                .includeDomains=${[r]}
                allow-custom-entity
                @value-changed=${n=>this._setEntity(e,String(n.detail?.value??""))}
              ></ha-entity-picker>
            </div>
          `)}
        </div>

        <div class="group">
          <div class="group-title">Ограничение тока (реально 6–16 A)</div>
          <div class="limits">
            <label class="field">
              <span>Мин., A</span>
              <input type="number" .value=${String(t.limits.current_min)} @change=${e=>this._setLimit("current_min",e.target.value)} />
            </label>
            <label class="field">
              <span>Макс., A</span>
              <input type="number" .value=${String(t.limits.current_max)} @change=${e=>this._setLimit("current_max",e.target.value)} />
            </label>
            <label class="field">
              <span>Шаг, A</span>
              <input type="number" .value=${String(t.limits.current_step)} @change=${e=>this._setLimit("current_step",e.target.value)} />
            </label>
          </div>
        </div>

        <div class="group">
          <div class="group-title">Отображение</div>
          <label class="field">
            <span>Макс. мощность для шкалы, кВт</span>
            <input type="number" step="0.1" min="0.1" .value=${String(t.max_power)} @change=${e=>this._setField("max_power",Number(e.target.value)||3.5)} />
          </label>
          <label class="check"><input type="checkbox" .checked=${t.expanded} @change=${e=>this._setField("expanded",e.target.checked)} /> Раскрывать настройки по умолчанию</label>
          <label class="check"><input type="checkbox" .checked=${t.confirm_power_toggle} @change=${e=>this._setField("confirm_power_toggle",e.target.checked)} /> Подтверждать включение/выключение</label>
          <label class="check"><input type="checkbox" .checked=${t.show_diagnostics_button} @change=${e=>this._setField("show_diagnostics_button",e.target.checked)} /> Показывать кнопку диагностики</label>
        </div>
      </div>
    `:d}};F.properties={hass:{attribute:!1},config:{attribute:!1},_draft:{state:!0}},F.styles=P`
    .editor { display: flex; flex-direction: column; gap: 16px; padding: 4px 0; }
    .group { display: flex; flex-direction: column; gap: 10px; }
    .group-title { font-weight: 600; color: var(--primary-text-color); }
    .field, .entity-field { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--secondary-text-color); }
    .field input, .limits input {
      background: var(--form-background-color, transparent);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 6px 8px;
      font: inherit;
    }
    .limits { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .check { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--primary-text-color); }
  `;customElements.get("car-charger-card-editor")||customElements.define("car-charger-card-editor",F);function Gt(i,t,e){i.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}var j=class extends _{static getStubConfig(){return{type:"custom:car-charger-card",title:"Car Charger",area:"\u0413\u0430\u0440\u0430\u0436"}}static getConfigElement(){return document.createElement("car-charger-card-editor")}setConfig(t){let e=this.config===void 0;this.config=q(t),e&&(this._expanded=this.config.expanded)}getCardSize(){return this._expanded?8:4}connectedCallback(){super.connectedCallback(),this._confirmPower=!1,this._error="",this._notice=""}disconnectedCallback(){clearTimeout(this._errorTimer),clearTimeout(this._noticeTimer),super.disconnectedCallback()}_state(t){if(!(!t||!this.hass?.states))return this.hass.states[t]}_showError(t){this._error=t,clearTimeout(this._errorTimer),this._errorTimer=setTimeout(()=>{this._error=""},6e3)}_showNotice(t){this._notice=t,clearTimeout(this._noticeTimer),this._noticeTimer=setTimeout(()=>{this._notice=""},5e3)}async _service(t,e,s){if(this.hass)try{await this.hass.callService(t,e,s),this._error=""}catch(r){this._showError(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C ${t}.${e}: ${String(r)}`)}}_onToggleExpand(){this._expanded=!this._expanded}_onTogglePower(){if(!this.config)return;if(this.config.confirm_power_toggle&&!this._confirmPower){this._confirmPower=!0;return}let e=this._state(this.config.entities.switch)?.state!=="on";this._service("switch",e?"turn_on":"turn_off",{entity_id:this.config.entities.switch}).then(()=>{this._confirmPower=!1})}_onModeChange(t){if(!this.config)return;let e=t.target;this._service("select","select_option",{entity_id:this.config.entities.mode,option:e.value})}_onCurrentInput(t){let e=t.target,s=Number(e.value);Number.isFinite(s)&&(this._draftCurrent=s)}_onCurrentChange(t){if(!this.config)return;let e=t.target,s=J(e.value,this.config.limits);if(s===null){this._showError("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0442\u043E\u043A\u0430");return}this._draftCurrent=s,this._service("number","set_value",{entity_id:this.config.entities.current,value:s})}async _downloadDiagnostics(){if(!(!this.config?.device_id||!this.hass))try{await this.hass.callService("diagnostics","download_device_diagnostics",{device_id:this.config.device_id})}catch{this._showNotice("\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 \u2014 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430"),Gt(this,"hass-navigate",{path:`/config/devices/device/${this.config.device_id}`})}}_metricRow(t,e,s,r,n=2){return u`
      <div class="stat">
        <span class="stat-lbl"><ha-icon .icon=${t}></ha-icon>${e}</span>
        <span class="stat-val">${T(s,r,n)}</span>
      </div>
    `}_renderSettings(t){let s=this._state(t.entities.switch)?.state==="on",r=this._state(t.entities.mode),n=Pt(r?.attributes?.options,t.limits,t.labels.modes),a=this._state(t.entities.current),c=t.limits,o=this._draftCurrent??J(a?.state,c)??c.current_min,h=f(a),p=h&&J(a?.state,c)===null,l=this._state(t.entities.temperature),g=this._state(t.entities.total_energy),m=this._state(t.entities.session_energy),b=this._state(t.entities.power),pt=this._state(t.entities.status),Ht=ht(f(pt)?pt?.state:void 0,t.labels.statuses);return u`
      ${this._confirmPower?u`
            <div class="confirm-bar">
              <span>${s?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434\u043D\u043E\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E?":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434\u043D\u043E\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E?"}</span>
              <button class="mini-btn" @click=${this._onTogglePower}>Да</button>
              <button class="mini-btn ghost" @click=${()=>{this._confirmPower=!1}}>Отмена</button>
            </div>
          `:d}

      ${n.length?u`
            <div class="setting-row">
              <span class="lbl">${t.labels.mode}</span>
              <select
                id="charger-mode"
                class="mode-select"
                ?disabled=${!f(r)}
                .value=${f(r)?r?.state??"":""}
                @change=${this._onModeChange}
              >
                ${f(r)?n.map(X=>u`<option value=${X.value} ?selected=${X.value===r?.state}>${X.label}</option>`):u`<option value="">—</option>`}
              </select>
            </div>
          `:d}

      <div class="setting-row current-row">
        <span class="lbl">${t.labels.current}</span>
        <input
          id="charger-current"
          class="current-slider"
          type="range"
          min=${c.current_min}
          max=${c.current_max}
          step=${c.current_step}
          .value=${String(o)}
          ?disabled=${!h}
          aria-label=${t.labels.current}
          @input=${this._onCurrentInput}
          @change=${this._onCurrentChange}
        />
        <span class="current-value">${h?`${o} A`:"\u2014"}</span>
      </div>
      ${p?u`<div class="hint warn">Ток устройства вне безопасного диапазона ${c.current_min}–${c.current_max} A</div>`:d}

      <div class="settings-heading">${t.labels.section_sensors}</div>
      ${this._metricRow("mdi:lightning-bolt",t.labels.total_energy,g?.state,y(g),t.energy_decimals)}
      ${this._metricRow("mdi:flash",t.labels.power,b?.state,y(b),t.power_decimals)}
      ${this._metricRow("mdi:eye",t.labels.status,Ht.label)}
      ${this._metricRow("mdi:lightning-bolt",t.labels.session_energy,m?.state,y(m),t.energy_decimals)}

      <div class="settings-heading">${t.labels.section_diagnostics}</div>
      ${this._metricRow("mdi:thermometer",t.labels.temperature,l?.state,y(l)??"\xB0C",t.temperature_decimals)}
      ${t.show_diagnostics_button&&t.device_id?u`
            <button class="diag-btn" @click=${this._downloadDiagnostics}>
              <ha-icon icon="mdi:download"></ha-icon>
              <span>${t.labels.diagnostics}</span>
            </button>
          `:d}
    `}render(){let t=this.config;if(!t)return u`<ha-card><div class="empty">Конфигурация не задана</div></ha-card>`;let e=this._state(t.entities.switch),s=e?.state==="on",r=f(e),n=this._state(t.entities.status),a=ht(f(n)?n?.state:void 0,t.labels.statuses),c=this._state(t.entities.mode),o=f(c)?t.labels.modes[c?.state??""]??c?.state??"\u2014":"\u2014",h=this._state(t.entities.power),p=this._state(t.entities.current),l=this._state(t.entities.session_energy),g=this._state(t.entities.total_energy),m=y(h)??"kW",b=Lt(h?.state,m,t.max_power);return u`
      <ha-card>
        <div class="header">
          <div class="titles">
            <div class="title">${t.title}</div>
            ${t.area?u`<div class="subtitle">${t.area}</div>`:d}
          </div>
          <div class="header-right">
            <span class="pill tone-${a.tone}">${a.label}</span>
            <button
              class="pwr ${s?"is-on":""}"
              role="switch"
              aria-checked=${String(s)}
              aria-label=${t.labels.switch}
              ?disabled=${!r}
              @click=${this._onTogglePower}
            ><i></i></button>
          </div>
        </div>

        ${this._error?u`<div class="alert bad" role="alert">${this._error}</div>`:d}
        ${this._notice?u`<div class="alert info" role="status">${this._notice}</div>`:d}

        <div class="gauge-row">
          <div class="gauge">
            <svg viewBox="0 0 120 72" aria-hidden="true">
              <path class="gauge-track" d="M12 64 A48 48 0 0 1 108 64" pathLength="100" />
              <path
                class="gauge-fill"
                d="M12 64 A48 48 0 0 1 108 64"
                pathLength="100"
                stroke-dasharray="100"
                stroke-dashoffset=${String(100-b)}
              />
            </svg>
            <div class="gauge-val">
              ${T(h?.state,void 0,t.power_decimals)} <small>${m}</small>
            </div>
          </div>
          <div class="gauge-info">
            <div class="mode-chip">
              <ha-icon icon="mdi:format-list-bulleted"></ha-icon>
              <span>${o}</span>
            </div>
            <div class="kv"><span>Ток</span><b>${T(p?.state,"A",0)}</b></div>
            <div class="kv"><span>Сеанс</span><b>${T(l?.state,y(l),t.energy_decimals)}</b></div>
            <div class="kv"><span>Всего</span><b>${T(g?.state,y(g),t.energy_decimals)}</b></div>
          </div>
        </div>

        <button
          class="expand-btn"
          aria-expanded=${String(this._expanded)}
          @click=${this._onToggleExpand}
        >${this._expanded?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u2303":"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u203A"}</button>

        <div class="settings" ?hidden=${!this._expanded}>
          ${this._expanded?this._renderSettings(t):d}
        </div>
      </ha-card>
    `}};j.properties={hass:{attribute:!1},config:{attribute:!1},_expanded:{state:!0},_draftCurrent:{state:!0},_confirmPower:{state:!0},_error:{state:!0},_notice:{state:!0}},j.styles=P`
    :host {
      display: block;
      --cc-card: var(--mushroom-card-background-color, var(--ha-card-background, var(--card-background-color, #fff)));
      --cc-chip: var(--mushroom-ripple-color, rgba(110, 120, 135, 0.10));
      --cc-primary: var(--mushroom-primary-color, var(--primary-color, #1976d2));
      --cc-text: var(--mushroom-title-color, var(--primary-text-color, #1f2937));
      --cc-muted: var(--mushroom-subtitle-color, var(--secondary-text-color, #6b7280));
      --cc-border: var(--divider-color, rgba(0, 0, 0, 0.10));
      --cc-good: var(--state-icon-active-color, #2e7d32);
      --cc-warn: var(--warning-color, #ef6c00);
      --cc-bad: var(--error-color, #c62828);
    }

    ha-card {
      background: var(--cc-card);
      color: var(--cc-text);
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 16px);
      box-shadow: var(--ha-card-box-shadow, 0 2px 10px rgba(20, 30, 50, 0.06));
      border: 1px solid var(--cc-border);
      font: inherit;
    }

    .header, .header-right, .gauge-row, .setting-row, .stat, .kv { display: flex; align-items: center; }
    .header { justify-content: space-between; gap: 10px; }
    .titles { flex: 1; min-width: 0; }
    .title { font-size: 17px; font-weight: 600; line-height: 1.2; }
    .subtitle { font-size: 12px; color: var(--cc-muted); margin-top: 2px; }
    .header-right { gap: 8px; flex: 0 0 auto; }

    .pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      background: var(--cc-chip);
      color: var(--cc-muted);
    }
    .tone-good { background: color-mix(in srgb, var(--cc-good) 14%, transparent); color: var(--cc-good); }
    .tone-warn { background: color-mix(in srgb, var(--cc-warn) 14%, transparent); color: var(--cc-warn); }
    .tone-bad { background: color-mix(in srgb, var(--cc-bad) 14%, transparent); color: var(--cc-bad); }
    .tone-info { background: color-mix(in srgb, var(--cc-primary) 14%, transparent); color: var(--cc-primary); }

    .pwr {
      width: 46px;
      height: 26px;
      border-radius: 999px;
      border: none;
      background: var(--cc-chip);
      padding: 3px;
      cursor: pointer;
      flex: 0 0 auto;
      transition: background 180ms ease;
    }
    .pwr i {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 180ms ease;
    }
    .pwr.is-on { background: var(--cc-primary); }
    .pwr.is-on i { transform: translateX(20px); }
    .pwr:disabled { opacity: 0.5; cursor: not-allowed; }

    .gauge-row { gap: 14px; margin-top: 10px; }
    .gauge { position: relative; width: 128px; height: 82px; flex: 0 0 auto; }
    .gauge svg { width: 100%; height: 100%; }
    .gauge-track { fill: none; stroke: var(--cc-chip); stroke-width: 10; stroke-linecap: round; }
    .gauge-fill {
      fill: none;
      stroke: var(--cc-primary);
      stroke-width: 10;
      stroke-linecap: round;
      transition: stroke-dashoffset 300ms ease;
    }
    .gauge-val {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 2px;
      text-align: center;
      font-size: 21px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--cc-text);
    }
    .gauge-val small { font-size: 11px; font-weight: 400; color: var(--cc-muted); margin-left: 2px; }
    .gauge-info { flex: 1; min-width: 0; }

    .mode-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px;
      margin-bottom: 6px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--cc-primary) 12%, transparent);
      color: var(--cc-primary);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mode-chip ha-icon { --mdc-icon-size: 15px; flex: 0 0 auto; }
    .kv { justify-content: space-between; gap: 8px; font-size: 12px; padding: 2px 0; }
    .kv span { color: var(--cc-muted); }
    .kv b { font-variant-numeric: tabular-nums; font-weight: 500; }

    .expand-btn {
      margin-top: 10px;
      width: 100%;
      border: none;
      background: transparent;
      color: var(--cc-primary);
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      padding: 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .expand-btn:hover { background: var(--cc-chip); }

    .settings {
      margin-top: 10px;
      padding-top: 12px;
      border-top: 1px solid var(--cc-border);
    }
    .settings[hidden] { display: none; }
    .settings-heading {
      font-size: 12px;
      font-weight: 600;
      color: var(--cc-muted);
      margin: 10px 0 4px;
    }
    .setting-row, .stat {
      justify-content: space-between;
      gap: 8px;
      padding: 7px 0;
      border-bottom: 1px solid var(--cc-border);
      font-size: 13px;
    }
    .setting-row .lbl, .stat-lbl {
      color: var(--cc-muted);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .stat-lbl ha-icon, .diag-btn ha-icon { --mdc-icon-size: 16px; }
    .stat-val { font-variant-numeric: tabular-nums; font-weight: 500; }
    .mode-select {
      flex: 1;
      border: none;
      border-bottom: 1px solid var(--cc-border);
      background: transparent;
      color: var(--cc-text);
      font: inherit;
      font-size: 13px;
      padding: 3px 0;
      max-width: 60%;
    }
    .mode-select:disabled { opacity: 0.5; }
    .current-slider { flex: 1; max-width: 160px; accent-color: var(--cc-primary); }
    .current-slider:disabled { opacity: 0.5; }
    .current-value { font-variant-numeric: tabular-nums; font-weight: 500; min-width: 40px; text-align: right; }

    .diag-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      margin-top: 10px;
      border: none;
      background: var(--cc-chip);
      color: var(--cc-primary);
      font: inherit;
      font-size: 12px;
      padding: 8px;
      border-radius: 8px;
      cursor: pointer;
    }

    .confirm-bar, .hint, .alert {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 8px;
      margin: 8px 0;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .confirm-bar { background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .hint.warn { color: var(--cc-warn); background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .alert.bad { color: var(--cc-bad); background: color-mix(in srgb, var(--cc-bad) 12%, transparent); }
    .alert.info { color: var(--cc-primary); background: color-mix(in srgb, var(--cc-primary) 12%, transparent); }
    .mini-btn {
      border: 1px solid var(--cc-border);
      border-radius: 6px;
      background: var(--cc-primary);
      color: #fff;
      padding: 3px 10px;
      font: inherit;
      cursor: pointer;
    }
    .mini-btn.ghost { background: transparent; color: var(--cc-text); }
    .empty { padding: 20px; text-align: center; color: var(--cc-muted); }
  `;customElements.get("car-charger-card")||customElements.define("car-charger-card",j);export{j as CarChargerCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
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
*/
