var j=globalThis,B=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,X=Symbol(),lt=new WeakMap,T=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==X)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(B&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=lt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&lt.set(e,t))}return t}toString(){return this.cssText}},dt=i=>new T(typeof i=="string"?i:i+"",void 0,X),M=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,r,n)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[n+1],i[0]);return new T(e,i,X)},pt=(i,t)=>{if(B)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),r=j.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}},Y=B?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return dt(e)})(i):i;var{is:Mt,defineProperty:Pt,getOwnPropertyDescriptor:Lt,getOwnPropertyNames:Ht,getOwnPropertySymbols:Rt,getPrototypeOf:Ut}=Object,v=globalThis,ht=v.trustedTypes,Ot=ht?ht.emptyScript:"",Nt=v.reactiveElementPolyfillSupport,P=(i,t)=>i,Z={toAttribute(i,t){switch(t){case Boolean:i=i?Ot:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},mt=(i,t)=>!Mt(i,t),ut={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:mt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),v.litPropertyMetadata??(v.litPropertyMetadata=new WeakMap);var f=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(t,s,e);r!==void 0&&Pt(this.prototype,t,r)}}static getPropertyDescriptor(t,e,s){let{get:r,set:n}=Lt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){let d=r?.call(this);n?.call(this,o),this.requestUpdate(t,d,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ut}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=Ut(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...Ht(e),...Rt(e)];for(let r of s)this.createProperty(r,e[r])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,r]of e)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let r=this._$Eu(e,s);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let r of s)e.unshift(Y(r))}else t!==void 0&&e.push(Y(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return pt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:Z).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let n=s.getPropertyOptions(r),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Z;this._$Em=r;let d=o.fromAttribute(e,n.type);this[r]=d??this._$Ej?.get(r)??d,this._$Em=null}}requestUpdate(t,e,s,r=!1,n){if(t!==void 0){let o=this.constructor;if(r===!1&&(n=this[t]),s??(s=o.getPropertyOptions(t)),!((s.hasChanged??mt)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:r,wrapped:n},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),n!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,n]of s){let{wrapped:o}=n,d=this[r];o!==!0||this._$AL.has(r)||d===void 0||this.C(r,void 0,n,d)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};f.elementStyles=[],f.shadowRootOptions={mode:"open"},f[P("elementProperties")]=new Map,f[P("finalized")]=new Map,Nt?.({ReactiveElement:f}),(v.reactiveElementVersions??(v.reactiveElementVersions=[])).push("2.1.2");var H=globalThis,gt=i=>i,W=H.trustedTypes,_t=W?W.createPolicy("lit-html",{createHTML:i=>i}):void 0,yt="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,wt="?"+$,zt=`<${wt}>`,A=document,R=()=>A.createComment(""),U=i=>i===null||typeof i!="object"&&typeof i!="function",rt=Array.isArray,It=i=>rt(i)||typeof i?.[Symbol.iterator]=="function",G=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ft=/-->/g,bt=/>/g,y=RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vt=/'/g,$t=/"/g,At=/^(?:script|style|textarea|title)$/i,nt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),u=nt(1),Qt=nt(2),te=nt(3),E=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),xt=new WeakMap,w=A.createTreeWalker(A,129);function Et(i,t){if(!rt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return _t!==void 0?_t.createHTML(t):t}var Dt=(i,t)=>{let e=i.length-1,s=[],r,n=t===2?"<svg>":t===3?"<math>":"",o=L;for(let d=0;d<e;d++){let a=i[d],p,h,l=-1,m=0;for(;m<a.length&&(o.lastIndex=m,h=o.exec(a),h!==null);)m=o.lastIndex,o===L?h[1]==="!--"?o=ft:h[1]!==void 0?o=bt:h[2]!==void 0?(At.test(h[2])&&(r=RegExp("</"+h[2],"g")),o=y):h[3]!==void 0&&(o=y):o===y?h[0]===">"?(o=r??L,l=-1):h[1]===void 0?l=-2:(l=o.lastIndex-h[2].length,p=h[1],o=h[3]===void 0?y:h[3]==='"'?$t:vt):o===$t||o===vt?o=y:o===ft||o===bt?o=L:(o=y,r=void 0);let b=o===y&&i[d+1].startsWith("/>")?" ":"";n+=o===L?a+zt:l>=0?(s.push(p),a.slice(0,l)+yt+a.slice(l)+$+b):a+$+(l===-2?d:b)}return[Et(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},O=class i{constructor({strings:t,_$litType$:e},s){let r;this.parts=[];let n=0,o=0,d=t.length-1,a=this.parts,[p,h]=Dt(t,e);if(this.el=i.createElement(p,s),w.currentNode=this.el.content,e===2||e===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=w.nextNode())!==null&&a.length<d;){if(r.nodeType===1){if(r.hasAttributes())for(let l of r.getAttributeNames())if(l.endsWith(yt)){let m=h[o++],b=r.getAttribute(l).split($),F=/([.?@])?(.*)/.exec(m);a.push({type:1,index:n,name:F[2],strings:b,ctor:F[1]==="."?tt:F[1]==="?"?et:F[1]==="@"?st:S}),r.removeAttribute(l)}else l.startsWith($)&&(a.push({type:6,index:n}),r.removeAttribute(l));if(At.test(r.tagName)){let l=r.textContent.split($),m=l.length-1;if(m>0){r.textContent=W?W.emptyScript:"";for(let b=0;b<m;b++)r.append(l[b],R()),w.nextNode(),a.push({type:2,index:++n});r.append(l[m],R())}}}else if(r.nodeType===8)if(r.data===wt)a.push({type:2,index:n});else{let l=-1;for(;(l=r.data.indexOf($,l+1))!==-1;)a.push({type:7,index:n}),l+=$.length-1}n++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function C(i,t,e=i,s){if(t===E)return t;let r=s!==void 0?e._$Co?.[s]:e._$Cl,n=U(t)?void 0:t._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(i),r._$AT(i,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=r:e._$Cl=r),r!==void 0&&(t=C(i,r._$AS(i,t.values),r,s)),t}var Q=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,r=(t?.creationScope??A).importNode(e,!0);w.currentNode=r;let n=w.nextNode(),o=0,d=0,a=s[0];for(;a!==void 0;){if(o===a.index){let p;a.type===2?p=new N(n,n.nextSibling,this,t):a.type===1?p=new a.ctor(n,a.name,a.strings,this,t):a.type===6&&(p=new it(n,this,t)),this._$AV.push(p),a=s[++d]}o!==a?.index&&(n=w.nextNode(),o++)}return w.currentNode=A,r}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},N=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,r){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=C(this,t,e),U(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==E&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):It(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=O.createElement(Et(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(e);else{let n=new Q(r,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(t){let e=xt.get(t.strings);return e===void 0&&xt.set(t.strings,e=new O(t)),e}k(t){rt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,r=0;for(let n of t)r===e.length?e.push(s=new i(this.O(R()),this.O(R()),this,this.options)):s=e[r],s._$AI(n),r++;r<e.length&&(this._$AR(s&&s._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=gt(t).nextSibling;gt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,r,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(t,e=this,s,r){let n=this.strings,o=!1;if(n===void 0)t=C(this,t,e,0),o=!U(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else{let d=t,a,p;for(t=n[0],a=0;a<n.length-1;a++)p=C(this,d[s+a],e,a),p===E&&(p=this._$AH[a]),o||(o=!U(p)||p!==this._$AH[a]),p===c?t=c:t!==c&&(t+=(p??"")+n[a+1]),this._$AH[a]=p}o&&!r&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},tt=class extends S{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},et=class extends S{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},st=class extends S{constructor(t,e,s,r,n){super(t,e,s,r,n),this.type=5}_$AI(t,e=this){if((t=C(this,t,e,0)??c)===E)return;let s=this._$AH,r=t===c&&s!==c||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==c&&(s===c||r);r&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},it=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){C(this,t)}};var Ft=H.litHtmlPolyfillSupport;Ft?.(O,N),(H.litHtmlVersions??(H.litHtmlVersions=[])).push("3.3.3");var Ct=(i,t,e)=>{let s=e?.renderBefore??t,r=s._$litPart$;if(r===void 0){let n=e?.renderBefore??null;s._$litPart$=r=new N(t.insertBefore(R(),n),n,void 0,e??{})}return r._$AI(i),r};var z=globalThis,g=class extends f{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ct(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};g._$litElement$=!0,g.finalized=!0,z.litElementHydrateSupport?.({LitElement:g});var jt=z.litElementPolyfillSupport;jt?.({LitElement:g});(z.litElementVersions??(z.litElementVersions=[])).push("4.2.2");var Bt={switch:"switch.3_5kw_ev_charger_switch",mode:"select.garazh_car_charger_charging_mode",current:"number.garazh_car_charger_charging_current",status:"sensor.garazh_car_charger_status",total_energy:"sensor.garazh_car_charger_total_energy",session_energy:"sensor.garazh_car_charger_session_energy",power:"sensor.garazh_car_charger_total_power",temperature:"sensor.garazh_car_charger_temperature"},ot={current_min:6,current_max:16,current_step:1},K={charge_now:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",charge_pct:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0434\u043E %",charge_energy:"\u0417\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0434\u043E kWh",charge_schedule:"\u041F\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E"},ct={charger_free:{label:"\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",tone:"neutral"},charger_insert:{label:"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",tone:"info"},charger_free_fault:{label:"\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F",tone:"bad"},charger_wait:{label:"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435",tone:"info"},charger_charging:{label:"\u0417\u0430\u0440\u044F\u0434\u043A\u0430",tone:"good"},charger_pause:{label:"\u041F\u0430\u0443\u0437\u0430",tone:"warn"},charger_end:{label:"\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E",tone:"good"},charger_fault:{label:"\u041E\u0448\u0438\u0431\u043A\u0430",tone:"bad"}},Wt={section_info:"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E\u0431 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",section_control:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",section_sensors:"\u0421\u0435\u043D\u0441\u043E\u0440\u044B",section_diagnostics:"\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",switch:"\u0412\u044B\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C",mode:"\u0420\u0435\u0436\u0438\u043C \u0437\u0430\u0440\u044F\u0434\u043A\u0438",current:"\u0422\u043E\u043A \u0437\u0430\u0440\u044F\u0434\u043A\u0438",status:"\u0421\u0442\u0430\u0442\u0443\u0441",total_energy:"\u0412\u0441\u0435\u0433\u043E \u044D\u043D\u0435\u0440\u0433\u0438\u044F",session_energy:"\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430",power:"\u041E\u0431\u0449\u0430\u044F \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",diagnostics:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",modes:K,statuses:ct};function q(i={}){let t=i.limits??{},e=V(t.current_min,ot.current_min),s=Math.max(e+1,V(t.current_max,ot.current_max)),r=Math.max(.1,V(t.current_step,ot.current_step)),n=i.labels??{},o={...ct,...n.statuses??{}};return{type:i.type??"custom:car-charger-card",title:i.title??"Car Charger",area:i.area??"\u0413\u0430\u0440\u0430\u0436",device_id:i.device_id??"a43bf5c12f9f7ca53d3cf8ce4f874884",device_label:i.device_label??"3.5KW EV Charger (t9e1rwpqlttrk39u)",integration:i.integration??"Tuya",entities:{...Bt,...i.entities??{}},limits:{current_min:e,current_max:s,current_step:r,allowed_modes:t.allowed_modes?.length?[...t.allowed_modes]:void 0},labels:{...Wt,...Vt(n),modes:{...K,...n.modes??{}},statuses:o},compact:i.compact??!1,confirm_power_toggle:i.confirm_power_toggle??!1,show_diagnostics_button:i.show_diagnostics_button??!0,energy_decimals:at(i.energy_decimals,2),power_decimals:at(i.power_decimals,2),temperature_decimals:at(i.temperature_decimals,1)}}function Vt(i){let{modes:t,statuses:e,...s}=i??{};return s}function V(i,t){let e=typeof i=="number"?i:Number(i);return Number.isFinite(e)?e:t}function at(i,t){let e=Math.trunc(V(i,t));return Math.min(4,Math.max(0,e))}function _(i){return!!(i&&i.state&&i.state!=="unavailable"&&i.state!=="unknown")}function St(i){let t=typeof i=="number"?i:Number(i);return i==null||i===""||!Number.isFinite(t)?null:t}function J(i,t){let e=St(i);if(e===null)return null;let s=Math.min(t.current_max,Math.max(t.current_min,e)),r=Math.round((s-t.current_min)/t.current_step),n=t.current_min+r*t.current_step;return Math.round(Math.min(t.current_max,Math.max(t.current_min,n))*100)/100}function Kt(i,t){let e=St(i);return e===null?"\u2014":new Intl.NumberFormat("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}).format(e)}function k(i,t,e){let s=Kt(i,e);return s==="\u2014"?s:t?`${s} ${t}`:s}function kt(i,t){if(!i||!_({entity_id:"",state:i}))return{label:"\u2014",tone:"neutral"};let e=t[i];return typeof e=="string"?{label:e,tone:"neutral"}:e&&typeof e=="object"?e:ct[i]??{label:i,tone:"neutral"}}function Tt(i,t,e){let s=Array.isArray(i)?i.filter(o=>typeof o=="string"):[],r=s.length?s:Object.keys(K),n=t.allowed_modes;return r.filter(o=>!n||n.includes(o)).map(o=>({value:o,label:e[o]??K[o]??o}))}function x(i){let t=i?.attributes?.unit_of_measurement;return typeof t=="string"?t:void 0}var qt=[{key:"switch",label:"\u0412\u044B\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C",domain:"switch"},{key:"mode",label:"\u0420\u0435\u0436\u0438\u043C \u0437\u0430\u0440\u044F\u0434\u043A\u0438",domain:"select"},{key:"current",label:"\u0422\u043E\u043A \u0437\u0430\u0440\u044F\u0434\u043A\u0438",domain:"number"},{key:"status",label:"\u0421\u0442\u0430\u0442\u0443\u0441",domain:"sensor"},{key:"total_energy",label:"\u0412\u0441\u0435\u0433\u043E \u044D\u043D\u0435\u0440\u0433\u0438\u044F",domain:"sensor"},{key:"session_energy",label:"\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430",domain:"sensor"},{key:"power",label:"\u041E\u0431\u0449\u0430\u044F \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C",domain:"sensor"},{key:"temperature",label:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",domain:"sensor"}],I=class extends g{setConfig(t){this._draft=q(t)}_emit(){this._draft&&this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._draft}},bubbles:!0,composed:!0}))}_setField(t,e){this._draft&&(this._draft={...this._draft,[t]:e},this._emit())}_setEntity(t,e){if(!this._draft)return;let s={...this._draft.entities};e?s[t]=e:delete s[t],this._setField("entities",s)}_setLimit(t,e){if(!this._draft)return;let s=Number(e);Number.isFinite(s)&&this._setField("limits",{...this._draft.limits,[t]:s})}render(){let t=this._draft;return t?u`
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
          ${qt.map(({key:e,label:s,domain:r})=>u`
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
          <label class="check"><input type="checkbox" .checked=${t.compact} @change=${e=>this._setField("compact",e.target.checked)} /> Компактный режим</label>
          <label class="check"><input type="checkbox" .checked=${t.confirm_power_toggle} @change=${e=>this._setField("confirm_power_toggle",e.target.checked)} /> Подтверждать включение/выключение</label>
          <label class="check"><input type="checkbox" .checked=${t.show_diagnostics_button} @change=${e=>this._setField("show_diagnostics_button",e.target.checked)} /> Показывать кнопку диагностики</label>
        </div>
      </div>
    `:c}};I.properties={hass:{attribute:!1},config:{attribute:!1},_draft:{state:!0}},I.styles=M`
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
  `;customElements.get("car-charger-card-editor")||customElements.define("car-charger-card-editor",I);function Jt(i,t,e){i.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}var D=class extends g{static getStubConfig(){return{type:"custom:car-charger-card",title:"Car Charger",area:"\u0413\u0430\u0440\u0430\u0436"}}static getConfigElement(){return document.createElement("car-charger-card-editor")}setConfig(t){this.config=q(t)}getCardSize(){return this.config?.compact?3:7}connectedCallback(){super.connectedCallback(),this._confirmPower=!1,this._error="",this._notice=""}disconnectedCallback(){clearTimeout(this._errorTimer),clearTimeout(this._noticeTimer),super.disconnectedCallback()}_state(t){if(!(!t||!this.hass?.states))return this.hass.states[t]}_showError(t){this._error=t,clearTimeout(this._errorTimer),this._errorTimer=setTimeout(()=>{this._error=""},6e3)}_showNotice(t){this._notice=t,clearTimeout(this._noticeTimer),this._noticeTimer=setTimeout(()=>{this._notice=""},5e3)}async _service(t,e,s){if(this.hass)try{await this.hass.callService(t,e,s),this._error=""}catch(r){this._showError(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C ${t}.${e}: ${String(r)}`)}}_onTogglePower(){if(!this.config)return;if(this.config.confirm_power_toggle&&!this._confirmPower){this._confirmPower=!0;return}let e=this._state(this.config.entities.switch)?.state!=="on";this._service("switch",e?"turn_on":"turn_off",{entity_id:this.config.entities.switch}).then(()=>{this._confirmPower=!1})}_onModeChange(t){if(!this.config)return;let e=t.target;this._service("select","select_option",{entity_id:this.config.entities.mode,option:e.value})}_onCurrentInput(t){let e=t.target,s=Number(e.value);Number.isFinite(s)&&(this._draftCurrent=s)}_onCurrentChange(t){if(!this.config)return;let e=t.target,s=J(e.value,this.config.limits);if(s===null){this._showError("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0442\u043E\u043A\u0430");return}this._draftCurrent=s,this._service("number","set_value",{entity_id:this.config.entities.current,value:s})}async _downloadDiagnostics(){if(!(!this.config?.device_id||!this.hass))try{await this.hass.callService("diagnostics","download_device_diagnostics",{device_id:this.config.device_id})}catch{this._showNotice("\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 \u2014 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430"),Jt(this,"hass-navigate",{path:`/config/devices/device/${this.config.device_id}`})}}_metricRow(t,e,s,r,n=2){return u`
      <div class="metric-row">
        <ha-icon class="row-icon" .icon=${t}></ha-icon>
        <span class="row-label">${e}</span>
        <span class="row-value">${k(s,r,n)}</span>
      </div>
    `}_renderControls(t){let e=this._state(t.entities.switch),s=e?.state==="on",r=_(e),n=this._state(t.entities.mode),o=Tt(n?.attributes?.options,t.limits,t.labels.modes),d=this._state(t.entities.current),a=t.limits,p=this._draftCurrent??J(d?.state,a)??a.current_min,h=_(d),l=h&&J(d?.state,a)===null;return u`
      <section class="panel">
        <h2 class="panel-title">${t.labels.section_control}</h2>

        <div class="control-row">
          <ha-icon class="row-icon" icon="mdi:power"></ha-icon>
          <span class="row-label">${t.labels.switch}</span>
          <button
            class="switch-btn ${s?"is-on":""}"
            role="switch"
            aria-checked=${String(s)}
            aria-label=${t.labels.switch}
            ?disabled=${!r}
            @click=${this._onTogglePower}
          >
            <span class="switch-knob"></span>
          </button>
        </div>

        ${this._confirmPower?u`
              <div class="confirm-bar">
                <span>${s?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434\u043D\u043E\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E?":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434\u043D\u043E\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E?"}</span>
                <button class="mini-btn" @click=${this._onTogglePower}>Да</button>
                <button class="mini-btn ghost" @click=${()=>{this._confirmPower=!1}}>Отмена</button>
              </div>
            `:c}

        ${o.length?u`
              <div class="control-row mode-row">
                <ha-icon class="row-icon" icon="mdi:format-list-bulleted"></ha-icon>
                <div class="select-wrap">
                  <label class="field-label" for="charger-mode">${t.labels.mode}</label>
                  <select
                    id="charger-mode"
                    class="mode-select"
                    ?disabled=${!_(n)}
                    .value=${_(n)?n?.state??"":""}
                    @change=${this._onModeChange}
                  >
                    ${_(n)?o.map(m=>u`<option value=${m.value} ?selected=${m.value===n?.state}>${m.label}</option>`):u`<option value="">—</option>`}
                  </select>
                </div>
              </div>
            `:c}

        <div class="control-row current-row">
          <ha-icon class="row-icon" icon="mdi:current-ac"></ha-icon>
          <label class="row-label" for="charger-current">${t.labels.current}</label>
          <input
            id="charger-current"
            class="current-slider"
            type="range"
            min=${a.current_min}
            max=${a.current_max}
            step=${a.current_step}
            .value=${String(p)}
            ?disabled=${!h}
            aria-label=${t.labels.current}
            @input=${this._onCurrentInput}
            @change=${this._onCurrentChange}
          />
          <span class="current-value">${h?`${p} A`:"\u2014"}</span>
        </div>
        ${l?u`<div class="hint warn">Ток устройства вне безопасного диапазона ${a.current_min}–${a.current_max} A</div>`:c}
      </section>
    `}render(){let t=this.config;if(!t)return u`<ha-card><div class="empty">Конфигурация не задана</div></ha-card>`;let e=this._state(t.entities.status),s=kt(_(e)?e?.state:void 0,t.labels.statuses),r=this._state(t.entities.temperature),n=k(r?.state,x(r)??"\xB0C",t.temperature_decimals),o=this._state(t.entities.total_energy),d=this._state(t.entities.session_energy),a=this._state(t.entities.power),p=this._state(t.entities.current),h=this._state(t.entities.switch),l=h?.state==="on",m=u`
      <div class="header">
        <div class="title-block">
          <div class="title">${t.title}</div>
          ${t.area?u`<div class="subtitle">${t.area}</div>`:c}
        </div>
        <div class="header-right">
          <span class="badge tone-${s.tone}">${s.label}</span>
          ${_(r)&&t.compact?u`<span class="temp-chip">${n}</span>`:c}
        </div>
      </div>
    `;return u`
      <ha-card>
        ${m}
        ${this._error?u`<div class="alert bad" role="alert">${this._error}</div>`:c}
        ${this._notice?u`<div class="alert info" role="status">${this._notice}</div>`:c}

        ${t.compact?u`
              <div class="compact-body">
                <div class="compact-stats">
                  <span class="compact-stat">${k(a?.state,x(a),t.power_decimals)}</span>
                  <span class="compact-sep">·</span>
                  <span class="compact-stat">${k(p?.state,"A",0)}</span>
                  <span class="compact-sep">·</span>
                  <span class="compact-stat">${k(d?.state,x(d),t.energy_decimals)}</span>
                </div>
                ${this._renderControls(t)}
              </div>
            `:u`
              <div class="layout">
                <section class="panel">
                  <h2 class="panel-title">${t.labels.section_info}</h2>
                  <div class="device-name">${t.device_label}</div>
                  <div class="device-integration">${t.integration}</div>
                  <div class="device-footer">
                    ${t.area?u`<span class="area-chip">${t.area}</span>`:c}
                    ${t.show_diagnostics_button&&t.device_id?u`
                          <button class="link-btn" @click=${this._downloadDiagnostics}>
                            <ha-icon icon="mdi:download"></ha-icon>
                            <span>${t.labels.diagnostics}</span>
                          </button>
                        `:c}
                  </div>
                </section>

                ${this._renderControls(t)}

                <section class="panel">
                  <h2 class="panel-title">${t.labels.section_sensors}</h2>
                  ${this._metricRow("mdi:lightning-bolt",t.labels.total_energy,o?.state,x(o),t.energy_decimals)}
                  ${this._metricRow("mdi:flash",t.labels.power,a?.state,x(a),t.power_decimals)}
                  ${this._metricRow("mdi:eye",t.labels.status,s.label)}
                  ${this._metricRow("mdi:lightning-bolt",t.labels.session_energy,d?.state,x(d),t.energy_decimals)}
                </section>

                <section class="panel">
                  <h2 class="panel-title">${t.labels.section_diagnostics}</h2>
                  ${this._metricRow("mdi:thermometer",t.labels.temperature,r?.state,x(r)??"\xB0C",t.temperature_decimals)}
                  <div class="state-line">
                    <span class="dot ${l?"on":""}"></span>
                    <span>${_(h)?l?"\u041F\u0438\u0442\u0430\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E":"\u041F\u0438\u0442\u0430\u043D\u0438\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E":"\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"}</span>
                  </div>
                </section>
              </div>
            `}
      </ha-card>
    `}};D.properties={hass:{attribute:!1},config:{attribute:!1},_draftCurrent:{state:!0},_confirmPower:{state:!0},_error:{state:!0},_notice:{state:!0}},D.styles=M`
    :host {
      display: block;
      --cc-surface: var(--ha-card-background, var(--card-background-color, #fff));
      --cc-border: var(--divider-color, rgba(0, 0, 0, 0.12));
      --cc-text: var(--primary-text-color, #1f2937);
      --cc-muted: var(--secondary-text-color, #6b7280);
      --cc-good: var(--state-icon-active-color, #2e7d32);
      --cc-warn: var(--warning-color, #ef6c00);
      --cc-bad: var(--error-color, #c62828);
      --cc-info: var(--primary-color, #1976d2);
    }

    ha-card {
      container-type: inline-size;
      background: var(--cc-surface);
      color: var(--cc-text);
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    .title {
      font-size: 22px;
      font-weight: 500;
      line-height: 1.2;
    }

    .subtitle {
      font-size: 13px;
      color: var(--cc-info);
      margin-top: 2px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .badge,
    .temp-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      background: color-mix(in srgb, var(--cc-muted) 12%, transparent);
      color: var(--cc-muted);
      white-space: nowrap;
    }

    .tone-good { background: color-mix(in srgb, var(--cc-good) 16%, transparent); color: var(--cc-good); }
    .tone-warn { background: color-mix(in srgb, var(--cc-warn) 16%, transparent); color: var(--cc-warn); }
    .tone-bad { background: color-mix(in srgb, var(--cc-bad) 16%, transparent); color: var(--cc-bad); }
    .tone-info { background: color-mix(in srgb, var(--cc-info) 16%, transparent); color: var(--cc-info); }

    .layout {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      align-items: start;
    }

    .panel {
      border: 1px solid var(--cc-border);
      border-radius: 12px;
      padding: 14px 16px;
      min-width: 0;
    }

    .panel-title {
      margin: 0 0 12px;
      font-size: 18px;
      font-weight: 500;
    }

    .device-name { font-size: 15px; font-weight: 500; }
    .device-integration { font-size: 13px; color: var(--cc-muted); margin-top: 2px; }
    .device-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px solid var(--cc-border);
    }

    .area-chip {
      background: color-mix(in srgb, #8d6e63 18%, transparent);
      color: var(--cc-text);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 13px;
    }

    .link-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: none;
      background: none;
      padding: 4px 0;
      color: var(--cc-info);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      text-align: left;
    }
    .link-btn ha-icon { --mdc-icon-size: 18px; }

    .control-row,
    .metric-row {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
    }
    .control-row + .control-row,
    .metric-row + .metric-row {
      border-top: 1px solid var(--cc-border);
      margin-top: 2px;
      padding-top: 6px;
    }

    .row-icon {
      --mdc-icon-size: 22px;
      color: var(--cc-muted);
      flex: 0 0 26px;
    }
    .row-label {
      flex: 1 1 auto;
      min-width: 0;
      font-size: 15px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row-value {
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .switch-btn {
      flex: 0 0 auto;
      width: 48px;
      height: 26px;
      border-radius: 999px;
      border: 1px solid var(--cc-border);
      background: color-mix(in srgb, var(--cc-muted) 28%, transparent);
      padding: 2px;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .switch-btn.is-on { background: var(--cc-info); border-color: var(--cc-info); }
    .switch-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .switch-knob {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transform: translateX(0);
      transition: transform 150ms ease;
    }
    .switch-btn.is-on .switch-knob { transform: translateX(22px); }

    .select-wrap {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      padding: 4px 0;
    }
    .field-label {
      font-size: 12px;
      color: var(--cc-muted);
    }
    .mode-select {
      width: 100%;
      background: color-mix(in srgb, var(--cc-muted) 10%, transparent);
      color: var(--cc-text);
      border: none;
      border-bottom: 1px solid var(--cc-muted);
      border-radius: 6px 6px 0 0;
      padding: 6px 8px;
      font: inherit;
      font-size: 15px;
    }
    .mode-select:disabled { opacity: 0.5; }

    .current-row { gap: 10px; }
    .current-slider {
      flex: 1 1 90px;
      min-width: 60px;
      accent-color: var(--cc-info);
      cursor: pointer;
    }
    .current-slider:disabled { opacity: 0.5; cursor: not-allowed; }
    .current-value {
      flex: 0 0 auto;
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      min-width: 44px;
      text-align: right;
    }

    .confirm-bar,
    .hint,
    .alert {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 8px;
      margin-top: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .confirm-bar { background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .hint.warn { color: var(--cc-warn); background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .alert.bad { color: var(--cc-bad); background: color-mix(in srgb, var(--cc-bad) 12%, transparent); }
    .alert.info { color: var(--cc-info); background: color-mix(in srgb, var(--cc-info) 12%, transparent); }

    .mini-btn {
      border: 1px solid var(--cc-border);
      border-radius: 6px;
      background: var(--cc-info);
      color: #fff;
      padding: 3px 10px;
      font: inherit;
      cursor: pointer;
    }
    .mini-btn.ghost { background: transparent; color: var(--cc-text); }

    .state-line {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--cc-border);
      font-size: 13px;
      color: var(--cc-muted);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--cc-muted);
    }
    .dot.on { background: var(--cc-good); }

    .compact-body { display: flex; flex-direction: column; gap: 10px; }
    .compact-stats {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--cc-muted);
      font-variant-numeric: tabular-nums;
    }
    .compact-stat { color: var(--cc-text); font-weight: 500; }
    .compact-sep { opacity: 0.5; }
    .empty { padding: 20px; text-align: center; color: var(--cc-muted); }

    @container (max-width: 620px) {
      .layout { grid-template-columns: 1fr; }
      .title { font-size: 19px; }
      .panel { padding: 12px; }
      .panel-title { font-size: 16px; }
    }
  `;customElements.get("car-charger-card")||customElements.define("car-charger-card",D);export{D as CarChargerCard};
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
