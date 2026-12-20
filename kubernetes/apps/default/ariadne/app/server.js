// @bun
import{createHash as _r,timingSafeEqual as Xt}from"crypto";var gr=/^[a-zA-Z0-9._-]+$/;function ze(e){return _r("sha256").update(e,"utf8").digest()}function ct(e,t){let n=e.trim();if(n.length>0&&gr.test(n))return n;return`key-${t}`}function zt(e){let t=[],n=(e.ARIADNE_API_KEYS??"").trim();if(n.length>0)if(n.startsWith("{")){let i;try{i=JSON.parse(n)}catch{throw Error("ARIADNE_API_KEYS contains invalid JSON")}if(!i||typeof i!=="object"||Array.isArray(i))throw Error("ARIADNE_API_KEYS JSON must be an object mapping identity to token");let o=1;for(let[c,a]of Object.entries(i)){if(typeof a!=="string")continue;let m=a.trim();if(!m)continue;t.push({identity:ct(c,o++),token:m})}}else{let i=n.split(/[,\n]+/),o=1;for(let c of i){let a=c.trim();if(!a)continue;let m=a.indexOf(":"),h=a.indexOf("="),b=-1;if(m>0&&(h===-1||m<h))b=m;else if(h>0&&m===-1)b=h;if(b>0){let I=ct(a.slice(0,b),o++),p=a.slice(b+1).trim();if(p)t.push({identity:I,token:p})}else t.push({identity:`key-${o++}`,token:a})}}let s=(e.ARIADNE_API_KEY??"").trim();if(s.length>0){let i=ct(e.ARIADNE_API_KEY_IDENTITY??"pi",t.length+1),o=ze(s);if(!t.some((a)=>Xt(ze(a.token),o)))t.push({identity:i,token:s})}return t.map(({identity:i,token:o})=>({identity:i,digest:ze(o)}))}function Er(e,t){if(t.length===0)return{ok:!0,identity:"anonymous"};let n=e??"";if(!n.startsWith("Bearer "))return{ok:!1,identity:null};let s=n.slice(7);if(s.length===0)return{ok:!1,identity:null};let i=ze(s),o=null;for(let c of t)if(Xt(i,c.digest)&&o===null)o=c.identity;if(o!==null)return{ok:!0,identity:o};return{ok:!1,identity:null}}function Ht(e,t){return Er(e.headers.get("authorization"),t)}var M={port:Number(process.env.PORT??"8080"),databaseUrl:process.env.DATABASE_URL??"",apiKey:process.env.ARIADNE_API_KEY??"",apiKeys:zt({ARIADNE_API_KEYS:process.env.ARIADNE_API_KEYS,ARIADNE_API_KEY:process.env.ARIADNE_API_KEY,ARIADNE_API_KEY_IDENTITY:process.env.ARIADNE_API_KEY_IDENTITY}),embedBaseUrl:(process.env.ARIADNE_EMBED_BASE_URL??"http://embedding.default.svc.cluster.local:8000/v1").replace(/\/+$/,""),embedModel:process.env.ARIADNE_EMBED_MODEL??"pplx-embed-v2-context-0.6b",embedDims:Number(process.env.ARIADNE_EMBED_DIMS??"1024"),embedQueryPrefix:process.env.ARIADNE_EMBED_QUERY_PREFIX??"[Q] ",embedDocPrefix:process.env.ARIADNE_EMBED_DOC_PREFIX??"[D] ",embedEnabled:(process.env.ARIADNE_EMBED_ENABLED??"true").toLowerCase()!=="false",embedPollMs:Number(process.env.ARIADNE_EMBED_POLL_MS??"5000"),embedBatchSize:Number(process.env.ARIADNE_EMBED_BATCH_SIZE??"16"),rerankBaseUrl:(process.env.ARIADNE_RERANK_BASE_URL??"http://pplx-decider-l4.default.svc.cluster.local:8000/v1").replace(/\/+$/,""),rerankModel:process.env.ARIADNE_RERANK_MODEL??"perplexity-ai/pplx-decider-flash-v1.3",rerankEnabled:(process.env.ARIADNE_RERANK_ENABLED??"true").toLowerCase()!=="false",rerankPool:Number(process.env.ARIADNE_RERANK_POOL??"20"),rerankTimeoutMs:Number(process.env.ARIADNE_RERANK_TIMEOUT_MS??"10000")};import Xr from"os";import zr from"fs";var He=new Map,ut=new Map,lt=Symbol("OriginError"),ve={};class me extends Promise{constructor(e,t,n,s,i={}){let o,c;super((a,m)=>{o=a,c=m});this.tagged=Array.isArray(e)&&Array.isArray(e.raw),this.strings=e,this.args=t,this.handler=n,this.canceller=s,this.options=i,this.state=null,this.statement=null,this.resolve=(a)=>(this.active=!1,o(a)),this.reject=(a)=>(this.active=!1,c(a)),this.active=!1,this.cancelled=null,this.executed=!1,this.signature="",this[lt]=this.handler.debug?Error():this.tagged&&yr(this.strings)}get origin(){return(this.handler.debug?this[lt].stack:this.tagged&&ut.has(this.strings)?ut.get(this.strings):ut.set(this.strings,this[lt].stack).get(this.strings))||""}static get[Symbol.species](){return Promise}cancel(){return this.canceller&&(this.canceller(this),this.canceller=null)}simple(){return this.options.simple=!0,this.options.prepare=!1,this}async readable(){return this.simple(),this.streaming=!0,this}async writable(){return this.simple(),this.streaming=!0,this}cursor(e=1,t){if(this.options.simple=!1,typeof e==="function")t=e,e=1;if(this.cursorRows=e,typeof t==="function")return this.cursorFn=t,this;let n;return{[Symbol.asyncIterator]:()=>({next:()=>{if(this.executed&&!this.active)return{done:!0};n&&n();let s=new Promise((i,o)=>{this.cursorFn=(c)=>(i({value:c,done:!1}),new Promise((a)=>n=a)),this.resolve=()=>(this.active=!1,i({done:!0})),this.reject=(c)=>(this.active=!1,o(c))});return this.execute(),s},return(){return n&&n(ve),{done:!0}}})}}describe(){return this.options.simple=!1,this.onlyDescribe=this.options.prepare=!0,this}stream(){throw Error(".stream has been renamed to .forEach")}forEach(e){return this.forEachFn=e,this.handle(),this}raw(){return this.isRaw=!0,this}values(){return this.isRaw="values",this}async handle(){!this.executed&&(this.executed=!0)&&await 1&&this.handler(this)}execute(){return this.handle(),this}then(){return this.handle(),super.then.apply(this,arguments)}catch(){return this.handle(),super.catch.apply(this,arguments)}finally(){return this.handle(),super.finally.apply(this,arguments)}}function yr(e){if(He.has(e))return He.get(e);let t=Error.stackTraceLimit;return Error.stackTraceLimit=4,He.set(e,Error()),Error.stackTraceLimit=t,He.get(e)}class De extends Error{constructor(e){super(e.message);this.name=this.constructor.name,Object.assign(this,e)}}var Q={connection:Gt,postgres:Yt,generic:Kt,notSupported:Wt};function Gt(e,t,n){let{host:s,port:i}=n||t,o=Object.assign(Error("write "+e+" "+(t.path||s+":"+i)),{code:e,errno:e,address:t.path||s},t.path?{}:{port:i});return Error.captureStackTrace(o,Gt),o}function Yt(e){let t=new De(e);return Error.captureStackTrace(t,Yt),t}function Kt(e,t){let n=Object.assign(Error(e+": "+t),{code:e});return Error.captureStackTrace(n,Kt),n}function Wt(e){let t=Object.assign(Error(e+" (B) is not supported"),{code:"MESSAGE_NOT_SUPPORTED",name:e});return Error.captureStackTrace(t,Wt),t}var Tr={string:{to:25,from:null,serialize:(e)=>""+e},number:{to:0,from:[21,23,26,700,701],serialize:(e)=>""+e,parse:(e)=>+e},json:{to:114,from:[114,3802],serialize:(e)=>JSON.stringify(e),parse:(e)=>JSON.parse(e)},boolean:{to:16,from:16,serialize:(e)=>e===!0?"t":"f",parse:(e)=>e==="t"},date:{to:1184,from:[1082,1114,1184],serialize:(e)=>(e instanceof Date?e:new Date(e)).toISOString(),parse:(e)=>new Date(e)},bytea:{to:17,from:17,serialize:(e)=>"\\x"+Buffer.from(e).toString("hex"),parse:(e)=>Buffer.from(e.slice(2),"hex")}};class Ke{then(){dt()}catch(){dt()}finally(){dt()}}class je extends Ke{constructor(e){super();this.value=Ve(e)}}class pe extends Ke{constructor(e,t,n){super();this.value=e,this.type=t,this.array=n}}class We extends Ke{constructor(e,t){super();this.first=e,this.rest=t}build(e,t,n,s){let i=Sr.map(([o,c])=>({fn:c,i:e.search(o)})).sort((o,c)=>o.i-c.i).pop();return i.i===-1?_t(this.first,s):i.fn(this.first,this.rest,t,n,s)}}function Qe(e,t,n,s){let i=e instanceof pe?e.value:e;if(i===void 0){if(e instanceof pe?e.value=s.transform.undefined:i=e=s.transform.undefined,i===void 0)throw Q.generic("UNDEFINED_VALUE","Undefined values are not allowed")}return"$"+n.push(e instanceof pe?(t.push(e.value),e.array?e.array[e.type||Ye(e.value)]||e.type||Zt(e.value):e.type):(t.push(e),Ye(e)))}var Vt=en(Tr);function ht(e,t,n,s,i,o){for(let c=1;c<e.strings.length;c++)t+=pt(t,n,s,i,o)+e.strings[c],n=e.args[c];return t}function pt(e,t,n,s,i){return t instanceof We?t.build(e,n,s,i):t instanceof me?ft(t,n,s,i):t instanceof je?t.value:t&&t[0]instanceof me?t.reduce((o,c)=>o+" "+ft(c,n,s,i),""):Qe(t,n,s,i)}function ft(e,t,n,s){return e.fragment=!0,ht(e,e.strings[0],e.args[0],t,n,s)}function Jt(e,t,n,s,i){return e.map((o)=>"("+s.map((c)=>pt("values",o[c],t,n,i)).join(",")+")").join(",")}function Qt(e,t,n,s,i){let o=Array.isArray(e[0]),c=t.length?t.flat():Object.keys(o?e[0]:e);return Jt(o?e:[e],n,s,c,i)}function Ge(e,t,n,s,i){if(typeof e==="string"&&(e=[e].concat(t)),Array.isArray(e))return _t(e,i);let o;return(t.length?t.flat():Object.keys(e)).map((a)=>(o=e[a],(o instanceof me?ft(o,n,s,i):o instanceof je?o.value:Qe(o,n,s,i))+" as "+Ve(i.transform.column.to?i.transform.column.to(a):a))).join(",")}var Sr=Object.entries({values:Qt,in:(...e)=>{let t=Qt(...e);return t==="()"?"(null)":t},select:Ge,as:Ge,returning:Ge,"\\(":Ge,update(e,t,n,s,i){return(t.length?t.flat():Object.keys(e)).map((o)=>Ve(i.transform.column.to?i.transform.column.to(o):o)+"="+pt("values",e[o],n,s,i))},insert(e,t,n,s,i){let o=t.length?t.flat():Object.keys(Array.isArray(e)?e[0]:e);return"("+_t(o,i)+")values"+Jt(Array.isArray(e)?e:[e],n,s,o,i)}}).map(([e,t])=>[new RegExp("((?:^|[\\s(])"+e+"(?:$|[\\s(]))(?![\\s\\S]*\\1)","i"),t]);function dt(){throw Q.generic("NOT_TAGGED_CALL","Query not called as a tagged template literal")}var{serializers:br,parsers:wr}=Vt;function Zt(e){if(Array.isArray(e))return Zt(e[0]);return typeof e==="string"?1009:0}var qt=function(e){let t=en(e||{});return{serializers:Object.assign({},br,t.serializers),parsers:Object.assign({},wr,t.parsers)}};function en(e){return Object.keys(e).reduce((t,n)=>{if(e[n].from&&[].concat(e[n].from).forEach((s)=>t.parsers[s]=e[n].parse),e[n].serialize)t.serializers[e[n].to]=e[n].serialize,e[n].from&&[].concat(e[n].from).forEach((s)=>t.serializers[s]=e[n].serialize);return t},{parsers:{},serializers:{}})}function _t(e,{transform:{column:t}}){return e.map((n)=>Ve(t.to?t.to(n):n)).join(",")}var Ve=function(t){return'"'+t.replace(/"/g,'""').replace(/\./g,'"."')+'"'},Ye=function e(t){return t instanceof pe?t.type:t instanceof Date?1184:t instanceof Uint8Array?17:t===!0||t===!1?16:typeof t==="bigint"?20:Array.isArray(t)?e(t[0]):0},Ar=/\\/g,Nr=/"/g;function Ir(e){return e.replace(Ar,"\\\\").replace(Nr,"\\\"")}var tn=function e(t,n,s,i){if(Array.isArray(t)===!1)return t;if(!t.length)return"{}";let o=t[0],c=i===1020?";":",";if(Array.isArray(o)&&!o.type)return"{"+t.map((a)=>e(a,n,s,i)).join(c)+"}";return"{"+t.map((a)=>{if(a===void 0){if(a=s.transform.undefined,a===void 0)throw Q.generic("UNDEFINED_VALUE","Undefined values are not allowed")}return a===null?"null":'"'+Ir(n?n(a.type?a.value:a):""+a)+'"'}).join(c)+"}"},mt={i:0,char:null,str:"",quoted:!1,last:0},nn=function(t,n,s){return mt.i=mt.last=0,rn(mt,t,n,s)};function rn(e,t,n,s){let i=[],o=s===1020?";":",";for(;e.i<t.length;e.i++){if(e.char=t[e.i],e.quoted)if(e.char==="\\")e.str+=t[++e.i];else if(e.char==='"')i.push(n?n(e.str):e.str),e.str="",e.quoted=t[e.i+1]==='"',e.last=e.i+2;else e.str+=e.char;else if(e.char==='"')e.quoted=!0;else if(e.char==="{")e.last=++e.i,i.push(rn(e,t,n,s));else if(e.char==="}"){e.quoted=!1,e.last<e.i&&i.push(n?n(t.slice(e.last,e.i)):t.slice(e.last,e.i)),e.last=e.i+1;break}else if(e.char===o&&e.p!=="}"&&e.p!=='"')i.push(n?n(t.slice(e.last,e.i)):t.slice(e.last,e.i)),e.last=e.i+1;e.p=e.char}return e.last<e.i&&i.push(n?n(t.slice(e.last,e.i+1)):t.slice(e.last,e.i+1)),i}var Se=(e)=>{let t=e[0];for(let n=1;n<e.length;n++)t+=e[n]==="_"?e[++n].toUpperCase():e[n];return t},be=(e)=>{let t=e[0].toUpperCase();for(let n=1;n<e.length;n++)t+=e[n]==="_"?e[++n].toUpperCase():e[n];return t},we=(e)=>e.replace(/_/g,"-"),Pe=(e)=>e.replace(/([A-Z])/g,"_$1").toLowerCase(),Be=(e)=>(e.slice(0,1)+e.slice(1).replace(/([A-Z])/g,"_$1")).toLowerCase(),Me=(e)=>e.replace(/-/g,"_");function gt(e){return function t(n,s){return typeof n==="object"&&n!==null&&(s.type===114||s.type===3802)?Array.isArray(n)?n.map((i)=>t(i,s)):Object.entries(n).reduce((i,[o,c])=>Object.assign(i,{[e(o)]:t(c,s)}),{}):n}}Se.column={from:Se};Se.value={from:gt(Se)};Pe.column={to:Pe};var Et={...Se};Et.column.to=Pe;be.column={from:be};be.value={from:gt(be)};Be.column={to:Be};var yt={...be};yt.column.to=Be;we.column={from:we};we.value={from:gt(we)};Me.column={to:Me};var Tt={...we};Tt.column.to=Me;import sn from"net";import Dr from"tls";import Fe from"crypto";import St from"stream";import{performance as an}from"perf_hooks";class Ae extends Array{constructor(){super();Object.defineProperties(this,{count:{value:null,writable:!0},state:{value:null,writable:!0},command:{value:null,writable:!0},columns:{value:null,writable:!0},statement:{value:null,writable:!0}})}static get[Symbol.species](){return Array}}var de=Rr;function Rr(e=[]){let t=e.slice(),n=0;return{get length(){return t.length-n},remove:(s)=>{let i=t.indexOf(s);return i===-1?null:(t.splice(i,1),s)},push:(s)=>(t.push(s),s),shift:()=>{let s=t[n++];if(n===t.length)n=0,t=[];else t[n-1]=void 0;return s}}}var ae=Buffer.allocUnsafe(256),Or="BCcDdEFfHPpQSX".split("").reduce((e,t)=>{let n=t.charCodeAt(0);return e[t]=()=>(ae[0]=n,B.i=5,B),e},{}),B=Object.assign(vr,Or,{N:String.fromCharCode(0),i:0,inc(e){return B.i+=e,B},str(e){let t=Buffer.byteLength(e);return Je(t),B.i+=ae.write(e,B.i,t,"utf8"),B},i16(e){return Je(2),ae.writeUInt16BE(e,B.i),B.i+=2,B},i32(e,t){if(t||t===0)return ae.writeUInt32BE(e,t),B;return Je(4),ae.writeUInt32BE(e,B.i),B.i+=4,B},z(e){return Je(e),ae.fill(0,B.i,B.i+e),B.i+=e,B},raw(e){return ae=Buffer.concat([ae.subarray(0,B.i),e]),B.i=ae.length,B},end(e=1){ae.writeUInt32BE(B.i-e,e);let t=ae.subarray(0,B.i);return B.i=0,ae=Buffer.allocUnsafe(256),t}}),w=B;function Je(e){if(ae.length-B.i<e){let t=ae,n=t.length;ae=Buffer.allocUnsafe(n+(n>>1)+e),t.copy(ae)}}function vr(){return B.i=0,B}var wt=un,Lr=1,Te=w().S().end(),on=w().H().end(),Cr=w().i32(8).i32(80877103).end(8),Ur=Buffer.concat([w().E().str(w.N).i32(0).end(),Te]),$r=w().D().str("S").str(w.N).end(),Le=()=>{},kr=new Set(["FetchPreparedStatement","RevalidateCachedQuery","transformAssignedExpr"]),Pr={83:"severity_local",86:"severity",67:"code",77:"message",68:"detail",72:"hint",80:"position",112:"internal_position",113:"internal_query",87:"where",115:"schema_name",116:"table_name",99:"column_name",100:"data type_name",110:"constraint_name",70:"file",76:"line",82:"routine"};function un(e,t={},{onopen:n=Le,onend:s=Le,onclose:i=Le}={}){let{sslnegotiation:o,ssl:c,max:a,user:m,host:h,port:b,database:I,parsers:p,transform:y,onnotice:g,onnotify:_,onparameter:P,max_pipeline:C,keep_alive:q,backoff:z,target_session_attrs:Z}=e,D=de(),oe=Lr++,L={pid:null,secret:null},E=bt(ot,e.idle_timeout),O=bt(ot,e.max_lifetime),T=bt(vn,e.connect_timeout),l=null,N,H=null,v=new Ae,te=Buffer.alloc(0),Ne=e.fetch_types,_e={},d={},A=Math.random().toString(36).slice(2),x=1,V=0,K=0,R=0,k=0,G=0,Y=0,J=0,ie=null,j=null,ge=!1,he=null,Ee=null,ne=null,X=null,F=null,le=null,xe=null,st=null,f=null,Ue=null,re={queue:t.closed,idleTimer:E,connect(r){ne=r,Bt()},terminate:ke,execute:$e,cancel:Nn,end:ot,count:0,id:oe};return t.closed&&t.closed.push(re),re;async function An(){let r;try{r=e.socket?await Promise.resolve(e.socket(e)):new sn.Socket}catch(u){Re(u);return}return r.on("error",Re),r.on("close",Mt),r.on("drain",kt),r}async function Nn({pid:r,secret:u},S,U){try{N=w().i32(16).i32(80877102).i32(r).i32(u).end(16),await Pt(),l.once("error",U),l.once("close",S)}catch(W){U(W)}}function $e(r){if(ge)return Oe(r,Q.connection("CONNECTION_DESTROYED",e));if(F)return Oe(r,Q.generic("COPY_IN_PROGRESS","You cannot execute queries during copy"));if(r.cancelled)return;let u;try{On(r),u=In(r)}catch(S){return f||(f=r,ee(Te)),Oe(r,S),!0}return r.state=L,f?D.push(r):(f=r,f.active=!0),ee(u)&&!r.describeFirst&&!r.cursorFn&&D.length<C&&(!r.options.onexecute||r.options.onexecute(re))}function In(r){if(r.parameters.length>=65534)throw Q.generic("MAX_PARAMETERS_EXCEEDED","Max number of parameters (65534) exceeded");return r.options.simple?w().Q().str(r.statement.string+w.N).end():r.describeFirst?Buffer.concat([Ct(r),on]):r.prepare?r.prepared?Xe(r):Buffer.concat([Ct(r),Xe(r)]):Rn(r)}function Ct(r){return Buffer.concat([Ft(r.statement.string,r.parameters,r.statement.types,r.statement.name),fr("S",r.statement.name)])}function Xe(r){return Buffer.concat([mr(r.parameters,r.statement.types,r.statement.name,r.cursorName),r.cursorFn?xt("",r.cursorRows):Ur])}function Rn(r){return Buffer.concat([Ft(r.statement.string,r.parameters,r.statement.types),$r,Xe(r)])}function On(r){let u=[],S=[],U=ht(r,r.strings[0],r.args[0],u,S,e);!r.tagged&&r.args.forEach((W)=>Qe(W,u,S,e)),r.prepare=e.prepare&&("prepare"in r.options?r.options.prepare:!0),r.string=U,r.signature=r.prepare&&S+U,r.onlyDescribe&&delete d[r.signature],r.parameters=r.parameters||u,r.prepared=r.prepare&&r.signature in d,r.describeFirst=r.onlyDescribe||u.length&&!r.prepared,r.statement=r.prepared?d[r.signature]:{string:U,types:S,name:r.prepare?A+x++:""},typeof e.debug==="function"&&e.debug(oe,U,u,S)}function ee(r,u){if(le=le?Buffer.concat([le,r]):Buffer.from(r),u||le.length>=1024)return Ut(u);return j===null&&(j=setImmediate(Ut)),!0}function Ut(r){let u=l.write(le,r);return j!==null&&clearImmediate(j),le=j=null,u}function vn(){fe(Q.connection("CONNECT_TIMEOUT",e,l)),l.destroy()}async function $t(){if(o!=="direct"){if(ee(Cr),!await new Promise((S)=>l.once("data",(U)=>S(U[0]===83)))&&c==="prefer")return Ie()}let r={socket:l,servername:sn.isIP(l.host)?void 0:l.host};if(o==="direct")r.ALPNProtocols=["postgresql"];if(c==="require"||c==="allow"||c==="prefer")r.rejectUnauthorized=!1;else if(typeof c==="object")Object.assign(r,c);l.removeAllListeners(),l=Dr.connect(r),l.on("secureConnect",Ie),l.on("error",Re),l.on("close",Mt),l.on("drain",kt)}function kt(){!f&&n(re)}function at(r){if(he){if(he.push(r),K-=r.length,K>0)return}te=he?Buffer.concat(he,G-K):te.length===0?r:Buffer.concat([te,r],te.length+r.length);while(te.length>4){if(G=te.readUInt32BE(1),G>=te.length){K=G-te.length,he=[te];break}try{Dn(te.subarray(0,G+1))}catch(u){f&&(f.cursorFn||f.describeFirst)&&ee(Te),fe(u)}te=te.subarray(G+1),K=0,he=null}}async function Pt(){if(ge=!1,_e={},l||(l=await An()),!l)return;if(T.start(),e.socket)return c?$t():Ie();if(l.on("connect",c?$t:Ie),e.path)return l.connect(e.path);l.ssl=c,l.connect(b[R],h[R]),l.host=h[R],l.port=b[R],R=(R+1)%b.length}function Bt(){setTimeout(Pt,V?Math.max(0,V+Y-an.now()):0)}function Ie(){try{d={},Ne=e.fetch_types,A=Math.random().toString(36).slice(2),x=1,O.start(),l.on("data",at),q&&l.setKeepAlive&&l.setKeepAlive(!0,1000*q);let r=pr();ee(r)}catch(r){Re(r)}}function Re(r){if(re.queue===t.connecting&&e.host[k+1])return;fe(r);while(D.length)Oe(D.shift(),r)}function fe(r){F&&(F.destroy(r),F=null),f&&Oe(f,r),ne&&(Oe(ne,r),ne=null)}function Oe(r,u){if(r.reserve)return r.reject(u);if(!u||typeof u!=="object")u=Error(u);"query"in u||"parameters"in u||Object.defineProperties(u,{stack:{value:u.stack+r.origin.replace(/.*\n/,`
`),enumerable:e.debug},query:{value:r.string,enumerable:e.debug},parameters:{value:r.parameters,enumerable:e.debug},args:{value:r.args,enumerable:e.debug},types:{value:r.statement&&r.statement.types,enumerable:e.debug}}),r.reject(u)}function ot(){return X||(!re.reserved&&s(re),!re.reserved&&!ne&&!f&&D.length===0?(ke(),new Promise((r)=>l&&l.readyState!=="closed"?l.once("close",r):r())):X=new Promise((r)=>xe=r))}function ke(){if(ge=!0,F||f||ne||D.length)Re(Q.connection("CONNECTION_DESTROYED",e));if(clearImmediate(j),l)l.removeListener("data",at),l.removeListener("connect",Ie),l.readyState==="open"&&l.end(w().X().end());xe&&(xe(),X=xe=null)}async function Mt(r){if(te=Buffer.alloc(0),K=0,he=null,clearImmediate(j),l.removeListener("data",at),l.removeListener("connect",Ie),E.cancel(),O.cancel(),T.cancel(),l.removeAllListeners(),l=null,ne)return Bt();!r&&(f||D.length)&&Re(Q.connection("CONNECTION_CLOSED",e,l)),V=an.now(),r&&e.shared.retries++,Y=(typeof z==="function"?z(e.shared.retries):z)*1000,i(re,Q.connection("CONNECTION_CLOSED",e,l))}function Dn(r,u=r[0]){(u===68?Ln:u===100?sr:u===65?Zn:u===83?Cn:u===90?Un:u===67?$n:u===50?jt:u===49?kn:u===116?Pn:u===84?Bn:u===82?Mn:u===110?Hn:u===75?Gn:u===69?Vn:u===115?qn:u===51?er:u===71?tr:u===78?or:u===72?nr:u===99?ar:u===73?ir:u===86?cr:u===118?ur:u===87?rr:lr)(r)}function Ln(r){let u=7,S,U,W,se=f.isRaw?Array(f.statement.columns.length):{};for(let ce=0;ce<f.statement.columns.length;ce++)U=f.statement.columns[ce],S=r.readInt32BE(u),u+=4,W=S===-1?null:f.isRaw===!0?r.subarray(u,u+=S):U.parser===void 0?r.toString("utf8",u,u+=S):U.parser.array===!0?U.parser(r.toString("utf8",u+1,u+=S)):U.parser(r.toString("utf8",u,u+=S)),f.isRaw?se[ce]=f.isRaw===!0?W:y.value.from?y.value.from(W,U):W:se[U.name]=y.value.from?y.value.from(W,U):W;f.forEachFn?f.forEachFn(y.row.from?y.row.from(se):se,v):v[J++]=y.row.from?y.row.from(se):se}function Cn(r){let[u,S]=r.toString("utf8",5,r.length-1).split(w.N);if(_e[u]=S,e.parameters[u]!==S)e.parameters[u]=S,P&&P(u,S)}function Un(r){if(f)if(H)f.retried?fe(f.retried):f.prepared&&kr.has(H.routine)?Jn(f,H):fe(H);else f.resolve(Ee||v);else if(H)fe(H);if(f=Ee=H=null,v=new Ae,T.cancel(),ne){if(Z){if(!_e.in_hot_standby||!_e.default_transaction_read_only)return Qn();else if(Wn(Z,_e))return ke()}if(Ne)return ne.reserve&&(ne=null),Yn();ne&&!ne.reserve&&$e(ne),e.shared.retries=k=0,ne=null;return}while(D.length&&(f=D.shift())&&(f.active=!0,f.cancelled))un(e).cancel(f.state,f.cancelled.resolve,f.cancelled.reject);if(f)return;re.reserved?!re.reserved.release&&r[5]===73?X?ke():(re.reserved=null,n(re)):re.reserved():X?ke():n(re)}function $n(r){J=0;for(let u=r.length-1;u>0;u--){if(r[u]===32&&r[u+1]<58&&v.count===null)v.count=+r.toString("utf8",u+1,r.length-1);if(r[u-1]>=65){v.command=r.toString("utf8",5,u),v.state=L;break}}if(Ue&&(Ue(),Ue=null),v.command==="BEGIN"&&a!==1&&!re.reserved)return fe(Q.generic("UNSAFE_TRANSACTION","Only use sql.begin, sql.reserved or max: 1"));if(f.options.simple)return jt();if(f.cursorFn)v.count&&f.cursorFn(v),ee(Te)}function kn(){f.parsing=!1}function jt(){!v.statement&&(v.statement=f.statement),v.columns=f.statement.columns}function Pn(r){let u=r.readUInt16BE(5);for(let S=0;S<u;++S)!f.statement.types[S]&&(f.statement.types[S]=r.readUInt32BE(7+S*4));f.prepare&&(d[f.signature]=f.statement),f.describeFirst&&!f.onlyDescribe&&(ee(Xe(f)),f.describeFirst=!1)}function Bn(r){if(v.command)Ee=Ee||[v],Ee.push(v=new Ae),v.count=null,f.statement.columns=null;let u=r.readUInt16BE(5),S=7,U;f.statement.columns=Array(u);for(let W=0;W<u;++W){U=S;while(r[S++]!==0);let se=r.readUInt32BE(S),ce=r.readUInt16BE(S+4),ye=r.readUInt32BE(S+6);f.statement.columns[W]={name:y.column.from?y.column.from(r.toString("utf8",U,S-1)):r.toString("utf8",U,S-1),parser:p[ye],table:se,number:ce,type:ye},S+=18}if(v.statement=f.statement,f.onlyDescribe)return f.resolve(f.statement),ee(Te)}async function Mn(r,u=r.readUInt32BE(5)){(u===3?jn:u===5?Fn:u===10?xn:u===11?Xn:u===12?zn:u!==0?dr:Le)(r,u)}async function jn(){let r=await it();ee(w().p().str(r).z(1).end())}async function Fn(r){let u="md5"+await cn(Buffer.concat([Buffer.from(await cn(await it()+m)),r.subarray(9)]));ee(w().p().str(u).z(1).end())}async function xn(){st=(await Fe.randomBytes(18)).toString("base64"),w().p().str("SCRAM-SHA-256"+w.N);let r=w.i;ee(w.inc(4).str("n,,n=*,r="+st).i32(w.i-r-4,r).end())}async function Xn(r){let u=r.toString("utf8",9).split(",").reduce((ce,ye)=>(ce[ye[0]]=ye.slice(2),ce),{}),S=await Fe.pbkdf2Sync(await it(),Buffer.from(u.s,"base64"),parseInt(u.i),32,"sha256"),U=await qe(S,"Client Key"),W="n=*,r="+st+",r="+u.r+",s="+u.s+",i="+u.i+",c=biws,r="+u.r;ie=(await qe(await qe(S,"Server Key"),W)).toString("base64");let se="c=biws,r="+u.r+",p="+Mr(U,Buffer.from(await qe(await Br(U),W))).toString("base64");ee(w().p().str(se).end())}function zn(r){if(r.toString("utf8",9).split(w.N,1)[0].slice(2)===ie)return;fe(Q.generic("SASL_SIGNATURE_MISMATCH","The server did not return the correct signature")),l.destroy()}function it(){return Promise.resolve(typeof e.pass==="function"?e.pass():e.pass)}function Hn(){if(v.statement=f.statement,v.statement.columns=[],f.onlyDescribe)return f.resolve(f.statement),ee(Te)}function Gn(r){L.pid=r.readUInt32BE(5),L.secret=r.readUInt32BE(9)}async function Yn(){Ne=!1,(await new me([`
      select b.oid, b.typarray
      from pg_catalog.pg_type a
      left join pg_catalog.pg_type b on b.oid = a.typelem
      where a.typcategory = 'A'
      group by b.oid, b.typarray
      order by b.oid
    `],[],$e)).forEach(({oid:u,typarray:S})=>Kn(u,S))}function Kn(r,u){if(!!e.parsers[u]&&!!e.serializers[u])return;let S=e.parsers[r];e.shared.typeArrayMap[r]=u,e.parsers[u]=(U)=>nn(U,S,u),e.parsers[u].array=!0,e.serializers[u]=(U)=>tn(U,e.serializers[r],e,u)}function Wn(r,u){return r==="read-write"&&u.default_transaction_read_only==="on"||r==="read-only"&&u.default_transaction_read_only==="off"||r==="primary"&&u.in_hot_standby==="on"||r==="standby"&&u.in_hot_standby==="off"||r==="prefer-standby"&&u.in_hot_standby==="off"&&e.host[k]}function Qn(){let r=new me([`
      show transaction_read_only;
      select pg_catalog.pg_is_in_recovery()
    `],[],$e,null,{simple:!0});r.resolve=([[u],[S]])=>{_e.default_transaction_read_only=u.transaction_read_only,_e.in_hot_standby=S.pg_is_in_recovery?"on":"off"},r.execute()}function Vn(r){if(f)(f.cursorFn||f.describeFirst)&&ee(Te),H=Q.postgres(Ze(r));else fe(Q.postgres(Ze(r)))}function Jn(r,u){delete d[r.signature],r.retried=u,$e(r)}function Zn(r){if(!_)return;let u=9;while(r[u++]!==0);_(r.toString("utf8",9,u-1),r.toString("utf8",u,r.length-1))}async function qn(){try{let r=await Promise.resolve(f.cursorFn(v));J=0,r===ve?ee(hr(f.portal)):(v=new Ae,ee(xt("",f.cursorRows)))}catch(r){ee(Te),f.reject(r)}}function er(){v.count&&f.cursorFn(v),f.resolve(v)}function tr(){F=new St.Writable({autoDestroy:!0,write(r,u,S){l.write(w().d().raw(r).end(),S)},destroy(r,u){u(r),l.write(w().f().str(r+w.N).end()),F=null},final(r){l.write(w().c().end()),Ue=r,F=null}}),f.resolve(F)}function nr(){F=new St.Readable({read(){l.resume()}}),f.resolve(F)}function rr(){F=new St.Duplex({autoDestroy:!0,read(){l.resume()},write(r,u,S){l.write(w().d().raw(r).end(),S)},destroy(r,u){u(r),l.write(w().f().str(r+w.N).end()),F=null},final(r){l.write(w().c().end()),Ue=r}}),f.resolve(F)}function sr(r){F&&(F.push(r.subarray(5))||l.pause())}function ar(){F&&F.push(null),F=null}function or(r){g?g(Ze(r)):console.log(Ze(r))}function ir(){}function cr(){fe(Q.notSupported("FunctionCallResponse"))}function ur(){fe(Q.notSupported("NegotiateProtocolVersion"))}function lr(r){console.error("Postgres.js : Unknown Message:",r[0])}function dr(r,u){console.error("Postgres.js : Unknown Auth:",u)}function mr(r,u,S="",U=""){let W,se;return w().B().str(U+w.N).str(S+w.N).i16(0).i16(r.length),r.forEach((ce,ye)=>{if(ce===null)return w.i32(4294967295);se=u[ye],r[ye]=ce=se in e.serializers?e.serializers[se](ce):""+ce,W=w.i,w.inc(4).str(ce).i32(w.i-W-4,W)}),w.i16(0),w.end()}function Ft(r,u,S,U=""){return w().P().str(U+w.N).str(r+w.N).i16(u.length),u.forEach((W,se)=>w.i32(S[se]||0)),w.end()}function fr(r,u=""){return w().D().str(r).str(u+w.N).end()}function xt(r="",u=0){return Buffer.concat([w().E().str(r+w.N).i32(u).end(),on])}function hr(r=""){return Buffer.concat([w().C().str("P").str(r+w.N).end(),w().S().end()])}function pr(){return N||w().inc(4).i16(3).z(2).str(Object.entries(Object.assign({user:m,database:I,client_encoding:"UTF8"},e.connection)).filter(([,r])=>r).map(([r,u])=>r+w.N+u).join(w.N)).z(2).end(0)}}function Ze(e){let t={},n=5;for(let s=5;s<e.length-1;s++)if(e[s]===0)t[Pr[e[n]]]=e.toString("utf8",n+1,s),n=s+1;return t}function cn(e){return Fe.createHash("md5").update(e).digest("hex")}function qe(e,t){return Fe.createHmac("sha256",e).update(t).digest()}function Br(e){return Fe.createHash("sha256").update(e).digest()}function Mr(e,t){let n=Math.max(e.length,t.length),s=Buffer.allocUnsafe(n);for(let i=0;i<n;i++)s[i]=e[i]^t[i];return s}function bt(e,t){if(t=typeof t==="function"?t():t,!t)return{cancel:Le,start:Le};let n;return{cancel(){n&&(clearTimeout(n),n=null)},start(){n&&clearTimeout(n),n=setTimeout(s,t*1000,arguments)}};function s(i){e.apply(null,i),n=null}}var ln=()=>{};function At(e,t){let n=new Map,s="postgresjs_"+Math.random().toString(36).slice(2),i={},o,c,a=!1,m=I.sql=e({...t,transform:{column:{},value:{},row:{}},max:1,fetch_types:!1,idle_timeout:null,max_lifetime:null,connection:{...t.connection,replication:"database"},onclose:async function(){if(a)return;c=null,i.pid=i.secret=void 0,p(await y(m,s,t.publications)),n.forEach((_)=>_.forEach(({onsubscribe:P})=>P()))},no_subscribe:!0}),{end:h,close:b}=m;return m.end=async()=>(a=!0,c&&await new Promise((_)=>(c.once("close",_),c.end())),h()),m.close=async()=>(c&&await new Promise((_)=>(c.once("close",_),c.end())),b()),I;async function I(_,P,C=ln,q=ln){if(_=xr(_),!o)o=y(m,s,t.publications);let z={fn:P,onsubscribe:C},Z=n.has(_)?n.get(_).add(z):n.set(_,new Set([z])).get(_),D=()=>{Z.delete(z),Z.size===0&&n.delete(_)};return o.then((oe)=>(p(oe),C(),c&&c.on("error",q),{unsubscribe:D,state:i,sql:m}))}function p(_){c=_.stream,i.pid=_.state.pid,i.secret=_.state.secret}async function y(_,P,C){if(!C)throw Error("Missing publication names");let q=await _.unsafe(`CREATE_REPLICATION_SLOT ${P} TEMPORARY LOGICAL pgoutput NOEXPORT_SNAPSHOT`),[z]=q,Z=await _.unsafe(`START_REPLICATION SLOT ${P} LOGICAL ${z.consistent_point} (proto_version '1', publication_names '${C}')`).writable(),D={lsn:Buffer.concat(z.consistent_point.split("/").map((T)=>Buffer.from(("00000000"+T).slice(-8),"hex")))};return Z.on("data",L),Z.on("error",oe),Z.on("close",_.close),{stream:Z,state:q.state};function oe(T){console.error("Unexpected error during logical streaming - reconnecting",T)}function L(T){if(T[0]===119)Fr(T.subarray(25),D,_.options.parsers,E,t.transform);else if(T[0]===107&&T[17])D.lsn=T.subarray(1,9),O()}function E(T,l){let N=l.relation.schema+"."+l.relation.table;g("*",T,l),g("*:"+N,T,l),l.relation.keys.length&&g("*:"+N+"="+l.relation.keys.map((H)=>T[H.name]),T,l),g(l.command,T,l),g(l.command+":"+N,T,l),l.relation.keys.length&&g(l.command+":"+N+"="+l.relation.keys.map((H)=>T[H.name]),T,l)}function O(){let T=Buffer.alloc(34);T[0]=114,T.fill(D.lsn,1),T.writeBigInt64BE(BigInt(Date.now()-Date.UTC(2000,0,1))*BigInt(1000),25),Z.write(T)}}function g(_,P,C){n.has(_)&&n.get(_).forEach(({fn:q})=>q(P,C,_))}}function jr(e){return new Date(Date.UTC(2000,0,1)+Number(e/BigInt(1000)))}function Fr(e,t,n,s,i){let o=(c,[a,m])=>(c[a.charCodeAt(0)]=m,c);Object.entries({R:(c)=>{let a=1,m=t[c.readUInt32BE(a)]={schema:c.toString("utf8",a+=4,a=c.indexOf(0,a))||"pg_catalog",table:c.toString("utf8",a+1,a=c.indexOf(0,a+1)),columns:Array(c.readUInt16BE(a+=2)),keys:[]};a+=2;let h=0,b;while(a<c.length)b=m.columns[h++]={key:c[a++],name:i.column.from?i.column.from(c.toString("utf8",a,a=c.indexOf(0,a))):c.toString("utf8",a,a=c.indexOf(0,a)),type:c.readUInt32BE(a+=1),parser:n[c.readUInt32BE(a)],atttypmod:c.readUInt32BE(a+=4)},b.key&&m.keys.push(b),a+=4},Y:()=>{},O:()=>{},B:(c)=>{t.date=jr(c.readBigInt64BE(9)),t.lsn=c.subarray(1,9)},I:(c)=>{let a=1,m=t[c.readUInt32BE(a)],{row:h}=et(c,m.columns,a+=7,i);s(h,{command:"insert",relation:m})},D:(c)=>{let a=1,m=t[c.readUInt32BE(a)];a+=4;let h=c[a]===75;s(h||c[a]===79?et(c,m.columns,a+=3,i).row:null,{command:"delete",relation:m,key:h})},U:(c)=>{let a=1,m=t[c.readUInt32BE(a)];a+=4;let h=c[a]===75,b=h||c[a]===79?et(c,m.columns,a+=3,i):null;b&&(a=b.i);let{row:I}=et(c,m.columns,a+3,i);s(I,{command:"update",relation:m,key:h,old:b&&b.row})},T:()=>{},C:()=>{}}).reduce(o,{})[e[0]](e)}function et(e,t,n,s){let i,o,c,a=s.raw?Array(t.length):{};for(let m=0;m<t.length;m++)i=e[n++],o=t[m],c=i===110?null:i===117?void 0:o.parser===void 0?e.toString("utf8",n+4,n+=4+e.readUInt32BE(n)):o.parser.array===!0?o.parser(e.toString("utf8",n+5,n+=4+e.readUInt32BE(n))):o.parser(e.toString("utf8",n+4,n+=4+e.readUInt32BE(n))),s.raw?a[m]=s.raw===!0?c:s.value.from?s.value.from(c,o):c:a[o.name]=s.value.from?s.value.from(c,o):c;return{i:n,row:s.row.from?s.row.from(a):a}}function xr(e){let t=e.match(/^(\*|insert|update|delete)?:?([^.]+?\.?[^=]+)?=?(.+)?/i)||[];if(!t)throw Error("Malformed subscribe pattern: "+e);let[,n,s,i]=t;return(n||"*")+(s?":"+(s.indexOf(".")===-1?"public."+s:s):"")+(i?"="+i:"")}import dn from"stream";function Nt(e,t,n=393216){return new Promise(async(s,i)=>{await e.begin(async(o)=>{let c;!t&&([{oid:t}]=await o`select lo_creat(-1) as oid`);let[{fd:a}]=await o`select lo_open(${t}, ${n}) as fd`,m={writable:b,readable:h,close:()=>o`select lo_close(${a})`.then(c),tell:()=>o`select lo_tell64(${a})`,read:(I)=>o`select loread(${a}, ${I}) as data`,write:(I)=>o`select lowrite(${a}, ${I})`,truncate:(I)=>o`select lo_truncate64(${a}, ${I})`,seek:(I,p=0)=>o`select lo_lseek64(${a}, ${I}, ${p})`,size:()=>o`
          select
            lo_lseek64(${a}, location, 0) as position,
            seek.size
          from (
            select
              lo_lseek64($1, 0, 2) as size,
              tell.location
            from (select lo_tell64($1) as location) tell
          ) seek
        `};return s(m),new Promise(async(I)=>c=I);async function h({highWaterMark:I=16384,start:p=0,end:y=1/0}={}){let g=y-p;return p&&await m.seek(p),new dn.Readable({highWaterMark:I,async read(_){let P=_>g?_-g:_;g-=_;let[{data:C}]=await m.read(P);if(this.push(C),C.length<_)this.push(null)}})}async function b({highWaterMark:I=16384,start:p=0}={}){return p&&await m.seek(p),new dn.Writable({highWaterMark:I,write(y,g,_){m.write(y).then(()=>_(),_)}})}}).catch(i)})}Object.assign(tt,{PostgresError:De,toPascal:be,pascal:yt,toCamel:Se,camel:Et,toKebab:we,kebab:Tt,fromPascal:Be,fromCamel:Pe,fromKebab:Me,BigInt:{to:20,from:[20],parse:(e)=>BigInt(e),serialize:(e)=>e.toString()}});var mn=tt;function tt(e,t){let n=Hr(e,t),s=n.no_subscribe||At(tt,{...n}),i=!1,o=de(),c=de(),a=de(),m=de(),h=de(),b=de(),I=de(),p=de(),y={connecting:c,reserved:a,closed:m,ended:h,open:b,busy:I,full:p},g=[...Array(n.max)].map(()=>wt(n,y,{onopen:Ne,onend:te,onclose:_e})),_=P(E);return Object.assign(_,{get parameters(){return n.parameters},largeObject:Nt.bind(null,_),subscribe:s,CLOSE:ve,END:ve,PostgresError:De,options:n,reserve:z,listen:C,begin:Z,close:N,end:l}),_;function P(d){return d.debug=n.debug,Object.entries(n.types).reduce((R,[k,G])=>(R[k]=(Y)=>new pe(Y,G.to),R),A),Object.assign(x,{types:A,typed:A,unsafe:V,notify:q,array:L,json:oe,file:K}),x;function A(R,k){return new pe(R,k)}function x(R,...k){return Array.isArray(R)&&Array.isArray(R.raw)?new me(R,k,d,T):typeof R==="string"&&!k.length?new je(n.transform.column.to?n.transform.column.to(R):R):new We(R,k)}function V(R,k=[],G={}){return arguments.length===2&&!Array.isArray(k)&&(G=k,k=[]),new me([R],k,d,T,{prepare:!1,...G,simple:"simple"in G?G.simple:k.length===0})}function K(R,k=[],G={}){return arguments.length===2&&!Array.isArray(k)&&(G=k,k=[]),new me([],k,(J)=>{zr.readFile(R,"utf8",(ie,j)=>{if(ie)return J.reject(ie);J.strings=[j],d(J)})},T,{...G,simple:"simple"in G?G.simple:k.length===0})}}async function C(d,A,x){let V={fn:A,onlisten:x},K=C.sql||(C.sql=tt({...n,max:1,idle_timeout:null,max_lifetime:null,fetch_types:!1,onclose(){Object.entries(C.channels).forEach(([J,{listeners:ie}])=>{delete C.channels[J],Promise.all(ie.map((j)=>C(J,j.fn,j.onlisten).catch(()=>{})))})},onnotify(J,ie){J in C.channels&&C.channels[J].listeners.forEach((j)=>j.fn(ie))}})),R=C.channels||(C.channels={});if(d in R){R[d].listeners.push(V);let J=await R[d].result;return V.onlisten&&V.onlisten(),{state:J.state,unlisten:Y}}R[d]={result:K`listen ${K.unsafe('"'+d.replace(/"/g,'""')+'"')}`,listeners:[V]};let G=await R[d].result;return V.onlisten&&V.onlisten(),{state:G.state,unlisten:Y};async function Y(){if(d in R===!1)return;if(R[d].listeners=R[d].listeners.filter((J)=>J!==V),R[d].listeners.length)return;return delete R[d],K`unlisten ${K.unsafe('"'+d.replace(/"/g,'""')+'"')}`}}async function q(d,A){return await _`select pg_notify(${d}, ${""+A})`}async function z(){let d=de(),A=b.length?b.shift():await new Promise((K,R)=>{let k={reserve:K,reject:R};o.push(k),m.length&&v(m.shift(),k)});D(A,a),A.reserved=()=>d.length?A.execute(d.shift()):D(A,a),A.reserved.release=!0;let x=P(V);return x.release=()=>{A.reserved=null,Ne(A)},x;function V(K){A.queue===p?d.push(K):A.execute(K)||D(A,p)}}async function Z(d,A){!A&&(A=d,d="");let x=de(),V=0,K,R=null;try{return await _.unsafe("begin "+d.replace(/[^a-z ]/ig,""),[],{onexecute:G}).execute(),await Promise.race([k(K,A),new Promise((Y,J)=>K.onclose=J)])}catch(Y){throw Y}async function k(Y,J,ie){let j=P(ne);j.savepoint=Ee,j.prepare=(X)=>R=X.replace(/[^a-z0-9$-_. ]/gi);let ge,he;ie&&await j`savepoint ${j(ie)}`;try{if(he=await new Promise((X,F)=>{let le=J(j);Promise.resolve(Array.isArray(le)?Promise.all(le):le).then(X,F)}),ge)throw ge}catch(X){throw await(ie?j`rollback to ${j(ie)}`:j`rollback`),X instanceof De&&X.code==="25P02"&&ge||X}if(!ie)R?await j`prepare transaction '${j.unsafe(R)}'`:await j`commit`;return he;function Ee(X,F){if(Array.isArray(X)&&Array.isArray(X.raw))return Ee((le)=>le.apply(le,arguments));return arguments.length===1&&(F=X,X=null),k(Y,F,"s"+V+++(X?"_"+X:""))}function ne(X){X.catch((F)=>ge||(ge=F)),Y.queue===p?x.push(X):Y.execute(X)||D(Y,p)}}function G(Y){K=Y,D(Y,a),Y.reserved=()=>x.length?Y.execute(x.shift()):D(Y,a)}}function D(d,A){return d.queue.remove(d),A.push(d),d.queue=A,A===b?d.idleTimer.start():d.idleTimer.cancel(),d}function oe(d){return new pe(d,3802)}function L(d,A){if(!Array.isArray(d))return L(Array.from(arguments));return new pe(d,A||(d.length?Ye(d)||25:0),n.shared.typeArrayMap)}function E(d){if(i)return d.reject(Q.connection("CONNECTION_ENDED",n,n));if(b.length)return O(b.shift(),d);if(m.length)return v(m.shift(),d);I.length?O(I.shift(),d):o.push(d)}function O(d,A){return d.execute(A)?D(d,I):D(d,p)}function T(d){return new Promise((A,x)=>{d.state?d.active?wt(n).cancel(d.state,A,x):d.cancelled={resolve:A,reject:x}:(o.remove(d),d.cancelled=!0,d.reject(Q.generic("57014","canceling statement due to user request")),A())})}async function l({timeout:d=null}={}){if(i)return i;await 1;let A;return i=Promise.race([new Promise((x)=>d!==null&&(A=setTimeout(H,d*1000,x))),Promise.all(g.map((x)=>x.end()).concat(C.sql?C.sql.end({timeout:0}):[],s.sql?s.sql.end({timeout:0}):[]))]).then(()=>clearTimeout(A))}async function N(){await Promise.all(g.map((d)=>d.end()))}async function H(d){await Promise.all(g.map((A)=>A.terminate()));while(o.length)o.shift().reject(Q.connection("CONNECTION_DESTROYED",n));d()}function v(d,A){return D(d,c),d.connect(A),d}function te(d){D(d,h)}function Ne(d){if(o.length===0)return D(d,b);let A=Math.ceil(o.length/(c.length+1)),x=!0;while(x&&o.length&&A-- >0){let V=o.shift();if(V.reserve)return V.reserve(d);x=d.execute(V)}x?D(d,I):D(d,p)}function _e(d,A){D(d,m),d.reserved=null,d.onclose&&(d.onclose(A),d.onclose=null),n.onclose&&n.onclose(d.id),o.length&&v(d,o.shift())}}function Hr(e,t){if(e&&e.shared)return e;let n=process.env,s=(!e||typeof e==="string"?t:e)||{},{url:i,multihost:o}=Qr(e),c=[...i.searchParams].reduce((p,[y,g])=>(p[y]=g,p),{}),a=s.hostname||s.host||o||i.hostname||n.PGHOST||"localhost",m=s.port||i.port||n.PGPORT||5432,h=s.user||s.username||i.username||n.PGUSERNAME||n.PGUSER||Vr();s.no_prepare&&(s.prepare=!1),c.sslmode&&(c.ssl=c.sslmode,delete c.sslmode),"timeout"in s&&(console.log("The timeout option is deprecated, use idle_timeout instead"),s.idle_timeout=s.timeout),c.sslrootcert==="system"&&(c.ssl="verify-full");let b=["idle_timeout","connect_timeout","max_lifetime","max_pipeline","backoff","keep_alive"],I={max:globalThis.Cloudflare?3:10,ssl:!1,sslnegotiation:null,idle_timeout:null,connect_timeout:30,max_lifetime:Kr,max_pipeline:100,backoff:Yr,keep_alive:60,prepare:!0,debug:!1,fetch_types:!0,publications:"alltables",target_session_attrs:null};return{host:Array.isArray(a)?a:a.split(",").map((p)=>p.split(":")[0]),port:Array.isArray(m)?m:a.split(",").map((p)=>parseInt(p.split(":")[1]||m)),path:s.path||a.indexOf("/")>-1&&a+"/.s.PGSQL."+m,database:s.database||s.db||(i.pathname||"").slice(1)||n.PGDATABASE||h,user:h,pass:s.pass||s.password||i.password||n.PGPASSWORD||"",...Object.entries(I).reduce((p,[y,g])=>{let _=y in s?s[y]:(y in c)?c[y]==="disable"||c[y]==="false"?!1:c[y]:n["PG"+y.toUpperCase()]||g;return p[y]=typeof _==="string"&&b.includes(y)?+_:_,p},{}),connection:{application_name:n.PGAPPNAME||"postgres.js",...s.connection,...Object.entries(c).reduce((p,[y,g])=>((y in I)||(p[y]=g),p),{})},types:s.types||{},target_session_attrs:Gr(s,i,n),onnotice:s.onnotice,onnotify:s.onnotify,onclose:s.onclose,onparameter:s.onparameter,socket:s.socket,transform:Wr(s.transform||{undefined:void 0}),parameters:{},shared:{retries:0,typeArrayMap:{}},...qt(s.types)}}function Gr(e,t,n){let s=e.target_session_attrs||t.searchParams.get("target_session_attrs")||n.PGTARGETSESSIONATTRS;if(!s||["read-write","read-only","primary","standby","prefer-standby"].includes(s))return s;throw Error("target_session_attrs "+s+" is not supported")}function Yr(e){return(0.5+Math.random()/2)*Math.min(3**e/100,20)}function Kr(){return 60*(30+Math.random()*30)}function Wr(e){return{undefined:e.undefined,column:{from:typeof e.column==="function"?e.column:e.column&&e.column.from,to:e.column&&e.column.to},value:{from:typeof e.value==="function"?e.value:e.value&&e.value.from,to:e.value&&e.value.to},row:{from:typeof e.row==="function"?e.row:e.row&&e.row.from,to:e.row&&e.row.to}}}function Qr(e){if(!e||typeof e!=="string")return{url:{searchParams:new Map}};let t=e;t=t.slice(t.indexOf("://")+3).split(/[?/]/)[0],t=decodeURIComponent(t.slice(t.indexOf("@")+1));let n=new URL(e.replace(t,t.split(",")[0]));return{url:{username:decodeURIComponent(n.username),password:decodeURIComponent(n.password),host:n.host,hostname:n.hostname,port:n.port,pathname:n.pathname,searchParams:n.searchParams},multihost:t.indexOf(",")>-1&&t}}function Vr(){try{return Xr.userInfo().username}catch(e){return process.env.USERNAME||process.env.USER||process.env.LOGNAME}}var Ce=null;function fn(){if(!Ce){if(!M.databaseUrl)throw Error("DATABASE_URL is not set");Ce=mn(M.databaseUrl,{max:10,idle_timeout:20,connect_timeout:15,ssl:M.databaseUrl.includes("sslmode=require")?{rejectUnauthorized:!1}:void 0,onnotice:()=>{}})}return Ce}async function hn(){if(Ce)await Ce.end({timeout:5}),Ce=null}async function pn(e){await e.unsafe("CREATE EXTENSION IF NOT EXISTS pgcrypto;"),await e.unsafe("CREATE EXTENSION IF NOT EXISTS vector;"),await e.unsafe(`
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
  `)}function It(e){return"["+e.map((t)=>Number.isFinite(t)?t.toFixed(6):"0").join(",")+"]"}async function Rt(e,t){if(!M.embedEnabled||e.length===0)return null;let n=t==="query"?M.embedQueryPrefix:M.embedDocPrefix,s=e.map((i)=>n+i);try{let i=await fetch(`${M.embedBaseUrl}/embeddings`,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer unused"},body:JSON.stringify({model:M.embedModel,input:s}),signal:AbortSignal.timeout(15000)});if(!i.ok)return console.error(`[ariadne/embed] HTTP ${i.status}: ${(await i.text()).slice(0,200)}`),null;let o=await i.json();if(!Array.isArray(o.data)||o.data.length!==e.length)return null;return[...o.data].sort((a,m)=>a.index-m.index).map((a)=>a.embedding)}catch(i){return console.error("[ariadne/embed] error:",i instanceof Error?i.message:String(i)),null}}async function _n(e,t,n){if(!M.rerankEnabled||t.length===0)return null;try{let s=await fetch(`${M.rerankBaseUrl}/rerank`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({model:M.rerankModel,query:e,documents:t,top_n:Math.min(n,t.length)}),signal:AbortSignal.timeout(M.rerankTimeoutMs)});if(!s.ok)return console.error(`[ariadne/rerank] HTTP ${s.status}: ${(await s.text()).slice(0,200)}`),null;let i=await s.json();return Array.isArray(i.results)?i.results:null}catch(s){return console.error("[ariadne/rerank] error:",s instanceof Error?s.message:String(s)),null}}function gn(e){if(!M.embedEnabled)return()=>{};let t=!1,n=!1,s=async()=>{if(t||n)return;n=!0;try{while(!t){let o=await e`
          SELECT id, content
          FROM thread_chunks
          WHERE embedding IS NULL
          ORDER BY id ASC
          LIMIT ${M.embedBatchSize}
        `;if(o.length===0)break;let c=await Rt(o.map((a)=>a.content),"doc");if(!c)break;for(let a=0;a<o.length;a++){let m=It(c[a]);await e`
            UPDATE thread_chunks
            SET embedding = ${m}::vector,
                embedded_model = ${M.embedModel}
            WHERE id = ${o[a].id}
          `}}}catch(o){console.error("[ariadne/embed-worker] error:",o instanceof Error?o.message:String(o))}finally{n=!1}},i=setInterval(s,M.embedPollMs);return s(),()=>{t=!0,clearInterval(i)}}var Jr=[/^\/(private\/)?tmp(\/|$)/,/^\/(private\/)?var\/folders\//,/\/lab-papers-(fixture|accept|candidate)/,/\/research-\d+\./,/\/epoch2_twin(\/|$)/,/\/\.worktrees\/.*test/i],Zr=new Set(["edit","write","bash","codemode","swarm_run","apply_patch","edit_file","write_file","run_command","write_to_file","replace_file_content","multi_replace_file_content"]);function En(e){if(!e)return null;let t=e.replace(/\/+$/,"");if(!t||t==="/Users/falke"||t==="~")return"home";let n=t.match(/\/Developer\/repos\/(?:public|private)\/([^/]+)/);if(n)return n[1];let s=t.match(/\/Developer\/repos\/external\/([^/]+\/[^/]+)/);if(s)return s[1];let i=t.match(/\/Developer\/lab\/([^/]+)/);if(i)return i[1];let o=t.match(/\/Developer\/\.worktrees\/([^/]+)/);if(o)return o[1];let c=t.match(/\/Volumes\/Mimi\/Developer\/[^/]+\/[^/]+\/([^/]+)/);if(c)return c[1];let a=t.split("/").filter(Boolean);return a[a.length-1]??null}function Ot(e,t,n){if(e&&e.trim().length>0)return e.trim().slice(0,180);let s=t.find((i)=>i.role==="user"&&i.content.trim().length>0);if(s){let i=s.content.replace(/\s+/g," ").trim().slice(0,120);if(i.length>0)return i}return n?`${n} session`:null}function yn(e,t,n,s){let i=t.filter((g)=>g.role==="user"&&g.content.trim().length>0),o=t.filter((g)=>g.role==="assistant"&&g.content.trim().length>0),c=t.filter((g)=>g.role==="tool_summary"),a=i.length,m=a+o.length,h=c.length,b=i.reduce((g,_)=>g+_.content.length,0)+o.reduce((g,_)=>g+_.content.length,0),I=c.some((g)=>g.tool_name&&Zr.has(g.tool_name)),p=c.filter((g)=>g.is_error).length,y=Math.max(0,new Date(s).getTime()-new Date(n).getTime());if(a===0)return{signal_tier:"slop",signal_reason:"no_user_turns",user_turn_count:a,turn_count:m,tool_call_count:h};if(e&&Jr.some((g)=>g.test(e)))return{signal_tier:"slop",signal_reason:"scratch_or_fixture_cwd",user_turn_count:a,turn_count:m,tool_call_count:h};if(o.length===0)return{signal_tier:"slop",signal_reason:"aborted_before_reply",user_turn_count:a,turn_count:m,tool_call_count:h};if(a===1&&b<280&&h===0)return{signal_tier:"slop",signal_reason:"trivial_one_shot",user_turn_count:a,turn_count:m,tool_call_count:h};if(h>=4&&p/h>=0.75&&a<=1)return{signal_tier:"slop",signal_reason:"failing_tool_loop",user_turn_count:a,turn_count:m,tool_call_count:h};if(a>=4||a>=2&&I&&b>=2500||b>=6000&&y>=120000)return{signal_tier:"high",signal_reason:a>=4?"multi_turn_steered":"substantive_work",user_turn_count:a,turn_count:m,tool_call_count:h};if(a<=2&&b<1500&&!I)return{signal_tier:"ephemeral",signal_reason:"short_lookup",user_turn_count:a,turn_count:m,tool_call_count:h};return{signal_tier:"normal",signal_reason:"standard_session",user_turn_count:a,turn_count:m,tool_call_count:h}}import{createHash as qr}from"crypto";var es=2000,ts=2800;function ns(e){let t=e.role==="user"?"USER: ":e.role==="assistant"?"ASSISTANT: ":e.role==="compaction"?"COMPACTION: ":e.role==="tool_summary"?`TOOL(${e.tool_name??"tool"}${e.is_error?" ERROR":""}): `:"NOTE: ",n=e.content.trim();if(!n)return"";let s=n.length>1800?n.slice(0,1800)+"\u2026":n;return t+s}function Tn(e,t){let n=[],s=[],i=0,o=-1,c=-1,a=()=>{if(s.length===0)return;let m=e?`${e}

${s.join(`

`)}`:s.join(`

`),h=qr("sha256").update(m).digest("hex");n.push({chunk_index:n.length,seq_start:o,seq_end:c,content:m,content_sha256:h}),s=[],i=0,o=-1,c=-1};for(let m of t){let h=ns(m);if(!h)continue;if(i>0&&i+h.length+2>ts)a();if(o===-1)o=m.seq;if(c=m.seq,s.push(h),i+=h.length+2,i>=es)a()}return a(),n}function nt(e){let t=(e??"").trim().toLowerCase();if(!t)return"unknown";return t.replace(/\.(local|internal|lan|home|localdomain)$/i,"").replace(/\.[^.]+\.ts\.net$/i,"")}async function Sn(e,t){if(!t.harness||!t.external_id||!t.host)throw Error("harness, external_id, and host are required");let n=nt(t.host),s=t.project??En(t.cwd),i=Array.isArray(t.events)?t.events:[];return await e.begin(async(o)=>{let a=(await o`
      SELECT id, signal_tier, signal_reason, raw_meta, title
      FROM threads
      WHERE harness = ${t.harness}
        AND host = ${n}
        AND external_id = ${t.external_id}
      FOR UPDATE
    `)[0],m=Boolean(a?.raw_meta?.manual_triage),h={...a?.raw_meta??{},...t.raw_meta??{}},b=Ot(t.title??a?.title,i,s),[I]=await o`
      INSERT INTO threads (
        harness, external_id, host, cwd, project, title,
        parent_external_id, model, provider,
        started_at, updated_at, source_path, source_cursor, tags, raw_meta
      ) VALUES (
        ${t.harness},
        ${t.external_id},
        ${n},
        ${t.cwd??null},
        ${s},
        ${b},
        ${t.parent_external_id??null},
        ${t.model??null},
        ${t.provider??null},
        ${t.started_at}::timestamptz,
        ${t.updated_at}::timestamptz,
        ${t.source_path??null},
        ${t.source_cursor??0},
        ${t.tags??[]},
        ${o.json(h)}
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
    `,p=I.id;for(let L of i)await o`
        INSERT INTO thread_events (
          thread_id, seq, external_event_id, parent_event_id,
          role, ts, content, tool_name, is_error,
          original_bytes, content_sha256, meta
        ) VALUES (
          ${p}::uuid,
          ${L.seq},
          ${L.external_event_id??null},
          ${L.parent_event_id??null},
          ${L.role},
          ${L.ts?L.ts:null}::timestamptz,
          ${L.content},
          ${L.tool_name??null},
          ${Boolean(L.is_error)},
          ${L.original_bytes??null},
          ${L.content_sha256??null},
          ${o.json(L.meta??{})}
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
      `;let y=await o`
      SELECT seq, external_event_id, parent_event_id, role,
             ts::text as ts, content, tool_name, is_error,
             original_bytes, content_sha256
      FROM thread_events
      WHERE thread_id = ${p}::uuid
      ORDER BY seq ASC
    `,g=yn(t.cwd,y,t.started_at,t.updated_at),_=m?a.signal_tier:g.signal_tier,P=m?a.signal_reason??g.signal_reason:g.signal_reason,C=Ot(t.title??a?.title,y,s);await o`
      UPDATE threads
      SET title = COALESCE(${C}, title),
          turn_count = ${g.turn_count},
          user_turn_count = ${g.user_turn_count},
          tool_call_count = ${g.tool_call_count},
          signal_tier = ${_},
          signal_reason = ${P}
      WHERE id = ${p}::uuid
    `;let q=[`[${t.harness}/${n}]`,s?`project:${s}`:"",C?`title:${C}`:""].filter(Boolean).join(" "),z=Tn(q,y),Z=await o`
      SELECT chunk_index, content_sha256
      FROM thread_chunks
      WHERE thread_id = ${p}::uuid
    `,D=new Map(Z.map((L)=>[L.chunk_index,L.content_sha256])),oe=0;for(let L of z){if(D.get(L.chunk_index)===L.content_sha256)continue;oe++,await o`
        INSERT INTO thread_chunks (
          thread_id, chunk_index, seq_start, seq_end, content, content_sha256, embedding, embedded_model
        ) VALUES (
          ${p}::uuid,
          ${L.chunk_index},
          ${L.seq_start},
          ${L.seq_end},
          ${L.content},
          ${L.content_sha256},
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
      `}return await o`
      DELETE FROM thread_chunks
      WHERE thread_id = ${p}::uuid
        AND chunk_index >= ${z.length}
    `,{thread_id:p,signal_tier:_,signal_reason:P,events_upserted:i.length,chunks_total:z.length,chunks_changed:oe}})}var bn={high:1.2,normal:1,ephemeral:0.85,slop:0.45};async function rt(e,t){let n=(t.query??"").trim(),s=Math.max(1,Math.min(50,t.limit??10)),i=Math.max(s*3,M.rerankPool),o=t.harness?Array.isArray(t.harness)?t.harness:[t.harness]:null,c=Boolean(t.include_slop),a=Boolean(t.include_superseded),m=t.signal_tiers?.length?t.signal_tiers:null,h=t.outcomes?.length?t.outcomes:null,b=(E)=>{let O=[],T=[],l=(N,H)=>{T.push(H),O.push(N(T.length))};if(o&&o.length>0)l((N)=>`${E}.harness = ANY($${N}::text[])`,o);if(t.project)l((N)=>`${E}.project = $${N}`,t.project);if(t.host)l((N)=>`${E}.host = $${N}`,nt(t.host));if(t.since)l((N)=>`${E}.updated_at >= $${N}::timestamptz`,t.since);if(t.until)l((N)=>`${E}.updated_at <= $${N}::timestamptz`,t.until);if(m)l((N)=>`${E}.signal_tier = ANY($${N}::text[])`,m);else if(!c)O.push(`${E}.signal_tier <> 'slop'`);if(h)l((N)=>`${E}.outcome = ANY($${N}::text[])`,h);else if(!a)O.push(`${E}.outcome <> 'superseded'`);return{whereSql:O.length>0?"AND "+O.join(" AND "):"",params:T}},I=(async()=>{if(!n)return[];let{whereSql:E,params:O}=b("t");O.push(n);let T=O.length;O.push(i);let l=O.length,N=`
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
        (ts_rank_cd(c.fts, websearch_to_tsquery('english', $${T})) +
         0.5 * ts_rank_cd(t.fts, websearch_to_tsquery('english', $${T}))) AS rank_score
      FROM thread_chunks c
      JOIN threads t ON t.id = c.thread_id
      WHERE (c.fts @@ websearch_to_tsquery('english', $${T})
          OR t.fts @@ websearch_to_tsquery('english', $${T}))
        ${E}
      ORDER BY rank_score DESC
      LIMIT $${l}
    `;return await e.unsafe(N,O)})(),p=(async()=>{if(!n)return{rows:[],usedVector:!1};let E=await Rt([n],"query");if(!E||!E[0])return{rows:[],usedVector:!1};let O=It(E[0]),{whereSql:T,params:l}=b("t");l.push(O);let N=l.length;l.push(i);let H=l.length,v=`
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
        (1.0 - (c.embedding <=> $${N}::vector)) AS rank_score
      FROM thread_chunks c
      JOIN threads t ON t.id = c.thread_id
      WHERE c.embedding IS NOT NULL
        ${T}
      ORDER BY c.embedding <=> $${N}::vector ASC
      LIMIT $${H}
    `;return{rows:await e.unsafe(v,l),usedVector:!0}})(),[y,g]=await Promise.all([I,p]),_=60,P=new Map;y.forEach((E,O)=>{let T=`${E.thread_id}:${E.chunk_index}`,l=P.get(T),N=1/(60+O+1);if(l)l.rrf+=N;else P.set(T,{row:E,rrf:N})}),g.rows.forEach((E,O)=>{let T=`${E.thread_id}:${E.chunk_index}`,l=P.get(T),N=1/(60+O+1);if(l)l.rrf+=N;else P.set(T,{row:E,rrf:N})});let C=Date.now(),q=new Map;for(let{row:E,rrf:O}of P.values()){let T=bn[E.signal_tier]??1,N=1+0.15/(1+Math.max(0,(C-new Date(E.updated_at).getTime())/86400000)/14),H=O*T*N,v=q.get(E.thread_id);if(!v||H>v.score)q.set(E.thread_id,{row:E,score:H})}let z=[...q.values()].sort((E,O)=>O.score-E.score).slice(0,M.rerankPool),Z=!1,D=t.rerank!==!1&&M.rerankEnabled&&z.length>1,oe=new Map;if(D){let E=z.map((T)=>T.row.content.slice(0,2400)),O=await _n(n,E,Math.min(z.length,s*2));if(O&&O.length>0){Z=!0;let T=[];for(let l of O){let N=z[l.index];if(!N)continue;let H=bn[N.row.signal_tier]??1;oe.set(N.row.thread_id,l.relevance_score),T.push({row:N.row,score:l.relevance_score*H})}z=T.sort((l,N)=>N.score-l.score)}}return{hits:z.slice(0,s).map(({row:E,score:O})=>({thread_id:E.thread_id,harness:E.harness,external_id:E.external_id,host:E.host,project:E.project,cwd:E.cwd,title:E.title,summary:E.summary,signal_tier:E.signal_tier,outcome:E.outcome,superseded_by:E.superseded_by,tags:E.tags??[],started_at:E.started_at,updated_at:E.updated_at,user_turn_count:E.user_turn_count,turn_count:E.turn_count,score:Number(O.toFixed(6)),rerank_score:oe.has(E.thread_id)?Number(oe.get(E.thread_id).toFixed(6)):null,snippet:E.content.slice(0,600),chunk_index:E.chunk_index,seq_start:E.seq_start,seq_end:E.seq_end})),mode:g.usedVector?"hybrid":"fts_only",reranked:Z}}var rs=[{name:"thread_search",description:"Search across unified harness threads (Pi, Agy, Aberrant, Amp, Hermes, OpenClaw) using hybrid full-text + semantic vector search and reranking. Hides slop and superseded threads by default.",inputSchema:{type:"object",properties:{query:{type:"string",description:"Search query"},harness:{type:"string",enum:["pi","agy","aberrant","claude","codex","amp","hermes","openclaw","other"]},project:{type:"string",description:"Filter by project slug"},host:{type:"string",description:"Filter by host (e.g. thanatos)"},include_slop:{type:"boolean",default:!1},include_superseded:{type:"boolean",default:!1},limit:{type:"integer",minimum:1,maximum:50,default:10}},required:["query"]}},{name:"thread_get",description:"Fetch metadata and normalized events for a specific thread by UUID or external_id.",inputSchema:{type:"object",properties:{id:{type:"string",description:"Thread UUID or external_id"},offset:{type:"integer",minimum:0,default:0},limit:{type:"integer",minimum:1,maximum:200,default:60}},required:["id"]}},{name:"thread_mark",description:"Curate a thread's signal_tier, outcome (shipped/dead_end/abandoned/superseded/reference), superseded_by link, summary, or tags.",inputSchema:{type:"object",properties:{id:{type:"string",description:"Thread UUID"},signal_tier:{type:"string",enum:["high","normal","ephemeral","slop"]},outcome:{type:"string",enum:["active","shipped","dead_end","abandoned","superseded","reference"]},superseded_by:{type:"string",description:"UUID of newer thread that replaces this one"},summary:{type:"string"},tags:{type:"array",items:{type:"string"}}},required:["id"]}},{name:"thread_stats",description:"Return counts of unified threads by harness, signal_tier, outcome, and embedding coverage.",inputSchema:{type:"object",properties:{}}}];async function vt(e,t,n=0,s=60){let o=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?await e`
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
      `;if(o.length===0)return null;let c=o[0],a=await e`
    SELECT seq, external_event_id, parent_event_id, role,
           ts::text, content, tool_name, is_error, original_bytes
    FROM thread_events
    WHERE thread_id = ${c.id}::uuid
    ORDER BY seq ASC
    OFFSET ${Math.max(0,n)}
    LIMIT ${Math.max(1,Math.min(200,s))}
  `;return{thread:c,events:a}}async function Dt(e,t,n){let s=await e`
    SELECT id::text, raw_meta FROM threads WHERE id = ${t}::uuid
  `;if(s.length===0)return null;let i={...s[0].raw_meta??{},...n.signal_tier?{manual_triage:!0}:{}},[o]=await e`
    UPDATE threads
    SET signal_tier = COALESCE(${n.signal_tier??null}, signal_tier),
        outcome = COALESCE(${n.outcome??null}, outcome),
        superseded_by = CASE
          WHEN ${n.superseded_by!==void 0} THEN ${n.superseded_by??null}::uuid
          ELSE superseded_by
        END,
        summary = CASE
          WHEN ${n.summary!==void 0} THEN ${n.summary??null}
          ELSE summary
        END,
        tags = CASE
          WHEN ${n.tags!==void 0} THEN ${n.tags??[]}::text[]
          ELSE tags
        END,
        raw_meta = ${e.json(i)}
    WHERE id = ${t}::uuid
    RETURNING id::text, harness, external_id, title, signal_tier, outcome, superseded_by::text, summary, tags
  `;return o}async function Lt(e){let[t]=await e`
    SELECT
      count(*)::int AS threads,
      (SELECT count(*)::int FROM thread_events) AS events,
      (SELECT count(*)::int FROM thread_chunks) AS chunks,
      (SELECT count(*)::int FROM thread_chunks WHERE embedding IS NOT NULL) AS chunks_embedded
    FROM threads
  `,n=await e`
    SELECT harness, count(*)::int AS count FROM threads GROUP BY harness ORDER BY count DESC
  `,s=await e`
    SELECT signal_tier, count(*)::int AS count FROM threads GROUP BY signal_tier ORDER BY count DESC
  `,i=await e`
    SELECT outcome, count(*)::int AS count FROM threads GROUP BY outcome ORDER BY count DESC
  `;return{totals:t,by_harness:n,by_signal_tier:s,by_outcome:i}}async function wn(e,t){let n=t?.id??null,s=t?.method,i=t?.params??{};if(s==="initialize")return{jsonrpc:"2.0",id:n,result:{protocolVersion:"2025-03-26",capabilities:{tools:{}},serverInfo:{name:"ariadne",version:"0.1.0"}}};if(s==="notifications/initialized")return null;if(s==="tools/list")return{jsonrpc:"2.0",id:n,result:{tools:rs}};if(s==="tools/call"){let o=i?.name,c=i?.arguments??{};try{let a;if(o==="thread_search")a=await rt(e,c);else if(o==="thread_get")a=await vt(e,String(c.id??""),c.offset??0,c.limit??60);else if(o==="thread_mark")a=await Dt(e,String(c.id??""),c);else if(o==="thread_stats")a=await Lt(e);else return{jsonrpc:"2.0",id:n,error:{code:-32601,message:`Unknown tool: ${o}`}};return{jsonrpc:"2.0",id:n,result:{content:[{type:"text",text:JSON.stringify(a,null,2)}]}}}catch(a){return{jsonrpc:"2.0",id:n,result:{isError:!0,content:[{type:"text",text:a instanceof Error?a.message:String(a)}]}}}}return{jsonrpc:"2.0",id:n,error:{code:-32601,message:`Method not found: ${s}`}}}function ue(e,t=200,n){let s={"content-type":"application/json; charset=utf-8"};if(n)s["x-ariadne-identity"]=n;return new Response(JSON.stringify(e),{status:t,headers:s})}async function ss(){let e=fn();console.log("[ariadne] running migrations..."),await pn(e),console.log("[ariadne] migrations complete");let t=gn(e),n=Bun.serve({port:M.port,async fetch(o){let c=new URL(o.url),a=c.pathname;if(a==="/healthz"&&o.method==="GET")try{return await e`SELECT 1`,ue({ok:!0,service:"ariadne"})}catch(b){return ue({ok:!1,error:b instanceof Error?b.message:String(b)},503)}let m=Ht(o,M.apiKeys);if(!m.ok)return console.warn(`[ariadne] unauthorized method=${o.method} path=${a}`),ue({error:"unauthorized"},401);let h=m.identity??"anonymous";try{if(a==="/v1/ingest"&&o.method==="POST"){let p=await o.json(),y=await Sn(e,p);return console.log(`[ariadne] req identity=${h} method=POST path=/v1/ingest status=200`),ue(y,200,h)}if(a==="/v1/search"&&o.method==="POST"){let p=await o.json(),y=await rt(e,p);return console.log(`[ariadne] req identity=${h} method=POST path=/v1/search status=200`),ue(y,200,h)}if(a==="/v1/stats"&&o.method==="GET"){let p=await Lt(e);return console.log(`[ariadne] req identity=${h} method=GET path=/v1/stats status=200`),ue(p,200,h)}if(a==="/v1/threads"&&o.method==="GET"){let p=Math.max(1,Math.min(100,Number(c.searchParams.get("limit")??"30"))),y=Math.max(0,Number(c.searchParams.get("offset")??"0")),g=c.searchParams.get("harness"),_=c.searchParams.get("project"),P=c.searchParams.get("include_slop")==="true",C=await e`
            SELECT id::text, harness, external_id, host, cwd, project, title,
                   started_at::text, updated_at::text,
                   turn_count, user_turn_count, tool_call_count,
                   signal_tier, signal_reason, outcome, superseded_by::text, summary, tags
            FROM threads
            WHERE (${g}::text IS NULL OR harness = ${g})
              AND (${_}::text IS NULL OR project = ${_})
              AND (${P}::boolean OR signal_tier <> 'slop')
            ORDER BY updated_at DESC
            OFFSET ${y}
            LIMIT ${p}
          `;return console.log(`[ariadne] req identity=${h} method=GET path=/v1/threads status=200`),ue({threads:C},200,h)}let b=a.match(/^\/v1\/threads\/([^/]+)\/mark$/);if(b&&o.method==="PATCH"){let p=decodeURIComponent(b[1]),y=await o.json(),g=await Dt(e,p,y);if(!g)return ue({error:"not_found"},404,h);return console.log(`[ariadne] req identity=${h} method=PATCH path=/v1/threads/:id/mark status=200`),ue(g,200,h)}let I=a.match(/^\/v1\/threads\/([^/]+)$/);if(I&&o.method==="GET"){let p=decodeURIComponent(I[1]),y=Number(c.searchParams.get("offset")??"0"),g=Number(c.searchParams.get("limit")??"80"),_=await vt(e,p,y,g);if(!_)return ue({error:"not_found"},404,h);return console.log(`[ariadne] req identity=${h} method=GET path=/v1/threads/:id status=200`),ue(_,200,h)}if(a==="/mcp"&&o.method==="POST"){let p=await o.json(),y=typeof p?.method==="string"?p.method:"unknown",g=y==="tools/call"&&typeof p?.params?.name==="string"?` tool=${p.params.name}`:"",_=await wn(e,p);if(_===null)return console.log(`[ariadne] req identity=${h} method=POST path=/mcp rpc=${y} status=202`),new Response(null,{status:202,headers:{"x-ariadne-identity":h}});return console.log(`[ariadne] req identity=${h} method=POST path=/mcp rpc=${y}${g} status=200`),ue(_,200,h)}return ue({error:"not_found"},404,h)}catch(b){return console.error(`[ariadne] request error identity=${h} method=${o.method} path=${a}:`,b),ue({error:b instanceof Error?b.message:String(b)},500,h)}}}),s=M.apiKeys.map((o)=>o.identity);console.log(s.length>0?`[ariadne] listening on :${n.port} (auth identities: ${s.join(", ")})`:`[ariadne] listening on :${n.port} (auth disabled: no API keys configured)`);let i=async()=>{console.log("[ariadne] shutting down..."),t(),n.stop(!0),await hn(),process.exit(0)};process.on("SIGTERM",i),process.on("SIGINT",i)}ss().catch((e)=>{console.error("[ariadne] fatal startup error:",e),process.exit(1)});
