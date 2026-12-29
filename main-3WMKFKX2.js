var Db=Object.defineProperty,Nb=Object.defineProperties;var Mb=Object.getOwnPropertyDescriptors;var mu=Object.getOwnPropertySymbols;var xb=Object.prototype.hasOwnProperty,Tb=Object.prototype.propertyIsEnumerable;var pu=(e,n,t)=>n in e?Db(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t,E=(e,n)=>{for(var t in n||={})xb.call(n,t)&&pu(e,t,n[t]);if(mu)for(var t of mu(n))Tb.call(n,t)&&pu(e,t,n[t]);return e},B=(e,n)=>Nb(e,Mb(n));var Kr=[null],fi=[!1],un=1,Ab=null,se=Symbol("SIGNAL");function _(e){let n=Kr[0];return Kr[0]=e,n}function mi(){return Kr[0]}var zt={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Gt(e){if(fi[0])throw new Error("");let n=Kr[0];if(n===null)return;n.consumerOnSignalRead(e);let t=n.producersTail;if(t!==void 0&&t.producer===e)return;let r,o=n.recomputing;if(o&&(r=t!==void 0?t.nextProducer:n.producers,r!==void 0&&r.producer===e)){n.producersTail=r,r.lastReadVersion=e.version,r.knownValidAtEpoch=un;return}let i=e.consumersTail;if(i!==void 0&&i.consumer===n&&(!o||i.knownValidAtEpoch===un))return;let a=ar(n),s={producer:e,consumer:n,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:un,lastReadVersion:e.version,nextConsumer:void 0};n.producersTail=s,t!==void 0?t.nextProducer=s:n.producers=s,a&&vu(e,s)}function hu(){un++}function Wt(e){if(!(ar(e)&&!e.dirty)&&!(!e.dirty&&e.lastCleanEpoch===un)){if(!e.producerMustRecompute(e)&&!Jr(e)){ir(e);return}e.producerRecomputeValue(e),ir(e)}}function Ds(e){if(e.consumers===void 0)return;let n=fi[0];fi[0]=!0;try{for(let t=e.consumers;t!==void 0;t=t.nextConsumer){let r=t.consumer;r.dirty||kb(r)}}finally{fi[0]=n}}function Ns(){return Kr[0]?.consumerAllowSignalWrites!==!1}function kb(e){e.dirty=!0,Ds(e),e.consumerMarkedDirty?.(e)}function ir(e){e.dirty=!1,e.lastCleanEpoch=un}function qt(e){return e&&gu(e),_(e)}function gu(e){if(e.producersTail?.knownValidAtEpoch===un){let n=e.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}e.producersTail=void 0,e.recomputing=!0}function pn(e,n){_(n),e&&bu(e)}function bu(e){e.recomputing=!1;let n=e.producersTail,t=n!==void 0?n.nextProducer:e.producers;if(t!==void 0){if(ar(e))do t=Ms(t);while(t!==void 0);n!==void 0?n.nextProducer=void 0:e.producers=void 0}}function Jr(e){for(let n=e.producers;n!==void 0;n=n.nextProducer){let t=n.producer,r=n.lastReadVersion;if(r!==t.version||(Wt(t),r!==t.version))return!0}return!1}function hn(e){if(ar(e)){let n=e.producers;for(;n!==void 0;)n=Ms(n)}e.producers=void 0,e.producersTail=void 0,e.consumers=void 0,e.consumersTail=void 0}function vu(e,n){let t=e.consumersTail,r=ar(e);if(t!==void 0?(n.nextConsumer=t.nextConsumer,t.nextConsumer=n):(n.nextConsumer=void 0,e.consumers=n),n.prevConsumer=t,e.consumersTail=n,!r)for(let o=e.producers;o!==void 0;o=o.nextProducer)vu(o.producer,o)}function Ms(e){let n=e.producer,t=e.nextProducer,r=e.nextConsumer,o=e.prevConsumer;if(e.nextConsumer=void 0,e.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:n.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(n.consumers=r,!ar(n)){let i=n.producers;for(;i!==void 0;)i=Ms(i)}return t}function ar(e){return e.consumerIsAlwaysLive||e.consumers!==void 0}function eo(e){Ab?.(e)}function to(e,n){return Object.is(e,n)}function no(e,n){let t=Object.create(Rb);t.computation=e,n!==void 0&&(t.equal=n);let r=()=>{if(Wt(t),Gt(t),t.value===je)throw t.error;return t.value};return r[se]=t,eo(t),r}var fn=Symbol("UNSET"),mn=Symbol("COMPUTING"),je=Symbol("ERRORED"),Rb=B(E({},zt),{value:fn,dirty:!0,error:null,equal:to,kind:"computed",producerMustRecompute(e){return e.value===fn||e.value===mn},producerRecomputeValue(e){if(e.value===mn)throw new Error("");let n=e.value;e.value=mn;let t=qt(e),r,o=!1;try{r=e.computation(),_(null),o=n!==fn&&n!==je&&r!==je&&e.equal(n,r),e.error=null}catch(i){r=je,e.error=i}finally{pn(e,t)}if(o){e.value=n;return}e.value=r,e.version++}});function Ob(){throw new Error}var yu=Ob;function _u(e){yu(e)}function xs(e){yu=e}var Pb=null;function Ts(e,n){let t=Object.create(ro);t.value=e,n!==void 0&&(t.equal=n);let r=()=>wu(t);return r[se]=t,eo(t),[r,a=>Zt(t,a),a=>pi(t,a)]}function wu(e){return Gt(e),e.value}function Zt(e,n){Ns()||_u(e),e.equal(e.value,n)||(e.value=n,Fb(e))}function pi(e,n){Ns()||_u(e),Zt(e,n(e.value))}var ro=B(E({},zt),{equal:to,value:void 0,kind:"signal"});function Fb(e){e.version++,hu(),Ds(e),Pb?.(e)}var As=B(E({},zt),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function ks(e){if(e.dirty=!1,e.version>0&&!Jr(e))return;e.version++;let n=qt(e);try{e.cleanup(),e.fn()}finally{pn(e,n)}}var Rs=[void 0];function hi(){return Rs[0]}function ot(e){let n=Rs[0];return Rs[0]=e,n}var Eu=Symbol("NotFound");function sr(e){return e===Eu||e?.name==="\u0275NotFound"}function Os(e,n,t){let r=Object.create(Lb);r.source=e,r.computation=n,t!=null&&(r.equal=t);let i=()=>{if(Wt(r),Gt(r),r.value===je)throw r.error;return r.value};return i[se]=r,eo(r),i}function Ps(e,n){Wt(e),Zt(e,n),ir(e),e.error=null}function Iu(e,n){if(Wt(e),e.value===je)throw e.error;pi(e,n),ir(e)}var Lb=B(E({},zt),{value:fn,dirty:!0,error:null,equal:to,kind:"linkedSignal",producerMustRecompute(e){return e.value===fn||e.value===mn},producerRecomputeValue(e){if(e.value===mn)throw new Error("");let n=e.value;e.value=mn;let t=qt(e),r,o=!1;try{let i=e.source(),a=n!==fn&&n!==je,s=a?{source:e.sourceValue,value:n}:void 0;r=e.computation(i,s),e.sourceValue=i,_(null),o=a&&r!==je&&e.equal(n,r),e.error=null}catch(i){r=je,e.error=i}finally{pn(e,t)}if(o){e.value=n;return}e.value=r,e.version++}});function Cu(e){let n=_(null);try{return e()}finally{_(n)}}function S(e){return typeof e=="function"}function gi(e){let t=e(r=>{Error.call(r),r.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var bi=gi(e=>function(t){e(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((r,o)=>`${o+1}) ${r.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function oo(e,n){if(e){let t=e.indexOf(n);0<=t&&e.splice(t,1)}}var fe=class e{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let i of t)i.remove(this);else t.remove(this);let{initialTeardown:r}=this;if(S(r))try{r()}catch(i){n=i instanceof bi?i.errors:[i]}let{_finalizers:o}=this;if(o){this._finalizers=null;for(let i of o)try{Su(i)}catch(a){n=n??[],a instanceof bi?n=[...n,...a.errors]:n.push(a)}}if(n)throw new bi(n)}}add(n){var t;if(n&&n!==this)if(this.closed)Su(n);else{if(n instanceof e){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(n)}}_hasParent(n){let{_parentage:t}=this;return t===n||Array.isArray(t)&&t.includes(n)}_addParent(n){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(n),t):t?[t,n]:n}_removeParent(n){let{_parentage:t}=this;t===n?this._parentage=null:Array.isArray(t)&&oo(t,n)}remove(n){let{_finalizers:t}=this;t&&oo(t,n),n instanceof e&&n._removeParent(this)}};fe.EMPTY=(()=>{let e=new fe;return e.closed=!0,e})();var Fs=fe.EMPTY;function vi(e){return e instanceof fe||e&&"closed"in e&&S(e.remove)&&S(e.add)&&S(e.unsubscribe)}function Su(e){S(e)?e():e.unsubscribe()}var Ye={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var cr={setTimeout(e,n,...t){let{delegate:r}=cr;return r?.setTimeout?r.setTimeout(e,n,...t):setTimeout(e,n,...t)},clearTimeout(e){let{delegate:n}=cr;return(n?.clearTimeout||clearTimeout)(e)},delegate:void 0};function yi(e){cr.setTimeout(()=>{let{onUnhandledError:n}=Ye;if(n)n(e);else throw e})}function io(){}var Du=Ls("C",void 0,void 0);function Nu(e){return Ls("E",void 0,e)}function Mu(e){return Ls("N",e,void 0)}function Ls(e,n,t){return{kind:e,value:n,error:t}}var gn=null;function lr(e){if(Ye.useDeprecatedSynchronousErrorHandling){let n=!gn;if(n&&(gn={errorThrown:!1,error:null}),e(),n){let{errorThrown:t,error:r}=gn;if(gn=null,t)throw r}}else e()}function xu(e){Ye.useDeprecatedSynchronousErrorHandling&&gn&&(gn.errorThrown=!0,gn.error=e)}var bn=class extends fe{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,vi(n)&&n.add(this)):this.destination=Bb}static create(n,t,r){return new bt(n,t,r)}next(n){this.isStopped?js(Mu(n),this):this._next(n)}error(n){this.isStopped?js(Nu(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?js(Du,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},Vb=Function.prototype.bind;function Vs(e,n){return Vb.call(e,n)}var Bs=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:t}=this;if(t.next)try{t.next(n)}catch(r){_i(r)}}error(n){let{partialObserver:t}=this;if(t.error)try{t.error(n)}catch(r){_i(r)}else _i(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(t){_i(t)}}},bt=class extends bn{constructor(n,t,r){super();let o;if(S(n)||!n)o={next:n??void 0,error:t??void 0,complete:r??void 0};else{let i;this&&Ye.useDeprecatedNextContext?(i=Object.create(n),i.unsubscribe=()=>this.unsubscribe(),o={next:n.next&&Vs(n.next,i),error:n.error&&Vs(n.error,i),complete:n.complete&&Vs(n.complete,i)}):o=n}this.destination=new Bs(o)}};function _i(e){Ye.useDeprecatedSynchronousErrorHandling?xu(e):yi(e)}function jb(e){throw e}function js(e,n){let{onStoppedNotification:t}=Ye;t&&cr.setTimeout(()=>t(e,n))}var Bb={closed:!0,next:io,error:jb,complete:io};var dr=typeof Symbol=="function"&&Symbol.observable||"@@observable";function ur(e){return e}function Tu(e){return e.length===0?ur:e.length===1?e[0]:function(t){return e.reduce((r,o)=>o(r),t)}}var P=class e{constructor(n){n&&(this._subscribe=n)}lift(n){let t=new e;return t.source=this,t.operator=n,t}subscribe(n,t,r){let o=Ub(n)?n:new bt(n,t,r);return lr(()=>{let{operator:i,source:a}=this;o.add(i?i.call(o,a):a?this._subscribe(o):this._trySubscribe(o))}),o}_trySubscribe(n){try{return this._subscribe(n)}catch(t){n.error(t)}}forEach(n,t){return t=Au(t),new t((r,o)=>{let i=new bt({next:a=>{try{n(a)}catch(s){o(s),i.unsubscribe()}},error:o,complete:r});this.subscribe(i)})}_subscribe(n){var t;return(t=this.source)===null||t===void 0?void 0:t.subscribe(n)}[dr](){return this}pipe(...n){return Tu(n)(this)}toPromise(n){return n=Au(n),new n((t,r)=>{let o;this.subscribe(i=>o=i,i=>r(i),()=>t(o))})}};P.create=e=>new P(e);function Au(e){var n;return(n=e??Ye.Promise)!==null&&n!==void 0?n:Promise}function Hb(e){return e&&S(e.next)&&S(e.error)&&S(e.complete)}function Ub(e){return e&&e instanceof bn||Hb(e)&&vi(e)}function $b(e){return S(e?.lift)}function J(e){return n=>{if($b(n))return n.lift(function(t){try{return e(t,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function re(e,n,t,r,o){return new Hs(e,n,t,r,o)}var Hs=class extends bn{constructor(n,t,r,o,i,a){super(n),this.onFinalize=i,this.shouldUnsubscribe=a,this._next=t?function(s){try{t(s)}catch(c){n.error(c)}}:super._next,this._error=o?function(s){try{o(s)}catch(c){n.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};var ku=gi(e=>function(){e(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var me=class extends P{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let t=new wi(this,this);return t.operator=n,t}_throwIfClosed(){if(this.closed)throw new ku}next(n){lr(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let t of this.currentObservers)t.next(n)}})}error(n){lr(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:t}=this;for(;t.length;)t.shift().error(n)}})}complete(){lr(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:t,isStopped:r,observers:o}=this;return t||r?Fs:(this.currentObservers=null,o.push(n),new fe(()=>{this.currentObservers=null,oo(o,n)}))}_checkFinalizedStatuses(n){let{hasError:t,thrownError:r,isStopped:o}=this;t?n.error(r):o&&n.complete()}asObservable(){let n=new P;return n.source=this,n}};me.create=(e,n)=>new wi(e,n);var wi=class extends me{constructor(n,t){super(),this.destination=n,this.source=t}next(n){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.next)===null||r===void 0||r.call(t,n)}error(n){var t,r;(r=(t=this.destination)===null||t===void 0?void 0:t.error)===null||r===void 0||r.call(t,n)}complete(){var n,t;(t=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||t===void 0||t.call(n)}_subscribe(n){var t,r;return(r=(t=this.source)===null||t===void 0?void 0:t.subscribe(n))!==null&&r!==void 0?r:Fs}};var vn=class extends me{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let t=super._subscribe(n);return!t.closed&&n.next(this._value),t}getValue(){let{hasError:n,thrownError:t,_value:r}=this;if(n)throw t;return this._throwIfClosed(),r}next(n){super.next(this._value=n)}};var Ru=new P(e=>e.complete());function Ou(e){return e&&S(e.schedule)}function Pu(e){return e[e.length-1]}function Fu(e){return S(Pu(e))?e.pop():void 0}function Lu(e){return Ou(Pu(e))?e.pop():void 0}function ju(e,n,t,r){function o(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function s(d){try{l(r.next(d))}catch(u){a(u)}}function c(d){try{l(r.throw(d))}catch(u){a(u)}}function l(d){d.done?i(d.value):o(d.value).then(s,c)}l((r=r.apply(e,n||[])).next())})}function Vu(e){var n=typeof Symbol=="function"&&Symbol.iterator,t=n&&e[n],r=0;if(t)return t.call(e);if(e&&typeof e.length=="number")return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function yn(e){return this instanceof yn?(this.v=e,this):new yn(e)}function Bu(e,n,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=t.apply(e,n||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),o[Symbol.asyncIterator]=function(){return this},o;function a(f){return function(h){return Promise.resolve(h).then(f,u)}}function s(f,h){r[f]&&(o[f]=function(I){return new Promise(function(w,T){i.push([f,I,w,T])>1||c(f,I)})},h&&(o[f]=h(o[f])))}function c(f,h){try{l(r[f](h))}catch(I){p(i[0][3],I)}}function l(f){f.value instanceof yn?Promise.resolve(f.value.v).then(d,u):p(i[0][2],f)}function d(f){c("next",f)}function u(f){c("throw",f)}function p(f,h){f(h),i.shift(),i.length&&c(i[0][0],i[0][1])}}function Hu(e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=e[Symbol.asyncIterator],t;return n?n.call(e):(e=typeof Vu=="function"?Vu(e):e[Symbol.iterator](),t={},r("next"),r("throw"),r("return"),t[Symbol.asyncIterator]=function(){return this},t);function r(i){t[i]=e[i]&&function(a){return new Promise(function(s,c){a=e[i](a),o(s,c,a.done,a.value)})}}function o(i,a,s,c){Promise.resolve(c).then(function(l){i({value:l,done:s})},a)}}var fr=(e=>e&&typeof e.length=="number"&&typeof e!="function");function Ei(e){return S(e?.then)}function Ii(e){return S(e[dr])}function Ci(e){return Symbol.asyncIterator&&S(e?.[Symbol.asyncIterator])}function Si(e){return new TypeError(`You provided ${e!==null&&typeof e=="object"?"an invalid object":`'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function zb(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Di=zb();function Ni(e){return S(e?.[Di])}function Mi(e){return Bu(this,arguments,function*(){let t=e.getReader();try{for(;;){let{value:r,done:o}=yield yn(t.read());if(o)return yield yn(void 0);yield yield yn(r)}}finally{t.releaseLock()}})}function xi(e){return S(e?.getReader)}function oe(e){if(e instanceof P)return e;if(e!=null){if(Ii(e))return Gb(e);if(fr(e))return Wb(e);if(Ei(e))return qb(e);if(Ci(e))return Uu(e);if(Ni(e))return Zb(e);if(xi(e))return Yb(e)}throw Si(e)}function Gb(e){return new P(n=>{let t=e[dr]();if(S(t.subscribe))return t.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function Wb(e){return new P(n=>{for(let t=0;t<e.length&&!n.closed;t++)n.next(e[t]);n.complete()})}function qb(e){return new P(n=>{e.then(t=>{n.closed||(n.next(t),n.complete())},t=>n.error(t)).then(null,yi)})}function Zb(e){return new P(n=>{for(let t of e)if(n.next(t),n.closed)return;n.complete()})}function Uu(e){return new P(n=>{Qb(e,n).catch(t=>n.error(t))})}function Yb(e){return Uu(Mi(e))}function Qb(e,n){var t,r,o,i;return ju(this,void 0,void 0,function*(){try{for(t=Hu(e);r=yield t.next(),!r.done;){let a=r.value;if(n.next(a),n.closed)return}}catch(a){o={error:a}}finally{try{r&&!r.done&&(i=t.return)&&(yield i.call(t))}finally{if(o)throw o.error}}n.complete()})}function Be(e,n,t,r=0,o=!1){let i=n.schedule(function(){t(),o?e.add(this.schedule(null,r)):this.unsubscribe()},r);if(e.add(i),!o)return i}function Ti(e,n=0){return J((t,r)=>{t.subscribe(re(r,o=>Be(r,e,()=>r.next(o),n),()=>Be(r,e,()=>r.complete(),n),o=>Be(r,e,()=>r.error(o),n)))})}function Ai(e,n=0){return J((t,r)=>{r.add(e.schedule(()=>t.subscribe(r),n))})}function $u(e,n){return oe(e).pipe(Ai(n),Ti(n))}function zu(e,n){return oe(e).pipe(Ai(n),Ti(n))}function Gu(e,n){return new P(t=>{let r=0;return n.schedule(function(){r===e.length?t.complete():(t.next(e[r++]),t.closed||this.schedule())})})}function Wu(e,n){return new P(t=>{let r;return Be(t,n,()=>{r=e[Di](),Be(t,n,()=>{let o,i;try{({value:o,done:i}=r.next())}catch(a){t.error(a);return}i?t.complete():t.next(o)},0,!0)}),()=>S(r?.return)&&r.return()})}function ki(e,n){if(!e)throw new Error("Iterable cannot be null");return new P(t=>{Be(t,n,()=>{let r=e[Symbol.asyncIterator]();Be(t,n,()=>{r.next().then(o=>{o.done?t.complete():t.next(o.value)})},0,!0)})})}function qu(e,n){return ki(Mi(e),n)}function Zu(e,n){if(e!=null){if(Ii(e))return $u(e,n);if(fr(e))return Gu(e,n);if(Ei(e))return zu(e,n);if(Ci(e))return ki(e,n);if(Ni(e))return Wu(e,n);if(xi(e))return qu(e,n)}throw Si(e)}function ao(e,n){return n?Zu(e,n):oe(e)}function Qe(...e){let n=Lu(e);return ao(e,n)}function Us(e,n){let t=S(e)?e:()=>e,r=o=>o.error(t());return new P(n?o=>n.schedule(r,0,o):r)}function ce(e,n){return J((t,r)=>{let o=0;t.subscribe(re(r,i=>{r.next(e.call(n,i,o++))}))})}var{isArray:Xb}=Array;function Kb(e,n){return Xb(n)?e(...n):e(n)}function Ri(e){return ce(n=>Kb(e,n))}var{isArray:Jb}=Array,{getPrototypeOf:ev,prototype:tv,keys:nv}=Object;function Yu(e){if(e.length===1){let n=e[0];if(Jb(n))return{args:n,keys:null};if(rv(n)){let t=nv(n);return{args:t.map(r=>n[r]),keys:t}}}return{args:e,keys:null}}function rv(e){return e&&typeof e=="object"&&ev(e)===tv}function Qu(e,n){return e.reduce((t,r,o)=>(t[r]=n[o],t),{})}function Xu(e,n,t,r,o,i,a,s){let c=[],l=0,d=0,u=!1,p=()=>{u&&!c.length&&!l&&n.complete()},f=I=>l<r?h(I):c.push(I),h=I=>{i&&n.next(I),l++;let w=!1;oe(t(I,d++)).subscribe(re(n,T=>{o?.(T),i?f(T):n.next(T)},()=>{w=!0},void 0,()=>{if(w)try{for(l--;c.length&&l<r;){let T=c.shift();a?Be(n,a,()=>h(T)):h(T)}p()}catch(T){n.error(T)}}))};return e.subscribe(re(n,f,()=>{u=!0,p()})),()=>{s?.()}}function mr(e,n,t=1/0){return S(n)?mr((r,o)=>ce((i,a)=>n(r,i,o,a))(oe(e(r,o))),t):(typeof n=="number"&&(t=n),J((r,o)=>Xu(r,o,e,t)))}function _n(...e){let n=Fu(e),{args:t,keys:r}=Yu(e),o=new P(i=>{let{length:a}=t;if(!a){i.complete();return}let s=new Array(a),c=a,l=a;for(let d=0;d<a;d++){let u=!1;oe(t[d]).subscribe(re(i,p=>{u||(u=!0,l--),s[d]=p},()=>c--,void 0,()=>{(!c||!u)&&(l||i.next(r?Qu(r,s):s),i.complete())}))}});return n?o.pipe(Ri(n)):o}var ov=["addListener","removeListener"],iv=["addEventListener","removeEventListener"],av=["on","off"];function so(e,n,t,r){if(S(t)&&(r=t,t=void 0),r)return so(e,n,t).pipe(Ri(r));let[o,i]=lv(e)?iv.map(a=>s=>e[a](n,s,t)):sv(e)?ov.map(Ku(e,n)):cv(e)?av.map(Ku(e,n)):[];if(!o&&fr(e))return mr(a=>so(a,n,t))(oe(e));if(!o)throw new TypeError("Invalid event target");return new P(a=>{let s=(...c)=>a.next(1<c.length?c:c[0]);return o(s),()=>i(s)})}function Ku(e,n){return t=>r=>e[t](n,r)}function sv(e){return S(e.addListener)&&S(e.removeListener)}function cv(e){return S(e.on)&&S(e.off)}function lv(e){return S(e.addEventListener)&&S(e.removeEventListener)}function co(e,n){return J((t,r)=>{let o=0;t.subscribe(re(r,i=>e.call(n,i,o++)&&r.next(i)))})}function Oi(e){return J((n,t)=>{let r=null,o=!1,i;r=n.subscribe(re(t,void 0,void 0,a=>{i=oe(e(a,Oi(e)(n))),r?(r.unsubscribe(),r=null,i.subscribe(t)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(t))})}function $s(e,n){return S(n)?mr(e,n,1):mr(e,1)}function lo(e){return e<=0?()=>Ru:J((n,t)=>{let r=0;n.subscribe(re(t,o=>{++r<=e&&(t.next(o),e<=r&&t.complete())}))})}function zs(e,n=ur){return e=e??dv,J((t,r)=>{let o,i=!0;t.subscribe(re(r,a=>{let s=n(a);(i||!e(o,s))&&(i=!1,o=s,r.next(a))}))})}function dv(e,n){return e===n}function uo(e){return J((n,t)=>{try{n.subscribe(t)}finally{t.add(e)}})}function Ws(e={}){let{connector:n=()=>new me,resetOnError:t=!0,resetOnComplete:r=!0,resetOnRefCountZero:o=!0}=e;return i=>{let a,s,c,l=0,d=!1,u=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=c=void 0,d=u=!1},h=()=>{let I=a;f(),I?.unsubscribe()};return J((I,w)=>{l++,!u&&!d&&p();let T=c=c??n();w.add(()=>{l--,l===0&&!u&&!d&&(s=Gs(h,o))}),T.subscribe(w),!a&&l>0&&(a=new bt({next:O=>T.next(O),error:O=>{u=!0,p(),s=Gs(f,t,O),T.error(O)},complete:()=>{d=!0,p(),s=Gs(f,r),T.complete()}}),oe(I).subscribe(a))})(i)}}function Gs(e,n,...t){if(n===!0){e();return}if(n===!1)return;let r=new bt({next:()=>{r.unsubscribe(),e()}});return oe(n(...t)).subscribe(r)}function qs(e){return co((n,t)=>e<=t)}function Zs(e){return J((n,t)=>{oe(e).subscribe(re(t,()=>t.complete(),io)),!t.closed&&n.subscribe(t)})}function fo(e,n,t){let r=S(e)||n||t?{next:e,error:n,complete:t}:e;return r?J((o,i)=>{var a;(a=r.subscribe)===null||a===void 0||a.call(r);let s=!0;o.subscribe(re(i,c=>{var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},()=>{var c;s=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},c=>{var l;s=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},()=>{var c,l;s&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):ur}var cc="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",y=class extends Error{code;constructor(n,t){super(Yt(n,t)),this.code=n}};function uv(e){return`NG0${Math.abs(e)}`}function Yt(e,n){return`${uv(e)}${n?": "+n:""}`}function G(e){for(let n in e)if(e[n]===G)return n;throw Error("")}function rf(e,n){for(let t in n)Object.hasOwn(n,t)&&!Object.hasOwn(e,t)&&(e[t]=n[t])}function Hi(e){if(typeof e=="string")return e;if(Array.isArray(e))return`[${e.map(Hi).join(", ")}]`;if(e==null)return""+e;let n=e.overriddenName||e.name;if(n)return`${n}`;let t=e.toString();if(t==null)return""+t;let r=t.indexOf(`
`);return r>=0?t.slice(0,r):t}function Ui(e,n){return e?n?`${e} ${n}`:e:n||""}var fv=G({__forward_ref__:G});function He(e){return e.__forward_ref__=He,e}function we(e){return lc(e)?e():e}function lc(e){return typeof e=="function"&&Object.hasOwn(e,fv)&&e.__forward_ref__===He}function L(e){return{token:e.token,providedIn:e.providedIn||null,factory:e.factory,value:void 0}}function ae(e){return{providers:e.providers||[],imports:e.imports||[]}}function $i(e){return mv(e,zi)}function mv(e,n){return Object.hasOwn(e,n)&&e[n]||null}function pv(e){let n=e?.[zi]??null;return n||null}function Qs(e){return e&&Object.hasOwn(e,Fi)?e[Fi]:null}var zi=G({\u0275prov:G}),Fi=G({\u0275inj:G}),g=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,t){this._desc=n,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=L({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function dc(e){return e&&!!e.\u0275providers}var bo=G({\u0275cmp:G}),vo=G({\u0275dir:G}),uc=G({\u0275pipe:G});var po=G({\u0275fac:G}),Dn=G({__NG_ELEMENT_ID__:G}),Ju=G({__NG_ENV_ID__:G});function Qt(e){return fc(e,"@Component"),e[bo]||null}function Gi(e){return fc(e,"@Directive"),e[vo]||null}function of(e){return fc(e,"@Pipe"),e[uc]||null}function fc(e,n){if(e==null)throw new y(-919,!1)}function af(e){return typeof e=="string"?e:e==null?"":String(e)}var sf=G({ngErrorCode:G}),hv=G({ngErrorMessage:G}),gv=G({ngTokenPath:G});function mc(e,n){return cf("",-200,n)}function Wi(e,n){throw new y(-201,!1)}function cf(e,n,t){let r=new y(n,e);return r[sf]=n,r[hv]=e,t&&(r[gv]=t),r}function bv(e){return e[sf]}var Xs;function lf(){return Xs}function Pe(e){let n=Xs;return Xs=e,n}function pc(e,n,t){let r=$i(e);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(t&8)return null;if(n!==void 0)return n;Wi(e,"")}var gr=globalThis;var vv={},wn=vv,yv="__NG_DI_FLAG__",Ks=class{injector;constructor(n){this.injector=n}retrieve(n,t){let r=En(t)||0;try{return this.injector.get(n,r&8?null:wn,r)}catch(o){if(sr(o))return o;throw o}}};function _v(e,n=0){let t=hi();if(t===void 0)throw new y(-203,!1);if(t===null)return pc(e,void 0,n);{let r=wv(n),o=t.retrieve(e,r);if(sr(o)){if(r.optional)return null;throw o}return o}}function x(e,n=0){return(lf()||_v)(we(e),n)}function m(e,n){return x(e,En(n))}function En(e){return typeof e>"u"||typeof e=="number"?e:0|(e.optional&&8)|(e.host&&1)|(e.self&&2)|(e.skipSelf&&4)}function wv(e){return{optional:!!(e&8),host:!!(e&1),self:!!(e&2),skipSelf:!!(e&4)}}function Js(e){let n=[];for(let t=0;t<e.length;t++){let r=we(e[t]);if(Array.isArray(r)){if(r.length===0)throw new y(900,!1);let o,i=0;for(let a=0;a<r.length;a++){let s=r[a],c=Ev(s);typeof c=="number"?c===-1?o=s.token:i|=c:o=s}n.push(x(o,i))}else n.push(x(r))}return n}function Ev(e){return e[yv]}function In(e,n){let t=Object.hasOwn(e,po);return t?e[po]:null}function df(e,n,t){if(e.length!==n.length)return!1;for(let r=0;r<e.length;r++){let o=e[r],i=n[r];if(t&&(o=t(o),i=t(i)),i!==o)return!1}return!0}function uf(e){return e.flat(Number.POSITIVE_INFINITY)}function qi(e,n){e.forEach(t=>Array.isArray(t)?qi(t,n):n(t))}function hc(e,n,t){n>=e.length?e.push(t):e.splice(n,0,t)}function yo(e,n){return n>=e.length-1?e.pop():e.splice(n,1)[0]}function ff(e,n){let t=[];for(let r=0;r<e;r++)t.push(n);return t}function mf(e,n,t,r){let o=e.length;if(o==n)e.push(t,r);else if(o===1)e.push(r,e[0]),e[0]=t;else{for(o--,e.push(e[o-1],e[o]);o>n;){let i=o-2;e[o]=e[i],o--}e[n]=t,e[n+1]=r}}function Zi(e,n,t){let r=br(e,n);return r>=0?e[r|1]=t:(r=~r,mf(e,r,n,t)),r}function Yi(e,n){let t=br(e,n);if(t>=0)return e[t|1]}function br(e,n){return Iv(e,n,1)}function Iv(e,n,t){let r=0,o=e.length>>t;for(;o!==r;){let i=r+(o-r>>1),a=e[i<<t];if(n===a)return i<<t;a>n?o=i:r=i+1}return~(o<<t)}var Xt={},Ce=[],vr=new g(""),gc=new g("",-1),bc=new g(""),hr=class{get(n,t=wn){if(t===wn){let o=cf("",-201);throw o.name="\u0275NotFound",o}return t}};function Nn(e){return{\u0275providers:e}}function pf(...e){return{\u0275providers:vc(!0,e),\u0275fromNgModule:!0}}function vc(e,...n){let t=[],r=new Set,o,i=a=>{t.push(a)};return qi(n,a=>{let s=a;Li(s,i,[],r)&&(o||=[],o.push(s))}),o!==void 0&&hf(o,i),t}function hf(e,n){for(let t=0;t<e.length;t++){let{ngModule:r,providers:o}=e[t];yc(o,i=>{n(i,r)})}}function Li(e,n,t,r){if(e=we(e),!e)return!1;let o=null,i=Qs(e),a=!i&&Qt(e);if(!i&&!a){let c=e.ngModule;if(i=Qs(c),i)o=c;else return!1}else{if(a&&!a.standalone)return!1;o=e}let s=r.has(o);if(a){if(s)return!1;if(r.add(o),a.dependencies){let c=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let l of c)Li(l,n,t,r)}}else if(i){if(i.imports!=null&&!s){r.add(o);let l;qi(i.imports,d=>{Li(d,n,t,r)&&(l||=[],l.push(d))}),l!==void 0&&hf(l,n)}if(!s){let l=In(o)||(()=>new o);n({provide:o,useFactory:l,deps:Ce},o),n({provide:bc,useValue:o,multi:!0},o),n({provide:vr,useValue:()=>x(o),multi:!0},o)}let c=i.providers;if(c!=null&&!s){let l=e;yc(c,d=>{n(d,l)})}}else return!1;return o!==e&&e.providers!==void 0}function yc(e,n){for(let t of e)dc(t)&&(t=t.\u0275providers),Array.isArray(t)?yc(t,n):n(t)}var Cv=G({provide:String,useValue:G});function gf(e){return e!==null&&typeof e=="object"&&Cv in e}function Sv(e){return!!(e&&e.useExisting)}function Dv(e){return!!(e&&e.useFactory)}function Cn(e){return typeof e=="function"}function bf(e){return!!e.useClass}var _o=new g(""),Pi={},ef={},Ys;function yr(){return Ys===void 0&&(Ys=new hr),Ys}var Te=class{},Sn=class extends Te{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,t,r,o){super(),this.parent=t,this.source=r,this.scopes=o,tc(n,a=>this.processProvider(a)),this.records.set(gc,pr(void 0,this)),o.has("environment")&&this.records.set(Te,pr(void 0,this));let i=this.records.get(_o);i!=null&&typeof i.value=="string"&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(bc,Ce,{self:!0}))}retrieve(n,t){let r=En(t)||0;try{return this.get(n,wn,r)}catch(o){if(sr(o))return o;throw o}}destroy(){mo(this),this._destroyed=!0;let n=_(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of t)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),_(n)}}onDestroy(n){return mo(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){mo(this);let t=ot(this),r=Pe(void 0),o;try{return n()}finally{ot(t),Pe(r)}}get(n,t=wn,r){if(mo(this),Object.hasOwn(n,Ju))return n[Ju](this);let o=En(r),i,a=ot(this),s=Pe(void 0);try{if(!(o&4)){let l=this.records.get(n);if(l===void 0){let d=Av(n)&&$i(n);d&&this.injectableDefInScope(d)?l=pr(ec(n),Pi):l=null,this.records.set(n,l)}if(l!=null)return this.hydrate(n,l,o)}let c=o&2?yr():this.parent;return t=o&8&&t===wn?null:t,c.get(n,t)}catch(c){let l=bv(c);throw l===-200||l===-201?new y(l,null):c}finally{Pe(s),ot(a)}}resolveInjectorInitializers(){let n=_(null),t=ot(this),r=Pe(void 0),o;try{let i=this.get(vr,Ce,{self:!0});for(let a of i)a()}finally{ot(t),Pe(r),_(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=we(n);let t=Cn(n)?n:we(n&&n.provide),r=Mv(n);if(!Cn(n)&&n.multi===!0){let o=this.records.get(t);o||(o=pr(void 0,Pi,!0),o.factory=()=>Js(o.multi),this.records.set(t,o)),t=n,o.multi.push(n)}this.records.set(t,r)}hydrate(n,t,r){let o=_(null);try{if(t.value===ef)throw mc("");return t.value===Pi&&(t.value=ef,t.value=t.factory(void 0,r)),typeof t.value=="object"&&t.value&&Tv(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{_(o)}}injectableDefInScope(n){if(!n.providedIn)return!1;let t=we(n.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(n){let t=this._onDestroyHooks.indexOf(n);t!==-1&&this._onDestroyHooks.splice(t,1)}};function ec(e){let n=$i(e),t=n!==null?n.factory:In(e);if(t!==null)return t;if(e instanceof g)throw new y(-204,!1);if(e instanceof Function)return Nv(e);throw new y(-204,!1)}function Nv(e){if(e.length>0)throw new y(-204,!1);let t=pv(e);return t!==null?()=>t.factory(e):()=>new e}function Mv(e){if(gf(e))return pr(void 0,e.useValue);{let n=_c(e);return pr(n,Pi)}}function _c(e,n,t){let r;if(Cn(e)){let o=we(e);return In(o)||ec(o)}else if(gf(e))r=()=>we(e.useValue);else if(Dv(e))r=()=>e.useFactory(...Js(e.deps||[]));else if(Sv(e))r=(o,i)=>x(we(e.useExisting),i!==void 0&&i&8?8:void 0);else{let o=we(e&&(e.useClass||e.provide));if(xv(e))r=()=>new o(...Js(e.deps));else return In(o)||ec(o)}return r}function mo(e){if(e.destroyed)throw new y(-205,!1)}function pr(e,n,t=!1){return{factory:e,value:n,multi:t?[]:void 0}}function xv(e){return!!e.deps}function Tv(e){return e!==null&&typeof e=="object"&&typeof e.ngOnDestroy=="function"}function Av(e){return typeof e=="function"||typeof e=="object"&&e.ngMetadataName==="InjectionToken"}function tc(e,n){for(let t of e)Array.isArray(t)?tc(t,n):t&&dc(t)?tc(t.\u0275providers,n):n(t)}function _r(e,n){let t;e instanceof Sn?(mo(e),t=e):t=new Ks(e);let r,o=ot(t),i=Pe(void 0);try{return n()}finally{ot(o),Pe(i)}}function vf(){return lf()!==void 0||hi()!=null}var Xe=0,C=1,D=2,ie=3,Ue=4,be=5,Mn=6,wr=7,Ee=8,it=9,at=10,X=11,Er=12,wc=13,Ir=14,De=15,Et=16,xn=17,st=18,wo=19,Ec=20,vt=21,Qi=22,yt=23,Fe=24,Tn=25,yf=26,Cr=27,pe=28,_f=1;var Kt=7,Eo=8,An=9,Ne=10;function It(e){return Array.isArray(e)&&typeof e[_f]=="object"}function $e(e){return Array.isArray(e)&&e[_f]===!0}function Ic(e){return(e.flags&4)!==0}function Ct(e){return e.componentOffset>-1}function Xi(e){return(e.flags&1)===1}function St(e){return!!e.template}function Sr(e){return(e[D]&512)!==0}function kn(e){return(e[D]&256)===256}var Me=(function(e){return e[e.NONE=0]="NONE",e[e.HTML=1]="HTML",e[e.STYLE=2]="STYLE",e[e.SCRIPT=3]="SCRIPT",e[e.URL=4]="URL",e[e.RESOURCE_URL=5]="RESOURCE_URL",e[e.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",e})(Me||{});var Io="svg",Cc="math";function Ie(e){for(;Array.isArray(e);)e=e[Xe];return e}function wf(e,n){return Ie(n[e])}function Le(e,n){return Ie(n[e.index])}function Ki(e,n){return e.data[n]}function Ef(e,n){return e[n]}function ze(e,n){let t=n[e];return It(t)?t:t[Xe]}function If(e){return(e[D]&4)===4}function Ji(e){return(e[D]&128)===128}function Cf(e){return $e(e[ie])}function Jt(e,n){return n==null?null:e[n]}function Sc(e){e[xn]=0}function Dc(e){e[D]&1024||(e[D]|=1024,Ji(e)&&Rn(e))}function Co(e){return!!(e[D]&5120||e[Fe]?.dirty)}function ea(e){e[at].changeDetectionScheduler?.notify(8),e[D]&64&&(e[D]|=1024),Co(e)&&Rn(e)}function Rn(e){e[at].changeDetectionScheduler?.notify(0);let n=_t(e);for(;n!==null&&!(n[D]&4096||(n[D]|=4096,!Ji(n)));)n=_t(n)}function ta(e,n){if(kn(e))throw new y(911,!1);e[vt]===null&&(e[vt]=[]),e[vt].push(n)}function Sf(e,n){if(e[vt]===null)return;let t=e[vt].indexOf(n);t!==-1&&e[vt].splice(t,1)}function _t(e){let n=e[ie];return $e(n)?n[ie]:n}function Nc(e){return e[wr]??=[]}function Mc(e){return e.cleanup??=[]}function Df(e,n,t,r){let o=Nc(n);o.push(t),e.firstCreatePass&&Mc(e).push(r,o.length-1)}var k={lFrame:Vf(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var nc=!1;function Nf(){return k.lFrame.elementDepthCount}function Mf(){k.lFrame.elementDepthCount++}function xc(){k.lFrame.elementDepthCount--}function xf(){return k.bindingsEnabled}function Tc(){return k.skipHydrationRootTNode!==null}function Ac(e){return k.skipHydrationRootTNode===e}function kc(){k.skipHydrationRootTNode=null}function A(){return k.lFrame.lView}function te(){return k.lFrame.tView}function Dt(e){return k.lFrame.contextLView=e,e[Ee]}function Nt(e){return k.lFrame.contextLView=null,e}function ve(){let e=Rc();for(;e!==null&&e.type===64;)e=e.parent;return e}function Rc(){return k.lFrame.currentTNode}function Tf(){let e=k.lFrame,n=e.currentTNode;return e.isParent?n:n.parent}function Dr(e,n){let t=k.lFrame;t.currentTNode=e,t.isParent=n}function Oc(){return k.lFrame.isParent}function Pc(){k.lFrame.isParent=!1}function Af(){return k.lFrame.contextLView}function Fc(){return nc}function ho(e){let n=nc;return nc=e,n}function kf(e){return k.lFrame.bindingIndex=e}function Nr(){return k.lFrame.bindingIndex++}function Lc(e){let n=k.lFrame,t=n.bindingIndex;return n.bindingIndex=n.bindingIndex+e,t}function Rf(){return k.lFrame.inI18n}function Of(e,n){let t=k.lFrame;t.bindingIndex=t.bindingRootIndex=e,na(n)}function Pf(){return k.lFrame.currentDirectiveIndex}function na(e){k.lFrame.currentDirectiveIndex=e}function Ff(e){let n=k.lFrame.currentDirectiveIndex;return n===-1?null:e[n]}function ra(){return k.lFrame.currentQueryIndex}function So(e){k.lFrame.currentQueryIndex=e}function kv(e){let n=e[C];return n.type===2?n.declTNode:n.type===1?e[be]:null}function Vc(e,n,t){if(t&4){let o=n,i=e;for(;o=o.parent,o===null&&!(t&1);)if(o=kv(i),o===null||(i=i[Ir],o.type&10))break;if(o===null)return!1;n=o,e=i}let r=k.lFrame=Lf();return r.currentTNode=n,r.lView=e,!0}function oa(e){let n=Lf(),t=e[C];k.lFrame=n,n.currentTNode=t.firstChild,n.lView=e,n.tView=t,n.contextLView=e,n.bindingIndex=t.bindingStartIndex,n.inI18n=!1}function Lf(){let e=k.lFrame,n=e===null?null:e.child;return n===null?Vf(e):n}function Vf(e){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:e,child:null,inI18n:!1};return e!==null&&(e.child=n),n}function jf(){let e=k.lFrame;return k.lFrame=e.parent,e.currentTNode=null,e.lView=null,e}var jc=jf;function ia(){let e=jf();e.isParent=!0,e.tView=null,e.selectedIndex=-1,e.contextLView=null,e.elementDepthCount=0,e.currentDirectiveIndex=-1,e.currentNamespace=null,e.bindingRootIndex=-1,e.bindingIndex=-1,e.currentQueryIndex=0}function On(){return k.lFrame.selectedIndex}function en(e){k.lFrame.selectedIndex=e}function Mr(){let e=k.lFrame;return Ki(e.tView,e.selectedIndex)}function aa(){k.lFrame.currentNamespace=Io}function Bc(){return k.lFrame.currentNamespace}var Bf=!0;function sa(){return Bf}function ca(e){Bf=e}function rc(e,n=null,t=null,r){let o=Hf(e,n,t,r);return o.resolveInjectorInitializers(),o}function Hf(e,n=null,t=null,r,o=new Set){let i=[t||Ce,pf(e)],a;return new Sn(i,n||yr(),a||null,o)}var Q=class e{static THROW_IF_NOT_FOUND=wn;static NULL=new hr;static create(n,t){if(Array.isArray(n))return rc({name:""},t,n,"");{let r=n.name??"";return rc({name:r},n.parent,n.providers,r)}}static \u0275prov=L({token:e,providedIn:"any",factory:()=>x(gc)});static __NG_ELEMENT_ID__=-1},V=new g(""),ge=class{static __NG_ELEMENT_ID__=Rv;static __NG_ENV_ID__=n=>n},Vi=class extends ge{_lView;constructor(n){super(),this._lView=n}get destroyed(){return kn(this._lView)}onDestroy(n){let t=this._lView;return ta(t,n),()=>Sf(t,n)}};function Rv(){return new Vi(A())}var Uf=!1,$f=new g(""),Pn=(()=>{class e{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new vn(!1);debugTaskTracker=m($f,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new P(t=>{t.next(!1),t.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),this.debugTaskTracker?.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.debugTaskTracker?.remove(t),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=L({token:e,providedIn:"root",factory:()=>new e})}return e})(),oc=class extends me{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,vf()&&(this.destroyRef=m(ge,{optional:!0})??void 0,this.pendingTasks=m(Pn,{optional:!0})??void 0)}emit(n){let t=_(null);try{super.next(n)}finally{_(t)}}subscribe(n,t,r){let o=n,i=t||(()=>null),a=r;if(n&&typeof n=="object"){let c=n;o=c.next?.bind(c),i=c.error?.bind(c),a=c.complete?.bind(c)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:o,error:i,complete:a});return n instanceof fe&&n.add(s),s}wrapInTimeout(n){return t=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{n(t)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},le=oc;function ji(...e){}function Hc(e){let n,t;function r(){e=ji;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),n!==void 0&&clearTimeout(n)}catch{}}return n=setTimeout(()=>{e(),r()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{e(),r()})),()=>r()}function zf(e){return queueMicrotask(()=>e()),()=>{e=ji}}var Gf="isAngularZone",W=class e{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new le(!1);onMicrotaskEmpty=new le(!1);onStable=new le(!1);onError=new le(!1);constructor(n){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=Uf}=n;if(typeof Zone>"u")throw new y(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!o&&r,a.shouldCoalesceRunChangeDetection=o,a.callbackScheduled=!1,a.scheduleInRootZone=i,Fv(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Gf)===!0}static assertInAngularZone(){if(!e.isInAngularZone())throw new y(909,!1)}static assertNotInAngularZone(){if(e.isInAngularZone())throw new y(909,!1)}run(n,t,r){return this._inner.run(n,t,r)}runTask(n,t,r,o){let i=this._inner,a=i.scheduleEventTask("NgZoneEvent: "+o,n,Ov,ji,ji);try{return i.runTask(a,t,r)}finally{i.cancelTask(a)}}runGuarded(n,t,r){return this._inner.runGuarded(n,t,r)}runOutsideAngular(n){return this._outer.run(n)}},Ov={};function Uc(e){if(e._nesting==0&&!e.hasPendingMicrotasks&&!e.isStable)try{e._nesting++,e.onMicrotaskEmpty.emit(null)}finally{if(e._nesting--,!e.hasPendingMicrotasks)try{e.runOutsideAngular(()=>e.onStable.emit(null))}finally{e.isStable=!0}}}function Pv(e){if(e.isCheckStableRunning||e.callbackScheduled)return;e.callbackScheduled=!0;function n(){Hc(()=>{e.callbackScheduled=!1,ic(e),e.isCheckStableRunning=!0,Uc(e),e.isCheckStableRunning=!1})}e.scheduleInRootZone?Zone.root.run(()=>{n()}):e._outer.run(()=>{n()}),ic(e)}function Fv(e){let n=()=>{Pv(e)};e._inner=e._inner.fork({name:"angular",properties:{[Gf]:!0},onInvokeTask:(t,r,o,i,a,s)=>{if(Lv(s))return t.invokeTask(o,i,a,s);try{return tf(e),t.invokeTask(o,i,a,s)}finally{(e.shouldCoalesceEventChangeDetection&&i.type==="eventTask"||e.shouldCoalesceRunChangeDetection)&&n(),nf(e)}},onInvoke:(t,r,o,i,a,s,c)=>{try{return tf(e),t.invoke(o,i,a,s,c)}finally{e.shouldCoalesceRunChangeDetection&&!e.callbackScheduled&&!Vv(s)&&n(),nf(e)}},onHasTask:(t,r,o,i)=>{t.hasTask(o,i),r===o&&(i.change=="microTask"?(e._hasPendingMicrotasks=i.microTask,ic(e),Uc(e)):i.change=="macroTask"&&(e.hasPendingMacrotasks=i.macroTask))},onHandleError:(t,r,o,i)=>(t.handleError(o,i),e.runOutsideAngular(()=>e.onError.emit(i)),!1)})}function ic(e){e._hasPendingMicrotasks||(e.shouldCoalesceEventChangeDetection||e.shouldCoalesceRunChangeDetection)&&e.callbackScheduled===!0?e.hasPendingMicrotasks=!0:e.hasPendingMicrotasks=!1}function tf(e){e._nesting++,e.isStable&&(e.isStable=!1,e.onUnstable.emit(null))}function nf(e){e._nesting--,Uc(e)}var go=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new le;onMicrotaskEmpty=new le;onStable=new le;onError=new le;run(n,t,r){return n.apply(t,r)}runGuarded(n,t,r){return n.apply(t,r)}runOutsideAngular(n){return n()}runTask(n,t,r,o){return n.apply(t,r)}};function Lv(e){return Wf(e,"__ignore_ng_zone__")}function Vv(e){return Wf(e,"__scheduler_tick__")}function Wf(e,n){return!Array.isArray(e)||e.length!==1?!1:e[0]?.data?.[n]===!0}var Se=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function qf(e){return Zf(e)?e:new ac(e)}function Zf(e){return e instanceof Error||typeof e=="object"&&e!==null&&typeof e.name=="string"&&typeof e.message=="string"}var ac=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},Fn=new g("",{factory:()=>{let e=m(W),n=m(Te),t=!1,r;return o=>{e.runOutsideAngular(()=>{n.destroyed&&!r?t?console.error("ERROR",o):setTimeout(()=>{throw o}):(r??=n.get(Se),r.handleError(o))})}}}),Yf={provide:vr,useValue:()=>{let e=m(Se,{optional:!0})},multi:!0};function ye(e,n){let[t,r,o]=Ts(e,n?.equal),i=t,a=i[se];return i.set=r,i.update=o,i.asReadonly=la.bind(i),i}function la(){let e=this[se];if(e.readonlyFn===void 0){let n=()=>this();n[se]=e,e.readonlyFn=n}return e.readonlyFn}var Ln=new g("",{factory:()=>jv}),jv="ng";var da=new g(""),Vn=new g("",{providedIn:"platform",factory:()=>"unknown"}),$c=new g(""),tn=new g("",{factory:()=>m(V).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var Do=(()=>{class e{view;node;constructor(t,r){this.view=t,this.node=r}static __NG_ELEMENT_ID__=Bv}return e})();function Bv(){return new Do(A(),ve())}var wt=class{},No=new g("",{factory:()=>!0});var zc=new g(""),ua=(()=>{class e{static \u0275prov=L({token:e,providedIn:"root",factory:()=>new sc})}return e})(),sc=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let t=n.zone,r=this.queues.get(t);r.has(n)&&(r.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let t=n.zone;this.queues.has(t)||this.queues.set(t,new Set);let r=this.queues.get(t);r.has(n)||r.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[t,r]of this.queues)t===null?n||=this.flushQueue(r):n||=t.run(()=>this.flushQueue(r));n||(this.dirtyEffectCount=0)}}flushQueue(n){let t=!1;for(let r of n)r.dirty&&(this.dirtyEffectCount--,t=!0,r.run());return t}},Bi=class{constructor(n){this[se]=n}destroy(){this[se].destroy()}};function Mt(e,n){let t=n?.injector??m(Q),r=n?.manualCleanup!==!0?t.get(ge):null,o,i=t.get(Do,null,{optional:!0}),a=t.get(wt);return i!==null?(o=Xf(i.view,a,e),r instanceof Vi&&r._lView===i.view&&(r=null)):o=$v(e,t.get(ua),a),o.injector=t,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new Bi(o)}var Qf=B(E({},As),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let e=ho(!1);try{ks(this)}finally{ho(e)}},cleanup(){if(!this.cleanupFns?.length)return;let e=_(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],_(e)}}}),Hv=B(E({},Qf),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(hn(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.scheduler.remove(this)}}),Uv=B(E({},Qf),{consumerMarkedDirty(){this.view[D]|=4096,Rn(this.view),this.notifier.notify(13)},destroy(){if(hn(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.view[yt]?.delete(this)}});function Xf(e,n,t){let r=Object.create(Uv);return r.view=e,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=n,r.userFn=t,r.fn=Kf(r,t),e[yt]??=new Set,e[yt].add(r),r.consumerMarkedDirty(r),r}function $v(e,n,t){let r=Object.create(Hv);return r.userFn=e,r.fn=Kf(r,e),r.scheduler=n,r.notifier=t,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Kf(e,n){return()=>{n(t=>(e.cleanupFns??=[]).push(t))}}function fa(e){return typeof e=="function"&&e[se]!==void 0}function ma(e){return fa(e)&&typeof e.set=="function"}var Mo=(()=>{class e{internalPendingTasks=m(Pn);scheduler=m(wt);errorHandler=m(Fn);destroyRef=m(ge);add(){let t=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(t)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(t))}}run(t){let r=this.add();try{t().catch(o=>{this.destroyRef.destroyed||this.errorHandler(o)}).finally(r)}catch(o){this.destroyRef.destroyed||this.errorHandler(o),r()}}static \u0275prov=L({token:e,providedIn:"root",factory:()=>new e})}return e})();var La=Symbol("InputSignalNode#UNSET"),Lm=B(E({},ro),{transformFn:void 0,applyValueToInputSignal(e,n){Zt(e,n)}});function Lo(e){return{toString:e}.toString()}var F=(function(e){return e[e.TemplateCreateStart=0]="TemplateCreateStart",e[e.TemplateCreateEnd=1]="TemplateCreateEnd",e[e.TemplateUpdateStart=2]="TemplateUpdateStart",e[e.TemplateUpdateEnd=3]="TemplateUpdateEnd",e[e.LifecycleHookStart=4]="LifecycleHookStart",e[e.LifecycleHookEnd=5]="LifecycleHookEnd",e[e.OutputStart=6]="OutputStart",e[e.OutputEnd=7]="OutputEnd",e[e.BootstrapApplicationStart=8]="BootstrapApplicationStart",e[e.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",e[e.BootstrapComponentStart=10]="BootstrapComponentStart",e[e.BootstrapComponentEnd=11]="BootstrapComponentEnd",e[e.ChangeDetectionStart=12]="ChangeDetectionStart",e[e.ChangeDetectionEnd=13]="ChangeDetectionEnd",e[e.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",e[e.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",e[e.AfterRenderHooksStart=16]="AfterRenderHooksStart",e[e.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",e[e.ComponentStart=18]="ComponentStart",e[e.ComponentEnd=19]="ComponentEnd",e[e.DeferBlockStateStart=20]="DeferBlockStateStart",e[e.DeferBlockStateEnd=21]="DeferBlockStateEnd",e[e.DynamicComponentStart=22]="DynamicComponentStart",e[e.DynamicComponentEnd=23]="DynamicComponentEnd",e[e.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",e[e.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",e})(F||{}),wa=class{previousValue;currentValue;firstChange;constructor(n,t,r){this.previousValue=n,this.currentValue=t,this.firstChange=r}isFirstChange(){return this.firstChange}};function Vm(e,n,t,r){n!==null?n.applyValueToInputSignal(n,r):e[t]=r}var jm=null,Pr=(()=>{jm=Jf;let e=()=>Jf;return e.ngInherit=!0,e})();function ry(){return jm}function Jf(e){return e.type.prototype.ngOnChanges&&(e.setInput=iy),oy}function oy(){let e=Bm(this),n=e?.current;if(n){let t=e.previous;if(t===Xt)e.previous=n;else for(let r in n)t[r]=n[r];e.current=null,this.ngOnChanges(n)}}function iy(e,n,t,r,o){let i=this.declaredInputs[r],a=Bm(e)||ay(e,{previous:Xt,current:null}),s=a.current||(a.current={}),c=a.previous,l=c[i];s[i]=new wa(l&&l.currentValue,t,c===Xt),Vm(e,n,o,t)}var tl="__ngSimpleChanges__";function Bm(e){return Object.hasOwn(e,tl)&&e[tl]||null}function ay(e,n){return e[tl]=n}var em=[];var H=function(e,n=null,t){for(let r=0;r<em.length;r++){let o=em[r];o(e,n,t)}};function sy(e,n,t){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=n.type.prototype;if(r){let a=ry()(n);(t.preOrderHooks??=[]).push(e,a),(t.preOrderCheckHooks??=[]).push(e,a)}o&&(t.preOrderHooks??=[]).push(0-e,o),i&&((t.preOrderHooks??=[]).push(e,i),(t.preOrderCheckHooks??=[]).push(e,i))}function cy(e,n){for(let t=n.directiveStart,r=n.directiveEnd;t<r;t++){let i=e.data[t].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:d}=i;a&&(e.contentHooks??=[]).push(-t,a),s&&((e.contentHooks??=[]).push(t,s),(e.contentCheckHooks??=[]).push(t,s)),c&&(e.viewHooks??=[]).push(-t,c),l&&((e.viewHooks??=[]).push(t,l),(e.viewCheckHooks??=[]).push(t,l)),d!=null&&(e.destroyHooks??=[]).push(t,d)}}function ba(e,n,t){Hm(e,n,3,t)}function va(e,n,t,r){(e[D]&3)===t&&Hm(e,n,t,r)}function Gc(e,n){let t=e[D];(t&3)===n&&(t&=8191,t+=1,e[D]=t)}function Hm(e,n,t,r){let o=r!==void 0?e[xn]&65535:0,i=r??-1,a=n.length-1,s=0;for(let c=o;c<a;c++)if(typeof n[c+1]=="number"){if(s=n[c],r!=null&&s>=r)break}else n[c]<0&&(e[xn]+=65536),(s<i||i==-1)&&(ly(e,t,n,c),e[xn]=(e[xn]&4294901760)+c+2),c++}function tm(e,n){H(F.LifecycleHookStart,e,n);let t=_(null);try{n.call(e)}finally{_(t),H(F.LifecycleHookEnd,e,n)}}function ly(e,n,t,r){let o=t[r]<0,i=t[r+1],a=o?-t[r]:t[r],s=e[a];o?e[D]>>13<e[xn]>>16&&(e[D]&3)===n&&(e[D]+=8192,tm(s,i)):tm(s,i)}var Tr=-1,Bn=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,t,r,o){this.factory=n,this.name=o,this.canSeeViewProviders=t,this.injectImpl=r}};function dy(e){return(e.flags&8)!==0}function uy(e){return(e.flags&16)!==0}function fy(e,n,t){let r=0;for(;r<t.length;){let o=t[r];if(typeof o=="number"){if(o!==0)break;r++;let i=t[r++],a=t[r++],s=t[r++];e.setAttribute(n,a,s,i)}else{let i=o,a=t[++r];my(i)?e.setProperty(n,i,a):e.setAttribute(n,i,a),r++}}return r}function Um(e){return e===3||e===4||e===6}function my(e){return e.charCodeAt(0)===64}function Ar(e,n){if(!(n===null||n.length===0))if(e===null||e.length===0)e=n.slice();else{let t=-1;for(let r=0;r<n.length;r++){let o=n[r];typeof o=="number"?t=o:t===0||(t===-1||t===2?nm(e,t,o,null,n[++r]):nm(e,t,o,null,null))}}return e}function nm(e,n,t,r,o){let i=0,a=e.length;if(n===-1)a=-1;else for(;i<e.length;){let s=e[i++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=i-1;break}}}for(;i<e.length;){let s=e[i];if(typeof s=="number")break;if(s===t){o!==null&&(e[i+1]=o);return}i++,o!==null&&i++}a!==-1&&(e.splice(a,0,n),i=a+1),e.splice(i++,0,t),o!==null&&e.splice(i++,0,o)}function $m(e){return e!==Tr}function Ea(e){return e&1048575}function py(e){return e>>20}function Ia(e,n){let t=py(e),r=n;for(;t>0;)r=r[Ir],t--;return r}var nl=!0;function rm(e){let n=nl;return nl=e,n}var hy=256,zm=hy-1,Gm=5,gy=0,ct={};function by(e,n,t){let r;typeof t=="string"?r=t.charCodeAt(0)||0:Object.hasOwn(t,Dn)&&(r=t[Dn]),r==null&&(r=t[Dn]=gy++);let o=r&zm,i=1<<o;n.data[e+(o>>Gm)]|=i}function Ca(e,n){let t=Wm(e,n);if(t!==-1)return t;let r=n[C];r.firstCreatePass&&(e.injectorIndex=n.length,Wc(r.data,e),Wc(n,null),Wc(r.blueprint,null));let o=Al(e,n),i=e.injectorIndex;if($m(o)){let a=Ea(o),s=Ia(o,n),c=s[C].data;for(let l=0;l<8;l++)n[i+l]=s[a+l]|c[a+l]}return n[i+8]=o,i}function Wc(e,n){e.push(0,0,0,0,0,0,0,0,n)}function Wm(e,n){return e.injectorIndex===-1||e.parent&&e.parent.injectorIndex===e.injectorIndex||n[e.injectorIndex+8]===null?-1:e.injectorIndex}function Al(e,n){if(e.parent&&e.parent.injectorIndex!==-1)return e.parent.injectorIndex;let t=0,r=null,o=n;for(;o!==null;){if(r=Xm(o),r===null)return Tr;if(t++,o=o[Ir],r.injectorIndex!==-1)return r.injectorIndex|t<<20}return Tr}function rl(e,n,t){by(e,n,t)}function vy(e,n){if(n==="class")return e.classes;if(n==="style")return e.styles;let t=e.attrs;if(t){let r=t.length,o=0;for(;o<r;){let i=t[o];if(Um(i))break;if(i===0)o=o+2;else if(typeof i=="number")for(o++;o<r&&typeof t[o]=="string";)o++;else{if(i===n)return t[o+1];o=o+2}}}return null}function qm(e,n,t){if(t&8||e!==void 0)return e;Wi(n,"NodeInjector")}function Zm(e,n,t,r){if(t&8&&r===void 0&&(r=null),(t&3)===0){let o=e[it],i=Pe(void 0);try{return o?o.get(n,r,t&8):pc(n,r,t&8)}finally{Pe(i)}}return qm(r,n,t)}function Ym(e,n,t,r=0,o){if(e!==null){if(n[D]&2048&&!(r&2)){let a=Ey(e,n,t,r,ct);if(a!==ct)return a}let i=Qm(e,n,t,r,ct);if(i!==ct)return i}return Zm(n,t,r,o)}function Qm(e,n,t,r,o){let i=_y(t);if(typeof i=="function"){if(!Vc(n,e,r))return r&1?qm(o,t,r):Zm(n,t,r,o);try{let a;if(a=i(r),a==null&&!(r&8))Wi(t);else return a}finally{jc()}}else if(typeof i=="number"){let a=null,s=Wm(e,n),c=Tr,l=r&1?n[De][be]:null;for((s===-1||r&4)&&(c=s===-1?Al(e,n):n[s+8],c===Tr||!im(r,!1)?s=-1:(a=n[C],s=Ea(c),n=Ia(c,n)));s!==-1;){let d=n[C];if(om(i,s,d.data)){let u=yy(s,n,t,a,r,l);if(u!==ct)return u}c=n[s+8],c!==Tr&&im(r,n[C].data[s+8]===l)&&om(i,s,n)?(a=d,s=Ea(c),n=Ia(c,n)):s=-1}}return o}function yy(e,n,t,r,o,i){let a=n[C],s=a.data[e+8],c=r==null?Ct(s)&&nl:r!=a&&(s.type&3)!==0,l=o&1&&i===s,d=ya(s,a,t,c,l);return d!==null?ko(n,a,d,s,o):ct}function ya(e,n,t,r,o){let i=e.providerIndexes,a=n.data,s=i&1048575,c=e.directiveStart,l=e.directiveEnd,d=i>>20,u=r?s:s+d,p=o?s+d:l;for(let f=u;f<p;f++){let h=a[f];if(f<c&&t===h||f>=c&&h.type===t)return f}if(o){let f=a[c];if(f&&St(f)&&f.type===t)return c}return null}function ko(e,n,t,r,o){let i=e[t],a=n.data;if(i instanceof Bn){let s=i;if(s.resolving)throw mc("");let c=rm(s.canSeeViewProviders);s.resolving=!0;let l=a[t].type||a[t],d,u=s.injectImpl?Pe(s.injectImpl):null,p=Vc(e,r,0),f=_(null);try{i=e[t]=s.factory(void 0,o,a,e,r),n.firstCreatePass&&t>=r.directiveStart&&sy(t,a[t],n)}finally{_(f),u!==null&&Pe(u),rm(c),s.resolving=!1,jc()}}return i}function _y(e){if(typeof e=="string")return e.charCodeAt(0)||0;let n=Object.hasOwn(e,Dn)?e[Dn]:void 0;return typeof n=="number"?n>=0?n&zm:wy:n}function om(e,n,t){let r=1<<e;return!!(t[n+(e>>Gm)]&r)}function im(e,n){return!(e&2)&&!(e&1&&n)}var xt=class{_tNode;_lView;constructor(n,t){this._tNode=n,this._lView=t}get(n,t,r){return Ym(this._tNode,this._lView,n,En(r),t)}};function wy(){return new xt(ve(),A())}function Va(e){return Lo(()=>{let n=e.prototype.constructor,t=n[po]||ol(n),r=Object.prototype,o=Object.getPrototypeOf(e.prototype).constructor;for(;o&&o!==r;){let i=o[po]||ol(o);if(i&&i!==t)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function ol(e){return lc(e)?()=>{let n=ol(we(e));return n&&n()}:In(e)}function Ey(e,n,t,r,o){let i=e,a=n,s=r&1?n[De][be]:null;for(;i!==null&&a!==null&&a[D]&2048&&!Sr(a);){let c=Qm(i,a,t,r|2,ct);if(c!==ct)return c;if(r&=-5,r&1&&i===s)return o;let l=i.parent;if(!l){let d=a[Ec];if(d){let u=d.get(t,ct,r);if(u!==ct)return u}l=Xm(a),a=a[Ir]}i=l}return o}function Xm(e){let n=e[C],t=n.type;return t===2?n.declTNode:t===1?e[be]:null}function Km(e){return vy(ve(),e)}function K(e){return{token:e.token,providedIn:e.autoProvided===!1?null:"root",factory:e.factory,value:void 0}}function Iy(){return Fr(ve(),A())}function Fr(e,n){return new q(Le(e,n))}var q=(()=>{class e{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=Iy}return e})();function Jm(e){return e instanceof q?e.nativeElement:e}function Cy(){return this._results[Symbol.iterator]()}var Sa=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new me}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,t){return this._results.reduce(n,t)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,t){this.dirty=!1;let r=uf(n);(this._changesDetected=!df(this._results,r,t))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Cy};function Sy(e){let n=e.nextSibling;if(n&&e!==n.previousSibling)throw ep(n);return n}function Dy(e){let n=e.firstChild;if(n&&(n.parentNode!==e||n.previousSibling!==null))throw ep(n);return n}function am(e){let n=e.nodeName;return typeof n=="string"?n:"FORM"}function ep(e){return new Error(`Action failed because the element is clobbered: ${e.outerHTML}`)}function tp(e){return(e.flags&128)===128}var kl=(function(e){return e[e.OnPush=0]="OnPush",e[e.Eager=1]="Eager",e[e.Default=1]="Default",e})(kl||{}),np=new Map,Ny=0;function My(){return Ny++}function xy(e){np.set(e[wo],e)}function il(e){np.delete(e[wo])}var sm="__ngContext__";function kr(e,n){It(n)?(e[sm]=n[wo],xy(n)):e[sm]=n}function rp(e){return ip(e[Er])}function op(e){return ip(e[Ue])}function ip(e){for(;e!==null&&!$e(e);)e=e[Ue];return e}var al;function Rl(e){al=e}function ap(){if(al!==void 0)return al;if(typeof document<"u")return document;throw new y(210,!1)}var sp=!1,cp=new g("",{factory:()=>sp});var cm=new WeakMap;function Ty(e,n){if(e==null||typeof e!="object")return;let t=cm.get(e);t||(t=new WeakSet,cm.set(e,t)),t.add(n)}var Ay=(e,n,t,r)=>{};function ky(e,n,t,r){Ay(e,n,t,r)}function ja(e){return(e.flags&32)===32}var Ry=()=>null;function sl(e,n,t=!1){return Ry(e,n,t)}function lp(e,n){let t=e.contentQueries;if(t!==null){let r=_(null);try{for(let o=0;o<t.length;o+=2){let i=t[o],a=t[o+1];if(a!==-1){let s=e.data[a];So(i),s.contentQueries(2,n[a],a)}}}finally{_(r)}}}function cl(e,n,t){So(0);let r=_(null);try{n(e,t)}finally{_(r)}}function dp(e,n,t){if(Ic(n)){let r=_(null);try{let o=n.directiveStart,i=n.directiveEnd;for(let a=o;a<i;a++){let s=e.data[a];if(s.contentQueries){let c=t[a];s.contentQueries(1,c,a)}}}finally{_(r)}}}var et=(function(e){return e[e.Emulated=0]="Emulated",e[e.None=2]="None",e[e.ShadowDom=3]="ShadowDom",e[e.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",e})(et||{}),Tt=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},ll=class extends Tt{getTypeName(){return"HTML"}},dl=class extends Tt{getTypeName(){return"Style"}},ul=class extends Tt{getTypeName(){return"Script"}},fl=class extends Tt{getTypeName(){return"URL"}},ml=class extends Tt{getTypeName(){return"ResourceURL"}};function tt(e){return e instanceof Tt?e.changingThisBreaksApplicationSecurity:e}function $n(e,n){let t=up(e);if(t!=null&&t!==n){if(t==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${t} (see ${cc})`)}return t===n}function up(e){return e instanceof Tt&&e.getTypeName()||null}function Ol(e){return new ll(e)}function Pl(e){return new dl(e)}function Fl(e){return new ul(e)}function Ll(e){return new fl(e)}function Vl(e){return new ml(e)}var Oy={"http://www.w3.org/2000/svg":Io,"http://www.w3.org/1998/Math/MathML":Cc},pa;function Py(){if(pa===void 0&&(pa=null,gr.trustedTypes))try{pa=gr.trustedTypes.createPolicy("angular",{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch{}return pa}function Ba(e){return Py()?.createHTML(e)||e}function Fy(e){let n=new hl(e);return Ly()?new pl(n):n}var pl=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let t=new window.DOMParser().parseFromString(Ba(n),"text/html").body;return t===null?this.inertDocumentHelper.getInertBodyElement(n):(t.firstChild?.remove(),t)}catch{return null}}},hl=class{inertDocument;constructor(n){this.inertDocument=n.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let t=this.inertDocument.createElement("template");return t.innerHTML=Ba(n),t}};function Ly(){try{return!!new window.DOMParser().parseFromString(Ba(""),"text/html")}catch{return!1}}var Vy=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function Ha(e){return e=String(e),e.match(Vy)?e:"unsafe:"+e}function kt(e){let n=Object.create(null);for(let t of e.split(","))n[t]=!0;return n}function Vo(...e){let n=Object.create(null);for(let t of e)for(let r in t)Object.hasOwn(t,r)&&(n[r]=!0);return n}var fp=kt("area,br,col,hr,img,wbr"),mp=kt("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),pp=kt("rp,rt"),jy=Vo(pp,mp),By=Vo(mp,kt("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),Hy=Vo(pp,kt("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),lm=Vo(fp,By,Hy,jy),hp=kt("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),Uy=kt("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),$y=kt("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),zy=Vo(hp,Uy,$y),Gy=kt("script,style,template"),Wy=/^_(?:blank|self|parent|top)$/i,dm=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,qy=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,Zy=/[\t\n\f\r ]+/,gl=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let t=n.firstChild,r=!0,o=[];for(;t;){if(t.nodeType===Node.ELEMENT_NODE?r=this.startElement(t):t.nodeType===Node.TEXT_NODE?this.chars(t.nodeValue):this.sanitizedSomething=!0,r&&t.firstChild){o.push(t),t=Dy(t);continue}for(;t;){t.nodeType===Node.ELEMENT_NODE&&this.endElement(t);let i=Sy(t);if(i){t=i;break}t=o.pop()}}return this.buf.join("")}startElement(n){let t=am(n).toLowerCase();if(!Object.hasOwn(lm,t))return this.sanitizedSomething=!0,!Object.hasOwn(Gy,t);this.buf.push("<"),this.buf.push(t);let r=!1;if(t==="a"||t==="area"){let i=n.getAttribute("target");i&&!Wy.test(i)&&(r=!0)}let o=n.attributes;for(let i=0;i<o.length;i++){let a=o.item(i),s=a.name,c=s.toLowerCase();if(!Object.hasOwn(zy,c)){this.sanitizedSomething=!0;continue}let l=a.value;if(hp[c]&&(l=Ha(l)),c==="rel"){let d=this.sanitizeRel(l,r);if(r=!1,d===null)continue;l=d}this.buf.push(" ",s,'="',um(l),'"')}return r&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(n,t){let r=dm.test(n),o=t&&!qy.test(n);if(!r&&!o)return n;r&&(this.sanitizedSomething=!0);let i=n.split(Zy).filter(a=>a&&!dm.test(a));return o&&i.push("noopener"),i.length===0?null:i.join(" ")}endElement(n){let t=am(n).toLowerCase();Object.hasOwn(lm,t)&&!Object.hasOwn(fp,t)&&(this.buf.push("</"),this.buf.push(t),this.buf.push(">"))}chars(n){this.buf.push(um(n))}},Yy=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,Qy=/([^\#-~ |!])/g;function um(e){return e.replace(/&/g,"&amp;").replace(Yy,function(n){let t=n.charCodeAt(0),r=n.charCodeAt(1);return"&#"+((t-55296)*1024+(r-56320)+65536)+";"}).replace(Qy,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var ha;function jl(e,n){let t=null;try{ha=ha||Fy(e);let r=n?String(n):"";t=ha.getInertBodyElement(r);let o=5,i=r;do{if(o===0)throw new Error("Failed to sanitize html because the input is unstable");o--,r=i,i=t.innerHTML,fm(t),t=null,t=ha.getInertBodyElement(r)}while(r!==i);let s=new gl().sanitizeChildren(gp(t)||t);return Ba(s)}finally{t&&fm(t)}}function fm(e){let n=gp(e)||e;for(;n.firstChild;)n.firstChild.remove()}function gp(e){return"content"in e&&Xy(e)?e.content:null}function Xy(e){return e.nodeType===Node.ELEMENT_NODE&&e.nodeName==="TEMPLATE"}function Ky(e,n){return e.createText(n)}function bp(e,n,t){return e.createElement(n,t)}function jn(e,n,t,r,o){e.insertBefore(n,t,r,o)}function vp(e,n,t){e.appendChild(n,t)}function mm(e,n,t,r,o){r!==null?jn(e,n,t,r,o):vp(e,n,t)}function Jy(e,n,t,r){e.removeChild(null,n,t,r)}function e_(e,n,t,r,o,i,a){if(i==null)a?.(i,r||"",o),e.removeAttribute(n,o,t);else{let s=a==null?af(i):a(i,r||"",o);e.setAttribute(n,o,s,t)}}function t_(e,n,t){e.setAttribute(n,"style",t)}function n_(e,n,t){t===""?e.removeAttribute(n,"class"):e.setAttribute(n,"class",t)}function yp(e,n,t){let{mergedAttrs:r,classes:o,styles:i}=t;r!==null&&fy(e,n,r),o!==null&&n_(e,n,o),i!==null&&t_(e,n,i)}function r_(e,n,t){let r=e.length;for(;;){let o=e.indexOf(n,t);if(o===-1)return o;if(o===0||e.charCodeAt(o-1)<=32){let i=n.length;if(o+i===r||e.charCodeAt(o+i)<=32)return o}t=o+1}}var _p="ng-template";function o_(e,n,t,r){let o=0;if(r){for(;o<n.length&&typeof n[o]=="string";o+=2)if(n[o]==="class"&&r_(n[o+1].toLowerCase(),t,0)!==-1)return!0}else if(Bl(e))return!1;if(o=n.indexOf(1,o),o>-1){let i;for(;++o<n.length&&typeof(i=n[o])=="string";)if(i.toLowerCase()===t)return!0}return!1}function Bl(e){return e.type===4&&e.value!==_p}function i_(e,n,t){let r=e.type===4&&!t?_p:e.value;return n===r}function a_(e,n,t){let r=4,o=e.attrs,i=o!==null?l_(o):0,a=!1;for(let s=0;s<n.length;s++){let c=n[s];if(typeof c=="number"){if(!a&&!Ke(r)&&!Ke(c))return!1;if(a&&Ke(c))continue;a=!1,r=c|r&1;continue}if(!a)if(r&4){if(r=2|r&1,c!==""&&!i_(e,c,t)||c===""&&n.length===1){if(Ke(r))return!1;a=!0}}else if(r&8){if(o===null||!o_(e,o,c,t)){if(Ke(r))return!1;a=!0}}else{let l=n[++s],d=s_(c,o,Bl(e),t);if(d===-1){if(Ke(r))return!1;a=!0;continue}if(l!==""){let u;if(d>i?u="":u=o[d+1].toLowerCase(),r&2&&l!==u){if(Ke(r))return!1;a=!0}}}}return Ke(r)||a}function Ke(e){return(e&1)===0}function s_(e,n,t,r){if(n===null)return-1;let o=0;if(r||!t){let i=!1;for(;o<n.length;){let a=n[o];if(a===e)return o;if(a===3||a===6)i=!0;else if(a===1||a===2){let s=n[++o];for(;typeof s=="string";)s=n[++o];continue}else{if(a===4)break;if(a===0){o+=4;continue}}o+=i?1:2}return-1}else return d_(n,e)}function wp(e,n,t=!1){for(let r=0;r<n.length;r++)if(a_(e,n[r],t))return!0;return!1}function c_(e){let n=e.attrs;if(n!=null){let t=n.indexOf(5);if((t&1)===0)return n[t+1]}return null}function l_(e){for(let n=0;n<e.length;n++){let t=e[n];if(Um(t))return n}return e.length}function d_(e,n){let t=e.indexOf(4);if(t>-1)for(t++;t<e.length;){let r=e[t];if(typeof r=="number")return-1;if(r===n)return t;t++}return-1}function u_(e,n){e:for(let t=0;t<n.length;t++){let r=n[t];if(e.length===r.length){for(let o=0;o<e.length;o++)if(e[o]!==r[o])continue e;return!0}}return!1}function pm(e,n){return e?":not("+n.trim()+")":n}function f_(e){let n=e[0],t=1,r=2,o="",i=!1;for(;t<e.length;){let a=e[t];if(typeof a=="string")if(r&2){let s=e[++t];o+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else r&8?o+="."+a:r&4&&(o+=" "+a);else o!==""&&!Ke(a)&&(n+=pm(i,o),o=""),r=a,i=i||!Ke(r);t++}return o!==""&&(n+=pm(i,o)),n}function Ep(e){return e.map(f_).join(",")}function m_(e){let n=[],t=[],r=1,o=2;for(;r<e.length;){let i=e[r];if(typeof i=="string")o===2?i!==""&&n.push(i,e[++r]):o===8&&t.push(i);else{if(!Ke(o))break;o=i}r++}return t.length&&n.push(1,...t),n}var Rt={},At=(function(e){return e[e.Important=1]="Important",e[e.DashCase=2]="DashCase",e})(At||{}),p_;function Hl(e,n){return p_(e,n)}var Ul=new Set;var K0=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var Ua=(function(e){return e[e.CHANGE_DETECTION=0]="CHANGE_DETECTION",e[e.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",e})(Ua||{}),Ot=new g(""),hm=new Set;function on(e){hm.has(e)||(hm.add(e),performance?.mark?.("mark_feature_usage",{detail:{feature:e}}))}var $l=(()=>{class e{impl=null;execute(){this.impl?.execute()}static \u0275prov=L({token:e,providedIn:"root",factory:()=>new e})}return e})(),Ip=[0,1,2,3],Cp=(()=>{class e{ngZone=m(W);scheduler=m(wt);errorHandler=m(Se,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){m(Ot,{optional:!0})}execute(){let t=this.sequences.size>0;t&&H(F.AfterRenderHooksStart),this.executing=!0;for(let r of Ip)for(let o of this.sequences)if(!(o.erroredOrDestroyed||!o.hooks[r]))try{o.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let i=o.hooks[r];return i(o.pipelinedValue)},o.snapshot))}catch(i){o.erroredOrDestroyed=!0,this.errorHandler?.handleError(i)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),t&&H(F.AfterRenderHooksEnd)}register(t){let{view:r}=t;r!==void 0?((r[Tn]??=[]).push(t),Rn(r),r[D]|=4096):this.addSequence(t)}addSequence(t){this.executing?this.deferredRegistrations.add(t):this.sequences.add(t),this.scheduler.notify(7)}unregister(t){this.executing&&this.sequences.has(t)?(t.erroredOrDestroyed=!0,t.pipelinedValue=void 0,t.once=!0):(this.sequences.delete(t),this.deferredRegistrations.delete(t))}maybeTrace(t,r){return r?r.run(Ua.AFTER_NEXT_RENDER,t):t()}static \u0275prov=L({token:e,providedIn:"root",factory:()=>new e})}return e})(),Da=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,t,r,o,i,a=null){this.impl=n,this.hooks=t,this.view=r,this.once=o,this.snapshot=a,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[Tn];n&&(this.view[Tn]=n.filter(t=>t!==this))}};function $a(e,n){let t=n?.injector??m(Q);return on("NgAfterNextRender"),g_(e,t,n,!0)}function h_(e){return e instanceof Function?[void 0,void 0,e,void 0]:[e.earlyRead,e.write,e.mixedReadWrite,e.read]}function g_(e,n,t,r){let o=n.get($l);o.impl??=n.get(Cp);let i=n.get(Ot,null,{optional:!0}),a=t?.manualCleanup!==!0?n.get(ge):null,s=n.get(Do,null,{optional:!0}),c=new Da(o.impl,h_(e),s?.view,r,a,i?.snapshot(null));return o.impl.register(c),c}var nn=null;function gm(e,n,t,r){nn?.maybeQueueEnterAnimation(e,n,t,r)}function bm(e,n,t,r){nn===null?r(!1):nn.runLeaveAnimationsWithCallback(e,n,t,r)}function b_(e,n,t){nn?.cancelLeavingNodes(e,n,t)}function v_(e,n,t){nn?.trackLeavingNodes(e,n,t)}function vm(e){return nn!==null&&nn.reusedNodes.has(e)}function qc(e){nn?.reusedNodes.delete(e)}function xr(e,n,t,r,o,i,a,s){if(o!=null){let c,l=!1;$e(o)?c=o:It(o)&&(l=!0,o=o[Xe]);let d=Ie(o);e===0&&r!==null?(gm(s,r,i,t),a==null?vp(n,r,d):jn(n,r,d,a||null,!0)):e===1&&r!==null?(jn(n,r,d,a||null,!0),b_(i,d,s),vm(d)||gm(s,r,i,t)):e===2?(s?.[yf]?.leave?.has(i.index)&&v_(i,d,s),qc(d),bm(s,i,t,u=>{if(vm(d)){qc(d);return}Jy(n,d,l,u)})):e===3&&(qc(d),bm(s,i,t,()=>{n.destroyNode(d)})),c!=null&&x_(n,e,t,c,i,r,a)}}function y_(e,n){Sp(e,n),n[Xe]=null,n[be]=null}function __(e,n,t,r,o,i){r[Xe]=o,r[be]=n,za(e,r,t,1,o,i)}function Sp(e,n){n[at].changeDetectionScheduler?.notify(9),za(e,n,n[X],2,null,null)}function w_(e){let n=e[Er];if(!n)return Zc(e[C],e);for(;n;){let t=null;if(It(n))t=n[Er];else{let r=n[Ne];r&&(t=r)}if(!t){for(;n&&!n[Ue]&&n!==e;)It(n)&&Zc(n[C],n),n=n[ie];n===null&&(n=e),It(n)&&Zc(n[C],n),t=n&&n[Ue]}n=t}}function zl(e,n){let t=e[An],r=t.indexOf(n);t.splice(r,1)}function Gl(e,n){if(kn(n))return;let t=n[X];t.destroyNode&&za(e,n,t,3,null,null),w_(n)}function Zc(e,n){if(kn(n))return;let t=_(null);try{n[D]&=-129,n[D]|=256,n[Fe]&&hn(n[Fe]),I_(e,n),E_(e,n),n[C].type===1&&n[X].destroy();let r=n[Et];if(r!==null&&$e(n[ie])){r!==n[ie]&&zl(r,n);let o=n[st];o!==null&&o.detachView(e)}il(n)}finally{_(t)}}function E_(e,n){let t=e.cleanup,r=n[wr];if(t!==null)for(let a=0;a<t.length-1;a+=2)if(typeof t[a]=="string"){let s=t[a+3];s>=0?r[s]():r[-s].unsubscribe(),a+=2}else{let s=r[t[a+1]];t[a].call(s)}r!==null&&(n[wr]=null);let o=n[vt];if(o!==null){n[vt]=null;for(let a=0;a<o.length;a++){let s=o[a];s()}}let i=n[yt];if(i!==null){n[yt]=null;for(let a of i)a.destroy()}}function I_(e,n){let t;if(e!=null&&(t=e.destroyHooks)!=null)for(let r=0;r<t.length;r+=2){let o=n[t[r]];if(!(o instanceof Bn)){let i=t[r+1];if(Array.isArray(i))for(let a=0;a<i.length;a+=2){let s=o[i[a]],c=i[a+1];H(F.LifecycleHookStart,s,c);try{c.call(s)}finally{H(F.LifecycleHookEnd,s,c)}}else{H(F.LifecycleHookStart,o,i);try{i.call(o)}finally{H(F.LifecycleHookEnd,o,i)}}}}}function Dp(e,n,t){if(n===null)throw new y(510,!1);return C_(e,n.parent,t)}function C_(e,n,t){let r=n;for(;r!==null&&r.type&168;)n=r,r=n.parent;if(r===null)return t[Xe];if(Ct(r)){let{encapsulation:o}=e.data[r.directiveStart+r.componentOffset];if(o===et.None||o===et.Emulated)return null}return Le(r,t)}function Np(e,n,t){return D_(e,n,t)}function S_(e,n,t){return e.type&40?Le(e,t):null}var D_=S_,ym;function Wl(e,n,t,r){let o=Dp(e,r,n),i=n[X],a=r.parent||n[be],s=Np(a,r,n);if(o!=null)if(Array.isArray(t))for(let c=0;c<t.length;c++)mm(i,o,t[c],s,!1);else mm(i,o,t,s,!1);ym!==void 0&&ym(i,r,n,t,o)}function xo(e,n){if(n!==null){let t=n.type;if(t&3)return Le(n,e);if(t&4)return bl(-1,e[n.index]);if(t&8){let r=n.child;if(r!==null)return xo(e,r);{let o=e[n.index];return $e(o)?bl(-1,o):Ie(o)}}else{if(t&128)return xo(e,n.next);if(t&32)return Hl(n,e)()||Ie(e[n.index]);{let r=Mp(e,n);if(r!==null){if(Array.isArray(r))return r[0];let o=_t(e[De]);return xo(o,r)}else return xo(e,n.next)}}}return null}function Mp(e,n){if(n!==null){let r=e[De][be],o=n.projection;return r.projection[o]}return null}function bl(e,n){let t=Ne+e+1;if(t<n.length){let r=n[t],o=r[C].firstChild;if(o!==null)return xo(r,o)}return n[Kt]}function ql(e,n,t,r,o,i,a){for(;t!=null;){let s=r[it];if(t.type===128){t=t.next;continue}let c=r[t.index],l=t.type;if(a&&n===0&&(c&&kr(Ie(c),r),t.flags|=2),!ja(t))if(l&8)ql(e,n,t.child,r,o,i,!1),xr(n,e,s,o,c,t,i,r);else if(l&32){let d=Hl(t,r),u;for(;u=d();)xr(n,e,s,o,u,t,i,r);xr(n,e,s,o,c,t,i,r)}else l&16?xp(e,n,r,t,o,i):xr(n,e,s,o,c,t,i,r);t=a?t.projectionNext:t.next}}function za(e,n,t,r,o,i){e.type===3?N_(t,r,n,o,i):ql(t,r,e.firstChild,n,o,i,!1)}function N_(e,n,t,r,o){let a=t[C].firstChild,s=a.next,c=Ie(t[a.index]),l=Ie(t[s.index]),d=s.index+1,u=t[d];if(n===1||n===0)r!==null&&(u&&u.hasChildNodes()?jn(e,r,u,o,!0):(jn(e,r,c,o,!0),jn(e,r,l,o,!0)));else if(n===2){if(u||(u=document.createDocumentFragment(),t[d]=u),c&&c.parentNode===u)return;let p=c;for(;p!==null;){let f=p.nextSibling;if(u.appendChild(p),p===l)break;p=f}}}function M_(e,n,t){let r=n[X],o=Dp(e,t,n),i=t.parent||n[be],a=Np(i,t,n);xp(r,0,n,t,o,a)}function xp(e,n,t,r,o,i){let a=t[De],c=a[be].projection[r.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let d=c[l];xr(n,e,t[it],o,d,r,i,t)}else{let l=c,d=a[ie];tp(r)&&(l.flags|=128),ql(e,n,l,d,o,i,!0)}}function x_(e,n,t,r,o,i,a){let s=r[Kt],c=Ie(r);if(s!==c&&xr(n,e,t,i,s,o,a),(r[D]&4)===0)for(let l=Ne;l<r.length;l++){let d=r[l];za(d[C],d,e,n,i,s)}}function T_(e,n,t,r,o){if(n)o?e.addClass(t,r):e.removeClass(t,r);else{let i=r.indexOf("-")===-1?void 0:At.DashCase;o==null?e.removeStyle(t,r,i):(typeof o=="string"&&o.endsWith("!important")&&(o=o.slice(0,-10),i|=At.Important),e.setStyle(t,r,o,i))}}function Zl(e,n,t,r,o,i,a,s,c,l,d){let u=pe+r,p=u+o,f=A_(u,p),h=typeof l=="function"?l():l;return f[C]={type:e,blueprint:f,template:t,queries:null,viewQuery:s,declTNode:n,data:f.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i=="function"?i():i,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:c,consts:h,incompleteFirstPass:!1,ssrId:d}}function A_(e,n){let t=[];for(let r=0;r<n;r++)t.push(r<e?null:Rt);return t}function k_(e){let n=e.tView;return n===null||n.incompleteFirstPass?e.tView=Zl(1,null,e.template,e.decls,e.vars,e.directiveDefs,e.pipeDefs,e.viewQuery,e.schemas,e.consts,e.id):n}function Yl(e,n,t,r,o,i,a,s,c,l,d){let u=n.blueprint.slice();return u[Xe]=o,u[D]=r|4|128|8|64|1024,(l!==null||e&&e[D]&2048)&&(u[D]|=2048),Sc(u),u[ie]=u[Ir]=e,u[Ee]=t,u[at]=a||e&&e[at],u[X]=s||e&&e[X],u[it]=c||e&&e[it]||null,u[be]=i,u[wo]=My(),u[Mn]=d,u[Ec]=l,u[De]=n.type==2?e[De]:u,u}function R_(e,n,t){let r=Le(n,e),o=k_(t),i=e[at].rendererFactory,a=Ql(e,Yl(e,o,null,Tp(t),r,n,null,i.createRenderer(r,t),null,null,null));return e[n.index]=a}function Tp(e){let n=16;return e.onPush&&(n=64),n}function Ap(e,n,t,r){if(t===0)return-1;let o=n.length;for(let i=0;i<t;i++)n.push(r),e.blueprint.push(r),e.data.push(null);return o}function Ql(e,n){return e[Er]?e[wc][Ue]=n:e[Er]=n,e[wc]=n,n}function Z(e=1){kp(te(),A(),On()+e,!1)}function kp(e,n,t,r){if(!r)if((n[D]&3)===3){let i=e.preOrderCheckHooks;i!==null&&ba(n,i,t)}else{let i=e.preOrderHooks;i!==null&&va(n,i,0,t)}en(t)}var jo=(function(e){return e[e.None=0]="None",e[e.SignalBased=1]="SignalBased",e[e.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",e})(jo||{});function Hn(e,n,t,r){let o=_(null);try{let[i,a,s]=e.inputs[t],c=null;(a&jo.SignalBased)!==0&&(c=n[i][se]),c!==null&&c.transformFn!==void 0?r=c.transformFn(r):s!==null&&(r=s.call(n,r)),e.setInput!==null?e.setInput(n,c,r,t,i):Vm(n,c,i,r)}finally{_(o)}}function Rp(e,n,t,r,o){let i=On(),a=r&2;try{en(-1),a&&n.length>pe&&kp(e,n,pe,!1);let s=a?F.TemplateUpdateStart:F.TemplateCreateStart;H(s,o,t),t(r,o)}finally{en(i);let s=a?F.TemplateUpdateEnd:F.TemplateCreateEnd;H(s,o,t)}}function O_(e,n,t){Lp(e,n,t),(t.flags&64)===64&&Vp(e,n,t)}function Xl(e,n,t=Le){let r=n.localNames;if(r!==null){let o=n.index+1;for(let i=0;i<r.length;i+=2){let a=r[i+1],s=a===-1?t(n,e):e[a];e[o++]=s}}}function P_(e,n,t,r){let i=r.get(cp,sp)||t===et.ShadowDom||t===et.ExperimentalIsolatedShadowDom,a=e.selectRootElement(n,i);return F_(a),a}function F_(e){L_(e)}var L_=()=>null;function V_(e){return e==="class"?"className":e==="for"?"htmlFor":e==="formaction"?"formAction":e==="innerHtml"?"innerHTML":e==="readonly"?"readOnly":e==="tabindex"?"tabIndex":e}function Op(e,n,t,r,o,i){let a=n[C];if(Kl(e,a,n,t,r)){Ct(e)&&j_(n,e.index);return}e.type&3&&(t=V_(t)),Pp(e,n,t,r,o,i)}function Pp(e,n,t,r,o,i){if(e.type&3){let a=Le(e,n);r=i!=null?i(r,e.value||"",t):r,r=Fp(t,a,r),o.setProperty(a,t,r)}else e.type&12}function Fp(e,n,t,r=!1){return e==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?t==null?r?t:"":tt(t):t}function j_(e,n){let t=ze(n,e);t[D]&16||(t[D]|=64)}function Lp(e,n,t){let r=t.directiveStart,o=t.directiveEnd;Ct(t)&&R_(n,t,e.data[r+t.componentOffset]),e.firstCreatePass||Ca(t,n);let i=t.initialInputs;for(let a=r;a<o;a++){let s=e.data[a],c=ko(n,e,a,t);if(kr(c,n),i!==null&&$_(n,a-r,c,s,t,i),St(s)){let l=ze(t.index,n);l[Ee]=ko(n,e,a,t)}}}function Vp(e,n,t){let r=t.directiveStart,o=t.directiveEnd,i=t.index,a=Pf();try{en(i);for(let s=r;s<o;s++){let c=e.data[s],l=n[s];na(s),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&B_(c,l)}}finally{en(-1),na(a)}}function B_(e,n){e.hostBindings!==null&&e.hostBindings(1,n)}function H_(e,n){let t=e.directiveRegistry,r=null;if(t)for(let o=0;o<t.length;o++){let i=t[o];wp(n,i.selectors,!1)&&(r??=[],St(i)?r.unshift(i):r.push(i))}return r}function U_(e,n,t,r,o,i){let a=Le(e,n);r=Fp(t,a,r,!0),e_(n[X],a,i,e.value,t,r,o)}function $_(e,n,t,r,o,i){let a=i[n];if(a!==null)for(let s=0;s<a.length;s+=2){let c=a[s],l=a[s+1];Hn(r,t,c,l)}}function jp(e,n,t,r,o){let i=pe+t,a=n[C],s=o(a,n,e,r,t);n[i]=s,Dr(e,!0);let c=e.type===2;return c?(yp(n[X],s,e),(Nf()===0||Xi(e))&&kr(s,n),Mf()):kr(s,n),sa()&&(!c||!ja(e))&&Wl(a,n,s,e),e}function Bp(e){let n=e;return Oc()?Pc():(n=n.parent,Dr(n,!1)),n}function z_(e,n){let t=e[it];if(!t)return;let r;try{r=t.get(Fn,null)}catch{r=null}r?.(n)}function Kl(e,n,t,r,o){let i=e.inputs?.[r],a=e.hostDirectiveInputs?.[r],s=!1;if(a)for(let c=0;c<a.length;c+=2){let l=a[c],d=a[c+1],u=n.data[l];Hn(u,t[l],d,o),s=!0}if(i)for(let c of i){let l=t[c],d=n.data[c];Hn(d,l,r,o),s=!0}return s}function G_(e,n,t,r,o,i){let a=null,s=null,c=null,l=!1,d=e.directiveToIndex.get(r.type);if(typeof d=="number"?a=d:[a,s,c]=d,s!==null&&c!==null&&e.hostDirectiveInputs&&Object.hasOwn(e.hostDirectiveInputs,o)){let u=e.hostDirectiveInputs[o];for(let p=0;p<u.length;p+=2){let f=u[p];if(f>=s&&f<=c){let h=n.data[f],I=u[p+1];Hn(h,t[f],I,i),l=!0}else if(f>c)break}}return a!==null&&Object.hasOwn(r.inputs,o)&&(Hn(r,t[a],o,i),l=!0),l}function W_(e,n){let t=ze(n,e),r=t[C];q_(r,t);let o=t[Xe];o!==null&&t[Mn]===null&&(t[Mn]=sl(o,t[it])),H(F.ComponentStart);try{Jl(r,t,t[Ee])}finally{H(F.ComponentEnd,t[Ee])}}function q_(e,n){for(let t=n.length;t<e.blueprint.length;t++)n.push(e.blueprint[t])}function Jl(e,n,t){oa(n);try{let r=e.viewQuery;r!==null&&cl(1,r,t);let o=e.template;o!==null&&Rp(e,n,o,1,t),e.firstCreatePass&&(e.firstCreatePass=!1),n[st]?.finishViewCreation(e),e.staticContentQueries&&lp(e,n),e.staticViewQueries&&cl(2,e.viewQuery,t);let i=e.components;i!==null&&Z_(n,i)}catch(r){throw e.firstCreatePass&&(e.incompleteFirstPass=!0,e.firstCreatePass=!1),r}finally{n[D]&=-5,ia()}}function Z_(e,n){for(let t=0;t<n.length;t++)W_(e,n[t])}function ed(e,n,t,r){let o=_(null);try{let i=n.tView,a=Yl(e,i,t,16,null,n,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),s=e[n.index];a[Et]=s;let c=e[st];return c!==null&&(a[st]=c.createEmbeddedView(i)),Jl(i,a,t),a}finally{_(o)}}function Na(e,n){return!n||n.firstChild===null||tp(e)}function Ro(e,n,t,r,o=!1){if(e.type===3){let i=e.firstChild,a=i.next,s=Ie(n[i.index]),c=Ie(n[a.index]),l=s;for(;l!==null&&(r.push(l),l!==c);)l=l.nextSibling;return r}for(;t!==null;){if(t.type===128){t=o?t.projectionNext:t.next;continue}let i=n[t.index];if(i!==null)if($e(i)){let s=i[Kt];s!==i[Xe]&&r.push(Ie(i)),i[D]&4||Hp(i,r),r.push(s)}else r.push(Ie(i));let a=t.type;if(a&8)Ro(e,n,t.child,r);else if(a&32){let s=Hl(t,n),c;for(;c=s();)r.push(c)}else if(a&16){let s=Mp(n,t);if(Array.isArray(s))r.push(...s);else{let c=_t(n[De]);Ro(c[C],c,s,r,!0)}}t=o?t.projectionNext:t.next}return r}function Hp(e,n){for(let t=Ne;t<e.length;t++){let r=e[t],o=r[C].firstChild;o!==null&&Ro(r[C],r,o,n)}}function Up(e){if(e[Tn]!==null){for(let n of e[Tn])n.impl.addSequence(n);e[Tn].length=0}}var $p=[];function Y_(e){return e[Fe]??Q_(e)}function Q_(e){let n=$p.pop()??Object.create(K_);return n.lView=e,n}function X_(e){e.lView[Fe]!==e&&(e.lView=null,$p.push(e))}var K_=B(E({},zt),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:e=>{Rn(e.lView)},consumerOnSignalRead(){this.lView[Fe]=this}});function J_(e){let n=e[Fe]??Object.create(ew);return n.lView=e,n}var ew=B(E({},zt),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:e=>{let n=_t(e.lView);for(;n&&!zp(n[C]);)n=_t(n);n&&Dc(n)},consumerOnSignalRead(){this.lView[Fe]=this}});function zp(e){return e.type!==2}function Gp(e){if(e[yt]===null)return;let n=!0;for(;n;){let t=!1;for(let r of e[yt])if(r.dirty&&(t=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),e[yt]===null))return;n=t&&!!(e[D]&4096)}}var tw=100;function Wp(e,n=0){let r=e[at].rendererFactory,o=!1;o||r.begin?.();try{nw(e,n)}finally{o||r.end?.()}}function nw(e,n){let t=Fc();try{ho(!0),vl(e,n);let r=0;for(;Co(e);){if(r===tw)throw new y(103,!1);r++,vl(e,1)}}finally{ho(t)}}function rw(e,n,t,r){if(kn(n))return;let o=n[D],i=!1,a=!1;oa(n);let s=!0,c=null,l=null;i||(zp(e)?(l=Y_(n),c=qt(l)):mi()===null?(s=!1,l=J_(n),c=qt(l)):n[Fe]&&(hn(n[Fe]),n[Fe]=null));try{Sc(n),kf(e.bindingStartIndex),t!==null&&Rp(e,n,t,2,r);let d=(o&3)===3;if(!i)if(d){let f=e.preOrderCheckHooks;f!==null&&ba(n,f,null)}else{let f=e.preOrderHooks;f!==null&&va(n,f,0,null),Gc(n,0)}if(a||ow(n),Gp(n),Zp(n,0),e.contentQueries!==null&&lp(e,n),!i)if(d){let f=e.contentCheckHooks;f!==null&&ba(n,f)}else{let f=e.contentHooks;f!==null&&va(n,f,1),Gc(n,1)}aw(e,n);let u=e.components;u!==null&&Qp(n,u,0);let p=e.viewQuery;if(p!==null&&cl(2,p,r),!i)if(d){let f=e.viewCheckHooks;f!==null&&ba(n,f)}else{let f=e.viewHooks;f!==null&&va(n,f,2),Gc(n,2)}if(e.firstUpdatePass===!0&&(e.firstUpdatePass=!1),n[Qi]){for(let f of n[Qi])f();n[Qi]=null}i||(Up(n),n[D]&=-73)}catch(d){qp(n,d,!i)}finally{l!==null&&(pn(l,c),s&&X_(l)),ia()}}function qp(e,n,t=!1){let r=!1,o=n,i=e,a=_(null);try{for(;i!==null;){if($e(i)){i=i[ie];continue}let s=i[Cr];if(s)try{let c=e[De][Ee],l=c?.constructor,d={declarationInstance:c,declarationType:l,caughtBy:s},u=_(null);try{s(qf(o),d)}finally{_(u)}r=!0;break}catch(c){o=c}i=i[ie]}}finally{_(a)}if(!r)throw t&&Rn(e),o}function Zp(e,n){for(let t=rp(e);t!==null;t=op(t))for(let r=Ne;r<t.length;r++){let o=t[r];Yp(o,n)}}function ow(e){for(let n=rp(e);n!==null;n=op(n)){if(!(n[D]&2))continue;let t=n[An];for(let r=0;r<t.length;r++){let o=t[r];Dc(o)}}}function iw(e,n,t){H(F.ComponentStart);let r=ze(n,e);try{Yp(r,t)}finally{H(F.ComponentEnd,r[Ee])}}function Yp(e,n){Ji(e)&&vl(e,n)}function vl(e,n){let r=e[C],o=e[D],i=e[Fe],a=!!(n===0&&o&16);if(a||=!!(o&64&&n===0),a||=!!(o&1024),a||=!!(i?.dirty&&Jr(i)),a||=!1,i&&(i.dirty=!1),e[D]&=-5121,a)rw(r,e,r.template,e[Ee]);else if(o&4096){let s=_(null);try{try{Gp(e)}catch(l){qp(e,l,!0)}Zp(e,1);let c=r.components;c!==null&&Qp(e,c,1),Up(e)}finally{_(s)}}}function Qp(e,n,t){for(let r=0;r<n.length;r++)iw(e,n[r],t)}function aw(e,n){let t=e.hostBindingOpCodes;if(t!==null)try{for(let r=0;r<t.length;r++){let o=t[r];if(o<0)en(~o);else{let i=o,a=t[++r],s=t[++r];Of(a,i);let c=n[i];H(F.HostBindingsUpdateStart,c);try{s(2,c)}finally{H(F.HostBindingsUpdateEnd,c)}}}}finally{en(-1)}}function td(e,n){let t=Fc()?64:1088;for(e[at].changeDetectionScheduler?.notify(n);e;){e[D]|=t;let r=_t(e);if(Sr(e)&&!r)return e;e=r}return null}function Xp(e,n,t,r){return[e,!0,0,n,null,r,null,t,null,null]}function sw(e,n){let t=Ne+n;if(t<e.length)return e[t]}function nd(e,n,t,r=!0){let o=n[C];if(lw(o,n,e,t),r){let a=bl(t,e),s=n[X],c=s.parentNode(e[Kt]);c!==null&&__(o,e[be],s,n,c,a)}let i=n[Mn];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function cw(e,n){let t=Ma(e,n);return t!==void 0&&Gl(t[C],t),t}function Ma(e,n){if(e.length<=Ne)return;let t=Ne+n,r=e[t];if(r){let o=r[Et];o!==null&&o!==e&&zl(o,r),n>0&&(e[t-1][Ue]=r[Ue]);let i=yo(e,Ne+n);y_(r[C],r);let a=i[st];a!==null&&a.detachView(i[C]),r[ie]=null,r[Ue]=null,r[D]&=-129}return r}function lw(e,n,t,r){let o=Ne+r,i=t.length;r>0&&(t[o-1][Ue]=n),r<i-Ne?(n[Ue]=t[o],hc(t,Ne+r,n)):(t.push(n),n[Ue]=null),n[ie]=t;let a=n[Et];a!==null&&t!==a&&Kp(a,n);let s=n[st];s!==null&&s.insertView(e),ea(n),n[D]|=128}function Kp(e,n){let t=e[An],r=n[ie];if(It(r))e[D]|=2;else{let o=r[ie][De];n[De]!==o&&(e[D]|=2)}t===null?e[An]=[n]:t.push(n)}var rn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,t=n[C];return Ro(t,n,t.firstChild,[])}constructor(n,t){this._lView=n,this._cdRefInjectingView=t}get context(){return this._lView[Ee]}set context(n){this._lView[Ee]=n}get destroyed(){return kn(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[ie];if($e(n)){let t=n[Eo],r=t?t.indexOf(this):-1;r>-1&&(Ma(n,r),yo(t,r))}this._attachedToViewContainer=!1}Gl(this._lView[C],this._lView)}onDestroy(n){ta(this._lView,n)}markForCheck(){td(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[D]&=-129}reattach(){ea(this._lView),this._lView[D]|=128}detectChanges(){this._lView[D]|=1024,Wp(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new y(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=Sr(this._lView),t=this._lView[Et];t!==null&&!n&&zl(t,this._lView),Sp(this._lView[C],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new y(902,!1);this._appRef=n;let t=Sr(this._lView),r=this._lView[Et];r!==null&&!t&&Kp(r,this._lView),ea(this._lView)}};var Oo=(()=>{class e{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=dw;constructor(t,r,o){this._declarationLView=t,this._declarationTContainer=r,this.elementRef=o}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(t,r){return this.createEmbeddedViewImpl(t,r)}createEmbeddedViewImpl(t,r,o){let i=ed(this._declarationLView,this._declarationTContainer,t,{embeddedViewInjector:r,dehydratedView:o});return new rn(i)}}return e})();function dw(){return rd(ve(),A())}function rd(e,n){return e.type&4?new Oo(n,e,Fr(e,n)):null}function Bo(e,n,t,r,o){let i=e.data[n];if(i===null)i=uw(e,n,t,r,o),Rf()&&(i.flags|=32);else if(i.type&64){i.type=t,i.value=r,i.attrs=o;let a=Tf();i.injectorIndex=a===null?-1:a.injectorIndex}return Dr(i,!0),i}function uw(e,n,t,r,o){let i=Rc(),a=Oc(),s=a?i:i&&i.parent,c=e.data[n]=mw(e,s,t,n,r,o);return fw(e,c,i,a),c}function fw(e,n,t,r){e.firstChild===null&&(e.firstChild=n),t!==null&&(r?t.child==null&&n.parent!==null&&(t.child=n):t.next===null&&(t.next=n,n.prev=t))}function mw(e,n,t,r,o,i){let a=n?n.injectorIndex:-1,s=0;return Tc()&&(s|=128),{type:t,index:r,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:o,namespace:Bc(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var pw=()=>null,hw=()=>null;function yl(e,n){return pw(e,n)}function gw(e,n,t){return hw(e,n,t)}var Jp=class{},nt=class{},Ae=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>bw()};function bw(){let e=A(),n=ve(),t=ze(n.index,e);return(It(t)?t:e)[X]}var eh=(()=>{class e{static \u0275prov=L({token:e,providedIn:"root",factory:()=>null})}return e})();function th(e){return e.debugInfo?.className||e.type.name||null}var _a={},xa=class{injector;parentInjector;constructor(n,t){this.injector=n,this.parentInjector=t}get(n,t,r){let o=this.injector.get(n,_a,r);return o!==_a||t===_a?o:this.parentInjector.get(n,t,r)}};function zn(e,n,t){if(t===Rt)return!1;let r=e[n];return Object.is(r,t)?!1:(e[n]=t,!0)}function To(e,n,t){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&Ty(o,i);let a=Ct(e)?ze(e.index,n):n;td(a,5);let s=n[Ee],c=_m(n,s,t,o),l=r.__ngNextListenerFn__;for(;l;)c=_m(n,s,l,o)&&c,l=l.__ngNextListenerFn__;return c}}function _m(e,n,t,r){let o=_(null);try{return H(F.OutputStart,n,t),t(r)!==!1}catch(i){return z_(e,i),!1}finally{H(F.OutputEnd,n,t),_(o)}}function vw(e,n,t,r,o,i,a,s){let c=Xi(e),l=!1,d=null;if(!r&&c&&(d=_w(n,t,i,e.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,l=!0}else{let u=Le(e,t),p=r?r(u):u;ky(t,p,i,s),r||(s.__ngNativeEl__=u);let f=o.listen(p,i,s);if(!yw(i)){let h=r?I=>r(Ie(I[e.index])):e.index;nh(h,n,t,i,s,f,!1)}}return l}function yw(e){return e.startsWith("animation")||e.startsWith("transition")}function _w(e,n,t,r){let o=e.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let a=o[i];if(a===t&&o[i+1]===r){let s=n[wr],c=o[i+2];return s&&s.length>c?s[c]:null}typeof a=="string"&&(i+=2)}return null}function nh(e,n,t,r,o,i,a){let s=n.firstCreatePass?Mc(n):null,c=Nc(t),l=c.length;c.push(o,i),s&&s.push(r,e,l,(l+1)*(a?-1:1))}function wm(e,n,t,r,o){let i=null,a=null,s=null,c=!1,l=e.directiveToIndex.get(t.type);if(typeof l=="number"?i=l:[i,a,s]=l,a!==null&&s!==null&&e.hostDirectiveOutputs&&Object.hasOwn(e.hostDirectiveOutputs,r)){let d=e.hostDirectiveOutputs[r];for(let u=0;u<d.length;u+=2){let p=d[u];if(p>=a&&p<=s)c=!0,Ta(e,n,p,d[u+1],r,o);else if(p>s)break}}return Object.hasOwn(t.outputs,r)&&(c=!0,Ta(e,n,i,r,r,o)),c}function Ta(e,n,t,r,o,i){let a=n[t],s=n[C],l=s.data[t].outputs[r],u=a[l].subscribe(i);nh(e.index,s,n,o,i,u,!0)}function Ho(){ww()}function ww(){let e=A(),n=te(),t=ve();if(n.firstCreatePass&&Iw(n,t),t.controlDirectiveIndex===-1)return;on("NgSignalForms");let r=e[t.controlDirectiveIndex];n.data[t.controlDirectiveIndex].controlDef.create(r,new Aa(e,n,t))}function Uo(){Ew()}function Ew(){let e=A(),n=te(),t=Mr();if(t.controlDirectiveIndex===-1)return;let r=n.data[t.controlDirectiveIndex].controlDef,o=e[t.controlDirectiveIndex];r.update(o,new Aa(e,n,t))}var Aa=class{lView;tView;tNode;hasPassThrough;constructor(n,t,r){this.lView=n,this.tView=t,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Le(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,t){let r=this.tView.data[this.tNode.customControlIndex];wm(this.tNode,this.lView,r,n,To(this.tNode,this.lView,t))}listenToCustomControlModel(n){let t=this.tNode.flags&1024?"valueChange":"checkedChange",r=this.tView.data[this.tNode.customControlIndex];wm(this.tNode,this.lView,r,t,To(this.tNode,this.lView,n))}setInputOnDirectives(n,t,r){let o=this.tNode.inputs?.[n],i=this.tNode.hostDirectiveInputs?.[n];if(!o&&!i)return!1;let a=!1;if(o)for(let s of o){if(s===this.tNode.controlDirectiveIndex)continue;let c=this.lView[s],l=this.tView.data[s];(!r||r(Im(c,l,n),c))&&(Hn(l,c,n,t),a=!0)}if(i)for(let s=0;s<i.length;s+=2){let c=i[s];if(c===this.tNode.controlDirectiveIndex)continue;let l=this.lView[c],d=i[s+1],u=this.tView.data[c];(!r||r(Im(l,u,n),l))&&(Hn(u,l,d,t),a=!0)}return a}setCustomControlModelInput(n){let t=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?"value":"checked";G_(this.tNode,this.tView,this.lView,t,r,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let t=this.tView.data[this.tNode.customControlIndex];return(t.signalFormsInputPresence??=this._buildCustomControlInputCache(t))[n]===!0}_buildCustomControlInputCache(n){let t={};for(let r in n.inputs)t[r]=!0;if(n.hostDirectives!==null){let r=[...n.hostDirectives];for(;r.length>0;){let o=r.shift();if(typeof o!="function"){for(let a in o.inputs)t[o.inputs[a]]=!0;let i=Em(o.directive);i!==null&&r.push(...i);continue}for(let i of o()){if(typeof i=="function")continue;if(i.inputs)for(let s=0;s<i.inputs.length;s+=2){let c=i.inputs[s+1]||i.inputs[s];t[c]=!0}let a=Em(i.directive);a!==null&&r.push(...a)}}}return t}};function Em(e){return typeof e=="function"&&"\u0275dir"in e?e.\u0275dir.hostDirectives??null:null}function Im(e,n,t){if(!n.inputs||!Object.hasOwn(n.inputs,t))return;let[r,o]=n.inputs[t];if((o&jo.SignalBased)!==0){let a=e[r][se];return a.value===La?void 0:a.value}return e[r]}function Iw(e,n,t){for(let o=n.directiveStart;o<n.directiveEnd;o++)if(e.data[o].controlDef){n.controlDirectiveIndex=o;break}if(n.controlDirectiveIndex===-1)return;let r=e.data[n.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(n.inputs?.[r.passThroughInput]?.length??0)>1){n.flags|=4096;return}Cw(e,n)}function Cw(e,n){for(let t=n.directiveStart;t<n.directiveEnd;t++){let r=e.data[t];if(!(n.directiveToIndex&&!n.directiveToIndex.has(r.type))){if(Cm(r,"value")){n.flags|=1024,n.customControlIndex=t;return}if(Cm(r,"checked")){n.flags|=2048,n.customControlIndex=t;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let t=(r,o)=>{let i=n.hostDirectiveInputs[r],a=n.hostDirectiveOutputs[r+"Change"];if(!i||!a)return!1;for(let s=0;s<i.length;s+=2){let c=i[s];for(let l=0;l<a.length;l+=2){let d=a[l];if(c===d)for(let u of n.directiveToIndex.values()){if(!Array.isArray(u))continue;let[p,f,h]=u;if(c>=f&&c<=h)return n.flags|=o,n.customControlIndex=p,!0}}}return!1};if(t("value",1024)||t("checked",2048))return}}function Cm(e,n){return Sw(e,n)&&Dw(e,n+"Change")}function Sw(e,n){return n in e.inputs}function Dw(e,n){return n in e.outputs}var _l=Symbol("BINDING");var Gn=new g("");function ka(e,n,t){let r=t?e.styles:null,o=t?e.classes:null,i=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")i=s;else if(i==1)o=Ui(o,s);else if(i==2){let c=s,l=n[++a];r=Ui(r,c+": "+l+";")}}t?e.styles=r:e.stylesWithoutHost=r,t?e.classes=o:e.classesWithoutHost=o}function he(e,n=0){let t=A();if(t===null)return x(e,n);let r=ve();return Ym(r,t,we(e),n)}function Nw(e,n,t,r,o){let i=r===null?null:{"":-1},a=o(e,t);if(a!==null){let s=a,c=null,l=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,c,l]=d.resolveHostDirectives(a);break}Tw(e,n,t,s,i,c,l)}i!==null&&r!==null&&Mw(t,r,i)}function Mw(e,n,t){let r=e.localNames=[];for(let o=0;o<n.length;o+=2){let i=t[n[o+1]];if(i==null)throw new y(-301,!1);r.push(n[o],i)}}function xw(e,n,t){n.componentOffset=t,(e.components??=[]).push(n.index)}function Tw(e,n,t,r,o,i,a){let s=r.length,c=null;for(let p=0;p<s;p++){let f=r[p];c===null&&St(f)&&(c=f,xw(e,t,p)),rl(Ca(t,n),e,f.type)}Fw(t,e.data.length,s),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let p=0;p<s;p++){let f=r[p];f.providersResolver&&f.providersResolver(f)}let l=!1,d=!1,u=Ap(e,n,s,null);s>0&&(t.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=r[p];if(t.mergedAttrs=Ar(t.mergedAttrs,f.hostAttrs),kw(e,t,n,u,f),Pw(u,f,o),a!==null&&a.has(f)){let[I,w]=a.get(f);t.directiveToIndex.set(f.type,[u,I+t.directiveStart,w+t.directiveStart])}else(i===null||!i.has(f))&&t.directiveToIndex.set(f.type,u);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let h=f.type.prototype;!l&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((e.preOrderHooks??=[]).push(t.index),l=!0),!d&&(h.ngOnChanges||h.ngDoCheck)&&((e.preOrderCheckHooks??=[]).push(t.index),d=!0),u++}Aw(e,t,i)}function Aw(e,n,t){for(let r=n.directiveStart;r<n.directiveEnd;r++){let o=e.data[r];if(t===null||!t.has(o))Sm(0,n,o,r),Sm(1,n,o,r),Nm(n,r,!1);else{let i=t.get(o);Dm(0,n,i,r),Dm(1,n,i,r),Nm(n,r,!0)}}}function Sm(e,n,t,r){let o=e===0?t.inputs:t.outputs;for(let i in o)if(Object.hasOwn(o,i)){let a;e===0?(a=n.inputs??={},rh(n,i)):a=n.outputs??={},a[i]??=[],a[i].push(r)}}function Dm(e,n,t,r){let o=e===0?t.inputs:t.outputs;for(let i in o)if(Object.hasOwn(o,i)){let a=o[i],s;e===0?(s=n.hostDirectiveInputs??={},rh(n,a)):s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(r,i)}}function rh(e,n){n==="class"?e.flags|=8:n==="style"&&(e.flags|=16)}function Nm(e,n,t){let{attrs:r,inputs:o,hostDirectiveInputs:i}=e;if(r===null||!t&&o===null||t&&i===null||Bl(e)){e.initialInputs??=[],e.initialInputs.push(null);return}let a=null,s=0;for(;s<r.length;){let c=r[s];if(c===0){s+=4;continue}else if(c===5){s+=2;continue}else if(typeof c=="number")break;if(!t&&Object.hasOwn(o,c)){let l=o[c];for(let d of l)if(d===n){a??=[],a.push(c,r[s+1]);break}}else if(t&&Object.hasOwn(i,c)){let l=i[c];for(let d=0;d<l.length;d+=2)if(l[d]===n){a??=[],a.push(l[d+1],r[s+1]);break}}s+=2}e.initialInputs??=[],e.initialInputs.push(a)}function kw(e,n,t,r,o){e.data[r]=o;let i=o.factory||(o.factory=In(o.type,!0)),a=new Bn(i,St(o),he,null);e.blueprint[r]=a,t[r]=a,Rw(e,n,r,Ap(e,t,o.hostVars,Rt),o)}function Rw(e,n,t,r,o){let i=o.hostBindings;if(i){let a=e.hostBindingOpCodes;a===null&&(a=e.hostBindingOpCodes=[]);let s=~n.index;Ow(a)!=s&&a.push(s),a.push(t,r,i)}}function Ow(e){let n=e.length;for(;n>0;){let t=e[--n];if(typeof t=="number"&&t<0)return t}return 0}function Pw(e,n,t){if(t){if(n.exportAs)for(let r=0;r<n.exportAs.length;r++)t[n.exportAs[r]]=e;St(n)&&(t[""]=e)}}function Fw(e,n,t){e.flags|=1,e.directiveStart=n,e.directiveEnd=n+t,e.providerIndexes=n}function oh(e,n,t,r,o,i,a,s){let c=n[C],l=c.consts,d=Jt(l,a),u=Bo(c,e,t,r,d);return i&&Nw(c,n,u,Jt(l,s),o),u.mergedAttrs=Ar(u.mergedAttrs,u.attrs),u.attrs!==null&&ka(u,u.attrs,!1),u.mergedAttrs!==null&&ka(u,u.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,u),u}function ih(e,n){cy(e,n),Ic(n)&&e.queries.elementEnd(n)}function Lw(e,n,t,r,o,i){let a=n.consts,s=Jt(a,o),c=Bo(n,e,t,r,s);if(c.mergedAttrs=Ar(c.mergedAttrs,c.attrs),i!=null){let l=Jt(a,i);c.localNames=[];for(let d=0;d<l.length;d+=2)c.localNames.push(l[d],-1)}return c.attrs!==null&&ka(c,c.attrs,!1),c.mergedAttrs!==null&&ka(c,c.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,c),c}var od="en-US";function Vw(){return typeof $localize<"u"&&$localize.locale||od}var id=new g("",{factory:()=>m(id,{optional:!0,skipSelf:!0})||Vw()});var ah=typeof ShadowRoot<"u",jw=typeof Document<"u";function Bw(e){return Object.keys(e).map(n=>{let[t,r,o]=e[n],i={propName:t,templateName:n,isSignal:(r&jo.SignalBased)!==0};return o&&(i.transform=o),i})}function Hw(e){return Object.keys(e).map(n=>({propName:e[n],templateName:n}))}function Uw(e,n,t){let r=n instanceof Te?n:n?.injector;return r&&e.getStandaloneInjector!==null&&(r=e.getStandaloneInjector(r)||r),r?new xa(t,r):t}function $w(e){let n=e.get(nt,null);if(n===null)throw new y(407,!1);let t=e.get(eh,null),r=e.get(wt,null),o=e.get(Ot,null,{optional:!0});return{rendererFactory:n,sanitizer:t,changeDetectionScheduler:r,ngReflect:!1,tracingService:o,locale:e.get(id,od)}}function zw(e,n,t){let r=sh(e);return bp(n,r,r==="svg"?Io:r==="math"?Cc:t)}function Gw(e){if((e&&"localName"in e&&typeof e.localName=="string"?e.localName:e?.tagName)?.toLowerCase()==="script")throw new y(905,!1)}function sh(e){return(e.selectors[0][0]||"div").toLowerCase()}var Rr=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=Bw(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=Hw(this.componentDef.outputs),this.cachedOutputs}constructor(n,t){this.componentDef=n,this.ngModule=t,this.componentType=n.type,this.selector=Ep(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!t}create(n,t,r,o,i,a,s,c){H(F.DynamicComponentStart);let l=_(null);try{let d=this.componentDef,u=Uw(d,o||this.ngModule,n),p=$w(u),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(th(d),()=>this.createComponentRef(p,u,t,r,i,a,s,c),d.type):this.createComponentRef(p,u,t,r,i,a,s,c)}finally{_(l)}}createComponentRef(n,t,r,o,i,a,s,c){let l=this.componentDef,d=Ww(o,l,a,i,c),u=n.rendererFactory.createRenderer(null,l),p=o?P_(u,o,l.encapsulation,t):zw(l,u,s??null);Gw(p);let f=t.get(Gn,null),h=qw(p,()=>t.get(V,null)??ap());f&&f.addHost(h);let I=a?.some(Mm)||i?.some(O=>typeof O!="function"&&O.bindings.some(Mm)),w=Yl(null,d,null,512|Tp(l),null,null,n,u,t,null,sl(p,t,!0));f&&ah&&h instanceof ShadowRoot&&ta(w,()=>{f.removeHost(h)}),w[pe]=p,oa(w);let T=null;try{let O=oh(pe,w,2,"#host",()=>d.directiveRegistry,!0,0);yp(u,p,O),kr(p,w),Lp(d,w,O),T=ze(O.index,w),o&&(T[Mn]=sl(p,T[it])),(O.flags&64)===64&&Vp(d,w,O),dp(d,O,w),ih(d,O),r!==void 0&&Yw(O,this.ngContentSelectors,r),w[Ee]=T[Ee],Jl(d,w,null)}catch(O){throw T!==null&&il(T),il(w),O}finally{H(F.DynamicComponentEnd),ia()}return new Ra(this.componentType,w,!!I)}};function Ww(e,n,t,r,o){let i=e?["ng-version","22.3.4"]:m_(n.selectors[0]),a=null,s=null,c=0;if(t)for(let u of t)c+=u[_l].requiredVars,u.create&&(u.targetIdx=0,(a??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let p=r[u];if(typeof p!="function")for(let f of p.bindings){c+=f[_l].requiredVars;let h=u+1;f.create&&(f.targetIdx=h,(a??=[]).push(f)),f.update&&(f.targetIdx=h,(s??=[]).push(f))}}let l=[n];if(r)for(let u of r){let p=typeof u=="function"?u:u.type,f=Gi(p);l.push(f)}return Zl(0,null,Zw(a,s),1,c,l,null,null,null,[i],null)}function qw(e,n){let t=e.getRootNode?.();return jw&&t instanceof Document?t.head:t&&ah&&t instanceof ShadowRoot?t:n().head}function Zw(e,n){return!e&&!n?null:t=>{if(t&1&&e)for(let r of e)r.create();if(t&2&&n)for(let r of n)r.update()}}function Mm(e){let n=e[_l].kind;return n==="input"||n==="twoWay"}var Ra=class extends Jp{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,t,r){super(),this._rootLView=t,this._hasInputBindings=r,this._tNode=Ki(t[C],pe),this.location=Fr(this._tNode,t),this.instance=ze(this._tNode.index,t)[Ee],this.hostView=this.changeDetectorRef=new rn(t,void 0),this.componentType=n}setInput(n,t){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),t))return;let o=this._rootLView,i=Kl(r,o[C],o,n,t);this.previousInputValues.set(n,t);let a=ze(r.index,o);td(a,1)}get injector(){return new xt(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function Yw(e,n,t){let r=e.projection=[];for(let o=0;o<n.length;o++){let i=t[o];r.push(i!=null&&i.length?Array.from(i):null)}}var Ga=(()=>{class e{static __NG_ELEMENT_ID__=Qw}return e})();function Qw(){let e=ve();return ch(e,A())}var wl=class e extends Ga{_lContainer;_hostTNode;_hostLView;constructor(n,t,r){super(),this._lContainer=n,this._hostTNode=t,this._hostLView=r}get element(){return Fr(this._hostTNode,this._hostLView)}get injector(){return new xt(this._hostTNode,this._hostLView)}get parentInjector(){let n=Al(this._hostTNode,this._hostLView);if($m(n)){let t=Ia(n,this._hostLView),r=Ea(n),o=t[C].data[r+8];return new xt(o,t)}else return new xt(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let t=xm(this._lContainer);return t!==null&&t[n]||null}get length(){return this._lContainer.length-Ne}createEmbeddedView(n,t,r){let o,i,a;typeof r=="number"?o=r:r!=null&&(o=r.index,i=r.injector,a=r.onError);let s=yl(this._lContainer,n.ssrId),c=n.createEmbeddedViewImpl(t||{},i,s);return a&&(c._lView[Cr]=a),this.insertImpl(c,o,Na(this._hostTNode,s)),c}createComponent(n,t,r,o,i,a,s){let c,l,d=t||{};c=d.index,r=d.injector,o=d.projectableNodes,i=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,l=d.onError;let u=new Rr(Qt(n)),p=r||this.parentInjector;if(!i&&u.ngModule==null){let O=this.parentInjector.get(Te,null);O&&(i=O)}let f=Qt(u.componentType??{}),h=yl(this._lContainer,f?.id??null),I=h?.firstChild??null,w=u.create(p,o,I,i,a,s,this._getHostElementNamespace());return l&&(w.hostView._lView[Cr]=l),this.insertImpl(w.hostView,c,Na(this._hostTNode,h)),w}_getHostElementNamespace(){let n=lh(this._lContainer);if(!n||n.namespaceURI==null)return null;let t=Oy[n.namespaceURI]??null;return t===Io&&n.tagName?.toLowerCase()==="foreignobject"?null:t}insert(n,t){return this.insertImpl(n,t,!0)}insertImpl(n,t,r){let o=n._lView;if(Cf(o)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let c=o[ie],l=new e(c,c[be],c[ie]);l.detach(l.indexOf(n))}}let i=this._adjustIndex(t),a=this._lContainer;return nd(a,o,i,r),n.attachToViewContainerRef(),hc(Yc(a),i,n),n}move(n,t){return this.insert(n,t)}indexOf(n){let t=xm(this._lContainer);return t!==null?t.indexOf(n):-1}remove(n){let t=this._adjustIndex(n,-1),r=Ma(this._lContainer,t);r&&(yo(Yc(this._lContainer),t),Gl(r[C],r))}detach(n){let t=this._adjustIndex(n,-1),r=Ma(this._lContainer,t);return r&&yo(Yc(this._lContainer),t)!=null?new rn(r):null}_adjustIndex(n,t=0){return n??this.length+t}};function xm(e){return e[Eo]}function Yc(e){return e[Eo]||(e[Eo]=[])}function ch(e,n){let t,r=n[e.index];return $e(r)?t=r:(t=Xp(r,n,null,e),n[e.index]=t,Ql(n,t)),Kw(t,n,e,r),new wl(t,e,n)}function Xw(e,n){let t=e[X],r=t.createComment(""),o=Le(n,e),i=t.parentNode(o);return jn(t,i,r,t.nextSibling(o),!1),r}function lh(e){let n=e[ie],t=n[X].parentNode(e[Kt]);if(t)return t;let r=e[be].parent;for(;r!==null&&!(r.type&2);)r=r.parent;if(r!==null)return Le(r,n);let o=n[Et];return o===null?null:lh(o)}var Kw=tE,Jw=()=>!1;function eE(e,n,t){return Jw(e,n,t)}function tE(e,n,t,r){if(e[Kt])return;let o;t.type&8?o=Ie(r):o=Xw(n,t),e[Kt]=o}var El=class e{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new e(this.queryList)}setDirty(){this.queryList.setDirty()}},Il=class e{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let t=n.queries;if(t!==null){let r=n.contentQueries!==null?n.contentQueries[0]:t.length,o=[];for(let i=0;i<r;i++){let a=t.getByIndex(i),s=this.queries[a.indexInDeclarationView];o.push(s.clone())}return new e(o)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let t=0;t<this.queries.length;t++)sd(n,t).matches!==null&&this.queries[t].setDirty()}},Oa=class{flags;read;predicate;constructor(n,t,r=null){this.flags=t,this.read=r,typeof n=="string"?this.predicate=sE(n):this.predicate=n}},Cl=class e{queries;constructor(n=[]){this.queries=n}elementStart(n,t){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(n,t)}elementEnd(n){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(n)}embeddedTView(n){let t=null;for(let r=0;r<this.length;r++){let o=t!==null?t.length:0,i=this.getByIndex(r).embeddedTView(n,o);i&&(i.indexInDeclarationView=r,t!==null?t.push(i):t=[i])}return t!==null?new e(t):null}template(n,t){for(let r=0;r<this.queries.length;r++)this.queries[r].template(n,t)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},Sl=class e{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,t=-1){this.metadata=n,this._declarationNodeIndex=t}elementStart(n,t){this.isApplyingToNode(t)&&this.matchTNode(n,t)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,t){this.elementStart(n,t)}embeddedTView(n,t){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,t),new e(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,r=n.parent;for(;r!==null&&r.type&8&&r.index!==t;)r=r.parent;return t===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(n,t){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(n,t,nE(t,i)),this.matchTNodeWithReadOption(n,t,ya(t,n,i,!1,!1))}else r===Oo?t.type&4&&this.matchTNodeWithReadOption(n,t,-1):this.matchTNodeWithReadOption(n,t,ya(t,n,r,!1,!1))}matchTNodeWithReadOption(n,t,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===q||o===Ga||o===Q||o===Oo&&t.type&4)this.addMatch(t.index,-2);else{let i=ya(t,n,o,!1,!1);i!==null&&this.addMatch(t.index,i)}else this.addMatch(t.index,r)}}addMatch(n,t){this.matches===null?this.matches=[n,t]:this.matches.push(n,t)}};function nE(e,n){let t=e.localNames;if(t!==null){for(let r=0;r<t.length;r+=2)if(t[r]===n)return t[r+1]}return null}function rE(e,n){return e.type&11?Fr(e,n):e.type&4?rd(e,n):null}function oE(e,n,t,r){return t===-1?rE(n,e):t===-2?iE(e,n,r):ko(e,e[C],t,n)}function iE(e,n,t){if(t===q)return Fr(n,e);if(t===Oo)return rd(n,e);if(t===Ga)return ch(n,e);if(t===Q)return new xt(n,e)}function dh(e,n,t,r){let o=n[st].queries[r];if(o.matches===null){let i=e.data,a=t.matches,s=[];for(let c=0;a!==null&&c<a.length;c+=2){let l=a[c];if(l<0)s.push(null);else{let d=i[l];s.push(oE(n,d,a[c+1],t.metadata.read))}}o.matches=s}return o.matches}function Dl(e,n,t,r){let o=e.queries.getByIndex(t),i=o.matches;if(i!==null){let a=dh(e,n,o,t);for(let s=0;s<i.length;s+=2){let c=i[s];if(c>0)r.push(a[s/2]);else{let l=i[s+1],d=n[-c];for(let u=Ne;u<d.length;u++){let p=d[u];p[Et]===p[ie]&&Dl(p[C],p,l,r)}if(d[An]!==null){let u=d[An];for(let p=0;p<u.length;p++){let f=u[p];Dl(f[C],f,l,r)}}}}}return r}function ad(e,n){return e[st].queries[n].queryList}function uh(e,n,t){let r=new Sa((t&4)===4);return Df(e,n,r,r.destroy),(n[st]??=new Il).queries.push(new El(r))-1}function aE(e,n,t){let r=te();return r.firstCreatePass&&(mh(r,new Oa(e,n,t),-1),(n&2)===2&&(r.staticViewQueries=!0)),uh(r,A(),n)}function fh(e,n,t,r){let o=te();if(o.firstCreatePass){let i=ve();mh(o,new Oa(n,t,r),i.index),cE(o,e),(t&2)===2&&(o.staticContentQueries=!0)}return uh(o,A(),t)}function sE(e){return e.split(",").map(n=>n.trim())}function mh(e,n,t){e.queries===null&&(e.queries=new Cl),e.queries.track(new Sl(n,t))}function cE(e,n){let t=e.contentQueries||(e.contentQueries=[]),r=t.length?t[t.length-1]:-1;n!==r&&t.push(e.queries.length-1,n)}function sd(e,n){return e.queries.getByIndex(n)}function ph(e,n){let t=e[C],r=sd(t,n);return r.crossesNgTemplate?Dl(t,e,n,[]):dh(t,e,r,n)}function cd(e,n,t){let r,o=no(()=>{r._dirtyCounter();let i=dE(r,e);if(n&&i===void 0)throw new y(-951,!1);return i});return r=o[se],r._dirtyCounter=ye(0),r._flatValue=void 0,o}function hh(e){return cd(!0,!1,e)}function gh(e){return cd(!0,!0,e)}function bh(e){return cd(!1,!1,e)}function lE(e,n){let t=e[se];t._lView=A(),t._queryIndex=n,t._queryList=ad(t._lView,n),t._queryList.onDirty(()=>t._dirtyCounter.update(r=>r+1))}function dE(e,n){let t=e._lView,r=e._queryIndex;if(t===void 0||r===void 0||t[D]&4)return n?void 0:Ce;let o=ad(t,r),i=ph(t,r);return o.reset(i,Jm),n?o.first:o._changesDetected||e._flatValue===void 0?e._flatValue=o.toArray():e._flatValue}function Lr(e){return!!e&&typeof e.then=="function"}function vh(e){return!!e&&typeof e.subscribe=="function"}var Pa=class{};var Po=class extends Pa{injector;instance=null;constructor(n){super();let t=new Sn([...n.providers,{provide:Pa,useValue:this}],n.parent||yr(),n.debugName,new Set(["environment"]));this.injector=t,n.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function yh(e,n,t=null){return new Po({providers:e,parent:n,debugName:t,runEnvironmentInitializers:!0}).injector}var uE=(()=>{class e{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let r=vc(!1,t.type),o=r.length>0?yh([r],this._injector,""):null;this.cachedInjectors.set(t,o)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=L({token:e,providedIn:"environment",factory:()=>new e(x(Te))})}return e})();function $(e){return Lo(()=>{let n=_h(e),t=B(E({},n),{decls:e.decls,vars:e.vars,template:e.template,consts:e.consts||null,ngContentSelectors:e.ngContentSelectors,onPush:e.changeDetection!==kl.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&e.dependencies||null,getStandaloneInjector:n.standalone?o=>o.get(uE).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,data:e.data||{},encapsulation:e.encapsulation||et.Emulated,styles:e.styles||Ce,_:null,schemas:e.schemas||null,tView:null,id:""});n.standalone&&on("NgStandalone"),wh(t);let r=e.dependencies;return t.directiveDefs=Tm(r,fE),t.pipeDefs=Tm(r,of),t.id=hE(t),t})}function fE(e){return Qt(e)||Gi(e)}function de(e){return Lo(()=>({type:e.type,bootstrap:e.bootstrap||Ce,declarations:e.declarations||Ce,imports:e.imports||Ce,exports:e.exports||Ce,transitiveCompileScopes:null,schemas:e.schemas||null,id:e.id||null}))}function mE(e,n){if(e==null)return Xt;let t={};for(let r in e)if(Object.hasOwn(e,r)){let o=e[r],i,a,s,c;Array.isArray(o)?(s=o[0],i=o[1],a=o[2]??i,c=o[3]||null):(i=o,a=o,s=jo.None,c=null),t[i]=[r,s,c],n[i]=a}return t}function pE(e){if(e==null)return Xt;let n={};for(let t in e)Object.hasOwn(e,t)&&(n[e[t]]=t);return n}function ne(e){return Lo(()=>{let n=_h(e);return wh(n),n})}function _h(e){let n={};return{type:e.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:e.hostBindings||null,hostVars:e.hostVars||0,hostAttrs:e.hostAttrs||null,contentQueries:e.contentQueries||null,declaredInputs:n,inputConfig:e.inputs||Xt,exportAs:e.exportAs||null,standalone:e.standalone??!0,selectors:e.selectors||Ce,viewQuery:e.viewQuery||null,features:e.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:mE(e.inputs,n),outputs:pE(e.outputs),debugInfo:null}}function wh(e){e.features?.forEach(n=>n(e))}function Tm(e,n){return e?()=>{let t=typeof e=="function"?e():e,r=[];for(let o of t){let i=n(o);i!==null&&r.push(i)}return r}:null}function hE(e){let n=0,t=typeof e.consts=="function"?"":e.consts,r=[e.selectors,e.ngContentSelectors,e.hostVars,e.hostAttrs,t,e.vars,e.decls,e.encapsulation,e.standalone,e.exportAs,JSON.stringify(e.inputs),JSON.stringify(e.outputs),Object.getOwnPropertyNames(e.type.prototype),!!e.contentQueries,!!e.viewQuery];for(let i of r.join("|"))n=Math.imul(31,n)+i.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var Eh=new g("");var ld=(()=>{class e{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,r)=>{this.resolve=t,this.reject=r});appInits=m(Eh,{optional:!0})??[];injector=m(Q);destroyRef=m(ge);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let o of this.appInits){if(this.destroyRef.destroyed)break;let i=_r(this.injector,o);if(Lr(i))t.push(i);else if(vh(i)){let a=new Promise((s,c)=>{let l=!1,d,u=()=>{l=!0,d?.(),d=void 0},p=i.subscribe({complete:()=>{u(),s()},error:f=>{u(),c(f)}});l||(this.destroyRef.destroyed?(p?.unsubscribe?.(),u(),s()):d=this.destroyRef.onDestroy(()=>{p?.unsubscribe?.(),u(),s()}))});t.push(a)}}let r=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)t.length>0&&Promise.all(t).catch(()=>{}),this.resolve();else if(t.length===0)r();else{let o=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(t).then(()=>{o(),this.destroyRef.destroyed||r()}).catch(i=>{o(),this.destroyRef.destroyed||this.reject(i)})}this.initialized=!0}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();function dd(e){return n=>{n.controlDef={create:(t,r)=>{t?.\u0275ngControlCreate(r)},update:(t,r)=>{t?.\u0275ngControlUpdate?.(r)},passThroughInput:e}}}function gE(e){return Object.getPrototypeOf(e.prototype).constructor}function Ve(e){let n=gE(e.type),t=!0,r=[e];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let o,i=Object.hasOwn(n,bo)?n[bo]:void 0,a=Object.hasOwn(n,vo)?n[vo]:void 0;if(St(e))o=i??a;else{if(i&&e.selectors&&e.selectors.length>0)throw new y(903,!1);o=i??a}if(o){if(t){r.push(o);let c=e;c.inputs=Qc(e.inputs),c.declaredInputs=Qc(e.declaredInputs),c.outputs=Qc(e.outputs);let l=o.hostBindings;l&&wE(e,l);let d=o.viewQuery,u=o.contentQueries;d&&yE(e,d),u&&_E(e,u),bE(e,o),rf(e.outputs,o.outputs);let p=o.data?.animation;if(p){let f=e.data??={};f.animation=(f.animation||[]).concat(p)}}let s=o.features;if(s)for(let c=0;c<s.length;c++){let l=s[c];l&&l.ngInherit&&l(e),l===Ve&&(t=!1)}}n=Object.getPrototypeOf(n)}vE(r)}function bE(e,n){for(let t in n.inputs){if(!Object.hasOwn(n.inputs,t)||Object.hasOwn(e.inputs,t))continue;let r=n.inputs[t];r!==void 0&&(e.inputs[t]=r,e.declaredInputs[t]=n.declaredInputs[t])}}function vE(e){let n=0,t=null;for(let r=e.length-1;r>=0;r--){let o=e[r];o.hostVars=n+=o.hostVars,o.hostAttrs=Ar(o.hostAttrs,t=Ar(t,o.hostAttrs))}}function Qc(e){return e===Xt?{}:e===Ce?[]:e}function yE(e,n){let t=e.viewQuery;t?e.viewQuery=(r,o)=>{n(r,o),t(r,o)}:e.viewQuery=n}function _E(e,n){let t=e.contentQueries;t?e.contentQueries=(r,o,i)=>{n(r,o,i),t(r,o,i)}:e.contentQueries=n}function wE(e,n){let t=e.hostBindings;t?e.hostBindings=(r,o)=>{n(r,o),t(r,o)}:e.hostBindings=n}function EE(e,n,t,r,o,i,a,s){if(t.firstCreatePass){e.mergedAttrs=Ar(e.mergedAttrs,e.attrs);let d=e.tView=Zl(2,e,o,i,a,t.directiveRegistry,t.pipeRegistry,null,t.schemas,t.consts,null);t.queries!==null&&(t.queries.template(t,e),d.queries=t.queries.embeddedTView(e))}s&&(e.flags|=s),Dr(e,!1);let c=IE(t,n,e,r);sa()&&Wl(t,n,c,e),kr(c,n);let l=Xp(c,n,c,e);n[r+pe]=l,Ql(n,l),eE(l,e,n)}function ud(e,n,t,r,o,i,a,s,c,l,d){let u=t+pe,p;if(n.firstCreatePass){if(p=Bo(n,u,4,a||null,s||null),l!=null){let f=Jt(n.consts,l);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=n.data[u];return EE(p,e,n,t,r,o,i,c),l!=null&&Xl(e,p,d),p}var IE=CE;function CE(e,n,t,r){return ca(!0),n[X].createComment("")}var fd=new g("");var md=new g("");function Ih(){xs(e=>{let n="";throw new y(-600,n)})}var SE=10;var an=(()=>{class e{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=m(Fn);afterRenderManager=m($l);zonelessEnabled=m(No);rootEffectScheduler=m(ua);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new me;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=m(Pn);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(ce(t=>!t))}constructor(){m(Ot,{optional:!0})}whenStable(){let t;return new Promise(r=>{t=this.isStable.subscribe({next:o=>{o&&r()}})}).finally(()=>{t.unsubscribe()})}_injector=m(Te);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,r){return this.bootstrapImpl(t,r)}bootstrapImpl(t,r,o=Q.NULL){return this._injector.get(W).run(()=>{if(H(F.BootstrapComponentStart),!this._injector.get(ld).done){let T="";throw new y(405,T)}let s=Qt(t),c=this._injector.get(Pa),l=new Rr(s,c);this.componentTypes.push(t);let{hostElement:d,directives:u,bindings:p}=DE(r),f=d||l.selector,h=l.create(o,[],f,c.injector,u,p),I=h.location.nativeElement,w=h.injector.get(fd,null);return w?.registerApplication(I),h.onDestroy(()=>{this.detachView(h.hostView),Ao(this.components,h),w?.unregisterApplication(I)}),this._loadComponent(h),H(F.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){H(F.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Ua.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw H(F.ChangeDetectionEnd),new y(101,!1);let t=_(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,_(t),this.afterTick.next(),H(F.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(nt,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<SE;){H(F.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{H(F.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let t=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:o}of this.allViews){if(!r&&!Co(o))continue;let i=r&&!this.zonelessEnabled?0:1;Wp(o,i),t=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}t||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Co(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let r=t;this._views.push(r),r.attachToAppRef(this)}detachView(t){let r=t;Ao(this._views,r),r.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView);try{this.tick()}catch(o){this.internalErrorHandler(o)}this.components.push(t),this._injector.get(md,[]).forEach(o=>o(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(t){return this._destroyListeners.push(t),()=>Ao(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new y(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();function DE(e){return e===void 0||typeof e=="string"||e instanceof Element?{hostElement:e}:e}function Ao(e,n){let t=e.indexOf(n);t>-1&&e.splice(t,1)}function xe(e,n,t,r){let o=A(),i=Nr();if(zn(o,i,n)){let a=te(),s=Mr();U_(s,o,e,n,t,r)}return xe}function lt(e,n,t,r,o,i,a,s){on("NgControlFlow");let c=A(),l=te(),d=Jt(l.consts,i);return ud(c,l,e,n,t,r,o,d,256,a,s),pd}function pd(e,n,t,r,o,i,a,s){return on("NgControlFlow"),NE(e,n,t,r,o,i,a,s),pd}function NE(e,n,t,r,o,i,a,s){let c=A(),l=te(),d=Jt(l.consts,i);ud(c,l,e,n,t,r,o,d,512,a,s)}function dt(e,n){on("NgControlFlow");let t=A(),r=Nr(),o=t[r]!==Rt?t[r]:-1,i=o!==-1?Am(t,pe+o):void 0,a=0;if(zn(t,r,e)){let s=_(null);try{if(i!==void 0&&cw(i,a),e!==-1){let c=pe+e,l=Am(t,c),d=ME(t[C],c),u=gw(l,d,t),p=ed(t,d,n,{dehydratedView:u});nd(l,p,a,Na(d,u))}}finally{_(s)}}else if(i!==void 0){let s=sw(i,a);s!==void 0&&(s[Ee]=n)}}function Am(e,n){return e[n]}function ME(e,n){return Ki(e,n)}function ue(e,n,t){let r=A(),o=Nr();if(zn(r,o,n)){let i=te(),a=Mr();Op(a,r,e,n,r[X],t)}return ue}function Nl(e,n,t,r,o){Kl(n,e,t,o?"class":"style",r)}function b(e,n,t,r){let o=A(),i=o[C],a=e+pe,s=i.firstCreatePass?oh(a,o,2,n,H_,xf(),t,r):i.data[a];if(Ct(s)){let c=o[at].tracingService;if(c&&c.componentCreate){let l=i.data[s.directiveStart+s.componentOffset];return c.componentCreate(th(l),()=>(km(e,n,o,s,r),b),l.type)}}return km(e,n,o,s,r),b}function km(e,n,t,r,o){if(jp(r,t,e,n,Ch),Xi(r)){let i=t[C];O_(i,t,r),dp(i,r,t)}o!=null&&Xl(t,r)}function v(){let e=te(),n=ve(),t=Bp(n);return e.firstCreatePass&&ih(e,t),Ac(t)&&kc(),xc(),t.classesWithoutHost!=null&&dy(t)&&Nl(e,t,A(),t.classesWithoutHost,!0),t.stylesWithoutHost!=null&&uy(t)&&Nl(e,t,A(),t.stylesWithoutHost,!1),v}function N(e,n,t,r){return b(e,n,t,r),v(),N}function ke(e,n,t,r){let o=A(),i=o[C],a=e+pe,s=i.firstCreatePass?Lw(a,i,2,n,t,r):i.data[a];return jp(s,o,e,n,Ch),r!=null&&Xl(o,s),ke}function Re(){let e=ve(),n=Bp(e);return Ac(n)&&kc(),xc(),Re}function ut(e,n,t,r){return ke(e,n,t,r),Re(),ut}var Ch=(e,n,t,r,o)=>(ca(!0),bp(n[X],r,Bc()));function hd(){return A()}function Wa(e,n,t){let r=A(),o=Nr();if(zn(r,o,n)){let i=te(),a=Mr();Pp(a,r,e,n,r[X],t)}return Wa}function M(e,n,t){let r=A(),o=te(),i=ve();return Sh(o,r,r[X],i,e,n,t),M}function Sh(e,n,t,r,o,i,a){let s=!0,c=null;if((r.type&3||a)&&(c??=To(r,n,i),vw(r,e,n,a,t,o,i,c)&&(s=!1)),s){let l=r.outputs?.[o],d=r.hostDirectiveOutputs?.[o];if(d&&d.length)for(let u=0;u<d.length;u+=2){let p=d[u],f=d[u+1];c??=To(r,n,i),Ta(r,n,p,f,o,c)}if(l&&l.length)for(let u of l)c??=To(r,n,i),Ta(r,n,u,o,o,c)}}function xE(e,n){let t=null,r=c_(e);for(let o=0;o<n.length;o++){let i=n[o];if(i==="*"){t=o;continue}if(r===null?wp(e,i,!0):u_(r,i))return o}return t}function ee(e){let n=A()[De][be];if(!n.projection){let t=e?e.length:1,r=n.projection=ff(t,null),o=r.slice(),i=n.child;for(;i!==null;){if(i.type!==128){let a=e?xE(i,e):0;a!==null&&(o[a]?o[a].projectionNext=i:r[a]=i,o[a]=i)}i=i.next}}}function R(e,n=0,t,r,o,i){let a=A(),s=te(),c=r?e+1:null;c!==null&&ud(a,s,c,r,o,i,null,t);let l=Bo(s,pe+e,16,null,t||null);l.projection===null&&(l.projection=n),Pc();let u=!a[Mn]||Tc();a[De][be].projection[l.projection]===null&&c!==null?TE(a,s,c):u&&!ja(l)&&M_(s,a,l)}function TE(e,n,t){let r=pe+t,o=n.data[r],i=e[r],a=yl(i,o.tView.ssrId),s=ed(e,o,void 0,{dehydratedView:a});nd(i,s,0,Na(o,a))}function Vr(e,n,t,r){return fh(e,n,t,r),Vr}function jr(e,n,t){return aE(e,n,t),jr}function Pt(e){let n=A(),t=te(),r=ra();So(r+1);let o=sd(t,r);if(e.dirty&&If(n)===((o.metadata.flags&2)===2)){if(o.matches===null)e.reset([]);else{let i=ph(n,r);e.reset(i,Jm),e.notifyOnChanges()}return!0}return!1}function Ft(){return ad(A(),ra())}function $o(e,n,t,r,o){return lE(n,fh(e,t,r,o)),$o}function qa(e=1){So(ra()+e)}function ft(e){let n=Af();return Ef(n,pe+e)}function ga(e,n){return e<<17|n<<2}function Un(e){return e>>17&32767}function AE(e){return(e&2)==2}function kE(e,n){return e&131071|n<<17}function Ml(e){return e|2}function Or(e){return(e&131068)>>2}function Xc(e,n){return e&-131069|n<<2}function RE(e){return(e&1)===1}function xl(e){return e|1}function OE(e,n,t,r,o,i){let a=i?n.classBindings:n.styleBindings,s=Un(a),c=Or(a);e[r]=t;let l=!1,d;if(Array.isArray(t)){let u=t;d=u[1],(d===null||br(u,d)>0)&&(l=!0)}else d=t;if(o)if(c!==0){let p=Un(e[s+1]);e[r+1]=ga(p,s),p!==0&&(e[p+1]=Xc(e[p+1],r)),e[s+1]=kE(e[s+1],r)}else e[r+1]=ga(s,0),s!==0&&(e[s+1]=Xc(e[s+1],r)),s=r;else e[r+1]=ga(c,0),s===0?s=r:e[c+1]=Xc(e[c+1],r),c=r;l&&(e[r+1]=Ml(e[r+1])),Rm(e,d,r,!0),Rm(e,d,r,!1),PE(n,d,e,r,i),a=ga(s,c),i?n.classBindings=a:n.styleBindings=a}function PE(e,n,t,r,o){let i=o?e.residualClasses:e.residualStyles;i!=null&&typeof n=="string"&&br(i,n)>=0&&(t[r+1]=xl(t[r+1]))}function Rm(e,n,t,r){let o=e[t+1],i=n===null,a=r?Un(o):Or(o),s=!1;for(;a!==0&&(s===!1||i);){let c=e[a],l=e[a+1];FE(c,n)&&(s=!0,e[a+1]=r?xl(l):Ml(l)),a=r?Un(l):Or(l)}s&&(e[t+1]=r?Ml(o):xl(o))}function FE(e,n){return e===null||n==null||(Array.isArray(e)?e[1]:e)===n?!0:Array.isArray(e)&&typeof n=="string"?br(e,n)>=0:!1}var Je={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function LE(e){return e.substring(Je.key,Je.keyEnd)}function VE(e){return jE(e),Dh(e,Nh(e,0,Je.textEnd))}function Dh(e,n){let t=Je.textEnd;return t===n?-1:(n=Je.keyEnd=BE(e,Je.key=n,t),Nh(e,n,t))}function jE(e){Je.key=0,Je.keyEnd=0,Je.value=0,Je.valueEnd=0,Je.textEnd=e.length}function Nh(e,n,t){for(;n<t&&e.charCodeAt(n)<=32;)n++;return n}function BE(e,n,t){for(;n<t&&e.charCodeAt(n)>32;)n++;return n}function j(e,n){return UE(e,n,null,!0),j}function Lt(e){$E(YE,HE,e,!0)}function HE(e,n){for(let t=VE(n);t>=0;t=Dh(n,t))Zi(e,LE(n),!0)}function UE(e,n,t,r){let o=A(),i=te(),a=Lc(2);if(i.firstUpdatePass&&xh(i,e,a,r),n!==Rt&&zn(o,a,n)){let s=i.data[On()];Th(i,s,o,o[X],e,o[a+1]=XE(n,t),r,a)}}function $E(e,n,t,r){let o=te(),i=Lc(2);o.firstUpdatePass&&xh(o,null,i,r);let a=A();if(t!==Rt&&zn(a,i,t)){let s=o.data[On()];if(Ah(s,r)&&!Mh(o,i)){let c=r?s.classesWithoutHost:s.stylesWithoutHost;c!==null&&(t=Ui(c,t||"")),Nl(o,s,a,t,r)}else QE(o,s,a,a[X],a[i+1],a[i+1]=ZE(e,n,t),r,i)}}function Mh(e,n){return n>=e.expandoStartIndex}function xh(e,n,t,r){let o=e.data;if(o[t+1]===null){let i=o[On()],a=Mh(e,t);Ah(i,r)&&n===null&&!a&&(n=!1),n=zE(o,i,n,r),OE(o,i,n,t,a,r)}}function zE(e,n,t,r){let o=Ff(e),i=r?n.residualClasses:n.residualStyles;if(o===null)(r?n.classBindings:n.styleBindings)===0&&(t=Kc(null,e,n,t,r),t=Fo(t,n.attrs,r),i=null);else{let a=n.directiveStylingLast;if(a===-1||e[a]!==o)if(t=Kc(o,e,n,t,r),i===null){let c=GE(e,n,r);c!==void 0&&Array.isArray(c)&&(c=Kc(null,e,n,c[1],r),c=Fo(c,n.attrs,r),WE(e,n,r,c))}else i=qE(e,n,r)}return i!==void 0&&(r?n.residualClasses=i:n.residualStyles=i),t}function GE(e,n,t){let r=t?n.classBindings:n.styleBindings;if(Or(r)!==0)return e[Un(r)]}function WE(e,n,t,r){let o=t?n.classBindings:n.styleBindings;e[Un(o)]=r}function qE(e,n,t){let r,o=n.directiveEnd;for(let i=1+n.directiveStylingLast;i<o;i++){let a=e[i].hostAttrs;r=Fo(r,a,t)}return Fo(r,n.attrs,t)}function Kc(e,n,t,r,o){let i=null,a=t.directiveEnd,s=t.directiveStylingLast;for(s===-1?s=t.directiveStart:s++;s<a&&(i=n[s],r=Fo(r,i.hostAttrs,o),i!==e);)s++;return e!==null&&(t.directiveStylingLast=s),r}function Fo(e,n,t){let r=t?1:2,o=-1;if(n!==null)for(let i=0;i<n.length;i++){let a=n[i];typeof a=="number"?o=a:o===r&&(Array.isArray(e)||(e=e===void 0?[]:["",e]),Zi(e,a,t?!0:n[++i]))}return e===void 0?null:e}function ZE(e,n,t){if(t==null||t==="")return Ce;let r=[],o=tt(t);if(Array.isArray(o))for(let i=0;i<o.length;i++)e(r,o[i],!0);else if(o instanceof Set)for(let i of o)e(r,i,!0);else if(typeof o=="object")for(let i in o)Object.hasOwn(o,i)&&e(r,i,o[i]);else typeof o=="string"&&n(r,o);return r}function YE(e,n,t){let r=String(n);r!==""&&!r.includes(" ")&&Zi(e,r,t)}function QE(e,n,t,r,o,i,a,s){o===Rt&&(o=Ce);let c=0,l=0,d=0<o.length?o[0]:null,u=0<i.length?i[0]:null;for(;d!==null||u!==null;){let p=c<o.length?o[c+1]:void 0,f=l<i.length?i[l+1]:void 0,h=null,I;d===u?(c+=2,l+=2,p!==f&&(h=u,I=f)):u===null||d!==null&&d<u?(c+=2,h=d):(l+=2,h=u,I=f),h!==null&&Th(e,n,t,r,h,I,a,s),d=c<o.length?o[c]:null,u=l<i.length?i[l]:null}}function Th(e,n,t,r,o,i,a,s){if(!(n.type&3))return;let c=e.data,l=c[s+1],d=RE(l)?Om(c,n,t,o,Or(l),a):void 0;if(!Fa(d)){Fa(i)||AE(l)&&(i=Om(c,null,t,o,s,a));let u=wf(On(),t);T_(r,a,u,o,i)}}function Om(e,n,t,r,o,i){let a=n===null,s;for(;o>0;){let c=e[o],l=Array.isArray(c),d=l?c[1]:c,u=d===null,p=t[o+1];p===Rt&&(p=u?Ce:void 0);let f=u?Yi(p,r):d===r?p:void 0;if(l&&!Fa(f)&&(f=Yi(c,r)),Fa(f)&&(s=f,a))return s;let h=e[o+1];o=a?Un(h):Or(h)}if(n!==null){let c=i?n.residualClasses:n.residualStyles;c!=null&&(s=Yi(c,r))}return s}function Fa(e){return e!==void 0}function XE(e,n){return e==null||e===""||(typeof n=="string"?e=tt(e)+n:typeof e=="object"&&(e=Hi(tt(e)))),e}function Ah(e,n){return(e.flags&(n?8:16))!==0}function Oe(e,n=""){let t=A(),r=te(),o=e+pe,i=r.firstCreatePass?Bo(r,o,1,n,null):r.data[o],a=KE(r,t,i,n);t[o]=a,sa()&&Wl(r,t,a,i),Dr(i,!1)}var KE=(e,n,t,r)=>(ca(!0),Ky(n[X],r));function Wn(e,n,t){ma(n)&&(n=n());let r=A(),o=Nr();if(zn(r,o,n)){let i=te(),a=Mr();Op(a,r,e,n,r[X],t)}return Wn}function Br(e,n){let t=ma(e);return t&&e.set(n),t}function qn(e,n){let t=A(),r=te(),o=ve();return Sh(r,t,t[X],o,e,n),qn}function Pm(e,n,t){let r=te();r.firstCreatePass&&kh(n,r.data,r.blueprint,St(e),t)}function kh(e,n,t,r,o){if(e=we(e),Array.isArray(e))for(let i=0;i<e.length;i++)kh(e[i],n,t,r,o);else{let i=te(),a=A(),s=ve(),c=Cn(e)?e:we(e.provide),l=_c(e),d=s.providerIndexes&1048575,u=s.directiveStart,p=s.providerIndexes>>20;if(Cn(e)||!e.multi){let f=new Bn(l,o,he,null),h=el(c,n,o?d:d+p,u);h===-1?(rl(Ca(s,a),i,c),Jc(i,e,n.length),n.push(c),s.directiveStart++,s.directiveEnd++,o&&(s.providerIndexes+=1048576),t.push(f),a.push(f)):(t[h]=f,a[h]=f)}else{let f=el(c,n,d+p,u),h=el(c,n,d,d+p),I=f>=0&&t[f],w=h>=0&&t[h];if(o&&!w||!o&&!I){rl(Ca(s,a),i,c);let T=tI(o?eI:JE,t.length,o,r,l,e);!o&&w&&(t[h].providerFactory=T),Jc(i,e,n.length,0),n.push(c),s.directiveStart++,s.directiveEnd++,o&&(s.providerIndexes+=1048576),t.push(T),a.push(T)}else{let T=Rh(t[o?h:f],l,!o&&r);Jc(i,e,f>-1?f:h,T)}!o&&r&&w&&t[h].componentProviders++}}}function Jc(e,n,t,r){let o=Cn(n),i=bf(n);if(o||i){let c=(i?we(n.useClass):n).prototype.ngOnDestroy;if(c){let l=e.destroyHooks||(e.destroyHooks=[]);if(!o&&n.multi){let d=l.indexOf(t);d===-1?l.push(t,[r,c]):l[d+1].push(r,c)}else l.push(t,c)}}}function Rh(e,n,t){return t&&e.componentProviders++,e.multi.push(n)-1}function el(e,n,t,r){for(let o=t;o<r;o++)if(n[o]===e)return o;return-1}function JE(e,n,t,r,o){return Tl(this.multi,[])}function eI(e,n,t,r,o){let i=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,c=ko(r,r[C],this.providerFactory.index,o);a=c.slice(0,s),Tl(i,a);for(let l=s;l<c.length;l++)a.push(c[l])}else a=[],Tl(i,a);return a}function Tl(e,n){for(let t=0;t<e.length;t++){let r=e[t];n.push(r())}return n}function tI(e,n,t,r,o,i){let a=new Bn(e,t,he,null);return a.multi=[],a.index=n,a.componentProviders=0,Rh(a,o,r&&!t),a}function mt(e,n){return t=>{t.providersResolver=(r,o)=>Pm(r,o?o(e):e,!1),n&&(t.viewProvidersResolver=(r,o)=>Pm(r,o?o(n):n,!0))}}var Oh=(()=>{class e{applicationErrorHandler=m(Fn);appRef=m(an);taskService=m(Pn);ngZone=m(W);zonelessEnabled=m(No);tracing=m(Ot,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new fe;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(m(zc,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let t=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(t);return}this.switchToMicrotaskScheduler(),this.taskService.remove(t)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let t=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})})}notify(t){if(!this.zonelessEnabled&&t===5)return;switch(t){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?zf:Hc;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let t=Zone.current;for(;t;){if(t===this.innerNgZone)return!0;t=t.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(t),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();function gd(){return on("NgZoneless"),Nn([...bd(),[]])}function bd(){return[{provide:wt,useExisting:Oh},{provide:W,useClass:go},{provide:No,useValue:!0}]}var Za=class{destroyed=!1;listeners=null;errorHandler=m(Se,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=m(ge);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(n){if(this.destroyed)throw new y(953,!1);return(this.listeners??=[]).push(n),{unsubscribe:()=>{let t=this.listeners?this.listeners.indexOf(n):-1;t>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[t]=null):this.listeners.splice(t,1))}}}emit(n){if(this.destroyed){console.warn(Yt(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let t=_(null);try{for(let r of this.listeners)try{r!==null&&r(n)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&nI(this.listeners)),_(t),this.isEmitting=!1}}};function nI(e){let n=e.length-1;for(;n>-1;)e[n]===null&&e.splice(n,1),n--}function pt(e,n){return no(e,n?.equal)}function _e(e){return Cu(e)}var rI=e=>e;function Ya(e,n){if(typeof e=="function"){let t=Os(e,rI,n?.equal);return Ph(t,void 0,n?.set)}else{let t=Os(e.source,e.computation,e.equal);return Ph(t,void 0,e.set)}}function Ph(e,n,t){let r=e[se],o=e;if(t!==void 0){let i=a=>Ps(r,a);o.set=a=>t(a,i),o.update=a=>t(a(_e(e)),i)}else o.set=i=>Ps(r,i),o.update=i=>Iu(r,i);return o.asReadonly=la.bind(e),o}function Bh(e,n){let t=Object.create(Lm);t.value=e,t.transformFn=n?.transform;function r(){if(Gt(t),t.value===La){let o=null;throw new y(-950,o)}return t.value}return r[se]=t,r}var sn=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>Km(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Hh(e){return new Za}function Fh(e,n){return Bh(e,n)}function mI(e){return Bh(La,e)}var Zn=(Fh.required=mI,Fh);function Lh(e,n){return hh(n)}function pI(e,n){return gh(n)}var Uh=(Lh.required=pI,Lh);function yd(e,n){return bh(n)}var hI=1e4;var $L=hI-1e3;var Vt=(()=>{class e{static __NG_ELEMENT_ID__=gI}return e})();function gI(e){return bI(ve(),A(),(e&16)===16)}function bI(e,n,t){if(Ct(e)&&!t){let r=ze(e.index,n);return new rn(r,r)}else if(e.type&175){let r=n[De];return new rn(r,n)}return null}var vd=new g(""),vI=new g("");function Qa(e){return!e.moduleRef}function yI(e){let n=Qa(e)?e.r3Injector:e.moduleRef.injector,t=n.get(W);return t.run(()=>{Qa(e)?e.r3Injector.resolveInjectorInitializers():e.moduleRef.resolveInjectorInitializers();let r=n.get(Fn),o;if(t.runOutsideAngular(()=>{o=t.onError.subscribe({next:r})}),Qa(e)){let a=()=>n.destroy(),s=e.platformInjector.get(vd);s.add(a),n.onDestroy(()=>{o.unsubscribe(),s.delete(a)})}else{let a=()=>e.moduleRef.destroy(),s=e.platformInjector.get(vd);s.add(a),e.moduleRef.onDestroy(()=>{Ao(e.allPlatformModules,e.moduleRef),o.unsubscribe(),s.delete(a)})}let i=(a,s)=>{if(!n.destroyed){if(!n.get(vI,!0)){s?.();return}a()}};return wI(r,t,n,()=>{let a=n.get(Pn),s=a.add(),c=n.get(ld);if(Qa(e)){let l=n.get(an);return c.runInitializers(),c.donePromise.then(()=>(i(()=>{e.rootComponent!==void 0&&l.bootstrap(e.rootComponent)}),l)).finally(()=>{a.remove(s)})}return c.runInitializers(),c.donePromise.then(()=>(i(()=>_I?.(e.moduleRef,e.allPlatformModules),()=>e.allPlatformModules.push(e.moduleRef)),e.moduleRef)).finally(()=>{a.remove(s)})})})}var _I;function wI(e,n,t,r){try{let o=r();return Lr(o)?o.catch(i=>{throw t.destroyed||n.runOutsideAngular(()=>e(i)),i}):o}catch(o){throw t.destroyed||n.runOutsideAngular(()=>e(o)),o}}var Xa=null;function EI(e=[],n){return Q.create({name:n,providers:[{provide:_o,useValue:"platform"},{provide:vd,useValue:new Set([()=>Xa=null])},...e]})}function II(e=[]){if(Xa)return Xa;let n=EI(e);return Xa=n,Ih(),CI(n),n}function CI(e){let n=e.get(da,null);_r(e,()=>{n?.forEach(t=>t())})}function $h(e){let{rootComponent:n,appProviders:t,platformProviders:r,platformRef:o}=e;H(F.BootstrapApplicationStart);try{let i=o?.injector??II(r),a=[bd(),Yf,...t||[]],s=new Po({providers:a,parent:i,debugName:"",runEnvironmentInitializers:!1});if(o?.destroyed){let c=s.injector.get(an);return s.injector.destroy(),Promise.resolve(c)}return yI({r3Injector:s.injector,platformInjector:i,rootComponent:n})}catch(i){return Promise.reject(i)}finally{H(F.BootstrapApplicationEnd)}}function U(e){return typeof e=="boolean"?e:e!=null&&e!=="false"}function Yn(e,n=NaN){return!isNaN(parseFloat(e))&&!isNaN(Number(e))?Number(e):n}function zh(e,n){let t=Qt(e),r=n.elementInjector||yr(),i=new Rr(t).create(r,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(i.hostView._lView[Cr]=n.onError),i}var Gh=null;function Ge(){return Gh}function _d(e){Gh??=e}var zo=class{},Ka=(()=>{class e{historyGo(t){throw new Error("")}static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:()=>m(Wh),providedIn:"platform"})}return e})();var Wh=(()=>{class e extends Ka{_location;_history;_doc=m(V);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Ge().getBaseHref(this._doc)}onPopState(t){let r=Ge().getGlobalEventTarget(this._doc,"window");return r.addEventListener("popstate",t,!1),()=>r.removeEventListener("popstate",t)}onHashChange(t){let r=Ge().getGlobalEventTarget(this._doc,"window");return r.addEventListener("hashchange",t,!1),()=>r.removeEventListener("hashchange",t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,r,o){this._history.pushState(t,r,o)}replaceState(t,r,o){(o===""?this.href:new URL(o,this._doc.baseURI).href)===this.href?this._history.replaceState(t,r):this._history.replaceState(t,r,o)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:()=>new e,providedIn:"platform"})}return e})();function Go(e,n){n=encodeURIComponent(n);for(let t of e.split(";")){let r=t.indexOf("="),[o,i]=r==-1?[t,""]:[t.slice(0,r),t.slice(r+1)];if(o.trim()!==n)continue;let a=i;try{a=decodeURIComponent(i)}catch{}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var wd="browser";function qh(e){return e===wd}var Wo=class{_doc;constructor(n){this._doc=n}manager},Ja=(()=>{class e extends Wo{constructor(t){super(t)}supports(t){return!0}addEventListener(t,r,o,i){return t.addEventListener(r,o,i),()=>this.removeEventListener(t,r,o,i)}removeEventListener(t,r,o,i){return t.removeEventListener(r,o,i)}static \u0275fac=function(r){return new(r||e)(x(V))};static \u0275prov=L({token:e,factory:e.\u0275fac})}return e})(),ns=new g(""),Sd=(()=>{class e{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,r){this._zone=r,t.forEach(a=>{a.manager=this});let o=t.filter(a=>!(a instanceof Ja));this._plugins=o.slice().reverse();let i=t.find(a=>a instanceof Ja);i&&this._plugins.push(i)}addEventListener(t,r,o,i){return this._findPluginFor(r).addEventListener(t,r,o,i)}getZone(){return this._zone}_findPluginFor(t){let r=this._eventNameToPlugin.get(t);if(r)return r;if(r=this._plugins.find(i=>i.supports(t)),!r)throw new y(-5101,!1);return this._eventNameToPlugin.set(t,r),r}static \u0275fac=function(r){return new(r||e)(x(ns),x(W))};static \u0275prov=L({token:e,factory:e.\u0275fac})}return e})(),Ed="ng-app-id";function Zh(e){for(let n of e)n.remove()}function Yh(e,n){let t=n.createElement("style");return t.textContent=e,t}function DI(e,n,t,r){let o=e.head?.querySelectorAll(`style[${Ed}="${n}"],link[${Ed}="${n}"]`);if(!o||o.length===0)return!1;for(let i of o)i.removeAttribute(Ed),i instanceof HTMLLinkElement?r.set(i.href.slice(i.href.lastIndexOf("/")+1),{usage:0,elements:[i]}):i.textContent&&t.set(i.textContent,{usage:0,elements:[i]});return!0}function Cd(e,n){let t=n.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",e),t}var Dd=(()=>{class e{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,r,o,i={}){this.doc=t,this.appId=r,this.nonce=o,DI(t,r,this.inline,this.external)&&this.hosts.add(t.head)}addStyles(t,r){for(let o of t)this.addUsage(o,this.inline,Yh);r?.forEach(o=>this.addUsage(o,this.external,Cd))}removeStyles(t,r){for(let o of t)this.removeUsage(o,this.inline);r?.forEach(o=>this.removeUsage(o,this.external))}addUsage(t,r,o){let i=r.get(t);i?i.usage++:r.set(t,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,o(t,this.doc)))})}removeUsage(t,r){let o=r.get(t);o&&(o.usage--,o.usage<=0&&(Zh(o.elements),r.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Zh(t);this.hosts.clear()}addHost(t){if(!this.hosts.has(t)){this.hosts.add(t);for(let[r,{elements:o}]of this.inline)o.push(this.addElement(t,Yh(r,this.doc)));for(let[r,{elements:o}]of this.external)o.push(this.addElement(t,Cd(r,this.doc)))}}removeHost(t){this.hosts.delete(t);for(let r of[...this.inline.values(),...this.external.values()]){let o=[];for(let i of r.elements)i.parentNode===t?i.remove():o.push(i);r.elements=o}}addElement(t,r){return this.nonce&&r.setAttribute("nonce",this.nonce),t.appendChild(r)}static \u0275fac=function(r){return new(r||e)(x(V),x(Ln),x(tn,8),x(Vn))};static \u0275prov=L({token:e,factory:e.\u0275fac})}return e})(),Id={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Nd=/%COMP%/g;var Xh="%COMP%",NI=`_nghost-${Xh}`,MI=`_ngcontent-${Xh}`,xI=!0,TI=new g("",{factory:()=>xI}),AI=new g("");function kI(e){return MI.replace(Nd,e)}function RI(e){return NI.replace(Nd,e)}function Kh(e,n){return n.map(t=>t.replace(Nd,e))}var Md=(()=>{class e{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(t,r,o,i,a,s,c=null,l=null,d=null){this.eventManager=t,this.sharedStylesHost=r,this.appId=o,this.removeStylesOnCompDestroy=i,this.doc=a,this.ngZone=s,this.nonce=c,this.tracingService=l,this.cssVarNamespace=d??"",this.defaultRenderer=new qo(t,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(t,r){if(!t||!r)return this.defaultRenderer;let o=this.getOrCreateRenderer(t,r);return o instanceof ts?o.applyToHost(t):o instanceof Zo&&o.applyStyles(),o}getOrCreateRenderer(t,r){let o=this.rendererByCompId,i=o.get(r.id);if(!i){let a=this.doc,s=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case et.Emulated:i=new ts(c,l,r,this.appId,d,a,s,u,this.cssVarNamespace);break;case et.ShadowDom:return new es(c,t,r,a,s,this.nonce,u,this.cssVarNamespace,l);case et.ExperimentalIsolatedShadowDom:return new es(c,t,r,a,s,this.nonce,u,this.cssVarNamespace);default:i=new Zo(c,l,r,d,a,s,u,this.cssVarNamespace);break}o.set(r.id,i)}return i}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(r){return new(r||e)(x(Sd),x(Gn),x(Ln),x(TI),x(V),x(W),x(tn),x(Ot,8),x(AI,8))};static \u0275prov=L({token:e,factory:e.\u0275fac})}return e})(),qo=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,t,r,o,i=""){this.eventManager=n,this.doc=t,this.ngZone=r,this.tracingService=o,this.cssVarNamespace=i}destroy(){}destroyNode=null;createElement(n,t){return t?this.doc.createElementNS(Id[t]||t,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,t){(Qh(n)?n.content:n).appendChild(t)}insertBefore(n,t,r){if(n){let o=Qh(n)?n.content:n;try{o.insertBefore(t,r)}catch(i){throw r!=null&&r.parentNode!==o?new y(-5106,!1):i}}}removeChild(n,t){t.remove()}selectRootElement(n,t){let r=typeof n=="string"?this.doc.querySelector(n):n;if(!r)throw new y(-5104,!1);return t||(r.textContent=""),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,t,r,o){if(o){t=o+":"+t;let i=Id[o];i?n.setAttributeNS(i,t,r):n.setAttribute(t,r)}else n.setAttribute(t,r)}removeAttribute(n,t,r){if(r){let o=Id[r];o?n.removeAttributeNS(o,t):n.removeAttribute(`${r}:${t}`)}else n.removeAttribute(t)}addClass(n,t){n.classList.add(t)}removeClass(n,t){n.classList.remove(t)}setStyle(n,t,r,o){let i=t.startsWith("--");i&&(t=t.replace("%NS%",this.cssVarNamespace)),i||o&(At.DashCase|At.Important)?n.style.setProperty(t,r,o&At.Important?"important":""):n.style[t]=r}removeStyle(n,t,r){let o=t.startsWith("--");o&&(t=t.replace("%NS%",this.cssVarNamespace)),o||r&At.DashCase?n.style.removeProperty(t):n.style[t]=""}setProperty(n,t,r){n!=null&&(n[t]=r)}setValue(n,t){n.nodeValue=t}listen(n,t,r,o){if(typeof n=="string"&&(n=Ge().getGlobalEventTarget(this.doc,n),!n))throw new y(-5102,!1);let i=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(n,t,i)),this.eventManager.addEventListener(n,t,i,o)}decoratePreventDefault(n){return t=>{if(t==="__ngUnwrap__")return n;n(t)===!1&&t.preventDefault()}}};function Qh(e){return e.tagName==="TEMPLATE"&&e.content!==void 0}var es=class extends qo{hostEl;sharedStylesHost;shadowRoot;constructor(n,t,r,o,i,a,s,c,l){super(n,o,i,s,c),this.hostEl=t,this.sharedStylesHost=l,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=r.styles;d=Kh(r.id,d).map(p=>p.replace(/%NS%/g,c));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let u=r.getExternalStyles?.();if(u)for(let p of u){let f=Cd(p,o);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,t){return super.appendChild(this.nodeOrShadowRoot(n),t)}insertBefore(n,t,r){return super.insertBefore(this.nodeOrShadowRoot(n),t,r)}removeChild(n,t){return super.removeChild(null,t)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Zo=class extends qo{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,t,r,o,i,a,s,c,l){super(n,i,a,s,c),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=o;let d=r.styles,u=l?Kh(l,d):d;this.styles=u.map(p=>p.replace(/%NS%/g,c)),this.styleUrls=r.getExternalStyles?.(l)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Ul.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},ts=class extends Zo{contentAttr;hostAttr;constructor(n,t,r,o,i,a,s,c,l){let d=o+"-"+r.id;super(n,t,r,i,a,s,c,l,d),this.contentAttr=kI(d),this.hostAttr=RI(d)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,t){let r=super.createElement(n,t);return super.setAttribute(r,this.contentAttr,""),r}};var rs=class e extends zo{supportsDOMEvents=!0;static makeCurrent(){_d(new e)}onAndCancel(n,t,r,o){return n.addEventListener(t,r,o),()=>{n.removeEventListener(t,r,o)}}dispatchEvent(n,t){n.dispatchEvent(t)}remove(n){n.remove()}createElement(n,t){return t=t||this.getDefaultDocument(),t.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,t){return t==="window"?window:t==="document"?n:t==="body"?n.body:null}getBaseHref(n){let t=OI();return t==null?null:PI(t)}resetBaseElement(){Yo=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Go(document.cookie,n)}},Yo=null;function OI(){return Yo=Yo||document.head.querySelector("base"),Yo?Yo.getAttribute("href"):null}function PI(e){return new URL(e,document.baseURI).pathname}var Jh=["alt","control","meta","shift"],FI={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},LI={alt:e=>e.altKey,control:e=>e.ctrlKey,meta:e=>e.metaKey,shift:e=>e.shiftKey},eg=(()=>{class e extends Wo{constructor(t){super(t)}supports(t){return e.parseEventName(t)!=null}addEventListener(t,r,o,i){let a=e.parseEventName(r),s=e.eventCallback(a.fullKey,o,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Ge().onAndCancel(t,a.domEventName,s,i))}static parseEventName(t){let r=t.toLowerCase().split("."),o=r.shift();if(r.length===0||!(o==="keydown"||o==="keyup"))return null;let i=e._normalizeKey(r.pop()),a="",s=r.indexOf("code");if(s>-1&&(r.splice(s,1),a="code."),Jh.forEach(l=>{let d=r.indexOf(l);d>-1&&(r.splice(d,1),a+=l+".")}),a+=i,r.length!=0||i.length===0)return null;let c={};return c.domEventName=o,c.fullKey=a,c}static matchEventFullKeyCode(t,r){let o=FI[t.key]||t.key,i="";return r.indexOf("code.")>-1&&(o=t.code,i="code."),o==null||!o?!1:(o=o.toLowerCase(),o===" "?o="space":o==="."&&(o="dot"),Jh.forEach(a=>{if(a!==o){let s=LI[a];s(t)&&(i+=a+".")}}),i+=o,i===r)}static eventCallback(t,r,o){return i=>{e.matchEventFullKeyCode(i,t)&&o.runGuarded(()=>r(i))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(r){return new(r||e)(x(V))};static \u0275prov=L({token:e,factory:e.\u0275fac})}return e})();async function xd(e,n,t){let r=E({rootComponent:e},VI(n,t));return $h(r)}function VI(e,n){return{platformRef:n?.platformRef,appProviders:[...$I,...e?.providers??[]],platformProviders:UI}}function jI(){rs.makeCurrent()}function BI(){return new Se}function HI(){return Rl(document),document}var UI=[{provide:Vn,useValue:wd},{provide:da,useValue:jI,multi:!0},{provide:V,useFactory:HI}];var $I=[{provide:_o,useValue:"root"},{provide:Se,useFactory:BI},{provide:ns,useClass:Ja,multi:!0},{provide:ns,useClass:eg,multi:!0},Md,{provide:Gn,useClass:Dd},{provide:Dd,useExisting:Gn},Sd,{provide:nt,useExisting:Md},[]];var Bt=class e{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(t=>{let r=t.indexOf(":");if(r>0){let o=t.slice(0,r),i=t.slice(r+1).trim();this.addHeaderEntry(o,i)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((t,r)=>{this.addHeaderEntry(r,t)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([t,r])=>{this.setHeaderEntries(t,r)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let t=this.headers.get(n.toLowerCase());return t&&t.length>0?t[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,t){return this.clone({name:n,value:t,op:"a"})}set(n,t){return this.clone({name:n,value:t,op:"s"})}delete(n,t){return this.clone({name:n,value:t,op:"d"})}maybeSetNormalizedName(n,t){this.normalizedNames.has(t)||this.normalizedNames.set(t,n)}init(){this.lazyInit&&(this.lazyInit instanceof e?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[t,r]of n.headers.entries())this.headers.set(t,r),this.normalizedNames.set(t,n.normalizedNames.get(t))}clone(n){let t=new e;return t.lazyInit=this.lazyInit&&this.lazyInit instanceof e?this.lazyInit:this,t.lazyUpdate=(this.lazyUpdate||[]).concat([n]),t}applyUpdate(n){let t=n.name.toLowerCase();switch(n.op){case"a":case"s":let r=n.value;if(typeof r=="string"&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(n.name,t);let o=n.op==="a"?(this.headers.get(t)||[]).slice():[];o.push(...r),this.headers.set(t,o);break;case"d":let i=n.value;if(i===void 0)this.headers.delete(t),this.normalizedNames.delete(t);else{let a=Array.isArray(i)?i:[i],s=this.headers.get(t);if(!s)return;s=s.filter(c=>a.indexOf(c)===-1),s.length===0?(this.headers.delete(t),this.normalizedNames.delete(t)):this.headers.set(t,s)}break}}addHeaderEntry(n,t){let r=n.toLowerCase();this.maybeSetNormalizedName(n,r),this.headers.has(r)?this.headers.get(r).push(t):this.headers.set(r,[t])}setHeaderEntries(n,t){let r=(Array.isArray(t)?t:[t]).map(i=>i.toString()),o=n.toLowerCase();this.headers.set(o,r),this.maybeSetNormalizedName(n,o)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(t=>n(this.normalizedNames.get(t),this.headers.get(t)))}};var Ad=class{map=new Map;set(n,t){return this.map.set(n,t),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},kd=class{encodeKey(n){return tg(n)}encodeValue(n){return tg(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function zI(e,n){let t=new Map;return e.length>0&&e.replace(/^\?/,"").split("&").forEach(o=>{let i=o.indexOf("="),[a,s]=i==-1?[n.decodeKey(o),""]:[n.decodeKey(o.slice(0,i)),n.decodeValue(o.slice(i+1))],c=t.get(a)||[];c.push(s),t.set(a,c)}),t}var GI=/[&+#]/g;function tg(e){return encodeURI(e).replace(GI,encodeURIComponent)}function os(e){return`${e}`}var jt=class e{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new kd,n.fromString){if(n.fromObject)throw new y(2805,!1);this.map=zI(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(t=>{let r=n.fromObject[t],o=Array.isArray(r)?r.map(os):[os(r)];o.length>0&&this.map.set(t,o)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let t=this.map.get(n);return t?t[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,t){return this.clone({param:n,value:t,op:"a"})}appendAll(n){let t=[];return Object.keys(n).forEach(r=>{let o=n[r];Array.isArray(o)?o.forEach(i=>{t.push({param:r,value:i,op:"a"})}):t.push({param:r,value:o,op:"a"})}),this.clone(t)}set(n,t){return this.clone({param:n,value:t,op:"s"})}delete(n,t){return this.clone({param:n,value:t,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let t=this.encoder.encodeKey(n);return this.map.get(n).map(r=>t+"="+this.encoder.encodeValue(r)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let t=new e({encoder:this.encoder});return t.cloneFrom=this.cloneFrom||this,t.updates=(this.updates||[]).concat(n),t}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,t]of this.cloneFrom.map.entries())this.map.set(n,t);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let t=n.op==="a"?(this.map.get(n.param)||[]).slice():[];t.push(os(n.value)),this.map.set(n.param,t);break;case"d":if(n.value!==void 0){let r=(this.map.get(n.param)||[]).slice(),o=r.indexOf(os(n.value));o!==-1&&r.splice(o,1),r.length>0?this.map.set(n.param,r):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function WI(e){switch(e){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function ng(e){return typeof ArrayBuffer<"u"&&e instanceof ArrayBuffer}function rg(e){return typeof Blob<"u"&&e instanceof Blob}function og(e){return typeof FormData<"u"&&e instanceof FormData}function qI(e){return typeof URLSearchParams<"u"&&e instanceof URLSearchParams}var Td="Content-Type",ig="Accept",cg="text/plain",lg="application/json",ZI=`${lg}, ${cg}, */*`,Hr=class e{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,t,r,o){this.url=t,this.method=n.toUpperCase();let i;if(WI(this.method)||o?(this.body=r!==void 0?r:null,i=o):i=r,i){if(this.reportProgress=!!i.reportProgress,this.reportUploadProgress=!!i.reportUploadProgress,this.reportDownloadProgress=!!i.reportDownloadProgress,this.withCredentials=!!i.withCredentials,this.keepalive=!!i.keepalive,i.responseType&&(this.responseType=i.responseType),i.headers&&(this.headers=i.headers),i.context&&(this.context=i.context),i.params&&(this.params=i.params),i.priority&&(this.priority=i.priority),i.cache&&(this.cache=i.cache),i.credentials&&(this.credentials=i.credentials),typeof i.timeout=="number"){if(i.timeout<1||!Number.isInteger(i.timeout))throw new y(2822,"");this.timeout=i.timeout}i.mode&&(this.mode=i.mode),i.redirect&&(this.redirect=i.redirect),i.integrity&&(this.integrity=i.integrity),i.referrer!==void 0&&(this.referrer=i.referrer),i.referrerPolicy&&(this.referrerPolicy=i.referrerPolicy),this.transferCache=i.transferCache}if(this.headers??=new Bt,this.context??=new Ad,!this.params)this.params=new jt,this.urlWithParams=t;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=t;else{let s=t,c="",l=t.indexOf("#");l!==-1&&(c=t.substring(l),s=t.substring(0,l));let d=s.indexOf("?"),u=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+u+a+c}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||ng(this.body)||rg(this.body)||og(this.body)||qI(this.body)?this.body:this.body instanceof jt?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||og(this.body)?null:rg(this.body)?this.body.type||null:ng(this.body)?null:typeof this.body=="string"?cg:this.body instanceof jt?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?lg:null}clone(n={}){let t=n.method||this.method,r=n.url||this.url,o=n.responseType||this.responseType,i=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,c=n.mode||this.mode,l=n.redirect||this.redirect,d=n.credentials||this.credentials,u=n.referrer??this.referrer,p=n.integrity||this.integrity,f=n.referrerPolicy||this.referrerPolicy,h=n.transferCache??this.transferCache,I=n.timeout??this.timeout,w=n.body!==void 0?n.body:this.body,T=n.withCredentials??this.withCredentials,O=n.reportProgress??this.reportProgress,dn=n.reportUploadProgress??this.reportUploadProgress,rr=n.reportDownloadProgress??this.reportDownloadProgress,$t=n.headers||this.headers,Qr=n.params||this.params,Xr=n.context??this.context;return n.setHeaders!==void 0&&($t=Object.keys(n.setHeaders).reduce((or,gt)=>or.set(gt,n.setHeaders[gt]),$t)),n.setParams&&(Qr=Object.keys(n.setParams).reduce((or,gt)=>or.set(gt,n.setParams[gt]),Qr)),new e(t,r,w,{params:Qr,headers:$t,context:Xr,reportProgress:O,reportUploadProgress:dn,reportDownloadProgress:rr,responseType:o,withCredentials:T,transferCache:h,keepalive:i,cache:s,priority:a,timeout:I,mode:c,redirect:l,credentials:d,referrer:u,integrity:p,referrerPolicy:f})}},Xn=(function(e){return e[e.Sent=0]="Sent",e[e.UploadProgress=1]="UploadProgress",e[e.ResponseHeader=2]="ResponseHeader",e[e.DownloadProgress=3]="DownloadProgress",e[e.Response=4]="Response",e[e.User=5]="User",e})(Xn||{}),Qo=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,t=200,r="OK"){this.headers=n.headers||new Bt,this.status=n.status!==void 0?n.status:t,this.statusText=n.statusText||r,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},Rd=class e extends Qo{constructor(n={}){super(n)}type=Xn.ResponseHeader;clone(n={}){return new e({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},Xo=class e extends Qo{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=Xn.Response;clone(n={}){return new e({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},Qn=class extends Qo{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},YI=200;var QI=/^\)\]\}',?\n/,F1=1024*1024,XI=new g("",{factory:()=>null}),KI=(()=>{class e{fetchImpl=m(Od,{optional:!0})?.fetch??((...t)=>globalThis.fetch(...t));ngZone=m(W);destroyRef=m(ge);maxResponseSize=m(XI);handle(t){return new P(r=>{if(this.destroyRef.destroyed){r.unsubscribe();return}let o=new AbortController,i=!1,a={next:l=>{this.destroyRef.destroyed||(l.type===Xn.Response&&(i=!0),r.next(l))},error:l=>{this.destroyRef.destroyed||(i=!0,r.error(l))},complete:()=>{this.destroyRef.destroyed||(i=!0,r.complete())}},s=this.destroyRef.onDestroy(()=>{r.unsubscribe()});this.doRequest(t,o.signal,a).then(Pd,l=>a.error(new Qn({error:l})));let c;return t.timeout&&(c=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{o.signal.aborted||o.abort(new DOMException("signal timed out","TimeoutError"))},t.timeout))),()=>{s(),c!==void 0&&clearTimeout(c),!i&&!o.signal.aborted&&o.abort()}})}async doRequest(t,r,o){let i=this.createRequestInit(t),a;try{let w=this.ngZone.runOutsideAngular(()=>this.fetchImpl(t.urlWithParams,E({signal:r},i)));JI(w),o.next({type:Xn.Sent}),a=await w}catch(w){o.error(new Qn({error:w,status:w.status??0,statusText:w.statusText,url:t.urlWithParams,headers:w.headers}));return}if(this.destroyRef.destroyed){await a.body?.cancel();return}let s=new Bt(a.headers),c=a.statusText,l=a.url||t.urlWithParams,d=a.status,u=null,p=t.reportProgress||t.reportDownloadProgress;if(p&&o.next(new Rd({headers:s,status:d,statusText:c,url:l})),a.body){let w=a.headers.get(Td)??"",T=a.headers.get("content-length"),O=T!==null?Number(T):NaN;this.maxResponseSize!==null&&Number.isFinite(O)&&O>this.maxResponseSize&&(await a.body.cancel(),ag(this.maxResponseSize));let dn=[],rr=a.body.getReader(),$t=0,Qr,Xr,or=typeof Zone<"u"&&Zone.current,gt=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await rr.cancel(),gt=!0;break}let{done:ui,value:Ss}=await rr.read();if(this.destroyRef.destroyed){ui||await rr.cancel(),gt=!0;break}if(ui)break;if(dn.push(Ss),$t+=Ss.length,this.maxResponseSize!==null&&$t>this.maxResponseSize&&(await rr.cancel(),ag(this.maxResponseSize)),p){Xr=t.responseType==="text"?(Xr??"")+(Qr??=sg(w)).decode(Ss,{stream:!0}):void 0;let fu=()=>o.next({type:Xn.DownloadProgress,total:Number.isFinite(O)?O:void 0,loaded:$t,partialText:Xr});or?or.run(fu):fu()}}}),gt)return;let Sb=this.concatChunks(dn,$t);try{u=this.parseBody(t,Sb,w,d)}catch(ui){o.error(new Qn({error:ui,headers:new Bt(a.headers),status:a.status,statusText:a.statusText,url:a.url||t.urlWithParams}));return}}d===0&&(d=u?YI:0);let f=d>=200&&d<300,h=a.redirected,I=a.type;f?(o.next(new Xo({body:u,headers:s,status:d,statusText:c,url:l,redirected:h,responseType:I})),o.complete()):o.error(new Qn({error:u,headers:s,status:d,statusText:c,url:l,redirected:h,responseType:I}))}parseBody(t,r,o,i){switch(t.responseType){case"json":let a=new TextDecoder().decode(r).replace(QI,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(i<200||i>=300)return a;throw s}case"text":return sg(o).decode(r);case"blob":return new Blob([r],{type:o});case"arraybuffer":return r.buffer}}createRequestInit(t){if(t.reportUploadProgress)throw new y(2824,!1);let r={},o;if(o=t.credentials,t.withCredentials&&(o="include"),t.headers.forEach((i,a)=>r[i]=a.join(",")),t.headers.has(ig)||(r[ig]=ZI),!t.headers.has(Td)){let i=t.detectContentTypeHeader();i!==null&&(r[Td]=i)}return{body:t.serializeBody(),method:t.method,headers:r,credentials:o,keepalive:t.keepalive,cache:t.cache,priority:t.priority,mode:t.mode,redirect:t.redirect,referrer:t.referrer,integrity:t.integrity,referrerPolicy:t.referrerPolicy}}concatChunks(t,r){let o=new Uint8Array(r),i=0;for(let a of t)o.set(a,i),i+=a.length;return o}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})(),Od=class{};function Pd(){}function JI(e){e.then(Pd,Pd)}function ag(e){throw new y(-2825,!1)}var eC=/charset=\s*["']?([^;"'\s]+)["']?/i;function sg(e){let n=e.match(eC);if(n!==null)try{return new TextDecoder(n[1])}catch{}return new TextDecoder}var tC=new g("",{factory:()=>!0}),nC="XSRF-TOKEN",rC=new g("",{factory:()=>nC}),oC="X-XSRF-TOKEN",iC=new g("",{factory:()=>oC}),aC=(()=>{class e{cookieName=m(rC);doc=m(V);lastCookieString="";lastToken=null;parseCount=0;getToken(){let t=this.doc.cookie||"";return t!==this.lastCookieString&&(this.parseCount++,this.lastToken=Go(t,this.cookieName),this.lastCookieString=t),this.lastToken}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})(),sC=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=x(aC),o},providedIn:"root"})}return e})();function cC(e,n){if(!m(tC)||e.method==="GET"||e.method==="HEAD"||e.method==="QUERY")return n(e);try{let o=m(Ka).href,{origin:i}=new URL(o),{origin:a}=new URL(e.url,i);if(i!==a)return n(e)}catch{return n(e)}let t=m(sC).getToken(),r=m(iC);return t!=null&&!e.headers.has(r)&&(e=e.clone({headers:e.headers.set(r,t)})),n(e)}function lC(e,n){return n(e)}function dC(e,n,t){return(r,o)=>_r(t,()=>n(r,i=>e(i,o)))}var uC=new g("",{factory:()=>[cC]}),dg=new g(""),fC=new g("",{factory:()=>!0});var mC=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=x(KI),o},providedIn:"root"})}return e})();var pC=(()=>{class e{backend;injector;chain=null;pendingTasks=m(Mo);contributeToStability=m(fC);destroyRef=m(ge);constructor(t,r){this.backend=t,this.injector=r}handle(t){if(this.chain===null){let o=this.injector.get(ug,null,{skipSelf:!0}),i=o!==null&&this.backend===o,a=this.injector.get(dg,[],i?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(uC),...a]));this.chain=s.reduceRight((c,l)=>dC(c,l,this.injector),lC)}let r=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let o=this.pendingTasks.add(),i=this.destroyRef.onDestroy(o),a=()=>{i(),o()};try{return _e(()=>r(t,s=>this.backend.handle(s))).pipe(uo(a))}catch(s){throw a(),s}}else return _e(()=>r(t,o=>this.backend.handle(o)))}static \u0275fac=function(r){return new(r||e)(x(mC),x(Te))};static \u0275prov=L({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),ug=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=x(pC),o},providedIn:"root"})}return e})();function is(e,n){return E({body:n},e)}var Fd=(()=>{class e{handler;constructor(t){this.handler=t}request(t,r,o={}){let i;if(t instanceof Hr)i=t;else{let c;o.headers instanceof Bt?c=o.headers:c=new Bt(o.headers);let l;o.params&&(o.params instanceof jt?l=o.params:l=new jt({fromObject:o.params})),i=new Hr(t,r,o.body!==void 0?o.body:null,{headers:c,context:o.context,params:l,reportProgress:o.reportProgress,reportUploadProgress:o.reportUploadProgress,reportDownloadProgress:o.reportDownloadProgress,responseType:o.responseType||"json",withCredentials:o.withCredentials,transferCache:o.transferCache,keepalive:o.keepalive,priority:o.priority,cache:o.cache,mode:o.mode,redirect:o.redirect,credentials:o.credentials,referrer:o.referrer,referrerPolicy:o.referrerPolicy,integrity:o.integrity,timeout:o.timeout})}let a=Qe(i).pipe($s(c=>this.handler.handle(c)));if(t instanceof Hr||o.observe==="events")return a;let s=a.pipe(co(c=>c instanceof Xo));switch(o.observe||"body"){case"body":switch(i.responseType){case"arraybuffer":return s.pipe(ce(c=>{if(c.body!==null&&!(c.body instanceof ArrayBuffer))throw new y(2806,!1);return c.body}));case"blob":return s.pipe(ce(c=>{if(c.body!==null&&!(c.body instanceof Blob))throw new y(2807,!1);return c.body}));case"text":return s.pipe(ce(c=>{if(c.body!==null&&typeof c.body!="string")throw new y(2808,!1);return c.body}));default:return s.pipe(ce(c=>c.body))}case"response":return s;default:throw new y(2809,!1)}}delete(t,r={}){return this.request("DELETE",t,r)}get(t,r={}){return this.request("GET",t,r)}head(t,r={}){return this.request("HEAD",t,r)}jsonp(t,r){return this.request("JSONP",t,{params:new jt().append(r,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(t,r={}){return this.request("OPTIONS",t,r)}patch(t,r,o={}){return this.request("PATCH",t,is(o,r))}post(t,r,o={}){return this.request("POST",t,is(o,r))}query(t,r,o={}){return this.request("QUERY",t,is(o,r))}put(t,r,o={}){return this.request("PUT",t,is(o,r))}static \u0275fac=function(r){return new(r||e)(x(ug))};static \u0275prov=L({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Ld=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275prov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=x(hC),o},providedIn:"root"})}return e})(),hC=(()=>{class e extends Ld{_doc=m(V);sanitize(t,r){if(r==null)return null;switch(t){case Me.NONE:return r;case Me.HTML:return $n(r,"HTML")?tt(r):jl(this._doc,String(r)).toString();case Me.STYLE:return $n(r,"Style")?tt(r):r;case Me.SCRIPT:if($n(r,"Script"))return tt(r);throw new y(5200,!1);case Me.URL:return $n(r,"URL")?tt(r):Ha(String(r));case Me.RESOURCE_URL:if($n(r,"ResourceURL"))return tt(r);throw new y(-5201,!1);default:throw new y(5202,!1)}}bypassSecurityTrustHtml(t){return Ol(t)}bypassSecurityTrustStyle(t){return Pl(t)}bypassSecurityTrustScript(t){return Fl(t)}bypassSecurityTrustUrl(t){return Ll(t)}bypassSecurityTrustResourceUrl(t){return Vl(t)}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var fg={providers:[gd()]};function Ko(e){return e.buttons===0||e.detail===0}function Jo(e){let n=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Vd;function mg(){if(Vd==null){let e=typeof document<"u"?document.head:null;Vd=!!(e&&(e.createShadowRoot||e.attachShadow))}return Vd}function jd(e){if(mg()){let n=e.getRootNode?e.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function rt(e){if(e.composedPath)try{return e.composedPath()[0]}catch{}return e.target}var Bd;try{Bd=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Bd=!1}var We=(()=>{class e{_platformId=m(Vn);isBrowser=this._platformId?qh(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Bd)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var ei;function pg(){if(ei==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>ei=!0}))}finally{ei=ei||!1}return ei}function Ur(e){return pg()?e:!!e.capture}function cn(e){return e instanceof q?e.nativeElement:e}var hg=new g("cdk-input-modality-detector-options"),gg={ignoreKeys:[18,17,224,91,16]},bg=650,Hd={passive:!0,capture:!0},vg=(()=>{class e{_platform=m(We);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new vn(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(r=>r===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=rt(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<bg||(this._modality.next(Ko(t)?"keyboard":"mouse"),this._mostRecentTarget=rt(t))};_onTouchstart=t=>{if(Jo(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=rt(t)};constructor(){let t=m(W),r=m(V),o=m(hg,{optional:!0});if(this._options=E(E({},gg),o),this.modalityDetected=this._modality.pipe(qs(1)),this.modalityChanged=this.modalityDetected.pipe(zs()),this._platform.isBrowser){let i=m(nt).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[i.listen(r,"keydown",this._onKeydown,Hd),i.listen(r,"mousedown",this._onMousedown,Hd),i.listen(r,"touchstart",this._onTouchstart,Hd)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})(),ti=(function(e){return e[e.IMMEDIATE=0]="IMMEDIATE",e[e.EVENTUAL=1]="EVENTUAL",e})(ti||{}),yg=new g("cdk-focus-monitor-default-options"),as=Ur({passive:!0,capture:!0}),Kn=(()=>{class e{_ngZone=m(W);_platform=m(We);_inputModalityDetector=m(vg);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=m(V);_stopInputModalityDetector=new me;constructor(){let t=m(yg,{optional:!0});this._detectionMode=t?.detectionMode||ti.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let r=rt(t);for(let o=r;o;o=o.parentElement)t.type==="focus"?this._onFocus(t,o):this._onBlur(t,o)};monitor(t,r=!1){let o=cn(t);if(!this._platform.isBrowser||o.nodeType!==1)return Qe();let i=jd(o)||this._document,a=this._elementInfo.get(o);if(a)return r&&(a.checkChildren=!0),a.subject;let s={checkChildren:r,subject:new me,rootNode:i};return this._elementInfo.set(o,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let r=cn(t),o=this._elementInfo.get(r);o&&(o.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(o))}focusVia(t,r,o){let i=cn(t),a=this._document.activeElement;i===a?this._getClosestElementsInfo(i).forEach(([s,c])=>this._originChanged(s,r,c)):(this._setOrigin(r),typeof i.focus=="function"&&i.focus(o))}ngOnDestroy(){this._elementInfo.forEach((t,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===ti.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,r){t.classList.toggle("cdk-focused",!!r),t.classList.toggle("cdk-touch-focused",r==="touch"),t.classList.toggle("cdk-keyboard-focused",r==="keyboard"),t.classList.toggle("cdk-mouse-focused",r==="mouse"),t.classList.toggle("cdk-program-focused",r==="program")}_setOrigin(t,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&r,this._detectionMode===ti.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?bg:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(t,r){let o=this._elementInfo.get(r),i=rt(t);!o||!o.checkChildren&&r!==i||this._originChanged(r,this._getFocusOrigin(i),o)}_onBlur(t,r){let o=this._elementInfo.get(r);!o||o.checkChildren&&t.relatedTarget instanceof Node&&r.contains(t.relatedTarget)||(this._setClasses(r),this._emitOrigin(o,null))}_emitOrigin(t,r){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(r))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let r=t.rootNode,o=this._rootNodeFocusListenerCount.get(r)||0;o||this._ngZone.runOutsideAngular(()=>{r.addEventListener("focus",this._rootNodeFocusAndBlurListener,as),r.addEventListener("blur",this._rootNodeFocusAndBlurListener,as)}),this._rootNodeFocusListenerCount.set(r,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Zs(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(t){let r=t.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let o=this._rootNodeFocusListenerCount.get(r);o>1?this._rootNodeFocusListenerCount.set(r,o-1):(r.removeEventListener("focus",this._rootNodeFocusAndBlurListener,as),r.removeEventListener("blur",this._rootNodeFocusAndBlurListener,as),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,r,o){this._setClasses(t,r),this._emitOrigin(o,r),this._lastFocusOrigin=r}_getClosestElementsInfo(t){let r=[];return this._elementInfo.forEach((o,i)=>{(i===t||o.checkChildren&&i.contains(t))&&r.push([i,o])}),r}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:r,mostRecentModality:o}=this._inputModalityDetector;if(o!=="mouse"||!r||r===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let i=t.labels;if(i){for(let a=0;a<i.length;a++)if(i[a].contains(r))return!0}return!1}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var ss=new WeakMap,Ht=(()=>{class e{_appRef;_injector=m(Q);_environmentInjector=m(Te);load(t){let r=this._appRef=this._appRef||this._injector.get(an),o=ss.get(r);o||(o={loaders:new Set,refs:[]},ss.set(r,o),r.onDestroy(()=>{ss.get(r)?.refs.forEach(i=>i.destroy()),ss.delete(r)})),o.loaders.has(t)||(o.loaders.add(t),o.refs.push(zh(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var _g=new Set,Jn,Ud=(()=>{class e{_platform=m(We);_nonce=m(tn,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):bC}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&gC(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();function gC(e,n){if(!_g.has(e))try{Jn||(Jn=document.createElement("style"),n&&Jn.setAttribute("nonce",n),Jn.setAttribute("type","text/css"),document.head.appendChild(Jn)),Jn.sheet&&(Jn.sheet.insertRule(`@media ${e.replace(/[{}]/g,"")} {body{ }}`,0),_g.add(e))}catch(t){console.error(t)}}function bC(e){return{matches:e==="all"||e==="",media:e,addListener:()=>{},removeListener:()=>{}}}var cs;function vC(){if(cs===void 0&&(cs=null,typeof window<"u")){let e=window;if(e.trustedTypes!==void 0)try{cs=e.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return cs}function $r(e){return vC()?.createHTML(e)||e}var wg=new Map,ln=class e{_appId=m(Ln);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,t=!1){this._appId!=="ng"&&(n+=this._appId);let r=wg.get(n);return r===void 0?r=0:r++,wg.set(n,r),`${n}${t?e._infix+"-":""}${r}`}static \u0275fac=function(t){return new(t||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})};var yC=new g("MATERIAL_ANIMATIONS"),Eg=null;function _C(){return m(yC,{optional:!0})?.animationsDisabled||m($c,{optional:!0})==="NoopAnimations"?"di-disabled":(Eg??=m(Ud).matchMedia("(prefers-reduced-motion)").matches,Eg?"reduced-motion":"enabled")}function ht(){return _C()!=="enabled"}var qe=(function(e){return e[e.FADING_IN=0]="FADING_IN",e[e.VISIBLE=1]="VISIBLE",e[e.FADING_OUT=2]="FADING_OUT",e[e.HIDDEN=3]="HIDDEN",e})(qe||{}),$d=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=qe.HIDDEN;constructor(n,t,r,o=!1){this._renderer=n,this.element=t,this.config=r,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}},Ig=Ur({passive:!0,capture:!0}),zd=class{_events=new Map;addHandler(n,t,r,o){let i=this._events.get(t);if(i){let a=i.get(r);a?a.add(o):i.set(r,new Set([o]))}else this._events.set(t,new Map([[r,new Set([o])]])),n.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Ig)})}removeHandler(n,t,r){let o=this._events.get(n);if(!o)return;let i=o.get(t);i&&(i.delete(r),i.size===0&&o.delete(t),o.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,Ig)))}_delegateEventHandler=n=>{let t=rt(n);t&&this._events.get(n.type)?.forEach((r,o)=>{(o===t||o.contains(t))&&r.forEach(i=>i.handleEvent(n))})}},ni={enterDuration:225,exitDuration:150},wC=800,Cg=Ur({passive:!0,capture:!0}),Sg=["mousedown","touchstart"],Dg=["mouseup","mouseleave","touchend","touchcancel"],EC=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275cmp=$({type:e,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(r,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return e})(),ri=class e{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new zd;constructor(n,t,r,o,i){this._target=n,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=cn(r)),i&&i.get(Ht).load(EC)}fadeInRipple(n,t,r={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=E(E({},ni),r.animation);r.centered&&(n=o.left+o.width/2,t=o.top+o.height/2);let a=r.radius||IC(n,t,o),s=n-o.left,c=t-o.top,l=i.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${c-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,r.color!=null&&(d.style.backgroundColor=r.color),d.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(d);let u=window.getComputedStyle(d),p=u.transitionProperty,f=u.transitionDuration,h=p==="none"||f==="0s"||f==="0s, 0s"||o.width===0&&o.height===0,I=new $d(this,d,r,h);d.style.transform="scale3d(1, 1, 1)",I.state=qe.FADING_IN,r.persistent||(this._mostRecentTransientRipple=I);let w=null;return!h&&(l||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let T=()=>{w&&(w.fallbackTimer=null),clearTimeout(dn),this._finishRippleTransition(I)},O=()=>this._destroyRipple(I),dn=setTimeout(O,l+100);d.addEventListener("transitionend",T),d.addEventListener("transitioncancel",O),w={onTransitionEnd:T,onTransitionCancel:O,fallbackTimer:dn}}),this._activeRipples.set(I,w),(h||!l)&&this._finishRippleTransition(I),I}fadeOutRipple(n){if(n.state===qe.FADING_OUT||n.state===qe.HIDDEN)return;let t=n.element,r=E(E({},ni),n.config.animation);t.style.transitionDuration=`${r.exitDuration}ms`,t.style.opacity="0",n.state=qe.FADING_OUT,(n._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let t=cn(n);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Sg.forEach(r=>{e._eventManager.addHandler(this._ngZone,r,t,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Dg.forEach(t=>{this._triggerElement.addEventListener(t,this,Cg)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===qe.FADING_IN?this._startFadeOutTransition(n):n.state===qe.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let t=n===this._mostRecentTransientRipple,{persistent:r}=n.config;n.state=qe.VISIBLE,!r&&(!t||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let t=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=qe.HIDDEN,t!==null&&(n.element.removeEventListener("transitionend",t.onTransitionEnd),n.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),n.element.remove()}_onMousedown(n){let t=Ko(n),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+wC;!this._target.rippleDisabled&&!t&&!r&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Jo(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=n.changedTouches;if(t)for(let r=0;r<t.length;r++)this.fadeInRipple(t[r].clientX,t[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let t=n.state===qe.VISIBLE||n.config.terminateOnPointerUp&&n.state===qe.FADING_IN;!n.config.persistent&&t&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(Sg.forEach(t=>e._eventManager.removeHandler(t,n,this)),this._pointerUpEventsRegistered&&(Dg.forEach(t=>n.removeEventListener(t,this,Cg)),this._pointerUpEventsRegistered=!1))}};function IC(e,n,t){let r=Math.max(Math.abs(e-t.left),Math.abs(e-t.right)),o=Math.max(Math.abs(n-t.top),Math.abs(n-t.bottom));return Math.sqrt(r*r+o*o)}var Gd=new g("mat-ripple-global-options"),ls=(()=>{class e{_elementRef=m(q);_animationsDisabled=ht();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=m(W),r=m(We),o=m(Gd,{optional:!0}),i=m(Q);this._globalOptions=o||{},this._rippleRenderer=new ri(this,t,this._elementRef,r,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:E(E(E({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,r=0,o){return typeof t=="number"?this._rippleRenderer.fadeInRipple(t,r,E(E({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,E(E({},this.rippleConfig),t))}static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(r,o){r&2&&j("mat-ripple-unbounded",o.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return e})();var CC={capture:!0},SC=["focus","mousedown","mouseenter","touchstart"],Wd="mat-ripple-loader-uninitialized",qd="mat-ripple-loader-class-name",Ng="mat-ripple-loader-centered",ds="mat-ripple-loader-disabled",Mg=(()=>{class e{_document=m(V);_animationsDisabled=ht();_globalRippleOptions=m(Gd,{optional:!0});_platform=m(We);_ngZone=m(W);_injector=m(Q);_eventCleanups;_hosts=new Map;constructor(){let t=m(nt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>SC.map(r=>t.listen(this._document,r,this._onInteraction,CC)))}ngOnDestroy(){let t=this._hosts.keys();for(let r of t)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(t,r){t.setAttribute(Wd,this._globalRippleOptions?.namespace??""),(r.className||!t.hasAttribute(qd))&&t.setAttribute(qd,r.className||""),r.centered&&t.setAttribute(Ng,""),r.disabled&&t.setAttribute(ds,"")}setDisabled(t,r){let o=this._hosts.get(t);if(o){let i=r||this._isGloballyDisabled();o.target.rippleDisabled=i,!i&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))}else r?t.setAttribute(ds,""):t.removeAttribute(ds)}_onInteraction=t=>{let r=rt(t);if(r instanceof HTMLElement){let o=r.closest(`[${Wd}="${this._globalRippleOptions?.namespace??""}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let r=this._document.createElement("span");r.classList.add("mat-ripple",t.getAttribute(qd)),t.append(r);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??ni.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??ni.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||t.hasAttribute(ds),rippleConfig:{centered:t.hasAttribute(Ng),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:a}}},c=new ri(s,this._ngZone,r,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:c,hasSetUpEvents:l}),t.removeAttribute(Wd)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(t){let r=this._hosts.get(t);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var zr=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275cmp=$({type:e,selectors:[["structural-styles"]],decls:0,vars:0,template:function(r,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return e})();var DC=new g("MAT_BUTTON_CONFIG");function xg(e){return e==null?void 0:Yn(e)}var oi=(()=>{class e{_elementRef=m(q);_ngZone=m(W);_animationsDisabled=ht();_config=m(DC,{optional:!0});_focusMonitor=m(Kn);_cleanupClick;_renderer=m(Ae);_rippleLoader=m(Mg);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=Zn(!1,{transform:U});constructor(){m(Ht).load(zr);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",r){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(r,o){r&2&&(xe("disabled",o._getDisabledAttribute())("aria-disabled",o._getAriaDisabled())("tabindex",o._getTabIndex()),Lt(o.color?"mat-"+o.color:""),j("mat-mdc-button-progress-indicator-shown",o.showProgress())("mat-mdc-button-disabled",o.disabled)("mat-mdc-button-disabled-interactive",o.disabledInteractive)("mat-unthemed",!o.color)("_mat-animation-noopable",o._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",U],disabled:[2,"disabled","disabled",U],ariaDisabled:[2,"aria-disabled","ariaDisabled",U],disabledInteractive:[2,"disabledInteractive","disabledInteractive",U],tabIndex:[2,"tabIndex","tabIndex",xg],_tabindex:[2,"tabindex","_tabindex",xg],showProgress:[1,"showProgress"]}})}return e})();var Tg=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Zd=(()=>{class e extends oi{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=NC(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let r=this._elementRef.nativeElement.classList,o=this._appearance?Tg.get(this._appearance):null,i=Tg.get(t);o&&r.remove(...o),r.add(...i),this._appearance=t}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function o(i,a){i&1&&(ke(0,"div",2),R(1,3),Re())}return $({type:e,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[Ve],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(ee(t),ut(0,"span",0),R(1),ke(2,"span",1),R(3,1),Re(),R(4,2),lt(5,o,2,0,"div",2),ut(6,"span",3)(7,"span",4)),a&2&&(j("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),Z(5),dt(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return e})();function NC(e){return e.hasAttribute("mat-raised-button")?"elevated":e.hasAttribute("mat-stroked-button")?"outlined":e.hasAttribute("mat-flat-button")?"filled":e.hasAttribute("mat-button")?"text":null}var Ze=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({})}return e})();var Ag=new g("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>ii}),ii={color:"accent"},kg=(()=>{class e extends oi{_options=m(Ag,{optional:!0});_isFab=!0;extended=!1;constructor(){super(),this._options=this._options||ii,this.color=this._options.color||ii.color}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function o(i,a){i&1&&(ke(0,"div",2),R(1,3),Re())}return $({type:e,selectors:[["button","mat-fab",""],["a","mat-fab",""],["button","matFab",""],["a","matFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mat-mdc-fab"],hostVars:4,hostBindings:function(a,s){a&2&&j("mdc-fab--extended",s.extended)("mat-mdc-extended-fab",s.extended)},inputs:{extended:[2,"extended","extended",U]},exportAs:["matButton","matAnchor"],features:[Ve],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(ee(t),ut(0,"span",0),R(1),ke(2,"span",1),R(3,1),Re(),R(4,2),lt(5,o,2,0,"div",2),ut(6,"span",3)(7,"span",4)),a&2&&(j("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),Z(5),dt(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon,
.mat-mdc-fab-base .material-icons,
.mat-mdc-fab-base .material-symbols-outlined,
.mat-mdc-fab-base .material-symbols-rounded,
.mat-mdc-fab-base .material-symbols-sharp {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
  border-radius: calc(var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--%NS%mat-fab-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large));
  color: var(--%NS%mat-fab-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--%NS%mat-fab-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--%NS%mat-fab-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-touch-target-size, 48px);
  display: var(--%NS%mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--%NS%mat-fab-small-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium));
  color: var(--%NS%mat-fab-small-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-small-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--%NS%mat-fab-small-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--%NS%mat-fab-small-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-small-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab .mat-focus-indicator::before {
  border-radius: calc(var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-small-touch-target-size, 48px);
  display: var(--%NS%mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--%NS%mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-small-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--%NS%mat-fab-extended-container-elevation-shadow, var(--%NS%mat-sys-level3));
  height: var(--%NS%mat-fab-extended-container-height, 56px);
  border-radius: var(--%NS%mat-fab-extended-container-shape, var(--%NS%mat-sys-corner-large));
  font-family: var(--%NS%mat-fab-extended-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-fab-extended-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-fab-extended-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-fab-extended-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--%NS%mat-fab-extended-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--%NS%mat-fab-extended-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-extended-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons,
.mat-mdc-extended-fab > .material-symbols-outlined,
.mat-mdc-extended-fab > .material-symbols-rounded,
.mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  margin-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`],encapsulation:2})})()}return e})(),Gr=(()=>{class e extends oi{_options=m(Ag,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||ii,this.color=this._options.color||ii.color}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],r=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function o(i,a){i&1&&(ke(0,"div",2),R(1,3),Re())}return $({type:e,selectors:[["button","mat-mini-fab",""],["a","mat-mini-fab",""],["button","matMiniFab",""],["a","matMiniFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mdc-fab--mini","mat-mdc-mini-fab"],exportAs:["matButton","matAnchor"],features:[Ve],ngContentSelectors:r,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(ee(t),ut(0,"span",0),R(1),ke(2,"span",1),R(3,1),Re(),R(4,2),lt(5,o,2,0,"div",2),ut(6,"span",3)(7,"span",4)),a&2&&(j("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),Z(5),dt(s.showProgress()?5:-1))},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon,
.mat-mdc-fab-base .material-icons,
.mat-mdc-fab-base .material-symbols-outlined,
.mat-mdc-fab-base .material-symbols-rounded,
.mat-mdc-fab-base .material-symbols-sharp {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
  border-radius: calc(var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--%NS%mat-fab-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-container-shape, var(--%NS%mat-sys-corner-large));
  color: var(--%NS%mat-fab-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--%NS%mat-fab-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--%NS%mat-fab-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-touch-target-size, 48px);
  display: var(--%NS%mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--%NS%mat-fab-small-container-color, var(--%NS%mat-sys-primary-container));
  border-radius: var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium));
  color: var(--%NS%mat-fab-small-foreground-color, var(--%NS%mat-sys-on-primary-container, inherit));
  box-shadow: var(--%NS%mat-fab-small-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--%NS%mat-fab-small-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--%NS%mat-fab-small-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-small-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-mini-fab .mat-focus-indicator::before {
  border-radius: calc(var(--%NS%mat-fab-small-container-shape, var(--%NS%mat-sys-corner-medium)) + calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-fab-small-touch-target-size, 48px);
  display: var(--%NS%mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--%NS%mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--%NS%mat-fab-small-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-state-layer-color, var(--%NS%mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-fab-small-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--%NS%mat-fab-extended-container-elevation-shadow, var(--%NS%mat-sys-level3));
  height: var(--%NS%mat-fab-extended-container-height, 56px);
  border-radius: var(--%NS%mat-fab-extended-container-shape, var(--%NS%mat-sys-corner-large));
  font-family: var(--%NS%mat-fab-extended-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-fab-extended-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-fab-extended-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-fab-extended-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--%NS%mat-fab-extended-hover-container-elevation-shadow, var(--%NS%mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--%NS%mat-fab-extended-focus-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--%NS%mat-fab-extended-pressed-container-elevation-shadow, var(--%NS%mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons,
.mat-mdc-extended-fab > .material-symbols-outlined,
.mat-mdc-extended-fab > .material-symbols-rounded,
.mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-outlined,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-rounded,
.mat-mdc-extended-fab .mdc-button__label + .material-symbols-sharp, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-outlined, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-rounded, [dir=rtl] .mat-mdc-extended-fab > .material-symbols-sharp {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  margin-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`],encapsulation:2})})()}return e})();var Yd=Gr,Rg=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[Ze]})}return e})();var xC=[[["","matMiniFab",""]]],TC=["[matMiniFab]"];function AC(e,n){e&1&&R(0)}var kC=[[["eco-fab-speed-dial-trigger"]],[["eco-fab-speed-dial-actions"]]],RC=["eco-fab-speed-dial-trigger","eco-fab-speed-dial-actions"],OC=[[["","matFab",""]]],PC=["[matFab]"],FC=23;function Qd(e){return e._elementRef.nativeElement}var er=class e{#e=m(Ae);#i=m(tr);buttons=yd(Gr);anchors=yd(Yd);#r=pt(()=>[...this.buttons(),...this.anchors()]);#o=Mt(()=>{this.#r().forEach((n,t)=>{let r=Qd(n);this.#e.addClass(r,"eco-fab-action-item"),this.#n(r,"z-index",(FC-t).toString())}),this.#i.setActionsVisibility()});miniFabVisible=ye(!1);#s;#t=null;show(){this.#c(),this.miniFabVisible.set(!0),this.#s=setTimeout(()=>{this.#r().forEach((n,t)=>{let r=Qd(n);this.#n(r,"transition-delay",this.#a(t)),this.#n(r,"transform","scale(1)")})},50)}#c(){clearTimeout(this.#s),this.#t&&(this.#t.unsubscribe(),this.#t=null)}hide(){this.#c();let n=this.#r();if(!n.length){this.miniFabVisible.set(!1);return}let t=[...n].reverse().map((r,o)=>{let i=Qd(r);return this.#n(i,"transition-delay",this.#a(o)),this.#n(i,"transform","scale(0)"),so(i,"transitionend").pipe(lo(1))});this.#t=_n(t).subscribe(()=>this.miniFabVisible.set(!1))}#a(n){let r=this.#r().length;return((r?100/r:0)*n).toString()+"ms"}#n(n,t,r){this.#e.setStyle(n,t,r)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=$({type:e,selectors:[["eco-fab-speed-dial-actions"]],contentQueries:function(t,r,o){t&1&&$o(o,r.buttons,Gr,4)(o,r.anchors,Yd,4),t&2&&qa(2)},ngContentSelectors:TC,decls:1,vars:1,template:function(t,r){t&1&&(ee(xC),lt(0,AC,1,0)),t&2&&dt(r.miniFabVisible()?0:-1)},encapsulation:2})},tr=class e{#e=m(q);#i=m(Ae);#r=m(V);#o=null;openInput=Zn(!1,{alias:"open"});open=Ya(this.openInput);#s=Mt(()=>{this.openChange.emit(this.open()),this.setActionsVisibility()});direction=Zn("up");#t=this.direction();#c=Mt(()=>{this.#a(this.#t,!1),this.#a(this.direction(),!0),this.#t=this.direction(),this.setActionsVisibility()});openChange=Hh();childActions=Uh.required(er);ngOnDestroy(){this.#l()}toggle(){this.open.update(n=>!n)}onClick(){this.open()&&this.open.set(!1)}setActionsVisibility(){this.open()?this.childActions().show():this.childActions().hide(),this.#n()}#a(n,t){let r=`eco-${n}`;t?this.#i.addClass(this.#e.nativeElement,r):this.#i.removeClass(this.#e.nativeElement,r)}#n(){this.open()?this.#d():this.#l()}#d(){this.#o||(this.#o=this.#i.listen(this.#r,"click",()=>{this.open.set(!1)}))}#l(){this.#o&&(this.#o(),this.#o=null)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=$({type:e,selectors:[["eco-fab-speed-dial"]],contentQueries:function(t,r,o){t&1&&$o(o,r.childActions,er,5),t&2&&qa()},hostVars:2,hostBindings:function(t,r){t&1&&M("click",function(){return r.onClick()}),t&2&&j("eco-opened",r.open())},inputs:{openInput:[1,"open","openInput"],direction:[1,"direction"]},outputs:{openChange:"openChange"},ngContentSelectors:RC,decls:3,vars:0,consts:[[1,"eco-fab-speed-dial-container"]],template:function(t,r){t&1&&(ee(kC),ke(0,"div",0),R(1),R(2,1),Re())},styles:[`eco-fab-speed-dial{display:inline-block;z-index:500}eco-fab-speed-dial.eco-opened .eco-fab-speed-dial-container eco-fab-speed-dial-trigger.eco-spin .spin180{transform:rotate(180deg)}eco-fab-speed-dial.eco-opened .eco-fab-speed-dial-container eco-fab-speed-dial-trigger.eco-spin .spin360{transform:rotate(360deg)}eco-fab-speed-dial .eco-fab-speed-dial-container{position:relative;display:flex;align-items:center;z-index:20}eco-fab-speed-dial .eco-fab-speed-dial-container eco-fab-speed-dial-trigger{pointer-events:auto;z-index:24}eco-fab-speed-dial .eco-fab-speed-dial-container eco-fab-speed-dial-trigger.eco-spin .spin180,eco-fab-speed-dial .eco-fab-speed-dial-container eco-fab-speed-dial-trigger.eco-spin .spin360{transition:all .6s cubic-bezier(.4,0,.2,1)}eco-fab-speed-dial .eco-fab-speed-dial-container eco-fab-speed-dial-actions{display:flex;position:absolute;height:0;width:0}eco-fab-speed-dial .eco-fab-speed-dial-container eco-fab-speed-dial-actions .eco-fab-action-item{transform:scale(0);transition:all .3s cubic-bezier(.55,0,.55,.2);transition-duration:.14286s}eco-fab-speed-dial.eco-down eco-fab-speed-dial-actions{bottom:2px;left:7px}eco-fab-speed-dial.eco-down .eco-fab-speed-dial-container{flex-direction:column}eco-fab-speed-dial.eco-down .eco-fab-speed-dial-container eco-fab-speed-dial-trigger{order:1}eco-fab-speed-dial.eco-down .eco-fab-speed-dial-container eco-fab-speed-dial-actions{flex-direction:column;order:2}eco-fab-speed-dial.eco-down .eco-fab-speed-dial-container eco-fab-speed-dial-actions .eco-fab-action-item{margin-top:10px}eco-fab-speed-dial.eco-up eco-fab-speed-dial-actions{top:2px;left:7px}eco-fab-speed-dial.eco-up .eco-fab-speed-dial-container{flex-direction:column}eco-fab-speed-dial.eco-up .eco-fab-speed-dial-container eco-fab-speed-dial-trigger{order:2}eco-fab-speed-dial.eco-up .eco-fab-speed-dial-container eco-fab-speed-dial-actions{flex-direction:column-reverse;order:1}eco-fab-speed-dial.eco-up .eco-fab-speed-dial-container eco-fab-speed-dial-actions .eco-fab-action-item{margin-bottom:10px}eco-fab-speed-dial.eco-left eco-fab-speed-dial-actions{top:7px;left:2px}eco-fab-speed-dial.eco-left .eco-fab-speed-dial-container{flex-direction:row}eco-fab-speed-dial.eco-left .eco-fab-speed-dial-container eco-fab-speed-dial-trigger{order:2}eco-fab-speed-dial.eco-left .eco-fab-speed-dial-container eco-fab-speed-dial-actions{flex-direction:row-reverse;order:1}eco-fab-speed-dial.eco-left .eco-fab-speed-dial-container eco-fab-speed-dial-actions .eco-fab-action-item{margin-right:10px}eco-fab-speed-dial.eco-right eco-fab-speed-dial-actions{top:7px;right:2px}eco-fab-speed-dial.eco-right .eco-fab-speed-dial-container{flex-direction:row}eco-fab-speed-dial.eco-right .eco-fab-speed-dial-container eco-fab-speed-dial-trigger{order:1}eco-fab-speed-dial.eco-right .eco-fab-speed-dial-container eco-fab-speed-dial-actions{flex-direction:row;order:2}eco-fab-speed-dial.eco-right .eco-fab-speed-dial-container eco-fab-speed-dial-actions .eco-fab-action-item{margin-left:10px}
`],encapsulation:2})},ai=class e{#e=m(tr);spin=Zn(!1);onClick(n){this.#e.toggle(),n.stopPropagation()}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=$({type:e,selectors:[["eco-fab-speed-dial-trigger"]],hostVars:2,hostBindings:function(t,r){t&1&&M("click",function(i){return r.onClick(i)}),t&2&&j("eco-spin",r.spin())},inputs:{spin:[1,"spin"]},ngContentSelectors:PC,decls:1,vars:0,template:function(t,r){t&1&&(ee(OC),R(0))},encapsulation:2})};function Og(e){return Error(`Unable to find icon with the name "${e}"`)}function LC(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function Pg(e){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${e}".`)}function Fg(e){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${e}".`)}var Ut=class{url;svgText;options;svgElement=null;constructor(n,t,r){this.url=n,this.svgText=t,this.options=r}},Vg=(()=>{class e{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(t,r,o,i){this._httpClient=t,this._sanitizer=r,this._errorHandler=i,this._document=o}addSvgIcon(t,r,o){return this.addSvgIconInNamespace("",t,r,o)}addSvgIconLiteral(t,r,o){return this.addSvgIconLiteralInNamespace("",t,r,o)}addSvgIconInNamespace(t,r,o,i){return this._addSvgIconConfig(t,r,new Ut(o,null,i))}addSvgIconResolver(t){return this._resolvers.push(t),this}addSvgIconLiteralInNamespace(t,r,o,i){let a=this._sanitizer.sanitize(Me.HTML,o);if(!a)throw Fg(o);let s=$r(a);return this._addSvgIconConfig(t,r,new Ut("",s,i))}addSvgIconSet(t,r){return this.addSvgIconSetInNamespace("",t,r)}addSvgIconSetLiteral(t,r){return this.addSvgIconSetLiteralInNamespace("",t,r)}addSvgIconSetInNamespace(t,r,o){return this._addSvgIconSetConfig(t,new Ut(r,null,o))}addSvgIconSetLiteralInNamespace(t,r,o){let i=this._sanitizer.sanitize(Me.HTML,r);if(!i)throw Fg(r);let a=$r(i);return this._addSvgIconSetConfig(t,new Ut("",a,o))}registerFontClassAlias(t,r=t){return this._fontCssClassesByAlias.set(t,r),this}classNameForFontAlias(t){return this._fontCssClassesByAlias.get(t)||t}setDefaultFontSetClass(...t){return this._defaultFontSetClass=t,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=jC(this._document),this._defaultFontSetClass}getSvgIconFromUrl(t){let r=this._sanitizer.sanitize(Me.RESOURCE_URL,t);if(!r)throw Pg(t);let o=this._cachedIconsByUrl.get(r);return o?Qe(us(o)):this._loadSvgIconFromConfig(new Ut(t,null)).pipe(fo(i=>this._cachedIconsByUrl.set(r,i)),ce(i=>us(i)))}getNamedSvgIcon(t,r=""){let o=Lg(r,t),i=this._svgIconConfigs.get(o);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(r,t),i)return this._svgIconConfigs.set(o,i),this._getSvgFromConfig(i);let a=this._iconSetConfigs.get(r);return a?this._getSvgFromIconSetConfigs(t,a):Us(Og(o))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(t){return t.svgText?Qe(us(this._svgElementFromConfig(t))):this._loadSvgIconFromConfig(t).pipe(ce(r=>us(r)))}_getSvgFromIconSetConfigs(t,r){let o=this._extractIconWithNameFromAnySet(t,r);if(o)return Qe(o);let i=r.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(Oi(s=>{let l=`Loading icon set URL: ${this._sanitizer.sanitize(Me.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(l)),Qe(null)})));return _n(i).pipe(ce(()=>{let a=this._extractIconWithNameFromAnySet(t,r);if(!a)throw Og(t);return a}))}_extractIconWithNameFromAnySet(t,r){for(let o=r.length-1;o>=0;o--){let i=r[o];if(i.svgText&&i.svgText.toString().indexOf(t)>-1){let a=this._svgElementFromConfig(i),s=this._extractSvgIconFromSet(a,t,i.options);if(s)return s}}return null}_loadSvgIconFromConfig(t){return this._fetchIcon(t).pipe(fo(r=>t.svgText=r),ce(()=>this._svgElementFromConfig(t)))}_loadSvgIconSetFromConfig(t){return t.svgText?Qe(null):this._fetchIcon(t).pipe(fo(r=>t.svgText=r))}_extractSvgIconFromSet(t,r,o){let i=t.querySelector(`[id="${r}"]`);if(!i)return null;let a=i.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,o);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),o);let s=this._svgElementFromString($r("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,o)}_svgElementFromString(t){let r=this._document.createElement("DIV");r.innerHTML=t;let o=r.querySelector("svg");if(!o)throw Error("<svg> tag not found");return o}_toSvgElement(t){let r=this._svgElementFromString($r("<svg></svg>")),o=t.attributes;for(let i=0;i<o.length;i++){let{name:a,value:s}=o[i],c=a.toLowerCase();c!=="id"&&!c.startsWith("on")&&r.setAttribute(a,s)}for(let i=0;i<t.childNodes.length;i++)t.childNodes[i].nodeType===this._document.ELEMENT_NODE&&r.appendChild(t.childNodes[i].cloneNode(!0));return r}_setSvgAttributes(t,r){return t.setAttribute("fit",""),t.setAttribute("height","100%"),t.setAttribute("width","100%"),t.setAttribute("preserveAspectRatio","xMidYMid meet"),t.setAttribute("focusable","false"),r&&r.viewBox&&t.setAttribute("viewBox",r.viewBox),t}_fetchIcon(t){let{url:r,options:o}=t,i=o?.withCredentials??!1;if(!this._httpClient)throw LC();if(r==null)throw Error(`Cannot fetch icon from URL "${r}".`);let a=this._sanitizer.sanitize(Me.RESOURCE_URL,r);if(!a)throw Pg(r);let s=this._inProgressUrlFetches.get(a);if(s)return s;let c=this._httpClient.get(a,{responseType:"text",withCredentials:i}).pipe(ce(l=>$r(l)),uo(()=>this._inProgressUrlFetches.delete(a)),Ws());return this._inProgressUrlFetches.set(a,c),c}_addSvgIconConfig(t,r,o){return this._svgIconConfigs.set(Lg(t,r),o),this}_addSvgIconSetConfig(t,r){let o=this._iconSetConfigs.get(t);return o?o.push(r):this._iconSetConfigs.set(t,[r]),this}_svgElementFromConfig(t){if(!t.svgElement){let r=this._svgElementFromString(t.svgText);this._setSvgAttributes(r,t.options),t.svgElement=r}return t.svgElement}_getIconConfigFromResolvers(t,r){for(let o=0;o<this._resolvers.length;o++){let i=this._resolvers[o](r,t);if(i)return VC(i)?new Ut(i.url,null,i.options):new Ut(i,null)}}static \u0275fac=function(r){return new(r||e)(x(Fd,8),x(Ld),x(V,8),x(Se))};static \u0275prov=L({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function us(e){return e.cloneNode(!0)}function Lg(e,n){return e+":"+n}function VC(e){return!!(e.url&&e.options)}function jC(e){let n=null,t=!1;return e.fonts&&typeof e.fonts.forEach=="function"&&e.fonts.forEach(r=>{let o=r.family.replace(/['"]/g,"").trim().toLowerCase();(o==="material icons"||o.startsWith("material icons "))&&(t=!0),o.startsWith("material symbols rounded")?n="rounded":o.startsWith("material symbols sharp")?n="sharp":o.startsWith("material symbols")&&(n="outlined")}),[n&&!t?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var BC=new g("MAT_ICON_DEFAULT_OPTIONS"),HC=new g("mat-icon-location",{providedIn:"root",factory:()=>{let e=m(V),n=e?e.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),Bg=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],UC=Bg.map(e=>`[${e}]`).join(", "),$C=/^url\(['"]?#(.*?)['"]?\)$/;function jg(e){return e.replace(/[\\']/g,"\\$&")}var Xd=(()=>{class e{_elementRef=m(q);_iconRegistry=m(Vg);_location=m(HC);_errorHandler=m(Se);_defaultColor;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(t){t!==this._svgIcon&&(t?this._updateSvgIcon(t):this._svgIcon&&this._clearSvgElement(),this._svgIcon=t)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(t){let r=this._cleanupFontValue(t);r!==this._fontSet&&(this._fontSet=r,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(t){let r=this._cleanupFontValue(t);r!==this._fontIcon&&(this._fontIcon=r,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=fe.EMPTY;constructor(){let t=m(new sn("aria-hidden"),{optional:!0}),r=m(BC,{optional:!0});r&&(r.color&&(this.color=this._defaultColor=r.color),r.fontSet&&(this.fontSet=r.fontSet)),t||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(t){if(!t)return["",""];let r=t.split(":");switch(r.length){case 1:return["",r[0]];case 2:return r;default:throw Error(`Invalid icon name: "${t}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let t=this._elementsWithExternalReferences;if(t&&t.size){let r=this._location.getPathname();r!==this._previousPath&&(this._previousPath=r,this._prependPathToReferences(r))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(t){this._clearSvgElement();let r=this._location.getPathname();this._previousPath=r,this._cacheChildrenWithExternalReferences(t),this._prependPathToReferences(r),this._elementRef.nativeElement.appendChild(t)}_clearSvgElement(){let t=this._elementRef.nativeElement,r=t.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();r--;){let o=t.childNodes[r];(o.nodeType!==1||o.nodeName.toLowerCase()==="svg")&&o.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let t=this._elementRef.nativeElement,r=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(o=>o.length>0);this._previousFontSetClass.forEach(o=>t.classList.remove(o)),r.forEach(o=>t.classList.add(o)),this._previousFontSetClass=r,this.fontIcon!==this._previousFontIconClass&&!r.includes("mat-ligature-font")&&(this._previousFontIconClass&&t.classList.remove(this._previousFontIconClass),this.fontIcon&&t.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(t){return typeof t=="string"?t.trim().split(" ")[0]:t}_prependPathToReferences(t){let r=this._elementsWithExternalReferences,o=t.startsWith("//")?`/.${t}`:t,i=jg(o);r&&r.forEach((a,s)=>{a.forEach(c=>{let l=jg(c.value);s.setAttribute(c.name,`url('${i}#${l}')`)})})}_cacheChildrenWithExternalReferences(t){let r=t.querySelectorAll(UC),o=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let i=0;i<r.length;i++)Bg.forEach(a=>{let s=r[i],c=s.getAttribute(a),l=c?c.match($C):null;if(l){let d=o.get(s);d||(d=[],o.set(s,d)),d.push({name:a,value:l[1]})}})}_updateSvgIcon(t){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),t){let[r,o]=this._splitIconName(t);r&&(this._svgNamespace=r),o&&(this._svgName=o),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(o,r).pipe(lo(1)).subscribe(i=>this._setSvgElement(i),i=>{let a=`Error retrieving icon ${r}:${o}! ${i.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){return $({type:e,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(o,i){o&2&&(xe("data-mat-icon-type",i._usingFontIcon()?"font":"svg")("data-mat-icon-name",i._svgName||i.fontIcon)("data-mat-icon-namespace",i._svgNamespace||i.fontSet)("fontIcon",i._usingFontIcon()?i.fontIcon:null),Lt(i.color?"mat-"+i.color:""),j("mat-icon-inline",i.inline)("mat-icon-no-color",i.color!=="primary"&&i.color!=="accent"&&i.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",U],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(o,i){o&1&&(ee(),R(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return e})();var Hg=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[Ze]})}return e})();var Qg=(()=>{class e{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,r){this._renderer=t,this._elementRef=r}setProperty(t,r){this._renderer.setProperty(this._elementRef.nativeElement,t,r)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty("disabled",t)}static \u0275fac=function(r){return new(r||e)(he(Ae),he(q))};static \u0275dir=ne({type:e})}return e})(),GC=(()=>{class e extends Qg{static \u0275fac=(()=>{let t;return function(o){return(t||(t=Va(e)))(o||e)}})();static \u0275dir=ne({type:e,features:[Ve]})}return e})(),Yr=new g("");var WC={provide:Yr,useExisting:He(()=>Xg),multi:!0};function qC(){let e=Ge()?Ge().getUserAgent():"";return/android (\d+)/.test(e.toLowerCase())}var ZC=new g(""),Xg=(()=>{class e extends Qg{_compositionMode;_composing=!1;constructor(t,r,o){super(t,r),this._compositionMode=o,this._compositionMode==null&&(this._compositionMode=!qC())}writeValue(t){let r=t??"";this.setProperty("value",r)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static \u0275fac=function(r){return new(r||e)(he(Ae),he(q),he(ZC,8))};static \u0275dir=ne({type:e,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(r,o){r&1&&M("input",function(a){return o._handleInput(a.target.value)})("blur",function(){return o.onTouched()})("compositionstart",function(){return o._compositionStart()})("compositionend",function(a){return o._compositionEnd(a.target.value)})},standalone:!1,features:[mt([WC]),Ve]})}return e})();function ou(e){return e==null||iu(e)===0}function iu(e){return e==null?null:Array.isArray(e)||typeof e=="string"?e.length:e instanceof Set?e.size:null}var vs=new g(""),YC=new g(""),QC=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Kd=class{static min(n){return XC(n)}static max(n){return KC(n)}static required(n){return Kg(n)}static requiredTrue(n){return JC(n)}static email(n){return eS(n)}static minLength(n){return tS(n)}static maxLength(n){return nS(n)}static pattern(n){return rS(n)}static nullValidator(n){return ms()}static compose(n){return ob(n)}static composeAsync(n){return ab(n)}};function XC(e){return n=>{if(n.value==null||e==null)return null;let t=parseFloat(n.value);return!isNaN(t)&&t<e?{min:{min:e,actual:n.value}}:null}}function KC(e){return n=>{if(n.value==null||e==null)return null;let t=parseFloat(n.value);return!isNaN(t)&&t>e?{max:{max:e,actual:n.value}}:null}}function Kg(e){return ou(e.value)?{required:!0}:null}function JC(e){return e.value===!0?null:{required:!0}}function eS(e){return ou(e.value)||QC.test(e.value)?null:{email:!0}}function tS(e){return n=>{let t=n.value?.length??iu(n.value);return t===null||t===0?null:t<e?{minlength:{requiredLength:e,actualLength:t}}:null}}function nS(e){return n=>{let t=n.value?.length??iu(n.value);return t!==null&&t>e?{maxlength:{requiredLength:e,actualLength:t}}:null}}function rS(e){if(!e)return ms;let n,t;return typeof e=="string"?(t="",e.charAt(0)!=="^"&&(t+="^"),t+=e,e.charAt(e.length-1)!=="$"&&(t+="$"),n=new RegExp(t)):(t=e.toString(),n=e),r=>{if(ou(r.value))return null;let o=r.value;return n.test(o)?null:{pattern:{requiredPattern:t,actualValue:o}}}}function ms(e){return null}function Jg(e){return e!=null}function eb(e){return Lr(e)?ao(e):e}function tb(e){let n={};return e.forEach(t=>{n=t!=null?E(E({},n),t):n}),Object.keys(n).length===0?null:n}function nb(e,n){return n.map(t=>t(e))}function oS(e){return!e.validate}function rb(e){return e.map(n=>oS(n)?n:t=>n.validate(t))}function ob(e){if(!e)return null;let n=e.filter(Jg);return n.length==0?null:function(t){return tb(nb(t,n))}}function ib(e){return e!=null?ob(rb(e)):null}function ab(e){if(!e)return null;let n=e.filter(Jg);return n.length==0?null:function(t){let r=nb(t,n).map(eb);return _n(r).pipe(ce(tb))}}function sb(e){return e!=null?ab(rb(e)):null}function Ug(e,n){return e===null?[n]:Array.isArray(e)?[...e,n]:[e,n]}function iS(e){return e._rawValidators}function aS(e){return e._rawAsyncValidators}function Jd(e){return e?Array.isArray(e)?e:[e]:[]}function ps(e,n){return Array.isArray(e)?e.includes(n):e===n}function $g(e,n){let t=Jd(n);return Jd(e).forEach(o=>{ps(t,o)||t.push(o)}),t}function zg(e,n){return Jd(n).filter(t=>!ps(e,t))}var hs=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=ib(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=sb(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,t){return this.control?this.control.hasError(n,t):!1}getError(n,t){return this.control?this.control.getError(n,t):null}},eu=class extends hs{name;get formDirective(){return null}get path(){return null}};var si="VALID",fs="INVALID",Wr="PENDING",ci="DISABLED",nr=class{},gs=class extends nr{value;source;constructor(n,t){super(),this.value=n,this.source=t}},li=class extends nr{pristine;source;constructor(n,t){super(),this.pristine=n,this.source=t}},di=class extends nr{touched;source;constructor(n,t){super(),this.touched=n,this.source=t}},qr=class extends nr{status;source;constructor(n,t){super(),this.status=n,this.source=t}};var bs=class extends nr{source;constructor(n){super(),this.source=n}};function sS(e){return(ys(e)?e.validators:e)||null}function cS(e){return Array.isArray(e)?ib(e):e||null}function lS(e,n){return(ys(n)?n.asyncValidators:e)||null}function dS(e){return Array.isArray(e)?sb(e):e||null}function ys(e){return e!=null&&!Array.isArray(e)&&typeof e=="object"}var uS=Symbol();var tu=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=ye(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,t){this[uS]=!0,this._assignValidators(n),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return _e(this.statusReactive)}set status(n){_e(()=>this.statusReactive.set(n))}_status=pt(()=>this.statusReactive());statusReactive=ye(void 0);get valid(){return this.status===si}get invalid(){return this.status===fs}get pending(){return this.status===Wr}get disabled(){return this.status===ci}get enabled(){return this.status!==ci}get errors(){return _e(this.errorsReactive)}set errors(n){_e(()=>this.errorsReactive.set(n))}_errors=pt(()=>this.errorsReactive());errorsReactive=ye(null);get pristine(){return _e(this.pristineReactive)}set pristine(n){_e(()=>this.pristineReactive.set(n))}_pristine=pt(()=>this.pristineReactive());pristineReactive=ye(!0);get dirty(){return!this.pristine}get touched(){return _e(this.touchedReactive)}set touched(n){_e(()=>this.touchedReactive.set(n))}_touched=pt(()=>this.touchedReactive());touchedReactive=ye(!1);get untouched(){return!this.touched}_events=new me;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators($g(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators($g(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(zg(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(zg(n,this._rawAsyncValidators))}hasValidator(n){return ps(this._rawValidators,n)}hasAsyncValidator(n){return ps(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let t=this.touched===!1;this.touched=!0;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(B(E({},n),{sourceControl:r})),t&&n.emitEvent!==!1&&this._events.next(new di(!0,r))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(n))}markAsUntouched(n={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=n.sourceControl??this;this._forEachChild(o=>{o.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:r})}),n.onlySelf||this._parent?._updateTouched(n,r),t&&n.emitEvent!==!1&&this._events.next(new di(!1,r))}markAsDirty(n={}){let t=this.pristine===!0;this.pristine=!1;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(B(E({},n),{sourceControl:r})),t&&n.emitEvent!==!1&&this._events.next(new li(!1,r))}markAsPristine(n={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=n.sourceControl??this;this._forEachChild(o=>{o.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,r),t&&n.emitEvent!==!1&&this._events.next(new li(!0,r))}markAsPending(n={}){this.status=Wr;let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new qr(this.status,t)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(B(E({},n),{sourceControl:t}))}disable(n={}){let t=this._parentMarkedDirty(n.onlySelf);this.status=ci,this.errors=null,this._forEachChild(o=>{o.disable(B(E({},n),{onlySelf:!0}))}),this._updateValue();let r=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new gs(this.value,r)),this._events.next(new qr(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(B(E({},n),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(o=>o(!0))}enable(n={}){let t=this._parentMarkedDirty(n.onlySelf);this.status=si,this._forEachChild(r=>{r.enable(B(E({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(B(E({},n),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(n,t){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===si||this.status===Wr)&&this._runAsyncValidator(r,n.emitEvent)}let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new gs(this.value,t)),this._events.next(new qr(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(B(E({},n),{sourceControl:t}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?ci:si}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,t){if(this.asyncValidator){this.status=Wr,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:n!==!1};let r=eb(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(o=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(o,{emitEvent:t,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,t={}){this.errors=n,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(n){let t=n;return t==null||(Array.isArray(t)||(t=t.split(".")),t.length===0)?null:t.reduce((r,o)=>r&&r._find(o),this)}getError(n,t){let r=t?this.get(t):this;return r?.errors?r.errors[n]:null}hasError(n,t){return!!this.getError(n,t)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,t,r){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||r)&&this._events.next(new qr(this.status,t)),this._parent&&this._parent._updateControlsErrors(n,t,r)}_initObservables(){this.valueChanges=new le,this.statusChanges=new le}_calculateStatus(){return this._allControlsDisabled()?ci:this.errors?fs:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Wr)?Wr:this._anyControlsHaveStatus(fs)?fs:si}_anyControlsHaveStatus(n){return this._anyControls(t=>t.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,t){let r=!this._anyControlsDirty(),o=this.pristine!==r;this.pristine=r,n.onlySelf||this._parent?._updatePristine(n,t),o&&this._events.next(new li(this.pristine,t))}_updateTouched(n={},t){this.touched=this._anyControlsTouched(),this._events.next(new di(this.touched,t)),n.onlySelf||this._parent?._updateTouched(n,t)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){ys(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=cS(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=dS(this._rawAsyncValidators)}_updateHasRequiredValidator(){_e(()=>this._hasRequired.set(this.hasValidator(Kd.required)))}};function fS(e){return e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA"}function mS(e,n,t,r){switch(t){case"name":e.setAttribute(n,t,r);break;case"disabled":case"readonly":case"required":r?e.setAttribute(n,t,""):e.removeAttribute(n,t);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?e.setAttribute(n,t,r.toString()):e.removeAttribute(n,t);break}}var nu=class{kind;context;control;message;constructor({kind:n,context:t,control:r}){this.kind=n,this.context=t,this.control=r}},pS=new g(""),cb=new g("",{factory:()=>au}),au="always";function hS(e,n){return[...n.path,e]}function Gg(e,n,t=au){lb(e,n),n.valueAccessor.writeValue(e.value),(e.disabled||t==="always")&&n.valueAccessor.setDisabledState?.(e.disabled),bS(e,n),yS(e,n),vS(e,n),gS(e,n)}function Wg(e,n){e.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(n)})}function gS(e,n){if(n.valueAccessor.setDisabledState){let t=r=>{n.valueAccessor.setDisabledState(r)};e.registerOnDisabledChange(t),n._registerOnDestroy(()=>{e._unregisterOnDisabledChange(t)})}}function lb(e,n){let t=iS(e);n.validator!==null?e.setValidators(Ug(t,n.validator)):typeof t=="function"&&e.setValidators([t]);let r=aS(e);n.asyncValidator!==null?e.setAsyncValidators(Ug(r,n.asyncValidator)):typeof r=="function"&&e.setAsyncValidators([r]);let o=()=>e.updateValueAndValidity();Wg(n._rawValidators,o),Wg(n._rawAsyncValidators,o)}function bS(e,n){n.valueAccessor.registerOnChange(t=>{e._pendingValue=t,e._pendingChange=!0,e._pendingDirty=!0,e.updateOn==="change"&&db(e,n)})}function vS(e,n){n.valueAccessor.registerOnTouched(()=>{e._pendingTouched=!0,e.updateOn==="blur"&&e._pendingChange&&db(e,n),e.updateOn!=="submit"&&e.markAsTouched()})}function db(e,n){e._pendingDirty&&e.markAsDirty(),e.setValue(e._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(e._pendingValue),e._pendingChange=!1}function yS(e,n){let t=(r,o)=>{n.valueAccessor.writeValue(r),o&&n.viewToModelUpdate(r)};e.registerOnChange(t),n._registerOnDestroy(()=>{e._unregisterOnChange(t)})}function _S(e,n){if(!Object.hasOwn(e,"model"))return!1;let t=e.model;return t.isFirstChange()?!0:!Object.is(n,t.currentValue)}function wS(e){return Object.getPrototypeOf(e.constructor)===GC}function ES(e,n){if(!n)return null;Array.isArray(n);let t,r,o;return n.forEach(i=>{i.constructor===Xg?t=i:wS(i)?r=i:o=i}),o||r||t||null}var IS=(()=>{class e{_validator=ms;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=ye(void 0);ngOnChanges(t){if(this.inputName in t){let r=this.normalizeInput(t[this.inputName].currentValue),o=this.enabled(r);this.enabledReactive.set(o),this._validator=o?this.createValidator(r):ms,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,features:[Pr]})}return e})();var CS={provide:vs,useExisting:He(()=>ub),multi:!0};var ub=(()=>{class e extends IS{required;inputName="required";normalizeInput=U;createValidator=t=>Kg;enabled(t){return t}static \u0275fac=(()=>{let t;return function(o){return(t||(t=Va(e)))(o||e)}})();static \u0275dir=ne({type:e,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(r,o){r&2&&xe("required",o._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[mt([CS]),Ve]})}return e})();var SS={provide:pS,useFactory:()=>{let e=m(Zr,{self:!0});return{setParseErrors:n=>{e.setParseErrorSource(n)},set onReset(n){e.onReset=n}}}},Zr=class extends hs{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.subscribeToReset(this.control)}subscribeToReset(n){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,n&&this.userOnReset&&(this.resetSubscription=n.events.subscribe(t=>{if(!(t instanceof bs)||this.control!==n)return;let r=n.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(n),this.customControlBindings.value=r,this.customControlHost.setCustomControlModelInput(r)),this.userOnReset?.(r)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=ES(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(n,t,r){if(super(),this.injector=n,this.renderer=t,this.rawValueAccessors=r,r?.length)try{this.valueAccessor=this.selectedValueAccessor}catch{}this.injector?.get(ge)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.control,t=this.injector?.get(Vt);if(!n||!t)return;lb(n,this);let r=t.markForCheck.bind(t);if(this.subscription=new fe,this.subscription.add(()=>this.discardPendingCustomValue(n)),typeof n.registerOnChange=="function"){let o=(i,a)=>{this.discardPendingCustomValue(n),a&&this.viewToModelUpdate(i),r()};n.registerOnChange(o),this.subscription.add(()=>n._unregisterOnChange(o))}this.subscription.add(n.valueChanges.subscribe(r)),this.subscription.add(n.statusChanges.subscribe(r)),this.subscribeToReset(n),this.parseErrorsValidator&&n.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,this.customControlHost=n,this.valueAccessor=null,this._selectedValueAccessor=null,n.listenToCustomControlModel(o=>{let i=this.control;i&&(i._pendingValue=o,i._pendingChange=!0,i._pendingDirty=!0,this.pendingCustomValue=o,this.hasPendingCustomValue=!0,i.updateOn==="change"&&this.updateControlFromCustom(i))}),n.listenToCustomControlOutput("touch",()=>{let o=this.control;o&&(o._pendingTouched=!0,o.updateOn==="blur"&&o._pendingChange&&this.updateControlFromCustom(o),o.updateOn!=="submit"&&o.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=fS(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(o=>o instanceof ub))}updateControlFromCustom(n){let t=n._pendingValue;n._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),n._pendingDirty&&n.markAsDirty(),n.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(n.value)}discardPendingCustomValue(n){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),n._pendingValue=n.value,n._pendingChange=!1,n._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(n){if(!this.isCustomControlBased)return;let t=this.control,r=this.customControlBindings;if(!t||!r)return;this.hasPendingCustomValue&&!t._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),t._status(),t._errors(),Object.is(r.value,t.value)||(this.discardPendingCustomValue(t),r.value=t.value,n.setCustomControlModelInput(t.value)),this.bindControlProperty(n,r,"touched",t.touched),this.bindControlProperty(n,r,"dirty",t.dirty),this.bindControlProperty(n,r,"valid",t.valid),this.bindControlProperty(n,r,"invalid",t.invalid),this.bindControlProperty(n,r,"pending",t.pending),this.bindControlProperty(n,r,"disabled",t.disabled);let o=this.requiredValidatorViaDi;if(o){let a=this.isRequired;n.setInputOnDirectives("required",a,(s,c)=>c!==o&&s!==a)}else this.bindControlProperty(n,r,"required",this.isRequired);let i=t.errors;if(r.errors!==i){r.errors=i;let a=this._convertErrors(i);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(n,t,r,o){if(t[r]===o)return;t[r]=o;let i=n.setInputOnDirectives(r,o);this.isNativeFormElement&&!i&&(r==="disabled"||r==="required")&&this.renderer&&mS(this.renderer,n.nativeElement,r,o)}_convertErrors(n){if(n===null)return[];let t=this.control;return Object.entries(n).map(([r,o])=>new nu({context:o,kind:r,control:t}))}setParseErrorSource(n){if(n===void 0)return;let t=null,r=pt(()=>{let o=n();return o.length===0?null:o.reduce((i,a)=>(i[a.kind]=a,i),{})});this.parseErrorsValidator=()=>(t=_e(r),t),Mt(()=>{let o=r();o!==t&&(t=o,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Vt)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},ru=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var fb=(()=>{class e extends ru{constructor(t){super(t)}static \u0275fac=function(r){return new(r||e)(he(Zr,2))};static \u0275dir=ne({type:e,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(r,o){r&2&&j("ng-untouched",o.isUntouched)("ng-touched",o.isTouched)("ng-pristine",o.isPristine)("ng-dirty",o.isDirty)("ng-valid",o.isValid)("ng-invalid",o.isInvalid)("ng-pending",o.isPending)},standalone:!1,features:[Ve]})}return e})();function qg(e,n){let t=e.indexOf(n);t>-1&&e.splice(t,1)}function Zg(e){return typeof e=="object"&&e!==null&&Object.keys(e).length===2&&"value"in e&&"disabled"in e}var DS=class extends tu{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,t,r){super(sS(t),lS(r,t)),this._applyFormState(n),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),ys(t)&&(t.nonNullable||t.initialValueIsDefault)&&(Zg(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,t={}){_e(()=>{this.value=this._pendingValue=n,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(n,t={}){this.setValue(n,t)}reset(n=this.defaultValue,t={}){this._applyFormState(n),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new bs(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){qg(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){qg(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){Zg(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var NS={provide:Zr,useExisting:He(()=>su)},Yg=Promise.resolve(),su=(()=>{class e extends Zr{_changeDetectorRef;callSetDisabledState;control=new DS;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new le;constructor(t,r,o,i,a,s,c,l){super(c,l,i),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=t,this._setValidators(r),this._setAsyncValidators(o)}ngOnChanges(t){if(this._registered,this._checkForErrors(),!this._registered||"name"in t){if(this._registered&&(this._checkName(),this.formDirective)){let r=t.name.previousValue;this.formDirective.removeControl({name:r,path:this._getPath(r)})}this._setUpControl()}"isDisabled"in t&&this._updateDisabled(t),_S(t,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(t){super.ngControlCreate(t)}\u0275ngControlUpdate(t){super.ngControlUpdate(t)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Gg(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(t){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Gg(this.control,this,t))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(t){Yg.then(()=>{this.control.setValue(t,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(t){let r=t.isDisabled.currentValue,o=r!==0&&U(r);Yg.then(()=>{o&&!this.control.disabled?this.control.disable():!o&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(t){return this._parent?hS(t,this._parent):[t]}static \u0275fac=function(r){return new(r||e)(he(eu,9),he(vs,10),he(YC,10),he(Yr,10),he(Vt,8),he(cb,8),he(Q,8),he(Ae,8))};static \u0275dir=ne({type:e,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[mt([NS,SS]),Ve,Pr,dd(null)]})}return e})();var MS=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({})}return e})();var mb=(()=>{class e{static withConfig(t){return{ngModule:e,providers:[{provide:cb,useValue:t.callSetDisabledState??au}]}}static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[MS]})}return e})();var pb=new g("");var _s=(()=>{class e{labelPosition="after";static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){return $({type:e,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(o,i){o&2&&j("mdc-form-field--align-end",i.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(o,i){o&1&&(ee(),R(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return e})();var TS=new g("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),ws=class{source;checked;constructor(n,t){this.source=n,this.checked=t}},cu=(()=>{class e{_elementRef=m(q);_focusMonitor=m(Kn);_changeDetectorRef=m(Vt);defaults=m(TS);_injector=m(Q);_signalFormField=null;_onChange=t=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(t){return new ws(this,t)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=ht();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(t){this._checked=t,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new le;toggleChange=new le;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){m(Ht).load(zr);let t=m(new sn("tabindex"),{optional:!0}),r=this.defaults;this.tabIndex=t==null?0:parseInt(t)||0,this.color=r.color||"accent",this.id=this._uniqueId=m(ln).getId("mat-mdc-slide-toggle-"),this.hideIcon=r.hideIcon??!1,this.disabledInteractive=r.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngOnInit(){this._signalFormField=this._injector.get(pb,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{t==="keyboard"||t==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):t||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(t){t.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(t){this.checked=!!t}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorOnChange=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new ws(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=["switch"],r=["*"];function o(i,a){i&1&&(b(0,"span",11),aa(),b(1,"svg",13),N(2,"path",14),v(),b(3,"svg",15),N(4,"path",16),v()())}return $({type:e,selectors:[["mat-slide-toggle"]],viewQuery:function(a,s){if(a&1&&jr(t,5),a&2){let c;Pt(c=Ft())&&(s._switchElement=c.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:15,hostBindings:function(a,s){a&2&&(Wa("id",s.id),xe("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),Lt(s.color?"mat-"+s.color:""),j("mat-mdc-slide-toggle-focused",s._focused)("mat-mdc-slide-toggle-checked",s.checked)("mat-slide-toggle-full-width",s.fullWidth)("_mat-animation-noopable",s._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",U],color:"color",disabled:[2,"disabled","disabled",U],fullWidth:[2,"fullWidth","fullWidth",U],disableRipple:[2,"disableRipple","disableRipple",U],tabIndex:[2,"tabIndex","tabIndex",i=>i==null?0:Yn(i)],checked:[2,"checked","checked",U],hideIcon:[2,"hideIcon","hideIcon",U],disabledInteractive:[2,"disabledInteractive","disabledInteractive",U]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[mt([{provide:Yr,useExisting:He(()=>e),multi:!0},{provide:vs,useExisting:e,multi:!0}]),Pr],ngContentSelectors:r,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(a,s){if(a&1&&(ee(),b(0,"div",1)(1,"button",2,0),M("click",function(){return s._handleClick()}),N(3,"div",3)(4,"span",4),b(5,"span",5)(6,"span",6)(7,"span",7),N(8,"span",8),v(),b(9,"span",9),N(10,"span",10),v(),lt(11,o,5,0,"span",11),v()()(),b(12,"label",12),M("click",function(l){return l.stopPropagation()}),R(13),v()()),a&2){let c=ft(2);ue("labelPosition",s.labelPosition),Z(),j("mdc-switch--selected",s.checked)("mdc-switch--unselected",!s.checked)("mdc-switch--checked",s.checked)("mdc-switch--disabled",s.disabled)("mat-mdc-slide-toggle-disabled-interactive",s.disabledInteractive),ue("tabIndex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("disabled",s.disabled&&!s.disabledInteractive),xe("id",s.buttonId)("name",s.name)("aria-label",s.ariaLabel)("aria-labelledby",s._getAriaLabelledBy())("aria-describedby",s.ariaDescribedby)("aria-required",s.required||null)("aria-checked",s.checked)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),Z(9),ue("matRippleTrigger",c)("matRippleDisabled",s.disableRipple||s.disabled)("matRippleCentered",!0),Z(),dt(s.hideIcon?-1:11),Z(),ue("for",s.buttonId),xe("id",s._labelId)}},dependencies:[ls,_s],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return e})(),hb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[cu,Ze]})}return e})();var lu=(()=>{class e{_listeners=[];notify(t,r){for(let o of this._listeners)o(t,r)}listen(t){return this._listeners.push(t),()=>{this._listeners=this._listeners.filter(r=>t!==r)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(r){return new(r||e)};static \u0275prov=K({token:e,factory:e.\u0275fac})}return e})();var Es=class{source;value;constructor(n,t){this.source=n,this.value=t}},kS={provide:Yr,useExisting:He(()=>du),multi:!0},gb=new g("MatRadioGroup"),RS=new g("mat-radio-default-options",{providedIn:"root",factory:()=>({color:"accent",disabledInteractive:!1})}),du=(()=>{class e{_changeDetector=m(Vt);_value=null;_name=m(ln).getId("mat-radio-group-");_selected=null;_isInitialized=!1;_labelPosition="after";_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new le;_radios;color;get name(){return this._name}set name(t){this._name=t,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(t){this._labelPosition=t==="before"?"before":"after",this._markRadiosForCheck()}get value(){return this._value}set value(t){this._value!==t&&(this._value=t,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(t){this._selected=t,this.value=t?t.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markRadiosForCheck()}get required(){return this._required}set required(t){this._required=t,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(t=>t===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(t=>{t.name=this.name,t._markForCheck()})}_updateSelectedRadioFromValue(){let t=this._selected!==null&&this._selected.value===this._value;this._radios&&!t&&(this._selected=null,this._radios.forEach(r=>{r.checked=this.value===r.value,r.checked&&(this._selected=r)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Es(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(t=>t._markForCheck())}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this.onTouched=t}setDisabledState(t){this.disabled=t,this._changeDetector.markForCheck()}static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,selectors:[["mat-radio-group"]],contentQueries:function(r,o,i){if(r&1&&Vr(i,Is,5),r&2){let a;Pt(a=Ft())&&(o._radios=a)}},hostAttrs:["role","radiogroup",1,"mat-mdc-radio-group"],inputs:{color:"color",name:"name",labelPosition:"labelPosition",value:"value",selected:"selected",disabled:[2,"disabled","disabled",U],required:[2,"required","required",U],disabledInteractive:[2,"disabledInteractive","disabledInteractive",U]},outputs:{change:"change"},exportAs:["matRadioGroup"],features:[mt([kS,{provide:gb,useExisting:e}])]})}return e})(),Is=(()=>{class e{_elementRef=m(q);_changeDetector=m(Vt);_focusMonitor=m(Kn);_radioDispatcher=m(lu);_defaultOptions=m(RS,{optional:!0});_ngZone=m(W);_renderer=m(Ae);_uniqueId=m(ln).getId("mat-radio-");_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(t){this._checked!==t&&(this._checked=t,t&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!t&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),t&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(t){this._value!==t&&(this._value=t,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===t),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||"after"}set labelPosition(t){this._labelPosition=t}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(t){this._setDisabled(t)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(t){t!==this._required&&this._changeDetector.markForCheck(),this._required=t}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||"accent"}set color(t){this._color=t}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new le;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=ht();_injector=m(Q);constructor(){m(Ht).load(zr);let t=m(gb,{optional:!0}),r=m(new sn("tabindex"),{optional:!0});this.radioGroup=t,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,r&&(this.tabIndex=Yn(r,0))}focus(t,r){r?this._focusMonitor.focusVia(this._inputElement,r,t):this._inputElement.nativeElement.focus(t)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((t,r)=>{t!==this.id&&r===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{!t&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,"click",this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new Es(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(t){if(t.stopPropagation(),!this.checked&&!this.disabled){let r=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),r&&this.radioGroup._emitChangeEvent())}}_setDisabled(t){this._disabled!==t&&(this._disabled=t,this._changeDetector.markForCheck())}_onInputClick=t=>{this.disabled&&this.disabledInteractive&&t.preventDefault()};_updateTabIndex(){let t=this.radioGroup,r;if(!t||!t.selected||this.disabled?r=this.tabIndex:r=t.selected===this?this.tabIndex:-1,r!==this._previousTabIndex){let o=this._inputElement?.nativeElement;o&&(o.setAttribute("tabindex",r+""),this._previousTabIndex=r,$a(()=>{queueMicrotask(()=>{t&&t.selected&&t.selected!==this&&document.activeElement===o&&(t.selected?._inputElement.nativeElement.focus(),document.activeElement===o&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=["input"],r=["formField"];return $({type:e,selectors:[["mat-radio-button"]],viewQuery:function(a,s){if(a&1&&jr(t,5)(r,7,q),a&2){let c;Pt(c=Ft())&&(s._inputElement=c.first),Pt(c=Ft())&&(s._rippleTrigger=c.first)}},hostAttrs:[1,"mat-mdc-radio-button"],hostVars:19,hostBindings:function(a,s){a&1&&M("focus",function(){return s._inputElement.nativeElement.focus()}),a&2&&(xe("id",s.id)("tabindex",null)("aria-label",null)("aria-labelledby",null)("aria-describedby",null),j("mat-primary",s.color==="primary")("mat-accent",s.color==="accent")("mat-warn",s.color==="warn")("mat-mdc-radio-checked",s.checked)("mat-mdc-radio-disabled",s.disabled)("mat-mdc-radio-disabled-interactive",s.disabledInteractive)("_mat-animation-noopable",s._noopAnimations))},inputs:{id:"id",name:"name",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],disableRipple:[2,"disableRipple","disableRipple",U],tabIndex:[2,"tabIndex","tabIndex",i=>i==null?0:Yn(i)],checked:[2,"checked","checked",U],value:"value",labelPosition:"labelPosition",disabled:[2,"disabled","disabled",U],required:[2,"required","required",U],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",U]},outputs:{change:"change"},exportAs:["matRadioButton"],ngContentSelectors:["*"],decls:13,vars:17,consts:[["formField",""],["input",""],["mat-internal-form-field","",3,"labelPosition","for"],[1,"mdc-radio"],[1,"mat-mdc-radio-touch-target"],["type","radio","aria-invalid","false",1,"mdc-radio__native-control",3,"change","id","checked","disabled","required"],["aria-hidden","true",1,"mdc-radio__background"],[1,"mdc-radio__outer-circle"],[1,"mdc-radio__inner-circle"],["mat-ripple","","aria-hidden","true",1,"mat-radio-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-ripple-element","mat-radio-persistent-ripple"],[1,"mat-internal-form-field-label","mdc-label"]],template:function(a,s){a&1&&(ee(),b(0,"label",2,0)(2,"span",3),N(3,"span",4),b(4,"input",5,1),M("change",function(l){return s._onInputInteraction(l)}),v(),b(6,"span",6),N(7,"span",7)(8,"span",8),v(),b(9,"span",9),N(10,"span",10),v()(),b(11,"span",11),R(12),v()()),a&2&&(ue("labelPosition",s.labelPosition)("for",s.inputId),Z(2),j("mdc-radio--disabled",s.disabled),Z(2),ue("id",s.inputId)("checked",s.checked)("disabled",s.disabled&&!s.disabledInteractive)("required",s.required),xe("name",s.name)("value",s.value)("aria-label",s.ariaLabel)("aria-labelledby",s.ariaLabelledby)("aria-describedby",s.ariaDescribedby)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),Z(5),ue("matRippleTrigger",s._rippleTrigger.nativeElement)("matRippleDisabled",s._isRippleDisabled())("matRippleCentered",!0))},dependencies:[ls,_s],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return e})(),bb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[Is,Ze]})}return e})();var PS=new g("MAT_CARD_CONFIG"),vb=(()=>{class e{appearance;constructor(){let t=m(PS,{optional:!0});this.appearance=t?.appearance||"raised"}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){return $({type:e,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(o,i){o&2&&j("mat-mdc-card-outlined",i.appearance==="outlined")("mdc-card--outlined",i.appearance==="outlined")("mat-mdc-card-filled",i.appearance==="filled")("mdc-card--filled",i.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(o,i){o&1&&(ee(),R(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return e})(),yb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return e})();var _b=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return e})();var wb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=[[["","mat-card-avatar",""],["","matCardAvatar",""]],[["mat-card-title"],["mat-card-subtitle"],["","mat-card-title",""],["","mat-card-subtitle",""],["","matCardTitle",""],["","matCardSubtitle",""]],"*"];return $({type:e,selectors:[["mat-card-header"]],hostAttrs:[1,"mat-mdc-card-header"],ngContentSelectors:["[mat-card-avatar], [matCardAvatar]",`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,"*"],decls:4,vars:0,consts:[[1,"mat-mdc-card-header-text"]],template:function(i,a){i&1&&(ee(t),R(0),ke(1,"div",0),R(2,1),Re(),R(3,2))},encapsulation:2})})()}return e})();var Eb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[Ze]})}return e})();var uu=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275dir=ne({type:e,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return e})(),Ib=(()=>{class e{_elementRef=m(q);_platform=m(We);_document=m(V);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=(function(){let t=["*",[["mat-toolbar-row"]]];return $({type:e,selectors:[["mat-toolbar"]],contentQueries:function(i,a,s){if(i&1&&Vr(s,uu,5),i&2){let c;Pt(c=Ft())&&(a._toolbarRows=c)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(i,a){i&2&&(Lt(a.color?"mat-"+a.color:""),j("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(i,a){i&1&&(ee(t),R(0),R(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return e})();var Cb=(()=>{class e{static \u0275fac=function(r){return new(r||e)};static \u0275mod=de({type:e});static \u0275inj=ae({imports:[Ze]})}return e})();var Cs=class e{open=ye(!1);spin=ye(!1);direction=ye("up");stopPropagation(n){n.stopPropagation()}doAction(n){console.log(n)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=$({type:e,selectors:[["app-root"]],decls:117,vars:12,consts:[["myFab",""],["myFab2",""],["myFab3",""],[1,"example-spacer"],["matButton","","href","https://github.com/ecodev/fab-speed-dial"],["src","github-circle-transparent.svg","alt","GitHub logo",1,"github-logo"],[1,"fab-demo-actions"],[1,"mat-body-1"],["name","direction",3,"ngModelChange","ngModel"],["value","up"],["value","down"],["value","left"],["value","right"],[3,"ngModelChange","ngModel"],[1,"container-fab-demo"],[3,"ngModelChange","click","ngModel"],[3,"openChange","direction","open"],[3,"spin"],["matFab","",3,"click"],["fontIcon","add",1,"spin180"],["matMiniFab","",3,"click"],["fontIcon","search"],["fontIcon","edit"],["fontIcon","home"],["href","?param=value","matMiniFab",""],["fontIcon","link"],[3,"mouseenter","mouseleave"],[3,"direction"],["fontIcon","check",1,"spin360"],["fontIcon","add"],["fontIcon","menu"]],template:function(t,r){if(t&1){let o=hd();b(0,"mat-toolbar")(1,"mat-toolbar-row")(2,"span"),Oe(3,"FAB Speed Dial"),v(),N(4,"span",3),b(5,"a",4),N(6,"img",5),Oe(7," GitHub"),v()()(),b(8,"mat-card",6)(9,"mat-card-header")(10,"mat-card-title"),Oe(11,"Options"),v()(),b(12,"mat-card-content",7)(13,"p"),Oe(14," Direction: "),b(15,"mat-radio-group",8),Ho(),qn("ngModelChange",function(a){return Dt(o),Br(r.direction,a)||(r.direction=a),Nt(a)}),b(16,"mat-radio-button",9),Oe(17,"Up"),v(),b(18,"mat-radio-button",10),Oe(19,"Down"),v(),b(20,"mat-radio-button",11),Oe(21,"Left"),v(),b(22,"mat-radio-button",12),Oe(23,"Right"),v()()(),b(24,"p")(25,"mat-slide-toggle",13),Ho(),qn("ngModelChange",function(a){return Dt(o),Br(r.spin,a)||(r.spin=a),Nt(a)}),Oe(26,"Enable Spinning"),v()()()(),b(27,"div",14)(28,"mat-card")(29,"mat-card-header")(30,"mat-card-title"),Oe(31,"Click me"),v()(),b(32,"mat-card-content",7)(33,"mat-slide-toggle",15),Ho(),qn("ngModelChange",function(a){return Dt(o),Br(r.open,a)||(r.open=a),Nt(a)}),M("click",function(a){return r.stopPropagation(a)}),Oe(34,"Open"),v(),b(35,"eco-fab-speed-dial",16),qn("openChange",function(a){return Dt(o),Br(r.open,a)||(r.open=a),Nt(a)}),b(36,"eco-fab-speed-dial-trigger",17)(37,"button",18),M("click",function(){return r.doAction("trigger")}),N(38,"mat-icon",19),v()(),b(39,"eco-fab-speed-dial-actions")(40,"button",20),M("click",function(){return r.doAction("action1")}),N(41,"mat-icon",21),v(),b(42,"button",20),M("click",function(){return r.doAction("action2")}),N(43,"mat-icon",22),v(),b(44,"button",20),M("click",function(){return r.doAction("action3")}),N(45,"mat-icon",23),v(),b(46,"a",24),N(47,"mat-icon",25),v()()()()(),b(48,"mat-card",26),M("mouseenter",function(){Dt(o);let a=ft(54),s=ft(66),c=ft(82);return a.open.set(!0),s.open.set(!0),Nt(c.open.set(!0))})("mouseleave",function(){Dt(o);let a=ft(54),s=ft(66),c=ft(82);return a.open.set(!1),s.open.set(!1),Nt(c.open.set(!1))}),b(49,"mat-card-header")(50,"mat-card-title"),Oe(51,"Hover me"),v()(),b(52,"mat-card-content",7)(53,"eco-fab-speed-dial",27,0)(55,"eco-fab-speed-dial-trigger",17)(56,"button",18),M("click",function(){return r.doAction("trigger")}),N(57,"mat-icon",28),v()(),b(58,"eco-fab-speed-dial-actions")(59,"button",20),M("click",function(){return r.doAction("action1")}),N(60,"mat-icon",29),v(),b(61,"button",20),M("click",function(){return r.doAction("action2")}),N(62,"mat-icon",22),v(),b(63,"button",20),M("click",function(){return r.doAction("action3")}),N(64,"mat-icon",30),v()()(),b(65,"eco-fab-speed-dial",27,1)(67,"eco-fab-speed-dial-trigger",17)(68,"button",18),M("click",function(){return r.doAction("trigger")}),N(69,"mat-icon",28),v()(),b(70,"eco-fab-speed-dial-actions")(71,"button",20),M("click",function(){return r.doAction("action1")}),N(72,"mat-icon",29),v(),b(73,"button",20),M("click",function(){return r.doAction("action2")}),N(74,"mat-icon",22),v(),b(75,"button",20),M("click",function(){return r.doAction("action3")}),N(76,"mat-icon",30),v(),b(77,"button",20),M("click",function(){return r.doAction("action1")}),N(78,"mat-icon",29),v(),b(79,"button",20),M("click",function(){return r.doAction("action2")}),N(80,"mat-icon",22),v()()(),b(81,"eco-fab-speed-dial",27,2)(83,"eco-fab-speed-dial-trigger",17)(84,"button",18),M("click",function(){return r.doAction("trigger")}),N(85,"mat-icon",28),v()(),b(86,"eco-fab-speed-dial-actions")(87,"button",20),M("click",function(){return r.doAction("action1")}),N(88,"mat-icon",29),v(),b(89,"button",20),M("click",function(){return r.doAction("action2")}),N(90,"mat-icon",22),v(),b(91,"button",20),M("click",function(){return r.doAction("action3")}),N(92,"mat-icon",30),v(),b(93,"button",20),M("click",function(){return r.doAction("action1")}),N(94,"mat-icon",29),v(),b(95,"button",20),M("click",function(){return r.doAction("action2")}),N(96,"mat-icon",22),v(),b(97,"button",20),M("click",function(){return r.doAction("action3")}),N(98,"mat-icon",30),v(),b(99,"button",20),M("click",function(){return r.doAction("action1")}),N(100,"mat-icon",29),v(),b(101,"button",20),M("click",function(){return r.doAction("action2")}),N(102,"mat-icon",22),v(),b(103,"button",20),M("click",function(){return r.doAction("action3")}),N(104,"mat-icon",30),v(),b(105,"button",20),M("click",function(){return r.doAction("action1")}),N(106,"mat-icon",29),v(),b(107,"button",20),M("click",function(){return r.doAction("action2")}),N(108,"mat-icon",22),v(),b(109,"button",20),M("click",function(){return r.doAction("action3")}),N(110,"mat-icon",30),v(),b(111,"button",20),M("click",function(){return r.doAction("action1")}),N(112,"mat-icon",29),v(),b(113,"button",20),M("click",function(){return r.doAction("action2")}),N(114,"mat-icon",22),v(),b(115,"button",20),M("click",function(){return r.doAction("action3")}),N(116,"mat-icon",30),v()()()()()()}t&2&&(Z(15),Wn("ngModel",r.direction),Uo(),Z(10),Wn("ngModel",r.spin),Uo(),Z(8),Wn("ngModel",r.open),Uo(),Z(2),ue("direction",r.direction()),Wn("open",r.open),Z(),ue("spin",r.spin()),Z(17),ue("direction",r.direction()),Z(2),ue("spin",r.spin()),Z(10),ue("direction",r.direction()),Z(2),ue("spin",r.spin()),Z(14),ue("direction",r.direction()),Z(2),ue("spin",r.spin()))},dependencies:[Cb,Ib,uu,Rg,Zd,Gr,kg,Eb,vb,_b,wb,yb,bb,du,Is,mb,fb,su,hb,cu,Hg,Xd,tr,ai,er],styles:["mat-card[_ngcontent-%COMP%]{margin:15px}.container-fab-demo[_ngcontent-%COMP%]{width:100%;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-start;align-content:flex-start;align-items:flex-start}.container-fab-demo[_ngcontent-%COMP%]   mat-card[_ngcontent-%COMP%]{height:300px;padding:20px;flex-grow:1;flex-shrink:0;flex-basis:300px}.example-spacer[_ngcontent-%COMP%]{flex:1 1 auto}.github-logo[_ngcontent-%COMP%]{height:26px;margin:0 4px 3px 0;vertical-align:middle}eco-fab-speed-dial[_ngcontent-%COMP%]{margin:1em}"]})};xd(Cs,fg).catch(e=>console.error(e));
