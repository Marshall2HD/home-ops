// @bun
import{timingSafeEqual as Qn}from"crypto";var M={port:Number(process.env.PORT??"8080"),databaseUrl:process.env.DATABASE_URL??"",apiKey:process.env.ARIADNE_API_KEY??"",embedBaseUrl:(process.env.ARIADNE_EMBED_BASE_URL??"http://embedding.default.svc.cluster.local:8000/v1").replace(/\/+$/,""),embedModel:process.env.ARIADNE_EMBED_MODEL??"pplx-embed-v2-context-0.6b",embedDims:Number(process.env.ARIADNE_EMBED_DIMS??"1024"),embedQueryPrefix:process.env.ARIADNE_EMBED_QUERY_PREFIX??"[Q] ",embedDocPrefix:process.env.ARIADNE_EMBED_DOC_PREFIX??"[D] ",embedEnabled:(process.env.ARIADNE_EMBED_ENABLED??"true").toLowerCase()!=="false",embedPollMs:Number(process.env.ARIADNE_EMBED_POLL_MS??"5000"),embedBatchSize:Number(process.env.ARIADNE_EMBED_BATCH_SIZE??"16"),rerankBaseUrl:(process.env.ARIADNE_RERANK_BASE_URL??"http://pplx-decider-l4.default.svc.cluster.local:8000/v1").replace(/\/+$/,""),rerankModel:process.env.ARIADNE_RERANK_MODEL??"perplexity-ai/pplx-decider-flash-v1.3",rerankEnabled:(process.env.ARIADNE_RERANK_ENABLED??"true").toLowerCase()!=="false",rerankPool:Number(process.env.ARIADNE_RERANK_POOL??"20"),rerankTimeoutMs:Number(process.env.ARIADNE_RERANK_TIMEOUT_MS??"10000")};import Un from"os";import kn from"fs";var ze=new Map,ot=new Map,it=Symbol("OriginError"),Ie={};class de extends Promise{constructor(e,t,r,s,a={}){let u,i;super((o,f)=>{u=o,i=f});this.tagged=Array.isArray(e)&&Array.isArray(e.raw),this.strings=e,this.args=t,this.handler=r,this.canceller=s,this.options=a,this.state=null,this.statement=null,this.resolve=(o)=>(this.active=!1,u(o)),this.reject=(o)=>(this.active=!1,i(o)),this.active=!1,this.cancelled=null,this.executed=!1,this.signature="",this[it]=this.handler.debug?Error():this.tagged&&ln(this.strings)}get origin(){return(this.handler.debug?this[it].stack:this.tagged&&ot.has(this.strings)?ot.get(this.strings):ot.set(this.strings,this[it].stack).get(this.strings))||""}static get[Symbol.species](){return Promise}cancel(){return this.canceller&&(this.canceller(this),this.canceller=null)}simple(){return this.options.simple=!0,this.options.prepare=!1,this}async readable(){return this.simple(),this.streaming=!0,this}async writable(){return this.simple(),this.streaming=!0,this}cursor(e=1,t){if(this.options.simple=!1,typeof e==="function")t=e,e=1;if(this.cursorRows=e,typeof t==="function")return this.cursorFn=t,this;let r;return{[Symbol.asyncIterator]:()=>({next:()=>{if(this.executed&&!this.active)return{done:!0};r&&r();let s=new Promise((a,u)=>{this.cursorFn=(i)=>(a({value:i,done:!1}),new Promise((o)=>r=o)),this.resolve=()=>(this.active=!1,a({done:!0})),this.reject=(i)=>(this.active=!1,u(i))});return this.execute(),s},return(){return r&&r(Ie),{done:!0}}})}}describe(){return this.options.simple=!1,this.onlyDescribe=this.options.prepare=!0,this}stream(){throw Error(".stream has been renamed to .forEach")}forEach(e){return this.forEachFn=e,this.handle(),this}raw(){return this.isRaw=!0,this}values(){return this.isRaw="values",this}async handle(){!this.executed&&(this.executed=!0)&&await 1&&this.handler(this)}execute(){return this.handle(),this}then(){return this.handle(),super.then.apply(this,arguments)}catch(){return this.handle(),super.catch.apply(this,arguments)}finally(){return this.handle(),super.finally.apply(this,arguments)}}function ln(e){if(ze.has(e))return ze.get(e);let t=Error.stackTraceLimit;return Error.stackTraceLimit=4,ze.set(e,Error()),Error.stackTraceLimit=t,ze.get(e)}class De extends Error{constructor(e){super(e.message);this.name=this.constructor.name,Object.assign(this,e)}}var K={connection:jt,postgres:Ft,generic:Xt,notSupported:xt};function jt(e,t,r){let{host:s,port:a}=r||t,u=Object.assign(Error("write "+e+" "+(t.path||s+":"+a)),{code:e,errno:e,address:t.path||s},t.path?{}:{port:a});return Error.captureStackTrace(u,jt),u}function Ft(e){let t=new De(e);return Error.captureStackTrace(t,Ft),t}function Xt(e,t){let r=Object.assign(Error(e+": "+t),{code:e});return Error.captureStackTrace(r,Xt),r}function xt(e){let t=Object.assign(Error(e+" (B) is not supported"),{code:"MESSAGE_NOT_SUPPORTED",name:e});return Error.captureStackTrace(t,xt),t}var dn={string:{to:25,from:null,serialize:(e)=>""+e},number:{to:0,from:[21,23,26,700,701],serialize:(e)=>""+e,parse:(e)=>+e},json:{to:114,from:[114,3802],serialize:(e)=>JSON.stringify(e),parse:(e)=>JSON.parse(e)},boolean:{to:16,from:16,serialize:(e)=>e===!0?"t":"f",parse:(e)=>e==="t"},date:{to:1184,from:[1082,1114,1184],serialize:(e)=>(e instanceof Date?e:new Date(e)).toISOString(),parse:(e)=>new Date(e)},bytea:{to:17,from:17,serialize:(e)=>"\\x"+Buffer.from(e).toString("hex"),parse:(e)=>Buffer.from(e.slice(2),"hex")}};class We{then(){ct()}catch(){ct()}finally(){ct()}}class je extends We{constructor(e){super();this.value=Qe(e)}}class pe extends We{constructor(e,t,r){super();this.value=e,this.type=t,this.array=r}}class Ye extends We{constructor(e,t){super();this.first=e,this.rest=t}build(e,t,r,s){let a=fn.map(([u,i])=>({fn:i,i:e.search(u)})).sort((u,i)=>u.i-i.i).pop();return a.i===-1?mt(this.first,s):a.fn(this.first,this.rest,t,r,s)}}function Ke(e,t,r,s){let a=e instanceof pe?e.value:e;if(a===void 0){if(e instanceof pe?e.value=s.transform.undefined:a=e=s.transform.undefined,a===void 0)throw K.generic("UNDEFINED_VALUE","Undefined values are not allowed")}return"$"+r.push(e instanceof pe?(t.push(e.value),e.array?e.array[e.type||Ge(e.value)]||e.type||Wt(e.value):e.type):(t.push(e),Ge(e)))}var Ht=Kt(dn);function dt(e,t,r,s,a,u){for(let i=1;i<e.strings.length;i++)t+=ft(t,r,s,a,u)+e.strings[i],r=e.args[i];return t}function ft(e,t,r,s,a){return t instanceof Ye?t.build(e,r,s,a):t instanceof de?lt(t,r,s,a):t instanceof je?t.value:t&&t[0]instanceof de?t.reduce((u,i)=>u+" "+lt(i,r,s,a),""):Ke(t,r,s,a)}function lt(e,t,r,s){return e.fragment=!0,dt(e,e.strings[0],e.args[0],t,r,s)}function Gt(e,t,r,s,a){return e.map((u)=>"("+s.map((i)=>ft("values",u[i],t,r,a)).join(",")+")").join(",")}function zt(e,t,r,s,a){let u=Array.isArray(e[0]),i=t.length?t.flat():Object.keys(u?e[0]:e);return Gt(u?e:[e],r,s,i,a)}function He(e,t,r,s,a){if(typeof e==="string"&&(e=[e].concat(t)),Array.isArray(e))return mt(e,a);let u;return(t.length?t.flat():Object.keys(e)).map((o)=>(u=e[o],(u instanceof de?lt(u,r,s,a):u instanceof je?u.value:Ke(u,r,s,a))+" as "+Qe(a.transform.column.to?a.transform.column.to(o):o))).join(",")}var fn=Object.entries({values:zt,in:(...e)=>{let t=zt(...e);return t==="()"?"(null)":t},select:He,as:He,returning:He,"\\(":He,update(e,t,r,s,a){return(t.length?t.flat():Object.keys(e)).map((u)=>Qe(a.transform.column.to?a.transform.column.to(u):u)+"="+ft("values",e[u],r,s,a))},insert(e,t,r,s,a){let u=t.length?t.flat():Object.keys(Array.isArray(e)?e[0]:e);return"("+mt(u,a)+")values"+Gt(Array.isArray(e)?e:[e],r,s,u,a)}}).map(([e,t])=>[new RegExp("((?:^|[\\s(])"+e+"(?:$|[\\s(]))(?![\\s\\S]*\\1)","i"),t]);function ct(){throw K.generic("NOT_TAGGED_CALL","Query not called as a tagged template literal")}var{serializers:mn,parsers:hn}=Ht;function Wt(e){if(Array.isArray(e))return Wt(e[0]);return typeof e==="string"?1009:0}var Yt=function(e){let t=Kt(e||{});return{serializers:Object.assign({},mn,t.serializers),parsers:Object.assign({},hn,t.parsers)}};function Kt(e){return Object.keys(e).reduce((t,r)=>{if(e[r].from&&[].concat(e[r].from).forEach((s)=>t.parsers[s]=e[r].parse),e[r].serialize)t.serializers[e[r].to]=e[r].serialize,e[r].from&&[].concat(e[r].from).forEach((s)=>t.serializers[s]=e[r].serialize);return t},{parsers:{},serializers:{}})}function mt(e,{transform:{column:t}}){return e.map((r)=>Qe(t.to?t.to(r):r)).join(",")}var Qe=function(t){return'"'+t.replace(/"/g,'""').replace(/\./g,'"."')+'"'},Ge=function e(t){return t instanceof pe?t.type:t instanceof Date?1184:t instanceof Uint8Array?17:t===!0||t===!1?16:typeof t==="bigint"?20:Array.isArray(t)?e(t[0]):0},pn=/\\/g,_n=/"/g;function gn(e){return e.replace(pn,"\\\\").replace(_n,"\\\"")}var Qt=function e(t,r,s,a){if(Array.isArray(t)===!1)return t;if(!t.length)return"{}";let u=t[0],i=a===1020?";":",";if(Array.isArray(u)&&!u.type)return"{"+t.map((o)=>e(o,r,s,a)).join(i)+"}";return"{"+t.map((o)=>{if(o===void 0){if(o=s.transform.undefined,o===void 0)throw K.generic("UNDEFINED_VALUE","Undefined values are not allowed")}return o===null?"null":'"'+gn(r?r(o.type?o.value:o):""+o)+'"'}).join(i)+"}"},ut={i:0,char:null,str:"",quoted:!1,last:0},Vt=function(t,r,s){return ut.i=ut.last=0,Jt(ut,t,r,s)};function Jt(e,t,r,s){let a=[],u=s===1020?";":",";for(;e.i<t.length;e.i++){if(e.char=t[e.i],e.quoted)if(e.char==="\\")e.str+=t[++e.i];else if(e.char==='"')a.push(r?r(e.str):e.str),e.str="",e.quoted=t[e.i+1]==='"',e.last=e.i+2;else e.str+=e.char;else if(e.char==='"')e.quoted=!0;else if(e.char==="{")e.last=++e.i,a.push(Jt(e,t,r,s));else if(e.char==="}"){e.quoted=!1,e.last<e.i&&a.push(r?r(t.slice(e.last,e.i)):t.slice(e.last,e.i)),e.last=e.i+1;break}else if(e.char===u&&e.p!=="}"&&e.p!=='"')a.push(r?r(t.slice(e.last,e.i)):t.slice(e.last,e.i)),e.last=e.i+1;e.p=e.char}return e.last<e.i&&a.push(r?r(t.slice(e.last,e.i+1)):t.slice(e.last,e.i+1)),a}var be=(e)=>{let t=e[0];for(let r=1;r<e.length;r++)t+=e[r]==="_"?e[++r].toUpperCase():e[r];return t},Se=(e)=>{let t=e[0].toUpperCase();for(let r=1;r<e.length;r++)t+=e[r]==="_"?e[++r].toUpperCase():e[r];return t},we=(e)=>e.replace(/_/g,"-"),Pe=(e)=>e.replace(/([A-Z])/g,"_$1").toLowerCase(),Be=(e)=>(e.slice(0,1)+e.slice(1).replace(/([A-Z])/g,"_$1")).toLowerCase(),Me=(e)=>e.replace(/-/g,"_");function ht(e){return function t(r,s){return typeof r==="object"&&r!==null&&(s.type===114||s.type===3802)?Array.isArray(r)?r.map((a)=>t(a,s)):Object.entries(r).reduce((a,[u,i])=>Object.assign(a,{[e(u)]:t(i,s)}),{}):r}}be.column={from:be};be.value={from:ht(be)};Pe.column={to:Pe};var pt={...be};pt.column.to=Pe;Se.column={from:Se};Se.value={from:ht(Se)};Be.column={to:Be};var _t={...Se};_t.column.to=Be;we.column={from:we};we.value={from:ht(we)};Me.column={to:Me};var gt={...we};gt.column.to=Me;import Zt from"net";import bn from"tls";import Fe from"crypto";import Et from"stream";import{performance as qt}from"perf_hooks";class Ne extends Array{constructor(){super();Object.defineProperties(this,{count:{value:null,writable:!0},state:{value:null,writable:!0},command:{value:null,writable:!0},columns:{value:null,writable:!0},statement:{value:null,writable:!0}})}static get[Symbol.species](){return Array}}var le=En;function En(e=[]){let t=e.slice(),r=0;return{get length(){return t.length-r},remove:(s)=>{let a=t.indexOf(s);return a===-1?null:(t.splice(a,1),s)},push:(s)=>(t.push(s),s),shift:()=>{let s=t[r++];if(r===t.length)r=0,t=[];else t[r-1]=void 0;return s}}}var ae=Buffer.allocUnsafe(256),yn="BCcDdEFfHPpQSX".split("").reduce((e,t)=>{let r=t.charCodeAt(0);return e[t]=()=>(ae[0]=r,P.i=5,P),e},{}),P=Object.assign(Tn,yn,{N:String.fromCharCode(0),i:0,inc(e){return P.i+=e,P},str(e){let t=Buffer.byteLength(e);return Ve(t),P.i+=ae.write(e,P.i,t,"utf8"),P},i16(e){return Ve(2),ae.writeUInt16BE(e,P.i),P.i+=2,P},i32(e,t){if(t||t===0)return ae.writeUInt32BE(e,t),P;return Ve(4),ae.writeUInt32BE(e,P.i),P.i+=4,P},z(e){return Ve(e),ae.fill(0,P.i,P.i+e),P.i+=e,P},raw(e){return ae=Buffer.concat([ae.subarray(0,P.i),e]),P.i=ae.length,P},end(e=1){ae.writeUInt32BE(P.i-e,e);let t=ae.subarray(0,P.i);return P.i=0,ae=Buffer.allocUnsafe(256),t}}),y=P;function Ve(e){if(ae.length-P.i<e){let t=ae,r=t.length;ae=Buffer.allocUnsafe(r+(r>>1)+e),t.copy(ae)}}function Tn(){return P.i=0,P}var Tt=rr,Sn=1,Te=y().S().end(),er=y().H().end(),wn=y().i32(8).i32(80877103).end(8),Nn=Buffer.concat([y().E().str(y.N).i32(0).end(),Te]),An=y().D().str("S").str(y.N).end(),Le=()=>{},On=new Set(["FetchPreparedStatement","RevalidateCachedQuery","transformAssignedExpr"]),Rn={83:"severity_local",86:"severity",67:"code",77:"message",68:"detail",72:"hint",80:"position",112:"internal_position",113:"internal_query",87:"where",115:"schema_name",116:"table_name",99:"column_name",100:"data type_name",110:"constraint_name",70:"file",76:"line",82:"routine"};function rr(e,t={},{onopen:r=Le,onend:s=Le,onclose:a=Le}={}){let{sslnegotiation:u,ssl:i,max:o,user:f,host:p,port:S,database:b,parsers:w,transform:A,onnotice:T,onnotify:_,onparameter:B,max_pipeline:k,keep_alive:Z,backoff:Q,target_session_attrs:q}=e,I=le(),v=Sn++,me={pid:null,secret:null},h=yt(st,e.idle_timeout),D=yt(st,e.max_lifetime),g=yt(Sr,e.connect_timeout),l=null,O,z=null,L=new Ne,te=Buffer.alloc(0),Ae=e.fetch_types,_e={},d={},N=Math.random().toString(36).slice(2),X=1,V=0,W=0,R=0,U=0,H=0,G=0,J=0,oe=null,j=null,ge=!1,he=null,Ee=null,re=null,x=null,F=null,ue=null,Xe=null,rt=null,m=null,Ue=null,ne={queue:t.closed,idleTimer:h,connect(n){re=n,kt()},terminate:$e,execute:ke,cancel:Er,end:st,count:0,id:v};return t.closed&&t.closed.push(ne),ne;async function gr(){let n;try{n=e.socket?await Promise.resolve(e.socket(e)):new Zt.Socket}catch(c){Re(c);return}return n.on("error",Re),n.on("close",$t),n.on("drain",Ct),n}async function Er({pid:n,secret:c},E,C){try{O=y().i32(16).i32(80877102).i32(n).i32(c).end(16),await Ut(),l.once("error",C),l.once("close",E)}catch(Y){C(Y)}}function ke(n){if(ge)return ve(n,K.connection("CONNECTION_DESTROYED",e));if(F)return ve(n,K.generic("COPY_IN_PROGRESS","You cannot execute queries during copy"));if(n.cancelled)return;let c;try{br(n),c=yr(n)}catch(E){return m||(m=n,ee(Te)),ve(n,E),!0}return n.state=me,m?I.push(n):(m=n,m.active=!0),ee(c)&&!n.describeFirst&&!n.cursorFn&&I.length<k&&(!n.options.onexecute||n.options.onexecute(ne))}function yr(n){if(n.parameters.length>=65534)throw K.generic("MAX_PARAMETERS_EXCEEDED","Max number of parameters (65534) exceeded");return n.options.simple?y().Q().str(n.statement.string+y.N).end():n.describeFirst?Buffer.concat([It(n),er]):n.prepare?n.prepared?xe(n):Buffer.concat([It(n),xe(n)]):Tr(n)}function It(n){return Buffer.concat([Bt(n.statement.string,n.parameters,n.statement.types,n.statement.name),on("S",n.statement.name)])}function xe(n){return Buffer.concat([an(n.parameters,n.statement.types,n.statement.name,n.cursorName),n.cursorFn?Mt("",n.cursorRows):Nn])}function Tr(n){return Buffer.concat([Bt(n.statement.string,n.parameters,n.statement.types),An,xe(n)])}function br(n){let c=[],E=[],C=dt(n,n.strings[0],n.args[0],c,E,e);!n.tagged&&n.args.forEach((Y)=>Ke(Y,c,E,e)),n.prepare=e.prepare&&("prepare"in n.options?n.options.prepare:!0),n.string=C,n.signature=n.prepare&&E+C,n.onlyDescribe&&delete d[n.signature],n.parameters=n.parameters||c,n.prepared=n.prepare&&n.signature in d,n.describeFirst=n.onlyDescribe||c.length&&!n.prepared,n.statement=n.prepared?d[n.signature]:{string:C,types:E,name:n.prepare?N+X++:""},typeof e.debug==="function"&&e.debug(v,C,c,E)}function ee(n,c){if(ue=ue?Buffer.concat([ue,n]):Buffer.from(n),c||ue.length>=1024)return Dt(c);return j===null&&(j=setImmediate(Dt)),!0}function Dt(n){let c=l.write(ue,n);return j!==null&&clearImmediate(j),ue=j=null,c}function Sr(){fe(K.connection("CONNECT_TIMEOUT",e,l)),l.destroy()}async function Lt(){if(u!=="direct"){if(ee(wn),!await new Promise((E)=>l.once("data",(C)=>E(C[0]===83)))&&i==="prefer")return Oe()}let n={socket:l,servername:Zt.isIP(l.host)?void 0:l.host};if(u==="direct")n.ALPNProtocols=["postgresql"];if(i==="require"||i==="allow"||i==="prefer")n.rejectUnauthorized=!1;else if(typeof i==="object")Object.assign(n,i);l.removeAllListeners(),l=bn.connect(n),l.on("secureConnect",Oe),l.on("error",Re),l.on("close",$t),l.on("drain",Ct)}function Ct(){!m&&r(ne)}function nt(n){if(he){if(he.push(n),W-=n.length,W>0)return}te=he?Buffer.concat(he,H-W):te.length===0?n:Buffer.concat([te,n],te.length+n.length);while(te.length>4){if(H=te.readUInt32BE(1),H>=te.length){W=H-te.length,he=[te];break}try{wr(te.subarray(0,H+1))}catch(c){m&&(m.cursorFn||m.describeFirst)&&ee(Te),fe(c)}te=te.subarray(H+1),W=0,he=null}}async function Ut(){if(ge=!1,_e={},l||(l=await gr()),!l)return;if(g.start(),e.socket)return i?Lt():Oe();if(l.on("connect",i?Lt:Oe),e.path)return l.connect(e.path);l.ssl=i,l.connect(S[R],p[R]),l.host=p[R],l.port=S[R],R=(R+1)%S.length}function kt(){setTimeout(Ut,V?Math.max(0,V+G-qt.now()):0)}function Oe(){try{d={},Ae=e.fetch_types,N=Math.random().toString(36).slice(2),X=1,D.start(),l.on("data",nt),Z&&l.setKeepAlive&&l.setKeepAlive(!0,1000*Z);let n=un();ee(n)}catch(n){Re(n)}}function Re(n){if(ne.queue===t.connecting&&e.host[U+1])return;fe(n);while(I.length)ve(I.shift(),n)}function fe(n){F&&(F.destroy(n),F=null),m&&ve(m,n),re&&(ve(re,n),re=null)}function ve(n,c){if(n.reserve)return n.reject(c);if(!c||typeof c!=="object")c=Error(c);"query"in c||"parameters"in c||Object.defineProperties(c,{stack:{value:c.stack+n.origin.replace(/.*\n/,`
`),enumerable:e.debug},query:{value:n.string,enumerable:e.debug},parameters:{value:n.parameters,enumerable:e.debug},args:{value:n.args,enumerable:e.debug},types:{value:n.statement&&n.statement.types,enumerable:e.debug}}),n.reject(c)}function st(){return x||(!ne.reserved&&s(ne),!ne.reserved&&!re&&!m&&I.length===0?($e(),new Promise((n)=>l&&l.readyState!=="closed"?l.once("close",n):n())):x=new Promise((n)=>Xe=n))}function $e(){if(ge=!0,F||m||re||I.length)Re(K.connection("CONNECTION_DESTROYED",e));if(clearImmediate(j),l)l.removeListener("data",nt),l.removeListener("connect",Oe),l.readyState==="open"&&l.end(y().X().end());Xe&&(Xe(),x=Xe=null)}async function $t(n){if(te=Buffer.alloc(0),W=0,he=null,clearImmediate(j),l.removeListener("data",nt),l.removeListener("connect",Oe),h.cancel(),D.cancel(),g.cancel(),l.removeAllListeners(),l=null,re)return kt();!n&&(m||I.length)&&Re(K.connection("CONNECTION_CLOSED",e,l)),V=qt.now(),n&&e.shared.retries++,G=(typeof Q==="function"?Q(e.shared.retries):Q)*1000,a(ne,K.connection("CONNECTION_CLOSED",e,l))}function wr(n,c=n[0]){(c===68?Nr:c===100?Jr:c===65?Gr:c===83?Ar:c===90?Or:c===67?Rr:c===50?Pt:c===49?vr:c===116?Ir:c===84?Dr:c===82?Lr:c===110?Br:c===75?Mr:c===69?zr:c===115?Wr:c===51?Yr:c===71?Kr:c===78?qr:c===72?Qr:c===99?Zr:c===73?en:c===86?tn:c===118?rn:c===87?Vr:nn)(n)}function Nr(n){let c=7,E,C,Y,se=m.isRaw?Array(m.statement.columns.length):{};for(let ie=0;ie<m.statement.columns.length;ie++)C=m.statement.columns[ie],E=n.readInt32BE(c),c+=4,Y=E===-1?null:m.isRaw===!0?n.subarray(c,c+=E):C.parser===void 0?n.toString("utf8",c,c+=E):C.parser.array===!0?C.parser(n.toString("utf8",c+1,c+=E)):C.parser(n.toString("utf8",c,c+=E)),m.isRaw?se[ie]=m.isRaw===!0?Y:A.value.from?A.value.from(Y,C):Y:se[C.name]=A.value.from?A.value.from(Y,C):Y;m.forEachFn?m.forEachFn(A.row.from?A.row.from(se):se,L):L[J++]=A.row.from?A.row.from(se):se}function Ar(n){let[c,E]=n.toString("utf8",5,n.length-1).split(y.N);if(_e[c]=E,e.parameters[c]!==E)e.parameters[c]=E,B&&B(c,E)}function Or(n){if(m)if(z)m.retried?fe(m.retried):m.prepared&&On.has(z.routine)?Hr(m,z):fe(z);else m.resolve(Ee||L);else if(z)fe(z);if(m=Ee=z=null,L=new Ne,g.cancel(),re){if(q){if(!_e.in_hot_standby||!_e.default_transaction_read_only)return xr();else if(Xr(q,_e))return $e()}if(Ae)return re.reserve&&(re=null),jr();re&&!re.reserve&&ke(re),e.shared.retries=U=0,re=null;return}while(I.length&&(m=I.shift())&&(m.active=!0,m.cancelled))rr(e).cancel(m.state,m.cancelled.resolve,m.cancelled.reject);if(m)return;ne.reserved?!ne.reserved.release&&n[5]===73?x?$e():(ne.reserved=null,r(ne)):ne.reserved():x?$e():r(ne)}function Rr(n){J=0;for(let c=n.length-1;c>0;c--){if(n[c]===32&&n[c+1]<58&&L.count===null)L.count=+n.toString("utf8",c+1,n.length-1);if(n[c-1]>=65){L.command=n.toString("utf8",5,c),L.state=me;break}}if(Ue&&(Ue(),Ue=null),L.command==="BEGIN"&&o!==1&&!ne.reserved)return fe(K.generic("UNSAFE_TRANSACTION","Only use sql.begin, sql.reserved or max: 1"));if(m.options.simple)return Pt();if(m.cursorFn)L.count&&m.cursorFn(L),ee(Te)}function vr(){m.parsing=!1}function Pt(){!L.statement&&(L.statement=m.statement),L.columns=m.statement.columns}function Ir(n){let c=n.readUInt16BE(5);for(let E=0;E<c;++E)!m.statement.types[E]&&(m.statement.types[E]=n.readUInt32BE(7+E*4));m.prepare&&(d[m.signature]=m.statement),m.describeFirst&&!m.onlyDescribe&&(ee(xe(m)),m.describeFirst=!1)}function Dr(n){if(L.command)Ee=Ee||[L],Ee.push(L=new Ne),L.count=null,m.statement.columns=null;let c=n.readUInt16BE(5),E=7,C;m.statement.columns=Array(c);for(let Y=0;Y<c;++Y){C=E;while(n[E++]!==0);let se=n.readUInt32BE(E),ie=n.readUInt16BE(E+4),ye=n.readUInt32BE(E+6);m.statement.columns[Y]={name:A.column.from?A.column.from(n.toString("utf8",C,E-1)):n.toString("utf8",C,E-1),parser:w[ye],table:se,number:ie,type:ye},E+=18}if(L.statement=m.statement,m.onlyDescribe)return m.resolve(m.statement),ee(Te)}async function Lr(n,c=n.readUInt32BE(5)){(c===3?Cr:c===5?Ur:c===10?kr:c===11?$r:c===12?Pr:c!==0?sn:Le)(n,c)}async function Cr(){let n=await at();ee(y().p().str(n).z(1).end())}async function Ur(n){let c="md5"+await tr(Buffer.concat([Buffer.from(await tr(await at()+f)),n.subarray(9)]));ee(y().p().str(c).z(1).end())}async function kr(){rt=(await Fe.randomBytes(18)).toString("base64"),y().p().str("SCRAM-SHA-256"+y.N);let n=y.i;ee(y.inc(4).str("n,,n=*,r="+rt).i32(y.i-n-4,n).end())}async function $r(n){let c=n.toString("utf8",9).split(",").reduce((ie,ye)=>(ie[ye[0]]=ye.slice(2),ie),{}),E=await Fe.pbkdf2Sync(await at(),Buffer.from(c.s,"base64"),parseInt(c.i),32,"sha256"),C=await Ze(E,"Client Key"),Y="n=*,r="+rt+",r="+c.r+",s="+c.s+",i="+c.i+",c=biws,r="+c.r;oe=(await Ze(await Ze(E,"Server Key"),Y)).toString("base64");let se="c=biws,r="+c.r+",p="+In(C,Buffer.from(await Ze(await vn(C),Y))).toString("base64");ee(y().p().str(se).end())}function Pr(n){if(n.toString("utf8",9).split(y.N,1)[0].slice(2)===oe)return;fe(K.generic("SASL_SIGNATURE_MISMATCH","The server did not return the correct signature")),l.destroy()}function at(){return Promise.resolve(typeof e.pass==="function"?e.pass():e.pass)}function Br(){if(L.statement=m.statement,L.statement.columns=[],m.onlyDescribe)return m.resolve(m.statement),ee(Te)}function Mr(n){me.pid=n.readUInt32BE(5),me.secret=n.readUInt32BE(9)}async function jr(){Ae=!1,(await new de([`
      select b.oid, b.typarray
      from pg_catalog.pg_type a
      left join pg_catalog.pg_type b on b.oid = a.typelem
      where a.typcategory = 'A'
      group by b.oid, b.typarray
      order by b.oid
    `],[],ke)).forEach(({oid:c,typarray:E})=>Fr(c,E))}function Fr(n,c){if(!!e.parsers[c]&&!!e.serializers[c])return;let E=e.parsers[n];e.shared.typeArrayMap[n]=c,e.parsers[c]=(C)=>Vt(C,E,c),e.parsers[c].array=!0,e.serializers[c]=(C)=>Qt(C,e.serializers[n],e,c)}function Xr(n,c){return n==="read-write"&&c.default_transaction_read_only==="on"||n==="read-only"&&c.default_transaction_read_only==="off"||n==="primary"&&c.in_hot_standby==="on"||n==="standby"&&c.in_hot_standby==="off"||n==="prefer-standby"&&c.in_hot_standby==="off"&&e.host[U]}function xr(){let n=new de([`
      show transaction_read_only;
      select pg_catalog.pg_is_in_recovery()
    `],[],ke,null,{simple:!0});n.resolve=([[c],[E]])=>{_e.default_transaction_read_only=c.transaction_read_only,_e.in_hot_standby=E.pg_is_in_recovery?"on":"off"},n.execute()}function zr(n){if(m)(m.cursorFn||m.describeFirst)&&ee(Te),z=K.postgres(Je(n));else fe(K.postgres(Je(n)))}function Hr(n,c){delete d[n.signature],n.retried=c,ke(n)}function Gr(n){if(!_)return;let c=9;while(n[c++]!==0);_(n.toString("utf8",9,c-1),n.toString("utf8",c,n.length-1))}async function Wr(){try{let n=await Promise.resolve(m.cursorFn(L));J=0,n===Ie?ee(cn(m.portal)):(L=new Ne,ee(Mt("",m.cursorRows)))}catch(n){ee(Te),m.reject(n)}}function Yr(){L.count&&m.cursorFn(L),m.resolve(L)}function Kr(){F=new Et.Writable({autoDestroy:!0,write(n,c,E){l.write(y().d().raw(n).end(),E)},destroy(n,c){c(n),l.write(y().f().str(n+y.N).end()),F=null},final(n){l.write(y().c().end()),Ue=n,F=null}}),m.resolve(F)}function Qr(){F=new Et.Readable({read(){l.resume()}}),m.resolve(F)}function Vr(){F=new Et.Duplex({autoDestroy:!0,read(){l.resume()},write(n,c,E){l.write(y().d().raw(n).end(),E)},destroy(n,c){c(n),l.write(y().f().str(n+y.N).end()),F=null},final(n){l.write(y().c().end()),Ue=n}}),m.resolve(F)}function Jr(n){F&&(F.push(n.subarray(5))||l.pause())}function Zr(){F&&F.push(null),F=null}function qr(n){T?T(Je(n)):console.log(Je(n))}function en(){}function tn(){fe(K.notSupported("FunctionCallResponse"))}function rn(){fe(K.notSupported("NegotiateProtocolVersion"))}function nn(n){console.error("Postgres.js : Unknown Message:",n[0])}function sn(n,c){console.error("Postgres.js : Unknown Auth:",c)}function an(n,c,E="",C=""){let Y,se;return y().B().str(C+y.N).str(E+y.N).i16(0).i16(n.length),n.forEach((ie,ye)=>{if(ie===null)return y.i32(4294967295);se=c[ye],n[ye]=ie=se in e.serializers?e.serializers[se](ie):""+ie,Y=y.i,y.inc(4).str(ie).i32(y.i-Y-4,Y)}),y.i16(0),y.end()}function Bt(n,c,E,C=""){return y().P().str(C+y.N).str(n+y.N).i16(c.length),c.forEach((Y,se)=>y.i32(E[se]||0)),y.end()}function on(n,c=""){return y().D().str(n).str(c+y.N).end()}function Mt(n="",c=0){return Buffer.concat([y().E().str(n+y.N).i32(c).end(),er])}function cn(n=""){return Buffer.concat([y().C().str("P").str(n+y.N).end(),y().S().end()])}function un(){return O||y().inc(4).i16(3).z(2).str(Object.entries(Object.assign({user:f,database:b,client_encoding:"UTF8"},e.connection)).filter(([,n])=>n).map(([n,c])=>n+y.N+c).join(y.N)).z(2).end(0)}}function Je(e){let t={},r=5;for(let s=5;s<e.length-1;s++)if(e[s]===0)t[Rn[e[r]]]=e.toString("utf8",r+1,s),r=s+1;return t}function tr(e){return Fe.createHash("md5").update(e).digest("hex")}function Ze(e,t){return Fe.createHmac("sha256",e).update(t).digest()}function vn(e){return Fe.createHash("sha256").update(e).digest()}function In(e,t){let r=Math.max(e.length,t.length),s=Buffer.allocUnsafe(r);for(let a=0;a<r;a++)s[a]=e[a]^t[a];return s}function yt(e,t){if(t=typeof t==="function"?t():t,!t)return{cancel:Le,start:Le};let r;return{cancel(){r&&(clearTimeout(r),r=null)},start(){r&&clearTimeout(r),r=setTimeout(s,t*1000,arguments)}};function s(a){e.apply(null,a),r=null}}var nr=()=>{};function bt(e,t){let r=new Map,s="postgresjs_"+Math.random().toString(36).slice(2),a={},u,i,o=!1,f=b.sql=e({...t,transform:{column:{},value:{},row:{}},max:1,fetch_types:!1,idle_timeout:null,max_lifetime:null,connection:{...t.connection,replication:"database"},onclose:async function(){if(o)return;i=null,a.pid=a.secret=void 0,w(await A(f,s,t.publications)),r.forEach((_)=>_.forEach(({onsubscribe:B})=>B()))},no_subscribe:!0}),{end:p,close:S}=f;return f.end=async()=>(o=!0,i&&await new Promise((_)=>(i.once("close",_),i.end())),p()),f.close=async()=>(i&&await new Promise((_)=>(i.once("close",_),i.end())),S()),b;async function b(_,B,k=nr,Z=nr){if(_=Cn(_),!u)u=A(f,s,t.publications);let Q={fn:B,onsubscribe:k},q=r.has(_)?r.get(_).add(Q):r.set(_,new Set([Q])).get(_),I=()=>{q.delete(Q),q.size===0&&r.delete(_)};return u.then((v)=>(w(v),k(),i&&i.on("error",Z),{unsubscribe:I,state:a,sql:f}))}function w(_){i=_.stream,a.pid=_.state.pid,a.secret=_.state.secret}async function A(_,B,k){if(!k)throw Error("Missing publication names");let Z=await _.unsafe(`CREATE_REPLICATION_SLOT ${B} TEMPORARY LOGICAL pgoutput NOEXPORT_SNAPSHOT`),[Q]=Z,q=await _.unsafe(`START_REPLICATION SLOT ${B} LOGICAL ${Q.consistent_point} (proto_version '1', publication_names '${k}')`).writable(),I={lsn:Buffer.concat(Q.consistent_point.split("/").map((g)=>Buffer.from(("00000000"+g).slice(-8),"hex")))};return q.on("data",me),q.on("error",v),q.on("close",_.close),{stream:q,state:Z.state};function v(g){console.error("Unexpected error during logical streaming - reconnecting",g)}function me(g){if(g[0]===119)Ln(g.subarray(25),I,_.options.parsers,h,t.transform);else if(g[0]===107&&g[17])I.lsn=g.subarray(1,9),D()}function h(g,l){let O=l.relation.schema+"."+l.relation.table;T("*",g,l),T("*:"+O,g,l),l.relation.keys.length&&T("*:"+O+"="+l.relation.keys.map((z)=>g[z.name]),g,l),T(l.command,g,l),T(l.command+":"+O,g,l),l.relation.keys.length&&T(l.command+":"+O+"="+l.relation.keys.map((z)=>g[z.name]),g,l)}function D(){let g=Buffer.alloc(34);g[0]=114,g.fill(I.lsn,1),g.writeBigInt64BE(BigInt(Date.now()-Date.UTC(2000,0,1))*BigInt(1000),25),q.write(g)}}function T(_,B,k){r.has(_)&&r.get(_).forEach(({fn:Z})=>Z(B,k,_))}}function Dn(e){return new Date(Date.UTC(2000,0,1)+Number(e/BigInt(1000)))}function Ln(e,t,r,s,a){let u=(i,[o,f])=>(i[o.charCodeAt(0)]=f,i);Object.entries({R:(i)=>{let o=1,f=t[i.readUInt32BE(o)]={schema:i.toString("utf8",o+=4,o=i.indexOf(0,o))||"pg_catalog",table:i.toString("utf8",o+1,o=i.indexOf(0,o+1)),columns:Array(i.readUInt16BE(o+=2)),keys:[]};o+=2;let p=0,S;while(o<i.length)S=f.columns[p++]={key:i[o++],name:a.column.from?a.column.from(i.toString("utf8",o,o=i.indexOf(0,o))):i.toString("utf8",o,o=i.indexOf(0,o)),type:i.readUInt32BE(o+=1),parser:r[i.readUInt32BE(o)],atttypmod:i.readUInt32BE(o+=4)},S.key&&f.keys.push(S),o+=4},Y:()=>{},O:()=>{},B:(i)=>{t.date=Dn(i.readBigInt64BE(9)),t.lsn=i.subarray(1,9)},I:(i)=>{let o=1,f=t[i.readUInt32BE(o)],{row:p}=qe(i,f.columns,o+=7,a);s(p,{command:"insert",relation:f})},D:(i)=>{let o=1,f=t[i.readUInt32BE(o)];o+=4;let p=i[o]===75;s(p||i[o]===79?qe(i,f.columns,o+=3,a).row:null,{command:"delete",relation:f,key:p})},U:(i)=>{let o=1,f=t[i.readUInt32BE(o)];o+=4;let p=i[o]===75,S=p||i[o]===79?qe(i,f.columns,o+=3,a):null;S&&(o=S.i);let{row:b}=qe(i,f.columns,o+3,a);s(b,{command:"update",relation:f,key:p,old:S&&S.row})},T:()=>{},C:()=>{}}).reduce(u,{})[e[0]](e)}function qe(e,t,r,s){let a,u,i,o=s.raw?Array(t.length):{};for(let f=0;f<t.length;f++)a=e[r++],u=t[f],i=a===110?null:a===117?void 0:u.parser===void 0?e.toString("utf8",r+4,r+=4+e.readUInt32BE(r)):u.parser.array===!0?u.parser(e.toString("utf8",r+5,r+=4+e.readUInt32BE(r))):u.parser(e.toString("utf8",r+4,r+=4+e.readUInt32BE(r))),s.raw?o[f]=s.raw===!0?i:s.value.from?s.value.from(i,u):i:o[u.name]=s.value.from?s.value.from(i,u):i;return{i:r,row:s.row.from?s.row.from(o):o}}function Cn(e){let t=e.match(/^(\*|insert|update|delete)?:?([^.]+?\.?[^=]+)?=?(.+)?/i)||[];if(!t)throw Error("Malformed subscribe pattern: "+e);let[,r,s,a]=t;return(r||"*")+(s?":"+(s.indexOf(".")===-1?"public."+s:s):"")+(a?"="+a:"")}import sr from"stream";function St(e,t,r=393216){return new Promise(async(s,a)=>{await e.begin(async(u)=>{let i;!t&&([{oid:t}]=await u`select lo_creat(-1) as oid`);let[{fd:o}]=await u`select lo_open(${t}, ${r}) as fd`,f={writable:S,readable:p,close:()=>u`select lo_close(${o})`.then(i),tell:()=>u`select lo_tell64(${o})`,read:(b)=>u`select loread(${o}, ${b}) as data`,write:(b)=>u`select lowrite(${o}, ${b})`,truncate:(b)=>u`select lo_truncate64(${o}, ${b})`,seek:(b,w=0)=>u`select lo_lseek64(${o}, ${b}, ${w})`,size:()=>u`
          select
            lo_lseek64(${o}, location, 0) as position,
            seek.size
          from (
            select
              lo_lseek64($1, 0, 2) as size,
              tell.location
            from (select lo_tell64($1) as location) tell
          ) seek
        `};return s(f),new Promise(async(b)=>i=b);async function p({highWaterMark:b=16384,start:w=0,end:A=1/0}={}){let T=A-w;return w&&await f.seek(w),new sr.Readable({highWaterMark:b,async read(_){let B=_>T?_-T:_;T-=_;let[{data:k}]=await f.read(B);if(this.push(k),k.length<_)this.push(null)}})}async function S({highWaterMark:b=16384,start:w=0}={}){return w&&await f.seek(w),new sr.Writable({highWaterMark:b,write(A,T,_){f.write(A).then(()=>_(),_)}})}}).catch(a)})}Object.assign(et,{PostgresError:De,toPascal:Se,pascal:_t,toCamel:be,camel:pt,toKebab:we,kebab:gt,fromPascal:Be,fromCamel:Pe,fromKebab:Me,BigInt:{to:20,from:[20],parse:(e)=>BigInt(e),serialize:(e)=>e.toString()}});var ar=et;function et(e,t){let r=$n(e,t),s=r.no_subscribe||bt(et,{...r}),a=!1,u=le(),i=le(),o=le(),f=le(),p=le(),S=le(),b=le(),w=le(),A={connecting:i,reserved:o,closed:f,ended:p,open:S,busy:b,full:w},T=[...Array(r.max)].map(()=>Tt(r,A,{onopen:Ae,onend:te,onclose:_e})),_=B(h);return Object.assign(_,{get parameters(){return r.parameters},largeObject:St.bind(null,_),subscribe:s,CLOSE:Ie,END:Ie,PostgresError:De,options:r,reserve:Q,listen:k,begin:q,close:O,end:l}),_;function B(d){return d.debug=r.debug,Object.entries(r.types).reduce((R,[U,H])=>(R[U]=(G)=>new pe(G,H.to),R),N),Object.assign(X,{types:N,typed:N,unsafe:V,notify:Z,array:me,json:v,file:W}),X;function N(R,U){return new pe(R,U)}function X(R,...U){return Array.isArray(R)&&Array.isArray(R.raw)?new de(R,U,d,g):typeof R==="string"&&!U.length?new je(r.transform.column.to?r.transform.column.to(R):R):new Ye(R,U)}function V(R,U=[],H={}){return arguments.length===2&&!Array.isArray(U)&&(H=U,U=[]),new de([R],U,d,g,{prepare:!1,...H,simple:"simple"in H?H.simple:U.length===0})}function W(R,U=[],H={}){return arguments.length===2&&!Array.isArray(U)&&(H=U,U=[]),new de([],U,(J)=>{kn.readFile(R,"utf8",(oe,j)=>{if(oe)return J.reject(oe);J.strings=[j],d(J)})},g,{...H,simple:"simple"in H?H.simple:U.length===0})}}async function k(d,N,X){let V={fn:N,onlisten:X},W=k.sql||(k.sql=et({...r,max:1,idle_timeout:null,max_lifetime:null,fetch_types:!1,onclose(){Object.entries(k.channels).forEach(([J,{listeners:oe}])=>{delete k.channels[J],Promise.all(oe.map((j)=>k(J,j.fn,j.onlisten).catch(()=>{})))})},onnotify(J,oe){J in k.channels&&k.channels[J].listeners.forEach((j)=>j.fn(oe))}})),R=k.channels||(k.channels={});if(d in R){R[d].listeners.push(V);let J=await R[d].result;return V.onlisten&&V.onlisten(),{state:J.state,unlisten:G}}R[d]={result:W`listen ${W.unsafe('"'+d.replace(/"/g,'""')+'"')}`,listeners:[V]};let H=await R[d].result;return V.onlisten&&V.onlisten(),{state:H.state,unlisten:G};async function G(){if(d in R===!1)return;if(R[d].listeners=R[d].listeners.filter((J)=>J!==V),R[d].listeners.length)return;return delete R[d],W`unlisten ${W.unsafe('"'+d.replace(/"/g,'""')+'"')}`}}async function Z(d,N){return await _`select pg_notify(${d}, ${""+N})`}async function Q(){let d=le(),N=S.length?S.shift():await new Promise((W,R)=>{let U={reserve:W,reject:R};u.push(U),f.length&&L(f.shift(),U)});I(N,o),N.reserved=()=>d.length?N.execute(d.shift()):I(N,o),N.reserved.release=!0;let X=B(V);return X.release=()=>{N.reserved=null,Ae(N)},X;function V(W){N.queue===w?d.push(W):N.execute(W)||I(N,w)}}async function q(d,N){!N&&(N=d,d="");let X=le(),V=0,W,R=null;try{return await _.unsafe("begin "+d.replace(/[^a-z ]/ig,""),[],{onexecute:H}).execute(),await Promise.race([U(W,N),new Promise((G,J)=>W.onclose=J)])}catch(G){throw G}async function U(G,J,oe){let j=B(re);j.savepoint=Ee,j.prepare=(x)=>R=x.replace(/[^a-z0-9$-_. ]/gi);let ge,he;oe&&await j`savepoint ${j(oe)}`;try{if(he=await new Promise((x,F)=>{let ue=J(j);Promise.resolve(Array.isArray(ue)?Promise.all(ue):ue).then(x,F)}),ge)throw ge}catch(x){throw await(oe?j`rollback to ${j(oe)}`:j`rollback`),x instanceof De&&x.code==="25P02"&&ge||x}if(!oe)R?await j`prepare transaction '${j.unsafe(R)}'`:await j`commit`;return he;function Ee(x,F){if(Array.isArray(x)&&Array.isArray(x.raw))return Ee((ue)=>ue.apply(ue,arguments));return arguments.length===1&&(F=x,x=null),U(G,F,"s"+V+++(x?"_"+x:""))}function re(x){x.catch((F)=>ge||(ge=F)),G.queue===w?X.push(x):G.execute(x)||I(G,w)}}function H(G){W=G,I(G,o),G.reserved=()=>X.length?G.execute(X.shift()):I(G,o)}}function I(d,N){return d.queue.remove(d),N.push(d),d.queue=N,N===S?d.idleTimer.start():d.idleTimer.cancel(),d}function v(d){return new pe(d,3802)}function me(d,N){if(!Array.isArray(d))return me(Array.from(arguments));return new pe(d,N||(d.length?Ge(d)||25:0),r.shared.typeArrayMap)}function h(d){if(a)return d.reject(K.connection("CONNECTION_ENDED",r,r));if(S.length)return D(S.shift(),d);if(f.length)return L(f.shift(),d);b.length?D(b.shift(),d):u.push(d)}function D(d,N){return d.execute(N)?I(d,b):I(d,w)}function g(d){return new Promise((N,X)=>{d.state?d.active?Tt(r).cancel(d.state,N,X):d.cancelled={resolve:N,reject:X}:(u.remove(d),d.cancelled=!0,d.reject(K.generic("57014","canceling statement due to user request")),N())})}async function l({timeout:d=null}={}){if(a)return a;await 1;let N;return a=Promise.race([new Promise((X)=>d!==null&&(N=setTimeout(z,d*1000,X))),Promise.all(T.map((X)=>X.end()).concat(k.sql?k.sql.end({timeout:0}):[],s.sql?s.sql.end({timeout:0}):[]))]).then(()=>clearTimeout(N))}async function O(){await Promise.all(T.map((d)=>d.end()))}async function z(d){await Promise.all(T.map((N)=>N.terminate()));while(u.length)u.shift().reject(K.connection("CONNECTION_DESTROYED",r));d()}function L(d,N){return I(d,i),d.connect(N),d}function te(d){I(d,p)}function Ae(d){if(u.length===0)return I(d,S);let N=Math.ceil(u.length/(i.length+1)),X=!0;while(X&&u.length&&N-- >0){let V=u.shift();if(V.reserve)return V.reserve(d);X=d.execute(V)}X?I(d,b):I(d,w)}function _e(d,N){I(d,f),d.reserved=null,d.onclose&&(d.onclose(N),d.onclose=null),r.onclose&&r.onclose(d.id),u.length&&L(d,u.shift())}}function $n(e,t){if(e&&e.shared)return e;let r=process.env,s=(!e||typeof e==="string"?t:e)||{},{url:a,multihost:u}=Fn(e),i=[...a.searchParams].reduce((w,[A,T])=>(w[A]=T,w),{}),o=s.hostname||s.host||u||a.hostname||r.PGHOST||"localhost",f=s.port||a.port||r.PGPORT||5432,p=s.user||s.username||a.username||r.PGUSERNAME||r.PGUSER||Xn();s.no_prepare&&(s.prepare=!1),i.sslmode&&(i.ssl=i.sslmode,delete i.sslmode),"timeout"in s&&(console.log("The timeout option is deprecated, use idle_timeout instead"),s.idle_timeout=s.timeout),i.sslrootcert==="system"&&(i.ssl="verify-full");let S=["idle_timeout","connect_timeout","max_lifetime","max_pipeline","backoff","keep_alive"],b={max:globalThis.Cloudflare?3:10,ssl:!1,sslnegotiation:null,idle_timeout:null,connect_timeout:30,max_lifetime:Mn,max_pipeline:100,backoff:Bn,keep_alive:60,prepare:!0,debug:!1,fetch_types:!0,publications:"alltables",target_session_attrs:null};return{host:Array.isArray(o)?o:o.split(",").map((w)=>w.split(":")[0]),port:Array.isArray(f)?f:o.split(",").map((w)=>parseInt(w.split(":")[1]||f)),path:s.path||o.indexOf("/")>-1&&o+"/.s.PGSQL."+f,database:s.database||s.db||(a.pathname||"").slice(1)||r.PGDATABASE||p,user:p,pass:s.pass||s.password||a.password||r.PGPASSWORD||"",...Object.entries(b).reduce((w,[A,T])=>{let _=A in s?s[A]:(A in i)?i[A]==="disable"||i[A]==="false"?!1:i[A]:r["PG"+A.toUpperCase()]||T;return w[A]=typeof _==="string"&&S.includes(A)?+_:_,w},{}),connection:{application_name:r.PGAPPNAME||"postgres.js",...s.connection,...Object.entries(i).reduce((w,[A,T])=>((A in b)||(w[A]=T),w),{})},types:s.types||{},target_session_attrs:Pn(s,a,r),onnotice:s.onnotice,onnotify:s.onnotify,onclose:s.onclose,onparameter:s.onparameter,socket:s.socket,transform:jn(s.transform||{undefined:void 0}),parameters:{},shared:{retries:0,typeArrayMap:{}},...Yt(s.types)}}function Pn(e,t,r){let s=e.target_session_attrs||t.searchParams.get("target_session_attrs")||r.PGTARGETSESSIONATTRS;if(!s||["read-write","read-only","primary","standby","prefer-standby"].includes(s))return s;throw Error("target_session_attrs "+s+" is not supported")}function Bn(e){return(0.5+Math.random()/2)*Math.min(3**e/100,20)}function Mn(){return 60*(30+Math.random()*30)}function jn(e){return{undefined:e.undefined,column:{from:typeof e.column==="function"?e.column:e.column&&e.column.from,to:e.column&&e.column.to},value:{from:typeof e.value==="function"?e.value:e.value&&e.value.from,to:e.value&&e.value.to},row:{from:typeof e.row==="function"?e.row:e.row&&e.row.from,to:e.row&&e.row.to}}}function Fn(e){if(!e||typeof e!=="string")return{url:{searchParams:new Map}};let t=e;t=t.slice(t.indexOf("://")+3).split(/[?/]/)[0],t=decodeURIComponent(t.slice(t.indexOf("@")+1));let r=new URL(e.replace(t,t.split(",")[0]));return{url:{username:decodeURIComponent(r.username),password:decodeURIComponent(r.password),host:r.host,hostname:r.hostname,port:r.port,pathname:r.pathname,searchParams:r.searchParams},multihost:t.indexOf(",")>-1&&t}}function Xn(){try{return Un.userInfo().username}catch(e){return process.env.USERNAME||process.env.USER||process.env.LOGNAME}}var Ce=null;function or(){if(!Ce){if(!M.databaseUrl)throw Error("DATABASE_URL is not set");Ce=ar(M.databaseUrl,{max:10,idle_timeout:20,connect_timeout:15,ssl:M.databaseUrl.includes("sslmode=require")?{rejectUnauthorized:!1}:void 0,onnotice:()=>{}})}return Ce}async function ir(){if(Ce)await Ce.end({timeout:5}),Ce=null}async function cr(e){await e.unsafe("CREATE EXTENSION IF NOT EXISTS pgcrypto;"),await e.unsafe("CREATE EXTENSION IF NOT EXISTS vector;"),await e.unsafe(`
    CREATE TABLE IF NOT EXISTS threads (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      harness TEXT NOT NULL,
      external_id TEXT NOT NULL,
      host TEXT NOT NULL,
      cwd TEXT,
      project TEXT,
      title TEXT,
      parent_external_id TEXT,
      model TEXT,
      provider TEXT,
      started_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL,
      turn_count INT NOT NULL DEFAULT 0,
      user_turn_count INT NOT NULL DEFAULT 0,
      tool_call_count INT NOT NULL DEFAULT 0,
      signal_tier TEXT NOT NULL DEFAULT 'normal',
      signal_reason TEXT,
      outcome TEXT NOT NULL DEFAULT 'active',
      superseded_by UUID REFERENCES threads(id) ON DELETE SET NULL,
      summary TEXT,
      tags TEXT[] NOT NULL DEFAULT '{}',
      source_path TEXT,
      source_cursor BIGINT NOT NULL DEFAULT 0,
      raw_meta JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      fts TSVECTOR GENERATED ALWAYS AS (
        setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(project, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(summary, '')), 'B')
      ) STORED,
      UNIQUE (harness, host, external_id)
    );
  `),await e.unsafe(`
    CREATE INDEX IF NOT EXISTS idx_threads_updated_at ON threads (updated_at DESC);
    CREATE INDEX IF NOT EXISTS idx_threads_harness_project ON threads (harness, project);
    CREATE INDEX IF NOT EXISTS idx_threads_signal_outcome ON threads (signal_tier, outcome);
    CREATE INDEX IF NOT EXISTS idx_threads_fts ON threads USING GIN (fts);
    CREATE INDEX IF NOT EXISTS idx_threads_tags ON threads USING GIN (tags);
  `),await e.unsafe(`
    CREATE TABLE IF NOT EXISTS thread_events (
      id BIGSERIAL PRIMARY KEY,
      thread_id UUID NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
      seq INT NOT NULL,
      external_event_id TEXT,
      parent_event_id TEXT,
      role TEXT NOT NULL,
      ts TIMESTAMPTZ,
      content TEXT NOT NULL,
      tool_name TEXT,
      is_error BOOLEAN NOT NULL DEFAULT FALSE,
      original_bytes INT,
      content_sha256 TEXT,
      meta JSONB NOT NULL DEFAULT '{}'::jsonb,
      fts TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', left(content, 65536))) STORED,
      UNIQUE (thread_id, seq)
    );
  `),await e.unsafe(`
    CREATE INDEX IF NOT EXISTS idx_thread_events_thread_seq ON thread_events (thread_id, seq);
    CREATE INDEX IF NOT EXISTS idx_thread_events_fts ON thread_events USING GIN (fts);
  `),await e.unsafe(`
    CREATE TABLE IF NOT EXISTS thread_chunks (
      id BIGSERIAL PRIMARY KEY,
      thread_id UUID NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
      chunk_index INT NOT NULL,
      seq_start INT NOT NULL,
      seq_end INT NOT NULL,
      content TEXT NOT NULL,
      content_sha256 TEXT NOT NULL,
      embedding vector(${M.embedDims}),
      embedded_model TEXT,
      fts TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', content)) STORED,
      UNIQUE (thread_id, chunk_index)
    );
  `),await e.unsafe(`
    CREATE INDEX IF NOT EXISTS idx_thread_chunks_thread ON thread_chunks (thread_id, chunk_index);
    CREATE INDEX IF NOT EXISTS idx_thread_chunks_fts ON thread_chunks USING GIN (fts);
    CREATE INDEX IF NOT EXISTS idx_thread_chunks_pending_embed ON thread_chunks (id) WHERE embedding IS NULL;
  `),await e.unsafe(`
    CREATE INDEX IF NOT EXISTS idx_thread_chunks_embedding_hnsw
    ON thread_chunks USING hnsw (embedding vector_cosine_ops);
  `)}function wt(e){return"["+e.map((t)=>Number.isFinite(t)?t.toFixed(6):"0").join(",")+"]"}async function Nt(e,t){if(!M.embedEnabled||e.length===0)return null;let r=t==="query"?M.embedQueryPrefix:M.embedDocPrefix,s=e.map((a)=>r+a);try{let a=await fetch(`${M.embedBaseUrl}/embeddings`,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer unused"},body:JSON.stringify({model:M.embedModel,input:s}),signal:AbortSignal.timeout(15000)});if(!a.ok)return console.error(`[ariadne/embed] HTTP ${a.status}: ${(await a.text()).slice(0,200)}`),null;let u=await a.json();if(!Array.isArray(u.data)||u.data.length!==e.length)return null;return[...u.data].sort((o,f)=>o.index-f.index).map((o)=>o.embedding)}catch(a){return console.error("[ariadne/embed] error:",a instanceof Error?a.message:String(a)),null}}async function ur(e,t,r){if(!M.rerankEnabled||t.length===0)return null;try{let s=await fetch(`${M.rerankBaseUrl}/rerank`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({model:M.rerankModel,query:e,documents:t,top_n:Math.min(r,t.length)}),signal:AbortSignal.timeout(M.rerankTimeoutMs)});if(!s.ok)return console.error(`[ariadne/rerank] HTTP ${s.status}: ${(await s.text()).slice(0,200)}`),null;let a=await s.json();return Array.isArray(a.results)?a.results:null}catch(s){return console.error("[ariadne/rerank] error:",s instanceof Error?s.message:String(s)),null}}function lr(e){if(!M.embedEnabled)return()=>{};let t=!1,r=!1,s=async()=>{if(t||r)return;r=!0;try{while(!t){let u=await e`
          SELECT id, content
          FROM thread_chunks
          WHERE embedding IS NULL
          ORDER BY id ASC
          LIMIT ${M.embedBatchSize}
        `;if(u.length===0)break;let i=await Nt(u.map((o)=>o.content),"doc");if(!i)break;for(let o=0;o<u.length;o++){let f=wt(i[o]);await e`
            UPDATE thread_chunks
            SET embedding = ${f}::vector,
                embedded_model = ${M.embedModel}
            WHERE id = ${u[o].id}
          `}}}catch(u){console.error("[ariadne/embed-worker] error:",u instanceof Error?u.message:String(u))}finally{r=!1}},a=setInterval(s,M.embedPollMs);return s(),()=>{t=!0,clearInterval(a)}}var xn=[/^\/(private\/)?tmp(\/|$)/,/\/lab-papers-(fixture|accept|candidate)/,/\/research-\d+\./,/\/epoch2_twin(\/|$)/,/\/\.worktrees\/.*test/i],zn=new Set(["edit","write","bash","codemode","swarm_run","apply_patch","write_to_file","replace_file_content","multi_replace_file_content"]);function dr(e){if(!e)return null;let t=e.replace(/\/+$/,"");if(!t||t==="/Users/falke"||t==="~")return"home";let r=t.match(/\/Developer\/repos\/(?:public|private)\/([^/]+)/);if(r)return r[1];let s=t.match(/\/Developer\/repos\/external\/([^/]+\/[^/]+)/);if(s)return s[1];let a=t.match(/\/Developer\/lab\/([^/]+)/);if(a)return a[1];let u=t.match(/\/Developer\/\.worktrees\/([^/]+)/);if(u)return u[1];let i=t.match(/\/Volumes\/Mimi\/Developer\/[^/]+\/[^/]+\/([^/]+)/);if(i)return i[1];let o=t.split("/").filter(Boolean);return o[o.length-1]??null}function At(e,t,r){if(e&&e.trim().length>0)return e.trim().slice(0,180);let s=t.find((a)=>a.role==="user"&&a.content.trim().length>0);if(s){let a=s.content.replace(/\s+/g," ").trim().slice(0,120);if(a.length>0)return a}return r?`${r} session`:null}function fr(e,t,r,s){let a=t.filter((T)=>T.role==="user"&&T.content.trim().length>0),u=t.filter((T)=>T.role==="assistant"&&T.content.trim().length>0),i=t.filter((T)=>T.role==="tool_summary"),o=a.length,f=o+u.length,p=i.length,S=a.reduce((T,_)=>T+_.content.length,0)+u.reduce((T,_)=>T+_.content.length,0),b=i.some((T)=>T.tool_name&&zn.has(T.tool_name)),w=i.filter((T)=>T.is_error).length,A=Math.max(0,new Date(s).getTime()-new Date(r).getTime());if(o===0)return{signal_tier:"slop",signal_reason:"no_user_turns",user_turn_count:o,turn_count:f,tool_call_count:p};if(e&&xn.some((T)=>T.test(e)))return{signal_tier:"slop",signal_reason:"scratch_or_fixture_cwd",user_turn_count:o,turn_count:f,tool_call_count:p};if(u.length===0)return{signal_tier:"slop",signal_reason:"aborted_before_reply",user_turn_count:o,turn_count:f,tool_call_count:p};if(o===1&&S<280&&p===0)return{signal_tier:"slop",signal_reason:"trivial_one_shot",user_turn_count:o,turn_count:f,tool_call_count:p};if(p>=4&&w/p>=0.75&&o<=1)return{signal_tier:"slop",signal_reason:"failing_tool_loop",user_turn_count:o,turn_count:f,tool_call_count:p};if(o>=4||o>=2&&b&&S>=2500||S>=6000&&A>=120000)return{signal_tier:"high",signal_reason:o>=4?"multi_turn_steered":"substantive_work",user_turn_count:o,turn_count:f,tool_call_count:p};if(o<=2&&S<1500&&!b)return{signal_tier:"ephemeral",signal_reason:"short_lookup",user_turn_count:o,turn_count:f,tool_call_count:p};return{signal_tier:"normal",signal_reason:"standard_session",user_turn_count:o,turn_count:f,tool_call_count:p}}import{createHash as Hn}from"crypto";var Gn=2000,Wn=2800;function Yn(e){let t=e.role==="user"?"USER: ":e.role==="assistant"?"ASSISTANT: ":e.role==="compaction"?"COMPACTION: ":e.role==="tool_summary"?`TOOL(${e.tool_name??"tool"}${e.is_error?" ERROR":""}): `:"NOTE: ",r=e.content.trim();if(!r)return"";let s=r.length>1800?r.slice(0,1800)+"\u2026":r;return t+s}function mr(e,t){let r=[],s=[],a=0,u=-1,i=-1,o=()=>{if(s.length===0)return;let f=e?`${e}

${s.join(`

`)}`:s.join(`

`),p=Hn("sha256").update(f).digest("hex");r.push({chunk_index:r.length,seq_start:u,seq_end:i,content:f,content_sha256:p}),s=[],a=0,u=-1,i=-1};for(let f of t){let p=Yn(f);if(!p)continue;if(a>0&&a+p.length+2>Wn)o();if(u===-1)u=f.seq;if(i=f.seq,s.push(p),a+=p.length+2,a>=Gn)o()}return o(),r}async function hr(e,t){if(!t.harness||!t.external_id||!t.host)throw Error("harness, external_id, and host are required");let r=t.project??dr(t.cwd),s=Array.isArray(t.events)?t.events:[];return await e.begin(async(a)=>{let i=(await a`
      SELECT id, signal_tier, signal_reason, raw_meta, title
      FROM threads
      WHERE harness = ${t.harness}
        AND host = ${t.host}
        AND external_id = ${t.external_id}
      FOR UPDATE
    `)[0],o=Boolean(i?.raw_meta?.manual_triage),f={...i?.raw_meta??{},...t.raw_meta??{}},p=At(t.title??i?.title,s,r),[S]=await a`
      INSERT INTO threads (
        harness, external_id, host, cwd, project, title,
        parent_external_id, model, provider,
        started_at, updated_at, source_path, source_cursor, tags, raw_meta
      ) VALUES (
        ${t.harness},
        ${t.external_id},
        ${t.host},
        ${t.cwd??null},
        ${r},
        ${p},
        ${t.parent_external_id??null},
        ${t.model??null},
        ${t.provider??null},
        ${t.started_at}::timestamptz,
        ${t.updated_at}::timestamptz,
        ${t.source_path??null},
        ${t.source_cursor??0},
        ${t.tags??[]},
        ${a.json(f)}
      )
      ON CONFLICT (harness, host, external_id) DO UPDATE SET
        cwd = COALESCE(EXCLUDED.cwd, threads.cwd),
        project = COALESCE(EXCLUDED.project, threads.project),
        title = COALESCE(EXCLUDED.title, threads.title),
        parent_external_id = COALESCE(EXCLUDED.parent_external_id, threads.parent_external_id),
        model = COALESCE(EXCLUDED.model, threads.model),
        provider = COALESCE(EXCLUDED.provider, threads.provider),
        started_at = LEAST(threads.started_at, EXCLUDED.started_at),
        updated_at = GREATEST(threads.updated_at, EXCLUDED.updated_at),
        source_path = COALESCE(EXCLUDED.source_path, threads.source_path),
        source_cursor = GREATEST(threads.source_cursor, EXCLUDED.source_cursor),
        raw_meta = EXCLUDED.raw_meta
      RETURNING id
    `,b=S.id;for(let v of s)await a`
        INSERT INTO thread_events (
          thread_id, seq, external_event_id, parent_event_id,
          role, ts, content, tool_name, is_error,
          original_bytes, content_sha256, meta
        ) VALUES (
          ${b}::uuid,
          ${v.seq},
          ${v.external_event_id??null},
          ${v.parent_event_id??null},
          ${v.role},
          ${v.ts?v.ts:null}::timestamptz,
          ${v.content},
          ${v.tool_name??null},
          ${Boolean(v.is_error)},
          ${v.original_bytes??null},
          ${v.content_sha256??null},
          ${a.json(v.meta??{})}
        )
        ON CONFLICT (thread_id, seq) DO UPDATE SET
          external_event_id = EXCLUDED.external_event_id,
          parent_event_id = EXCLUDED.parent_event_id,
          role = EXCLUDED.role,
          ts = EXCLUDED.ts,
          content = EXCLUDED.content,
          tool_name = EXCLUDED.tool_name,
          is_error = EXCLUDED.is_error,
          original_bytes = EXCLUDED.original_bytes,
          content_sha256 = EXCLUDED.content_sha256,
          meta = EXCLUDED.meta
      `;let w=await a`
      SELECT seq, external_event_id, parent_event_id, role,
             ts::text as ts, content, tool_name, is_error,
             original_bytes, content_sha256
      FROM thread_events
      WHERE thread_id = ${b}::uuid
      ORDER BY seq ASC
    `,A=fr(t.cwd,w,t.started_at,t.updated_at),T=o?i.signal_tier:A.signal_tier,_=o?i.signal_reason??A.signal_reason:A.signal_reason,B=At(t.title??i?.title,w,r);await a`
      UPDATE threads
      SET title = COALESCE(${B}, title),
          turn_count = ${A.turn_count},
          user_turn_count = ${A.user_turn_count},
          tool_call_count = ${A.tool_call_count},
          signal_tier = ${T},
          signal_reason = ${_}
      WHERE id = ${b}::uuid
    `;let k=[`[${t.harness}/${t.host}]`,r?`project:${r}`:"",B?`title:${B}`:""].filter(Boolean).join(" "),Z=mr(k,w),Q=await a`
      SELECT chunk_index, content_sha256
      FROM thread_chunks
      WHERE thread_id = ${b}::uuid
    `,q=new Map(Q.map((v)=>[v.chunk_index,v.content_sha256])),I=0;for(let v of Z){if(q.get(v.chunk_index)===v.content_sha256)continue;I++,await a`
        INSERT INTO thread_chunks (
          thread_id, chunk_index, seq_start, seq_end, content, content_sha256, embedding, embedded_model
        ) VALUES (
          ${b}::uuid,
          ${v.chunk_index},
          ${v.seq_start},
          ${v.seq_end},
          ${v.content},
          ${v.content_sha256},
          NULL,
          NULL
        )
        ON CONFLICT (thread_id, chunk_index) DO UPDATE SET
          seq_start = EXCLUDED.seq_start,
          seq_end = EXCLUDED.seq_end,
          content = EXCLUDED.content,
          content_sha256 = EXCLUDED.content_sha256,
          embedding = CASE
            WHEN thread_chunks.content_sha256 = EXCLUDED.content_sha256
            THEN thread_chunks.embedding
            ELSE NULL
          END,
          embedded_model = CASE
            WHEN thread_chunks.content_sha256 = EXCLUDED.content_sha256
            THEN thread_chunks.embedded_model
            ELSE NULL
          END
      `}return await a`
      DELETE FROM thread_chunks
      WHERE thread_id = ${b}::uuid
        AND chunk_index >= ${Z.length}
    `,{thread_id:b,signal_tier:T,signal_reason:_,events_upserted:s.length,chunks_total:Z.length,chunks_changed:I}})}var pr={high:1.2,normal:1,ephemeral:0.85,slop:0.45};async function tt(e,t){let r=(t.query??"").trim(),s=Math.max(1,Math.min(50,t.limit??10)),a=Math.max(s*3,M.rerankPool),u=t.harness?Array.isArray(t.harness)?t.harness:[t.harness]:null,i=Boolean(t.include_slop),o=Boolean(t.include_superseded),f=t.signal_tiers?.length?t.signal_tiers:null,p=t.outcomes?.length?t.outcomes:null,S=(h)=>{let D=[],g=[],l=(O,z)=>{g.push(z),D.push(O(g.length))};if(u&&u.length>0)l((O)=>`${h}.harness = ANY($${O}::text[])`,u);if(t.project)l((O)=>`${h}.project = $${O}`,t.project);if(t.host)l((O)=>`${h}.host = $${O}`,t.host);if(t.since)l((O)=>`${h}.updated_at >= $${O}::timestamptz`,t.since);if(t.until)l((O)=>`${h}.updated_at <= $${O}::timestamptz`,t.until);if(f)l((O)=>`${h}.signal_tier = ANY($${O}::text[])`,f);else if(!i)D.push(`${h}.signal_tier <> 'slop'`);if(p)l((O)=>`${h}.outcome = ANY($${O}::text[])`,p);else if(!o)D.push(`${h}.outcome <> 'superseded'`);return{whereSql:D.length>0?"AND "+D.join(" AND "):"",params:g}},b=(async()=>{if(!r)return[];let{whereSql:h,params:D}=S("t");D.push(r);let g=D.length;D.push(a);let l=D.length,O=`
      SELECT
        t.id::text AS thread_id,
        t.harness,
        t.external_id,
        t.host,
        t.project,
        t.cwd,
        t.title,
        t.summary,
        t.signal_tier,
        t.outcome,
        t.superseded_by::text AS superseded_by,
        t.tags,
        t.started_at::text AS started_at,
        t.updated_at::text AS updated_at,
        t.user_turn_count,
        t.turn_count,
        c.chunk_index,
        c.seq_start,
        c.seq_end,
        c.content,
        (ts_rank_cd(c.fts, websearch_to_tsquery('english', $${g})) +
         0.5 * ts_rank_cd(t.fts, websearch_to_tsquery('english', $${g}))) AS rank_score
      FROM thread_chunks c
      JOIN threads t ON t.id = c.thread_id
      WHERE (c.fts @@ websearch_to_tsquery('english', $${g})
          OR t.fts @@ websearch_to_tsquery('english', $${g}))
        ${h}
      ORDER BY rank_score DESC
      LIMIT $${l}
    `;return await e.unsafe(O,D)})(),w=(async()=>{if(!r)return{rows:[],usedVector:!1};let h=await Nt([r],"query");if(!h||!h[0])return{rows:[],usedVector:!1};let D=wt(h[0]),{whereSql:g,params:l}=S("t");l.push(D);let O=l.length;l.push(a);let z=l.length,L=`
      SELECT
        t.id::text AS thread_id,
        t.harness,
        t.external_id,
        t.host,
        t.project,
        t.cwd,
        t.title,
        t.summary,
        t.signal_tier,
        t.outcome,
        t.superseded_by::text AS superseded_by,
        t.tags,
        t.started_at::text AS started_at,
        t.updated_at::text AS updated_at,
        t.user_turn_count,
        t.turn_count,
        c.chunk_index,
        c.seq_start,
        c.seq_end,
        c.content,
        (1.0 - (c.embedding <=> $${O}::vector)) AS rank_score
      FROM thread_chunks c
      JOIN threads t ON t.id = c.thread_id
      WHERE c.embedding IS NOT NULL
        ${g}
      ORDER BY c.embedding <=> $${O}::vector ASC
      LIMIT $${z}
    `;return{rows:await e.unsafe(L,l),usedVector:!0}})(),[A,T]=await Promise.all([b,w]),_=60,B=new Map;A.forEach((h,D)=>{let g=`${h.thread_id}:${h.chunk_index}`,l=B.get(g),O=1/(60+D+1);if(l)l.rrf+=O;else B.set(g,{row:h,rrf:O})}),T.rows.forEach((h,D)=>{let g=`${h.thread_id}:${h.chunk_index}`,l=B.get(g),O=1/(60+D+1);if(l)l.rrf+=O;else B.set(g,{row:h,rrf:O})});let k=Date.now(),Z=new Map;for(let{row:h,rrf:D}of B.values()){let g=pr[h.signal_tier]??1,O=1+0.15/(1+Math.max(0,(k-new Date(h.updated_at).getTime())/86400000)/14),z=D*g*O,L=Z.get(h.thread_id);if(!L||z>L.score)Z.set(h.thread_id,{row:h,score:z})}let Q=[...Z.values()].sort((h,D)=>D.score-h.score).slice(0,M.rerankPool),q=!1,I=t.rerank!==!1&&M.rerankEnabled&&Q.length>1,v=new Map;if(I){let h=Q.map((g)=>g.row.content.slice(0,2400)),D=await ur(r,h,Math.min(Q.length,s*2));if(D&&D.length>0){q=!0;let g=[];for(let l of D){let O=Q[l.index];if(!O)continue;let z=pr[O.row.signal_tier]??1;v.set(O.row.thread_id,l.relevance_score),g.push({row:O.row,score:l.relevance_score*z})}Q=g.sort((l,O)=>O.score-l.score)}}return{hits:Q.slice(0,s).map(({row:h,score:D})=>({thread_id:h.thread_id,harness:h.harness,external_id:h.external_id,host:h.host,project:h.project,cwd:h.cwd,title:h.title,summary:h.summary,signal_tier:h.signal_tier,outcome:h.outcome,superseded_by:h.superseded_by,tags:h.tags??[],started_at:h.started_at,updated_at:h.updated_at,user_turn_count:h.user_turn_count,turn_count:h.turn_count,score:Number(D.toFixed(6)),rerank_score:v.has(h.thread_id)?Number(v.get(h.thread_id).toFixed(6)):null,snippet:h.content.slice(0,600),chunk_index:h.chunk_index,seq_start:h.seq_start,seq_end:h.seq_end})),mode:T.usedVector?"hybrid":"fts_only",reranked:q}}var Kn=[{name:"thread_search",description:"Search across unified harness threads (Pi, Agy, Aberrant) using hybrid full-text + semantic vector search and reranking. Hides slop and superseded threads by default.",inputSchema:{type:"object",properties:{query:{type:"string",description:"Search query"},harness:{type:"string",enum:["pi","agy","aberrant","claude","codex","amp","other"]},project:{type:"string",description:"Filter by project slug"},host:{type:"string",description:"Filter by host (e.g. thanatos)"},include_slop:{type:"boolean",default:!1},include_superseded:{type:"boolean",default:!1},limit:{type:"integer",minimum:1,maximum:50,default:10}},required:["query"]}},{name:"thread_get",description:"Fetch metadata and normalized events for a specific thread by UUID or external_id.",inputSchema:{type:"object",properties:{id:{type:"string",description:"Thread UUID or external_id"},offset:{type:"integer",minimum:0,default:0},limit:{type:"integer",minimum:1,maximum:200,default:60}},required:["id"]}},{name:"thread_mark",description:"Curate a thread's signal_tier, outcome (shipped/dead_end/abandoned/superseded/reference), superseded_by link, summary, or tags.",inputSchema:{type:"object",properties:{id:{type:"string",description:"Thread UUID"},signal_tier:{type:"string",enum:["high","normal","ephemeral","slop"]},outcome:{type:"string",enum:["active","shipped","dead_end","abandoned","superseded","reference"]},superseded_by:{type:"string",description:"UUID of newer thread that replaces this one"},summary:{type:"string"},tags:{type:"array",items:{type:"string"}}},required:["id"]}},{name:"thread_stats",description:"Return counts of unified threads by harness, signal_tier, outcome, and embedding coverage.",inputSchema:{type:"object",properties:{}}}];async function Ot(e,t,r=0,s=60){let u=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?await e`
        SELECT id::text, harness, external_id, host, cwd, project, title,
               parent_external_id, model, provider,
               started_at::text, updated_at::text,
               turn_count, user_turn_count, tool_call_count,
               signal_tier, signal_reason, outcome,
               superseded_by::text, summary, tags, source_path, raw_meta
        FROM threads
        WHERE id = ${t}::uuid OR external_id = ${t}
        LIMIT 1
      `:await e`
        SELECT id::text, harness, external_id, host, cwd, project, title,
               parent_external_id, model, provider,
               started_at::text, updated_at::text,
               turn_count, user_turn_count, tool_call_count,
               signal_tier, signal_reason, outcome,
               superseded_by::text, summary, tags, source_path, raw_meta
        FROM threads
        WHERE external_id = ${t}
        ORDER BY updated_at DESC
        LIMIT 1
      `;if(u.length===0)return null;let i=u[0],o=await e`
    SELECT seq, external_event_id, parent_event_id, role,
           ts::text, content, tool_name, is_error, original_bytes
    FROM thread_events
    WHERE thread_id = ${i.id}::uuid
    ORDER BY seq ASC
    OFFSET ${Math.max(0,r)}
    LIMIT ${Math.max(1,Math.min(200,s))}
  `;return{thread:i,events:o}}async function Rt(e,t,r){let s=await e`
    SELECT id::text, raw_meta FROM threads WHERE id = ${t}::uuid
  `;if(s.length===0)return null;let a={...s[0].raw_meta??{},...r.signal_tier?{manual_triage:!0}:{}},[u]=await e`
    UPDATE threads
    SET signal_tier = COALESCE(${r.signal_tier??null}, signal_tier),
        outcome = COALESCE(${r.outcome??null}, outcome),
        superseded_by = CASE
          WHEN ${r.superseded_by!==void 0} THEN ${r.superseded_by??null}::uuid
          ELSE superseded_by
        END,
        summary = CASE
          WHEN ${r.summary!==void 0} THEN ${r.summary??null}
          ELSE summary
        END,
        tags = CASE
          WHEN ${r.tags!==void 0} THEN ${r.tags??[]}::text[]
          ELSE tags
        END,
        raw_meta = ${e.json(a)}
    WHERE id = ${t}::uuid
    RETURNING id::text, harness, external_id, title, signal_tier, outcome, superseded_by::text, summary, tags
  `;return u}async function vt(e){let[t]=await e`
    SELECT
      count(*)::int AS threads,
      (SELECT count(*)::int FROM thread_events) AS events,
      (SELECT count(*)::int FROM thread_chunks) AS chunks,
      (SELECT count(*)::int FROM thread_chunks WHERE embedding IS NOT NULL) AS chunks_embedded
    FROM threads
  `,r=await e`
    SELECT harness, count(*)::int AS count FROM threads GROUP BY harness ORDER BY count DESC
  `,s=await e`
    SELECT signal_tier, count(*)::int AS count FROM threads GROUP BY signal_tier ORDER BY count DESC
  `,a=await e`
    SELECT outcome, count(*)::int AS count FROM threads GROUP BY outcome ORDER BY count DESC
  `;return{totals:t,by_harness:r,by_signal_tier:s,by_outcome:a}}async function _r(e,t){let r=t?.id??null,s=t?.method,a=t?.params??{};if(s==="initialize")return{jsonrpc:"2.0",id:r,result:{protocolVersion:"2025-03-26",capabilities:{tools:{}},serverInfo:{name:"ariadne",version:"0.1.0"}}};if(s==="notifications/initialized")return null;if(s==="tools/list")return{jsonrpc:"2.0",id:r,result:{tools:Kn}};if(s==="tools/call"){let u=a?.name,i=a?.arguments??{};try{let o;if(u==="thread_search")o=await tt(e,i);else if(u==="thread_get")o=await Ot(e,String(i.id??""),i.offset??0,i.limit??60);else if(u==="thread_mark")o=await Rt(e,String(i.id??""),i);else if(u==="thread_stats")o=await vt(e);else return{jsonrpc:"2.0",id:r,error:{code:-32601,message:`Unknown tool: ${u}`}};return{jsonrpc:"2.0",id:r,result:{content:[{type:"text",text:JSON.stringify(o,null,2)}]}}}catch(o){return{jsonrpc:"2.0",id:r,result:{isError:!0,content:[{type:"text",text:o instanceof Error?o.message:String(o)}]}}}}return{jsonrpc:"2.0",id:r,error:{code:-32601,message:`Method not found: ${s}`}}}function ce(e,t=200){return new Response(JSON.stringify(e),{status:t,headers:{"content-type":"application/json; charset=utf-8"}})}function Vn(e){if(!M.apiKey)return!0;let t=e.headers.get("authorization")??"";if(!t.startsWith("Bearer "))return!1;let r=t.slice(7),s=Buffer.from(r),a=Buffer.from(M.apiKey);if(s.length!==a.length)return!1;return Qn(s,a)}async function Jn(){let e=or();console.log("[ariadne] running migrations..."),await cr(e),console.log("[ariadne] migrations complete");let t=lr(e),r=Bun.serve({port:M.port,async fetch(a){let u=new URL(a.url),i=u.pathname;if(i==="/healthz"&&a.method==="GET")try{return await e`SELECT 1`,ce({ok:!0,service:"ariadne"})}catch(o){return ce({ok:!1,error:o instanceof Error?o.message:String(o)},503)}if(!Vn(a))return ce({error:"unauthorized"},401);try{if(i==="/v1/ingest"&&a.method==="POST"){let p=await a.json(),S=await hr(e,p);return ce(S,200)}if(i==="/v1/search"&&a.method==="POST"){let p=await a.json(),S=await tt(e,p);return ce(S,200)}if(i==="/v1/stats"&&a.method==="GET")return ce(await vt(e),200);if(i==="/v1/threads"&&a.method==="GET"){let p=Math.max(1,Math.min(100,Number(u.searchParams.get("limit")??"30"))),S=Math.max(0,Number(u.searchParams.get("offset")??"0")),b=u.searchParams.get("harness"),w=u.searchParams.get("project"),A=u.searchParams.get("include_slop")==="true",T=await e`
            SELECT id::text, harness, external_id, host, cwd, project, title,
                   started_at::text, updated_at::text,
                   turn_count, user_turn_count, tool_call_count,
                   signal_tier, signal_reason, outcome, superseded_by::text, summary, tags
            FROM threads
            WHERE (${b}::text IS NULL OR harness = ${b})
              AND (${w}::text IS NULL OR project = ${w})
              AND (${A}::boolean OR signal_tier <> 'slop')
            ORDER BY updated_at DESC
            OFFSET ${S}
            LIMIT ${p}
          `;return ce({threads:T},200)}let o=i.match(/^\/v1\/threads\/([^/]+)\/mark$/);if(o&&a.method==="PATCH"){let p=decodeURIComponent(o[1]),S=await a.json(),b=await Rt(e,p,S);if(!b)return ce({error:"not_found"},404);return ce(b,200)}let f=i.match(/^\/v1\/threads\/([^/]+)$/);if(f&&a.method==="GET"){let p=decodeURIComponent(f[1]),S=Number(u.searchParams.get("offset")??"0"),b=Number(u.searchParams.get("limit")??"80"),w=await Ot(e,p,S,b);if(!w)return ce({error:"not_found"},404);return ce(w,200)}if(i==="/mcp"&&a.method==="POST"){let p=await a.json(),S=await _r(e,p);if(S===null)return new Response(null,{status:202});return ce(S,200)}return ce({error:"not_found"},404)}catch(o){return console.error("[ariadne] request error:",o),ce({error:o instanceof Error?o.message:String(o)},500)}}});console.log(`[ariadne] listening on :${r.port}`);let s=async()=>{console.log("[ariadne] shutting down..."),t(),r.stop(!0),await ir(),process.exit(0)};process.on("SIGTERM",s),process.on("SIGINT",s)}Jn().catch((e)=>{console.error("[ariadne] fatal startup error:",e),process.exit(1)});
