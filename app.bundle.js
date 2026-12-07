import"./bundle/chunk-4TEAAF43.js";import{firebaseConfig as Jl,teacherGithubIds as Ol,firebaseSdk as cd}from"./firebase-config.js";var pt=e=>String(e||"").trim().toLowerCase(),ii=e=>e.email?pt(e.email):e.ghId?"gh-"+e.ghId:"";async function oi(e,t,{adminGithubIds:n=[]}={}){let s=await import(t),a=s.initializeApp(e),r=s.getAuth(a),i=s.getFirestore(a),o=null,l=null,h=()=>l||(l=s.getAuth(s.initializeApp(e,"account-maker"))),f=x=>{if(!x)return null;let $=x.providerData.find(L=>L.providerId==="github.com"),A=x.providerData.find(L=>L.providerId==="password");return{uid:x.uid,provider:$?"github":"password",ghId:$?String($.uid):null,email:A?pt(x.email):null,login:o,name:x.displayName||$?.displayName||"",photo:x.photoURL||$?.photoURL||""}},d=async x=>{let $=await s.getDocs(x);return $.empty?null:{id:$.docs[0].id,...$.docs[0].data()}},m=async x=>(await s.getDocs(x)).docs.map($=>({id:$.id,...$.data()})),w=async(x,$)=>{let A=await s.getDoc(s.doc(i,x,$));return A.exists()?{id:A.id,...A.data()}:null};return{mode:"firebase",onAuth(x){s.onAuthStateChanged(r,$=>x(f($)))},async signInGithub(){let x=await s.signInWithPopup(r,new s.GithubAuthProvider);return o=s.getAdditionalUserInfo(x)?.username||null,f(x.user)},async signInEmail(x,$){return f((await s.signInWithEmailAndPassword(r,pt(x),$)).user)},async signOut(){await s.signOut(r)},async sendReset(x){await s.sendPasswordResetEmail(r,pt(x))},async setPassword(x,$){$&&await s.reauthenticateWithCredential(r.currentUser,s.EmailAuthProvider.credential(r.currentUser.email,$)),await s.updatePassword(r.currentUser,x)},async whoIs(x){let A=!!x.ghId&&n.includes(String(x.ghId))?{admin:!0,courses:null}:null;if(!A&&x.email){let g=await w("teachers",x.email).catch(()=>null);g&&(A={...g,admin:!1})}let L=null;try{x.ghId&&(L=await d(s.query(s.collection(i,"students"),s.where("ghId","==",String(x.ghId)),s.limit(1)))),!L&&x.email&&(L=await d(s.query(s.collection(i,"students"),s.where("email","==",x.email),s.limit(1))))}catch{L=null}return{teacher:A,student:L}},async loadProgress(x){let $=await w("progress",x);return $?(delete $.id,$):null},async saveProgress(x,$){await s.setDoc(s.doc(i,"progress",x),$)},async loadOldUser(x){return w("users",x).catch(()=>null)},async requestAccess(x){try{await s.setDoc(s.doc(i,"requests",String(x.ghId)),{login:x.login||"",name:x.name||"",ts:Date.now()})}catch{}},async listStudents(x){return m(s.query(s.collection(i,"students"),s.where("courses","array-contains",x)))},async findStudent({email:x,ghId:$}){if(x){let A=await d(s.query(s.collection(i,"students"),s.where("email","==",pt(x)),s.limit(1)));if(A)return A}return $?d(s.query(s.collection(i,"students"),s.where("ghId","==",String($)),s.limit(1))):null},async saveStudent(x,$){await s.setDoc(s.doc(i,"students",x),$)},async deleteStudent(x){await s.deleteDoc(s.doc(i,"students",x))},async loadProgressMany(x){return Object.fromEntries(await Promise.all(x.map(async $=>[$,await w("progress",$).catch(()=>null)])))},async deleteProgress(x){await s.deleteDoc(s.doc(i,"progress",x))},async getCard(x){return w("cards",x).catch(()=>null)},async saveCard(x,$){await s.setDoc(s.doc(i,"cards",x),$)},async createLogin(x,$){let A=h();try{return await s.createUserWithEmailAndPassword(A,pt(x),$),await s.signOut(A),"created"}catch(L){try{await s.signOut(A)}catch{}if(L?.code==="auth/email-already-in-use")return"exists";throw L}},async listRequests(){return m(s.collection(i,"requests")).then(x=>x.map($=>({...$,ghId:$.id})))},async removeRequest(x){await s.deleteDoc(s.doc(i,"requests",String(x)))},async listTeachers(){return m(s.collection(i,"teachers"))},async saveTeacher(x,$){await s.setDoc(s.doc(i,"teachers",pt(x)),$)},async deleteTeacher(x){await s.deleteDoc(s.doc(i,"teachers",pt(x)))},async listEdits(){return m(s.collection(i,"edits"))},async listAssessments(){return m(s.collection(i,"assessments"))},async saveAssessment(x,$){await s.setDoc(s.doc(i,"assessments",x),$)},async deleteAssessment(x){await s.deleteDoc(s.doc(i,"assessments",x))},async saveEdit(x,$){await s.setDoc(s.doc(i,"edits",x),$)},async deleteEdit(x){await s.deleteDoc(s.doc(i,"edits",x))},async listOldRoster(){return m(s.collection(i,"roster")).catch(()=>[])},async listOldUsers(){return m(s.collection(i,"users")).catch(()=>[])}}}var Ma="ap-review-demo-v4";function $c(){try{return JSON.parse(localStorage.getItem(Ma))||null}catch{return null}}var os=null;function Lc(){return os||(os=$c()||{session:null,students:{},progress:{},cards:{},teachers:{},requests:{},accounts:{},sent:[],edits:{},assessments:{}}),os}function _e(){try{localStorage.setItem(Ma,JSON.stringify(os))}catch{}}var nt=e=>e==null?e:JSON.parse(JSON.stringify(e));function li({adminGithubIds:e,seed:t}){let n={student:{uid:"demo-student",provider:"github",ghId:"1000001",email:null,login:"demo-student",name:"Demo Student",photo:""},teacher:{uid:"demo-teacher",provider:"github",ghId:e[0]||"1",email:null,login:"jd12",name:"J.D. DeVaughn-Brown",photo:""},stranger:{uid:"demo-stranger",provider:"github",ghId:"1000099",email:null,login:"not-on-the-list",name:"Not On The List",photo:""}},s=()=>{},a=Lc();!a.seeded&&t&&(t(a,n),a.seeded=!0,_e());let r=l=>Object.entries(a.students).map(([h,f])=>({id:h,...f})).find(h=>l.ghId&&h.ghId===String(l.ghId)||l.email&&h.email===l.email)||null,i=l=>({uid:"demo-pw-"+l,provider:"password",ghId:null,email:l,login:"",name:"",photo:""}),o=()=>a.session?.startsWith("pw:")?i(a.session.slice(3)):n[a.session]||null;return{mode:"demo",people:n,onAuth(l){s=l,l(o())},async signInGithub(l="student"){return a.session=l,_e(),s(n[l]),n[l]},async signInEmail(l,h){let f=pt(l),d=a.accounts[f];if(!d||d.password!==h)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});a.session="pw:"+f,_e();let m=i(f);return s(m),m},async signOut(){a.session=null,_e(),s(null)},async sendReset(l){a.sent.push({email:pt(l),ts:Date.now()}),_e()},async setPassword(l,h){let f=a.session?.slice(3),d=a.accounts[f];if(h!==void 0&&d.password!==h)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});d.password=l,_e()},async whoIs(l){let h=!!l.ghId&&e.includes(String(l.ghId)),f=!h&&l.email?a.teachers[l.email]:null;return{teacher:h?{admin:!0,courses:null}:f?{...nt(f),admin:!1}:null,student:nt(r(l))}},async loadProgress(l){return nt(a.progress[l])||null},async saveProgress(l,h){a.progress[l]=nt(h),_e()},async loadOldUser(){return null},async requestAccess(l){a.requests[l.ghId]={login:l.login,name:l.name,ts:Date.now()},_e()},async listStudents(l){return Object.entries(a.students).map(([h,f])=>({id:h,...nt(f)})).filter(h=>(h.courses||[]).includes(l))},async findStudent({email:l,ghId:h}){let f=Object.entries(a.students).map(([d,m])=>({id:d,...nt(m)}));return f.find(d=>l&&d.email===pt(l))||f.find(d=>h&&d.ghId===String(h))||null},async saveStudent(l,h){a.students[l]=nt(h),_e()},async deleteStudent(l){delete a.students[l],_e()},async loadProgressMany(l){return Object.fromEntries(l.map(h=>[h,nt(a.progress[h])||null]))},async deleteProgress(l){delete a.progress[l],_e()},async getCard(l){return nt(a.cards[l])||null},async saveCard(l,h){a.cards[l]=nt(h),_e()},async createLogin(l,h){let f=pt(l);return a.accounts[f]?"exists":(a.accounts[f]={password:h},_e(),"created")},async listRequests(){return Object.entries(a.requests).map(([l,h])=>({ghId:l,...h}))},async removeRequest(l){delete a.requests[l],_e()},async listTeachers(){return Object.entries(a.teachers).map(([l,h])=>({id:l,...nt(h)}))},async saveTeacher(l,h){a.teachers[pt(l)]=nt(h),_e()},async deleteTeacher(l){delete a.teachers[pt(l)],_e()},async listEdits(){return Object.entries(a.edits||{}).map(([l,h])=>({id:l,...nt(h)}))},async listAssessments(){return Object.entries(a.assessments||{}).map(([l,h])=>({id:l,...nt(h)}))},async saveAssessment(l,h){(a.assessments||(a.assessments={}))[l]=nt(h),_e()},async deleteAssessment(l){delete(a.assessments||{})[l],_e()},async saveEdit(l,h){(a.edits||(a.edits={}))[l]=nt(h),_e()},async deleteEdit(l){delete(a.edits||{})[l],_e()},async listOldRoster(){return[]},async listOldUsers(){return[]},sentResets:()=>nt(a.sent),reset(){os=null;try{localStorage.removeItem(Ma)}catch{}}}}var Ea=[3e5,864e5,1728e5,3456e5,6912e5,13824e5];function zn(){return{b:0,due:0,n:0,c:0,last:null,wrong:{},ts:0}}function en(e,t,n=Date.now(),s={}){let a={...zn(),...e,wrong:{...e?.wrong||{}}};return a.n+=1,a.ts=n,t===1?(a.c+=1,a.b=Math.min(5,a.b+1),a.due=n+Ea[a.b],a.last=1):t===.5?(a.c+=.5,a.due=n+Ea[Math.max(1,Math.min(a.b,1))],a.last=.5):(a.b=0,a.due=n+Ea[0],a.last=0),s.choice!==void 0&&t!==1&&(a.wrong[s.choice]=(a.wrong[s.choice]||0)+1),s.wr&&(a.wr=s.wr),s.choice!==void 0&&(a.pick=s.choice),s.typed!==void 0&&(a.typed=String(s.typed).slice(0,500)),a}function Tc(e){return!e||!e.n?0:Math.min(e.b,3)/3}var Mc=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},Ec=(e,t=Date.now())=>!e.opens||e.opens<=Mc(t),Qt=(e,t=Date.now())=>e.items.filter(n=>Ec(n,t));function Wa(e,t){let n={};for(let s of e.skills){let a=Qt(e).filter(i=>i.skill===s.id),r=a.filter(i=>t[i.id]?.n);n[s.id]={value:a.length?a.reduce((i,o)=>i+Tc(t[o.id]),0)/a.length:0,seen:r.length,total:a.length}}return n}function Wc(e,t){var r;let n={};for(let i of e)(n[r=i.skill]||(n[r]=[])).push(i);for(let i in n)n[i].sort(()=>t()-.5);let s=Object.keys(n).sort(()=>t()-.5),a=[];for(;s.some(i=>n[i].length);)for(let i of s)n[i].length&&a.push(n[i].shift());return a}var ls=new Set(["wr","fr","code","essay","frq"]);function ci(e,t,{size:n=10,now:s=Date.now(),rand:a=Math.random,types:r=null,skills:i=null,filter:o=null,longCap:l=2,mix:h=null}={}){let f=Qt(e,s).filter(A=>(!r||r.includes(A.type))&&(!i||i.includes(A.skill))&&(!o||o(A))),d=f.filter(A=>t[A.id]?.n&&t[A.id].due<=s).sort((A,L)=>t[A.id].b-t[L.id].b||t[A.id].due-t[L.id].due),m=Wc(f.filter(A=>!t[A.id]?.n),a),w=[],x=0;for(let A of[...d,...m]){if(w.length>=n)break;if(ls.has(A.type)){if(x>=l)continue;x++}w.push(A)}if(h&&w.length){let A=Math.min(h.per,w.length),L=[...d,...m].filter(g=>h.filter(g)&&!w.includes(g)&&!ls.has(g.type));for(let g=w.length-1;g>=0&&w.filter(h.filter).length<A&&L.length;g--){let B=w[g];!h.filter(B)&&!ls.has(B.type)&&!t[B.id]?.n&&(w[g]=L.shift())}}let $=!1;if(!w.length){$=!0;let A=f.every(g=>ls.has(g.type)),L=f.filter(g=>A||!ls.has(g.type)).sort((g,B)=>(t[g.id]?.b??0)-(t[B.id]?.b??0)||(t[g.id]?.due??0)-(t[B.id]?.due??0));w.push(...L.slice(0,n))}return{items:w,extra:$,due:d.length,fresh:m.length}}function qa(e,t,n=Date.now()){let s=0,a=0,r=1/0;for(let i of Qt(e,n)){let o=t[i.id];o?.n?o.due<=n?s++:r=Math.min(r,o.due):a++}return{due:s,fresh:a,next:r}}function hi(e,t,n=Math.random,s=null){let a=e.mock,r=e.forms?.find(d=>d.id===s);if(r)return{partA:r.items.filter(d=>d.type==="mcq"),partB:r.items.filter(d=>d.type!=="mcq")};let i=d=>t[d.id]?.ts||0,o=(d,m)=>d.filter(x=>!m.has(x.id)).sort((x,$)=>i(x)-i($)||n()-.5).slice(0,3).sort(()=>n()-.5)[0],l=new Set,h=[];for(let d of a.partA.slots){let m=o(Qt(e).filter(w=>w.type==="mcq"&&d.includes(w.skill)),l);m&&(l.add(m.id),h.push(m))}let f=[];if(a.partB.kind==="wr")for(let d of a.partB.slots){let m=o(Qt(e).filter(w=>d.includes(w.skill)),l);m&&(l.add(m.id),f.push(m))}else f=Object.keys(e.sets).map(m=>({id:m,items:e.items.filter(w=>w.type==="fr"&&w.set===m)})).map(m=>({...m,last:Math.max(0,...m.items.map(i))+n()})).sort((m,w)=>m.last-w.last)[0]?.items||[];return{partA:h,partB:f}}function di(e,t,n=[]){return e.mock.partB.kind==="fr"?t.reduce((s,a,r)=>s+(a||0)*(n[r]?.scale??e.mock.partB.scale),0):t.reduce((s,a)=>s+(a||0),0)}var ot=e=>e.type==="fr"?1:(e.rows||[]).reduce((t,n)=>t+(n.max??(n.levels?n.levels.length-1:1)),0);function Ba(e,t){let n=e.mock.partB.kind;return n==="fr"?t.reduce((s,a)=>s+(a.scale??e.mock.partB.scale),0):n==="rubric"?t.reduce((s,a)=>s+ot(a),0):t.length*e.mock.partB.points}function Ha(e){return String(e??"").replace(/\r\n/g,`
`).split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/^\n+|\n+$/g,"")}function Na(e){return String(e??"").trim().toLowerCase().replace(/^["']|["']$/g,"").replace(/\s+/g," ")}var qc={id:"csp-q3",lazy:()=>import("./bundle/csp-q3-KXIUAQDW.js")},Bc={id:"cyber-u2",lazy:()=>import("./bundle/cyber-u2-7SEEB3CX.js")},Hc={id:"csa",lazy:()=>import("./bundle/csa-XN3Q5BRH.js")},Pa={id:"whap",lazy:()=>import("./bundle/whap-B62YFHD2.js")},Ra={id:"calc",lazy:()=>import("./bundle/calc-XKBXG5LY.js")},Nc={id:"calcbc",lazy:()=>import("./bundle/calcbc-U43BNOL7.js")},ui={id:"gov",lazy:()=>import("./bundle/gov-YFZQZYLY.js")},Pc={id:"precalc",lazy:()=>import("./bundle/precalc-NFQIVE2Q.js")},Rc={id:"phys1",lazy:()=>import("./bundle/phys1-Y7RXX2ZQ.js")},Ic={id:"apush",lazy:()=>import("./bundle/apush-FCVVFD3D.js")},xt=[{id:"csp",name:"AP Computer Science Principles",short:"AP CSP",period:"Period D",book:!0,decks:[qc]},{id:"csa",name:"AP Computer Science A",short:"AP CSA",period:"Period B",book:!1,decks:[Hc]},{id:"cyber",name:"AP Cybersecurity",short:"AP Cyber",period:"Period F",book:!1,decks:[Bc]},{id:"whap",name:"AP World History: Modern",short:"AP World (B)",period:"Period B",book:!1,passwords:!0,decks:[Pa]},{id:"whap-c",name:"AP World History: Modern",short:"AP World (C)",period:"Period C",book:!1,passwords:!0,decks:[Pa]},{id:"whap-d",name:"AP World History: Modern",short:"AP World (D)",period:"Period D",book:!1,passwords:!0,decks:[Pa]},{id:"calc-a",name:"AP Calculus AB",short:"AP Calc AB (A)",period:"Period A",book:!1,passwords:!0,decks:[Ra]},{id:"calc",name:"AP Calculus AB",short:"AP Calc AB (B)",period:"Period B",book:!1,passwords:!0,decks:[Ra]},{id:"calc-d",name:"AP Calculus AB",short:"AP Calc AB (D)",period:"Period D",book:!1,passwords:!0,decks:[Ra]},{id:"gov-b",name:"AP U.S. Government and Politics",short:"AP Gov (B)",period:"Period B",book:!1,passwords:!0,decks:[ui]},{id:"gov-h",name:"AP U.S. Government and Politics",short:"AP Gov (H)",period:"Period H",book:!1,passwords:!0,decks:[ui]},{id:"precalc",name:"AP Precalculus",short:"AP Precalc",period:"Sections to come",book:!1,passwords:!0,decks:[Pc]},{id:"phys1",name:"AP Physics 1",short:"AP Physics 1",period:"Sections to come",book:!1,passwords:!0,decks:[Rc]},{id:"apush",name:"AP U.S. History",short:"AP U.S. History",period:"Sections to come",book:!1,passwords:!0,decks:[Ic]},{id:"calcbc",name:"AP Calculus BC",short:"AP Calc BC",period:"Sections to come",book:!1,passwords:!0,decks:[Nc]}],Fn=e=>xt.find(t=>t.id===e),Ia=e=>(e?.courses?.length?e.courses:["csp"]).filter(t=>Fn(t));async function pi(e){if(!e.lazy)return e;let t=e.lazy;return e.loading||(e.loading=t().then(n=>{Object.assign(e,n.default),delete e.lazy,delete e.loading})),await e.loading,e}var mi=[["title","Title"],["source","Source line"],["lead","Lead-in"],["stem","Stem"],["classes","Classes (code)"],["methods","Methods (code)"],["code","Code"],["log","Log"],["given","Given code"],["sample","Sample output"],["listII","List (ii)"],["question","Question"],["prompt","Prompt"],["choices","Choices"],["answer","Answer"],["why","Explanation"],["earns","Earns the point"],["yes","Answers that earn the point"],["no","Answers that do not"],["example","An answer that earns the point"],["notExample","An answer that does not"],["solution","Solution"],["model","Model answer"],["evidence","Evidence a strong essay could use"],["docs","What each document offers"],["notes","Notes"],["note","Note"]],fi=e=>typeof e=="string"||Array.isArray(e)&&e.every(t=>typeof t=="string"),hs=e=>mi.filter(([t])=>t in e&&fi(e[t])&&!(t==="answer"&&typeof e[t]!="string")),Bs=(e,t)=>`${e.id}:${t.id}`,qs=e=>JSON.parse(JSON.stringify(e)),cs=new WeakMap;function Da(e){for(let t of e){if(t.lazy||cs.has(t))continue;let n=new Map;for(let s of[...t.items,...(t.forms||[]).flatMap(a=>a.items)])n.set(s.id,qs(s));cs.set(t,{items:[...t.items],forms:(t.forms||[]).map(s=>({form:s,items:[...s.items],total:s.total})),original:n})}}function Oa(e){let t=cs.get(e);return[...t.items.map(n=>({it:n,form:null})),...t.forms.flatMap(n=>n.items.map(s=>({it:s,form:n.form})))]}var Hs=(e,t)=>cs.get(e)?.original.get(t.id);function Dc(e,t){return t.type==="fr"?e.mock?.partB?.kind==="fr"?t.scale??e.mock.partB.scale:1:t.rows&&t.type!=="trace"?ot(t):e.mock?.partA?.points??1}function ds(e,t){let n=new Map(t.map(s=>[s.id,s]));for(let s of e){let a=cs.get(s);if(a){for(let{it:r}of Oa(s)){let i=a.original.get(r.id),o=n.get(Bs(s,r));for(let[l]of mi)l in i&&(r[l]=qs(i[l]));if("answer"in i&&(r.answer=qs(i.answer)),delete r.edited,delete r.hidden,!!o){for(let[l,h]of Object.entries(o.fields||{}))l in i&&fi(h)&&(r[l]=qs(h));typeof i.answer=="number"&&Number.isInteger(o.answer)&&o.answer>=0&&o.answer<(r.choices||[]).length&&(r.answer=o.answer),r.edited={by:o.by||"",ts:o.ts||0},o.hidden&&(r.hidden=!0)}}s.items=a.items.filter(r=>!r.hidden);for(let r of a.forms){r.form.items=r.items.filter(l=>!l.hidden);let i=r.items.filter(l=>l.hidden).reduce((l,h)=>l+Dc(s,h),0),o=r.total??s.mock?.total;(r.total!==void 0||i)&&(r.form.total=o-i)}}}}function gi(e,t,n,s,a){let r=Hs(e,t),i={};for(let[l,h]of Object.entries(n))JSON.stringify(h)!==JSON.stringify(r[l])&&(i[l]=h);let o={fields:i};return typeof r.answer=="number"&&s!==r.answer&&(o.answer=s),a&&(o.hidden=!0),Object.keys(i).length||"answer"in o||a?o:null}var Ht=class _i{constructor(t,n,s){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=n,this.end=s}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new _i(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},Ft=class Ki{constructor(t,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=n}range(t,n){return new Ki(n,Ht.range(this,t))}},ae=class Zi{constructor(t,n){this.name=void 0,this.position=void 0,this.length=void 0,this.rawMessage=void 0;var s="KaTeX parse error: "+t,a,r,i=n&&n.loc;if(i&&i.start<=i.end){var o=i.lexer.input;a=i.start,r=i.end,a===o.length?s+=" at end of input: ":s+=" at position "+(a+1)+": ";var l=o.slice(a,r).replace(/[^]/g,"$&\u0332"),h;a>15?h="\u2026"+o.slice(a-15,a):h=o.slice(0,a);var f;r+15<o.length?f=o.slice(r,r+15)+"\u2026":f=o.slice(r),s+=h+l+f}var d=new Error(s);return d.name="ParseError",d.__proto__=Zi.prototype,d.position=a,a!=null&&r!=null&&(d.length=r-a),d.rawMessage=t,d}};ae.prototype.__proto__=Error.prototype;var Oc=function(e,t){return e.indexOf(t)!==-1},zc=function(e,t){return e===void 0?t:e},Fc=/([A-Z])/g,jc=function(e){return e.replace(Fc,"-$1").toLowerCase()},Vc={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},Gc=/[&><"']/g;function Uc(e){return String(e).replace(Gc,t=>Vc[t])}var Ji=function e(t){return t.type==="ordgroup"||t.type==="color"?t.body.length===1?e(t.body[0]):t:t.type==="font"?e(t.body):t},Yc=function(e){var t=Ji(e);return t.type==="mathord"||t.type==="textord"||t.type==="atom"},Xc=function(e){if(!e)throw new Error("Expected non-null, but got "+String(e));return e},_c=function(e){var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},pe={contains:Oc,deflt:zc,escape:Uc,hyphenate:jc,getBaseElem:Ji,isCharacterBox:Yc,protocolFromUrl:_c},Us={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function Kc(e){if(e.default)return e.default;var t=e.type,n=Array.isArray(t)?t[0]:t;if(typeof n!="string")return n.enum[0];switch(n){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{}}}var cr=class{constructor(e){this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var t in Us)if(Us.hasOwnProperty(t)){var n=Us[t];this[t]=e[t]!==void 0?n.processor?n.processor(e[t]):e[t]:Kc(n)}}reportNonstrict(e,t,n){var s=this.strict;if(typeof s=="function"&&(s=s(e,t,n)),!(!s||s==="ignore")){if(s===!0||s==="error")throw new ae("LaTeX-incompatible input and strict mode is set to 'error': "+(t+" ["+e+"]"),n);s==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]"))}}useStrictBehavior(e,t,n){var s=this.strict;if(typeof s=="function")try{s=s(e,t,n)}catch{s="error"}return!s||s==="ignore"?!1:s===!0||s==="error"?!0:s==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]")),!1)}isTrusted(e){if(e.url&&!e.protocol){var t=pe.protocolFromUrl(e.url);if(t==null)return!1;e.protocol=t}var n=typeof this.trust=="function"?this.trust(e):this.trust;return!!n}},fn=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return Dt[Zc[this.id]]}sub(){return Dt[Jc[this.id]]}fracNum(){return Dt[Qc[this.id]]}fracDen(){return Dt[e0[this.id]]}cramp(){return Dt[t0[this.id]]}text(){return Dt[n0[this.id]]}isTight(){return this.size>=2}},hr=0,Xs=1,Vn=2,sn=3,gs=4,Mt=5,Gn=6,lt=7,Dt=[new fn(hr,0,!1),new fn(Xs,0,!0),new fn(Vn,1,!1),new fn(sn,1,!0),new fn(gs,2,!1),new fn(Mt,2,!0),new fn(Gn,3,!1),new fn(lt,3,!0)],Zc=[gs,Mt,gs,Mt,Gn,lt,Gn,lt],Jc=[Mt,Mt,Mt,Mt,lt,lt,lt,lt],Qc=[Vn,sn,gs,Mt,Gn,lt,Gn,lt],e0=[sn,sn,Mt,Mt,lt,lt,lt,lt],t0=[Xs,Xs,sn,sn,Mt,Mt,lt,lt],n0=[hr,Xs,Vn,sn,Vn,sn,Vn,sn],fe={DISPLAY:Dt[hr],TEXT:Dt[Vn],SCRIPT:Dt[gs],SCRIPTSCRIPT:Dt[Gn]},er=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function s0(e){for(var t=0;t<er.length;t++)for(var n=er[t],s=0;s<n.blocks.length;s++){var a=n.blocks[s];if(e>=a[0]&&e<=a[1])return n.name}return null}var Ys=[];er.forEach(e=>e.blocks.forEach(t=>Ys.push(...t)));function Qi(e){for(var t=0;t<Ys.length;t+=2)if(e>=Ys[t]&&e<=Ys[t+1])return!0;return!1}var jn=80,a0=function(e,t){return"M95,"+(622+e+t)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+" -"+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},r0=function(e,t){return"M263,"+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},i0=function(e,t){return"M983 "+(10+e+t)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},o0=function(e,t){return"M424,"+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+t+`
h400000v`+(40+e)+"h-400000z"},l0=function(e,t){return"M473,"+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+t+"h400000v"+(40+e)+"H1017.7z"},c0=function(e){var t=e/2;return"M400000 "+e+" H0 L"+t+" 0 l65 45 L145 "+(e-80)+" H400000z"},h0=function(e,t,n){var s=n-54-t-e;return"M702 "+(e+t)+"H400000"+(40+e)+`
H742v`+s+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+"H400000v"+(40+e)+"H742z"},d0=function(e,t,n){t=1e3*t;var s="";switch(e){case"sqrtMain":s=a0(t,jn);break;case"sqrtSize1":s=r0(t,jn);break;case"sqrtSize2":s=i0(t,jn);break;case"sqrtSize3":s=o0(t,jn);break;case"sqrtSize4":s=l0(t,jn);break;case"sqrtTall":s=h0(t,jn,n)}return s},u0=function(e,t){switch(e){case"\u239C":return"M291 0 H417 V"+t+" H291z M291 0 H417 V"+t+" H291z";case"\u2223":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z";case"\u2225":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z"+("M367 0 H410 V"+t+" H367z M367 0 H410 V"+t+" H367z");case"\u239F":return"M457 0 H583 V"+t+" H457z M457 0 H583 V"+t+" H457z";case"\u23A2":return"M319 0 H403 V"+t+" H319z M319 0 H403 V"+t+" H319z";case"\u23A5":return"M263 0 H347 V"+t+" H263z M263 0 H347 V"+t+" H263z";case"\u23AA":return"M384 0 H504 V"+t+" H384z M384 0 H504 V"+t+" H384z";case"\u23D0":return"M312 0 H355 V"+t+" H312z M312 0 H355 V"+t+" H312z";case"\u2016":return"M257 0 H300 V"+t+" H257z M257 0 H300 V"+t+" H257z"+("M478 0 H521 V"+t+" H478z M478 0 H521 V"+t+" H478z");default:return""}},wi={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:`M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`,leftmapsto:`M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`,leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:`M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`,midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`,rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},p0=function(e,t){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v1759 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+t+" v1759 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+t+" v1759 h84z";case"vert":return"M145 15 v585 v"+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+" v585 h43z";case"doublevert":return"M145 15 v585 v"+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+t+` v585 h43z
M367 15 v585 v`+t+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-t+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+t+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+t+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+t+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+t+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+t+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v602 h84z
M403 1759 V0 H319 V1759 v`+t+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+` v602 h84z
M347 1759 V0 h-84 V1759 v`+t+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(t+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(t+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(t+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(t+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}},ys=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return pe.contains(this.classes,e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e="",t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){var e=t=>t.toText();return this.children.map(e).join("")}},Ot={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},Ns={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},yi={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function m0(e,t){Ot[e]=t}function dr(e,t,n){if(!Ot[t])throw new Error("Font metrics not found for font: "+t+".");var s=e.charCodeAt(0),a=Ot[t][s];if(!a&&e[0]in yi&&(s=yi[e[0]].charCodeAt(0),a=Ot[t][s]),!a&&n==="text"&&Qi(s)&&(a=Ot[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var za={};function f0(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!za[t]){var n=za[t]={cssEmPerMu:Ns.quad[t]/18};for(var s in Ns)Ns.hasOwnProperty(s)&&(n[s]=Ns[s][t])}return za[t]}var g0=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],bi=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],vi=function(e,t){return t.size<2?e:g0[e-1][t.size-1]},eo=class En{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||En.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=bi[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};for(var s in t)t.hasOwnProperty(s)&&(n[s]=t[s]);return new En(n)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:vi(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:bi[t-1]})}havingBaseStyle(t){t=t||this.style.text();var n=vi(En.BASESIZE,t);return this.size===n&&this.textSize===En.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==En.BASESIZE?["sizing","reset-size"+this.size,"size"+En.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=f0(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};eo.BASESIZE=6;var tr={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},w0={ex:!0,em:!0,mu:!0},to=function(e){return typeof e!="string"&&(e=e.unit),e in tr||e in w0||e==="ex"},Ve=function(e,t){var n;if(e.unit in tr)n=tr[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit==="mu")n=t.fontMetrics().cssEmPerMu;else{var s;if(t.style.isTight()?s=t.havingStyle(t.style.text()):s=t,e.unit==="ex")n=s.fontMetrics().xHeight;else if(e.unit==="em")n=s.fontMetrics().quad;else throw new ae("Invalid unit: '"+e.unit+"'");s!==t&&(n*=s.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},ie=function(e){return+e.toFixed(4)+"em"},yn=function(e){return e.filter(t=>t).join(" ")},no=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push("mtight");var s=t.getColor();s&&(this.style.color=s)}},so=function(e){var t=document.createElement(e);t.className=yn(this.classes);for(var n in this.style)this.style.hasOwnProperty(n)&&(t.style[n]=this.style[n]);for(var s in this.attributes)this.attributes.hasOwnProperty(s)&&t.setAttribute(s,this.attributes[s]);for(var a=0;a<this.children.length;a++)t.appendChild(this.children[a].toNode());return t},y0=/[\s"'>/=\x00-\x1f]/,ao=function(e){var t="<"+e;this.classes.length&&(t+=' class="'+pe.escape(yn(this.classes))+'"');var n="";for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=pe.hyphenate(s)+":"+this.style[s]+";");n&&(t+=' style="'+pe.escape(n)+'"');for(var a in this.attributes)if(this.attributes.hasOwnProperty(a)){if(y0.test(a))throw new ae("Invalid attribute name '"+a+"'");t+=" "+a+'="'+pe.escape(this.attributes[a])+'"'}t+=">";for(var r=0;r<this.children.length;r++)t+=this.children[r].toMarkup();return t+="</"+e+">",t},bs=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,no.call(this,e,n,s),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return pe.contains(this.classes,e)}toNode(){return so.call(this,"span")}toMarkup(){return ao.call(this,"span")}},ur=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,no.call(this,t,s),this.children=n||[],this.setAttribute("href",e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return pe.contains(this.classes,e)}toNode(){return so.call(this,"a")}toMarkup(){return ao.call(this,"a")}},b0=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=["mord"],this.style=n}hasClass(e){return pe.contains(this.classes,e)}toNode(){var e=document.createElement("img");e.src=this.src,e.alt=this.alt,e.className="mord";for(var t in this.style)this.style.hasOwnProperty(t)&&(e.style[t]=this.style[t]);return e}toMarkup(){var e='<img src="'+pe.escape(this.src)+'"'+(' alt="'+pe.escape(this.alt)+'"'),t="";for(var n in this.style)this.style.hasOwnProperty(n)&&(t+=pe.hyphenate(n)+":"+this.style[n]+";");return t&&(e+=' style="'+pe.escape(t)+'"'),e+="'/>",e}},v0={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},Et=class{constructor(e,t,n,s,a,r,i,o){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=s||0,this.skew=a||0,this.width=r||0,this.classes=i||[],this.style=o||{},this.maxFontSize=0;var l=s0(this.text.charCodeAt(0));l&&this.classes.push(l+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=v0[this.text])}hasClass(e){return pe.contains(this.classes,e)}toNode(){var e=document.createTextNode(this.text),t=null;this.italic>0&&(t=document.createElement("span"),t.style.marginRight=ie(this.italic)),this.classes.length>0&&(t=t||document.createElement("span"),t.className=yn(this.classes));for(var n in this.style)this.style.hasOwnProperty(n)&&(t=t||document.createElement("span"),t.style[n]=this.style[n]);return t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t="<span";this.classes.length&&(e=!0,t+=' class="',t+=pe.escape(yn(this.classes)),t+='"');var n="";this.italic>0&&(n+="margin-right:"+this.italic+"em;");for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=pe.hyphenate(s)+":"+this.style[s]+";");n&&(e=!0,t+=' style="'+pe.escape(n)+'"');var a=pe.escape(this.text);return e?(t+=">",t+=a,t+="</span>",t):a}},rn=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);for(var s=0;s<this.children.length;s++)t.appendChild(this.children[s].toNode());return t}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+pe.escape(this.attributes[t])+'"');e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</svg>",e}},bn=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"path");return this.alternate?t.setAttribute("d",this.alternate):t.setAttribute("d",wi[this.pathName]),t}toMarkup(){return this.alternate?'<path d="'+pe.escape(this.alternate)+'"/>':'<path d="'+pe.escape(wi[this.pathName])+'"/>'}},nr=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"line");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);return t}toMarkup(){var e="<line";for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+pe.escape(this.attributes[t])+'"');return e+="/>",e}};function ki(e){if(e instanceof Et)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function k0(e){if(e instanceof bs)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var x0={bin:1,close:1,inner:1,open:1,punct:1,rel:1},C0={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1},Pe={math:{},text:{}};function c(e,t,n,s,a,r){Pe[e][a]={font:t,group:n,replace:s},r&&s&&(Pe[e][s]=Pe[e][a])}var u="math",te="text",y="main",T="ams",Oe="accent-token",ce="bin",ct="close",Un="inner",me="mathord",Ke="op-token",At="open",Qs="punct",M="rel",cn="spacing",P="textord";c(u,y,M,"\u2261","\\equiv",!0);c(u,y,M,"\u227A","\\prec",!0);c(u,y,M,"\u227B","\\succ",!0);c(u,y,M,"\u223C","\\sim",!0);c(u,y,M,"\u22A5","\\perp");c(u,y,M,"\u2AAF","\\preceq",!0);c(u,y,M,"\u2AB0","\\succeq",!0);c(u,y,M,"\u2243","\\simeq",!0);c(u,y,M,"\u2223","\\mid",!0);c(u,y,M,"\u226A","\\ll",!0);c(u,y,M,"\u226B","\\gg",!0);c(u,y,M,"\u224D","\\asymp",!0);c(u,y,M,"\u2225","\\parallel");c(u,y,M,"\u22C8","\\bowtie",!0);c(u,y,M,"\u2323","\\smile",!0);c(u,y,M,"\u2291","\\sqsubseteq",!0);c(u,y,M,"\u2292","\\sqsupseteq",!0);c(u,y,M,"\u2250","\\doteq",!0);c(u,y,M,"\u2322","\\frown",!0);c(u,y,M,"\u220B","\\ni",!0);c(u,y,M,"\u221D","\\propto",!0);c(u,y,M,"\u22A2","\\vdash",!0);c(u,y,M,"\u22A3","\\dashv",!0);c(u,y,M,"\u220B","\\owns");c(u,y,Qs,".","\\ldotp");c(u,y,Qs,"\u22C5","\\cdotp");c(u,y,P,"#","\\#");c(te,y,P,"#","\\#");c(u,y,P,"&","\\&");c(te,y,P,"&","\\&");c(u,y,P,"\u2135","\\aleph",!0);c(u,y,P,"\u2200","\\forall",!0);c(u,y,P,"\u210F","\\hbar",!0);c(u,y,P,"\u2203","\\exists",!0);c(u,y,P,"\u2207","\\nabla",!0);c(u,y,P,"\u266D","\\flat",!0);c(u,y,P,"\u2113","\\ell",!0);c(u,y,P,"\u266E","\\natural",!0);c(u,y,P,"\u2663","\\clubsuit",!0);c(u,y,P,"\u2118","\\wp",!0);c(u,y,P,"\u266F","\\sharp",!0);c(u,y,P,"\u2662","\\diamondsuit",!0);c(u,y,P,"\u211C","\\Re",!0);c(u,y,P,"\u2661","\\heartsuit",!0);c(u,y,P,"\u2111","\\Im",!0);c(u,y,P,"\u2660","\\spadesuit",!0);c(u,y,P,"\xA7","\\S",!0);c(te,y,P,"\xA7","\\S");c(u,y,P,"\xB6","\\P",!0);c(te,y,P,"\xB6","\\P");c(u,y,P,"\u2020","\\dag");c(te,y,P,"\u2020","\\dag");c(te,y,P,"\u2020","\\textdagger");c(u,y,P,"\u2021","\\ddag");c(te,y,P,"\u2021","\\ddag");c(te,y,P,"\u2021","\\textdaggerdbl");c(u,y,ct,"\u23B1","\\rmoustache",!0);c(u,y,At,"\u23B0","\\lmoustache",!0);c(u,y,ct,"\u27EF","\\rgroup",!0);c(u,y,At,"\u27EE","\\lgroup",!0);c(u,y,ce,"\u2213","\\mp",!0);c(u,y,ce,"\u2296","\\ominus",!0);c(u,y,ce,"\u228E","\\uplus",!0);c(u,y,ce,"\u2293","\\sqcap",!0);c(u,y,ce,"\u2217","\\ast");c(u,y,ce,"\u2294","\\sqcup",!0);c(u,y,ce,"\u25EF","\\bigcirc",!0);c(u,y,ce,"\u2219","\\bullet",!0);c(u,y,ce,"\u2021","\\ddagger");c(u,y,ce,"\u2240","\\wr",!0);c(u,y,ce,"\u2A3F","\\amalg");c(u,y,ce,"&","\\And");c(u,y,M,"\u27F5","\\longleftarrow",!0);c(u,y,M,"\u21D0","\\Leftarrow",!0);c(u,y,M,"\u27F8","\\Longleftarrow",!0);c(u,y,M,"\u27F6","\\longrightarrow",!0);c(u,y,M,"\u21D2","\\Rightarrow",!0);c(u,y,M,"\u27F9","\\Longrightarrow",!0);c(u,y,M,"\u2194","\\leftrightarrow",!0);c(u,y,M,"\u27F7","\\longleftrightarrow",!0);c(u,y,M,"\u21D4","\\Leftrightarrow",!0);c(u,y,M,"\u27FA","\\Longleftrightarrow",!0);c(u,y,M,"\u21A6","\\mapsto",!0);c(u,y,M,"\u27FC","\\longmapsto",!0);c(u,y,M,"\u2197","\\nearrow",!0);c(u,y,M,"\u21A9","\\hookleftarrow",!0);c(u,y,M,"\u21AA","\\hookrightarrow",!0);c(u,y,M,"\u2198","\\searrow",!0);c(u,y,M,"\u21BC","\\leftharpoonup",!0);c(u,y,M,"\u21C0","\\rightharpoonup",!0);c(u,y,M,"\u2199","\\swarrow",!0);c(u,y,M,"\u21BD","\\leftharpoondown",!0);c(u,y,M,"\u21C1","\\rightharpoondown",!0);c(u,y,M,"\u2196","\\nwarrow",!0);c(u,y,M,"\u21CC","\\rightleftharpoons",!0);c(u,T,M,"\u226E","\\nless",!0);c(u,T,M,"\uE010","\\@nleqslant");c(u,T,M,"\uE011","\\@nleqq");c(u,T,M,"\u2A87","\\lneq",!0);c(u,T,M,"\u2268","\\lneqq",!0);c(u,T,M,"\uE00C","\\@lvertneqq");c(u,T,M,"\u22E6","\\lnsim",!0);c(u,T,M,"\u2A89","\\lnapprox",!0);c(u,T,M,"\u2280","\\nprec",!0);c(u,T,M,"\u22E0","\\npreceq",!0);c(u,T,M,"\u22E8","\\precnsim",!0);c(u,T,M,"\u2AB9","\\precnapprox",!0);c(u,T,M,"\u2241","\\nsim",!0);c(u,T,M,"\uE006","\\@nshortmid");c(u,T,M,"\u2224","\\nmid",!0);c(u,T,M,"\u22AC","\\nvdash",!0);c(u,T,M,"\u22AD","\\nvDash",!0);c(u,T,M,"\u22EA","\\ntriangleleft");c(u,T,M,"\u22EC","\\ntrianglelefteq",!0);c(u,T,M,"\u228A","\\subsetneq",!0);c(u,T,M,"\uE01A","\\@varsubsetneq");c(u,T,M,"\u2ACB","\\subsetneqq",!0);c(u,T,M,"\uE017","\\@varsubsetneqq");c(u,T,M,"\u226F","\\ngtr",!0);c(u,T,M,"\uE00F","\\@ngeqslant");c(u,T,M,"\uE00E","\\@ngeqq");c(u,T,M,"\u2A88","\\gneq",!0);c(u,T,M,"\u2269","\\gneqq",!0);c(u,T,M,"\uE00D","\\@gvertneqq");c(u,T,M,"\u22E7","\\gnsim",!0);c(u,T,M,"\u2A8A","\\gnapprox",!0);c(u,T,M,"\u2281","\\nsucc",!0);c(u,T,M,"\u22E1","\\nsucceq",!0);c(u,T,M,"\u22E9","\\succnsim",!0);c(u,T,M,"\u2ABA","\\succnapprox",!0);c(u,T,M,"\u2246","\\ncong",!0);c(u,T,M,"\uE007","\\@nshortparallel");c(u,T,M,"\u2226","\\nparallel",!0);c(u,T,M,"\u22AF","\\nVDash",!0);c(u,T,M,"\u22EB","\\ntriangleright");c(u,T,M,"\u22ED","\\ntrianglerighteq",!0);c(u,T,M,"\uE018","\\@nsupseteqq");c(u,T,M,"\u228B","\\supsetneq",!0);c(u,T,M,"\uE01B","\\@varsupsetneq");c(u,T,M,"\u2ACC","\\supsetneqq",!0);c(u,T,M,"\uE019","\\@varsupsetneqq");c(u,T,M,"\u22AE","\\nVdash",!0);c(u,T,M,"\u2AB5","\\precneqq",!0);c(u,T,M,"\u2AB6","\\succneqq",!0);c(u,T,M,"\uE016","\\@nsubseteqq");c(u,T,ce,"\u22B4","\\unlhd");c(u,T,ce,"\u22B5","\\unrhd");c(u,T,M,"\u219A","\\nleftarrow",!0);c(u,T,M,"\u219B","\\nrightarrow",!0);c(u,T,M,"\u21CD","\\nLeftarrow",!0);c(u,T,M,"\u21CF","\\nRightarrow",!0);c(u,T,M,"\u21AE","\\nleftrightarrow",!0);c(u,T,M,"\u21CE","\\nLeftrightarrow",!0);c(u,T,M,"\u25B3","\\vartriangle");c(u,T,P,"\u210F","\\hslash");c(u,T,P,"\u25BD","\\triangledown");c(u,T,P,"\u25CA","\\lozenge");c(u,T,P,"\u24C8","\\circledS");c(u,T,P,"\xAE","\\circledR");c(te,T,P,"\xAE","\\circledR");c(u,T,P,"\u2221","\\measuredangle",!0);c(u,T,P,"\u2204","\\nexists");c(u,T,P,"\u2127","\\mho");c(u,T,P,"\u2132","\\Finv",!0);c(u,T,P,"\u2141","\\Game",!0);c(u,T,P,"\u2035","\\backprime");c(u,T,P,"\u25B2","\\blacktriangle");c(u,T,P,"\u25BC","\\blacktriangledown");c(u,T,P,"\u25A0","\\blacksquare");c(u,T,P,"\u29EB","\\blacklozenge");c(u,T,P,"\u2605","\\bigstar");c(u,T,P,"\u2222","\\sphericalangle",!0);c(u,T,P,"\u2201","\\complement",!0);c(u,T,P,"\xF0","\\eth",!0);c(te,y,P,"\xF0","\xF0");c(u,T,P,"\u2571","\\diagup");c(u,T,P,"\u2572","\\diagdown");c(u,T,P,"\u25A1","\\square");c(u,T,P,"\u25A1","\\Box");c(u,T,P,"\u25CA","\\Diamond");c(u,T,P,"\xA5","\\yen",!0);c(te,T,P,"\xA5","\\yen",!0);c(u,T,P,"\u2713","\\checkmark",!0);c(te,T,P,"\u2713","\\checkmark");c(u,T,P,"\u2136","\\beth",!0);c(u,T,P,"\u2138","\\daleth",!0);c(u,T,P,"\u2137","\\gimel",!0);c(u,T,P,"\u03DD","\\digamma",!0);c(u,T,P,"\u03F0","\\varkappa");c(u,T,At,"\u250C","\\@ulcorner",!0);c(u,T,ct,"\u2510","\\@urcorner",!0);c(u,T,At,"\u2514","\\@llcorner",!0);c(u,T,ct,"\u2518","\\@lrcorner",!0);c(u,T,M,"\u2266","\\leqq",!0);c(u,T,M,"\u2A7D","\\leqslant",!0);c(u,T,M,"\u2A95","\\eqslantless",!0);c(u,T,M,"\u2272","\\lesssim",!0);c(u,T,M,"\u2A85","\\lessapprox",!0);c(u,T,M,"\u224A","\\approxeq",!0);c(u,T,ce,"\u22D6","\\lessdot");c(u,T,M,"\u22D8","\\lll",!0);c(u,T,M,"\u2276","\\lessgtr",!0);c(u,T,M,"\u22DA","\\lesseqgtr",!0);c(u,T,M,"\u2A8B","\\lesseqqgtr",!0);c(u,T,M,"\u2251","\\doteqdot");c(u,T,M,"\u2253","\\risingdotseq",!0);c(u,T,M,"\u2252","\\fallingdotseq",!0);c(u,T,M,"\u223D","\\backsim",!0);c(u,T,M,"\u22CD","\\backsimeq",!0);c(u,T,M,"\u2AC5","\\subseteqq",!0);c(u,T,M,"\u22D0","\\Subset",!0);c(u,T,M,"\u228F","\\sqsubset",!0);c(u,T,M,"\u227C","\\preccurlyeq",!0);c(u,T,M,"\u22DE","\\curlyeqprec",!0);c(u,T,M,"\u227E","\\precsim",!0);c(u,T,M,"\u2AB7","\\precapprox",!0);c(u,T,M,"\u22B2","\\vartriangleleft");c(u,T,M,"\u22B4","\\trianglelefteq");c(u,T,M,"\u22A8","\\vDash",!0);c(u,T,M,"\u22AA","\\Vvdash",!0);c(u,T,M,"\u2323","\\smallsmile");c(u,T,M,"\u2322","\\smallfrown");c(u,T,M,"\u224F","\\bumpeq",!0);c(u,T,M,"\u224E","\\Bumpeq",!0);c(u,T,M,"\u2267","\\geqq",!0);c(u,T,M,"\u2A7E","\\geqslant",!0);c(u,T,M,"\u2A96","\\eqslantgtr",!0);c(u,T,M,"\u2273","\\gtrsim",!0);c(u,T,M,"\u2A86","\\gtrapprox",!0);c(u,T,ce,"\u22D7","\\gtrdot");c(u,T,M,"\u22D9","\\ggg",!0);c(u,T,M,"\u2277","\\gtrless",!0);c(u,T,M,"\u22DB","\\gtreqless",!0);c(u,T,M,"\u2A8C","\\gtreqqless",!0);c(u,T,M,"\u2256","\\eqcirc",!0);c(u,T,M,"\u2257","\\circeq",!0);c(u,T,M,"\u225C","\\triangleq",!0);c(u,T,M,"\u223C","\\thicksim");c(u,T,M,"\u2248","\\thickapprox");c(u,T,M,"\u2AC6","\\supseteqq",!0);c(u,T,M,"\u22D1","\\Supset",!0);c(u,T,M,"\u2290","\\sqsupset",!0);c(u,T,M,"\u227D","\\succcurlyeq",!0);c(u,T,M,"\u22DF","\\curlyeqsucc",!0);c(u,T,M,"\u227F","\\succsim",!0);c(u,T,M,"\u2AB8","\\succapprox",!0);c(u,T,M,"\u22B3","\\vartriangleright");c(u,T,M,"\u22B5","\\trianglerighteq");c(u,T,M,"\u22A9","\\Vdash",!0);c(u,T,M,"\u2223","\\shortmid");c(u,T,M,"\u2225","\\shortparallel");c(u,T,M,"\u226C","\\between",!0);c(u,T,M,"\u22D4","\\pitchfork",!0);c(u,T,M,"\u221D","\\varpropto");c(u,T,M,"\u25C0","\\blacktriangleleft");c(u,T,M,"\u2234","\\therefore",!0);c(u,T,M,"\u220D","\\backepsilon");c(u,T,M,"\u25B6","\\blacktriangleright");c(u,T,M,"\u2235","\\because",!0);c(u,T,M,"\u22D8","\\llless");c(u,T,M,"\u22D9","\\gggtr");c(u,T,ce,"\u22B2","\\lhd");c(u,T,ce,"\u22B3","\\rhd");c(u,T,M,"\u2242","\\eqsim",!0);c(u,y,M,"\u22C8","\\Join");c(u,T,M,"\u2251","\\Doteq",!0);c(u,T,ce,"\u2214","\\dotplus",!0);c(u,T,ce,"\u2216","\\smallsetminus");c(u,T,ce,"\u22D2","\\Cap",!0);c(u,T,ce,"\u22D3","\\Cup",!0);c(u,T,ce,"\u2A5E","\\doublebarwedge",!0);c(u,T,ce,"\u229F","\\boxminus",!0);c(u,T,ce,"\u229E","\\boxplus",!0);c(u,T,ce,"\u22C7","\\divideontimes",!0);c(u,T,ce,"\u22C9","\\ltimes",!0);c(u,T,ce,"\u22CA","\\rtimes",!0);c(u,T,ce,"\u22CB","\\leftthreetimes",!0);c(u,T,ce,"\u22CC","\\rightthreetimes",!0);c(u,T,ce,"\u22CF","\\curlywedge",!0);c(u,T,ce,"\u22CE","\\curlyvee",!0);c(u,T,ce,"\u229D","\\circleddash",!0);c(u,T,ce,"\u229B","\\circledast",!0);c(u,T,ce,"\u22C5","\\centerdot");c(u,T,ce,"\u22BA","\\intercal",!0);c(u,T,ce,"\u22D2","\\doublecap");c(u,T,ce,"\u22D3","\\doublecup");c(u,T,ce,"\u22A0","\\boxtimes",!0);c(u,T,M,"\u21E2","\\dashrightarrow",!0);c(u,T,M,"\u21E0","\\dashleftarrow",!0);c(u,T,M,"\u21C7","\\leftleftarrows",!0);c(u,T,M,"\u21C6","\\leftrightarrows",!0);c(u,T,M,"\u21DA","\\Lleftarrow",!0);c(u,T,M,"\u219E","\\twoheadleftarrow",!0);c(u,T,M,"\u21A2","\\leftarrowtail",!0);c(u,T,M,"\u21AB","\\looparrowleft",!0);c(u,T,M,"\u21CB","\\leftrightharpoons",!0);c(u,T,M,"\u21B6","\\curvearrowleft",!0);c(u,T,M,"\u21BA","\\circlearrowleft",!0);c(u,T,M,"\u21B0","\\Lsh",!0);c(u,T,M,"\u21C8","\\upuparrows",!0);c(u,T,M,"\u21BF","\\upharpoonleft",!0);c(u,T,M,"\u21C3","\\downharpoonleft",!0);c(u,y,M,"\u22B6","\\origof",!0);c(u,y,M,"\u22B7","\\imageof",!0);c(u,T,M,"\u22B8","\\multimap",!0);c(u,T,M,"\u21AD","\\leftrightsquigarrow",!0);c(u,T,M,"\u21C9","\\rightrightarrows",!0);c(u,T,M,"\u21C4","\\rightleftarrows",!0);c(u,T,M,"\u21A0","\\twoheadrightarrow",!0);c(u,T,M,"\u21A3","\\rightarrowtail",!0);c(u,T,M,"\u21AC","\\looparrowright",!0);c(u,T,M,"\u21B7","\\curvearrowright",!0);c(u,T,M,"\u21BB","\\circlearrowright",!0);c(u,T,M,"\u21B1","\\Rsh",!0);c(u,T,M,"\u21CA","\\downdownarrows",!0);c(u,T,M,"\u21BE","\\upharpoonright",!0);c(u,T,M,"\u21C2","\\downharpoonright",!0);c(u,T,M,"\u21DD","\\rightsquigarrow",!0);c(u,T,M,"\u21DD","\\leadsto");c(u,T,M,"\u21DB","\\Rrightarrow",!0);c(u,T,M,"\u21BE","\\restriction");c(u,y,P,"\u2018","`");c(u,y,P,"$","\\$");c(te,y,P,"$","\\$");c(te,y,P,"$","\\textdollar");c(u,y,P,"%","\\%");c(te,y,P,"%","\\%");c(u,y,P,"_","\\_");c(te,y,P,"_","\\_");c(te,y,P,"_","\\textunderscore");c(u,y,P,"\u2220","\\angle",!0);c(u,y,P,"\u221E","\\infty",!0);c(u,y,P,"\u2032","\\prime");c(u,y,P,"\u25B3","\\triangle");c(u,y,P,"\u0393","\\Gamma",!0);c(u,y,P,"\u0394","\\Delta",!0);c(u,y,P,"\u0398","\\Theta",!0);c(u,y,P,"\u039B","\\Lambda",!0);c(u,y,P,"\u039E","\\Xi",!0);c(u,y,P,"\u03A0","\\Pi",!0);c(u,y,P,"\u03A3","\\Sigma",!0);c(u,y,P,"\u03A5","\\Upsilon",!0);c(u,y,P,"\u03A6","\\Phi",!0);c(u,y,P,"\u03A8","\\Psi",!0);c(u,y,P,"\u03A9","\\Omega",!0);c(u,y,P,"A","\u0391");c(u,y,P,"B","\u0392");c(u,y,P,"E","\u0395");c(u,y,P,"Z","\u0396");c(u,y,P,"H","\u0397");c(u,y,P,"I","\u0399");c(u,y,P,"K","\u039A");c(u,y,P,"M","\u039C");c(u,y,P,"N","\u039D");c(u,y,P,"O","\u039F");c(u,y,P,"P","\u03A1");c(u,y,P,"T","\u03A4");c(u,y,P,"X","\u03A7");c(u,y,P,"\xAC","\\neg",!0);c(u,y,P,"\xAC","\\lnot");c(u,y,P,"\u22A4","\\top");c(u,y,P,"\u22A5","\\bot");c(u,y,P,"\u2205","\\emptyset");c(u,T,P,"\u2205","\\varnothing");c(u,y,me,"\u03B1","\\alpha",!0);c(u,y,me,"\u03B2","\\beta",!0);c(u,y,me,"\u03B3","\\gamma",!0);c(u,y,me,"\u03B4","\\delta",!0);c(u,y,me,"\u03F5","\\epsilon",!0);c(u,y,me,"\u03B6","\\zeta",!0);c(u,y,me,"\u03B7","\\eta",!0);c(u,y,me,"\u03B8","\\theta",!0);c(u,y,me,"\u03B9","\\iota",!0);c(u,y,me,"\u03BA","\\kappa",!0);c(u,y,me,"\u03BB","\\lambda",!0);c(u,y,me,"\u03BC","\\mu",!0);c(u,y,me,"\u03BD","\\nu",!0);c(u,y,me,"\u03BE","\\xi",!0);c(u,y,me,"\u03BF","\\omicron",!0);c(u,y,me,"\u03C0","\\pi",!0);c(u,y,me,"\u03C1","\\rho",!0);c(u,y,me,"\u03C3","\\sigma",!0);c(u,y,me,"\u03C4","\\tau",!0);c(u,y,me,"\u03C5","\\upsilon",!0);c(u,y,me,"\u03D5","\\phi",!0);c(u,y,me,"\u03C7","\\chi",!0);c(u,y,me,"\u03C8","\\psi",!0);c(u,y,me,"\u03C9","\\omega",!0);c(u,y,me,"\u03B5","\\varepsilon",!0);c(u,y,me,"\u03D1","\\vartheta",!0);c(u,y,me,"\u03D6","\\varpi",!0);c(u,y,me,"\u03F1","\\varrho",!0);c(u,y,me,"\u03C2","\\varsigma",!0);c(u,y,me,"\u03C6","\\varphi",!0);c(u,y,ce,"\u2217","*",!0);c(u,y,ce,"+","+");c(u,y,ce,"\u2212","-",!0);c(u,y,ce,"\u22C5","\\cdot",!0);c(u,y,ce,"\u2218","\\circ",!0);c(u,y,ce,"\xF7","\\div",!0);c(u,y,ce,"\xB1","\\pm",!0);c(u,y,ce,"\xD7","\\times",!0);c(u,y,ce,"\u2229","\\cap",!0);c(u,y,ce,"\u222A","\\cup",!0);c(u,y,ce,"\u2216","\\setminus",!0);c(u,y,ce,"\u2227","\\land");c(u,y,ce,"\u2228","\\lor");c(u,y,ce,"\u2227","\\wedge",!0);c(u,y,ce,"\u2228","\\vee",!0);c(u,y,P,"\u221A","\\surd");c(u,y,At,"\u27E8","\\langle",!0);c(u,y,At,"\u2223","\\lvert");c(u,y,At,"\u2225","\\lVert");c(u,y,ct,"?","?");c(u,y,ct,"!","!");c(u,y,ct,"\u27E9","\\rangle",!0);c(u,y,ct,"\u2223","\\rvert");c(u,y,ct,"\u2225","\\rVert");c(u,y,M,"=","=");c(u,y,M,":",":");c(u,y,M,"\u2248","\\approx",!0);c(u,y,M,"\u2245","\\cong",!0);c(u,y,M,"\u2265","\\ge");c(u,y,M,"\u2265","\\geq",!0);c(u,y,M,"\u2190","\\gets");c(u,y,M,">","\\gt",!0);c(u,y,M,"\u2208","\\in",!0);c(u,y,M,"\uE020","\\@not");c(u,y,M,"\u2282","\\subset",!0);c(u,y,M,"\u2283","\\supset",!0);c(u,y,M,"\u2286","\\subseteq",!0);c(u,y,M,"\u2287","\\supseteq",!0);c(u,T,M,"\u2288","\\nsubseteq",!0);c(u,T,M,"\u2289","\\nsupseteq",!0);c(u,y,M,"\u22A8","\\models");c(u,y,M,"\u2190","\\leftarrow",!0);c(u,y,M,"\u2264","\\le");c(u,y,M,"\u2264","\\leq",!0);c(u,y,M,"<","\\lt",!0);c(u,y,M,"\u2192","\\rightarrow",!0);c(u,y,M,"\u2192","\\to");c(u,T,M,"\u2271","\\ngeq",!0);c(u,T,M,"\u2270","\\nleq",!0);c(u,y,cn,"\xA0","\\ ");c(u,y,cn,"\xA0","\\space");c(u,y,cn,"\xA0","\\nobreakspace");c(te,y,cn,"\xA0","\\ ");c(te,y,cn,"\xA0"," ");c(te,y,cn,"\xA0","\\space");c(te,y,cn,"\xA0","\\nobreakspace");c(u,y,cn,null,"\\nobreak");c(u,y,cn,null,"\\allowbreak");c(u,y,Qs,",",",");c(u,y,Qs,";",";");c(u,T,ce,"\u22BC","\\barwedge",!0);c(u,T,ce,"\u22BB","\\veebar",!0);c(u,y,ce,"\u2299","\\odot",!0);c(u,y,ce,"\u2295","\\oplus",!0);c(u,y,ce,"\u2297","\\otimes",!0);c(u,y,P,"\u2202","\\partial",!0);c(u,y,ce,"\u2298","\\oslash",!0);c(u,T,ce,"\u229A","\\circledcirc",!0);c(u,T,ce,"\u22A1","\\boxdot",!0);c(u,y,ce,"\u25B3","\\bigtriangleup");c(u,y,ce,"\u25BD","\\bigtriangledown");c(u,y,ce,"\u2020","\\dagger");c(u,y,ce,"\u22C4","\\diamond");c(u,y,ce,"\u22C6","\\star");c(u,y,ce,"\u25C3","\\triangleleft");c(u,y,ce,"\u25B9","\\triangleright");c(u,y,At,"{","\\{");c(te,y,P,"{","\\{");c(te,y,P,"{","\\textbraceleft");c(u,y,ct,"}","\\}");c(te,y,P,"}","\\}");c(te,y,P,"}","\\textbraceright");c(u,y,At,"{","\\lbrace");c(u,y,ct,"}","\\rbrace");c(u,y,At,"[","\\lbrack",!0);c(te,y,P,"[","\\lbrack",!0);c(u,y,ct,"]","\\rbrack",!0);c(te,y,P,"]","\\rbrack",!0);c(u,y,At,"(","\\lparen",!0);c(u,y,ct,")","\\rparen",!0);c(te,y,P,"<","\\textless",!0);c(te,y,P,">","\\textgreater",!0);c(u,y,At,"\u230A","\\lfloor",!0);c(u,y,ct,"\u230B","\\rfloor",!0);c(u,y,At,"\u2308","\\lceil",!0);c(u,y,ct,"\u2309","\\rceil",!0);c(u,y,P,"\\","\\backslash");c(u,y,P,"\u2223","|");c(u,y,P,"\u2223","\\vert");c(te,y,P,"|","\\textbar",!0);c(u,y,P,"\u2225","\\|");c(u,y,P,"\u2225","\\Vert");c(te,y,P,"\u2225","\\textbardbl");c(te,y,P,"~","\\textasciitilde");c(te,y,P,"\\","\\textbackslash");c(te,y,P,"^","\\textasciicircum");c(u,y,M,"\u2191","\\uparrow",!0);c(u,y,M,"\u21D1","\\Uparrow",!0);c(u,y,M,"\u2193","\\downarrow",!0);c(u,y,M,"\u21D3","\\Downarrow",!0);c(u,y,M,"\u2195","\\updownarrow",!0);c(u,y,M,"\u21D5","\\Updownarrow",!0);c(u,y,Ke,"\u2210","\\coprod");c(u,y,Ke,"\u22C1","\\bigvee");c(u,y,Ke,"\u22C0","\\bigwedge");c(u,y,Ke,"\u2A04","\\biguplus");c(u,y,Ke,"\u22C2","\\bigcap");c(u,y,Ke,"\u22C3","\\bigcup");c(u,y,Ke,"\u222B","\\int");c(u,y,Ke,"\u222B","\\intop");c(u,y,Ke,"\u222C","\\iint");c(u,y,Ke,"\u222D","\\iiint");c(u,y,Ke,"\u220F","\\prod");c(u,y,Ke,"\u2211","\\sum");c(u,y,Ke,"\u2A02","\\bigotimes");c(u,y,Ke,"\u2A01","\\bigoplus");c(u,y,Ke,"\u2A00","\\bigodot");c(u,y,Ke,"\u222E","\\oint");c(u,y,Ke,"\u222F","\\oiint");c(u,y,Ke,"\u2230","\\oiiint");c(u,y,Ke,"\u2A06","\\bigsqcup");c(u,y,Ke,"\u222B","\\smallint");c(te,y,Un,"\u2026","\\textellipsis");c(u,y,Un,"\u2026","\\mathellipsis");c(te,y,Un,"\u2026","\\ldots",!0);c(u,y,Un,"\u2026","\\ldots",!0);c(u,y,Un,"\u22EF","\\@cdots",!0);c(u,y,Un,"\u22F1","\\ddots",!0);c(u,y,P,"\u22EE","\\varvdots");c(te,y,P,"\u22EE","\\varvdots");c(u,y,Oe,"\u02CA","\\acute");c(u,y,Oe,"\u02CB","\\grave");c(u,y,Oe,"\xA8","\\ddot");c(u,y,Oe,"~","\\tilde");c(u,y,Oe,"\u02C9","\\bar");c(u,y,Oe,"\u02D8","\\breve");c(u,y,Oe,"\u02C7","\\check");c(u,y,Oe,"^","\\hat");c(u,y,Oe,"\u20D7","\\vec");c(u,y,Oe,"\u02D9","\\dot");c(u,y,Oe,"\u02DA","\\mathring");c(u,y,me,"\uE131","\\@imath");c(u,y,me,"\uE237","\\@jmath");c(u,y,P,"\u0131","\u0131");c(u,y,P,"\u0237","\u0237");c(te,y,P,"\u0131","\\i",!0);c(te,y,P,"\u0237","\\j",!0);c(te,y,P,"\xDF","\\ss",!0);c(te,y,P,"\xE6","\\ae",!0);c(te,y,P,"\u0153","\\oe",!0);c(te,y,P,"\xF8","\\o",!0);c(te,y,P,"\xC6","\\AE",!0);c(te,y,P,"\u0152","\\OE",!0);c(te,y,P,"\xD8","\\O",!0);c(te,y,Oe,"\u02CA","\\'");c(te,y,Oe,"\u02CB","\\`");c(te,y,Oe,"\u02C6","\\^");c(te,y,Oe,"\u02DC","\\~");c(te,y,Oe,"\u02C9","\\=");c(te,y,Oe,"\u02D8","\\u");c(te,y,Oe,"\u02D9","\\.");c(te,y,Oe,"\xB8","\\c");c(te,y,Oe,"\u02DA","\\r");c(te,y,Oe,"\u02C7","\\v");c(te,y,Oe,"\xA8",'\\"');c(te,y,Oe,"\u02DD","\\H");c(te,y,Oe,"\u25EF","\\textcircled");var ro={"--":!0,"---":!0,"``":!0,"''":!0};c(te,y,P,"\u2013","--",!0);c(te,y,P,"\u2013","\\textendash");c(te,y,P,"\u2014","---",!0);c(te,y,P,"\u2014","\\textemdash");c(te,y,P,"\u2018","`",!0);c(te,y,P,"\u2018","\\textquoteleft");c(te,y,P,"\u2019","'",!0);c(te,y,P,"\u2019","\\textquoteright");c(te,y,P,"\u201C","``",!0);c(te,y,P,"\u201C","\\textquotedblleft");c(te,y,P,"\u201D","''",!0);c(te,y,P,"\u201D","\\textquotedblright");c(u,y,P,"\xB0","\\degree",!0);c(te,y,P,"\xB0","\\degree");c(te,y,P,"\xB0","\\textdegree",!0);c(u,y,P,"\xA3","\\pounds");c(u,y,P,"\xA3","\\mathsterling",!0);c(te,y,P,"\xA3","\\pounds");c(te,y,P,"\xA3","\\textsterling",!0);c(u,T,P,"\u2720","\\maltese");c(te,T,P,"\u2720","\\maltese");var xi='0123456789/@."';for(Ps=0;Ps<xi.length;Ps++)Fa=xi.charAt(Ps),c(u,y,P,Fa,Fa);var Fa,Ps,Ci='0123456789!@*()-=+";:?/.,';for(Rs=0;Rs<Ci.length;Rs++)ja=Ci.charAt(Rs),c(te,y,P,ja,ja);var ja,Rs,_s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(Is=0;Is<_s.length;Is++)us=_s.charAt(Is),c(u,y,me,us,us),c(te,y,P,us,us);var us,Is;c(u,T,P,"C","\u2102");c(te,T,P,"C","\u2102");c(u,T,P,"H","\u210D");c(te,T,P,"H","\u210D");c(u,T,P,"N","\u2115");c(te,T,P,"N","\u2115");c(u,T,P,"P","\u2119");c(te,T,P,"P","\u2119");c(u,T,P,"Q","\u211A");c(te,T,P,"Q","\u211A");c(u,T,P,"R","\u211D");c(te,T,P,"R","\u211D");c(u,T,P,"Z","\u2124");c(te,T,P,"Z","\u2124");c(u,y,me,"h","\u210E");c(te,y,me,"h","\u210E");var be="";for(at=0;at<_s.length;at++)Fe=_s.charAt(at),be=String.fromCharCode(55349,56320+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56372+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56424+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56580+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56684+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56736+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56788+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56840+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56944+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),at<26&&(be=String.fromCharCode(55349,56632+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be),be=String.fromCharCode(55349,56476+at),c(u,y,me,Fe,be),c(te,y,P,Fe,be));var Fe,at;be="\u{1D55C}";c(u,y,me,"k",be);c(te,y,P,"k",be);for(gn=0;gn<10;gn++)tn=gn.toString(),be=String.fromCharCode(55349,57294+gn),c(u,y,me,tn,be),c(te,y,P,tn,be),be=String.fromCharCode(55349,57314+gn),c(u,y,me,tn,be),c(te,y,P,tn,be),be=String.fromCharCode(55349,57324+gn),c(u,y,me,tn,be),c(te,y,P,tn,be),be=String.fromCharCode(55349,57334+gn),c(u,y,me,tn,be),c(te,y,P,tn,be);var tn,gn,sr="\xD0\xDE\xFE";for(Ds=0;Ds<sr.length;Ds++)ps=sr.charAt(Ds),c(u,y,me,ps,ps),c(te,y,P,ps,ps);var ps,Ds,Os=[["mathbf","textbf","Main-Bold"],["mathbf","textbf","Main-Bold"],["mathnormal","textit","Math-Italic"],["mathnormal","textit","Math-Italic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["mathscr","textscr","Script-Regular"],["","",""],["","",""],["","",""],["mathfrak","textfrak","Fraktur-Regular"],["mathfrak","textfrak","Fraktur-Regular"],["mathbb","textbb","AMS-Regular"],["mathbb","textbb","AMS-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathitsf","textitsf","SansSerif-Italic"],["mathitsf","textitsf","SansSerif-Italic"],["","",""],["","",""],["mathtt","texttt","Typewriter-Regular"],["mathtt","texttt","Typewriter-Regular"]],Ai=[["mathbf","textbf","Main-Bold"],["","",""],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathtt","texttt","Typewriter-Regular"]],A0=function(e,t){var n=e.charCodeAt(0),s=e.charCodeAt(1),a=(n-55296)*1024+(s-56320)+65536,r=t==="math"?0:1;if(119808<=a&&a<120484){var i=Math.floor((a-119808)/26);return[Os[i][2],Os[i][r]]}else if(120782<=a&&a<=120831){var o=Math.floor((a-120782)/10);return[Ai[o][2],Ai[o][r]]}else{if(a===120485||a===120486)return[Os[0][2],Os[0][r]];if(120486<a&&a<120782)return["",""];throw new ae("Unsupported character: "+e)}},ea=function(e,t,n){return Pe[n][e]&&Pe[n][e].replace&&(e=Pe[n][e].replace),{value:e,metrics:dr(e,t,n)}},Nt=function(e,t,n,s,a){var r=ea(e,t,n),i=r.metrics;e=r.value;var o;if(i){var l=i.italic;(n==="text"||s&&s.font==="mathit")&&(l=0),o=new Et(e,i.height,i.depth,l,i.skew,i.width,a)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+t+"' and mode '"+n+"'")),o=new Et(e,0,0,0,0,0,a);if(s){o.maxFontSize=s.sizeMultiplier,s.style.isTight()&&o.classes.push("mtight");var h=s.getColor();h&&(o.style.color=h)}return o},S0=function(e,t,n,s){return s===void 0&&(s=[]),n.font==="boldsymbol"&&ea(e,"Main-Bold",t).metrics?Nt(e,"Main-Bold",t,n,s.concat(["mathbf"])):e==="\\"||Pe[t][e].font==="main"?Nt(e,"Main-Regular",t,n,s):Nt(e,"AMS-Regular",t,n,s.concat(["amsrm"]))},$0=function(e,t,n,s,a){return a!=="textord"&&ea(e,"Math-BoldItalic",t).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},L0=function(e,t,n){var s=e.mode,a=e.text,r=["mord"],i=s==="math"||s==="text"&&t.font,o=i?t.font:t.fontFamily,l="",h="";if(a.charCodeAt(0)===55349&&([l,h]=A0(a,s)),l.length>0)return Nt(a,l,s,t,r.concat(h));if(o){var f,d;if(o==="boldsymbol"){var m=$0(a,s,t,r,n);f=m.fontName,d=[m.fontClass]}else i?(f=lo[o].fontName,d=[o]):(f=zs(o,t.fontWeight,t.fontShape),d=[o,t.fontWeight,t.fontShape]);if(ea(a,f,s).metrics)return Nt(a,f,s,t,r.concat(d));if(ro.hasOwnProperty(a)&&f.slice(0,10)==="Typewriter"){for(var w=[],x=0;x<a.length;x++)w.push(Nt(a[x],f,s,t,r.concat(d)));return oo(w)}}if(n==="mathord")return Nt(a,"Math-Italic",s,t,r.concat(["mathnormal"]));if(n==="textord"){var $=Pe[s][a]&&Pe[s][a].font;if($==="ams"){var A=zs("amsrm",t.fontWeight,t.fontShape);return Nt(a,A,s,t,r.concat("amsrm",t.fontWeight,t.fontShape))}else if($==="main"||!$){var L=zs("textrm",t.fontWeight,t.fontShape);return Nt(a,L,s,t,r.concat(t.fontWeight,t.fontShape))}else{var g=zs($,t.fontWeight,t.fontShape);return Nt(a,g,s,t,r.concat(g,t.fontWeight,t.fontShape))}}else throw new Error("unexpected type: "+n+" in makeOrd")},T0=(e,t)=>{if(yn(e.classes)!==yn(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize)return!1;if(e.classes.length===1){var n=e.classes[0];if(n==="mbin"||n==="mord")return!1}for(var s in e.style)if(e.style.hasOwnProperty(s)&&e.style[s]!==t.style[s])return!1;for(var a in t.style)if(t.style.hasOwnProperty(a)&&e.style[a]!==t.style[a])return!1;return!0},M0=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],s=e[t+1];n instanceof Et&&s instanceof Et&&T0(n,s)&&(n.text+=s.text,n.height=Math.max(n.height,s.height),n.depth=Math.max(n.depth,s.depth),n.italic=s.italic,e.splice(t+1,1),t--)}return e},pr=function(e){for(var t=0,n=0,s=0,a=0;a<e.children.length;a++){var r=e.children[a];r.height>t&&(t=r.height),r.depth>n&&(n=r.depth),r.maxFontSize>s&&(s=r.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=s},mt=function(e,t,n,s){var a=new bs(e,t,n,s);return pr(a),a},io=(e,t,n,s)=>new bs(e,t,n,s),E0=function(e,t,n){var s=mt([e],[],t);return s.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),s.style.borderBottomWidth=ie(s.height),s.maxFontSize=1,s},W0=function(e,t,n,s){var a=new ur(e,t,n,s);return pr(a),a},oo=function(e){var t=new ys(e);return pr(t),t},q0=function(e,t){return e instanceof ys?mt([],[e],t):e},B0=function(e){if(e.positionType==="individualShift"){for(var t=e.children,n=[t[0]],s=-t[0].shift-t[0].elem.depth,a=s,r=1;r<t.length;r++){var i=-t[r].shift-a-t[r].elem.depth,o=i-(t[r-1].elem.height+t[r-1].elem.depth);a=a+i,n.push({type:"kern",size:o}),n.push(t[r])}return{children:n,depth:s}}var l;if(e.positionType==="top"){for(var h=e.positionData,f=0;f<e.children.length;f++){var d=e.children[f];h-=d.type==="kern"?d.size:d.elem.height+d.elem.depth}l=h}else if(e.positionType==="bottom")l=-e.positionData;else{var m=e.children[0];if(m.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")l=-m.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")l=-m.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:l}},H0=function(e,t){for(var{children:n,depth:s}=B0(e),a=0,r=0;r<n.length;r++){var i=n[r];if(i.type==="elem"){var o=i.elem;a=Math.max(a,o.maxFontSize,o.height)}}a+=2;var l=mt(["pstrut"],[]);l.style.height=ie(a);for(var h=[],f=s,d=s,m=s,w=0;w<n.length;w++){var x=n[w];if(x.type==="kern")m+=x.size;else{var $=x.elem,A=x.wrapperClasses||[],L=x.wrapperStyle||{},g=mt(A,[l,$],void 0,L);g.style.top=ie(-a-m-$.depth),x.marginLeft&&(g.style.marginLeft=x.marginLeft),x.marginRight&&(g.style.marginRight=x.marginRight),h.push(g),m+=$.height+$.depth}f=Math.min(f,m),d=Math.max(d,m)}var B=mt(["vlist"],h);B.style.height=ie(d);var z;if(f<0){var _=mt([],[]),F=mt(["vlist"],[_]);F.style.height=ie(-f);var K=mt(["vlist-s"],[new Et("\u200B")]);z=[mt(["vlist-r"],[B,K]),mt(["vlist-r"],[F])]}else z=[mt(["vlist-r"],[B])];var k=mt(["vlist-t"],z);return z.length===2&&k.classes.push("vlist-t2"),k.height=d,k.depth=-f,k},N0=(e,t)=>{var n=mt(["mspace"],[],t),s=Ve(e,t);return n.style.marginRight=ie(s),n},zs=function(e,t,n){var s="";switch(e){case"amsrm":s="AMS";break;case"textrm":s="Main";break;case"textsf":s="SansSerif";break;case"texttt":s="Typewriter";break;default:s=e}var a;return t==="textbf"&&n==="textit"?a="BoldItalic":t==="textbf"?a="Bold":t==="textit"?a="Italic":a="Regular",s+"-"+a},lo={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},co={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},P0=function(e,t){var[n,s,a]=co[e],r=new bn(n),i=new rn([r],{width:ie(s),height:ie(a),style:"width:"+ie(s),viewBox:"0 0 "+1e3*s+" "+1e3*a,preserveAspectRatio:"xMinYMin"}),o=io(["overlay"],[i],t);return o.height=a,o.style.height=ie(a),o.style.width=ie(s),o},U={fontMap:lo,makeSymbol:Nt,mathsym:S0,makeSpan:mt,makeSvgSpan:io,makeLineSpan:E0,makeAnchor:W0,makeFragment:oo,wrapFragment:q0,makeVList:H0,makeOrd:L0,makeGlue:N0,staticSvg:P0,svgData:co,tryCombineChars:M0},je={number:3,unit:"mu"},Mn={number:4,unit:"mu"},nn={number:5,unit:"mu"},R0={mord:{mop:je,mbin:Mn,mrel:nn,minner:je},mop:{mord:je,mop:je,mrel:nn,minner:je},mbin:{mord:Mn,mop:Mn,mopen:Mn,minner:Mn},mrel:{mord:nn,mop:nn,mopen:nn,minner:nn},mopen:{},mclose:{mop:je,mbin:Mn,mrel:nn,minner:je},mpunct:{mord:je,mop:je,mrel:nn,mopen:je,mclose:je,mpunct:je,minner:je},minner:{mord:je,mop:je,mbin:Mn,mrel:nn,mopen:je,mpunct:je,minner:je}},I0={mord:{mop:je},mop:{mord:je,mop:je},mbin:{},mrel:{},mopen:{},mclose:{mop:je},mpunct:{},minner:{mop:je}},ho={},Ks={},Zs={};function oe(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:r,mathmlBuilder:i}=e,o={type:t,numArgs:s.numArgs,argTypes:s.argTypes,allowedInArgument:!!s.allowedInArgument,allowedInText:!!s.allowedInText,allowedInMath:s.allowedInMath===void 0?!0:s.allowedInMath,numOptionalArgs:s.numOptionalArgs||0,infix:!!s.infix,primitive:!!s.primitive,handler:a},l=0;l<n.length;++l)ho[n[l]]=o;t&&(r&&(Ks[t]=r),i&&(Zs[t]=i))}function Wn(e){var{type:t,htmlBuilder:n,mathmlBuilder:s}=e;oe({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:s})}var Js=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},Ue=function(e){return e.type==="ordgroup"?e.body:[e]},on=U.makeSpan,D0=["leftmost","mbin","mopen","mrel","mop","mpunct"],O0=["rightmost","mrel","mclose","mpunct"],z0={display:fe.DISPLAY,text:fe.TEXT,script:fe.SCRIPT,scriptscript:fe.SCRIPTSCRIPT},F0={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},Je=function(e,t,n,s){s===void 0&&(s=[null,null]);for(var a=[],r=0;r<e.length;r++){var i=Se(e[r],t);if(i instanceof ys){var o=i.children;a.push(...o)}else a.push(i)}if(U.tryCombineChars(a),!n)return a;var l=t;if(e.length===1){var h=e[0];h.type==="sizing"?l=t.havingSize(h.size):h.type==="styling"&&(l=t.havingStyle(z0[h.style]))}var f=on([s[0]||"leftmost"],[],t),d=on([s[1]||"rightmost"],[],t),m=n==="root";return Si(a,(w,x)=>{var $=x.classes[0],A=w.classes[0];$==="mbin"&&pe.contains(O0,A)?x.classes[0]="mord":A==="mbin"&&pe.contains(D0,$)&&(w.classes[0]="mord")},{node:f},d,m),Si(a,(w,x)=>{var $=ar(x),A=ar(w),L=$&&A?w.hasClass("mtight")?I0[$][A]:R0[$][A]:null;if(L)return U.makeGlue(L,l)},{node:f},d,m),a},Si=function e(t,n,s,a,r){a&&t.push(a);for(var i=0;i<t.length;i++){var o=t[i],l=uo(o);if(l){e(l.children,n,s,null,r);continue}var h=!o.hasClass("mspace");if(h){var f=n(o,s.node);f&&(s.insertAfter?s.insertAfter(f):(t.unshift(f),i++))}h?s.node=o:r&&o.hasClass("newline")&&(s.node=on(["leftmost"])),s.insertAfter=(d=>m=>{t.splice(d+1,0,m),i++})(i)}a&&t.pop()},uo=function(e){return e instanceof ys||e instanceof ur||e instanceof bs&&e.hasClass("enclosing")?e:null},j0=function e(t,n){var s=uo(t);if(s){var a=s.children;if(a.length){if(n==="right")return e(a[a.length-1],"right");if(n==="left")return e(a[0],"left")}}return t},ar=function(e,t){return e?(t&&(e=j0(e,t)),F0[e.classes[0]]||null):null},ws=function(e,t){var n=["nulldelimiter"].concat(e.baseSizingClasses());return on(t.concat(n))},Se=function(e,t,n){if(!e)return on();if(Ks[e.type]){var s=Ks[e.type](e,t);if(n&&t.size!==n.size){s=on(t.sizingClasses(n),[s],t);var a=t.sizeMultiplier/n.sizeMultiplier;s.height*=a,s.depth*=a}return s}else throw new ae("Got group of unknown type: '"+e.type+"'")};function Fs(e,t){var n=on(["base"],e,t),s=on(["strut"]);return s.style.height=ie(n.height+n.depth),n.depth&&(s.style.verticalAlign=ie(-n.depth)),n.children.unshift(s),n}function rr(e,t){var n=null;e.length===1&&e[0].type==="tag"&&(n=e[0].tag,e=e[0].body);var s=Je(e,t,"root"),a;s.length===2&&s[1].hasClass("tag")&&(a=s.pop());for(var r=[],i=[],o=0;o<s.length;o++)if(i.push(s[o]),s[o].hasClass("mbin")||s[o].hasClass("mrel")||s[o].hasClass("allowbreak")){for(var l=!1;o<s.length-1&&s[o+1].hasClass("mspace")&&!s[o+1].hasClass("newline");)o++,i.push(s[o]),s[o].hasClass("nobreak")&&(l=!0);l||(r.push(Fs(i,t)),i=[])}else s[o].hasClass("newline")&&(i.pop(),i.length>0&&(r.push(Fs(i,t)),i=[]),r.push(s[o]));i.length>0&&r.push(Fs(i,t));var h;n?(h=Fs(Je(n,t,!0)),h.classes=["tag"],r.push(h)):a&&r.push(a);var f=on(["katex-html"],r);if(f.setAttribute("aria-hidden","true"),h){var d=h.children[0];d.style.height=ie(f.height+f.depth),f.depth&&(d.style.verticalAlign=ie(-f.depth))}return f}function po(e){return new ys(e)}var Ct=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&e.setAttribute(t,this.attributes[t]);this.classes.length>0&&(e.className=yn(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof zt&&this.children[n+1]instanceof zt){for(var s=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof zt;)s+=this.children[++n].toText();e.appendChild(new zt(s).toNode())}else e.appendChild(this.children[n].toNode());return e}toMarkup(){var e="<"+this.type;for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="',e+=pe.escape(this.attributes[t]),e+='"');this.classes.length>0&&(e+=' class ="'+pe.escape(yn(this.classes))+'"'),e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},zt=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return pe.escape(this.toText())}toText(){return this.text}},V0=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",ie(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+ie(this.width)+'"/>'}toText(){return this.character?this.character:" "}},ne={MathNode:Ct,TextNode:zt,SpaceNode:V0,newDocumentFragment:po},Wt=function(e,t,n){return Pe[t][e]&&Pe[t][e].replace&&e.charCodeAt(0)!==55349&&!(ro.hasOwnProperty(e)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(e=Pe[t][e].replace),new ne.TextNode(e)},mr=function(e){return e.length===1?e[0]:new ne.MathNode("mrow",e)},fr=function(e,t){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold";var n=t.font;if(!n||n==="mathnormal")return null;var s=e.mode;if(n==="mathit")return"italic";if(n==="boldsymbol")return e.type==="textord"?"bold":"bold-italic";if(n==="mathbf")return"bold";if(n==="mathbb")return"double-struck";if(n==="mathsfit")return"sans-serif-italic";if(n==="mathfrak")return"fraktur";if(n==="mathscr"||n==="mathcal")return"script";if(n==="mathsf")return"sans-serif";if(n==="mathtt")return"monospace";var a=e.text;if(pe.contains(["\\imath","\\jmath"],a))return null;Pe[s][a]&&Pe[s][a].replace&&(a=Pe[s][a].replace);var r=U.fontMap[n].fontName;return dr(a,r,s)?U.fontMap[n].variant:null};function Va(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof zt&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var n=e.children[0];return n instanceof zt&&n.text===","}else return!1}var ft=function(e,t,n){if(e.length===1){var s=Be(e[0],t);return n&&s instanceof Ct&&s.type==="mo"&&(s.setAttribute("lspace","0em"),s.setAttribute("rspace","0em")),[s]}for(var a=[],r,i=0;i<e.length;i++){var o=Be(e[i],t);if(o instanceof Ct&&r instanceof Ct){if(o.type==="mtext"&&r.type==="mtext"&&o.getAttribute("mathvariant")===r.getAttribute("mathvariant")){r.children.push(...o.children);continue}else if(o.type==="mn"&&r.type==="mn"){r.children.push(...o.children);continue}else if(Va(o)&&r.type==="mn"){r.children.push(...o.children);continue}else if(o.type==="mn"&&Va(r))o.children=[...r.children,...o.children],a.pop();else if((o.type==="msup"||o.type==="msub")&&o.children.length>=1&&(r.type==="mn"||Va(r))){var l=o.children[0];l instanceof Ct&&l.type==="mn"&&(l.children=[...r.children,...l.children],a.pop())}else if(r.type==="mi"&&r.children.length===1){var h=r.children[0];if(h instanceof zt&&h.text==="\u0338"&&(o.type==="mo"||o.type==="mi"||o.type==="mn")){var f=o.children[0];f instanceof zt&&f.text.length>0&&(f.text=f.text.slice(0,1)+"\u0338"+f.text.slice(1),a.pop())}}}a.push(o),r=o}return a},vn=function(e,t,n){return mr(ft(e,t,n))},Be=function(e,t){if(!e)return new ne.MathNode("mrow");if(Zs[e.type]){var n=Zs[e.type](e,t);return n}else throw new ae("Got group of unknown type: '"+e.type+"'")};function $i(e,t,n,s,a){var r=ft(e,n),i;r.length===1&&r[0]instanceof Ct&&pe.contains(["mrow","mtable"],r[0].type)?i=r[0]:i=new ne.MathNode("mrow",r);var o=new ne.MathNode("annotation",[new ne.TextNode(t)]);o.setAttribute("encoding","application/x-tex");var l=new ne.MathNode("semantics",[i,o]),h=new ne.MathNode("math",[l]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),s&&h.setAttribute("display","block");var f=a?"katex":"katex-mathml";return U.makeSpan([f],[h])}var mo=function(e){return new eo({style:e.displayMode?fe.DISPLAY:fe.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},fo=function(e,t){if(t.displayMode){var n=["katex-display"];t.leqno&&n.push("leqno"),t.fleqn&&n.push("fleqn"),e=U.makeSpan(n,[e])}return e},G0=function(e,t,n){var s=mo(n),a;if(n.output==="mathml")return $i(e,t,s,n.displayMode,!0);if(n.output==="html"){var r=rr(e,s);a=U.makeSpan(["katex"],[r])}else{var i=$i(e,t,s,n.displayMode,!1),o=rr(e,s);a=U.makeSpan(["katex"],[i,o])}return fo(a,n)},U0=function(e,t,n){var s=mo(n),a=rr(e,s),r=U.makeSpan(["katex"],[a]);return fo(r,n)},Y0={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},X0=function(e){var t=new ne.MathNode("mo",[new ne.TextNode(Y0[e.replace(/^\\/,"")])]);return t.setAttribute("stretchy","true"),t},_0={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},K0=function(e){return e.type==="ordgroup"?e.body.length:1},Z0=function(e,t){function n(){var i=4e5,o=e.label.slice(1);if(pe.contains(["widehat","widecheck","widetilde","utilde"],o)){var l=e,h=K0(l.base),f,d,m;if(h>5)o==="widehat"||o==="widecheck"?(f=420,i=2364,m=.42,d=o+"4"):(f=312,i=2340,m=.34,d="tilde4");else{var w=[1,1,2,2,3,3][h];o==="widehat"||o==="widecheck"?(i=[0,1062,2364,2364,2364][w],f=[0,239,300,360,420][w],m=[0,.24,.3,.3,.36,.42][w],d=o+w):(i=[0,600,1033,2339,2340][w],f=[0,260,286,306,312][w],m=[0,.26,.286,.3,.306,.34][w],d="tilde"+w)}var x=new bn(d),$=new rn([x],{width:"100%",height:ie(m),viewBox:"0 0 "+i+" "+f,preserveAspectRatio:"none"});return{span:U.makeSvgSpan([],[$],t),minWidth:0,height:m}}else{var A=[],L=_0[o],[g,B,z]=L,_=z/1e3,F=g.length,K,k;if(F===1){var j=L[3];K=["hide-tail"],k=[j]}else if(F===2)K=["halfarrow-left","halfarrow-right"],k=["xMinYMin","xMaxYMin"];else if(F===3)K=["brace-left","brace-center","brace-right"],k=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+F+" children.");for(var O=0;O<F;O++){var C=new bn(g[O]),W=new rn([C],{width:"400em",height:ie(_),viewBox:"0 0 "+i+" "+z,preserveAspectRatio:k[O]+" slice"}),R=U.makeSvgSpan([K[O]],[W],t);if(F===1)return{span:R,minWidth:B,height:_};R.style.height=ie(_),A.push(R)}return{span:U.makeSpan(["stretchy"],A,t),minWidth:B,height:_}}}var{span:s,minWidth:a,height:r}=n();return s.height=r,s.style.height=ie(r),a>0&&(s.style.minWidth=ie(a)),s},J0=function(e,t,n,s,a){var r,i=e.height+e.depth+n+s;if(/fbox|color|angl/.test(t)){if(r=U.makeSpan(["stretchy",t],[],a),t==="fbox"){var o=a.color&&a.getColor();o&&(r.style.borderColor=o)}}else{var l=[];/^[bx]cancel$/.test(t)&&l.push(new nr({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(t)&&l.push(new nr({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var h=new rn(l,{width:"100%",height:ie(i)});r=U.makeSvgSpan([],[h],a)}return r.height=i,r.style.height=ie(i),r},ln={encloseSpan:J0,mathMLnode:X0,svgSpan:Z0};function ve(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function gr(e){var t=ta(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function ta(e){return e&&(e.type==="atom"||C0.hasOwnProperty(e.type))?e:null}var wr=(e,t)=>{var n,s,a;e&&e.type==="supsub"?(s=ve(e.base,"accent"),n=s.base,e.base=n,a=k0(Se(e,t)),e.base=s):(s=ve(e,"accent"),n=s.base);var r=Se(n,t.havingCrampedStyle()),i=s.isShifty&&pe.isCharacterBox(n),o=0;if(i){var l=pe.getBaseElem(n),h=Se(l,t.havingCrampedStyle());o=ki(h).skew}var f=s.label==="\\c",d=f?r.height+r.depth:Math.min(r.height,t.fontMetrics().xHeight),m;if(s.isStretchy)m=ln.svgSpan(s,t),m=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"elem",elem:m,wrapperClasses:["svg-align"],wrapperStyle:o>0?{width:"calc(100% - "+ie(2*o)+")",marginLeft:ie(2*o)}:void 0}]},t);else{var w,x;s.label==="\\vec"?(w=U.staticSvg("vec",t),x=U.svgData.vec[1]):(w=U.makeOrd({mode:s.mode,text:s.label},t,"textord"),w=ki(w),w.italic=0,x=w.width,f&&(d+=w.depth)),m=U.makeSpan(["accent-body"],[w]);var $=s.label==="\\textcircled";$&&(m.classes.push("accent-full"),d=r.height);var A=o;$||(A-=x/2),m.style.left=ie(A),s.label==="\\textcircled"&&(m.style.top=".2em"),m=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:-d},{type:"elem",elem:m}]},t)}var L=U.makeSpan(["mord","accent"],[m],t);return a?(a.children[0]=L,a.height=Math.max(L.height,a.height),a.classes[0]="mord",a):L},go=(e,t)=>{var n=e.isStretchy?ln.mathMLnode(e.label):new ne.MathNode("mo",[Wt(e.label,e.mode)]),s=new ne.MathNode("mover",[Be(e.base,t),n]);return s.setAttribute("accent","true"),s},Q0=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));oe({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var n=Js(t[0]),s=!Q0.test(e.funcName),a=!s||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:s,isShifty:a,base:n}},htmlBuilder:wr,mathmlBuilder:go});oe({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var n=t[0],s=e.parser.mode;return s==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),s="text"),{type:"accent",mode:s,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:wr,mathmlBuilder:go});oe({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"accentUnder",mode:n.mode,label:s,base:a}},htmlBuilder:(e,t)=>{var n=Se(e.base,t),s=ln.svgSpan(e,t),a=e.label==="\\utilde"?.12:0,r=U.makeVList({positionType:"top",positionData:n.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:n}]},t);return U.makeSpan(["mord","accentunder"],[r],t)},mathmlBuilder:(e,t)=>{var n=ln.mathMLnode(e.label),s=new ne.MathNode("munder",[Be(e.base,t),n]);return s.setAttribute("accentunder","true"),s}});var js=e=>{var t=new ne.MathNode("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};oe({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s,funcName:a}=e;return{type:"xArrow",mode:s.mode,label:a,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,s=t.havingStyle(n.sup()),a=U.wrapFragment(Se(e.body,s,t),t),r=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(r+"-arrow-pad");var i;e.below&&(s=t.havingStyle(n.sub()),i=U.wrapFragment(Se(e.below,s,t),t),i.classes.push(r+"-arrow-pad"));var o=ln.svgSpan(e,t),l=-t.fontMetrics().axisHeight+.5*o.height,h=-t.fontMetrics().axisHeight-.5*o.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(h-=a.depth);var f;if(i){var d=-t.fontMetrics().axisHeight+i.height+.5*o.height+.111;f=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:o,shift:l},{type:"elem",elem:i,shift:d}]},t)}else f=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:o,shift:l}]},t);return f.children[0].children[0].children[1].classes.push("svg-align"),U.makeSpan(["mrel","x-arrow"],[f],t)},mathmlBuilder(e,t){var n=ln.mathMLnode(e.label);n.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var s;if(e.body){var a=js(Be(e.body,t));if(e.below){var r=js(Be(e.below,t));s=new ne.MathNode("munderover",[n,r,a])}else s=new ne.MathNode("mover",[n,a])}else if(e.below){var i=js(Be(e.below,t));s=new ne.MathNode("munder",[n,i])}else s=js(),s=new ne.MathNode("mover",[n,s]);return s}});var eh=U.makeSpan;function wo(e,t){var n=Je(e.body,t,!0);return eh([e.mclass],n,t)}function yo(e,t){var n,s=ft(e.body,t);return e.mclass==="minner"?n=new ne.MathNode("mpadded",s):e.mclass==="mord"?e.isCharacterBox?(n=s[0],n.type="mi"):n=new ne.MathNode("mi",s):(e.isCharacterBox?(n=s[0],n.type="mo"):n=new ne.MathNode("mo",s),e.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):e.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):e.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}oe({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"mclass",mode:n.mode,mclass:"m"+s.slice(5),body:Ue(a),isCharacterBox:pe.isCharacterBox(a)}},htmlBuilder:wo,mathmlBuilder:yo});var na=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};oe({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:n}=e;return{type:"mclass",mode:n.mode,mclass:na(t[0]),body:Ue(t[1]),isCharacterBox:pe.isCharacterBox(t[1])}}});oe({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:n,funcName:s}=e,a=t[1],r=t[0],i;s!=="\\stackrel"?i=na(a):i="mrel";var o={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:s!=="\\stackrel",body:Ue(a)},l={type:"supsub",mode:r.mode,base:o,sup:s==="\\underset"?null:r,sub:s==="\\underset"?r:null};return{type:"mclass",mode:n.mode,mclass:i,body:[l],isCharacterBox:pe.isCharacterBox(l)}},htmlBuilder:wo,mathmlBuilder:yo});oe({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"pmb",mode:n.mode,mclass:na(t[0]),body:Ue(t[0])}},htmlBuilder(e,t){var n=Je(e.body,t,!0),s=U.makeSpan([e.mclass],n,t);return s.style.textShadow="0.02em 0.01em 0.04px",s},mathmlBuilder(e,t){var n=ft(e.body,t),s=new ne.MathNode("mstyle",n);return s.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),s}});var th={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},Li=()=>({type:"styling",body:[],mode:"math",style:"display"}),Ti=e=>e.type==="textord"&&e.text==="@",nh=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function sh(e,t,n){var s=th[e];switch(s){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(s,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=n.callFunction("\\\\cdleft",[t[0]],[]),r={type:"atom",text:s,mode:"math",family:"rel"},i=n.callFunction("\\Big",[r],[]),o=n.callFunction("\\\\cdright",[t[1]],[]),l={type:"ordgroup",mode:"math",body:[a,i,o]};return n.callFunction("\\\\cdparent",[l],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function ah(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n==="&"||n==="\\\\")e.consume();else if(n==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new ae("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var s=[],a=[s],r=0;r<t.length;r++){for(var i=t[r],o=Li(),l=0;l<i.length;l++)if(!Ti(i[l]))o.body.push(i[l]);else{s.push(o),l+=1;var h=gr(i[l]).text,f=new Array(2);if(f[0]={type:"ordgroup",mode:"math",body:[]},f[1]={type:"ordgroup",mode:"math",body:[]},!("=|.".indexOf(h)>-1))if("<>AV".indexOf(h)>-1)for(var d=0;d<2;d++){for(var m=!0,w=l+1;w<i.length;w++){if(nh(i[w],h)){m=!1,l=w;break}if(Ti(i[w]))throw new ae("Missing a "+h+" character to complete a CD arrow.",i[w]);f[d].body.push(i[w])}if(m)throw new ae("Missing a "+h+" character to complete a CD arrow.",i[l])}else throw new ae('Expected one of "<>AV=|." after @',i[l]);var x=sh(h,f,e),$={type:"styling",body:[x],mode:"math",style:"display"};s.push($),o=Li()}r%2===0?s.push(o):s.shift(),s=[],a.push(s)}e.gullet.endGroup(),e.gullet.endGroup();var A=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:A,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}oe({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"cdlabel",mode:n.mode,side:s.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),s=U.wrapFragment(Se(e.label,n,t),t);return s.classes.push("cd-label-"+e.side),s.style.bottom=ie(.8-s.depth),s.height=0,s.depth=0,s},mathmlBuilder(e,t){var n=new ne.MathNode("mrow",[Be(e.label,t)]);return n=new ne.MathNode("mpadded",[n]),n.setAttribute("width","0"),e.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new ne.MathNode("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});oe({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:n}=e;return{type:"cdlabelparent",mode:n.mode,fragment:t[0]}},htmlBuilder(e,t){var n=U.wrapFragment(Se(e.fragment,t),t);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(e,t){return new ne.MathNode("mrow",[Be(e.fragment,t)])}});oe({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:n}=e,s=ve(t[0],"ordgroup"),a=s.body,r="",i=0;i<a.length;i++){var o=ve(a[i],"textord");r+=o.text}var l=parseInt(r),h;if(isNaN(l))throw new ae("\\@char has non-numeric argument "+r);if(l<0||l>=1114111)throw new ae("\\@char with invalid code point "+r);return l<=65535?h=String.fromCharCode(l):(l-=65536,h=String.fromCharCode((l>>10)+55296,(l&1023)+56320)),{type:"textord",mode:n.mode,text:h}}});var bo=(e,t)=>{var n=Je(e.body,t.withColor(e.color),!1);return U.makeFragment(n)},vo=(e,t)=>{var n=ft(e.body,t.withColor(e.color)),s=new ne.MathNode("mstyle",n);return s.setAttribute("mathcolor",e.color),s};oe({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:n}=e,s=ve(t[0],"color-token").color,a=t[1];return{type:"color",mode:n.mode,color:s,body:Ue(a)}},htmlBuilder:bo,mathmlBuilder:vo});oe({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:n,breakOnTokenText:s}=e,a=ve(t[0],"color-token").color;n.gullet.macros.set("\\current@color",a);var r=n.parseExpression(!0,s);return{type:"color",mode:n.mode,color:a,body:r}},htmlBuilder:bo,mathmlBuilder:vo});oe({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,n){var{parser:s}=e,a=s.gullet.future().text==="["?s.parseSizeGroup(!0):null,r=!s.settings.displayMode||!s.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:s.mode,newLine:r,size:a&&ve(a,"size").value}},htmlBuilder(e,t){var n=U.makeSpan(["mspace"],[],t);return e.newLine&&(n.classes.push("newline"),e.size&&(n.style.marginTop=ie(Ve(e.size,t)))),n},mathmlBuilder(e,t){var n=new ne.MathNode("mspace");return e.newLine&&(n.setAttribute("linebreak","newline"),e.size&&n.setAttribute("height",ie(Ve(e.size,t)))),n}});var ir={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},ko=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new ae("Expected a control sequence",e);return t},rh=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},xo=(e,t,n,s)=>{var a=e.gullet.macros.get(n.text);a==null&&(n.noexpand=!0,a={tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,a,s)};oe({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:n}=e;t.consumeSpaces();var s=t.fetch();if(ir[s.text])return(n==="\\global"||n==="\\\\globallong")&&(s.text=ir[s.text]),ve(t.parseFunction(),"internal");throw new ae("Invalid token after macro prefix",s)}});oe({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=t.gullet.popToken(),a=s.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new ae("Expected a control sequence",s);for(var r=0,i,o=[[]];t.gullet.future().text!=="{";)if(s=t.gullet.popToken(),s.text==="#"){if(t.gullet.future().text==="{"){i=t.gullet.future(),o[r].push("{");break}if(s=t.gullet.popToken(),!/^[1-9]$/.test(s.text))throw new ae('Invalid argument number "'+s.text+'"');if(parseInt(s.text)!==r+1)throw new ae('Argument number "'+s.text+'" out of order');r++,o.push([])}else{if(s.text==="EOF")throw new ae("Expected a macro definition");o[r].push(s.text)}var{tokens:l}=t.gullet.consumeArg();return i&&l.unshift(i),(n==="\\edef"||n==="\\xdef")&&(l=t.gullet.expandTokens(l),l.reverse()),t.gullet.macros.set(a,{tokens:l,numArgs:r,delimiters:o},n===ir[n]),{type:"internal",mode:t.mode}}});oe({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=ko(t.gullet.popToken());t.gullet.consumeSpaces();var a=rh(t);return xo(t,s,a,n==="\\\\globallet"),{type:"internal",mode:t.mode}}});oe({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=ko(t.gullet.popToken()),a=t.gullet.popToken(),r=t.gullet.popToken();return xo(t,s,r,n==="\\\\globalfuture"),t.gullet.pushToken(r),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var ms=function(e,t,n){var s=Pe.math[e]&&Pe.math[e].replace,a=dr(s||e,t,n);if(!a)throw new Error("Unsupported symbol "+e+" and font size "+t+".");return a},yr=function(e,t,n,s){var a=n.havingBaseStyle(t),r=U.makeSpan(s.concat(a.sizingClasses(n)),[e],n),i=a.sizeMultiplier/n.sizeMultiplier;return r.height*=i,r.depth*=i,r.maxFontSize=a.sizeMultiplier,r},Co=function(e,t,n){var s=t.havingBaseStyle(n),a=(1-t.sizeMultiplier/s.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=ie(a),e.height-=a,e.depth+=a},ih=function(e,t,n,s,a,r){var i=U.makeSymbol(e,"Main-Regular",a,s),o=yr(i,t,s,r);return n&&Co(o,s,t),o},oh=function(e,t,n,s){return U.makeSymbol(e,"Size"+t+"-Regular",n,s)},Ao=function(e,t,n,s,a,r){var i=oh(e,t,a,s),o=yr(U.makeSpan(["delimsizing","size"+t],[i],s),fe.TEXT,s,r);return n&&Co(o,s,fe.TEXT),o},Ga=function(e,t,n){var s;t==="Size1-Regular"?s="delim-size1":s="delim-size4";var a=U.makeSpan(["delimsizinginner",s],[U.makeSpan([],[U.makeSymbol(e,t,n)])]);return{type:"elem",elem:a}},Ua=function(e,t,n){var s=Ot["Size4-Regular"][e.charCodeAt(0)]?Ot["Size4-Regular"][e.charCodeAt(0)][4]:Ot["Size1-Regular"][e.charCodeAt(0)][4],a=new bn("inner",u0(e,Math.round(1e3*t))),r=new rn([a],{width:ie(s),height:ie(t),style:"width:"+ie(s),viewBox:"0 0 "+1e3*s+" "+Math.round(1e3*t),preserveAspectRatio:"xMinYMin"}),i=U.makeSvgSpan([],[r],n);return i.height=t,i.style.height=ie(t),i.style.width=ie(s),{type:"elem",elem:i}},or=.008,Vs={type:"kern",size:-1*or},lh=["|","\\lvert","\\rvert","\\vert"],ch=["\\|","\\lVert","\\rVert","\\Vert"],So=function(e,t,n,s,a,r){var i,o,l,h,f="",d=0;i=l=h=e,o=null;var m="Size1-Regular";e==="\\uparrow"?l=h="\u23D0":e==="\\Uparrow"?l=h="\u2016":e==="\\downarrow"?i=l="\u23D0":e==="\\Downarrow"?i=l="\u2016":e==="\\updownarrow"?(i="\\uparrow",l="\u23D0",h="\\downarrow"):e==="\\Updownarrow"?(i="\\Uparrow",l="\u2016",h="\\Downarrow"):pe.contains(lh,e)?(l="\u2223",f="vert",d=333):pe.contains(ch,e)?(l="\u2225",f="doublevert",d=556):e==="["||e==="\\lbrack"?(i="\u23A1",l="\u23A2",h="\u23A3",m="Size4-Regular",f="lbrack",d=667):e==="]"||e==="\\rbrack"?(i="\u23A4",l="\u23A5",h="\u23A6",m="Size4-Regular",f="rbrack",d=667):e==="\\lfloor"||e==="\u230A"?(l=i="\u23A2",h="\u23A3",m="Size4-Regular",f="lfloor",d=667):e==="\\lceil"||e==="\u2308"?(i="\u23A1",l=h="\u23A2",m="Size4-Regular",f="lceil",d=667):e==="\\rfloor"||e==="\u230B"?(l=i="\u23A5",h="\u23A6",m="Size4-Regular",f="rfloor",d=667):e==="\\rceil"||e==="\u2309"?(i="\u23A4",l=h="\u23A5",m="Size4-Regular",f="rceil",d=667):e==="("||e==="\\lparen"?(i="\u239B",l="\u239C",h="\u239D",m="Size4-Regular",f="lparen",d=875):e===")"||e==="\\rparen"?(i="\u239E",l="\u239F",h="\u23A0",m="Size4-Regular",f="rparen",d=875):e==="\\{"||e==="\\lbrace"?(i="\u23A7",o="\u23A8",h="\u23A9",l="\u23AA",m="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(i="\u23AB",o="\u23AC",h="\u23AD",l="\u23AA",m="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(i="\u23A7",h="\u23A9",l="\u23AA",m="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(i="\u23AB",h="\u23AD",l="\u23AA",m="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(i="\u23A7",h="\u23AD",l="\u23AA",m="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(i="\u23AB",h="\u23A9",l="\u23AA",m="Size4-Regular");var w=ms(i,m,a),x=w.height+w.depth,$=ms(l,m,a),A=$.height+$.depth,L=ms(h,m,a),g=L.height+L.depth,B=0,z=1;if(o!==null){var _=ms(o,m,a);B=_.height+_.depth,z=2}var F=x+g+B,K=Math.max(0,Math.ceil((t-F)/(z*A))),k=F+K*z*A,j=s.fontMetrics().axisHeight;n&&(j*=s.sizeMultiplier);var O=k/2-j,C=[];if(f.length>0){var W=k-x-g,R=Math.round(k*1e3),E=p0(f,Math.round(W*1e3)),V=new bn(f,E),q=(d/1e3).toFixed(3)+"em",N=(R/1e3).toFixed(3)+"em",Z=new rn([V],{width:q,height:N,viewBox:"0 0 "+d+" "+R}),J=U.makeSvgSpan([],[Z],s);J.height=R/1e3,J.style.width=q,J.style.height=N,C.push({type:"elem",elem:J})}else{if(C.push(Ga(h,m,a)),C.push(Vs),o===null){var v=k-x-g+2*or;C.push(Ua(l,v,s))}else{var Y=(k-x-g-B)/2+2*or;C.push(Ua(l,Y,s)),C.push(Vs),C.push(Ga(o,m,a)),C.push(Vs),C.push(Ua(l,Y,s))}C.push(Vs),C.push(Ga(i,m,a))}var Q=s.havingBaseStyle(fe.TEXT),Ae=U.makeVList({positionType:"bottom",positionData:O,children:C},Q);return yr(U.makeSpan(["delimsizing","mult"],[Ae],Q),fe.TEXT,s,r)},Ya=80,Xa=.08,_a=function(e,t,n,s,a){var r=d0(e,s,n),i=new bn(e,r),o=new rn([i],{width:"400em",height:ie(t),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return U.makeSvgSpan(["hide-tail"],[o],a)},hh=function(e,t){var n=t.havingBaseSizing(),s=Mo("\\surd",e*n.sizeMultiplier,To,n),a=n.sizeMultiplier,r=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),i,o=0,l=0,h=0,f;return s.type==="small"?(h=1e3+1e3*r+Ya,e<1?a=1:e<1.4&&(a=.7),o=(1+r+Xa)/a,l=(1+r)/a,i=_a("sqrtMain",o,h,r,t),i.style.minWidth="0.853em",f=.833/a):s.type==="large"?(h=(1e3+Ya)*fs[s.size],l=(fs[s.size]+r)/a,o=(fs[s.size]+r+Xa)/a,i=_a("sqrtSize"+s.size,o,h,r,t),i.style.minWidth="1.02em",f=1/a):(o=e+r+Xa,l=e+r,h=Math.floor(1e3*e+r)+Ya,i=_a("sqrtTall",o,h,r,t),i.style.minWidth="0.742em",f=1.056),i.height=l,i.style.height=ie(o),{span:i,advanceWidth:f,ruleWidth:(t.fontMetrics().sqrtRuleThickness+r)*a}},$o=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"],dh=["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"],Lo=["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"],fs=[0,1.2,1.8,2.4,3],uh=function(e,t,n,s,a){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),pe.contains($o,e)||pe.contains(Lo,e))return Ao(e,t,!1,n,s,a);if(pe.contains(dh,e))return So(e,fs[t],!1,n,s,a);throw new ae("Illegal delimiter: '"+e+"'")},ph=[{type:"small",style:fe.SCRIPTSCRIPT},{type:"small",style:fe.SCRIPT},{type:"small",style:fe.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],mh=[{type:"small",style:fe.SCRIPTSCRIPT},{type:"small",style:fe.SCRIPT},{type:"small",style:fe.TEXT},{type:"stack"}],To=[{type:"small",style:fe.SCRIPTSCRIPT},{type:"small",style:fe.SCRIPT},{type:"small",style:fe.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],fh=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";throw new Error("Add support for delim type '"+e.type+"' here.")},Mo=function(e,t,n,s){for(var a=Math.min(2,3-s.style.size),r=a;r<n.length&&n[r].type!=="stack";r++){var i=ms(e,fh(n[r]),"math"),o=i.height+i.depth;if(n[r].type==="small"){var l=s.havingBaseStyle(n[r].style);o*=l.sizeMultiplier}if(o>t)return n[r]}return n[n.length-1]},Eo=function(e,t,n,s,a,r){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var i;pe.contains(Lo,e)?i=ph:pe.contains($o,e)?i=To:i=mh;var o=Mo(e,t,i,s);return o.type==="small"?ih(e,o.style,n,s,a,r):o.type==="large"?Ao(e,o.size,n,s,a,r):So(e,t,n,s,a,r)},gh=function(e,t,n,s,a,r){var i=s.fontMetrics().axisHeight*s.sizeMultiplier,o=901,l=5/s.fontMetrics().ptPerEm,h=Math.max(t-i,n+i),f=Math.max(h/500*o,2*h-l);return Eo(e,f,!0,s,a,r)},an={sqrtImage:hh,sizedDelim:uh,sizeToMaxHeight:fs,customSizedDelim:Eo,leftRightDelim:gh},Mi={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},wh=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."];function sa(e,t){var n=ta(e);if(n&&pe.contains(wh,n.text))return n;throw n?new ae("Invalid delimiter '"+n.text+"' after '"+t.funcName+"'",e):new ae("Invalid delimiter type '"+e.type+"'",e)}oe({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var n=sa(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:Mi[e.funcName].size,mclass:Mi[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim==="."?U.makeSpan([e.mclass]):an.sizedDelim(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(Wt(e.delim,e.mode));var n=new ne.MathNode("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var s=ie(an.sizeToMaxHeight[e.size]);return n.setAttribute("minsize",s),n.setAttribute("maxsize",s),n}});function Ei(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}oe({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=e.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new ae("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:sa(t[0],e).text,color:n}}});oe({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=sa(t[0],e),s=e.parser;++s.leftrightDepth;var a=s.parseExpression(!1);--s.leftrightDepth,s.expect("\\right",!1);var r=ve(s.parseFunction(),"leftright-right");return{type:"leftright",mode:s.mode,body:a,left:n.text,right:r.delim,rightColor:r.color}},htmlBuilder:(e,t)=>{Ei(e);for(var n=Je(e.body,t,!0,["mopen","mclose"]),s=0,a=0,r=!1,i=0;i<n.length;i++)n[i].isMiddle?r=!0:(s=Math.max(n[i].height,s),a=Math.max(n[i].depth,a));s*=t.sizeMultiplier,a*=t.sizeMultiplier;var o;if(e.left==="."?o=ws(t,["mopen"]):o=an.leftRightDelim(e.left,s,a,t,e.mode,["mopen"]),n.unshift(o),r)for(var l=1;l<n.length;l++){var h=n[l],f=h.isMiddle;f&&(n[l]=an.leftRightDelim(f.delim,s,a,f.options,e.mode,[]))}var d;if(e.right===".")d=ws(t,["mclose"]);else{var m=e.rightColor?t.withColor(e.rightColor):t;d=an.leftRightDelim(e.right,s,a,m,e.mode,["mclose"])}return n.push(d),U.makeSpan(["minner"],n,t)},mathmlBuilder:(e,t)=>{Ei(e);var n=ft(e.body,t);if(e.left!=="."){var s=new ne.MathNode("mo",[Wt(e.left,e.mode)]);s.setAttribute("fence","true"),n.unshift(s)}if(e.right!=="."){var a=new ne.MathNode("mo",[Wt(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),n.push(a)}return mr(n)}});oe({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=sa(t[0],e);if(!e.parser.leftrightDepth)throw new ae("\\middle without preceding \\left",n);return{type:"middle",mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;if(e.delim===".")n=ws(t,[]);else{n=an.sizedDelim(e.delim,1,t,e.mode,[]);var s={delim:e.delim,options:t};n.isMiddle=s}return n},mathmlBuilder:(e,t)=>{var n=e.delim==="\\vert"||e.delim==="|"?Wt("|","text"):Wt(e.delim,e.mode),s=new ne.MathNode("mo",[n]);return s.setAttribute("fence","true"),s.setAttribute("lspace","0.05em"),s.setAttribute("rspace","0.05em"),s}});var br=(e,t)=>{var n=U.wrapFragment(Se(e.body,t),t),s=e.label.slice(1),a=t.sizeMultiplier,r,i=0,o=pe.isCharacterBox(e.body);if(s==="sout")r=U.makeSpan(["stretchy","sout"]),r.height=t.fontMetrics().defaultRuleThickness/a,i=-.5*t.fontMetrics().xHeight;else if(s==="phase"){var l=Ve({number:.6,unit:"pt"},t),h=Ve({number:.35,unit:"ex"},t),f=t.havingBaseSizing();a=a/f.sizeMultiplier;var d=n.height+n.depth+l+h;n.style.paddingLeft=ie(d/2+l);var m=Math.floor(1e3*d*a),w=c0(m),x=new rn([new bn("phase",w)],{width:"400em",height:ie(m/1e3),viewBox:"0 0 400000 "+m,preserveAspectRatio:"xMinYMin slice"});r=U.makeSvgSpan(["hide-tail"],[x],t),r.style.height=ie(d),i=n.depth+l+h}else{/cancel/.test(s)?o||n.classes.push("cancel-pad"):s==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var $=0,A=0,L=0;/box/.test(s)?(L=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),$=t.fontMetrics().fboxsep+(s==="colorbox"?0:L),A=$):s==="angl"?(L=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),$=4*L,A=Math.max(0,.25-n.depth)):($=o?.2:0,A=$),r=ln.encloseSpan(n,s,$,A,t),/fbox|boxed|fcolorbox/.test(s)?(r.style.borderStyle="solid",r.style.borderWidth=ie(L)):s==="angl"&&L!==.049&&(r.style.borderTopWidth=ie(L),r.style.borderRightWidth=ie(L)),i=n.depth+A,e.backgroundColor&&(r.style.backgroundColor=e.backgroundColor,e.borderColor&&(r.style.borderColor=e.borderColor))}var g;if(e.backgroundColor)g=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:r,shift:i},{type:"elem",elem:n,shift:0}]},t);else{var B=/cancel|phase/.test(s)?["svg-align"]:[];g=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:r,shift:i,wrapperClasses:B}]},t)}return/cancel/.test(s)&&(g.height=n.height,g.depth=n.depth),/cancel/.test(s)&&!o?U.makeSpan(["mord","cancel-lap"],[g],t):U.makeSpan(["mord"],[g],t)},vr=(e,t)=>{var n=0,s=new ne.MathNode(e.label.indexOf("colorbox")>-1?"mpadded":"menclose",[Be(e.body,t)]);switch(e.label){case"\\cancel":s.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":s.setAttribute("notation","downdiagonalstrike");break;case"\\phase":s.setAttribute("notation","phasorangle");break;case"\\sout":s.setAttribute("notation","horizontalstrike");break;case"\\fbox":s.setAttribute("notation","box");break;case"\\angl":s.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,s.setAttribute("width","+"+2*n+"pt"),s.setAttribute("height","+"+2*n+"pt"),s.setAttribute("lspace",n+"pt"),s.setAttribute("voffset",n+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);s.setAttribute("style","border: "+a+"em solid "+String(e.borderColor))}break;case"\\xcancel":s.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&s.setAttribute("mathbackground",e.backgroundColor),s};oe({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,r=ve(t[0],"color-token").color,i=t[1];return{type:"enclose",mode:s.mode,label:a,backgroundColor:r,body:i}},htmlBuilder:br,mathmlBuilder:vr});oe({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,r=ve(t[0],"color-token").color,i=ve(t[1],"color-token").color,o=t[2];return{type:"enclose",mode:s.mode,label:a,backgroundColor:i,borderColor:r,body:o}},htmlBuilder:br,mathmlBuilder:vr});oe({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\fbox",body:t[0]}}});oe({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\sout","\\phase"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"enclose",mode:n.mode,label:s,body:a}},htmlBuilder:br,mathmlBuilder:vr});oe({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\angl",body:t[0]}}});var Wo={};function jt(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:r,mathmlBuilder:i}=e,o={type:t,numArgs:s.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},l=0;l<n.length;++l)Wo[n[l]]=o;r&&(Ks[t]=r),i&&(Zs[t]=i)}var qo={};function b(e,t){qo[e]=t}function Wi(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n==="\\relax"&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n==="\\hline"||n==="\\hdashline";)e.consume(),t.push(n==="\\hdashline"),e.consumeSpaces(),n=e.fetch().text;return t}var aa=e=>{var t=e.parser.settings;if(!t.displayMode)throw new ae("{"+e.envName+"} can be used only in display mode.")};function kr(e){if(e.indexOf("ed")===-1)return e.indexOf("*")===-1}function kn(e,t,n){var{hskipBeforeAndAfter:s,addJot:a,cols:r,arraystretch:i,colSeparationType:o,autoTag:l,singleRow:h,emptySingleRow:f,maxNumCols:d,leqno:m}=t;if(e.gullet.beginGroup(),h||e.gullet.macros.set("\\cr","\\\\\\relax"),!i){var w=e.gullet.expandMacroAsText("\\arraystretch");if(w==null)i=1;else if(i=parseFloat(w),!i||i<0)throw new ae("Invalid \\arraystretch: "+w)}e.gullet.beginGroup();var x=[],$=[x],A=[],L=[],g=l!=null?[]:void 0;function B(){l&&e.gullet.macros.set("\\@eqnsw","1",!0)}function z(){g&&(e.gullet.macros.get("\\df@tag")?(g.push(e.subparse([new Ft("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):g.push(!!l&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(B(),L.push(Wi(e));;){var _=e.parseExpression(!1,h?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup(),_={type:"ordgroup",mode:e.mode,body:_},n&&(_={type:"styling",mode:e.mode,style:n,body:[_]}),x.push(_);var F=e.fetch().text;if(F==="&"){if(d&&x.length===d){if(h||o)throw new ae("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(F==="\\end"){z(),x.length===1&&_.type==="styling"&&_.body[0].body.length===0&&($.length>1||!f)&&$.pop(),L.length<$.length+1&&L.push([]);break}else if(F==="\\\\"){e.consume();var K=void 0;e.gullet.future().text!==" "&&(K=e.parseSizeGroup(!0)),A.push(K?K.value:null),z(),L.push(Wi(e)),x=[],$.push(x),B()}else throw new ae("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:i,body:$,cols:r,rowGaps:A,hskipBeforeAndAfter:s,hLinesBeforeRow:L,colSeparationType:o,tags:g,leqno:m}}function xr(e){return e.slice(0,1)==="d"?"display":"text"}var Vt=function(e,t){var n,s,a=e.body.length,r=e.hLinesBeforeRow,i=0,o=new Array(a),l=[],h=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),f=1/t.fontMetrics().ptPerEm,d=5*f;if(e.colSeparationType&&e.colSeparationType==="small"){var m=t.havingStyle(fe.SCRIPT).sizeMultiplier;d=.2778*(m/t.sizeMultiplier)}var w=e.colSeparationType==="CD"?Ve({number:3,unit:"ex"},t):12*f,x=3*f,$=e.arraystretch*w,A=.7*$,L=.3*$,g=0;function B(Dn){for(var On=0;On<Dn.length;++On)On>0&&(g+=.25),l.push({pos:g,isDashed:Dn[On]})}for(B(r[0]),n=0;n<e.body.length;++n){var z=e.body[n],_=A,F=L;i<z.length&&(i=z.length);var K=new Array(z.length);for(s=0;s<z.length;++s){var k=Se(z[s],t);F<k.depth&&(F=k.depth),_<k.height&&(_=k.height),K[s]=k}var j=e.rowGaps[n],O=0;j&&(O=Ve(j,t),O>0&&(O+=L,F<O&&(F=O),O=0)),e.addJot&&(F+=x),K.height=_,K.depth=F,g+=_,K.pos=g,g+=F+O,o[n]=K,B(r[n+1])}var C=g/2+t.fontMetrics().axisHeight,W=e.cols||[],R=[],E,V,q=[];if(e.tags&&e.tags.some(Dn=>Dn))for(n=0;n<a;++n){var N=o[n],Z=N.pos-C,J=e.tags[n],v=void 0;J===!0?v=U.makeSpan(["eqn-num"],[],t):J===!1?v=U.makeSpan([],[],t):v=U.makeSpan([],Je(J,t,!0),t),v.depth=N.depth,v.height=N.height,q.push({type:"elem",elem:v,shift:Z})}for(s=0,V=0;s<i||V<W.length;++s,++V){for(var Y=W[V]||{},Q=!0;Y.type==="separator";){if(Q||(E=U.makeSpan(["arraycolsep"],[]),E.style.width=ie(t.fontMetrics().doubleRuleSep),R.push(E)),Y.separator==="|"||Y.separator===":"){var Ae=Y.separator==="|"?"solid":"dashed",Ce=U.makeSpan(["vertical-separator"],[],t);Ce.style.height=ie(g),Ce.style.borderRightWidth=ie(h),Ce.style.borderRightStyle=Ae,Ce.style.margin="0 "+ie(-h/2);var Ye=g-C;Ye&&(Ce.style.verticalAlign=ie(-Ye)),R.push(Ce)}else throw new ae("Invalid separator type: "+Y.separator);V++,Y=W[V]||{},Q=!1}if(!(s>=i)){var Ne=void 0;(s>0||e.hskipBeforeAndAfter)&&(Ne=pe.deflt(Y.pregap,d),Ne!==0&&(E=U.makeSpan(["arraycolsep"],[]),E.style.width=ie(Ne),R.push(E)));var wt=[];for(n=0;n<a;++n){var yt=o[n],bt=yt[s];if(bt){var Jt=yt.pos-C;bt.depth=yt.depth,bt.height=yt.height,wt.push({type:"elem",elem:bt,shift:Jt})}}wt=U.makeVList({positionType:"individualShift",children:wt},t),wt=U.makeSpan(["col-align-"+(Y.align||"c")],[wt]),R.push(wt),(s<i-1||e.hskipBeforeAndAfter)&&(Ne=pe.deflt(Y.postgap,d),Ne!==0&&(E=U.makeSpan(["arraycolsep"],[]),E.style.width=ie(Ne),R.push(E)))}}if(o=U.makeSpan(["mtable"],R),l.length>0){for(var Tn=U.makeLineSpan("hline",t,h),st=U.makeLineSpan("hdashline",t,h),vt=[{type:"elem",elem:o,shift:0}];l.length>0;){var Es=l.pop(),Ws=Es.pos-C;Es.isDashed?vt.push({type:"elem",elem:st,shift:Ws}):vt.push({type:"elem",elem:Tn,shift:Ws})}o=U.makeVList({positionType:"individualShift",children:vt},t)}if(q.length===0)return U.makeSpan(["mord"],[o],t);var In=U.makeVList({positionType:"individualShift",children:q},t);return In=U.makeSpan(["tag"],[In],t),U.makeFragment([o,In])},yh={c:"center ",l:"left ",r:"right "},Gt=function(e,t){for(var n=[],s=new ne.MathNode("mtd",[],["mtr-glue"]),a=new ne.MathNode("mtd",[],["mml-eqn-num"]),r=0;r<e.body.length;r++){for(var i=e.body[r],o=[],l=0;l<i.length;l++)o.push(new ne.MathNode("mtd",[Be(i[l],t)]));e.tags&&e.tags[r]&&(o.unshift(s),o.push(s),e.leqno?o.unshift(a):o.push(a)),n.push(new ne.MathNode("mtr",o))}var h=new ne.MathNode("mtable",n),f=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);h.setAttribute("rowspacing",ie(f));var d="",m="";if(e.cols&&e.cols.length>0){var w=e.cols,x="",$=!1,A=0,L=w.length;w[0].type==="separator"&&(d+="top ",A=1),w[w.length-1].type==="separator"&&(d+="bottom ",L-=1);for(var g=A;g<L;g++)w[g].type==="align"?(m+=yh[w[g].align],$&&(x+="none "),$=!0):w[g].type==="separator"&&$&&(x+=w[g].separator==="|"?"solid ":"dashed ",$=!1);h.setAttribute("columnalign",m.trim()),/[sd]/.test(x)&&h.setAttribute("columnlines",x.trim())}if(e.colSeparationType==="align"){for(var B=e.cols||[],z="",_=1;_<B.length;_++)z+=_%2?"0em ":"1em ";h.setAttribute("columnspacing",z.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?h.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?h.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?h.setAttribute("columnspacing","0.5em"):h.setAttribute("columnspacing","1em");var F="",K=e.hLinesBeforeRow;d+=K[0].length>0?"left ":"",d+=K[K.length-1].length>0?"right ":"";for(var k=1;k<K.length-1;k++)F+=K[k].length===0?"none ":K[k][0]?"dashed ":"solid ";return/[sd]/.test(F)&&h.setAttribute("rowlines",F.trim()),d!==""&&(h=new ne.MathNode("menclose",[h]),h.setAttribute("notation",d.trim())),e.arraystretch&&e.arraystretch<1&&(h=new ne.MathNode("mstyle",[h]),h.setAttribute("scriptlevel","1")),h},Bo=function(e,t){e.envName.indexOf("ed")===-1&&aa(e);var n=[],s=e.envName.indexOf("at")>-1?"alignat":"align",a=e.envName==="split",r=kn(e.parser,{cols:n,addJot:!0,autoTag:a?void 0:kr(e.envName),emptySingleRow:!0,colSeparationType:s,maxNumCols:a?2:void 0,leqno:e.parser.settings.leqno},"display"),i,o=0,l={type:"ordgroup",mode:e.mode,body:[]};if(t[0]&&t[0].type==="ordgroup"){for(var h="",f=0;f<t[0].body.length;f++){var d=ve(t[0].body[f],"textord");h+=d.text}i=Number(h),o=i*2}var m=!o;r.body.forEach(function(A){for(var L=1;L<A.length;L+=2){var g=ve(A[L],"styling"),B=ve(g.body[0],"ordgroup");B.body.unshift(l)}if(m)o<A.length&&(o=A.length);else{var z=A.length/2;if(i<z)throw new ae("Too many math in a row: "+("expected "+i+", but got "+z),A[0])}});for(var w=0;w<o;++w){var x="r",$=0;w%2===1?x="l":w>0&&m&&($=1),n[w]={type:"align",align:x,pregap:$,postgap:0}}return r.colSeparationType=m?"align":"alignat",r};jt({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var n=ta(t[0]),s=n?[t[0]]:ve(t[0],"ordgroup").body,a=s.map(function(i){var o=gr(i),l=o.text;if("lcr".indexOf(l)!==-1)return{type:"align",align:l};if(l==="|")return{type:"separator",separator:"|"};if(l===":")return{type:"separator",separator:":"};throw new ae("Unknown column alignment: "+l,i)}),r={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return kn(e.parser,r,xr(e.envName))},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],n="c",s={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),n=a.fetch().text,"lcr".indexOf(n)===-1)throw new ae("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),s.cols=[{type:"align",align:n}]}}var r=kn(e.parser,s,xr(e.envName)),i=Math.max(0,...r.body.map(o=>o.length));return r.cols=new Array(i).fill({type:"align",align:n}),t?{type:"leftright",mode:e.mode,body:[r],left:t[0],right:t[1],rightColor:void 0}:r},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},n=kn(e.parser,t,"script");return n.colSeparationType="small",n},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var n=ta(t[0]),s=n?[t[0]]:ve(t[0],"ordgroup").body,a=s.map(function(i){var o=gr(i),l=o.text;if("lc".indexOf(l)!==-1)return{type:"align",align:l};throw new ae("Unknown column alignment: "+l,i)});if(a.length>1)throw new ae("{subarray} can contain only one column");var r={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5};if(r=kn(e.parser,r,"script"),r.body.length>0&&r.body[0].length>1)throw new ae("{subarray} can contain only one column");return r},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=kn(e.parser,t,xr(e.envName));return{type:"leftright",mode:e.mode,body:[n],left:e.envName.indexOf("r")>-1?".":"\\{",right:e.envName.indexOf("r")>-1?"\\}":".",rightColor:void 0}},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:Bo,htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){pe.contains(["gather","gather*"],e.envName)&&aa(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:kr(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return kn(e.parser,t,"display")},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:Bo,htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){aa(e);var t={autoTag:kr(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return kn(e.parser,t,"display")},htmlBuilder:Vt,mathmlBuilder:Gt});jt({type:"array",names:["CD"],props:{numArgs:0},handler(e){return aa(e),ah(e.parser)},htmlBuilder:Vt,mathmlBuilder:Gt});b("\\nonumber","\\gdef\\@eqnsw{0}");b("\\notag","\\nonumber");oe({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new ae(e.funcName+" valid only within array environment")}});var qi=Wo;oe({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];if(a.type!=="ordgroup")throw new ae("Invalid environment name",a);for(var r="",i=0;i<a.body.length;++i)r+=ve(a.body[i],"textord").text;if(s==="\\begin"){if(!qi.hasOwnProperty(r))throw new ae("No such environment: "+r,a);var o=qi[r],{args:l,optArgs:h}=n.parseArguments("\\begin{"+r+"}",o),f={mode:n.mode,envName:r,parser:n},d=o.handler(f,l,h);n.expect("\\end",!1);var m=n.nextToken,w=ve(n.parseFunction(),"environment");if(w.name!==r)throw new ae("Mismatch: \\begin{"+r+"} matched by \\end{"+w.name+"}",m);return d}return{type:"environment",mode:n.mode,name:r,nameGroup:a}}});var Ho=(e,t)=>{var n=e.font,s=t.withFont(n);return Se(e.body,s)},No=(e,t)=>{var n=e.font,s=t.withFont(n);return Be(e.body,s)},Bi={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak","\\bm":"\\boldsymbol"};oe({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=Js(t[0]),r=s;return r in Bi&&(r=Bi[r]),{type:"font",mode:n.mode,font:r.slice(1),body:a}},htmlBuilder:Ho,mathmlBuilder:No});oe({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:n}=e,s=t[0],a=pe.isCharacterBox(s);return{type:"mclass",mode:n.mode,mclass:na(s),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:s}],isCharacterBox:a}}});oe({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,breakOnTokenText:a}=e,{mode:r}=n,i=n.parseExpression(!0,a),o="math"+s.slice(1);return{type:"font",mode:r,font:o,body:{type:"ordgroup",mode:n.mode,body:i}}},htmlBuilder:Ho,mathmlBuilder:No});var Po=(e,t)=>{var n=t;return e==="display"?n=n.id>=fe.SCRIPT.id?n.text():fe.DISPLAY:e==="text"&&n.size===fe.DISPLAY.size?n=fe.TEXT:e==="script"?n=fe.SCRIPT:e==="scriptscript"&&(n=fe.SCRIPTSCRIPT),n},Cr=(e,t)=>{var n=Po(e.size,t.style),s=n.fracNum(),a=n.fracDen(),r;r=t.havingStyle(s);var i=Se(e.numer,r,t);if(e.continued){var o=8.5/t.fontMetrics().ptPerEm,l=3.5/t.fontMetrics().ptPerEm;i.height=i.height<o?o:i.height,i.depth=i.depth<l?l:i.depth}r=t.havingStyle(a);var h=Se(e.denom,r,t),f,d,m;e.hasBarLine?(e.barSize?(d=Ve(e.barSize,t),f=U.makeLineSpan("frac-line",t,d)):f=U.makeLineSpan("frac-line",t),d=f.height,m=f.height):(f=null,d=0,m=t.fontMetrics().defaultRuleThickness);var w,x,$;n.size===fe.DISPLAY.size||e.size==="display"?(w=t.fontMetrics().num1,d>0?x=3*m:x=7*m,$=t.fontMetrics().denom1):(d>0?(w=t.fontMetrics().num2,x=m):(w=t.fontMetrics().num3,x=3*m),$=t.fontMetrics().denom2);var A;if(f){var L=t.fontMetrics().axisHeight;w-i.depth-(L+.5*d)<x&&(w+=x-(w-i.depth-(L+.5*d))),L-.5*d-(h.height-$)<x&&($+=x-(L-.5*d-(h.height-$)));var g=-(L-.5*d);A=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:h,shift:$},{type:"elem",elem:f,shift:g},{type:"elem",elem:i,shift:-w}]},t)}else{var B=w-i.depth-(h.height-$);B<x&&(w+=.5*(x-B),$+=.5*(x-B)),A=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:h,shift:$},{type:"elem",elem:i,shift:-w}]},t)}r=t.havingStyle(n),A.height*=r.sizeMultiplier/t.sizeMultiplier,A.depth*=r.sizeMultiplier/t.sizeMultiplier;var z;n.size===fe.DISPLAY.size?z=t.fontMetrics().delim1:n.size===fe.SCRIPTSCRIPT.size?z=t.havingStyle(fe.SCRIPT).fontMetrics().delim2:z=t.fontMetrics().delim2;var _,F;return e.leftDelim==null?_=ws(t,["mopen"]):_=an.customSizedDelim(e.leftDelim,z,!0,t.havingStyle(n),e.mode,["mopen"]),e.continued?F=U.makeSpan([]):e.rightDelim==null?F=ws(t,["mclose"]):F=an.customSizedDelim(e.rightDelim,z,!0,t.havingStyle(n),e.mode,["mclose"]),U.makeSpan(["mord"].concat(r.sizingClasses(t)),[_,U.makeSpan(["mfrac"],[A]),F],t)},Ar=(e,t)=>{var n=new ne.MathNode("mfrac",[Be(e.numer,t),Be(e.denom,t)]);if(!e.hasBarLine)n.setAttribute("linethickness","0px");else if(e.barSize){var s=Ve(e.barSize,t);n.setAttribute("linethickness",ie(s))}var a=Po(e.size,t.style);if(a.size!==t.style.size){n=new ne.MathNode("mstyle",[n]);var r=a.size===fe.DISPLAY.size?"true":"false";n.setAttribute("displaystyle",r),n.setAttribute("scriptlevel","0")}if(e.leftDelim!=null||e.rightDelim!=null){var i=[];if(e.leftDelim!=null){var o=new ne.MathNode("mo",[new ne.TextNode(e.leftDelim.replace("\\",""))]);o.setAttribute("fence","true"),i.push(o)}if(i.push(n),e.rightDelim!=null){var l=new ne.MathNode("mo",[new ne.TextNode(e.rightDelim.replace("\\",""))]);l.setAttribute("fence","true"),i.push(l)}return mr(i)}return n};oe({type:"genfrac",names:["\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=t[1],i,o=null,l=null,h="auto";switch(s){case"\\dfrac":case"\\frac":case"\\tfrac":i=!0;break;case"\\\\atopfrac":i=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":i=!1,o="(",l=")";break;case"\\\\bracefrac":i=!1,o="\\{",l="\\}";break;case"\\\\brackfrac":i=!1,o="[",l="]";break;default:throw new Error("Unrecognized genfrac command")}switch(s){case"\\dfrac":case"\\dbinom":h="display";break;case"\\tfrac":case"\\tbinom":h="text";break}return{type:"genfrac",mode:n.mode,continued:!1,numer:a,denom:r,hasBarLine:i,leftDelim:o,rightDelim:l,size:h,barSize:null}},htmlBuilder:Cr,mathmlBuilder:Ar});oe({type:"genfrac",names:["\\cfrac"],props:{numArgs:2},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=t[1];return{type:"genfrac",mode:n.mode,continued:!0,numer:a,denom:r,hasBarLine:!0,leftDelim:null,rightDelim:null,size:"display",barSize:null}}});oe({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:n,token:s}=e,a;switch(n){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:s}}});var Hi=["display","text","script","scriptscript"],Ni=function(e){var t=null;return e.length>0&&(t=e,t=t==="."?null:t),t};oe({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:n}=e,s=t[4],a=t[5],r=Js(t[0]),i=r.type==="atom"&&r.family==="open"?Ni(r.text):null,o=Js(t[1]),l=o.type==="atom"&&o.family==="close"?Ni(o.text):null,h=ve(t[2],"size"),f,d=null;h.isBlank?f=!0:(d=h.value,f=d.number>0);var m="auto",w=t[3];if(w.type==="ordgroup"){if(w.body.length>0){var x=ve(w.body[0],"textord");m=Hi[Number(x.text)]}}else w=ve(w,"textord"),m=Hi[Number(w.text)];return{type:"genfrac",mode:n.mode,numer:s,denom:a,continued:!1,hasBarLine:f,barSize:d,leftDelim:i,rightDelim:l,size:m}},htmlBuilder:Cr,mathmlBuilder:Ar});oe({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:n,funcName:s,token:a}=e;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:ve(t[0],"size").value,token:a}}});oe({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],r=Xc(ve(t[1],"infix").size),i=t[2],o=r.number>0;return{type:"genfrac",mode:n.mode,numer:a,denom:i,continued:!1,hasBarLine:o,barSize:r,leftDelim:null,rightDelim:null,size:"auto"}},htmlBuilder:Cr,mathmlBuilder:Ar});var Ro=(e,t)=>{var n=t.style,s,a;e.type==="supsub"?(s=e.sup?Se(e.sup,t.havingStyle(n.sup()),t):Se(e.sub,t.havingStyle(n.sub()),t),a=ve(e.base,"horizBrace")):a=ve(e,"horizBrace");var r=Se(a.base,t.havingBaseStyle(fe.DISPLAY)),i=ln.svgSpan(a,t),o;if(a.isOver?(o=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:.1},{type:"elem",elem:i}]},t),o.children[0].children[0].children[1].classes.push("svg-align")):(o=U.makeVList({positionType:"bottom",positionData:r.depth+.1+i.height,children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:r}]},t),o.children[0].children[0].children[0].classes.push("svg-align")),s){var l=U.makeSpan(["mord",a.isOver?"mover":"munder"],[o],t);a.isOver?o=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:l},{type:"kern",size:.2},{type:"elem",elem:s}]},t):o=U.makeVList({positionType:"bottom",positionData:l.depth+.2+s.height+s.depth,children:[{type:"elem",elem:s},{type:"kern",size:.2},{type:"elem",elem:l}]},t)}return U.makeSpan(["mord",a.isOver?"mover":"munder"],[o],t)},bh=(e,t)=>{var n=ln.mathMLnode(e.label);return new ne.MathNode(e.isOver?"mover":"munder",[Be(e.base,t),n])};oe({type:"horizBrace",names:["\\overbrace","\\underbrace"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"horizBrace",mode:n.mode,label:s,isOver:/^\\over/.test(s),base:t[0]}},htmlBuilder:Ro,mathmlBuilder:bh});oe({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[1],a=ve(t[0],"url").url;return n.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:n.mode,href:a,body:Ue(s)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var n=Je(e.body,t,!1);return U.makeAnchor(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=vn(e.body,t);return n instanceof Ct||(n=new Ct("mrow",[n])),n.setAttribute("href",e.href),n}});oe({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=ve(t[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:s}))return n.formatUnsupportedCmd("\\url");for(var a=[],r=0;r<s.length;r++){var i=s[r];i==="~"&&(i="\\textasciitilde"),a.push({type:"textord",mode:"text",text:i})}var o={type:"text",mode:n.mode,font:"\\texttt",body:a};return{type:"href",mode:n.mode,href:s,body:Ue(o)}}});oe({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:n}=e;return{type:"hbox",mode:n.mode,body:Ue(t[0])}},htmlBuilder(e,t){var n=Je(e.body,t,!1);return U.makeFragment(n)},mathmlBuilder(e,t){return new ne.MathNode("mrow",ft(e.body,t))}});oe({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,token:a}=e,r=ve(t[0],"raw").string,i=t[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var o,l={};switch(s){case"\\htmlClass":l.class=r,o={command:"\\htmlClass",class:r};break;case"\\htmlId":l.id=r,o={command:"\\htmlId",id:r};break;case"\\htmlStyle":l.style=r,o={command:"\\htmlStyle",style:r};break;case"\\htmlData":{for(var h=r.split(","),f=0;f<h.length;f++){var d=h[f].split("=");if(d.length!==2)throw new ae("Error parsing key-value for \\htmlData");l["data-"+d[0].trim()]=d[1].trim()}o={command:"\\htmlData",attributes:l};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(o)?{type:"html",mode:n.mode,attributes:l,body:Ue(i)}:n.formatUnsupportedCmd(s)},htmlBuilder:(e,t)=>{var n=Je(e.body,t,!1),s=["enclosing"];e.attributes.class&&s.push(...e.attributes.class.trim().split(/\s+/));var a=U.makeSpan(s,n,t);for(var r in e.attributes)r!=="class"&&e.attributes.hasOwnProperty(r)&&a.setAttribute(r,e.attributes[r]);return a},mathmlBuilder:(e,t)=>vn(e.body,t)});oe({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"htmlmathml",mode:n.mode,html:Ue(t[0]),mathml:Ue(t[1])}},htmlBuilder:(e,t)=>{var n=Je(e.html,t,!1);return U.makeFragment(n)},mathmlBuilder:(e,t)=>vn(e.mathml,t)});var Ka=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new ae("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(t[1]+t[2]),unit:t[3]};if(!to(n))throw new ae("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};oe({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,n)=>{var{parser:s}=e,a={number:0,unit:"em"},r={number:.9,unit:"em"},i={number:0,unit:"em"},o="";if(n[0])for(var l=ve(n[0],"raw").string,h=l.split(","),f=0;f<h.length;f++){var d=h[f].split("=");if(d.length===2){var m=d[1].trim();switch(d[0].trim()){case"alt":o=m;break;case"width":a=Ka(m);break;case"height":r=Ka(m);break;case"totalheight":i=Ka(m);break;default:throw new ae("Invalid key: '"+d[0]+"' in \\includegraphics.")}}}var w=ve(t[0],"url").url;return o===""&&(o=w,o=o.replace(/^.*[\\/]/,""),o=o.substring(0,o.lastIndexOf("."))),s.settings.isTrusted({command:"\\includegraphics",url:w})?{type:"includegraphics",mode:s.mode,alt:o,width:a,height:r,totalheight:i,src:w}:s.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var n=Ve(e.height,t),s=0;e.totalheight.number>0&&(s=Ve(e.totalheight,t)-n);var a=0;e.width.number>0&&(a=Ve(e.width,t));var r={height:ie(n+s)};a>0&&(r.width=ie(a)),s>0&&(r.verticalAlign=ie(-s));var i=new b0(e.src,e.alt,r);return i.height=n,i.depth=s,i},mathmlBuilder:(e,t)=>{var n=new ne.MathNode("mglyph",[]);n.setAttribute("alt",e.alt);var s=Ve(e.height,t),a=0;if(e.totalheight.number>0&&(a=Ve(e.totalheight,t)-s,n.setAttribute("valign",ie(-a))),n.setAttribute("height",ie(s+a)),e.width.number>0){var r=Ve(e.width,t);n.setAttribute("width",ie(r))}return n.setAttribute("src",e.src),n}});oe({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=ve(t[0],"size");if(n.settings.strict){var r=s[1]==="m",i=a.value.unit==="mu";r?(i||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" supports only mu units, "+("not "+a.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" works only in math mode")):i&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:a.value}},htmlBuilder(e,t){return U.makeGlue(e.dimension,t)},mathmlBuilder(e,t){var n=Ve(e.dimension,t);return new ne.SpaceNode(n)}});oe({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"lap",mode:n.mode,alignment:s.slice(5),body:a}},htmlBuilder:(e,t)=>{var n;e.alignment==="clap"?(n=U.makeSpan([],[Se(e.body,t)]),n=U.makeSpan(["inner"],[n],t)):n=U.makeSpan(["inner"],[Se(e.body,t)]);var s=U.makeSpan(["fix"],[]),a=U.makeSpan([e.alignment],[n,s],t),r=U.makeSpan(["strut"]);return r.style.height=ie(a.height+a.depth),a.depth&&(r.style.verticalAlign=ie(-a.depth)),a.children.unshift(r),a=U.makeSpan(["thinbox"],[a],t),U.makeSpan(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var n=new ne.MathNode("mpadded",[Be(e.body,t)]);if(e.alignment!=="rlap"){var s=e.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",s+"width")}return n.setAttribute("width","0px"),n}});oe({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:n,parser:s}=e,a=s.mode;s.switchMode("math");var r=n==="\\("?"\\)":"$",i=s.parseExpression(!1,r);return s.expect(r),s.switchMode(a),{type:"styling",mode:s.mode,style:"text",body:i}}});oe({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new ae("Mismatched "+e.funcName)}});var Pi=(e,t)=>{switch(t.style.size){case fe.DISPLAY.size:return e.display;case fe.TEXT.size:return e.text;case fe.SCRIPT.size:return e.script;case fe.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};oe({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"mathchoice",mode:n.mode,display:Ue(t[0]),text:Ue(t[1]),script:Ue(t[2]),scriptscript:Ue(t[3])}},htmlBuilder:(e,t)=>{var n=Pi(e,t),s=Je(n,t,!1);return U.makeFragment(s)},mathmlBuilder:(e,t)=>{var n=Pi(e,t);return vn(n,t)}});var Io=(e,t,n,s,a,r,i)=>{e=U.makeSpan([],[e]);var o=n&&pe.isCharacterBox(n),l,h;if(t){var f=Se(t,s.havingStyle(a.sup()),s);h={elem:f,kern:Math.max(s.fontMetrics().bigOpSpacing1,s.fontMetrics().bigOpSpacing3-f.depth)}}if(n){var d=Se(n,s.havingStyle(a.sub()),s);l={elem:d,kern:Math.max(s.fontMetrics().bigOpSpacing2,s.fontMetrics().bigOpSpacing4-d.height)}}var m;if(h&&l){var w=s.fontMetrics().bigOpSpacing5+l.elem.height+l.elem.depth+l.kern+e.depth+i;m=U.makeVList({positionType:"bottom",positionData:w,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:ie(-r)},{type:"kern",size:l.kern},{type:"elem",elem:e},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:ie(r)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else if(l){var x=e.height-i;m=U.makeVList({positionType:"top",positionData:x,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:ie(-r)},{type:"kern",size:l.kern},{type:"elem",elem:e}]},s)}else if(h){var $=e.depth+i;m=U.makeVList({positionType:"bottom",positionData:$,children:[{type:"elem",elem:e},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:ie(r)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else return e;var A=[m];if(l&&r!==0&&!o){var L=U.makeSpan(["mspace"],[],s);L.style.marginRight=ie(r),A.unshift(L)}return U.makeSpan(["mop","op-limits"],A,s)},Do=["\\smallint"],Yn=(e,t)=>{var n,s,a=!1,r;e.type==="supsub"?(n=e.sup,s=e.sub,r=ve(e.base,"op"),a=!0):r=ve(e,"op");var i=t.style,o=!1;i.size===fe.DISPLAY.size&&r.symbol&&!pe.contains(Do,r.name)&&(o=!0);var l;if(r.symbol){var h=o?"Size2-Regular":"Size1-Regular",f="";if((r.name==="\\oiint"||r.name==="\\oiiint")&&(f=r.name.slice(1),r.name=f==="oiint"?"\\iint":"\\iiint"),l=U.makeSymbol(r.name,h,"math",t,["mop","op-symbol",o?"large-op":"small-op"]),f.length>0){var d=l.italic,m=U.staticSvg(f+"Size"+(o?"2":"1"),t);l=U.makeVList({positionType:"individualShift",children:[{type:"elem",elem:l,shift:0},{type:"elem",elem:m,shift:o?.08:0}]},t),r.name="\\"+f,l.classes.unshift("mop"),l.italic=d}}else if(r.body){var w=Je(r.body,t,!0);w.length===1&&w[0]instanceof Et?(l=w[0],l.classes[0]="mop"):l=U.makeSpan(["mop"],w,t)}else{for(var x=[],$=1;$<r.name.length;$++)x.push(U.mathsym(r.name[$],r.mode,t));l=U.makeSpan(["mop"],x,t)}var A=0,L=0;return(l instanceof Et||r.name==="\\oiint"||r.name==="\\oiiint")&&!r.suppressBaseShift&&(A=(l.height-l.depth)/2-t.fontMetrics().axisHeight,L=l.italic),a?Io(l,n,s,t,i,L,A):(A&&(l.style.position="relative",l.style.top=ie(A)),l)},vs=(e,t)=>{var n;if(e.symbol)n=new Ct("mo",[Wt(e.name,e.mode)]),pe.contains(Do,e.name)&&n.setAttribute("largeop","false");else if(e.body)n=new Ct("mo",ft(e.body,t));else{n=new Ct("mi",[new zt(e.name.slice(1))]);var s=new Ct("mo",[Wt("\u2061","text")]);e.parentIsSupSub?n=new Ct("mrow",[n,s]):n=po([n,s])}return n},vh={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};oe({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=s;return a.length===1&&(a=vh[a]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Yn,mathmlBuilder:vs});oe({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:Ue(s)}},htmlBuilder:Yn,mathmlBuilder:vs});var kh={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};oe({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Yn,mathmlBuilder:vs});oe({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Yn,mathmlBuilder:vs});oe({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e,s=n;return s.length===1&&(s=kh[s]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:s}},htmlBuilder:Yn,mathmlBuilder:vs});var Oo=(e,t)=>{var n,s,a=!1,r;e.type==="supsub"?(n=e.sup,s=e.sub,r=ve(e.base,"operatorname"),a=!0):r=ve(e,"operatorname");var i;if(r.body.length>0){for(var o=r.body.map(d=>{var m=d.text;return typeof m=="string"?{type:"textord",mode:d.mode,text:m}:d}),l=Je(o,t.withFont("mathrm"),!0),h=0;h<l.length;h++){var f=l[h];f instanceof Et&&(f.text=f.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}i=U.makeSpan(["mop"],l,t)}else i=U.makeSpan(["mop"],[],t);return a?Io(i,n,s,t,t.style,0,0):i},xh=(e,t)=>{for(var n=ft(e.body,t.withFont("mathrm")),s=!0,a=0;a<n.length;a++){var r=n[a];if(!(r instanceof ne.SpaceNode))if(r instanceof ne.MathNode)switch(r.type){case"mi":case"mn":case"ms":case"mspace":case"mtext":break;case"mo":{var i=r.children[0];r.children.length===1&&i instanceof ne.TextNode?i.text=i.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):s=!1;break}default:s=!1}else s=!1}if(s){var o=n.map(f=>f.toText()).join("");n=[new ne.TextNode(o)]}var l=new ne.MathNode("mi",n);l.setAttribute("mathvariant","normal");var h=new ne.MathNode("mo",[Wt("\u2061","text")]);return e.parentIsSupSub?new ne.MathNode("mrow",[l,h]):ne.newDocumentFragment([l,h])};oe({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"operatorname",mode:n.mode,body:Ue(a),alwaysHandleSupSub:s==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:Oo,mathmlBuilder:xh});b("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");Wn({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?U.makeFragment(Je(e.body,t,!1)):U.makeSpan(["mord"],Je(e.body,t,!0),t)},mathmlBuilder(e,t){return vn(e.body,t,!0)}});oe({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:n}=e,s=t[0];return{type:"overline",mode:n.mode,body:s}},htmlBuilder(e,t){var n=Se(e.body,t.havingCrampedStyle()),s=U.makeLineSpan("overline-line",t),a=t.fontMetrics().defaultRuleThickness,r=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:s},{type:"kern",size:a}]},t);return U.makeSpan(["mord","overline"],[r],t)},mathmlBuilder(e,t){var n=new ne.MathNode("mo",[new ne.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new ne.MathNode("mover",[Be(e.body,t),n]);return s.setAttribute("accent","true"),s}});oe({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"phantom",mode:n.mode,body:Ue(s)}},htmlBuilder:(e,t)=>{var n=Je(e.body,t.withPhantom(),!1);return U.makeFragment(n)},mathmlBuilder:(e,t)=>{var n=ft(e.body,t);return new ne.MathNode("mphantom",n)}});oe({type:"hphantom",names:["\\hphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"hphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=U.makeSpan([],[Se(e.body,t.withPhantom())]);if(n.height=0,n.depth=0,n.children)for(var s=0;s<n.children.length;s++)n.children[s].height=0,n.children[s].depth=0;return n=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t),U.makeSpan(["mord"],[n],t)},mathmlBuilder:(e,t)=>{var n=ft(Ue(e.body),t),s=new ne.MathNode("mphantom",n),a=new ne.MathNode("mpadded",[s]);return a.setAttribute("height","0px"),a.setAttribute("depth","0px"),a}});oe({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"vphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=U.makeSpan(["inner"],[Se(e.body,t.withPhantom())]),s=U.makeSpan(["fix"],[]);return U.makeSpan(["mord","rlap"],[n,s],t)},mathmlBuilder:(e,t)=>{var n=ft(Ue(e.body),t),s=new ne.MathNode("mphantom",n),a=new ne.MathNode("mpadded",[s]);return a.setAttribute("width","0px"),a}});oe({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e,s=ve(t[0],"size").value,a=t[1];return{type:"raisebox",mode:n.mode,dy:s,body:a}},htmlBuilder(e,t){var n=Se(e.body,t),s=Ve(e.dy,t);return U.makeVList({positionType:"shift",positionData:-s,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){var n=new ne.MathNode("mpadded",[Be(e.body,t)]),s=e.dy.number+e.dy.unit;return n.setAttribute("voffset",s),n}});oe({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});oe({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,n){var{parser:s}=e,a=n[0],r=ve(t[0],"size"),i=ve(t[1],"size");return{type:"rule",mode:s.mode,shift:a&&ve(a,"size").value,width:r.value,height:i.value}},htmlBuilder(e,t){var n=U.makeSpan(["mord","rule"],[],t),s=Ve(e.width,t),a=Ve(e.height,t),r=e.shift?Ve(e.shift,t):0;return n.style.borderRightWidth=ie(s),n.style.borderTopWidth=ie(a),n.style.bottom=ie(r),n.width=s,n.height=a+r,n.depth=-r,n.maxFontSize=a*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=Ve(e.width,t),s=Ve(e.height,t),a=e.shift?Ve(e.shift,t):0,r=t.color&&t.getColor()||"black",i=new ne.MathNode("mspace");i.setAttribute("mathbackground",r),i.setAttribute("width",ie(n)),i.setAttribute("height",ie(s));var o=new ne.MathNode("mpadded",[i]);return a>=0?o.setAttribute("height",ie(a)):(o.setAttribute("height",ie(a)),o.setAttribute("depth",ie(-a))),o.setAttribute("voffset",ie(a)),o}});function zo(e,t,n){for(var s=Je(e,t,!1),a=t.sizeMultiplier/n.sizeMultiplier,r=0;r<s.length;r++){var i=s[r].classes.indexOf("sizing");i<0?Array.prototype.push.apply(s[r].classes,t.sizingClasses(n)):s[r].classes[i+1]==="reset-size"+t.size&&(s[r].classes[i+1]="reset-size"+n.size),s[r].height*=a,s[r].depth*=a}return U.makeFragment(s)}var Ri=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Ch=(e,t)=>{var n=t.havingSize(e.size);return zo(e.body,n,t)};oe({type:"sizing",names:Ri,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:n,funcName:s,parser:a}=e,r=a.parseExpression(!1,n);return{type:"sizing",mode:a.mode,size:Ri.indexOf(s)+1,body:r}},htmlBuilder:Ch,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),s=ft(e.body,n),a=new ne.MathNode("mstyle",s);return a.setAttribute("mathsize",ie(n.sizeMultiplier)),a}});oe({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,n)=>{var{parser:s}=e,a=!1,r=!1,i=n[0]&&ve(n[0],"ordgroup");if(i)for(var o="",l=0;l<i.body.length;++l){var h=i.body[l];if(o=h.text,o==="t")a=!0;else if(o==="b")r=!0;else{a=!1,r=!1;break}}else a=!0,r=!0;var f=t[0];return{type:"smash",mode:s.mode,body:f,smashHeight:a,smashDepth:r}},htmlBuilder:(e,t)=>{var n=U.makeSpan([],[Se(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0,n.children))for(var s=0;s<n.children.length;s++)n.children[s].height=0;if(e.smashDepth&&(n.depth=0,n.children))for(var a=0;a<n.children.length;a++)n.children[a].depth=0;var r=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t);return U.makeSpan(["mord"],[r],t)},mathmlBuilder:(e,t)=>{var n=new ne.MathNode("mpadded",[Be(e.body,t)]);return e.smashHeight&&n.setAttribute("height","0px"),e.smashDepth&&n.setAttribute("depth","0px"),n}});oe({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s}=e,a=n[0],r=t[0];return{type:"sqrt",mode:s.mode,body:r,index:a}},htmlBuilder(e,t){var n=Se(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=U.wrapFragment(n,t);var s=t.fontMetrics(),a=s.defaultRuleThickness,r=a;t.style.id<fe.TEXT.id&&(r=t.fontMetrics().xHeight);var i=a+r/4,o=n.height+n.depth+i+a,{span:l,ruleWidth:h,advanceWidth:f}=an.sqrtImage(o,t),d=l.height-h;d>n.height+n.depth+i&&(i=(i+d-n.height-n.depth)/2);var m=l.height-n.height-i-h;n.style.paddingLeft=ie(f);var w=U.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+m)},{type:"elem",elem:l},{type:"kern",size:h}]},t);if(e.index){var x=t.havingStyle(fe.SCRIPTSCRIPT),$=Se(e.index,x,t),A=.6*(w.height-w.depth),L=U.makeVList({positionType:"shift",positionData:-A,children:[{type:"elem",elem:$}]},t),g=U.makeSpan(["root"],[L]);return U.makeSpan(["mord","sqrt"],[g,w],t)}else return U.makeSpan(["mord","sqrt"],[w],t)},mathmlBuilder(e,t){var{body:n,index:s}=e;return s?new ne.MathNode("mroot",[Be(n,t),Be(s,t)]):new ne.MathNode("msqrt",[Be(n,t)])}});var Ii={display:fe.DISPLAY,text:fe.TEXT,script:fe.SCRIPT,scriptscript:fe.SCRIPTSCRIPT};oe({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:n,funcName:s,parser:a}=e,r=a.parseExpression(!0,n),i=s.slice(1,s.length-5);return{type:"styling",mode:a.mode,style:i,body:r}},htmlBuilder(e,t){var n=Ii[e.style],s=t.havingStyle(n).withFont("");return zo(e.body,s,t)},mathmlBuilder(e,t){var n=Ii[e.style],s=t.havingStyle(n),a=ft(e.body,s),r=new ne.MathNode("mstyle",a),i={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},o=i[e.style];return r.setAttribute("scriptlevel",o[0]),r.setAttribute("displaystyle",o[1]),r}});var Ah=function(e,t){var n=e.base;if(n)if(n.type==="op"){var s=n.limits&&(t.style.size===fe.DISPLAY.size||n.alwaysHandleSupSub);return s?Yn:null}else if(n.type==="operatorname"){var a=n.alwaysHandleSupSub&&(t.style.size===fe.DISPLAY.size||n.limits);return a?Oo:null}else{if(n.type==="accent")return pe.isCharacterBox(n.base)?wr:null;if(n.type==="horizBrace"){var r=!e.sub;return r===n.isOver?Ro:null}else return null}else return null};Wn({type:"supsub",htmlBuilder(e,t){var n=Ah(e,t);if(n)return n(e,t);var{base:s,sup:a,sub:r}=e,i=Se(s,t),o,l,h=t.fontMetrics(),f=0,d=0,m=s&&pe.isCharacterBox(s);if(a){var w=t.havingStyle(t.style.sup());o=Se(a,w,t),m||(f=i.height-w.fontMetrics().supDrop*w.sizeMultiplier/t.sizeMultiplier)}if(r){var x=t.havingStyle(t.style.sub());l=Se(r,x,t),m||(d=i.depth+x.fontMetrics().subDrop*x.sizeMultiplier/t.sizeMultiplier)}var $;t.style===fe.DISPLAY?$=h.sup1:t.style.cramped?$=h.sup3:$=h.sup2;var A=t.sizeMultiplier,L=ie(.5/h.ptPerEm/A),g=null;if(l){var B=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");(i instanceof Et||B)&&(g=ie(-i.italic))}var z;if(o&&l){f=Math.max(f,$,o.depth+.25*h.xHeight),d=Math.max(d,h.sub2);var _=h.defaultRuleThickness,F=4*_;if(f-o.depth-(l.height-d)<F){d=F-(f-o.depth)+l.height;var K=.8*h.xHeight-(f-o.depth);K>0&&(f+=K,d-=K)}var k=[{type:"elem",elem:l,shift:d,marginRight:L,marginLeft:g},{type:"elem",elem:o,shift:-f,marginRight:L}];z=U.makeVList({positionType:"individualShift",children:k},t)}else if(l){d=Math.max(d,h.sub1,l.height-.8*h.xHeight);var j=[{type:"elem",elem:l,marginLeft:g,marginRight:L}];z=U.makeVList({positionType:"shift",positionData:d,children:j},t)}else if(o)f=Math.max(f,$,o.depth+.25*h.xHeight),z=U.makeVList({positionType:"shift",positionData:-f,children:[{type:"elem",elem:o,marginRight:L}]},t);else throw new Error("supsub must have either sup or sub.");var O=ar(i,"right")||"mord";return U.makeSpan([O],[i,U.makeSpan(["msupsub"],[z])],t)},mathmlBuilder(e,t){var n=!1,s,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(n=!0,s=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var r=[Be(e.base,t)];e.sub&&r.push(Be(e.sub,t)),e.sup&&r.push(Be(e.sup,t));var i;if(n)i=s?"mover":"munder";else if(e.sub)if(e.sup){var o=e.base;o&&o.type==="op"&&o.limits&&t.style===fe.DISPLAY||o&&o.type==="operatorname"&&o.alwaysHandleSupSub&&(t.style===fe.DISPLAY||o.limits)?i="munderover":i="msubsup"}else{var l=e.base;l&&l.type==="op"&&l.limits&&(t.style===fe.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||t.style===fe.DISPLAY)?i="munder":i="msub"}else{var h=e.base;h&&h.type==="op"&&h.limits&&(t.style===fe.DISPLAY||h.alwaysHandleSupSub)||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(h.limits||t.style===fe.DISPLAY)?i="mover":i="msup"}return new ne.MathNode(i,r)}});Wn({type:"atom",htmlBuilder(e,t){return U.mathsym(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var n=new ne.MathNode("mo",[Wt(e.text,e.mode)]);if(e.family==="bin"){var s=fr(e,t);s==="bold-italic"&&n.setAttribute("mathvariant",s)}else e.family==="punct"?n.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&n.setAttribute("stretchy","false");return n}});var Fo={mi:"italic",mn:"normal",mtext:"normal"};Wn({type:"mathord",htmlBuilder(e,t){return U.makeOrd(e,t,"mathord")},mathmlBuilder(e,t){var n=new ne.MathNode("mi",[Wt(e.text,e.mode,t)]),s=fr(e,t)||"italic";return s!==Fo[n.type]&&n.setAttribute("mathvariant",s),n}});Wn({type:"textord",htmlBuilder(e,t){return U.makeOrd(e,t,"textord")},mathmlBuilder(e,t){var n=Wt(e.text,e.mode,t),s=fr(e,t)||"normal",a;return e.mode==="text"?a=new ne.MathNode("mtext",[n]):/[0-9]/.test(e.text)?a=new ne.MathNode("mn",[n]):e.text==="\\prime"?a=new ne.MathNode("mo",[n]):a=new ne.MathNode("mi",[n]),s!==Fo[a.type]&&a.setAttribute("mathvariant",s),a}});var Za={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},Ja={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Wn({type:"spacing",htmlBuilder(e,t){if(Ja.hasOwnProperty(e.text)){var n=Ja[e.text].className||"";if(e.mode==="text"){var s=U.makeOrd(e,t,"textord");return s.classes.push(n),s}else return U.makeSpan(["mspace",n],[U.mathsym(e.text,e.mode,t)],t)}else{if(Za.hasOwnProperty(e.text))return U.makeSpan(["mspace",Za[e.text]],[],t);throw new ae('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var n;if(Ja.hasOwnProperty(e.text))n=new ne.MathNode("mtext",[new ne.TextNode("\xA0")]);else{if(Za.hasOwnProperty(e.text))return new ne.MathNode("mspace");throw new ae('Unknown type of space "'+e.text+'"')}return n}});var Di=()=>{var e=new ne.MathNode("mtd",[]);return e.setAttribute("width","50%"),e};Wn({type:"tag",mathmlBuilder(e,t){var n=new ne.MathNode("mtable",[new ne.MathNode("mtr",[Di(),new ne.MathNode("mtd",[vn(e.body,t)]),Di(),new ne.MathNode("mtd",[vn(e.tag,t)])])]);return n.setAttribute("width","100%"),n}});var Oi={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},zi={"\\textbf":"textbf","\\textmd":"textmd"},Sh={"\\textit":"textit","\\textup":"textup"},Fi=(e,t)=>{var n=e.font;if(n){if(Oi[n])return t.withTextFontFamily(Oi[n]);if(zi[n])return t.withTextFontWeight(zi[n]);if(n==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(Sh[n])};oe({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"text",mode:n.mode,body:Ue(a),font:s}},htmlBuilder(e,t){var n=Fi(e,t),s=Je(e.body,n,!0);return U.makeSpan(["mord","text"],s,n)},mathmlBuilder(e,t){var n=Fi(e,t);return vn(e.body,n)}});oe({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"underline",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=Se(e.body,t),s=U.makeLineSpan("underline-line",t),a=t.fontMetrics().defaultRuleThickness,r=U.makeVList({positionType:"top",positionData:n.height,children:[{type:"kern",size:a},{type:"elem",elem:s},{type:"kern",size:3*a},{type:"elem",elem:n}]},t);return U.makeSpan(["mord","underline"],[r],t)},mathmlBuilder(e,t){var n=new ne.MathNode("mo",[new ne.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new ne.MathNode("munder",[Be(e.body,t),n]);return s.setAttribute("accentunder","true"),s}});oe({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"vcenter",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=Se(e.body,t),s=t.fontMetrics().axisHeight,a=.5*(n.height-s-(n.depth+s));return U.makeVList({positionType:"shift",positionData:a,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){return new ne.MathNode("mpadded",[Be(e.body,t)],["vcenter"])}});oe({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,n){throw new ae("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var n=ji(e),s=[],a=t.havingStyle(t.style.text()),r=0;r<n.length;r++){var i=n[r];i==="~"&&(i="\\textasciitilde"),s.push(U.makeSymbol(i,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return U.makeSpan(["mord","text"].concat(a.sizingClasses(t)),U.tryCombineChars(s),a)},mathmlBuilder(e,t){var n=new ne.TextNode(ji(e)),s=new ne.MathNode("mtext",[n]);return s.setAttribute("mathvariant","monospace"),s}});var ji=e=>e.body.replace(/ /g,e.star?"\u2423":"\xA0"),wn=ho,jo=`[ \r
	]`,$h="\\\\[a-zA-Z@]+",Lh="\\\\[^\uD800-\uDFFF]",Th="("+$h+")"+jo+"*",Mh=`\\\\(
|[ \r	]+
?)[ \r	]*`,lr="[\u0300-\u036F]",Eh=new RegExp(lr+"+$"),Wh="("+jo+"+)|"+(Mh+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(lr+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(lr+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+Th)+("|"+Lh+")"),Vi=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(Wh,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new Ft("EOF",new Ht(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new ae("Unexpected character: '"+e[t]+"'",new Ft(e[t],new Ht(this,t,t+1)));var s=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[s]===14){var a=e.indexOf(`
`,this.tokenRegex.lastIndex);return a===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=a+1,this.lex()}return new Ft(s,new Ht(this,t,this.tokenRegex.lastIndex))}},qh=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new ae("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var t in e)e.hasOwnProperty(t)&&(e[t]==null?delete this.current[t]:this.current[t]=e[t])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var s=0;s<this.undefStack.length;s++)delete this.undefStack[s][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var a=this.undefStack[this.undefStack.length-1];a&&!a.hasOwnProperty(e)&&(a[e]=this.current[e])}t==null?delete this.current[e]:this.current[e]=t}},Bh=qo;b("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});b("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});b("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});b("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});b("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});b("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");b("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var Gi={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};b("\\char",function(e){var t=e.popToken(),n,s="";if(t.text==="'")n=8,t=e.popToken();else if(t.text==='"')n=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")s=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new ae("\\char` missing argument");s=t.text.charCodeAt(0)}else n=10;if(n){if(s=Gi[t.text],s==null||s>=n)throw new ae("Invalid base-"+n+" digit "+t.text);for(var a;(a=Gi[e.future().text])!=null&&a<n;)s*=n,s+=a,e.popToken()}return"\\@char{"+s+"}"});var Sr=(e,t,n,s)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new ae("\\newcommand's first argument must be a macro name");var r=a[0].text,i=e.isDefined(r);if(i&&!t)throw new ae("\\newcommand{"+r+"} attempting to redefine "+(r+"; use \\renewcommand"));if(!i&&!n)throw new ae("\\renewcommand{"+r+"} when command "+r+" does not yet exist; use \\newcommand");var o=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var l="",h=e.expandNextToken();h.text!=="]"&&h.text!=="EOF";)l+=h.text,h=e.expandNextToken();if(!l.match(/^\s*[0-9]+\s*$/))throw new ae("Invalid number of arguments: "+l);o=parseInt(l),a=e.consumeArg().tokens}return i&&s||e.macros.set(r,{tokens:a,numArgs:o}),""};b("\\newcommand",e=>Sr(e,!1,!0,!1));b("\\renewcommand",e=>Sr(e,!0,!1,!1));b("\\providecommand",e=>Sr(e,!0,!0,!0));b("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(n=>n.text).join("")),""});b("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(n=>n.text).join("")),""});b("\\show",e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),wn[n],Pe.math[n],Pe.text[n]),""});b("\\bgroup","{");b("\\egroup","}");b("~","\\nobreakspace");b("\\lq","`");b("\\rq","'");b("\\aa","\\r a");b("\\AA","\\r A");b("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");b("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");b("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");b("\u212C","\\mathscr{B}");b("\u2130","\\mathscr{E}");b("\u2131","\\mathscr{F}");b("\u210B","\\mathscr{H}");b("\u2110","\\mathscr{I}");b("\u2112","\\mathscr{L}");b("\u2133","\\mathscr{M}");b("\u211B","\\mathscr{R}");b("\u212D","\\mathfrak{C}");b("\u210C","\\mathfrak{H}");b("\u2128","\\mathfrak{Z}");b("\\Bbbk","\\Bbb{k}");b("\xB7","\\cdotp");b("\\llap","\\mathllap{\\textrm{#1}}");b("\\rlap","\\mathrlap{\\textrm{#1}}");b("\\clap","\\mathclap{\\textrm{#1}}");b("\\mathstrut","\\vphantom{(}");b("\\underbar","\\underline{\\text{#1}}");b("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}');b("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");b("\\ne","\\neq");b("\u2260","\\neq");b("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");b("\u2209","\\notin");b("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");b("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");b("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");b("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");b("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");b("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");b("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");b("\u27C2","\\perp");b("\u203C","\\mathclose{!\\mkern-0.8mu!}");b("\u220C","\\notni");b("\u231C","\\ulcorner");b("\u231D","\\urcorner");b("\u231E","\\llcorner");b("\u231F","\\lrcorner");b("\xA9","\\copyright");b("\xAE","\\textregistered");b("\uFE0F","\\textregistered");b("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');b("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');b("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');b("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');b("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");b("\u22EE","\\vdots");b("\\varGamma","\\mathit{\\Gamma}");b("\\varDelta","\\mathit{\\Delta}");b("\\varTheta","\\mathit{\\Theta}");b("\\varLambda","\\mathit{\\Lambda}");b("\\varXi","\\mathit{\\Xi}");b("\\varPi","\\mathit{\\Pi}");b("\\varSigma","\\mathit{\\Sigma}");b("\\varUpsilon","\\mathit{\\Upsilon}");b("\\varPhi","\\mathit{\\Phi}");b("\\varPsi","\\mathit{\\Psi}");b("\\varOmega","\\mathit{\\Omega}");b("\\substack","\\begin{subarray}{c}#1\\end{subarray}");b("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");b("\\boxed","\\fbox{$\\displaystyle{#1}$}");b("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");b("\\implies","\\DOTSB\\;\\Longrightarrow\\;");b("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");b("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");b("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Ui={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"};b("\\dots",function(e){var t="\\dotso",n=e.expandAfterFuture().text;return n in Ui?t=Ui[n]:(n.slice(0,4)==="\\not"||n in Pe.math&&pe.contains(["bin","rel"],Pe.math[n].group))&&(t="\\dotsb"),t});var $r={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};b("\\dotso",function(e){var t=e.future().text;return t in $r?"\\ldots\\,":"\\ldots"});b("\\dotsc",function(e){var t=e.future().text;return t in $r&&t!==","?"\\ldots\\,":"\\ldots"});b("\\cdots",function(e){var t=e.future().text;return t in $r?"\\@cdots\\,":"\\@cdots"});b("\\dotsb","\\cdots");b("\\dotsm","\\cdots");b("\\dotsi","\\!\\cdots");b("\\dotsx","\\ldots\\,");b("\\DOTSI","\\relax");b("\\DOTSB","\\relax");b("\\DOTSX","\\relax");b("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");b("\\,","\\tmspace+{3mu}{.1667em}");b("\\thinspace","\\,");b("\\>","\\mskip{4mu}");b("\\:","\\tmspace+{4mu}{.2222em}");b("\\medspace","\\:");b("\\;","\\tmspace+{5mu}{.2777em}");b("\\thickspace","\\;");b("\\!","\\tmspace-{3mu}{.1667em}");b("\\negthinspace","\\!");b("\\negmedspace","\\tmspace-{4mu}{.2222em}");b("\\negthickspace","\\tmspace-{5mu}{.277em}");b("\\enspace","\\kern.5em ");b("\\enskip","\\hskip.5em\\relax");b("\\quad","\\hskip1em\\relax");b("\\qquad","\\hskip2em\\relax");b("\\tag","\\@ifstar\\tag@literal\\tag@paren");b("\\tag@paren","\\tag@literal{({#1})}");b("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new ae("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});b("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");b("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");b("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");b("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");b("\\newline","\\\\\\relax");b("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var Vo=ie(Ot["Main-Regular"][84][1]-.7*Ot["Main-Regular"][65][1]);b("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+Vo+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");b("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+Vo+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");b("\\hspace","\\@ifstar\\@hspacer\\@hspace");b("\\@hspace","\\hskip #1\\relax");b("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");b("\\ordinarycolon",":");b("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");b("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');b("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');b("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');b("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');b("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');b("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');b("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');b("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');b("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');b("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');b("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');b("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');b("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');b("\u2237","\\dblcolon");b("\u2239","\\eqcolon");b("\u2254","\\coloneqq");b("\u2255","\\eqqcolon");b("\u2A74","\\Coloneqq");b("\\ratio","\\vcentcolon");b("\\coloncolon","\\dblcolon");b("\\colonequals","\\coloneqq");b("\\coloncolonequals","\\Coloneqq");b("\\equalscolon","\\eqqcolon");b("\\equalscoloncolon","\\Eqqcolon");b("\\colonminus","\\coloneq");b("\\coloncolonminus","\\Coloneq");b("\\minuscolon","\\eqcolon");b("\\minuscoloncolon","\\Eqcolon");b("\\coloncolonapprox","\\Colonapprox");b("\\coloncolonsim","\\Colonsim");b("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");b("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");b("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");b("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");b("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");b("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");b("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");b("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");b("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");b("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");b("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");b("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");b("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");b("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");b("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");b("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");b("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");b("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");b("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");b("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");b("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");b("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");b("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");b("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");b("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");b("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");b("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");b("\\imath","\\html@mathml{\\@imath}{\u0131}");b("\\jmath","\\html@mathml{\\@jmath}{\u0237}");b("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");b("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");b("\u27E6","\\llbracket");b("\u27E7","\\rrbracket");b("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");b("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");b("\u2983","\\lBrace");b("\u2984","\\rBrace");b("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");b("\u29B5","\\minuso");b("\\darr","\\downarrow");b("\\dArr","\\Downarrow");b("\\Darr","\\Downarrow");b("\\lang","\\langle");b("\\rang","\\rangle");b("\\uarr","\\uparrow");b("\\uArr","\\Uparrow");b("\\Uarr","\\Uparrow");b("\\N","\\mathbb{N}");b("\\R","\\mathbb{R}");b("\\Z","\\mathbb{Z}");b("\\alef","\\aleph");b("\\alefsym","\\aleph");b("\\Alpha","\\mathrm{A}");b("\\Beta","\\mathrm{B}");b("\\bull","\\bullet");b("\\Chi","\\mathrm{X}");b("\\clubs","\\clubsuit");b("\\cnums","\\mathbb{C}");b("\\Complex","\\mathbb{C}");b("\\Dagger","\\ddagger");b("\\diamonds","\\diamondsuit");b("\\empty","\\emptyset");b("\\Epsilon","\\mathrm{E}");b("\\Eta","\\mathrm{H}");b("\\exist","\\exists");b("\\harr","\\leftrightarrow");b("\\hArr","\\Leftrightarrow");b("\\Harr","\\Leftrightarrow");b("\\hearts","\\heartsuit");b("\\image","\\Im");b("\\infin","\\infty");b("\\Iota","\\mathrm{I}");b("\\isin","\\in");b("\\Kappa","\\mathrm{K}");b("\\larr","\\leftarrow");b("\\lArr","\\Leftarrow");b("\\Larr","\\Leftarrow");b("\\lrarr","\\leftrightarrow");b("\\lrArr","\\Leftrightarrow");b("\\Lrarr","\\Leftrightarrow");b("\\Mu","\\mathrm{M}");b("\\natnums","\\mathbb{N}");b("\\Nu","\\mathrm{N}");b("\\Omicron","\\mathrm{O}");b("\\plusmn","\\pm");b("\\rarr","\\rightarrow");b("\\rArr","\\Rightarrow");b("\\Rarr","\\Rightarrow");b("\\real","\\Re");b("\\reals","\\mathbb{R}");b("\\Reals","\\mathbb{R}");b("\\Rho","\\mathrm{P}");b("\\sdot","\\cdot");b("\\sect","\\S");b("\\spades","\\spadesuit");b("\\sub","\\subset");b("\\sube","\\subseteq");b("\\supe","\\supseteq");b("\\Tau","\\mathrm{T}");b("\\thetasym","\\vartheta");b("\\weierp","\\wp");b("\\Zeta","\\mathrm{Z}");b("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");b("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");b("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");b("\\bra","\\mathinner{\\langle{#1}|}");b("\\ket","\\mathinner{|{#1}\\rangle}");b("\\braket","\\mathinner{\\langle{#1}\\rangle}");b("\\Bra","\\left\\langle#1\\right|");b("\\Ket","\\left|#1\\right\\rangle");var Go=e=>t=>{var n=t.consumeArg().tokens,s=t.consumeArg().tokens,a=t.consumeArg().tokens,r=t.consumeArg().tokens,i=t.macros.get("|"),o=t.macros.get("\\|");t.macros.beginGroup();var l=d=>m=>{e&&(m.macros.set("|",i),a.length&&m.macros.set("\\|",o));var w=d;if(!d&&a.length){var x=m.future();x.text==="|"&&(m.popToken(),w=!0)}return{tokens:w?a:s,numArgs:0}};t.macros.set("|",l(!1)),a.length&&t.macros.set("\\|",l(!0));var h=t.consumeArg().tokens,f=t.expandTokens([...r,...h,...n]);return t.macros.endGroup(),{tokens:f.reverse(),numArgs:0}};b("\\bra@ket",Go(!1));b("\\bra@set",Go(!0));b("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");b("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");b("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");b("\\angln","{\\angl n}");b("\\blue","\\textcolor{##6495ed}{#1}");b("\\orange","\\textcolor{##ffa500}{#1}");b("\\pink","\\textcolor{##ff00af}{#1}");b("\\red","\\textcolor{##df0030}{#1}");b("\\green","\\textcolor{##28ae7b}{#1}");b("\\gray","\\textcolor{gray}{#1}");b("\\purple","\\textcolor{##9d38bd}{#1}");b("\\blueA","\\textcolor{##ccfaff}{#1}");b("\\blueB","\\textcolor{##80f6ff}{#1}");b("\\blueC","\\textcolor{##63d9ea}{#1}");b("\\blueD","\\textcolor{##11accd}{#1}");b("\\blueE","\\textcolor{##0c7f99}{#1}");b("\\tealA","\\textcolor{##94fff5}{#1}");b("\\tealB","\\textcolor{##26edd5}{#1}");b("\\tealC","\\textcolor{##01d1c1}{#1}");b("\\tealD","\\textcolor{##01a995}{#1}");b("\\tealE","\\textcolor{##208170}{#1}");b("\\greenA","\\textcolor{##b6ffb0}{#1}");b("\\greenB","\\textcolor{##8af281}{#1}");b("\\greenC","\\textcolor{##74cf70}{#1}");b("\\greenD","\\textcolor{##1fab54}{#1}");b("\\greenE","\\textcolor{##0d923f}{#1}");b("\\goldA","\\textcolor{##ffd0a9}{#1}");b("\\goldB","\\textcolor{##ffbb71}{#1}");b("\\goldC","\\textcolor{##ff9c39}{#1}");b("\\goldD","\\textcolor{##e07d10}{#1}");b("\\goldE","\\textcolor{##a75a05}{#1}");b("\\redA","\\textcolor{##fca9a9}{#1}");b("\\redB","\\textcolor{##ff8482}{#1}");b("\\redC","\\textcolor{##f9685d}{#1}");b("\\redD","\\textcolor{##e84d39}{#1}");b("\\redE","\\textcolor{##bc2612}{#1}");b("\\maroonA","\\textcolor{##ffbde0}{#1}");b("\\maroonB","\\textcolor{##ff92c6}{#1}");b("\\maroonC","\\textcolor{##ed5fa6}{#1}");b("\\maroonD","\\textcolor{##ca337c}{#1}");b("\\maroonE","\\textcolor{##9e034e}{#1}");b("\\purpleA","\\textcolor{##ddd7ff}{#1}");b("\\purpleB","\\textcolor{##c6b9fc}{#1}");b("\\purpleC","\\textcolor{##aa87ff}{#1}");b("\\purpleD","\\textcolor{##7854ab}{#1}");b("\\purpleE","\\textcolor{##543b78}{#1}");b("\\mintA","\\textcolor{##f5f9e8}{#1}");b("\\mintB","\\textcolor{##edf2df}{#1}");b("\\mintC","\\textcolor{##e0e5cc}{#1}");b("\\grayA","\\textcolor{##f6f7f7}{#1}");b("\\grayB","\\textcolor{##f0f1f2}{#1}");b("\\grayC","\\textcolor{##e3e5e6}{#1}");b("\\grayD","\\textcolor{##d6d8da}{#1}");b("\\grayE","\\textcolor{##babec2}{#1}");b("\\grayF","\\textcolor{##888d93}{#1}");b("\\grayG","\\textcolor{##626569}{#1}");b("\\grayH","\\textcolor{##3b3e40}{#1}");b("\\grayI","\\textcolor{##21242c}{#1}");b("\\kaBlue","\\textcolor{##314453}{#1}");b("\\kaGreen","\\textcolor{##71B307}{#1}");var Uo={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},Hh=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new qh(Bh,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new Vi(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,s;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;t=this.popToken(),{tokens:s,end:n}=this.consumeArg(["]"])}else({tokens:s,start:t,end:n}=this.consumeArg());return this.pushToken(new Ft("EOF",n.loc)),this.pushTokens(s),t.range(n,"")}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var s=this.future(),a,r=0,i=0;do{if(a=this.popToken(),t.push(a),a.text==="{")++r;else if(a.text==="}"){if(--r,r===-1)throw new ae("Extra }",a)}else if(a.text==="EOF")throw new ae("Unexpected end of input in a macro argument, expected '"+(e&&n?e[i]:"}")+"'",a);if(e&&n)if((r===0||r===1&&e[i]==="{")&&a.text===e[i]){if(++i,i===e.length){t.splice(-i,i);break}}else i=0}while(r!==0||n);return s.text==="{"&&t[t.length-1].text==="}"&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:s,end:a}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new ae("The length of delimiters doesn't match the number of args!");for(var n=t[0],s=0;s<n.length;s++){var a=this.popToken();if(n[s]!==a.text)throw new ae("Use of the macro doesn't match its definition",a)}}for(var r=[],i=0;i<e;i++)r.push(this.consumeArg(t&&t[i+1]).tokens);return r}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new ae("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var t=this.popToken(),n=t.text,s=t.noexpand?null:this._getExpansion(n);if(s==null||e&&s.unexpandable){if(e&&s==null&&n[0]==="\\"&&!this.isDefined(n))throw new ae("Undefined control sequence: "+n);return this.pushToken(t),!1}this.countExpansion(1);var a=s.tokens,r=this.consumeArgs(s.numArgs,s.delimiters);if(s.numArgs){a=a.slice();for(var i=a.length-1;i>=0;--i){var o=a[i];if(o.text==="#"){if(i===0)throw new ae("Incomplete placeholder at end of macro body",o);if(o=a[--i],o.text==="#")a.splice(i+1,1);else if(/^[1-9]$/.test(o.text))a.splice(i,2,...r[+o.text-1]);else throw new ae("Not a valid argument number",o)}}}return this.pushTokens(a),a.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}throw new Error}expandMacro(e){return this.macros.has(e)?this.expandTokens([new Ft(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var s=this.stack.pop();s.treatAsRelax&&(s.noexpand=!1,s.treatAsRelax=!1),t.push(s)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(n=>n.text).join("")}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var s=typeof t=="function"?t(this):t;if(typeof s=="string"){var a=0;if(s.indexOf("#")!==-1)for(var r=s.replace(/##/g,"");r.indexOf("#"+(a+1))!==-1;)++a;for(var i=new Vi(s,this.settings),o=[],l=i.lex();l.text!=="EOF";)o.push(l),l=i.lex();o.reverse();var h={tokens:o,numArgs:a};return h}return s}isDefined(e){return this.macros.has(e)||wn.hasOwnProperty(e)||Pe.math.hasOwnProperty(e)||Pe.text.hasOwnProperty(e)||Uo.hasOwnProperty(e)}isExpandable(e){var t=this.macros.get(e);return t!=null?typeof t=="string"||typeof t=="function"||!t.unexpandable:wn.hasOwnProperty(e)&&!wn[e].primitive}},Yi=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Gs=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),Qa={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},Xi={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},Yo=class Xo{constructor(t,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new Hh(t,n,this.mode),this.settings=n,this.leftrightDepth=0}expect(t,n){if(n===void 0&&(n=!0),this.fetch().text!==t)throw new ae("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var n=this.nextToken;this.consume(),this.gullet.pushToken(new Ft("}")),this.gullet.pushTokens(t);var s=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,s}parseExpression(t,n){for(var s=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(Xo.endOfExpression.indexOf(a.text)!==-1||n&&a.text===n||t&&wn[a.text]&&wn[a.text].infix)break;var r=this.parseAtom(n);if(r){if(r.type==="internal")continue}else break;s.push(r)}return this.mode==="text"&&this.formLigatures(s),this.handleInfixNodes(s)}handleInfixNodes(t){for(var n=-1,s,a=0;a<t.length;a++)if(t[a].type==="infix"){if(n!==-1)throw new ae("only one infix operator per group",t[a].token);n=a,s=t[a].replaceWith}if(n!==-1&&s){var r,i,o=t.slice(0,n),l=t.slice(n+1);o.length===1&&o[0].type==="ordgroup"?r=o[0]:r={type:"ordgroup",mode:this.mode,body:o},l.length===1&&l[0].type==="ordgroup"?i=l[0]:i={type:"ordgroup",mode:this.mode,body:l};var h;return s==="\\\\abovefrac"?h=this.callFunction(s,[r,t[n],i],[]):h=this.callFunction(s,[r,i],[]),[h]}else return t}handleSupSubscript(t){var n=this.fetch(),s=n.text;this.consume(),this.consumeSpaces();var a;do{var r;a=this.parseGroup(t)}while(((r=a)==null?void 0:r.type)==="internal");if(!a)throw new ae("Expected group after '"+s+"'",n);return a}formatUnsupportedCmd(t){for(var n=[],s=0;s<t.length;s++)n.push({type:"textord",mode:"text",text:t[s]});var a={type:"text",mode:this.mode,body:n},r={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return r}parseAtom(t){var n=this.parseGroup("atom",t);if(n?.type==="internal"||this.mode==="text")return n;for(var s,a;;){this.consumeSpaces();var r=this.fetch();if(r.text==="\\limits"||r.text==="\\nolimits"){if(n&&n.type==="op"){var i=r.text==="\\limits";n.limits=i,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=r.text==="\\limits");else throw new ae("Limit controls must follow a math operator",r);this.consume()}else if(r.text==="^"){if(s)throw new ae("Double superscript",r);s=this.handleSupSubscript("superscript")}else if(r.text==="_"){if(a)throw new ae("Double subscript",r);a=this.handleSupSubscript("subscript")}else if(r.text==="'"){if(s)throw new ae("Double superscript",r);var o={type:"textord",mode:this.mode,text:"\\prime"},l=[o];for(this.consume();this.fetch().text==="'";)l.push(o),this.consume();this.fetch().text==="^"&&l.push(this.handleSupSubscript("superscript")),s={type:"ordgroup",mode:this.mode,body:l}}else if(Gs[r.text]){var h=Yi.test(r.text),f=[];for(f.push(new Ft(Gs[r.text])),this.consume();;){var d=this.fetch().text;if(!Gs[d]||Yi.test(d)!==h)break;f.unshift(new Ft(Gs[d])),this.consume()}var m=this.subparse(f);h?a={type:"ordgroup",mode:"math",body:m}:s={type:"ordgroup",mode:"math",body:m}}else break}return s||a?{type:"supsub",mode:this.mode,base:n,sup:s,sub:a}:n}parseFunction(t,n){var s=this.fetch(),a=s.text,r=wn[a];if(!r)return null;if(this.consume(),n&&n!=="atom"&&!r.allowedInArgument)throw new ae("Got function '"+a+"' with no arguments"+(n?" as "+n:""),s);if(this.mode==="text"&&!r.allowedInText)throw new ae("Can't use function '"+a+"' in text mode",s);if(this.mode==="math"&&r.allowedInMath===!1)throw new ae("Can't use function '"+a+"' in math mode",s);var{args:i,optArgs:o}=this.parseArguments(a,r);return this.callFunction(a,i,o,s,t)}callFunction(t,n,s,a,r){var i={funcName:t,parser:this,token:a,breakOnTokenText:r},o=wn[t];if(o&&o.handler)return o.handler(i,n,s);throw new ae("No function handler for "+t)}parseArguments(t,n){var s=n.numArgs+n.numOptionalArgs;if(s===0)return{args:[],optArgs:[]};for(var a=[],r=[],i=0;i<s;i++){var o=n.argTypes&&n.argTypes[i],l=i<n.numOptionalArgs;(n.primitive&&o==null||n.type==="sqrt"&&i===1&&r[0]==null)&&(o="primitive");var h=this.parseGroupOfType("argument to '"+t+"'",o,l);if(l)r.push(h);else if(h!=null)a.push(h);else throw new ae("Null argument, please report this as a bug")}return{args:a,optArgs:r}}parseGroupOfType(t,n,s){switch(n){case"color":return this.parseColorGroup(s);case"size":return this.parseSizeGroup(s);case"url":return this.parseUrlGroup(s);case"math":case"text":return this.parseArgumentGroup(s,n);case"hbox":{var a=this.parseArgumentGroup(s,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text"}:null}case"raw":{var r=this.parseStringGroup("raw",s);return r!=null?{type:"raw",mode:"text",string:r.text}:null}case"primitive":{if(s)throw new ae("A primitive argument cannot be optional");var i=this.parseGroup(t);if(i==null)throw new ae("Expected group as "+t,this.fetch());return i}case"original":case null:case void 0:return this.parseArgumentGroup(s);default:throw new ae("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,n){var s=this.gullet.scanArgument(n);if(s==null)return null;for(var a="",r;(r=this.fetch()).text!=="EOF";)a+=r.text,this.consume();return this.consume(),s.text=a,s}parseRegexGroup(t,n){for(var s=this.fetch(),a=s,r="",i;(i=this.fetch()).text!=="EOF"&&t.test(r+i.text);)a=i,r+=a.text,this.consume();if(r==="")throw new ae("Invalid "+n+": '"+s.text+"'",s);return s.range(a,r)}parseColorGroup(t){var n=this.parseStringGroup("color",t);if(n==null)return null;var s=/^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!s)throw new ae("Invalid color: '"+n.text+"'",n);var a=s[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var n,s=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",t),!n)return null;!t&&n.text.length===0&&(n.text="0pt",s=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!a)throw new ae("Invalid size: '"+n.text+"'",n);var r={number:+(a[1]+a[2]),unit:a[3]};if(!to(r))throw new ae("Invalid unit: '"+r.unit+"'",n);return{type:"size",mode:this.mode,value:r,isBlank:s}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var s=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:s}}parseArgumentGroup(t,n){var s=this.gullet.scanArgument(t);if(s==null)return null;var a=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var r=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var i={type:"ordgroup",mode:this.mode,loc:s.loc,body:r};return n&&this.switchMode(a),i}parseGroup(t,n){var s=this.fetch(),a=s.text,r;if(a==="{"||a==="\\begingroup"){this.consume();var i=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var o=this.parseExpression(!1,i),l=this.fetch();this.expect(i),this.gullet.endGroup(),r={type:"ordgroup",mode:this.mode,loc:Ht.range(s,l),body:o,semisimple:a==="\\begingroup"||void 0}}else if(r=this.parseFunction(n,t)||this.parseSymbol(),r==null&&a[0]==="\\"&&!Uo.hasOwnProperty(a)){if(this.settings.throwOnError)throw new ae("Undefined control sequence: "+a,s);r=this.formatUnsupportedCmd(a),this.consume()}return r}formLigatures(t){for(var n=t.length-1,s=0;s<n;++s){var a=t[s],r=a.text;r==="-"&&t[s+1].text==="-"&&(s+1<n&&t[s+2].text==="-"?(t.splice(s,3,{type:"textord",mode:"text",loc:Ht.range(a,t[s+2]),text:"---"}),n-=2):(t.splice(s,2,{type:"textord",mode:"text",loc:Ht.range(a,t[s+1]),text:"--"}),n-=1)),(r==="'"||r==="`")&&t[s+1].text===r&&(t.splice(s,2,{type:"textord",mode:"text",loc:Ht.range(a,t[s+1]),text:r+r}),n-=1)}}parseSymbol(){var t=this.fetch(),n=t.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var s=n.slice(5),a=s.charAt(0)==="*";if(a&&(s=s.slice(1)),s.length<2||s.charAt(0)!==s.slice(-1))throw new ae(`\\verb assertion failed --
                    please report what input caused this bug`);return s=s.slice(1,-1),{type:"verb",mode:"text",body:s,star:a}}Xi.hasOwnProperty(n[0])&&!Pe[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',t),n=Xi[n[0]]+n.slice(1));var r=Eh.exec(n);r&&(n=n.substring(0,r.index),n==="i"?n="\u0131":n==="j"&&(n="\u0237"));var i;if(Pe[this.mode][n]){this.settings.strict&&this.mode==="math"&&sr.indexOf(n)>=0&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',t);var o=Pe[this.mode][n].group,l=Ht.range(t),h;if(x0.hasOwnProperty(o)){var f=o;h={type:"atom",mode:this.mode,family:f,loc:l,text:n}}else h={type:o,mode:this.mode,loc:l,text:n};i=h}else if(n.charCodeAt(0)>=128)this.settings.strict&&(Qi(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),t)),i={type:"textord",mode:"text",loc:Ht.range(t),text:n};else return null;if(this.consume(),r)for(var d=0;d<r[0].length;d++){var m=r[0][d];if(!Qa[m])throw new ae("Unknown accent ' "+m+"'",t);var w=Qa[m][this.mode]||Qa[m].text;if(!w)throw new ae("Accent "+m+" unsupported in "+this.mode+" mode",t);i={type:"accent",mode:this.mode,loc:Ht.range(t),label:w,isStretchy:!1,isShifty:!0,base:i}}return i}};Yo.endOfExpression=["}","\\endgroup","\\end","\\right","&"];var Lr=function(e,t){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new Yo(e,t);delete n.gullet.macros.current["\\df@tag"];var s=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!t.displayMode)throw new ae("\\tag works only in display equations");s=[{type:"tag",mode:"text",body:s,tag:n.subparse([new Ft("\\df@tag")])}]}return s},_o=function(e,t,n){t.textContent="";var s=Tr(e,n).toNode();t.appendChild(s)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),_o=function(){throw new ae("KaTeX doesn't work in quirks mode.")});var Nh=function(e,t){var n=Tr(e,t).toMarkup();return n},Ph=function(e,t){var n=new cr(t);return Lr(e,n)},Ko=function(e,t,n){if(n.throwOnError||!(e instanceof ae))throw e;var s=U.makeSpan(["katex-error"],[new Et(t)]);return s.setAttribute("title",e.toString()),s.setAttribute("style","color:"+n.errorColor),s},Tr=function(e,t){var n=new cr(t);try{var s=Lr(e,n);return G0(s,e,n)}catch(a){return Ko(a,e,n)}},Rh=function(e,t){var n=new cr(t);try{var s=Lr(e,n);return U0(s,e,n)}catch(a){return Ko(a,e,n)}},Ih="0.16.22",Dh={Span:bs,Anchor:ur,SymbolNode:Et,SvgNode:rn,PathNode:bn,LineNode:nr},Zo={version:Ih,render:_o,renderToString:Nh,ParseError:ae,SETTINGS_SCHEMA:Us,__parse:Ph,__renderToDomTree:Tr,__renderToHTMLTree:Rh,__setFontMetrics:m0,__defineSymbol:c,__defineFunction:oe,__defineMacro:b,__domTree:Dh};var Jo={id:"variables-1",chapter:1,number:"1.1",title:"Make a variable, change it, read it",from:"Review 1 \xB7 Day 0",minutes:20,skills:[],goals:["Make a variable of type `int`, `double`, `string`, or `bool`","Change a variable and say what it holds after each line","Tell a string from a variable's name by its quotation marks"],blocks:[{type:"text",md:"A **variable** is a name that holds a value. Line 6 of the game's `Program.cs` makes one:\n\n`int maxHp = 10;`\n\nThe game reads `maxHp` in many places, every health bar under the map among them. Change the 10 on line 6, and every place that reads `maxHp` gets the new number."},{type:"recipe",title:"Making a variable",template:"{Type} {name} = {value};",parts:[{slot:"{Type}",meaning:"the kind of value it holds: `int`, `double`, `string`, or `bool`"},{slot:"{name}",meaning:"the name you use to read it or change it later"},{slot:"=",meaning:"stores the value on the right in the variable on the left"},{slot:"{value}",meaning:"what the variable holds first"}]},{type:"text",md:'## Four types\n\n- `int` is a whole number: `10`, `0`, `-3`.\n- `double` is a number with a decimal point: `1.5`, `8.25`.\n- `string` is text in double quotation marks: `"Rook"`, `"torch"`.\n- `bool` is `true` or `false`.'},{type:"code",code:`string name = "Rook";
int hp = 10;
double speed = 1.5;
bool hasTorch = true;
Console.WriteLine(name);
Console.WriteLine(hp);
Console.WriteLine(speed);
Console.WriteLine(hasTorch);`,expect:{out:`Rook
10
1.5
True`}},{type:"text",md:"`Console.WriteLine(hp)` prints the value inside `hp`. A `bool` prints with a capital letter: `True` or `False`."},{type:"text",md:"## Changing a variable\n\nOnce a variable exists, give it a new value with its name, `=`, and the value. No type goes in front. The old value is gone."},{type:"code",code:`int hp = 10;
Console.WriteLine(hp);
hp = 6;
Console.WriteLine(hp);
hp = hp - 2;
Console.WriteLine(hp);`,expect:{out:`10
6
4`}},{type:"text",md:"`hp = hp - 2;` works out the right side first. `hp` is 6, and 6 minus 2 is 4. Then `=` stores 4 in `hp`. In C#, `=` means *store*: put the value on the right into the variable on the left."},{type:"note",kind:"trap",md:`Writing the type a second time asks for a second variable with the same name, and the build stops:

\`CS0128: A local variable or function named 'hp' is already defined in this scope\`

The type goes on the line that makes the variable, and only there.`},{type:"code",code:`int hp = 10;
int hp = 7;
Console.WriteLine(hp);`,expect:{error:"CS0128"}},{type:"text",md:"Delete the `int` on line 2 and run it again. It prints `7`."},{type:"code",code:`int hp = 10;
hp = 7;
Console.WriteLine(hp);`,expect:{out:"7"}},{type:"text",md:`## Quotation marks

Text in quotation marks is a string. A word with no quotation marks is a name, and C# looks for a variable called that.`},{type:"code",code:`string difficulty = "normal";
Console.WriteLine(difficulty);
Console.WriteLine("difficulty");`,expect:{out:`normal
difficulty`}},{type:"text",md:"Line 2 prints what the variable holds. Line 3 prints the word in the quotation marks. Now take the quotation marks off a value:"},{type:"code",code:`string difficulty = hard;
Console.WriteLine(difficulty);`,expect:{error:"CS0103"}},{type:"text",md:"There is no variable named `hard`, so the build stops with `CS0103: The name 'hard' does not exist in the current context`. Put quotation marks around `hard` and it prints `hard`."},{type:"text",md:"## One name, many places\n\nStep through this program one line at a time and watch `hp` and `maxHp` in the Variables pane. `+` between text and a number joins them into one line of text."},{type:"step",code:`int maxHp = 10;
int hp = maxHp;
Console.WriteLine("Rook: " + hp + " of " + maxHp);
hp = hp - 4;
Console.WriteLine("Rook: " + hp + " of " + maxHp);
hp = hp + 3;
Console.WriteLine("Rook: " + hp + " of " + maxHp);`,notes:{2:"Copies the value in maxHp, 10, into hp. From here on they are two separate variables.",4:"A Wolf bites for 4. The right side is `10 - 4`, so hp is now 6. maxHp is still 10.",6:"A potion gives back 3. The right side is `6 + 3`, so hp is now 9."},expect:{out:`Rook: 10 of 10
Rook: 6 of 10
Rook: 9 of 10`}},{type:"text",md:"Line 2 copied the number 10 into `hp`. Lines 4 and 6 changed `hp` and left `maxHp` at 10."},{type:"mcq",id:"variables-1-q1",question:"What is printed?",code:`int gold = 5;
gold = gold + 10;
gold = 3;
Console.WriteLine(gold);`,choices:["3","18","15","5"],answer:0,why:["Each `=` replaces what was there. The last value stored in gold is 3.","18 adds all three numbers. Line 3 stores 3 in place of 15. It adds nothing.","gold is 15 after line 2, then line 3 stores 3 over it.","5 is the first value. Lines 2 and 3 both change it."],verify:{out:"3"}},{type:"mcq",id:"variables-1-q2",question:"What is printed?",code:`int a = 4;
int b = a;
a = 9;
Console.WriteLine(b);`,choices:["4","9","13","a"],answer:0,why:["Line 2 copies 4 into b. Line 3 changes a and leaves b alone.","b got a copy of the 4. Changing a afterward does not reach b.","Nothing adds a and b. Each line stores one value.","a has no quotation marks, so it is a name. b holds the number a held on line 2."],verify:{out:"4"}},{type:"mcq",id:"variables-1-q3",question:"What is printed?",code:`string loot = "rope";
Console.WriteLine("loot");`,choices:["loot","rope",'"loot"',"Nothing. It does not build (CS0103)."],answer:0,why:['The quotation marks make "loot" a string, so it prints those four letters. The variable is never read.',"Printing the variable is `Console.WriteLine(loot)`, with no quotation marks.","The quotation marks mark where the string starts and ends. They are not printed.","CS0103 comes from a name with no variable behind it. Here the word is in quotation marks, so it is a string."],verify:{out:"loot"}},{type:"mcq",id:"variables-1-q4",question:"What happens?",code:`int arrows = "12";
Console.WriteLine(arrows);`,choices:["It does not build: CS0029, Cannot implicitly convert type 'string' to 'int'.","It prints 12.",'It prints "12" with the quotation marks.',"It builds, then crashes when it runs."],answer:0,why:['"12" is a string because of its quotation marks, and an int variable cannot hold a string. The compiler stops it before anything runs.',"`int arrows = 12;` with no quotation marks prints 12. This one does not build.","Quotation marks are never printed, and this line does not build.","The compiler checks types before the program runs, so it never gets as far as running."],verify:{error:"CS0029"}},{type:"parsons",id:"variables-1-p1",prompt:"Put the lines in order so the program prints `Hero 8` and then `Hero 5`.",lines:['string name = "Hero";',"int hp = 8;",'Console.WriteLine(name + " " + hp);',"hp = hp - 3;",'Console.WriteLine(name + " " + hp);'],distractors:["int hp = hp - 3;"],expect:{out:`Hero 8
Hero 5`}},{type:"exercise",id:"variables-1-e1",prompt:"Rook drinks a potion, which gives back 4 health, and then a monster hits him for `damage`. Write two lines that change `hp`, one for the potion and one for the hit, above the `return` line. `hp` and `damage` already hold numbers when your lines run, the way `totalHealth` did in Quest 0.",starter:`int AfterFight(int hp, int damage)
{
    return hp;
}`,solution:`int AfterFight(int hp, int damage)
{
    hp = hp + 4;
    hp = hp - damage;
    return hp;
}`,tests:[{call:"AfterFight(10, 3)",expect:"11"},{call:"AfterFight(7, 7)",expect:"4"},{call:"AfterFight(2, 0)",expect:"6"},{call:"AfterFight(8, 12)",expect:"0"}],hints:["Each line has the shape `hp = hp ... ;`, with `hp` on both sides of the `=`.","No `int` in front of `hp`. It already exists, and `int hp = hp + 4;` stops the build with CS0136."]},{type:"summary",items:["`int hp = 10;` makes a variable: a type, a name, `=`, and a first value.","`int` holds whole numbers, `double` numbers with a decimal point, `string` text in quotation marks, and `bool` `true` or `false`.","`hp = hp - 2;` works out the right side with the old `hp`, then stores the answer in `hp`.","The type goes in front of the name once. A second `int hp` does not build (CS0128).",'`"loot"` is text. `loot` is a name. With no variable by that name, the build stops (CS0103).',"`b = a;` copies the value. Changing `a` later leaves `b` as it was."]}]};var Qo={id:"variables-2",chapter:1,number:"1.2",title:"Arithmetic, and dividing whole numbers",from:"Review 1 \xB7 Day 0",minutes:25,skills:[],goals:["Work out an expression with `+`, `-`, `*`, `/`, and `%` in the order C# does","Say what `/` gives when both sides are `int`, and when one side is a `double`","Split a total into full groups and a remainder with `/` and `%`","Predict what `+` prints when one side is a string"],blocks:[{type:"text",md:"C# does arithmetic with `+`, `-`, `*` (times), and `/` (divided by). `*` and `/` go before `+` and `-`, and anything in parentheses goes first."},{type:"code",code:`int attack = 4;
int rounds = 3;
Console.WriteLine(attack * rounds);
Console.WriteLine(attack + rounds * 2);
Console.WriteLine((attack + rounds) * 2);`,expect:{out:`12
10
14`}},{type:"text",md:"## Dividing two ints\n\nWhen both sides of `/` are `int`, the answer is an `int`. Everything after the decimal point is dropped. Nothing is rounded: `19 / 10` is 1."},{type:"code",code:`Console.WriteLine(7 / 2);
Console.WriteLine(19 / 10);
Console.WriteLine(2 / 3);`,expect:{out:`3
1
0`}},{type:"text",md:"`%` gives the **remainder**: what is left over after the division. 19 divided by 10 is 1 with 9 left over, so `19 % 10` is 9."},{type:"code",code:`Console.WriteLine(7 % 2);
Console.WriteLine(19 % 10);
Console.WriteLine(20 % 10);`,expect:{out:`1
9
0`}},{type:"recipe",title:"Splitting a total into groups",template:`int {groups} = {total} / {size};
int {left} = {total} % {size};`,parts:[{slot:"{total}",meaning:"how many things there are"},{slot:"{size}",meaning:"how many things fill one group"},{slot:"{groups}",meaning:"how many full groups: `/` with two ints"},{slot:"{left}",meaning:"how many are left over, not enough for another group: `%`"}]},{type:"code",code:`int arrows = 23;
int perQuiver = 10;
int full = arrows / perQuiver;
int left = arrows % perQuiver;
Console.WriteLine(full + " full quivers");
Console.WriteLine(left + " arrows left over");`,expect:{out:`2 full quivers
3 arrows left over`}},{type:"text",md:"## Seconds into hours and minutes\n\nA torch burns for 3725 seconds. Step through and watch `/` and `%` split that into hours, minutes, and seconds."},{type:"step",code:`int seconds = 3725;
int hours = seconds / 3600;
int rest = seconds % 3600;
int minutes = rest / 60;
int secs = rest % 60;
Console.WriteLine(hours + " h " + minutes + " m " + secs + " s");`,notes:{2:"An hour is 3600 seconds. `3725 / 3600` is 1, and the rest is dropped.",3:"The seconds the hour did not use: `3725 % 3600` is 125.",4:"A minute is 60 seconds. `125 / 60` is 2.",5:"`125 % 60` is 5, the seconds that do not make a whole minute."},expect:{out:"1 h 2 m 5 s"}},{type:"text",md:`## 3 or 3.0

The party's health is Rook's 10, Mote's 7, and Hero's 8, which is 25. Divide by 3 for the average.`},{type:"code",code:`int total = 10 + 7 + 8;
Console.WriteLine(total / 3);
Console.WriteLine(total / 3.0);`,expect:{out:`8
8.333333333333334`}},{type:"text",md:"`total / 3` is an `int` divided by an `int`, so the answer is the `int` 8. `3.0` is a `double`. When either side of `/` is a `double`, the answer is a `double`: `8.333333333333334`."},{type:"note",kind:"trap",md:"Storing the answer in a `double` does not help. `total / 3` is worked out first, as an `int` divided by an `int`, and only then is the 8 stored. The program below prints `8`, with no error and no warning. Change `3` to `3.0` and it prints `8.333333333333334`."},{type:"code",code:`int total = 10 + 7 + 8;
double average = total / 3;
Console.WriteLine(average);`,expect:{out:"8"}},{type:"note",kind:"note",md:"A `double` that holds a whole number prints with no decimal point. `24 / 3.0` is a `double` and prints `8`, the same as the `int` 8."},{type:"code",code:`double even = 24 / 3.0;
double uneven = 25 / 3.0;
Console.WriteLine(even);
Console.WriteLine(uneven);`,expect:{out:`8
8.333333333333334`}},{type:"text",md:"## + with text\n\nWhen one side of `+` is a string, `+` joins the two into one string. C# works from left to right, one `+` at a time."},{type:"code",code:`Console.WriteLine("HP: " + 4 + 3);
Console.WriteLine("HP: " + (4 + 3));
Console.WriteLine(4 + 3 + " HP");`,expect:{out:`HP: 43
HP: 7
7 HP`}},{type:"text",md:'Line 1: `"HP: " + 4` is the string `"HP: 4"`, and that string joined with 3 is `HP: 43`. Line 2 adds inside the parentheses first. Line 3 starts with two numbers, so the first `+` adds them, and the second joins 7 to the text.'},{type:"mcq",id:"variables-2-q1",question:"What is printed?",code:"Console.WriteLine(17 / 5 + 17 % 5);",choices:["5","5.4","3.4","2"],answer:0,why:["17 / 5 is 3, because both are ints. 17 % 5 is 2, the remainder. 3 + 2 is 5.","17 / 5 with two ints is 3, not 3.4. Nothing here is a double.","The decimal part of an int division is dropped, and the line also adds 17 % 5.","2 is only 17 % 5. The line adds 17 / 5 to it."],verify:{out:"5"}},{type:"mcq",id:"variables-2-q2",question:"What is printed?",code:`int gold = 25;
double each = gold / 2;
Console.WriteLine(each);`,choices:["12","12.5","13","12.0"],answer:0,why:["gold / 2 is an int divided by an int, so it is 12 before it is stored. A double holding 12 prints 12.","12.5 needs a double in the division, like gold / 2.0. The type of each does not change the division.","An int division drops the decimal part. It never rounds up.","A double that holds a whole number prints with no decimal point."],verify:{out:"12"}},{type:"mcq",id:"variables-2-q3",question:"What is printed?",code:`int rope = 2;
int torches = 6;
Console.WriteLine("Items: " + rope + torches);`,choices:["Items: 26","Items: 8","Items: 2 6","Items: rope torches"],answer:0,why:['"Items: " + rope is a string, so the next + joins too: "Items: 2" then "Items: 26".',"C# works left to right. The first + makes a string, so 6 is joined, not added. (rope + torches) in parentheses would print 8.","+ adds no spaces. A space appears only where a string has one.","rope and torches have no quotation marks, so they are names, and their values are printed."],verify:{out:"Items: 26"}},{type:"mcq",id:"variables-2-q4",question:"`total` is an `int` that holds 25. Which line prints `12.5`?",choices:["Console.WriteLine(total / 2.0);","Console.WriteLine(total / 2);","Console.WriteLine(total / 2 * 1.0);","Console.WriteLine(total % 2);"],mono:!0,answer:0,why:["2.0 is a double, so the division is done as a double: 12.5.","Both sides are ints, so this prints 12.","total / 2 is worked out first and gives 12. 12 * 1.0 is a double, but it is 12, and it prints 12.","% is the remainder. 25 % 2 is 1."],verify:{cases:[{run:`int total = 25;
Console.WriteLine(total / 2.0);`,out:"12.5"},{run:`int total = 25;
Console.WriteLine(total / 2);`,out:"12"},{run:`int total = 25;
Console.WriteLine(total / 2 * 1.0);`,out:"12"},{run:`int total = 25;
Console.WriteLine(total % 2);`,out:"1"}]}},{type:"parsons",id:"variables-2-p1",prompt:"Coins go into pouches of 10. Put the lines in order so the program prints `4 pouches` and then `2 coins left`.",lines:["int coins = 42;","int perPouch = 10;","int pouches = coins / perPouch;","int left = coins % perPouch;",'Console.WriteLine(pouches + " pouches");','Console.WriteLine(left + " coins left");'],distractors:["int pouches = coins % perPouch;"],expect:{out:`4 pouches
2 coins left`}},{type:"exercise",id:"variables-2-e1",prompt:"The party of three splits `gold` evenly, in whole coins. Write `Split` so it returns how many coins each hero gets and how many are left over, as text like `8 each, 1 left`.",starter:`string Split(int gold)
{
    return "?";
}`,solution:`string Split(int gold)
{
    int each = gold / 3;
    int left = gold % 3;
    return each + " each, " + left + " left";
}`,tests:[{call:"Split(25)",expect:"8 each, 1 left"},{call:"Split(30)",expect:"10 each, 0 left"},{call:"Split(14)",expect:"4 each, 2 left"},{call:"Split(2)",expect:"0 each, 2 left"}],hints:["`gold / 3` is what each hero gets. `gold % 3` is what is left.",'Join the pieces with `+`: `each + " each, " + ...`. Watch the spaces inside the quotation marks.']},{type:"summary",items:["`*` and `/` go before `+` and `-`, and parentheses go first.","An `int` divided by an `int` is an `int`: `7 / 2` is 3. The decimal part is dropped, never rounded.","`%` is the remainder: `19 % 10` is 9.","If either side of `/` is a `double`, the answer is a `double`: `25 / 3.0` is 8.333333333333334.","`double average = total / 3;` still stores 8. The `int` division happens before the value is stored.",'With a string on the left, `+` joins: `"HP: " + 4 + 3` is `HP: 43`.']}]};var el={id:"variables-3",chapter:1,number:"1.3",title:"Read what the player types, print it back",from:"Review 1 \xB7 Day 0",minutes:25,skills:[],goals:["Read a line of input with `Console.ReadLine()`","Turn typed digits into a number with `int.Parse` or `double.Parse`",'Print values inside text with an interpolated string, `$"{hp}"`',"Say which input makes `int.Parse` crash, and what the CS8600 and CS8604 warnings mean"],blocks:[{type:"text",md:"`Console.ReadLine()` waits for the player to type a line and press Enter, then gives back what they typed as a `string`. This program runs with `Mote` as its input."},{type:"code",code:`Console.WriteLine("Name your hero:");
string name = Console.ReadLine();
Console.WriteLine("Welcome, " + name);`,stdin:`Mote
`,expect:{out:`Name your hero:
Welcome, Mote`,warning:"CS8600"}},{type:"note",kind:"note",md:`The build prints a yellow warning for line 2:

\`warning CS8600: Converting null literal or possible null value to non-nullable type.\`

\`int.Parse(Console.ReadLine())\`, below, gives a different one:

\`warning CS8604: Possible null reference argument for parameter 's' in 'int int.Parse(string s)'.\`

A warning is not an error. The program builds and runs, and you can leave both of these alone.`},{type:"text",md:"## Typed digits are still text\n\nWhatever the player types comes back as a `string`, digits too. This one runs with `7` as its input."},{type:"code",code:`Console.WriteLine("How many potions?");
string typed = Console.ReadLine();
Console.WriteLine(typed + 1);`,stdin:`7
`,expect:{out:`How many potions?
71`,warning:"CS8600"}},{type:"text",md:'It prints `71`: the string `"7"` joined to 1. To do arithmetic with what was typed, turn it into a number first.'},{type:"recipe",title:"Reading a whole number",template:"int {name} = int.Parse(Console.ReadLine());",parts:[{slot:"Console.ReadLine()",meaning:"waits for one line of input and gives it back as a `string`"},{slot:"int.Parse(...)",meaning:'turns a string of digits, like `"7"`, into the `int` 7'},{slot:"{name}",meaning:"the `int` variable that holds the number"}]},{type:"code",code:`Console.WriteLine("How many potions?");
int potions = int.Parse(Console.ReadLine());
Console.WriteLine(potions + 1);`,stdin:`7
`,expect:{out:`How many potions?
8`,warning:"CS8604"}},{type:"text",md:"For a number with a decimal point, `double.Parse` does the same job. This one runs with `3.5` as its input."},{type:"code",code:`Console.WriteLine("Speed:");
double speed = double.Parse(Console.ReadLine());
Console.WriteLine(speed * 2);`,stdin:`3.5
`,expect:{out:`Speed:
7`,warning:"CS8604"}},{type:"note",kind:"trap",md:"`int.Parse` reads whole numbers only. The program below builds, prints its question, and then stops on line 2 with\n\n`FormatException: The input string 'ten' was not in a correct format.`\n\nThe input was `ten`. With `3.5` as the input, it stops the same way, with `'3.5'` in the message. Change the input to `10` and it prints `11`."},{type:"code",code:`Console.WriteLine("How many potions?");
int potions = int.Parse(Console.ReadLine());
Console.WriteLine(potions + 1);`,stdin:`ten
`,expect:{out:"How many potions?",crash:"FormatException"}},{type:"text",md:"## Interpolated strings\n\nA `$` in front of the opening quotation mark lets you write a variable, or any expression, inside braces `{ }` in the text. C# puts the value there."},{type:"code",code:`string name = "Mote";
int hp = 7;
int attack = 3;
Console.WriteLine($"{name} has {hp} health and {attack} attack.");
Console.WriteLine($"After a potion: {hp + 4}");`,expect:{out:`Mote has 7 health and 3 attack.
After a potion: 11`}},{type:"text",md:'Line 4 with `+` instead is `name + " has " + hp + " health and " + attack + " attack."`, and it prints the same thing. Without the `$`, the braces are ordinary characters:'},{type:"code",code:`string name = "Mote";
int hp = 7;
Console.WriteLine("{name} has {hp} health.");`,expect:{out:"{name} has {hp} health."}},{type:"text",md:"It prints `{name} has {hp} health.`, with no error and no warning to point at the missing `$`."},{type:"text",md:"## A whole program\n\nThe shop asks for a price, how many to buy, and the gold paid. This run has `15`, `3`, and `50` as its three lines of input. Step through it and watch each `int.Parse` line fill a variable."},{type:"step",code:`Console.WriteLine("Price of one potion:");
int price = int.Parse(Console.ReadLine());
Console.WriteLine("How many?");
int count = int.Parse(Console.ReadLine());
Console.WriteLine("Gold paid:");
int paid = int.Parse(Console.ReadLine());
int total = price * count;
Console.WriteLine($"Total: {total}");
Console.WriteLine($"Change: {paid - total}");`,stdin:`15
3
50
`,notes:{2:'Reads the first line of input, the string "15", and stores the int 15 in price.',4:"Each ReadLine reads the next line. count is 3.",7:"`15 * 3` is 45.",9:"The braces can hold arithmetic: `50 - 45` is 5."},expect:{out:`Price of one potion:
How many?
Gold paid:
Total: 45
Change: 5`}},{type:"text",md:"The same program with `15`, `4`, and `50` as the input:"},{type:"code",code:`Console.WriteLine("Price of one potion:");
int price = int.Parse(Console.ReadLine());
Console.WriteLine("How many?");
int count = int.Parse(Console.ReadLine());
Console.WriteLine("Gold paid:");
int paid = int.Parse(Console.ReadLine());
int total = price * count;
Console.WriteLine($"Total: {total}");
Console.WriteLine($"Change: {paid - total}");`,stdin:`15
4
50
`,expect:{out:`Price of one potion:
How many?
Gold paid:
Total: 60
Change: -10`}},{type:"text",md:"It prints `Change: -10` and ends normally. Nothing in the program compares `paid` with `total`, so nothing objects to the shop handing back negative gold."},{type:"mcq",id:"variables-3-q1",question:"The player types `12`. What is printed?",code:`string a = Console.ReadLine();
Console.WriteLine(a + a);`,choices:["1212","24","a + a","Nothing. It does not build."],answer:0,why:['ReadLine gives back the string "12", and + on two strings joins them.','24 needs numbers. int.Parse would turn "12" into the int 12 first.',"a has no quotation marks, so it is a name, and its value is printed.","The line gives warning CS8600, and a warning does not stop the build."],verify:{stdin:`12
`,out:"1212",warning:"CS8600"}},{type:"mcq",id:"variables-3-q2",question:"What is printed?",code:`int hp = 7;
Console.WriteLine("{hp} left");`,choices:["{hp} left","7 left","hp left","Nothing. It does not build."],answer:0,why:["There is no $ in front of the string, so the braces and the letters inside them are ordinary text.",'That needs $"{hp} left", with the $ in front.',"The braces are in the string too, and they print along with hp.","A string can hold braces. It builds with no error or warning."],verify:{out:"{hp} left"}},{type:"mcq",id:"variables-3-q3",question:"The player types `2.5`. What happens?",code:`int arrows = int.Parse(Console.ReadLine());
Console.WriteLine(arrows * 2);`,choices:["It builds, then crashes on line 1 with FormatException.","It prints 5.","It prints 4.","It does not build."],answer:0,why:['int.Parse reads whole numbers only. "2.5" is not one, so the program stops when line 1 runs.',"5 would need double.Parse, and a double variable to hold 2.5.","int.Parse does not drop the decimal part the way int division does. It stops the program.","The compiler cannot know what will be typed. It gives warning CS8604 and builds."],verify:{stdin:`2.5
`,crash:"FormatException",warning:"CS8604"}},{type:"mcq",id:"variables-3-q4",question:"What is printed?",code:`int a = 4;
int b = 3;
Console.WriteLine($"{a}{b} and {a + b}");`,choices:["43 and 7","7 and 7","43 and 43","{a}{b} and {a + b}"],answer:0,why:["{a}{b} puts 4 and then 3 into the text side by side. {a + b} works out 4 + 3 first, then puts 7 there.","Each pair of braces puts in its own value. {a}{b} is two values next to each other.","Inside one pair of braces, a + b is int arithmetic, so it is 7.","The $ in front makes C# fill in the braces."],verify:{out:"43 and 7"}},{type:"parsons",id:"variables-3-p1",prompt:"Put the lines in order so the program prints `Rook hits for 4.` and then `The Grub has 2 left.`",lines:['string name = "Rook";',"int attack = 4;","int grubHp = 6;",'Console.WriteLine($"{name} hits for {attack}.");',"grubHp = grubHp - attack;",'Console.WriteLine($"The Grub has {grubHp} left.");'],distractors:['Console.WriteLine("{name} hits for {attack}.");'],expect:{out:`Rook hits for 4.
The Grub has 2 left.`}},{type:"exercise",id:"variables-3-e1",prompt:"A potion costs `price` gold, the party buys `count` of them, and pays `paid`. Write `Receipt` so it returns one line like `Total: 45, change: 5`, built with an interpolated string.",starter:`string Receipt(int price, int count, int paid)
{
    return "?";
}`,solution:`string Receipt(int price, int count, int paid)
{
    int total = price * count;
    return $"Total: {total}, change: {paid - total}";
}`,tests:[{call:"Receipt(15, 3, 50)",expect:"Total: 45, change: 5"},{call:"Receipt(10, 2, 20)",expect:"Total: 20, change: 0"},{call:"Receipt(7, 4, 30)",expect:"Total: 28, change: 2"}],hints:["Work out the total first: `int total = price * count;`","Braces can hold arithmetic, so the change can go straight into the text as `{paid - total}`."]},{type:"summary",items:['`Console.ReadLine()` gives back what the player typed as a `string`, even when it is digits: `"7" + 1` is `71`.',"`int.Parse(Console.ReadLine())` reads a whole number, and `double.Parse` reads one with a decimal point.","`int.Parse` on input like `ten` or `3.5` builds, then crashes with `FormatException`.","`warning CS8600` and `warning CS8604` on these lines are warnings. The program builds and runs.",'`$"{name} has {hp} health."` puts each value in place of its braces. Without the `$`, the braces print as typed.']}]};var tl={id:"if-1",chapter:2,number:"2.1",title:"if and else, and comparing two values",from:"Review 2 \xB7 Day 0",minutes:25,skills:[],goals:["Write an `if` with an `else` and say which block runs","Compare two values with `<`, `<=`, `>`, `>=`, `==`, and `!=`","Tell `=` (store) from `==` (compare)","Test a condition with the number right on its boundary"],blocks:[{type:"text",md:"An `if` runs a block of code only when its **condition** is true. The condition goes in parentheses. The block goes in braces, each brace on its own line."},{type:"code",code:`int hp = 3;
if (hp <= 3)
{
    Console.WriteLine("Rook is badly hurt.");
}
Console.WriteLine("The fight goes on.");`,expect:{out:`Rook is badly hurt.
The fight goes on.`}},{type:"text",md:"Change the `3` on line 1 to `9` and run it again. The block is skipped, and the last line, outside the braces, runs either way."},{type:"text",md:"## Comparing\n\nA condition compares two values, and the answer is a `bool`: `true` or `false`.\n\n- `<` less than, `<=` less than or equal to\n- `>` greater than, `>=` greater than or equal to\n- `==` equal to, `!=` not equal to"},{type:"code",code:`int hp = 8;
Console.WriteLine(hp < 8);
Console.WriteLine(hp <= 8);
Console.WriteLine(hp == 8);
Console.WriteLine(hp != 8);`,expect:{out:`False
True
True
False`}},{type:"recipe",title:"if and else",template:`if ({condition})
{
    {runs when the condition is true}
}
else
{
    {runs when the condition is false}
}`,parts:[{slot:"{condition}",meaning:"a comparison, or anything else that is `true` or `false`, always in parentheses"},{slot:"if block",meaning:"runs only when the condition is `true`"},{slot:"else block",meaning:"runs only when the condition is `false`. It is optional."}]},{type:"text",md:"With an `else`, exactly one of the two blocks runs. Step through this one and watch which lines the arrow skips."},{type:"step",code:`int hp = 8;
int damage = 5;
hp = hp - damage;
if (hp <= 0)
{
    Console.WriteLine("Hero falls.");
}
else
{
    Console.WriteLine("Hero has " + hp + " left.");
}
Console.WriteLine("Next turn.");`,notes:{3:"An Ogre hits for 5. hp is now 3.",4:"`3 <= 0` is false, so the block under the if is skipped.",10:"The else block runs, because the condition was false.",12:"Outside both blocks. This line runs whichever block ran."},expect:{out:`Hero has 3 left.
Next turn.`}},{type:"note",kind:"trap",md:"One `=` stores. Two, `==`, compare. `if (hp = 0)` tries to store 0 in `hp`, and the build stops:\n\n`CS0029: Cannot implicitly convert type 'int' to 'bool'`\n\nThe condition has to be `true` or `false`, and storing 0 gives the `int` 0."},{type:"code",code:`int hp = 3;
if (hp = 0)
{
    Console.WriteLine("Rook falls.");
}`,expect:{error:"CS0029"}},{type:"text",md:"## On the boundary\n\n`>` and `>=` give different answers only when the two sides are equal. The door opens for 5 keys or more, and the party has exactly 5:"},{type:"code",code:`int keys = 5;
if (keys > 5)
{
    Console.WriteLine("The door opens.");
}
else
{
    Console.WriteLine("The door stays shut.");
}`,expect:{out:"The door stays shut."}},{type:"text",md:"`5 > 5` is false, so it prints `The door stays shut.` The rule says 5 or more, which is `keys >= 5`. Change the `>` to `>=` and it prints `The door opens.` Test every condition with the number on its boundary and with one on each side of it."},{type:"text",md:"## Comparing strings\n\n`==` works on strings too. It compares every character, and a capital letter is a different character."},{type:"code",code:`string answer = "Open";
if (answer == "open")
{
    Console.WriteLine("The gate swings open.");
}
else
{
    Console.WriteLine("Nothing happens.");
}`,expect:{out:"Nothing happens."}},{type:"text",md:'`"Open"` and `"open"` differ in their first character, so `==` is false. `answer.ToLower()` gives back the string in small letters, so `answer.ToLower() == "open"` is true for `Open`, `OPEN`, and `open`.'},{type:"code",code:`string answer = "OPEN";
Console.WriteLine(answer == "open");
Console.WriteLine(answer.ToLower() == "open");`,expect:{out:`False
True`}},{type:"mcq",id:"if-1-q1",question:"What is printed?",code:`int hp = 4;
if (hp > 4)
{
    Console.WriteLine("steady");
}
else
{
    Console.WriteLine("shaky");
}`,choices:["shaky","steady","steady and then shaky","Nothing is printed."],answer:0,why:["4 > 4 is false, because 4 is not greater than itself. The else block runs.","steady needs hp > 4 to be true. 4 is on the boundary, and > leaves it out.","With an else, exactly one of the two blocks runs.","When the condition is false, the else block runs."],verify:{out:"shaky"}},{type:"mcq",id:"if-1-q2",question:"What happens?",code:`int hp = 5;
if (hp <= 0);
{
    Console.WriteLine("Rook falls.");
}`,choices:["It prints Rook falls., and the build gives warning CS0642: Possible mistaken empty statement.","It prints nothing, because 5 <= 0 is false.","It does not build.","It builds, then crashes when it runs."],answer:0,why:["The ; ends the if with an empty statement. The braces below are a plain block that always runs.","The if controls only the empty statement before its ;. The block after it is not part of the if.","CS0642 is a warning, not an error, so the program builds.","Nothing in it can fail at run time. It prints one line."],verify:{out:"Rook falls.",warning:"CS0642"}},{type:"mcq",id:"if-1-q3",question:"What is printed?",code:`string day = "friday";
if (day == "Friday")
{
    Console.WriteLine("Market day");
}
else
{
    Console.WriteLine("Closed");
}`,choices:["Closed","Market day","Market day and then Closed","Nothing. It does not build."],answer:0,why:['"friday" and "Friday" differ in their first letter, so == is false.',"== on strings counts capital letters. The two strings are not equal.","With an else, exactly one of the two blocks runs.","== between two strings builds and gives true or false."],verify:{out:"Closed"}},{type:"mcq",id:"if-1-q4",question:"`arrows` is an `int`. Which condition is true when `arrows` is 0, and false for every other number?",choices:["arrows == 0","arrows = 0","arrows <= 0","arrows != 0"],mono:!0,answer:0,why:["== compares and gives true only when the two sides are equal.","One = stores 0 in arrows. Inside an if it does not build (CS0029).","This is also true for -1, -2, and every other negative number.","!= means not equal, so it is false at 0 and true everywhere else."],verify:{cases:[{run:`int arrows = 0;
Console.WriteLine(arrows == 0);
arrows = 1;
Console.WriteLine(arrows == 0);`,out:`True
False`},{run:`int arrows = 0;
if (arrows = 0)
{
    Console.WriteLine("none");
}`,error:"CS0029"},{run:`int arrows = -1;
Console.WriteLine(arrows <= 0);`,out:"True"},{run:`int arrows = 0;
Console.WriteLine(arrows != 0);`,out:"False"}]}},{type:"parsons",id:"if-1-p1",prompt:"Put the lines in order so the program prints `The torch is lit.`",lines:["int torches = 2;","if (torches > 0)","{",'    Console.WriteLine("The torch is lit.");',"}","else","{",'    Console.WriteLine("It is dark.");',"}"],distractors:["if (torches = 0)"],expect:{out:"The torch is lit."}},{type:"exercise",id:"if-1-e1",prompt:'The vault door opens for 3 keys or more. Write an `if` so that `result` becomes `"open"` when `keys` is 3 or more. Otherwise it stays `"locked"`.',starter:`string Door(int keys)
{
    string result = "locked";
    return result;
}`,solution:`string Door(int keys)
{
    string result = "locked";
    if (keys >= 3)
    {
        result = "open";
    }
    return result;
}`,tests:[{call:"Door(3)",expect:"open"},{call:"Door(2)",expect:"locked"},{call:"Door(10)",expect:"open"},{call:"Door(0)",expect:"locked"}],hints:['Inside the `if`, change `result` with no `string` in front: `result = "open";`',"3 is on the boundary, and 3 keys opens the door. Which of `>` and `>=` is true for 3?"]},{type:"summary",items:["`if (condition)` runs its block only when the condition is `true`. The `else` block runs only when it is `false`.","The comparisons are `<`, `<=`, `>`, `>=`, `==`, and `!=`, and each one gives `true` or `false`.","`=` stores and `==` compares. `if (hp = 0)` does not build (CS0029).","`keys > 5` is false when `keys` is 5. Test a condition with the boundary number.",'`==` on strings counts capital letters: `"Open" == "open"` is false.',"A `;` right after `if (...)` ends the `if`, and the block below it always runs (warning CS0642)."]}]};var nl={id:"if-2",chapter:2,number:"2.2",title:"else if: the first true test wins",from:"Review 2 \xB7 Day 0",minutes:25,skills:["wr-logic"],goals:["Write an `if` / `else if` / `else` chain","Say which block of a chain runs for a value, and which tests are never asked","Put the tests of a chain in an order that gives every value the right answer","Tell a chain from a row of separate `if`s"],blocks:[{type:"text",md:"An `else if` adds another test to an `if`. C# asks the tests from the top and runs the block of the **first** one that is true. Every test below that one is skipped. A last `else` runs only when every test was false."},{type:"recipe",title:"A chain",template:`if ({test 1})
{
    {runs when test 1 is true}
}
else if ({test 2})
{
    {runs when test 1 is false and test 2 is true}
}
else
{
    {runs when every test is false}
}`,parts:[{slot:"{test 1}",meaning:"asked first, every time"},{slot:"else if",meaning:"asked only when every test above it was false. A chain can have as many as it needs."},{slot:"else",meaning:"optional. Runs when no test was true."}]},{type:"text",md:'## The difficulty line\n\nThis chain has no `else`. `difficulty` starts as `"normal"`, and the chain may change it.'},{type:"code",code:`int maxHp = 10;
string difficulty = "normal";
if (maxHp >= 12)
{
    difficulty = "easy";
}
else if (maxHp <= 6)
{
    difficulty = "hard";
}
Console.WriteLine("Difficulty: " + difficulty);`,expect:{out:"Difficulty: normal"}},{type:"text",md:'10 is not 12 or more and not 6 or less, so neither block runs and `difficulty` keeps `"normal"`. Change line 1 to `int maxHp = 12;` and it prints `Difficulty: easy`. The first test was true, so `maxHp <= 6` was never asked.'},{type:"text",md:"## Four answers\n\nA monster's health decides how much of a threat it is: 3 or less is `weak`, 4 to 8 is `fair`, 9 to 15 is `tough`, and more than 15 is `deadly`. Step through it with a monster at 6 health."},{type:"step",code:`int monsterHp = 6;
if (monsterHp <= 3)
{
    Console.WriteLine("weak");
}
else if (monsterHp <= 8)
{
    Console.WriteLine("fair");
}
else if (monsterHp <= 15)
{
    Console.WriteLine("tough");
}
else
{
    Console.WriteLine("deadly");
}`,notes:{2:"`6 <= 3` is false. The chain moves to the next test.",6:"`6 <= 8` is true. This is the first true test, so its block runs.",8:"After this block the chain is finished. `monsterHp <= 15` is never asked."},expect:{out:"fair"}},{type:"text",md:"6 also passes `monsterHp <= 15`. It prints `fair` because `monsterHp <= 8` comes first. When `monsterHp <= 8` is asked, the chain already knows `monsterHp` is more than 3, so the test needs no lower limit."},{type:"text",md:"## Order matters\n\nHere is the same chain with the `tough` test moved to the top."},{type:"code",code:`int monsterHp = 6;
if (monsterHp <= 15)
{
    Console.WriteLine("tough");
}
else if (monsterHp <= 3)
{
    Console.WriteLine("weak");
}
else if (monsterHp <= 8)
{
    Console.WriteLine("fair");
}
else
{
    Console.WriteLine("deadly");
}`,expect:{out:"tough"}},{type:"note",kind:"trap",md:"6 is 15 or less, so the first test is true and the chain prints `tough`. Every monster with 15 health or less is now `tough`, and `weak` and `fair` can never print. It builds and runs with no error or warning. With `<=` tests, ask the smallest number first. With `>=` tests, ask the largest first."},{type:"text",md:"## else if or a second if\n\nAn `if` with no `else` in front of it is a separate question, asked every time. When several are true, all of their blocks run, and each one stores over the one before."},{type:"code",code:`int monsterHp = 2;
string threat = "deadly";
if (monsterHp <= 3)
{
    threat = "weak";
}
if (monsterHp <= 8)
{
    threat = "fair";
}
if (monsterHp <= 15)
{
    threat = "tough";
}
Console.WriteLine(threat);`,expect:{out:"tough"}},{type:"text",md:'2 passes all three tests, so all three blocks run, and the last one stores `"tough"`. Put `else` in front of the second and third `if` and it prints `weak`.'},{type:"note",kind:"trap",md:"Inside the blocks, change `threat` with no type in front. `string threat = \"weak\";` inside a block asks for a second variable named `threat`, and the build stops:\n\n`CS0136: A local or parameter named 'threat' cannot be declared in this scope because that name is used in an enclosing local scope to define a local or parameter`"},{type:"code",code:`int monsterHp = 2;
string threat = "deadly";
if (monsterHp <= 3)
{
    string threat = "weak";
}
Console.WriteLine(threat);`,expect:{error:"CS0136"}},{type:"ap",md:"A **logic error** builds and runs and gives the wrong answer, with no message. The 2025 exam (Set 2, 2(b)) asked for a change to a code segment in your Personalized Project Reference that would cause a logic error, and why. When the segment has an `if` chain, moving a test is one answer: put `monsterHp <= 15` first, and a monster with 6 health prints `tough`, because the chain stops at the first true test and never asks `monsterHp <= 8`. Name the input and say what comes out wrong."},{type:"mcq",id:"if-2-q1",question:"What is printed?",code:`int gold = 40;
if (gold >= 50)
{
    Console.WriteLine("rich");
}
else if (gold >= 20)
{
    Console.WriteLine("comfortable");
}
else if (gold >= 10)
{
    Console.WriteLine("scraping by");
}
else
{
    Console.WriteLine("broke");
}`,choices:["comfortable","comfortable and then scraping by","rich","broke"],answer:0,why:["40 >= 50 is false. 40 >= 20 is true, so that block runs and the chain is finished.","40 >= 10 is also true, but the chain stopped at the first true test.","rich needs 50 or more.","else runs only when every test is false, and 40 >= 20 is true."],verify:{out:"comfortable"}},{type:"mcq",id:"if-2-q2",question:"What is printed?",code:`int hp = 0;
string mood = "fine";
if (hp <= 0)
{
    mood = "down";
}
if (hp <= 5)
{
    mood = "hurt";
}
Console.WriteLine(mood);`,choices:["hurt","down","fine","downhurt"],answer:0,why:['These are two separate ifs. Both are true for 0, so both blocks run, and the second stores "hurt" over "down".',"down would be right with else in front of the second if.","0 <= 0 is true, so mood changes.","Each block stores a whole new value in mood. Nothing joins them."],verify:{out:"hurt"}},{type:"mcq",id:"if-2-q3",question:"`x` is an `int`. When does this code print `B`?",code:`if (x > 10)
{
    Console.WriteLine("A");
}
else if (x > 5)
{
    Console.WriteLine("B");
}`,choices:["When x is 6, 7, 8, 9, or 10","When x is more than 5, 11 and up included","When x is more than 10","When x is 5 or less"],answer:0,why:["The else if is asked only when x > 10 was false, so x is 10 or less there. x > 5 then leaves 6 to 10.","For 11 and up, x > 10 is true, so the chain prints A and stops.","More than 10 prints A.","For 5 or less, both tests are false and nothing prints."],verify:{cases:[{run:`int x = 6;
if (x > 10)
{
    Console.WriteLine("A");
}
else if (x > 5)
{
    Console.WriteLine("B");
}
x = 10;
if (x > 10)
{
    Console.WriteLine("A");
}
else if (x > 5)
{
    Console.WriteLine("B");
}`,out:`B
B`},{run:`int x = 11;
if (x > 10)
{
    Console.WriteLine("A");
}
else if (x > 5)
{
    Console.WriteLine("B");
}`,out:"A"},{run:`int x = 5;
if (x > 10)
{
    Console.WriteLine("A");
}
else if (x > 5)
{
    Console.WriteLine("B");
}`,out:""}]}},{type:"mcq",id:"if-2-q4",question:"The plan: level 6 and up meets an Ogre, levels 3 to 5 meet a Wolf, and below 3 a Grub. What does this print?",code:`int level = 9;
if (level >= 3)
{
    Console.WriteLine("Wolf");
}
else if (level >= 6)
{
    Console.WriteLine("Ogre");
}
else
{
    Console.WriteLine("Grub");
}`,choices:["Wolf","Ogre","Wolf and then Ogre","Grub"],answer:0,why:["9 >= 3 is true, and it is the first test, so Wolf prints and the chain stops. With >= tests, the largest number has to come first.","Ogre is what the plan wants, but level >= 6 is never asked: level >= 3 was already true.","A chain runs one block at most.","else runs only when every test is false."],verify:{out:"Wolf"}},{type:"parsons",id:"if-2-p1",prompt:"Put the lines in order so the program prints `The torch flickers.`",lines:["int turns = 2;","if (turns == 0)","{",'    Console.WriteLine("The torch is out.");',"}","else if (turns <= 3)","{",'    Console.WriteLine("The torch flickers.");',"}"],distractors:["else if (turns = 3)"],expect:{out:"The torch flickers."}},{type:"exercise",id:"if-2-e1",prompt:'Write a chain so `HealthWord` returns `"down"` for 0 or less, `"critical"` for 1 to 3, `"wounded"` for 4 to 7, and `"fine"` for 8 or more.',starter:`string HealthWord(int hp)
{
    string word = "fine";
    return word;
}`,solution:`string HealthWord(int hp)
{
    string word = "fine";
    if (hp <= 0)
    {
        word = "down";
    }
    else if (hp <= 3)
    {
        word = "critical";
    }
    else if (hp <= 7)
    {
        word = "wounded";
    }
    return word;
}`,tests:[{call:"HealthWord(0)",expect:"down"},{call:"HealthWord(-2)",expect:"down"},{call:"HealthWord(3)",expect:"critical"},{call:"HealthWord(4)",expect:"wounded"},{call:"HealthWord(7)",expect:"wounded"},{call:"HealthWord(8)",expect:"fine"}],hints:["Ask the smallest boundary first: `hp <= 0`, then `hp <= 3`, then `hp <= 7`.",'`word` already holds `"fine"`, so the chain needs no `else`.',"If every number from 1 to 7 gives the same word, a later test is catching it first, or the chain is separate `if`s."]},{type:"summary",items:["A chain asks its tests from the top and runs only the block of the first true one.","Tests below the first true one are never asked. `else` runs only when every test was false.","With `<=` tests, put the smallest number first. A larger one first claims every value below it.","Separate `if`s are each asked every time, and a later block stores over an earlier one.","Inside a block, change a variable with no type in front. `string threat = ...` there does not build (CS0136).","A wrong order builds and runs with no message: a logic error."]}]};var sl={id:"if-3",chapter:2,number:"2.3",title:"And, or, not, and an if inside an if",from:"Review 2 \xB7 Day 0",minutes:25,skills:[],goals:["Join two conditions with `&&` (and) or `||` (or)","Store a condition in a `bool` variable and flip it with `!`","Put an `if` inside another `if` and say when the inner one is asked"],blocks:[{type:"text",md:"Three operators combine conditions:\n\n- `&&` (and) is true when both sides are true.\n- `||` (or) is true when at least one side is true.\n- `!` (not) turns `true` into `false` and `false` into `true`."},{type:"code",code:`int hp = 6;
int potions = 0;
Console.WriteLine(hp > 0 && potions > 0);
Console.WriteLine(hp > 0 || potions > 0);
Console.WriteLine(!(hp > 0));`,expect:{out:`False
True
False`}},{type:"text",md:`## Two rules in one test

The rope bridge holds a party at level 5 or above at any time. At level 3 or 4 it holds them only by day.`},{type:"code",code:`int level = 3;
string time = "day";
if (level >= 5 || (level >= 3 && time == "day"))
{
    Console.WriteLine("The bridge holds.");
}
else
{
    Console.WriteLine("The bridge creaks. Turn back.");
}`,expect:{out:"The bridge holds."}},{type:"text",md:'`level >= 5` is false, so `||` checks its right side. Inside the parentheses, `level >= 3` and `time == "day"` are both true, so the `&&` is true, and the whole test is true. Change `"day"` on line 2 to `"Day"` and it prints `The bridge creaks. Turn back.`: `==` counts the capital D.'},{type:"note",kind:"trap",md:"Each side of `&&` and `||` has to be a whole condition. `hp > 0 && < 10` reads like English, and the build stops with `CS1525: Invalid expression term '<'`. Write the name on both sides: `hp > 0 && hp < 10`.\n\nOne `=` on one side stops it too. `hp <= 8 && potions = 0` gives `CS0019: Operator '&&' cannot be applied to operands of type 'bool' and 'int'`. Write `potions == 0`."},{type:"code",code:`int hp = 3;
if (hp > 0 && < 10)
{
    Console.WriteLine("Rook can still fight.");
}`,expect:{error:"CS1525"}},{type:"text",md:"## bool variables\n\nA condition gives a value, `true` or `false`, and a `bool` variable can hold it. That gives the condition a name. `!` in front of it reads as *not*."},{type:"recipe",title:"Storing a condition",template:"bool {name} = {condition};",parts:[{slot:"{name}",meaning:"a name that reads as a yes or no question, like `hasRope` or `canFight`"},{slot:"{condition}",meaning:"a comparison, worked out once, when this line runs"}]},{type:"code",code:`string answer = "yes";
bool hasRope = answer == "yes";
Console.WriteLine(hasRope);
if (!hasRope)
{
    Console.WriteLine("The party waits at the cliff.");
}
else
{
    Console.WriteLine("The party climbs down.");
}`,expect:{out:`True
The party climbs down.`}},{type:"text",md:'Line 2 works out `answer == "yes"` and stores `true`. `!hasRope` is `false`, so the `else` block runs.'},{type:"text",md:"## An if inside an if\n\nAn `if` can go inside the block of another `if`. The inner one is asked only when the outer block runs. Step through it: `hasRope` is true, so the outer `else` block runs, and the inner `if` compares `hp`."},{type:"step",code:`bool hasRope = true;
int hp = 4;
if (!hasRope)
{
    Console.WriteLine("The party waits at the cliff.");
}
else
{
    if (hp < 5)
    {
        Console.WriteLine("Mote climbs down with help.");
    }
    else
    {
        Console.WriteLine("Mote climbs down.");
    }
}`,notes:{3:"hasRope is true, so `!hasRope` is false. The first block is skipped.",9:"The outer else block runs, so this inner if is asked. `4 < 5` is true.",11:"The inner if block runs. The inner else is skipped."},expect:{out:"Mote climbs down with help."}},{type:"text",md:"The same choices fit in one chain: `if (!hasRope)`, then `else if (hp < 5)`, then `else`. Either way, when `hasRope` is false the first block runs and `hp` is never compared with anything."},{type:"mcq",id:"if-3-q1",question:"What is printed?",code:`int hp = 5;
int potions = 2;
if (hp < 3 || potions == 0)
{
    Console.WriteLine("retreat");
}
else
{
    Console.WriteLine("fight on");
}`,choices:["fight on","retreat","retreat and then fight on","Nothing is printed."],answer:0,why:["5 < 3 is false and 2 == 0 is false. || needs at least one true side, so the else block runs.","retreat needs hp below 3 or no potions. Neither is the case.","With an else, exactly one of the two blocks runs.","When the condition is false, the else block runs."],verify:{out:"fight on"}},{type:"mcq",id:"if-3-q2",question:"What is printed?",code:`string answer = "Yes";
bool hasKey = answer == "yes";
if (!hasKey)
{
    Console.WriteLine("locked out");
}
else
{
    Console.WriteLine("inside");
}`,choices:["locked out","inside","False","Nothing. It does not build."],answer:0,why:['"Yes" and "yes" differ in the capital Y, so hasKey is false. !hasKey is true, and the first block runs.',"inside would print for an answer of yes in small letters.","hasKey is false, but nothing prints hasKey.","A bool can hold the result of ==, and ! works on a bool. It builds."],verify:{out:"locked out"}},{type:"mcq",id:"if-3-q3",question:"`hp` is an `int`. Which condition is true when `hp` is from 1 to 9, and false for every other number?",choices:["hp > 0 && hp < 10","hp > 0 || hp < 10","hp > 0 && < 10","!(hp > 0) && hp < 10"],mono:!0,answer:0,why:["Both sides have to be true: more than 0 and less than 10 leaves 1 to 9.","Every int is more than 0 or less than 10, so this is always true.","The right side is not a whole condition. The build stops with CS1525.","!(hp > 0) is true for 0 and below, so this is true for 0 and every negative number."],verify:{cases:[{run:`int hp = 0;
Console.WriteLine(hp > 0 && hp < 10);
hp = 1;
Console.WriteLine(hp > 0 && hp < 10);
hp = 9;
Console.WriteLine(hp > 0 && hp < 10);
hp = 10;
Console.WriteLine(hp > 0 && hp < 10);`,out:`False
True
True
False`},{run:`int hp = 0;
Console.WriteLine(hp > 0 || hp < 10);
hp = 10;
Console.WriteLine(hp > 0 || hp < 10);
hp = -5;
Console.WriteLine(hp > 0 || hp < 10);`,out:`True
True
True`},{run:`int hp = 5;
Console.WriteLine(hp > 0 && < 10);`,error:"CS1525"},{run:`int hp = 0;
Console.WriteLine(!(hp > 0) && hp < 10);
hp = -3;
Console.WriteLine(!(hp > 0) && hp < 10);
hp = 5;
Console.WriteLine(!(hp > 0) && hp < 10);`,out:`True
True
False`}]}},{type:"mcq",id:"if-3-q4",question:"What is printed?",code:`bool hasTorch = false;
int hp = 9;
if (hasTorch)
{
    if (hp > 5)
    {
        Console.WriteLine("explore");
    }
}
else
{
    Console.WriteLine("wait");
}`,choices:["wait","explore","explore and then wait","Nothing is printed."],answer:0,why:["hasTorch is false, so the outer else runs. The inner if is never asked.","explore needs the outer test to be true first. hp > 5 is never checked.","The outer if and else are one choice: one of their two blocks runs.","The outer test is false, and the outer if has an else, which prints wait."],verify:{out:"wait"}},{type:"parsons",id:"if-3-p1",prompt:"Put the lines in order so the program prints `False` and then `Out of arrows.`",lines:["int arrows = 0;","bool canShoot = arrows > 0;","Console.WriteLine(canShoot);","if (!canShoot)","{",'    Console.WriteLine("Out of arrows.");',"}"],distractors:["if (canShoot)"],expect:{out:`False
Out of arrows.`}},{type:"exercise",id:"if-3-e1",prompt:'The vault opens for level 5 and up on any night. At level 3 or 4 it opens only when `moon` is `"full"`. At level 2 and below it never opens. Write `Vault` so `result` becomes `"open"` when the vault opens and stays `"shut"` otherwise.',starter:`string Vault(int level, string moon)
{
    string result = "shut";
    return result;
}`,solution:`string Vault(int level, string moon)
{
    string result = "shut";
    if (level >= 5 || (level >= 3 && moon == "full"))
    {
        result = "open";
    }
    return result;
}`,tests:[{call:'Vault(5, "new")',expect:"open"},{call:'Vault(9, "full")',expect:"open"},{call:'Vault(3, "full")',expect:"open"},{call:'Vault(4, "new")',expect:"shut"},{call:'Vault(3, "Full")',expect:"shut"},{call:'Vault(2, "full")',expect:"shut"}],hints:["There are two ways in: `level >= 5`, or level 3 or more with a full moon. Join the two ways with `||`.","The second way is two conditions that both have to be true, joined with `&&` and wrapped in parentheses.",'`Vault(3, "Full")` should be `"shut"`: compare `moon` with `==`, which counts the capital F.']},{type:"summary",items:["`a && b` is true only when both are true. `a || b` is true when at least one is.","`!` flips a `bool`: `!(hp > 0)` is true when `hp` is 0 or less.","Each side of `&&` or `||` is a whole condition. `hp > 0 && < 10` does not build (CS1525).",'`bool hasRope = answer == "yes";` stores the result of the comparison, `true` or `false`.',"An `if` inside another `if` is asked only when the outer block runs."]}]};var al={id:"functions-1",chapter:3,number:"3.1",title:"Define a function, then call it",from:"Functions 1 \xB7 Day 1",minutes:20,skills:[],goals:["Define a function with no parameters","Call a function, and say what runs and in what order","Trace a function that calls another function","Fix `CS0103` and `CS0201` in a call"],blocks:[{type:"text",md:"A **function** is a block of code with a name. You write it once, in a **definition**, and run it as many times as you like, each time with a **call**."},{type:"recipe",title:"Defining a function with no parameters",template:`void {Name}()
{
    {Body}
}`,parts:[{slot:"void",meaning:"this function hands nothing back: it only does something, like printing"},{slot:"{Name}",meaning:"the function's name. C# function names start with a capital letter: `PrintRule`, `PrintCampSign`."},{slot:"()",meaning:"empty parentheses: the function takes nothing in"},{slot:"{Body}",meaning:"the statements between the braces. They run, top to bottom, every time the function is called."}]},{type:"text",md:"Run this program. It defines one function."},{type:"code",code:`void PrintRule()
{
    Console.WriteLine("====================");
}`,expect:{out:"",warning:"CS8321"}},{type:"text",md:"Nothing prints. The build even warns: `CS8321: The local function 'PrintRule' is declared but never used`. The definition tells the computer how to print the line. Nothing has told it when.\n\nA call is the function's name, the parentheses, and a semicolon: `PrintRule();`. Add one above the definition and run it again."},{type:"code",code:`PrintRule();

void PrintRule()
{
    Console.WriteLine("====================");
}`,expect:{out:"===================="}},{type:"text",md:`## A function that calls a function

The body of a function can call another function. Step through this program and watch the yellow line jump into a body and come back.`},{type:"step",code:`PrintCampSign();
PrintCampSign();

void PrintCampSign()
{
    Console.WriteLine("  CAMP: rest here");
    PrintRule();
}

void PrintRule()
{
    Console.WriteLine("====================");
}`,notes:{1:"A call. The computer goes to the body of PrintCampSign and runs it from the top.",6:"Prints the first line of the sign.",7:"A call inside a function. The computer goes to PrintRule, runs its body, and comes back to the line after this one.",12:"PrintRule's only line. When the body ends, the computer goes back to where the call came from.",2:"The second call runs the whole body of PrintCampSign again. The body was typed once."},expect:{out:`  CAMP: rest here
====================
  CAMP: rest here
====================`}},{type:"text",md:"Each call to `PrintCampSign` puts two lines on the screen, and its body has one `Console.WriteLine`. The second line comes from the call to `PrintRule` inside it.\n\n`PrintRule` is defined below the function that calls it, and the program builds. The order you define functions in does not matter. The order of the calls is the order things happen on the screen."},{type:"code",code:`PrintRule();
PrintCaveName();
PrintRule();

void PrintCaveName()
{
    Console.WriteLine("  THE GRUB CAVES");
}

void PrintRule()
{
    Console.WriteLine("====================");
}`,expect:{out:`====================
  THE GRUB CAVES
====================`}},{type:"text",md:"## Two mistakes in a call\n\nThis call has a lowercase `s` where the definition has a capital `S`."},{type:"code",code:`PrintCampsign();

void PrintCampSign()
{
    Console.WriteLine("  CAMP: rest here");
}`,expect:{error:"CS0103"}},{type:"text",md:"It does not build: `CS0103: The name 'PrintCampsign' does not exist in the current context`. The computer does not guess. One letter off, and as far as it knows there is no such function. Put the name in the call next to the name in the definition and compare them letter by letter."},{type:"note",kind:"trap",md:"A name without parentheses is not a call. `PrintCampSign;` does not build: `CS0201: Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement`. The parentheses make it a call. Run the program below, then add `()`."},{type:"code",code:`PrintCampSign;

void PrintCampSign()
{
    Console.WriteLine("  CAMP: rest here");
}`,expect:{error:"CS0201"}},{type:"mcq",id:"functions-1-q1",question:"How many lines does this program print?",code:`PrintWarning();
PrintWarning();
PrintWarning();

void PrintWarning()
{
    Console.WriteLine("A Bat circles overhead.");
    PrintRule();
}

void PrintRule()
{
    Console.WriteLine("~~~~~~~~");
}`,choices:["6","3","2","0"],answer:0,why:["Each call to PrintWarning prints its own line and then calls PrintRule, which prints one more. Three calls, two lines each.","3 is the number of calls. Each call prints two lines, because PrintWarning calls PrintRule.","2 is the number of Console.WriteLine statements in the program. PrintWarning runs three times.","The calls are above the definitions, and that is fine. Definition order does not matter."],verify:{out:`A Bat circles overhead.
~~~~~~~~
A Bat circles overhead.
~~~~~~~~
A Bat circles overhead.
~~~~~~~~`}},{type:"mcq",id:"functions-1-q2",question:"What does this program print?",code:`void PrintTorch()
{
    Console.WriteLine("You light a torch.");
}

void PrintRope()
{
    Console.WriteLine("You tie a rope.");
}

PrintRope();
PrintTorch();`,choices:["The rope line, then the torch line.","The torch line, then the rope line.","Nothing. A call has to come before the definitions.","It does not build, because PrintTorch is defined before it is called."],answer:0,why:["PrintRope is called first, so its line prints first. The order of the calls decides the order on the screen.","PrintTorch is defined first, but the order of the definitions does not matter. PrintRope is called first.","Calls can go above or below the definitions. These two calls run.","A function can be defined anywhere in the program. This builds."],verify:{out:`You tie a rope.
You light a torch.`}},{type:"mcq",id:"functions-1-q3",question:"What happens?",code:`printRule();

void PrintRule()
{
    Console.WriteLine("====================");
}`,choices:["It does not build: the name 'printRule' does not exist in the current context (CS0103).","It prints the row of = signs.","It builds and prints nothing.","It builds, then crashes when the call runs."],answer:0,why:["printRule and PrintRule differ in their first letter, and C# treats them as two different names. No function is called printRule.","The call has a lowercase p. As far as C# knows, there is no function with that name.","A misspelled name stops the build. Nothing runs.","The compiler finds the missing name before the program runs."],verify:{error:"CS0103"}},{type:"parsons",id:"functions-1-p1",prompt:"Put the lines in order so the program prints `The cave mouth is dark.` and then `~~~~~~~~~~`.",lines:["PrintEntrance();","void PrintEntrance()","{",'    Console.WriteLine("The cave mouth is dark.");',"    PrintRule();","}","void PrintRule()","{",'    Console.WriteLine("~~~~~~~~~~");',"}"],distractors:["    PrintRule;"],expect:{out:`The cave mouth is dark.
~~~~~~~~~~`}},{type:"exercise",id:"functions-1-e1",prompt:"In an exercise, a function hands its text back with `return` instead of printing it, so the test can check it. `return` is section 3.4.\n\n`Divider` is finished: it returns `~~~~~`. Change `Banner` so it returns `~~~~~ QUESTS ~~~~~`. Build it from two calls to `Divider`, with the text in between joined by `+`. Do not type the tildes in `Banner`.",starter:`string Divider()
{
    return "~~~~~";
}

string Banner()
{
    return "?";
}`,solution:`string Divider()
{
    return "~~~~~";
}

string Banner()
{
    return Divider() + " QUESTS " + Divider();
}`,tests:[{call:"Divider()",expect:"~~~~~"},{call:"Banner()",expect:"~~~~~ QUESTS ~~~~~"}],hints:["A call is the name and the parentheses: `Divider()`.",'The spaces belong to the text in the middle: `" QUESTS "`, with a space on each side.']},{type:"summary",items:["`void PrintRule()` and a body in braces is a definition. Nothing in the body runs until a call.","A call is the name, the parentheses, and a semicolon: `PrintRule();`.","A function defined and never called prints nothing, and the build warns `CS8321`.","The order of the definitions does not matter. The order of the calls is the order things happen.","A misspelled call does not build (`CS0103`). A name with no parentheses does not build (`CS0201`)."]}]};var rl={id:"functions-2",chapter:3,number:"3.2",title:"Hand a function one value",from:"Functions 2 \xB7 Day 2",minutes:25,skills:[],goals:["Define a function with one parameter and call it with different arguments","Point to the argument and the parameter in a call and its definition","Say what `CS7036` means and fix it","Say what a function would cost without its parameter"],blocks:[{type:"text",md:"These two functions are the same except for one word."},{type:"code",code:`PrintRookReady();
PrintMoteReady();

void PrintRookReady()
{
    Console.WriteLine("Rook is ready.");
}

void PrintMoteReady()
{
    Console.WriteLine("Mote is ready.");
}`,expect:{out:`Rook is ready.
Mote is ready.`}},{type:"text",md:"Hero needs a third function, almost a copy of the other two. A **parameter** gives the part that changes a name of its own, so one function covers every hero."},{type:"recipe",title:"A function with one parameter",template:`void {Name}({Type} {parameter})
{
    {Body}
}`,parts:[{slot:"{Type}",meaning:"the type of the value the function takes in: `string`, `int`, `double`, or `bool`"},{slot:"{parameter}",meaning:"the name of that value inside the function. Only this function can see it."},{slot:"{Body}",meaning:"uses the parameter like any variable. It already holds a value when the body starts."}]},{type:"code",code:`PrintReady("Rook");
PrintReady("Mote");
PrintReady("Hero");

void PrintReady(string name)
{
    Console.WriteLine(name + " is ready.");
}`,expect:{out:`Rook is ready.
Mote is ready.
Hero is ready.`}},{type:"text",md:'## Argument and parameter\n\nIn `PrintReady("Rook")`, `"Rook"` is the **argument**: the value in the call. `name` is the **parameter**: the name in the definition. When the call happens, the argument is copied into the parameter, and then the body runs.\n\nA number works the same way. Step through this program and watch `hp` in the Variables pane.'},{type:"step",code:`int rookHp = 4;
PrintPotionAdvice(rookHp);
PrintPotionAdvice(9);

void PrintPotionAdvice(int hp)
{
    if (hp <= 3)
    {
        Console.WriteLine("Drink a potion now.");
    }
    else if (hp <= 6)
    {
        Console.WriteLine("Keep a potion handy.");
    }
    else
    {
        Console.WriteLine("Save your potions.");
    }
}`,notes:{2:"The argument is rookHp, which holds 4. The 4 is copied into the parameter hp, and the body starts.",7:"Tests hp: 4 on the first call, 9 on the second. Neither is 3 or less, so the computer tests the next condition.",11:"On the first call 4 <= 6 is true, so this branch runs and the rest of the chain is skipped. On the second call 9 <= 6 is false, and the else runs.",3:"The argument is 9, a number with no variable at all. hp is 9 on this call."},expect:{out:`Keep a potion handy.
Save your potions.`}},{type:"text",md:"Out in the program the variable is called `rookHp`. Inside the function the parameter is called `hp`. The names do not have to match, because the value is copied, not the name. The argument `9` has no name at all."},{type:"note",kind:"trap",md:'Quotation marks mean these exact letters. No quotation marks means the value in the variable. With `"name"` in quotes, every hero gets the same line: `name is ready.`'},{type:"code",code:`PrintReady("Rook");
PrintReady("Mote");

void PrintReady(string name)
{
    Console.WriteLine("name" + " is ready.");
}`,expect:{out:`name is ready.
name is ready.`}},{type:"text",md:`## A call with nothing in it

The function promises to take a name. This call does not bring one.`},{type:"code",code:`PrintReady();

void PrintReady(string name)
{
    Console.WriteLine(name + " is ready.");
}`,expect:{error:"CS7036"}},{type:"text",md:"It does not build: `CS7036: There is no argument given that corresponds to the required parameter 'name' of 'PrintReady(string)'`. The error names the parameter that was left empty. Put `\"Rook\"` in the parentheses."},{type:"text",md:"## Without the parameter\n\nHere is `PrintPotionAdvice` with its parameter taken out. The value has to go somewhere, so it becomes a variable inside the body."},{type:"code",code:`PrintPotionAdviceAt5();

void PrintPotionAdviceAt5()
{
    int hp = 5;
    if (hp <= 3)
    {
        Console.WriteLine("Drink a potion now.");
    }
    else if (hp <= 6)
    {
        Console.WriteLine("Keep a potion handy.");
    }
    else
    {
        Console.WriteLine("Save your potions.");
    }
}`,expect:{out:"Keep a potion handy."}},{type:"text",md:"It works, for 5. Health 2 needs another copy of the whole chain, and health 9 another. Change the rule to drink a potion at 2 or less, and the edit has to go into every copy. A copy someone forgets keeps the old rule, with no error anywhere. With the parameter, there is one function and one edit: `hp <= 2`. Section 3.6 practices this comparison."},{type:"mcq",id:"functions-2-q1",question:`Here is a definition and a call.

\`void PrintGold(int coins)\`

\`PrintGold(15);\`

Which is the argument and which is the parameter?`,choices:["15 is the argument. coins is the parameter.","coins is the argument. 15 is the parameter.","Both are arguments: one in the call and one in the definition.","PrintGold is the argument, because it is what gets called."],answer:0,why:["The argument is the value in the call. The parameter is the name in the definition, and the 15 is copied into it.","This is the right pair the wrong way around. The argument is in the call, the parameter is in the definition.","The definition holds the parameter. Only the call holds an argument.","PrintGold is the function's name. The argument is the value inside the parentheses of the call."],verify:null},{type:"mcq",id:"functions-2-q2",question:"What does the second call print?",code:`string hero = "Mote";
PrintReady(hero);
PrintReady("hero");

void PrintReady(string name)
{
    Console.WriteLine(name + " is ready.");
}`,choices:["hero is ready.","Mote is ready.","name is ready.","It does not build: there is no variable called hero in PrintReady."],answer:0,why:["The second argument is in quotation marks, so it is the letters h, e, r, o. That text is copied into name.",'The first call prints Mote is ready. The second argument is the text "hero", not the variable.',"name has no quotation marks in the body, so the body uses the value copied into it.","PrintReady never uses the name hero. It uses its parameter, name, which holds a copy of the argument."],verify:{out:`Mote is ready.
hero is ready.`}},{type:"mcq",id:"functions-2-q3",question:"What happens?",code:`PrintLoot();

void PrintLoot(string item)
{
    Console.WriteLine("You find a " + item + ".");
}`,choices:["It does not build: there is no argument given for the required parameter 'item' (CS7036).","It prints You find a .","It prints nothing, because no item was given.","It builds, then crashes when the call runs."],answer:0,why:["PrintLoot takes one string, and the call gives it none. The compiler stops the build and names the parameter.","C# does not fill in an empty string. A missing argument stops the build.","A missing argument is caught before anything runs, so the program never starts.","The compiler checks the call against the definition. This is caught at build time."],verify:{error:"CS7036"}},{type:"parsons",id:"functions-2-p1",prompt:"Put the lines in order so the program prints `Grub blocks the door.` and then `Bat blocks the door.`",lines:['PrintBlocker("Grub");','PrintBlocker("Bat");',"void PrintBlocker(string monster)","{",'    Console.WriteLine(monster + " blocks the door.");',"}"],distractors:['    Console.WriteLine("monster" + " blocks the door.");',"void PrintBlocker()"],expect:{out:`Grub blocks the door.
Bat blocks the door.`}},{type:"exercise",id:"functions-2-e1",prompt:"Write `TorchLine`. It takes the number of turns a torch has left and returns one line about it:\n\n- 0 or less: `The torch is out.`\n- exactly 1: `The torch has 1 turn left.`\n- anything else: `The torch has 5 turns left.`, with the real number in place of 5.",starter:`string TorchLine(int turns)
{
    return "?";
}`,solution:`string TorchLine(int turns)
{
    if (turns <= 0)
    {
        return "The torch is out.";
    }
    else if (turns == 1)
    {
        return "The torch has 1 turn left.";
    }
    else
    {
        return "The torch has " + turns + " turns left.";
    }
}`,tests:[{call:"TorchLine(5)",expect:"The torch has 5 turns left."},{call:"TorchLine(12)",expect:"The torch has 12 turns left."},{call:"TorchLine(1)",expect:"The torch has 1 turn left."},{call:"TorchLine(0)",expect:"The torch is out."}],hints:['The number in the line comes from the parameter: `"The torch has " + turns + " turns left."`.',"Test for 0 or less and for exactly 1 first. The `else` covers every other number."]},{type:"summary",items:["A parameter is written in the definition with its type: `void PrintReady(string name)`.","The argument is the value in the call. When the call runs, it is copied into the parameter.","The argument and the parameter do not need the same name. `PrintPotionAdvice(rookHp)` fills `hp`.",'`"name"` in quotes is the letters n, a, m, e. `name` without quotes is the value in the parameter.',"A call with a missing argument does not build (`CS7036`).","Without the parameter, every value needs its own copy of the function, and a rule change is an edit in every copy."]}]};var il={id:"functions-3",chapter:3,number:"3.3",title:"Several parameters, in order",from:"Functions 3 \xB7 Day 3",minutes:25,skills:[],goals:["Define and call a function with several parameters","Match each argument to its parameter by position","Tell the swap the compiler catches (`CS1503`) from the swap it misses"],blocks:[{type:"text",md:"A function can take more than one value. Each parameter has its own type and name, and commas separate them."},{type:"recipe",title:"A function with several parameters",template:"void {Name}({Type1} {first}, {Type2} {second}, {Type3} {third})",parts:[{slot:"{Type1} {first}",meaning:"the first parameter. The first argument in every call is copied into it."},{slot:"{Type2} {second}",meaning:"the second parameter, which gets the second argument"},{slot:"{Type3} {third}",meaning:"the third parameter, which gets the third argument. A function can have as many as it needs."}]},{type:"code",code:`PrintHit("Rook", "Grub", 4);

void PrintHit(string attacker, string target, int damage)
{
    Console.WriteLine(attacker + " hits " + target + " for " + damage + ".");
}`,expect:{out:"Rook hits Grub for 4."}},{type:"text",md:'Three arguments, three parameters. C# matches them **by position**: the first argument goes to the first parameter, the second to the second, the third to the third. The names are never compared. Call the first parameter `banana` and `"Rook"` still lands in it.'},{type:"text",md:`## The swap the compiler misses

Step through this program. The second call has the two strings the other way around.`},{type:"step",code:`PrintHit("Rook", "Grub", 4);
PrintHit("Grub", "Rook", 4);

void PrintHit(string attacker, string target, int damage)
{
    Console.WriteLine(attacker + " hits " + target + " for " + damage + ".");
}`,notes:{1:'Three arguments, copied by position: "Rook" into attacker, "Grub" into target, 4 into damage.',2:'The same two strings, swapped. Both are strings, so each one fits the parameter it lands in: "Grub" is now the attacker.',6:"The body does not know which call it came from. It joins whatever attacker, target, and damage hold right now."},expect:{out:`Rook hits Grub for 4.
Grub hits Rook for 4.`}},{type:"text",md:"It builds, it runs, and it prints `Grub hits Rook for 4.` with no warning. A string went into a string parameter, so the compiler is satisfied. It checks types. It cannot check meaning, because it does not know what an attacker is."},{type:"text",md:`## The swap the compiler catches

Now the number and a string trade places.`},{type:"code",code:`PrintHit("Rook", 4, "Grub");

void PrintHit(string attacker, string target, int damage)
{
    Console.WriteLine(attacker + " hits " + target + " for " + damage + ".");
}`,expect:{error:"CS1503"}},{type:"text",md:`The build stops with two errors, one for each argument that does not fit:

\`CS1503: Argument 2: cannot convert from 'int' to 'string'\`

\`CS1503: Argument 3: cannot convert from 'string' to 'int'\`

Read every line of the error, not only the first. Both arguments are in the wrong place.`},{type:"note",kind:"trap",md:"Two parameters of the same type side by side are the swap with no error. `PrintHealth(string name, int hp, int maxHp)` takes two ints. Called with `10, 7` instead of `7, 10`, it builds and prints `Rook: 10/7`. Only a test that knows the right answer catches it."},{type:"code",code:`PrintHealth("Rook", 7, 10);
PrintHealth("Rook", 10, 7);

void PrintHealth(string name, int hp, int maxHp)
{
    Console.WriteLine(name + ": " + hp + "/" + maxHp);
}`,expect:{out:`Rook: 7/10
Rook: 10/7`}},{type:"mcq",id:"functions-3-q1",question:"What does this print?",code:`PrintMove("Mote", 5, 3);

void PrintMove(string name, int fromRoom, int toRoom)
{
    Console.WriteLine(name + " walks from room " + fromRoom + " to room " + toRoom + ".");
}`,choices:["Mote walks from room 5 to room 3.","Mote walks from room 3 to room 5.","It does not build: Argument 2: cannot convert from 'int' to 'string' (CS1503).","Mote walks from room fromRoom to room toRoom."],answer:0,why:["5 is the second argument, so it goes to the second parameter, fromRoom. 3 goes to toRoom.","The arguments are matched by position, not by which room is bigger. The second argument, 5, is fromRoom.","The second parameter is an int and the second argument is 5, an int. Every argument fits, so it builds.","fromRoom and toRoom have no quotation marks in the body, so their values are joined in, not their names."],verify:{out:"Mote walks from room 5 to room 3."}},{type:"mcq",id:"functions-3-q2",question:"The definition is `void PrintBounty(string monster, int gold)`. Which call does **not** build?",choices:['PrintBounty(12, "Wolf");','PrintBounty("Wolf", 12);','PrintBounty("12", 12);','PrintBounty("Slime", 0);'],mono:!0,answer:0,why:['12 is an int in the string slot, and "Wolf" is a string in the int slot. The build stops with CS1503 for both arguments.',"A string and then an int, the order the definition asks for. It builds.",`"12" in quotation marks is a string, so it fits the first parameter. It builds and prints 12 as a monster's name.`,"0 is an int, so it fits gold. It builds."],verify:{cases:[{run:`PrintBounty(12, "Wolf");
void PrintBounty(string monster, int gold)
{
    Console.WriteLine(monster + ": " + gold + " gold");
}`,error:"CS1503"},{run:`PrintBounty("Wolf", 12);
void PrintBounty(string monster, int gold)
{
    Console.WriteLine(monster + ": " + gold + " gold");
}`,out:"Wolf: 12 gold"},{run:`PrintBounty("12", 12);
void PrintBounty(string monster, int gold)
{
    Console.WriteLine(monster + ": " + gold + " gold");
}`,out:"12: 12 gold"},{run:`PrintBounty("Slime", 0);
void PrintBounty(string monster, int gold)
{
    Console.WriteLine(monster + ": " + gold + " gold");
}`,out:"Slime: 0 gold"}]}},{type:"mcq",id:"functions-3-q3",question:"A call to `PrintHealth(string name, int hp, int maxHp)` has its two ints in the wrong order. When is the mistake found?",choices:["Only when someone reads the output and sees it is wrong. It builds and runs.","At build time, with CS1503.","When the line runs, with a crash.","At build time, with a warning that the arguments look swapped."],answer:0,why:["An int went into an int parameter twice, so the compiler has nothing to complain about. Rook: 10/7 is printed as if it were right.","CS1503 is for an argument of the wrong type. Both of these arguments are ints, the type each parameter asks for.","Nothing about the swap makes the program crash. It prints a wrong line.","The compiler never compares an argument with a parameter's name, so it has no idea they look swapped."],verify:{run:`PrintHealth("Rook", 10, 7);
void PrintHealth(string name, int hp, int maxHp)
{
    Console.WriteLine(name + ": " + hp + "/" + maxHp);
}`,out:"Rook: 10/7"}},{type:"parsons",id:"functions-3-p1",prompt:"Put the lines in order so the program prints `The Wolf drops arrow x 2.` and then `The Slime drops potion x 1.`",lines:['PrintLoot("Wolf", "arrow", 2);','PrintLoot("Slime", "potion", 1);',"void PrintLoot(string monster, string item, int count)","{",'    Console.WriteLine("The " + monster + " drops " + item + " x " + count + ".");',"}"],distractors:['PrintLoot("arrow", "Wolf", 2);','PrintLoot("Wolf", 2, "arrow");'],expect:{out:`The Wolf drops arrow x 2.
The Slime drops potion x 1.`}},{type:"exercise",id:"functions-3-e1",prompt:'Write `RestLine`. It returns the name, a colon, and the health as `hp of maxHp`: `RestLine("Mote", 5, 7)` returns `Mote: 5 of 7`. When `hp` equals `maxHp`, add ` (full)` to the end of the same line. Keep `hp` and `maxHp` in the order the first line says.',starter:`string RestLine(string name, int hp, int maxHp)
{
    return "?";
}`,solution:`string RestLine(string name, int hp, int maxHp)
{
    string line = name + ": " + hp + " of " + maxHp;
    if (hp == maxHp)
    {
        line = line + " (full)";
    }
    return line;
}`,tests:[{call:'RestLine("Mote", 5, 7)',expect:"Mote: 5 of 7"},{call:'RestLine("Hero", 3, 8)',expect:"Hero: 3 of 8"},{call:'RestLine("Rook", 10, 10)',expect:"Rook: 10 of 10 (full)"}],hints:["Build the line in a variable first, then add to it inside an `if` when the health is full.","The test is `hp == maxHp`. Return the variable after the `if`, so both paths reach the `return`."]},{type:"summary",items:["Parameters are separated by commas, and each has its own type: `(string attacker, string target, int damage)`.","Arguments go to parameters by position. The names are never compared.","An argument of the wrong type does not build: `CS1503`, with one line for each argument that does not fit.","Two arguments of the same type in the wrong order build, run, and print a wrong answer."]}]};var ol={id:"functions-4",chapter:3,number:"3.4",title:"Return a value",from:"Functions 4 \xB7 Day 4",minutes:30,skills:[],goals:["Write a function that returns an `int`, a `bool`, or a `string`","Keep a returned value in a variable, or use the call where a value goes","Say the difference between printing a value and returning it","Fix `CS0161` by giving every path a `return`"],blocks:[{type:"text",md:"Every function so far printed something. This one prints nothing. It works out a number and hands it back to the code that called it."},{type:"recipe",title:"A function that returns a value",template:`{ReturnType} {Name}({parameters})
{
    return {value};
}`,parts:[{slot:"{ReturnType}",meaning:"the type of the answer, written where `void` used to go: `int`, `bool`, `string`, or `double`. `void` means no answer."},{slot:"{parameters}",meaning:"what the function takes in, as before. Empty parentheses if it takes nothing."},{slot:"return {value};",meaning:"hands the value back to the call and leaves the function. The value has to be of the return type."}]},{type:"code",code:`int heals = PotionPower(2);
Console.WriteLine("A potion heals " + heals + ".");
Console.WriteLine("Two heal " + PotionPower(2) * 2 + ".");
Console.WriteLine(CanAfford(5, 8));

int PotionPower(int levelNumber)
{
    int power = 3 + levelNumber;
    return power;
}

bool CanAfford(int gold, int price)
{
    return gold >= price;
}`,expect:{out:`A potion heals 5.
Two heal 10.
False`}},{type:"text",md:"There are two ways to use an answer. Keep it in a variable, as `int heals = PotionPower(2);` does. Or put the call right where a value goes: `PotionPower(2) * 2` is 5 times 2. A call that returns a value can go anywhere a value of its type can go.\n\n`CanAfford` returns a `bool`. `gold >= price` is already true or false, so the function returns the test itself. Five gold against a price of 8 is `False`."},{type:"text",md:`## An answer nobody keeps

Here the call is alone on its line.`},{type:"code",code:`PotionPower(2);
Console.WriteLine("The potion is ready.");

int PotionPower(int levelNumber)
{
    int power = 3 + levelNumber;
    return power;
}`,expect:{out:"The potion is ready."}},{type:"text",md:"`PotionPower` ran and worked out 5. The 5 went back to the first line, and that line did nothing with it, so it is gone. C# throws an unused answer away without a word. `return` does not print. Only `Console.WriteLine` puts a value on the screen."},{type:"note",kind:"trap",md:"Calling a function does not change the variable you pass in. The parameter is a copy. `Heal(hp);` alone leaves `hp` exactly as it was. To change `hp`, keep the answer: `hp = Heal(hp);`. Step through the program below and watch `hp`."},{type:"step",code:`int hp = 4;
Heal(hp);
Console.WriteLine(hp);
hp = Heal(hp);
Console.WriteLine(hp);

int Heal(int hp)
{
    return hp + 3;
}`,notes:{2:"Heal is called with 4 and returns 7. Nothing on this line keeps the 7, so hp is still 4.",9:"This hp is the parameter, a copy of the argument. Working out hp + 3 here never touches the hp outside.",3:"Prints 4. The first call changed nothing.",4:"The same call. This time the 7 lands in hp, on the left of the =."},expect:{out:`4
7`}},{type:"text",md:"## Print or return\n\nA function that prints puts text on the screen for a person, and the program cannot use it afterward. A function that returns hands a value to the code that called it, which can keep it, add to it, test it, or print it.\n\nA `void` function hands nothing back, so there is nothing to keep. This does not build: `CS0029: Cannot implicitly convert type 'void' to 'int'`."},{type:"code",code:`int total = PrintPower(2);

void PrintPower(int levelNumber)
{
    Console.WriteLine(3 + levelNumber);
}`,expect:{error:"CS0029"}},{type:"text",md:`## A missing return

A lucky hit depends on a die roll. Here the roll comes in as a parameter, so every call gives the same answer for the same roll: a 6 doubles the attack, a 1 misses, and any other roll does the plain attack. This version forgot the last case.`},{type:"code",code:`Console.WriteLine(CritDamage(4, 6));

int CritDamage(int attack, int roll)
{
    if (roll == 6)
    {
        return attack * 2;
    }
    else if (roll == 1)
    {
        return 0;
    }
}`,expect:{error:"CS0161"}},{type:"text",md:"It does not build: `CS0161: 'CritDamage(int, int)': not all code paths return a value`. The first line promises an `int`, and a roll of 3 gets through the chain without reaching a `return`. An `else` with its own `return` closes the gap."},{type:"code",code:`Console.WriteLine(CritDamage(4, 6));
Console.WriteLine(CritDamage(4, 1));
Console.WriteLine(CritDamage(4, 3));

int CritDamage(int attack, int roll)
{
    if (roll == 6)
    {
        return attack * 2;
    }
    else if (roll == 1)
    {
        return 0;
    }
    else
    {
        return attack;
    }
}`,expect:{out:`8
0
4`}},{type:"mcq",id:"functions-4-q1",question:"What is printed?",code:`int bonus = Bonus(3);
Console.WriteLine(bonus + Bonus(1));

int Bonus(int level)
{
    return level * 2;
}`,choices:["8","6","62","It does not build: a call cannot go inside a +."],answer:0,why:["Bonus(3) returns 6, which is kept in bonus. Bonus(1) returns 2, used right where it is. Two ints, so + adds them: 8.","6 is bonus alone. The second call, Bonus(1), returns 2 and is added to it.","Both sides of + are ints, so + adds. It joins text only when one side is a string.","A call that returns an int can go anywhere an int can go, including inside a +."],verify:{out:"8"}},{type:"mcq",id:"functions-4-q2",question:"What does this program print?",code:`int next = RollAgain(4);
Console.WriteLine(next);

int RollAgain(int roll)
{
    Console.WriteLine("Rolling...");
    return roll + 1;
}`,choices:["Rolling... and then 5","5 only","Rolling... only","5 and then Rolling..."],answer:0,why:["The first line calls RollAgain, which prints Rolling... and returns 5. Then the second line prints next.","The function also prints, and it prints while the first line runs, before next is printed.","The 5 is kept in next, and the second line prints it.","RollAgain runs during the first line, so its Rolling... comes before the 5."],verify:{out:`Rolling...
5`}},{type:"mcq",id:"functions-4-q3",question:"`hp` is 4 and `Heal` returns `hp + 3`. Which line makes `hp` equal 7?",choices:["hp = Heal(hp);","Heal(hp);","Console.WriteLine(Heal(hp));","Heal(hp) = hp;"],mono:!0,answer:0,why:["Heal returns 7, and the = puts it in hp.","Heal returns 7 and nothing keeps it. hp is still 4.","This prints 7, and hp is still 4. Printing an answer does not store it.","The left of = has to be a variable. This does not build (CS0131)."],verify:{cases:[{run:`int hp = 4;
hp = Heal(hp);
Console.WriteLine(hp);
int Heal(int hp)
{
    return hp + 3;
}`,out:"7"},{run:`int hp = 4;
Heal(hp);
Console.WriteLine(hp);
int Heal(int hp)
{
    return hp + 3;
}`,out:"4"},{run:`int hp = 4;
Console.WriteLine(Heal(hp));
Console.WriteLine(hp);
int Heal(int hp)
{
    return hp + 3;
}`,out:`7
4`},{run:`int hp = 4;
Heal(hp) = hp;
Console.WriteLine(hp);
int Heal(int hp)
{
    return hp + 3;
}`,error:"CS0131"}]}},{type:"parsons",id:"functions-4-p1",prompt:"Put the lines in order so the program prints `Mote carries 24 arrows.`",lines:["int arrows = ArrowCount(2);",'Console.WriteLine("Mote carries " + arrows + " arrows.");',"int ArrowCount(int quivers)","{","    int total = quivers * 12;","    return total;","}"],distractors:["ArrowCount(2);",'Console.WriteLine("Mote carries " + total + " arrows.");'],expect:{out:"Mote carries 24 arrows."}},{type:"exercise",id:"functions-4-e1",prompt:"Write `GoldAfter`. It returns the gold left after buying something. When `gold` is at least `price`, it returns `gold` minus `price`. When it is not, nothing is bought, and it returns `gold` unchanged. The function prints nothing.",starter:`int GoldAfter(int gold, int price)
{
    return -99;
}`,solution:`int GoldAfter(int gold, int price)
{
    if (gold >= price)
    {
        return gold - price;
    }
    else
    {
        return gold;
    }
}`,tests:[{call:"GoldAfter(10, 4)",expect:"6"},{call:"GoldAfter(3, 8)",expect:"3"},{call:"GoldAfter(5, 5)",expect:"0"}],hints:["`-99` is the stub's answer. Every test that still says `-99` has not reached one of your `return` lines.","An `if` with a `return` and an `else` with a `return` covers every case. Without the `else` return, the build stops with `CS0161`."]},{type:"summary",items:["The word in front of the name is the return type. `void` means nothing comes back.","`return` hands a value back to the call. It does not print.","A returned value has to be kept in a variable or used where it is. A call alone on a line throws the answer away.","`Heal(hp);` does not change `hp`. `hp = Heal(hp);` does.","A function that promises a value needs a `return` on every path, or the build stops with `CS0161`."]}]};var ll={id:"functions-5",chapter:3,number:"3.5",title:"Where a variable lives",from:"Functions 5 \xB7 Day 5",minutes:30,skills:[],goals:["Say where a variable starts and stops existing","Fix `CS0103` for a variable used outside its braces","Get a value from one function into another with a parameter and a `return`","Split a long program into functions that each do one job"],blocks:[{type:"text",md:"A variable lives from the line that declares it to the closing brace of the block it was declared in. That stretch of code is the variable's **scope**. A function sees its own parameters and the variables declared in its own body, and nothing from any other function."},{type:"code",code:`PrintManaLine(6, 6);
PrintManaLine(0, 6);

void PrintManaLine(int mana, int maxMana)
{
    string line = "Mana " + mana + " of " + maxMana;
    if (mana == 0)
    {
        string warning = " (empty)";
        line = line + warning;
    }
    Console.WriteLine(line);
}`,expect:{out:`Mana 6 of 6
Mana 0 of 6 (empty)`}},{type:"text",md:"`line` is declared in the body of the function, so it lives until the function's closing brace. `warning` is declared inside the braces of the `if`, so it lives only until the `if`'s closing brace. Step through and watch `warning` appear in the Variables pane and then disappear."},{type:"step",code:`PrintManaLine(6, 6);
PrintManaLine(0, 6);

void PrintManaLine(int mana, int maxMana)
{
    string line = "Mana " + mana + " of " + maxMana;
    if (mana == 0)
    {
        string warning = " (empty)";
        line = line + warning;
    }
    Console.WriteLine(line);
}`,notes:{6:"line is declared here. It lives until the closing brace of the function.",9:"warning is declared inside the braces of the if. It lives until the if's closing brace, two lines down.",12:`After the if's closing brace, warning is gone. line is still here, with " (empty)" on the end when mana is 0.`,2:"A new call. Nothing is left from the first call: this one starts with its two parameters and nothing else."},expect:{out:`Mana 6 of 6
Mana 0 of 6 (empty)`}},{type:"text",md:"## After the closing brace\n\nHere the line that uses `warning` has moved down one line, below the `if`'s closing brace."},{type:"code",code:`PrintManaLine(0, 6);

void PrintManaLine(int mana, int maxMana)
{
    string line = "Mana " + mana + " of " + maxMana;
    if (mana == 0)
    {
        string warning = " (empty)";
    }
    line = line + warning;
    Console.WriteLine(line);
}`,expect:{error:"CS0103"}},{type:"text",md:"It does not build: `CS0103: The name 'warning' does not exist in the current context`. After the closing brace there is no variable called `warning` at all. Move the line back inside the braces."},{type:"note",kind:"trap",md:"Declaring the variable above the `if` and setting it only inside does not fix it. `string message;` with `message = \"Not enough mana.\";` inside the `if` gives `CS0165: Use of unassigned local variable 'message'`. Now `message` exists after the `if`, but when the test is false it has no value. Give it a value on every path."},{type:"code",code:`Console.WriteLine(ManaWarning(2, 3));

string ManaWarning(int mana, int cost)
{
    string message;
    if (mana < cost)
    {
        message = "Not enough mana.";
    }
    return message;
}`,expect:{error:"CS0165"}},{type:"text",md:"## Another function's variable\n\n`ShortBy` works out how much mana is missing and keeps it in `missing`. `ShortLine` tries to use that variable."},{type:"code",code:`Console.WriteLine(ShortLine(2, 5));

int ShortBy(int mana, int cost)
{
    int missing = cost - mana;
    return missing;
}

string ShortLine(int mana, int cost)
{
    return "You are short by " + missing + ".";
}`,expect:{error:"CS0103"}},{type:"text",md:"`CS0103: The name 'missing' does not exist in the current context`. `missing` lives inside `ShortBy`, from its declaration to `ShortBy`'s closing brace. `ShortLine` is a different function and cannot see it. The number gets across with a call: `ShortLine` passes `mana` and `cost` in as arguments, and `ShortBy` returns the answer."},{type:"code",code:`Console.WriteLine(ShortLine(2, 5));

int ShortBy(int mana, int cost)
{
    int missing = cost - mana;
    return missing;
}

string ShortLine(int mana, int cost)
{
    return "You are short by " + ShortBy(mana, cost) + ".";
}`,expect:{out:"You are short by 3."}},{type:"text",md:"Both functions have parameters called `mana` and `cost`. They are four different variables. Each function has its own two, and changing one never changes another."},{type:"note",kind:"note",md:"In a one-file program like the ones on this page, a function can also read a variable declared at the top of the program, outside every function. This builds and prints `Mana 6`. The game's files are split so that this cannot happen: in `dungeon/`, a function that reaches for `mana` from `Program.cs` gets `CS0103: The name 'mana' does not exist in the current context`, and every value has to come in through a parameter."},{type:"code",code:`int mana = 6;
PrintManaLine();

void PrintManaLine()
{
    Console.WriteLine("Mana " + mana);
}`,expect:{out:"Mana 6"}},{type:"text",md:`## Splitting a long program

This program has Rook hit two monsters. The rule for damage, the attack minus the defense but never less than 1, is typed out twice.`},{type:"code",code:`int rookAttack = 4;
int grubHp = 4;
int grubDefense = 1;
int batHp = 3;
int batDefense = 5;

int dealt = rookAttack - grubDefense;
if (dealt < 1)
{
    dealt = 1;
}
grubHp = grubHp - dealt;
Console.WriteLine("Rook hits the Grub for " + dealt + ". Grub health: " + grubHp);

dealt = rookAttack - batDefense;
if (dealt < 1)
{
    dealt = 1;
}
batHp = batHp - dealt;
Console.WriteLine("Rook hits the Bat for " + dealt + ". Bat health: " + batHp);`,expect:{out:`Rook hits the Grub for 3. Grub health: 1
Rook hits the Bat for 1. Bat health: 2`}},{type:"text",md:"The two copies differ only in their values: the defense, and the monster's name and health. Each repeated piece becomes a function, and each value that differs becomes a parameter. `Damage` holds the rule once. `HitLine` builds the sentence once."},{type:"code",code:`int rookAttack = 4;
int grubHp = 4;
int batHp = 3;

int dealt = Damage(rookAttack, 1);
grubHp = grubHp - dealt;
Console.WriteLine(HitLine("Grub", dealt, grubHp));

dealt = Damage(rookAttack, 5);
batHp = batHp - dealt;
Console.WriteLine(HitLine("Bat", dealt, batHp));

int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1)
    {
        dealt = 1;
    }
    return dealt;
}

string HitLine(string monster, int dealt, int hpLeft)
{
    return "Rook hits the " + monster + " for " + dealt + ". " + monster + " health: " + hpLeft;
}`,expect:{out:`Rook hits the Grub for 3. Grub health: 1
Rook hits the Bat for 1. Bat health: 2`}},{type:"text",md:"The output is the same, character for character. A third monster now costs three lines and no new copy of the rule, and a change to the rule is one edit, in `Damage`. There are three variables called `dealt` here: one at the top of the program, one in `Damage`, and the parameter of `HitLine`. Each lives inside its own braces."},{type:"mcq",id:"functions-5-q1",question:"`bonus` is declared on line 5. Where does it stop existing?",code:`void PrintReward(int gold)
{
    if (gold > 10)
    {
        int bonus = 5;
        Console.WriteLine(gold + bonus);
    }
    Console.WriteLine("Done.");
}`,choices:["At the closing brace of the if, line 7.","At the closing brace of the function, line 9.","It never stops existing. The whole program can use it.","Right after line 6, the last line that uses it."],answer:0,why:["bonus is declared inside the braces of the if, so it lives until the if's closing brace. Using it on line 8 gives CS0103.","That is where a variable declared in the body of the function, outside the if, would stop. bonus is declared inside the if.","Variables declared inside a function never reach outside it. This one does not even reach line 8.","A variable lives until the closing brace of its block, whether or not anything uses it after line 6."],verify:{cases:[{run:`PrintReward(12);
void PrintReward(int gold)
{
    if (gold > 10)
    {
        int bonus = 5;
        Console.WriteLine(gold + bonus);
    }
    Console.WriteLine("Done.");
}`,out:`17
Done.`},{run:`PrintReward(12);
void PrintReward(int gold)
{
    if (gold > 10)
    {
        int bonus = 5;
        Console.WriteLine(gold + bonus);
    }
    Console.WriteLine(bonus);
}`,error:"CS0103"}]}},{type:"mcq",id:"functions-5-q2",question:"What does this program print?",code:`int hp = 10;
Rest(hp);
Console.WriteLine(hp);

void Rest(int hp)
{
    hp = hp + 5;
    Console.WriteLine(hp);
}`,choices:["15 and then 10","15 and then 15","10 and then 10","It does not build, because hp is declared twice."],answer:0,why:["The parameter hp is a copy of the 10. Rest adds 5 to its own copy and prints 15. The hp at the top is still 10.","Rest changes its parameter, a different variable from the hp at the top. Nothing changes the outside hp.","Rest prints its own hp after adding 5, so the first line is 15.","The parameter and the variable at the top are two variables with the same name. It builds."],verify:{out:`15
10`}},{type:"mcq",id:"functions-5-q3",question:"Why does this not build?",code:`Console.WriteLine(Loot(3));

int Coins(int chests)
{
    int coins = chests * 5;
    return coins;
}

string Loot(int chests)
{
    return "You find " + coins + " coins.";
}`,choices:["coins lives inside Coins. Loot is a different function and cannot see it.","coins is never declared.","Coins is defined above Loot, so Loot cannot call it.","coins is an int, and the line needs a string."],answer:0,why:["The build says CS0103: The name 'coins' does not exist in the current context. Loot needs to call Coins(chests) and use what it returns.","It is declared, inside Coins. A variable declared in one function does not exist in another.","Definition order does not matter. Loot could call Coins. It never does.","An int joined to a string with + is fine. The problem is that coins does not exist in Loot."],verify:{error:"CS0103"}},{type:"parsons",id:"functions-5-p1",prompt:"Put the lines in order so the program prints `Arrows: 0 (empty)`.",lines:["PrintArrows(0);","void PrintArrows(int arrows)","{",'    string line = "Arrows: " + arrows;',"    if (arrows == 0)","    {",'        line = line + " (empty)";',"    }","    Console.WriteLine(line);","}"],distractors:['        string line = line + " (empty)";'],expect:{out:"Arrows: 0 (empty)"}},{type:"exercise",id:"functions-5-e1",prompt:"Write `ShopLine`. When `gold` is at least `price`, it returns `You can buy it.` Otherwise it returns `You need 3 more gold.`, with the real amount in place of 3.\n\nThe amount comes from a finished function that the checker provides: `int ShortBy(int gold, int price)` returns how much gold is missing. Call it. Its variables are out of reach from `ShopLine`.",starter:`string ShopLine(int gold, int price)
{
    return "?";
}`,solution:`string ShopLine(int gold, int price)
{
    if (gold >= price)
    {
        return "You can buy it.";
    }
    return "You need " + ShortBy(gold, price) + " more gold.";
}`,given:`int ShortBy(int gold, int price)
{
    int missing = price - gold;
    return missing;
}`,tests:[{call:"ShopLine(10, 4)",expect:"You can buy it."},{call:"ShopLine(2, 5)",expect:"You need 3 more gold."},{call:"ShopLine(1, 9)",expect:"You need 8 more gold."},{call:"ShopLine(6, 6)",expect:"You can buy it."}],hints:["`ShortBy(gold, price)` is a value, like a variable. It can go right inside the `+`.","`ShortBy` takes `gold` first and `price` second. Swapped, it gives a negative number."]},{type:"summary",items:["A variable lives from its declaration to the closing brace of the block it was declared in.","A variable declared inside an `if` is gone after the `if`'s closing brace. Using it there gives `CS0103`.","A variable declared but not set on every path gives `CS0165` when it is used.","A function cannot see another function's variables. Values go in as arguments and come out with `return`.","Two variables with the same name in two functions are two different variables.","A piece of code typed out twice becomes one function, with a parameter for each value that differed."]}]};var cl={id:"functions-6",chapter:3,number:"3.6",title:"Read the first line, and what a parameter saves",from:"Functions 6 and Review \xB7 Days 6 and 7",minutes:35,skills:[],goals:["Call a function from its first line alone: its name, its parameters in order, and its return type","Turn functions that differ only in their values into one function with parameters","Rewrite a function with parameters as copies with no parameters","Describe what a program would need without a procedure's parameter, the way the AP written response asks"],blocks:[{type:"text",md:"The game has 130 functions in 16 files, and its catalog, `dungeon/README.txt`, lists each one as its first line and one sentence. Two of them:\n\n`int Clamp(int value, int low, int high)` Forces value to stay between low and high.\n\n`int Damage(int attackPower, int defense)` attackPower minus defense, but never less than 1. ORDER MATTERS.\n\nThat is enough to call either one. You do not need to read how they work."},{type:"recipe",title:"Reading a function's first line",template:"{ReturnType} {Name}({Type} {parameter}, {Type} {parameter})",parts:[{slot:"{ReturnType}",meaning:"what the call hands back. An `int` call can be kept in an `int` variable or used where an `int` goes. A `void` call stands alone on its line."},{slot:"{Name}",meaning:"what you type in the call, letter for letter"},{slot:"({Type} {parameter}, ...)",meaning:"how many arguments the call needs, the type of each, and their order. The parameter names tell you what each one means."}]},{type:"code",code:`Console.WriteLine(SafeGold(3, -5));
Console.WriteLine(HitPreview(4, 1));
Console.WriteLine(HitPreview(1, 4));

int SafeGold(int gold, int change)
{
    return Clamp(gold + change, 0, 99);
}

string HitPreview(int attackPower, int defense)
{
    return "That would do " + Damage(attackPower, defense) + ".";
}

int Clamp(int value, int low, int high)
{
    if (value < low)
    {
        return low;
    }
    else if (value > high)
    {
        return high;
    }
    return value;
}

int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1)
    {
        dealt = 1;
    }
    return dealt;
}`,expect:{out:`0
That would do 3.
That would do 1.`}},{type:"text",md:"`Clamp` and `Damage` are at the bottom so the program runs on this page. `SafeGold` and `HitPreview` were written from the two catalog lines alone. Every printed number can be worked out from the catalog before the run: 3 gold and a change of minus 5 would be minus 2, and `Clamp` keeps it at 0. A hit of 1 against 4 would be minus 3, and `Damage` promises never less than 1.\n\nUsing a procedure from what it takes and what it gives back, without looking inside, is what the AP exam calls **procedural abstraction**."},{type:"note",kind:"trap",md:"`low` and `high` are both ints, so `Clamp(gold + change, 99, 0)` builds. Then minus 2 is below the new low, 99, and the empty purse comes back full: the first line prints `99`. The compiler checks types, never order. The order is written in the first line. Swap the `0` and `99` in `SafeGold` above and run it."},{type:"text",md:`## Two functions, one difference

These two functions have no parameters. Find what differs between them.`},{type:"code",code:`Console.WriteLine(SmallChestLabel());
Console.WriteLine(LargeChestLabel());

string SmallChestLabel()
{
    return "small chest (2 items)";
}

string LargeChestLabel()
{
    return "large chest (5 items)";
}`,expect:{out:`small chest (2 items)
large chest (5 items)`}},{type:"text",md:"One word (`small`, `large`) and one number (`2`, `5`). Everything else is the same, letter for letter. Each value that differs becomes a parameter: the word becomes `string size` and the number becomes `int items`. What stayed the same stays in the text."},{type:"step",code:`Console.WriteLine(SmallChestLabel());
Console.WriteLine(ChestLabel("small", 2));
Console.WriteLine(ChestLabel("huge", 9));

string SmallChestLabel()
{
    return "small chest (2 items)";
}

string ChestLabel(string size, int items)
{
    return size + " chest (" + items + " items)";
}`,notes:{1:"The old function, with its values written inside.",2:`The new function does the old one's job. "small" is copied into size and 2 into items.`,12:"The same line of code every call. Only the values in size and items change.",3:"A size nobody wrote a function for. With the parameters, it costs one call."},expect:{out:`small chest (2 items)
small chest (2 items)
huge chest (9 items)`}},{type:"text",md:"The first two lines print the same text from two different functions, so `ChestLabel` can do `SmallChestLabel`'s job. The huge chest needed no new function. Without the parameters it would need `HugeChestLabel()`, and the next size another."},{type:"text",md:"## Taking the parameters out\n\nGoing the other way, every parameter becomes a value written inside the body, and the function is good for those values only. Here is `HitPreview` from above with its parameters taken out."},{type:"code",code:`Console.WriteLine(HitPreview4Against1());
Console.WriteLine(HitPreview5Against1());

string HitPreview4Against1()
{
    return "That would do " + Damage(4, 1) + ".";
}

string HitPreview5Against1()
{
    return "That would do " + Damage(5, 1) + ".";
}

int Damage(int attackPower, int defense)
{
    int dealt = attackPower - defense;
    if (dealt < 1)
    {
        dealt = 1;
    }
    return dealt;
}`,expect:{out:`That would do 3.
That would do 4.`}},{type:"text",md:"Both copies work. Each one covers one fight. A hit of 4 against 2 needs a third copy, and every pair of numbers the game uses needs its own. Change the sentence to `That hit does 3.` and the edit goes into every copy. With the parameters there is one function, and the change is one edit."},{type:"note",kind:"trap",md:'The version without parameters works: `SmallChestLabel()` prints the same line as `ChestLabel("small", 2)`. What it costs is a copy for every value and an edit in every copy. Taking a parameter out does not delete its value. The value moves from the call into the body: `HitPreview4Against1()` still has the 4 and the 1.'},{type:"text",md:"## Saying it in writing\n\nWith the parameter, one procedure handles every value, and a change to the rule is one edit. Without it, you need a copy of the procedure for every value, each with its value written inside, and a change to the rule is an edit in every copy.\n\nHere is that answer for `PrintPotionAdvice(int hp)` from section 3.2:\n\n*Without the parameter `hp`, the program would need a separate procedure for every health value it checks: `PrintPotionAdviceAt0()` through `PrintPotionAdviceAt10()`, eleven copies of the same `if` chain, each with its own number written inside. A twelfth health value would need a twelfth copy. Changing the rule, for example to drink a potion at 2 or less, would mean editing all eleven copies. With `hp`, one procedure covers every value and the rule is changed in one place.*\n\nIt names the parameter, says what the copies are and how many, says where the values go, and says what a change costs."},{type:"ap",md:'The 2024 exam (Set 2, question 2(c)) asks about the parameter of the procedure in your own program and how the program would change without it. Answer the way the model above does: name the parameter, then describe the copies, one procedure per value with the value written inside each, and the edit in every copy when the rule changes. Two answers do not earn the point. Naming only the arguments, such as `"Rook"` and `4`, does not name the parameter. Saying the program would not work is false: the copies work. They cost more.'},{type:"mcq",id:"functions-6-q1",question:"The catalog says `string WinnerName(string a, int aHp, string b, int bHp)`. Which call asks who wins between Rook, with 6 health, and the Wolf, with 3?",choices:['WinnerName("Rook", 6, "Wolf", 3)','WinnerName("Rook", "Wolf", 6, 3)','WinnerName(6, "Rook", 3, "Wolf")','WinnerName("Rook", 6, "Wolf")'],mono:!0,answer:0,why:["A name, its health, a name, its health: the order the first line gives.",'The second parameter is an int, and "Wolf" is a string. It does not build (CS1503).',"Every argument is in the wrong slot for its type. It does not build (CS1503).","WinnerName takes four arguments, and this call gives three. It does not build (CS7036)."],verify:{cases:[{run:`Console.WriteLine(WinnerName("Rook", 6, "Wolf", 3));
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp)
    {
        return a;
    }
    return b;
}`,out:"Rook"},{run:`Console.WriteLine(WinnerName("Rook", "Wolf", 6, 3));
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp)
    {
        return a;
    }
    return b;
}`,error:"CS1503"},{run:`Console.WriteLine(WinnerName(6, "Rook", 3, "Wolf"));
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp)
    {
        return a;
    }
    return b;
}`,error:"CS1503"},{run:`Console.WriteLine(WinnerName("Rook", 6, "Wolf"));
string WinnerName(string a, int aHp, string b, int bHp)
{
    if (aHp > bHp)
    {
        return a;
    }
    return b;
}`,error:"CS7036"}]}},{type:"mcq",id:"functions-6-q2",question:"What do you need to know to call `Clamp`?",choices:["Its name, its parameters in order, and what it returns.","How the if and else if inside it work.","Which file it is in, and on which line.","The names of its parameters, so the variables you pass in can have the same names."],answer:0,why:["That is its first line, which the catalog gives you. That much is enough to call it.","The inside is what you do not need. The catalog's sentence says what it does.","A call works from any file. The name is what the call needs.","Arguments are matched by position. The variables you pass in can have any names, or be plain numbers."],verify:null},{type:"mcq",id:"functions-6-q3",question:"A program has `void PrintTrapWarning(int damage)`, which prints a warning with the trap's damage in it. The game has traps that do 1, 2, 3, and 5 damage. Which answer describes how the program would need to change without the parameter?",choices:["It would need a separate copy of the procedure for each damage amount, four here, each with its number written inside, and a change to the warning would be an edit in every copy.","The program would not work, because the procedure would have no damage to print.","The call PrintTrapWarning(3) would lose its argument, and nothing else would change.","The parameter would be deleted, and every trap would print the same warning."],answer:0,why:["It names the copies, one per value, where each value goes, and what a change costs.","The copies would work. Each one has its number written inside. The question asks what they would cost.","Without the argument, the procedure still needs the 3 from somewhere. It moves into the body, so each amount needs its own procedure.","One copy would print one warning. Keeping a warning for each trap takes one copy per amount."],verify:null},{type:"mcq",id:"functions-6-q4",question:"A program has `SmallChestLabel()`, `LargeChestLabel()`, and `HugeChestLabel()`, each with its own text written inside. The label changes from `(2 items)` to `[2 items]`. How many functions need an edit? How many would with `ChestLabel(string size, int items)` instead?",choices:["3 without the parameters, 1 with them.","1 without the parameters, 1 with them.","3 without the parameters, 3 with them.","None without the parameters, because each label is already written out."],answer:0,why:["Each copy has its own text, so each needs the edit. ChestLabel has the text in one place.","The three copies do not share any code. Each has the parentheses typed into its own text.","With ChestLabel there is one line that builds the text for every size. One edit changes them all.","Written out is the reason every copy needs the edit: the parentheses are typed into each one."],verify:null},{type:"parsons",id:"functions-6-p1",prompt:"Put the lines in order so one function prints both labels: `fire scroll (3 uses)` and then `ice scroll (2 uses)`.",lines:['Console.WriteLine(ScrollLabel("fire", 3));','Console.WriteLine(ScrollLabel("ice", 2));',"string ScrollLabel(string element, int uses)","{",'    return element + " scroll (" + uses + " uses)";',"}"],distractors:["string ScrollLabel()",'    return "fire scroll (3 uses)";'],expect:{out:`fire scroll (3 uses)
ice scroll (2 uses)`}},{type:"exercise",id:"functions-6-e1",prompt:'`SpikeTrapLabel` and `FireTrapLabel` are written out with no parameters. Do three things.\n\n1. Write `TrapLabel(string kind, int damage)`, so `TrapLabel("spike", 3)` returns the same text as `SpikeTrapLabel()`.\n2. Replace the body of `FireTrapLabel` with one call to `TrapLabel`.\n3. Write `IceTrapLabel` the other way: no parameters and no call to `TrapLabel`, with `ice trap: 2 damage` written inside.',starter:`string SpikeTrapLabel()
{
    return "spike trap: 3 damage";
}

string FireTrapLabel()
{
    return "fire trap: 5 damage";
}

string TrapLabel(string kind, int damage)
{
    return "?";
}

string IceTrapLabel()
{
    return "?";
}`,solution:`string SpikeTrapLabel()
{
    return "spike trap: 3 damage";
}

string FireTrapLabel()
{
    return TrapLabel("fire", 5);
}

string TrapLabel(string kind, int damage)
{
    return kind + " trap: " + damage + " damage";
}

string IceTrapLabel()
{
    return "ice trap: 2 damage";
}`,tests:[{call:'TrapLabel("spike", 3)',expect:"spike trap: 3 damage"},{call:'TrapLabel("poison", 4)',expect:"poison trap: 4 damage"},{call:"FireTrapLabel()",expect:"fire trap: 5 damage"},{call:"IceTrapLabel()",expect:"ice trap: 2 damage"}],hints:["Put the two written-out labels side by side. The word and the number differ, and those are `kind` and `damage`.",'The body of `FireTrapLabel` is one line: `return` and a call to `TrapLabel` with `"fire"` and `5`.',"`IceTrapLabel` looks like `SpikeTrapLabel`, with its own word and number."]},{type:"summary",items:["A function's first line gives its return type, its name, and its parameters in order. That is enough to call it.","Two arguments of the same type in the wrong order build and give a wrong answer: `Clamp(gold + change, 99, 0)` returns 99.","When functions differ only in their values, each value that differs becomes a parameter of one function.","Taking a parameter out moves its value into the body, so every value needs its own copy of the function.","With the parameter, a rule change is one edit. Without it, the edit goes into every copy.","An answer about a missing parameter names the parameter, the copies, and the edit in every copy."]}]};var hl={id:"lists-1",chapter:4,number:"4.1",title:"Make a list, add to it, count it",from:"Lists 1 \xB7 Day 8",minutes:25,skills:["index"],goals:["Make a `List<string>` or a `List<int>` and add items to it","Read an item by its index, counting from 0","Find the last item of a list of any length with `Count - 1`","Say what goes wrong when an index is past the end"],blocks:[{type:"text",md:"Until now one variable held one value: `maxHp` held one number and `name` held one word. A **list** is one variable that holds many values, in order, with room for more."},{type:"recipe",title:"Making a list",template:"List<{Type}> {name} = new List<{Type}>();",parts:[{slot:"{Type}",meaning:"what every item in the list is: `string`, `int`, `double`, or `bool`"},{slot:"{name}",meaning:"the name of the variable that holds the list"},{slot:"new List<{Type}>()",meaning:"makes a new list with nothing in it"}]},{type:"text",md:"`Add` puts one more item on the end of the list. `Count` is how many items the list has right now."},{type:"code",code:`List<string> camp = new List<string>();
Console.WriteLine(camp.Count);
camp.Add("rope");
camp.Add("torch");
camp.Add("bread");
Console.WriteLine(camp.Count);`,expect:{out:`0
3`}},{type:"text",md:`## Counting from 0

Every item has an **index**: its place in the list. The first item is at index 0, so in a list of three the indexes are 0, 1, and 2. You read an item by putting its index in square brackets.`},{type:"code",code:`List<string> camp = new List<string>();
camp.Add("rope");
camp.Add("torch");
camp.Add("bread");
Console.WriteLine(camp[0]);
Console.WriteLine(camp[2]);`,expect:{out:`rope
bread`}},{type:"note",kind:"trap",md:"`Count` is how many. The last index is one less. In a list of three, `camp.Count` is 3 and the last index is 2. They are never the same number."},{type:"text",md:"## An index past the end\n\nRun this. The compiler checks that an index is an `int`, and 3 is an `int`, so it builds. Whether the list has anything at index 3 is only known when the line runs."},{type:"code",code:`List<string> camp = new List<string>();
camp.Add("rope");
camp.Add("torch");
camp.Add("bread");
Console.WriteLine(camp.Count);
Console.WriteLine(camp[3]);`,expect:{out:"3",crash:"ArgumentOutOfRangeException"}},{type:"text",md:"The first line prints `3`. Then the program stops with `ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection.` Change the `3` in the brackets to `2` and run it again."},{type:"text",md:"## The last item, for any length\n\nTo reach the last item without knowing how long the list is, ask the list for its `Count` and take one away. Step through this one line at a time and watch `camp` grow in the Variables pane."},{type:"step",code:`List<string> camp = new List<string>();
camp.Add("rope");
camp.Add("torch");
camp.Add("bread");
Console.WriteLine(LastSupply(camp));
camp.Add("flint");
Console.WriteLine(LastSupply(camp));

string LastSupply(List<string> supplies)
{
    return supplies[supplies.Count - 1];
}`,notes:{1:"Makes an empty list of strings called camp. Its Count is 0.",5:"Calls LastSupply with the whole list. Inside, supplies is the same list as camp.",11:"supplies.Count is 3 here, so this reads supplies[2].",6:"Adds a fourth item. Nothing in LastSupply changes."},expect:{out:`bread
flint`}},{type:"text",md:"`LastSupply` did not change between the two calls. The list did, and the function asked it again. That is what `Count` gives you: no variable to keep up to date by hand."},{type:"text",md:`## Without the list

Here is the same camp with one variable per item and a count kept by hand.`},{type:"code",code:`string supply1 = "rope";
string supply2 = "torch";
string supply3 = "bread";
int supplyCount = 3;
Console.WriteLine(supplyCount + " supplies, the last is " + supply3);`,expect:{out:"3 supplies, the last is bread"}},{type:"text",md:"Picking up flint now costs a new variable, `supply4`, a line that changes `supplyCount` by hand, and a change to every line that names the last supply. Forget to change `supplyCount` and the count is wrong, with no error to warn you."},{type:"ap",md:"The 2026 exam asked, about a list in your own program: *Suppose the list was not included in your program. Describe how you would need to adjust the code.* The answer names the separate variables, the count kept by hand, and what each new item costs, as above. Section 4.3 practices the whole question."},{type:"mcq",id:"lists-1-q1",question:"What is printed?",code:`List<int> gold = new List<int>();
gold.Add(15);
gold.Add(40);
gold.Add(5);
gold.Add(22);
Console.WriteLine(gold[1] + gold.Count);`,choices:["44","19","404","26"],answer:0,why:["gold[1] is 40, the second item, and gold.Count is 4. Both are ints, so + adds them: 44.","19 is gold[0] plus Count. Indexes start at 0, so gold[1] is the second item.","+ between two ints adds. It joins text only when one side is a string.","22 is the last item, at index 3. The line asks for index 1."],verify:{out:"44"}},{type:"mcq",id:"lists-1-q2",question:"A list called `pack` has 6 items. Which line prints the last one?",choices:["Console.WriteLine(pack[pack.Count - 1]);","Console.WriteLine(pack[pack.Count]);","Console.WriteLine(pack[6]);","Console.WriteLine(pack.Count - 1);"],mono:!0,answer:0,why:["pack.Count is 6 and the last index is 5, one less.","pack.Count is 6, and there is no index 6. It builds, then crashes with ArgumentOutOfRangeException.","The indexes of a list of 6 are 0 to 5. Index 6 crashes.","This prints the number 5, not the item at index 5."],verify:{cases:[{run:`List<string> pack = new List<string> { "a", "b", "c", "d", "e", "f" };
Console.WriteLine(pack[pack.Count - 1]);`,out:"f"},{run:`List<string> pack = new List<string> { "a", "b", "c", "d", "e", "f" };
Console.WriteLine(pack[pack.Count]);`,crash:"ArgumentOutOfRangeException"},{run:`List<string> pack = new List<string> { "a", "b", "c", "d", "e", "f" };
Console.WriteLine(pack[6]);`,crash:"ArgumentOutOfRangeException"},{run:`List<string> pack = new List<string> { "a", "b", "c", "d", "e", "f" };
Console.WriteLine(pack.Count - 1);`,out:"5"}]}},{type:"mcq",id:"lists-1-q3",question:"What happens?",code:`List<string> keys = new List<string>();
keys.Add("bone key");
keys.Add("iron key");
Console.WriteLine(keys.Length);`,choices:["It does not build: 'List<string>' does not contain a definition for 'Length'.","It prints 2.","It prints 1.","It builds, then crashes when it runs."],answer:0,why:["A list has Count, not Length. The build stops with CS1061 before anything runs.","keys.Count would print 2. A list has no Length.","1 is the last index. This line does not build.","The compiler catches this before the program runs."],verify:{error:"CS1061"}},{type:"parsons",id:"lists-1-p1",prompt:"Put the lines in order so the program prints `2` and then `arrow`.",lines:["List<string> quiver = new List<string>();",'quiver.Add("bow");','quiver.Add("arrow");',"Console.WriteLine(quiver.Count);","Console.WriteLine(quiver[quiver.Count - 1]);"],distractors:["Console.WriteLine(quiver[quiver.Count]);"],expect:{out:`2
arrow`}},{type:"exercise",id:"lists-1-e1",prompt:'Write `FirstSupply`. It returns the first item of the list, or `"nothing"` when the list is empty. Test for the empty list first: `supplies[0]` on an empty list crashes.',starter:`string FirstSupply(List<string> supplies)
{
    return "?";
}`,solution:`string FirstSupply(List<string> supplies)
{
    if (supplies.Count == 0)
    {
        return "nothing";
    }
    return supplies[0];
}`,given:`List<string> Camp(string a, string b, string c)
{
    List<string> list = new List<string>();
    list.Add(a);
    list.Add(b);
    list.Add(c);
    return list;
}`,tests:[{call:'FirstSupply(Camp("rope", "torch", "bread"))',expect:"rope"},{call:'FirstSupply(Camp("flint", "map", "coin"))',expect:"flint"},{call:"FirstSupply(new List<string>())",expect:"nothing"}],hints:["The first item is at index 0.","`supplies.Count == 0` is true for an empty list. Put that `if` before the line that reads `supplies[0]`."]},{type:"summary",items:["`List<string> camp = new List<string>();` makes an empty list. `camp.Add(x)` puts `x` on the end.","`camp.Count` is how many items there are. A new list has a `Count` of 0.","Indexes start at 0, so the last index is `camp.Count - 1`.","An index past the end builds, then crashes with `ArgumentOutOfRangeException` when the line runs.","A list has `Count`, not `Length`. `camp.Length` does not build (CS1061).","Without a list, every item is its own variable and the count is kept by hand."]}]};var dl={id:"lists-2",chapter:4,number:"4.2",title:"Parallel lists: one index, several lists",from:"Lists 2 \xB7 Day 9",minutes:25,skills:["parallel"],goals:["Keep one character's name, health, and attack at the same index in three lists","Pass whole lists to a function and read all of them with one index `i`","Say why two `List<int>` arguments can be swapped and still build","Say what goes wrong when one list misses an `Add`"],blocks:[{type:"text",md:"In the game, the party is three lists: `names`, `health`, and `attack`. There is no variable called `rook`. Rook is index 0 of all three lists: `names[0]`, `health[0]`, and `attack[0]`."},{type:"code",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
names.Add("Rook");
health.Add(10);
attack.Add(4);
names.Add("Mote");
health.Add(7);
attack.Add(3);
names.Add("Hero");
health.Add(8);
attack.Add(3);
Console.WriteLine(names[1] + " " + health[1] + " " + attack[1]);`,expect:{out:"Mote 7 3"}},{type:"text",md:"Read the three lists side by side, like the columns of a table:\n\n- index 0: `Rook`, 10, 4\n- index 1: `Mote`, 7, 3\n- index 2: `Hero`, 8, 3\n\nLists kept in step like this are **parallel lists**. One index, read from every list, is one character."},{type:"text",md:"## A list as a parameter\n\nA function can take a whole list as a parameter, the same way it takes an `int`. `PrintMember` takes all three lists and one more number, `i`, that says which character."},{type:"recipe",title:"A list as a parameter",template:"void {Name}(List<{Type}> {list}, int {i})",parts:[{slot:"{Name}",meaning:"the function's name, like `PrintMember`"},{slot:"List<{Type}> {list}",meaning:"a whole list arrives under this name. The call passes the list by its own name, with no brackets: `PrintMember(names, health, attack, 0)`"},{slot:"int {i}",meaning:"the index: one number, used in the brackets of every list"}]},{type:"text",md:"Step through this one. `AddCharacter` adds to all three lists at once, and `PrintMember` reads all three with the same `i`. Open each list in the Variables pane and compare the items at index 0."},{type:"step",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, "Rook", 10, 4);
AddCharacter(names, health, attack, "Mote", 7, 3);
AddCharacter(names, health, attack, "Hero", 8, 3);
PrintMember(names, health, attack, 0);
PrintMember(names, health, attack, 2);

void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}

void PrintMember(List<string> names, List<int> health, List<int> attack, int i)
{
    Console.WriteLine(i + ": " + names[i] + " has " + health[i] + " health and " + attack[i] + " attack.");
}`,notes:{4:"Passes all three lists and Rook's three facts. They go in together, so all three land at index 0.",14:"The third Add. Every list now has one more item, and all three Counts are the same.",7:"i is 0, so PrintMember reads index 0 of every list: Rook.",19:"One i in three pairs of brackets. The same number in every list is what makes this one character.",8:"i is 2 this time: Hero."},expect:{out:`0: Rook has 10 health and 4 attack.
2: Hero has 8 health and 3 attack.`}},{type:"text",md:"## Three Adds, every time\n\nNothing in C# ties `health[1]` to `names[1]`. They line up only because every character was added to every list, in the same order. Here is a level's monsters, with one `Add` missing."},{type:"code",code:`List<string> monsters = new List<string>();
List<int> monsterHp = new List<int>();
monsters.Add("Wolf");
monsterHp.Add(6);
monsters.Add("Slime");
monsters.Add("Ogre");
monsterHp.Add(9);
Console.WriteLine(monsters.Count + " " + monsterHp.Count);
Console.WriteLine(monsters[1] + " has " + monsterHp[1]);
Console.WriteLine(monsters[2] + " has " + monsterHp[2]);`,expect:{out:`3 2
Slime has 9`,crash:"ArgumentOutOfRangeException"}},{type:"text",md:'It prints `3 2`, then `Slime has 9`: the Slime gets the Ogre\'s health. The last line stops with `ArgumentOutOfRangeException`, because `monsterHp` has only two items and no index 2. Put `monsterHp.Add(3);` under `monsters.Add("Slime");` and run it again.'},{type:"note",kind:"trap",md:"A missing `Add` builds. The compiler does not know how long a list is. Every monster after the gap reads the next monster's number, and the last one crashes with `ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection.` When parallel lists act strange, print each list's `Count` first."},{type:"text",md:"## Two lists swapped\n\n`health` and `attack` are both `List<int>`. Swap them in the call to `PrintMember` and run it."},{type:"code",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
names.Add("Rook");
health.Add(10);
attack.Add(4);
PrintMember(names, attack, health, 0);

void PrintMember(List<string> names, List<int> health, List<int> attack, int i)
{
    Console.WriteLine(i + ": " + names[i] + " has " + health[i] + " health and " + attack[i] + " attack.");
}`,expect:{out:"0: Rook has 4 health and 10 attack."}},{type:"text",md:"It builds and prints `0: Rook has 4 health and 10 attack.` Arguments go to parameters by position, so the attack list arrives in the parameter called `health`. The compiler checks only that a `List<int>` arrived where a `List<int>` was promised.\n\nA value of a different type is caught. This line tries to add a name to a list of numbers:"},{type:"code",code:`List<int> monsterHp = new List<int>();
string name = "Grub";
monsterHp.Add(name);`,expect:{error:"CS1503"}},{type:"text",md:"The build stops with `CS1503: Argument 1: cannot convert from 'string' to 'int'`."},{type:"note",kind:"note",md:"A parameter's name is only a name. Inside `PrintMember`, `health` is whatever list came second in the call."},{type:"text",md:"## Without the lists\n\nA party of three without lists is nine variables. `PrintMember` needs all nine as parameters, and an `if` on `i` to choose which three to print."},{type:"code",code:`string name0 = "Rook";
int health0 = 10;
int attack0 = 4;
string name1 = "Mote";
int health1 = 7;
int attack1 = 3;
string name2 = "Hero";
int health2 = 8;
int attack2 = 3;
PrintMember(name0, health0, attack0, name1, health1, attack1, name2, health2, attack2, 2);

void PrintMember(string name0, int health0, int attack0, string name1, int health1, int attack1, string name2, int health2, int attack2, int i)
{
    if (i == 0)
    {
        Console.WriteLine(i + ": " + name0 + " has " + health0 + " health and " + attack0 + " attack.");
    }
    else if (i == 1)
    {
        Console.WriteLine(i + ": " + name1 + " has " + health1 + " health and " + attack1 + " attack.");
    }
    else if (i == 2)
    {
        Console.WriteLine(i + ": " + name2 + " has " + health2 + " health and " + attack2 + " attack.");
    }
}`,expect:{out:"2: Hero has 8 health and 3 attack."}},{type:"text",md:"It prints the same line as the list version. A fourth character costs three more variables, three more parameters on the first line of `PrintMember`, another `else if` in its body, and three more arguments in every call. With lists, the first line of `PrintMember` is the same for a party of any size."},{type:"ap",md:"The 2025 exam's Set 2, question 2(b), asked about the code segment in your own program: *Describe a modification the other programmer could make to this code segment that would result in a logic error. Explain why this modification would result in a logic error.* A logic error builds and runs and gives a wrong answer. Parallel lists give you two. Swap two lists of the same type in a call: `PrintMember(names, attack, health, 0)` prints Rook with 4 health and 10 attack, and nothing stops it because both are `List<int>`. Or delete one `Add`: the monster after the gap gets the next monster's health. Name the change, then say what comes out wrong and for whom."},{type:"mcq",id:"lists-2-q1",question:"Pip joins the party. What is printed?",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
names.Add("Rook");
health.Add(10);
attack.Add(4);
attack.Add(2);
names.Add("Pip");
health.Add(6);
Console.WriteLine(names[1] + " " + health[1] + " " + attack[1]);`,choices:["Pip 6 2","Pip 2 6","It builds, then crashes when it runs.","It does not build: the Adds for Pip are out of order."],answer:0,why:["Each list got Rook first and Pip second, so Pip is index 1 in all three. The order of the three Adds for one character does not matter.","attack[1] is 2 and health[1] is 6. The line prints health before attack.","Every list has two items, so index 1 is there in all three.","The compiler does not track which list is added to first."],verify:{out:"Pip 6 2"}},{type:"mcq",id:"lists-2-q2",question:"In the game, where is everything about Mote kept?",choices:["At index 1 of `names`, `health`, and `attack`","In a variable called `mote`","In the list `names`","In the list `health`, at index 7"],answer:0,why:["A character is an index that all three lists share. `names[1]`, `health[1]`, and `attack[1]` together are Mote.","There is no `mote` variable. Every character is a place in three lists.","`names` holds only the names. Mote's health and attack are in the other two lists.","7 is Mote's health, not an index. Mote is at index 1."],verify:null},{type:"mcq",id:"lists-2-q3",question:"Pip should join with 6 health and 2 attack. Which line adds Pip correctly?",code:`void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,choices:['AddCharacter(names, health, attack, "Pip", 6, 2);','AddCharacter(names, attack, health, "Pip", 6, 2);','names.Add("Pip");','AddCharacter(names, health, attack, 6, 2, "Pip");'],mono:!0,answer:0,why:["The lists go in the order the parameters ask for, then the name, the health, and the attack.","It builds, because both are List<int>. The attack list lands in the parameter called health, so Pip ends up with 2 health and 6 attack.","Only names grows. health and attack are one item short, and reading Pip's health crashes with ArgumentOutOfRangeException.","The fourth parameter is a string and 6 is an int. The build stops with CS1503."],verify:{cases:[{run:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, "Rook", 10, 4);
AddCharacter(names, health, attack, "Pip", 6, 2);
Console.WriteLine(names[1] + " " + health[1] + " " + attack[1]);
void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,out:"Pip 6 2"},{run:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, "Rook", 10, 4);
AddCharacter(names, attack, health, "Pip", 6, 2);
Console.WriteLine(names[1] + " " + health[1] + " " + attack[1]);
void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,out:"Pip 2 6"},{run:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, "Rook", 10, 4);
names.Add("Pip");
Console.WriteLine(names[1] + " " + health[1] + " " + attack[1]);
void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,crash:"ArgumentOutOfRangeException"},{run:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, 6, 2, "Pip");
void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}`,error:"CS1503"}]}},{type:"parsons",id:"lists-2-p1",prompt:"Put the lines in order so the program prints `Slime 3`: the second monster's name and health, read with one index.",lines:["List<string> foes = new List<string>();","List<int> foeHealth = new List<int>();",'foes.Add("Wolf");',"foeHealth.Add(6);",'foes.Add("Slime");',"foeHealth.Add(3);",'Console.WriteLine(foes[1] + " " + foeHealth[1]);'],distractors:['Console.WriteLine(foes[1] + " " + foeHealth[0]);','foeHealth.Add("Slime");'],expect:{out:"Slime 3"}},{type:"exercise",id:"lists-2-e1",prompt:"`AddCharacter` adds the name and forgets the rest, so the first test gives `3 0 0`. Finish it so all three lists stay in step. Then write `Card`, which returns the line for the character at index `i`, like `Rook: 10 health, 4 attack`.",starter:`void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
}

string Card(List<string> names, List<int> health, List<int> attack, int i)
{
    return "?";
}`,solution:`void AddCharacter(List<string> names, List<int> health, List<int> attack, string name, int hp, int atk)
{
    names.Add(name);
    health.Add(hp);
    attack.Add(atk);
}

string Card(List<string> names, List<int> health, List<int> attack, int i)
{
    return names[i] + ": " + health[i] + " health, " + attack[i] + " attack";
}`,given:`List<string> names = new List<string>();
List<int> health = new List<int>();
List<int> attack = new List<int>();
AddCharacter(names, health, attack, "Rook", 10, 4);
AddCharacter(names, health, attack, "Mote", 7, 3);
AddCharacter(names, health, attack, "Pip", 6, 2);`,tests:[{call:'names.Count + " " + health.Count + " " + attack.Count',expect:"3 3 3"},{call:"Card(names, health, attack, 0)",expect:"Rook: 10 health, 4 attack"},{call:"Card(names, health, attack, 1)",expect:"Mote: 7 health, 3 attack"},{call:"Card(names, health, attack, 2)",expect:"Pip: 6 health, 2 attack"}],hints:["`AddCharacter` needs one `Add` for each list: `health.Add(hp);` and `attack.Add(atk);`.","In `Card`, the same `i` goes in the brackets of all three lists."]},{type:"summary",items:["Parallel lists keep one character's facts at the same index: `names[0]`, `health[0]`, and `attack[0]` are Rook.","A function can take a whole list as a parameter, `List<int> health`, and read any index of it.","The lists line up only because every character is added to every list, in the same order. A missing `Add` builds, hands the next item's value to the wrong character, and crashes past the end of the short list.","Two lists of the same type can be swapped in a call and it still builds: `PrintMember(names, attack, health, 0)` prints `0: Rook has 4 health and 10 attack.`","A value of the wrong type is caught: adding a `string` to a `List<int>` stops at `CS1503`.","Without lists, every character is three variables, and a function that reads the party needs three parameters per character."]}]};var ul={id:"lists-3",chapter:4,number:"4.3",title:'Finding something by hand, and -1 for "not there"',from:"Lists 3 \xB7 Day 10",minutes:35,skills:["byhand","wr-nolist"],goals:["Search a list with one `if` per index, and answer from a second list at the same index",'Return -1 for "not there", and check for -1 before an answer goes in square brackets','Say why `"bat"` does not match `"Bat"`',"Answer the 2026 exam's question 2(c): how a code segment changes without its list"],blocks:[{type:"text",md:"The monster book is two parallel lists: `bookNames` and `bookHealth`. To find a monster's health by its name, look for the name in `bookNames`, then read `bookHealth` at the same index. With only `if` and an index, that takes one test for each index."},{type:"recipe",title:"One test per index",template:"else if ({list}[{k}] == {wanted})",parts:[{slot:"{list}",meaning:"the list you search"},{slot:"{k}",meaning:"one index, typed by hand. Each test looks at exactly one place in the list"},{slot:"{wanted}",meaning:"what you are looking for, usually a parameter"},{slot:"else if",meaning:"the first test is a plain `if`. Every test after it is an `else if`, so the chain stops at the first match"}]},{type:"text",md:"Step through `HealthOf`. Watch which tests run for `Bat`, and which run for `Ogre`, who is not in the book."},{type:"step",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
Console.WriteLine(HealthOf(bookNames, bookHealth, "Bat"));
Console.WriteLine(HealthOf(bookNames, bookHealth, "Ogre"));

int HealthOf(List<string> bookNames, List<int> bookHealth, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return bookHealth[0];
    }
    else if (bookNames[1] == wanted)
    {
        return bookHealth[1];
    }
    else if (bookNames[2] == wanted)
    {
        return bookHealth[2];
    }
    return -1;
}`,notes:{9:'Looks for Bat. wanted will be "Bat" inside HealthOf.',14:"This test looks at index 0 and nowhere else.",20:"The name matched at index 1, so the answer comes from bookHealth at index 1. return leaves the function, and the test for index 2 never runs.",26:"None of the three tests matched. The function still has to return an int, and -1 means nobody."},expect:{out:`2
-1`}},{type:"text",md:"## -1 for not there\n\nWhen no test matches, `HealthOf` still has to return an `int`, and that `int` must not look like a real answer. 0 is a real index, the first page, and a real health, a monster with nothing left. No list has an index -1, and no monster has -1 health."},{type:"text",md:'## Exact matches\n\n`==` on two strings compares every character, capitals included. Run this, then change `"bat"` to `"Bat"`.'},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
Console.WriteLine(HealthOf(bookNames, bookHealth, "bat"));

int HealthOf(List<string> bookNames, List<int> bookHealth, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return bookHealth[0];
    }
    else if (bookNames[1] == wanted)
    {
        return bookHealth[1];
    }
    else if (bookNames[2] == wanted)
    {
        return bookHealth[2];
    }
    return -1;
}`,expect:{out:"-1"}},{type:"text",md:"## An answer that might be -1\n\n`FindPage` returns where the name is, not the health. The caller can then read any list at that index, but only after checking that the answer is not -1."},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
int where = FindPage(bookNames, "Wolf");
if (where != -1)
{
    Console.WriteLine(bookNames[where] + " has " + bookHealth[where] + " health.");
}
int missing = FindPage(bookNames, "Ogre");
if (missing != -1)
{
    Console.WriteLine(bookNames[missing] + " has " + bookHealth[missing] + " health.");
}
else
{
    Console.WriteLine("No page for Ogre.");
}

int FindPage(List<string> bookNames, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return 0;
    }
    else if (bookNames[1] == wanted)
    {
        return 1;
    }
    else if (bookNames[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,expect:{out:`Wolf has 6 health.
No page for Ogre.`}},{type:"text",md:"Now take the check away. This line uses the answer for Ogre as an index straight away:"},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
int missing = FindPage(bookNames, "Ogre");
Console.WriteLine(missing);
Console.WriteLine(bookHealth[missing]);

int FindPage(List<string> bookNames, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return 0;
    }
    else if (bookNames[1] == wanted)
    {
        return 1;
    }
    else if (bookNames[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,expect:{out:"-1",crash:"ArgumentOutOfRangeException"}},{type:"note",kind:"trap",md:"-1 is an answer, never an index. `FindPage` correctly said nobody, and the next line put that -1 in square brackets: `ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection.` Test `where != -1` before `bookHealth[where]`."},{type:"text",md:"## The wall\n\n`HealthOf` has a test for index 0, 1, and 2, and no others. Add a fourth monster and look for it:"},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
bookNames.Add("Slime");
bookHealth.Add(3);
Console.WriteLine(bookNames.Count);
Console.WriteLine(HealthOf(bookNames, bookHealth, "Slime"));

int HealthOf(List<string> bookNames, List<int> bookHealth, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return bookHealth[0];
    }
    else if (bookNames[1] == wanted)
    {
        return bookHealth[1];
    }
    else if (bookNames[2] == wanted)
    {
        return bookHealth[2];
    }
    return -1;
}`,expect:{out:`4
-1`}},{type:"text",md:"The book has 4 pages, and `HealthOf` says -1 for the Slime: no test looks at index 3. A fourth monster needs a fourth `else if`, and forty monsters need forty. A book whose length is known only when the game runs cannot be searched this way at all."},{type:"mcq",id:"lists-3-q1",question:"This search keeps its answer in a variable and uses three separate `if`s. What is printed?",code:`List<string> pack = new List<string>();
pack.Add("torch");
pack.Add("rope");
pack.Add("torch");
Console.WriteLine(FindInPack(pack, "torch"));

int FindInPack(List<string> pack, string wanted)
{
    int found = -1;
    if (pack[0] == wanted)
    {
        found = 0;
    }
    if (pack[1] == wanted)
    {
        found = 1;
    }
    if (pack[2] == wanted)
    {
        found = 2;
    }
    return found;
}`,choices:["2","0","-1","0, and then 2 on the next line"],answer:0,why:["Separate ifs are all asked. found becomes 0 at index 0, and the torch at index 2 overwrites it with 2.","0 is the first torch. With else if in front of the second and third tests, or a return in each branch, the search would stop there.","torch is in the pack, at index 0 and index 2.","The function returns once, and Console.WriteLine is called once."],verify:{out:"2"}},{type:"mcq",id:"lists-3-q2",question:"`FindPage` returns the index of a name in `bookNames`, or -1. The book is Grub, Bat, and Wolf. Which test goes in place of `???`, so Grub's health prints for Grub and `no page` prints for Ogre?",code:`int where = FindPage(bookNames, wanted);
if (???)
{
    Console.WriteLine(bookHealth[where]);
}
else
{
    Console.WriteLine("no page");
}`,choices:["where != -1","where > 0","where != 0","where >= -1"],mono:!0,answer:0,why:["-1 is the one answer that is not an index. Every other answer is safe in the brackets.","Grub is at index 0, and 0 > 0 is false, so Grub prints no page.","It gets both wrong. Grub is at index 0, so Grub prints no page. For Ogre, -1 != 0 is true, and bookHealth[-1] crashes with ArgumentOutOfRangeException.","This is true for every answer, -1 included, so Ogre crashes."],verify:{cases:["where != -1","where > 0","where != 0","where >= -1"].map((e,t)=>{let n=`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
Show("Grub");
Show("Ogre");

void Show(string wanted)
{
    int where = FindPage(bookNames, wanted);
    if (${e})
    {
        Console.WriteLine(bookHealth[where]);
    }
    else
    {
        Console.WriteLine("no page");
    }
}

int FindPage(List<string> bookNames, string wanted)
{
    if (bookNames[0] == wanted)
    {
        return 0;
    }
    else if (bookNames[1] == wanted)
    {
        return 1;
    }
    else if (bookNames[2] == wanted)
    {
        return 2;
    }
    return -1;
}`;return[{run:n,out:`4
no page`},{run:n,out:`no page
no page`},{run:n,out:"no page",crash:"ArgumentOutOfRangeException"},{run:n,out:"4",crash:"ArgumentOutOfRangeException"}][t]})}},{type:"mcq",id:"lists-3-q3",question:"This function counts by hand, with `else if` in front of the second and third tests. What is printed?",code:`List<string> quiver = new List<string>();
quiver.Add("arrow");
quiver.Add("arrow");
quiver.Add("rope");
Console.WriteLine(HowMany(quiver, "arrow"));

int HowMany(List<string> items, string wanted)
{
    int count = 0;
    if (items[0] == wanted)
    {
        count = count + 1;
    }
    else if (items[1] == wanted)
    {
        count = count + 1;
    }
    else if (items[2] == wanted)
    {
        count = count + 1;
    }
    return count;
}`,choices:["1","2","0","3"],answer:0,why:["The first test is true, so count becomes 1 and the else ifs are skipped. The arrow at index 1 is never counted. A count needs three separate ifs.","2 is the number of arrows. The else if chain stops after the first match.","items[0] is arrow, so the first test adds 1.","items[2] is rope, and the chain never reaches it anyway."],verify:{out:"1"}},{type:"parsons",id:"lists-3-p1",prompt:"Put the lines in order so the program prints `1`, the index of the Bat, found with one test.",lines:["List<string> bookNames = new List<string>();",'bookNames.Add("Grub");','bookNames.Add("Bat");',"int where = -1;",'if (bookNames[1] == "Bat")',"{","    where = 1;","}","Console.WriteLine(where);"],distractors:['if (bookNames[1] == "bat")',"    where = bookNames[1];"],expect:{out:"1"}},{type:"text",md:"## Practice: 2026 question 2(c), without the list\n\nThe exam asks about a list in your own program, and about the code segment that uses it. Here is a program to practice on. The list is `pack`. The code segment is `SlotOf`, which returns the index of an item in the pack, or -1."},{type:"code",code:`List<string> pack = new List<string>();
pack.Add("rope");
pack.Add("torch");
pack.Add("potion");
Console.WriteLine(SlotOf(pack, "torch"));
Console.WriteLine(SlotOf(pack, "arrow"));

int SlotOf(List<string> pack, string wanted)
{
    if (pack[0] == wanted)
    {
        return 0;
    }
    else if (pack[1] == wanted)
    {
        return 1;
    }
    else if (pack[2] == wanted)
    {
        return 2;
    }
    return -1;
}`,expect:{out:`1
-1`}},{type:"ap",md:"The 2026 exam's question 2(c): *Consider the list included in part (i) of the List section of your Personalized Project Reference. Explain how the list uses abstraction to manage complexity in your program. Suppose the list was not included in your program. Describe how you would need to adjust the code segment in part (ii) of the List section of your Personalized Project Reference so that it has the same behavior. If it is not possible to have the same behavior without the use of the list, explain why.*\n\nThe point is given only when both halves are there. The second half is about the code segment, not the list, and it names:\n\n1. the separate variables that take the list's place, by name: `slot0`, `slot1`, `slot2`\n2. what happens to the code segment's first line: one parameter for each variable\n3. what replaces each read of the list: `pack[1]` becomes `slot1`\n4. what one more item costs: a variable, a parameter, a test, and a change to every call\n5. when the same behavior is not possible: a list that grows while the program runs"},{type:"text",md:"### The first half: how the list manages complexity\n\n`pack` holds every item the player carries under one name. `SlotOf` takes the whole pack as one parameter, `List<string> pack`, so its first line is the same whatever the pack holds, and `pack.Add` can put a new item in the pack while the game runs.\n\n### The second half: the code segment without the list\n\nWithout the list, the pack is three variables: `slot0`, `slot1`, and `slot2`. `SlotOf` needs a parameter for each one: `SlotOf(string slot0, string slot1, string slot2, string wanted)`. Each test changes from `pack[0] == wanted` to `slot0 == wanted`, and the chain still ends with `return -1;`. Every new item costs another variable, another parameter, another `else if`, and a change to every call of `SlotOf`. An item picked up while the game runs cannot be added at all, because the number of variables is fixed when the program is written.\n\nHere is that version. Run it and compare the output with the list version."},{type:"code",code:`string slot0 = "rope";
string slot1 = "torch";
string slot2 = "potion";
Console.WriteLine(SlotOf(slot0, slot1, slot2, "torch"));
Console.WriteLine(SlotOf(slot0, slot1, slot2, "arrow"));

int SlotOf(string slot0, string slot1, string slot2, string wanted)
{
    if (slot0 == wanted)
    {
        return 0;
    }
    else if (slot1 == wanted)
    {
        return 1;
    }
    else if (slot2 == wanted)
    {
        return 2;
    }
    return -1;
}`,expect:{out:`1
-1`}},{type:"text",md:"It prints the same `1` and `-1`. That is what *the same behavior* means: the same calls give the same answers, -1 included.\n\nThese answers to the second half earn nothing:\n\n- *I would use separate variables instead of a list.* It never says what happens to `SlotOf`.\n- *The code would be longer and harder to read.* It names no variable, no parameter, and no test.\n- *It would not be possible.* With no reason, this is a guess. The reason has to be specific: the pack grows while the game runs, and variables cannot."},{type:"mcq",id:"lists-3-q4",question:"Which answer to the second half of 2(c) earns the point for `SlotOf`?",choices:["The pack would be three variables, slot0, slot1, and slot2. SlotOf would take them as three parameters and test slot0, slot1, and slot2 in turn, returning 0, 1, or 2, and -1 after the chain. Each new item needs another variable, parameter, else if, and a changed call.","I would store the items in separate variables instead of a list.","The list keeps the items organized, so without it the code would be messy and harder to change.","It would not be possible, because SlotOf uses a list."],answer:0,why:["It names the variables, the new parameters, what replaces each pack[k], what is returned when nothing matches, and the cost of one more item.","This is the start of an answer. It says nothing about how SlotOf changes.","This is about the first half, and it is vague there too. It names nothing in SlotOf.","SlotOf can be written without a list, as the version above shows. Not possible needs a reason, such as a pack that grows while the game runs."],verify:null},{type:"exercise",id:"lists-3-e1",prompt:"The pack now holds four items, and there is no list. Write `SlotOf` for `slot0` to `slot3`. It returns 0, 1, 2, or 3 for the first slot equal to `wanted`, and -1 when none is. Then count what the fourth item cost, compared with the three-slot version above.",starter:`int SlotOf(string slot0, string slot1, string slot2, string slot3, string wanted)
{
    return -99;
}`,solution:`int SlotOf(string slot0, string slot1, string slot2, string slot3, string wanted)
{
    if (slot0 == wanted)
    {
        return 0;
    }
    else if (slot1 == wanted)
    {
        return 1;
    }
    else if (slot2 == wanted)
    {
        return 2;
    }
    else if (slot3 == wanted)
    {
        return 3;
    }
    return -1;
}`,tests:[{call:'SlotOf("rope", "torch", "potion", "arrow", "arrow")',expect:"3"},{call:'SlotOf("rope", "torch", "potion", "arrow", "rope")',expect:"0"},{call:'SlotOf("torch", "rope", "torch", "arrow", "torch")',expect:"0"},{call:'SlotOf("rope", "torch", "potion", "arrow", "Torch")',expect:"-1"},{call:'SlotOf("rope", "torch", "potion", "arrow", "map")',expect:"-1"}],hints:["One `if` and three `else if`s, one test for each slot.","The third test has two torches. The chain has to stop at the first one.","`return -1;` goes after the chain, for when no slot matched."]},{type:"summary",items:["A search by hand has one test per index: `bookNames[0] == wanted`, then `else if` for index 1, and so on.","The name is found in one list and the answer comes from another at the same index: `return bookHealth[1];`.","-1 means not there, because -1 is never an index. Check `where != -1` before `bookHealth[where]`, or it crashes with `ArgumentOutOfRangeException`.",'`==` on strings is exact: `"bat"` does not match `"Bat"`.',"A search by hand fits one length. `HealthOf` with three tests returns -1 for a monster at index 3.","Without the list, each item is a variable and a parameter, each `pack[k]` becomes that variable, and every new item costs a variable, a parameter, a test, and a changed call."]}]};var pl={id:"for-1",chapter:5,number:"5.1",title:"The three parts of a for loop",from:"For 1 \xB7 Day 11",minutes:25,skills:["forloop"],goals:["Name the start, the test, and the step of a `for` loop","Say how many times `i < n` runs the body, and what `i` is when the loop stops","Build a string one piece per pass and return it after the loop","Spot the `<=` off-by-one from its output"],blocks:[{type:"text",md:"A `for` loop runs the lines in its braces again and again, and keeps count with a variable, usually called `i`. Run this."},{type:"code",code:`for (int i = 0; i < 3; i++)
{
    Console.WriteLine("Step " + i);
}`,expect:{out:`Step 0
Step 1
Step 2`}},{type:"recipe",title:"The for loop",template:"for ({start}; {test}; {step})",parts:[{slot:"{start}",meaning:"`int i = 0` makes the counter. It runs once, before anything else"},{slot:"{test}",meaning:"`i < 3` is asked before every pass, the first one included. When it is false, the loop is over"},{slot:"{step}",meaning:"`i++` adds one to `i` after each pass"}]},{type:"text",md:"Here is the loop above, one line for each time the test is asked:\n\n- `i` is 0. `0 < 3` is true. It prints `Step 0`.\n- `i` is 1. `1 < 3` is true. It prints `Step 1`.\n- `i` is 2. `2 < 3` is true. It prints `Step 2`.\n- `i` is 3. `3 < 3` is false. The loop is over.\n\nThe test is asked four times and is true three times. `i` stops at 3, the first value that fails the test, and 3 is never printed. A loop that starts at 0 and tests `i < n` runs its body exactly `n` times."},{type:"text",md:"## Building a string\n\n`Coins` does not print inside its loop. Each pass adds one `$` to `line`, and after the loop the function returns the whole string. Step through it and watch `line` grow in the Variables pane."},{type:"step",code:`Console.WriteLine(Coins(3));
Console.WriteLine("[" + Coins(0) + "]");

string Coins(int n)
{
    string line = "";
    for (int i = 0; i < n; i++)
    {
        line = line + "$";
    }
    return line;
}`,notes:{1:"Calls Coins with n = 3, so the test will be i < 3.",6:"line starts empty. It is declared before the loop, so it is still there after the loop.",7:"The test is asked here before every pass. When it is false, the next line to run is return line.",9:"One pass: one more $ on the end of line.",11:"After the loop, the whole string goes back to the caller.",2:"Coins(0): the test 0 < 0 is false before the first pass."},expect:{out:`$$$
[]`}},{type:"text",md:'## Zero passes\n\nThe brackets in the second call show an empty string. For `Coins(0)`, the test `0 < 0` is false before the first pass, so the body never runs and `line` is still `""`. A loop can run zero times.'},{type:"text",md:"## Using i inside the loop\n\n`i` is an `int` like any other, and the body can test it. This loop draws one row of a level, six tiles wide, with a monster at column 2."},{type:"code",code:`string row = "";
for (int i = 0; i < 6; i++)
{
    if (i == 2)
    {
        row = row + "M";
    }
    else
    {
        row = row + ".";
    }
}
Console.WriteLine("#" + row + "#");`,expect:{out:"#..M...#"}},{type:"text",md:"The `M` is the third tile, because the columns count from 0, like list indexes. Change `i == 2` to `i == 0` and run it again."},{type:"text",md:"## The off-by-one: <=\n\nHere is `Coins` with one character changed: `i <= n` in place of `i < n`."},{type:"code",code:`Console.WriteLine(Coins(3));
Console.WriteLine("[" + Coins(0) + "]");

string Coins(int n)
{
    string line = "";
    for (int i = 0; i <= n; i++)
    {
        line = line + "$";
    }
    return line;
}`,expect:{out:`$$$$
[$]`}},{type:"text",md:"`Coins(3)` gives `$$$$`, four coins, and `Coins(0)` gives `[$]`. With `<=`, `i` took the values 0, 1, 2, and 3: four values. It builds and runs with no warning."},{type:"note",kind:"trap",md:"`i <= n` with a start of 0 runs the body `n + 1` times. The zero call shows it fastest: `[$]` where `[]` belongs. To run `n` times, start at 0 and test `i < n`."},{type:"mcq",id:"for-1-q1",question:"What is printed?",code:`for (int i = 2; i < 5; i++)
{
    Console.WriteLine(i);
}`,choices:["2, 3, and 4, one per line","0, 1, 2, 3, and 4, one per line","2, 3, 4, and 5, one per line","3 and 4, one per line"],answer:0,why:["The start is 2, so the first pass prints 2. When i is 5, 5 < 5 is false and the loop stops. That is three passes.","The start is int i = 2, not 0.","5 fails the test, so it is never printed.","The step runs after each pass, so the first pass uses the start value, 2."],verify:{out:`2
3
4`}},{type:"mcq",id:"for-1-q2",question:"When this loop stops, what is `i`?",code:`for (int i = 0; i < 4; i++)
{
    Console.WriteLine("torch " + i);
}`,choices:["4","3","5","0"],answer:0,why:["After the pass that prints torch 3, the step makes i 4, and 4 < 4 is false. The loop stops at the first value that fails the test.","3 is the last value printed. The step runs once more after that pass.","The loop stops as soon as the test is false, at 4.","0 is the start. The step adds one after every pass."],verify:{run:`int i;
for (i = 0; i < 4; i++)
{
    Console.WriteLine("torch " + i);
}
Console.WriteLine(i);`,out:`torch 0
torch 1
torch 2
torch 3
4`}},{type:"mcq",id:"for-1-q3",question:"What is printed?",code:`string tally = "";
for (int i = 0; i < 4; i++)
{
    tally = tally + i;
}
Console.WriteLine(tally);`,choices:["0123","1234","6","01234"],answer:0,why:["tally is a string, so + joins: the digits 0, 1, 2, and 3 are added one per pass.","i starts at 0, so the first digit is 0.","6 is 0 + 1 + 2 + 3 as numbers. tally is a string, so + joins instead of adding.","When i is 4, the test is false, so 4 is never added."],verify:{out:"0123"}},{type:"mcq",id:"for-1-q4",question:"`return line;` has moved inside the loop. What happens?",code:`string Coins(int n)
{
    string line = "";
    for (int i = 0; i < n; i++)
    {
        line = line + "$";
        return line;
    }
}`,choices:["It does not build: 'Coins(int)': not all code paths return a value.","Coins(3) returns $.","Coins(3) returns $$$.","It builds, and Coins(0) crashes when it runs."],answer:0,why:["When n is 0 the loop never runs, and the function reaches its last brace with nothing returned. The compiler sees that path and stops the build with CS0161.","It would return after one pass, but the build stops first.","A return inside the loop leaves after the first pass. Here the build stops before anything runs.","The compiler finds the missing return before the program runs."],verify:{run:`Console.WriteLine(Coins(3));
string Coins(int n)
{
    string line = "";
    for (int i = 0; i < n; i++)
    {
        line = line + "$";
        return line;
    }
}`,error:"CS0161"}},{type:"parsons",id:"for-1-p1",prompt:"Put the lines in order so the program prints `@....+`: the player, four floor tiles, and the door.",lines:['string trail = "";',"for (int i = 0; i < 4; i++)","{",'    trail = trail + ".";',"}",'Console.WriteLine("@" + trail + "+");'],distractors:["for (int i = 0; i <= 4; i++)"],expect:{out:"@....+"}},{type:"exercise",id:"for-1-e1",prompt:"Write `Row`. It returns a row of `width` tiles, with `M` at column `monsterAt` and `.` everywhere else. `Row(5, 2)` is `..M..`. When `monsterAt` is not a column of the row, the row is all floor.",starter:`string Row(int width, int monsterAt)
{
    return "";
}`,solution:`string Row(int width, int monsterAt)
{
    string row = "";
    for (int i = 0; i < width; i++)
    {
        if (i == monsterAt)
        {
            row = row + "M";
        }
        else
        {
            row = row + ".";
        }
    }
    return row;
}`,tests:[{call:"Row(5, 2)",expect:"..M.."},{call:"Row(4, 0)",expect:"M..."},{call:"Row(1, 0)",expect:"M"},{call:"Row(3, 7)",expect:"..."},{call:'"[" + Row(0, 0) + "]"',expect:"[]"}],hints:['`string row = "";` before the loop, and `return row;` after it.',"The loop runs `width` times: `i < width`.","Inside the loop, `i == monsterAt` decides between `M` and `.`."]},{type:"summary",items:["A `for` loop has a start (`int i = 0`), a test (`i < n`), and a step (`i++`).","The test is asked before every pass, the first included. When it is false the loop stops.","Starting at 0 with `i < n` runs the body `n` times. When the loop stops, `i` is `n`.",'When `n` is 0 the body runs zero times: `Coins(0)` returns `""`.',"`i <= n` runs one pass too many: `Coins(3)` gives `$$$$` and `Coins(0)` gives `$`.","Build the string before the loop, add to it inside, and `return` it after the closing brace."]}]};var ml={id:"for-2",chapter:5,number:"5.2",title:"Looping over a list",from:"For 2 \xB7 Day 12",minutes:25,skills:["listloop"],goals:["Visit every index of a list of any length with `i < list.Count`","Read parallel lists with the loop's one `i`","Return from inside a loop when the answer is found, and return -1 after the loop","Say what an `else` that returns does to a search, and what a loop does with an empty list"],blocks:[{type:"text",md:"In Section 5.1 the loop ran `n` times, for a number handed to it. A loop over a list asks the list instead: `i < names.Count`. `i` takes every index in turn, from 0 to `Count - 1`, the last index."},{type:"recipe",title:"A loop over a list",template:"for (int i = 0; i < {list}.Count; i++)",parts:[{slot:"{list}",meaning:"the list to visit. Inside the loop, `{list}[i]` is the item for this pass"},{slot:"i < {list}.Count",meaning:"true for every index from 0 to `Count - 1`, and false when `i` reaches `Count`"}]},{type:"code",code:`List<string> names = new List<string>();
List<int> health = new List<int>();
names.Add("Rook");
health.Add(10);
names.Add("Mote");
health.Add(7);
names.Add("Hero");
health.Add(8);
PrintRoster(names, health);
names.Add("Pip");
health.Add(6);
PrintRoster(names, health);

void PrintRoster(List<string> names, List<int> health)
{
    for (int i = 0; i < names.Count; i++)
    {
        Console.WriteLine(i + ". " + names[i] + " (" + health[i] + ")");
    }
}`,expect:{out:`0. Rook (10)
1. Mote (7)
2. Hero (8)
0. Rook (10)
1. Mote (7)
2. Hero (8)
3. Pip (6)`}},{type:"text",md:"The second call prints four lines, and `PrintRoster` did not change: the test asked the list how long it was. One `i` reads both lists on every pass, as in Section 4.2."},{type:"text",md:"## One pass too many\n\nThe same off-by-one as Section 5.1, `<=` in place of `<`, does something worse to a list. Run this."},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Wolf");
bookHealth.Add(6);
for (int i = 0; i <= bookNames.Count; i++)
{
    Console.WriteLine(bookNames[i] + " " + bookHealth[i]);
}`,expect:{out:`Grub 4
Bat 2
Wolf 6`,crash:"ArgumentOutOfRangeException"}},{type:"note",kind:"trap",md:"All three lines print, and then the program stops with `ArgumentOutOfRangeException`. On the extra pass `i` is 3, `3 <= 3` is true, and the book has no index 3. The test for a list is always `i < list.Count`."},{type:"text",md:"## Stop when found\n\n`FindPage` is the search from Section 4.3, with one test inside a loop in place of one test per index. Step through both calls. For `Bat`, count the passes. For `Ogre`, watch where the function ends."},{type:"step",code:`List<string> bookNames = new List<string>();
bookNames.Add("Grub");
bookNames.Add("Bat");
bookNames.Add("Wolf");
Console.WriteLine(FindPage(bookNames, "Bat"));
Console.WriteLine(FindPage(bookNames, "Ogre"));

int FindPage(List<string> bookNames, string wanted)
{
    for (int i = 0; i < bookNames.Count; i++)
    {
        if (bookNames[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,notes:{10:"bookNames.Count is 3, so i will be 0, 1, and 2, unless a return ends the function first.",12:"One test, asked once per pass, with i in the brackets.",14:"Bat is at index 1. return i leaves the whole function, loop and all. Wolf is never looked at.",17:"Reached only after the loop has tried every index and none matched."},expect:{out:`1
-1`}},{type:"text",md:"`return i;` leaves the whole function the moment the name matches, not just that pass. `return -1;` is after the loop, so it runs only once every index has been tried."},{type:"text",md:"## The else that returns -1\n\nThis version adds an `else` inside the loop. Run it."},{type:"code",code:`List<string> bookNames = new List<string>();
bookNames.Add("Grub");
bookNames.Add("Bat");
bookNames.Add("Wolf");
Console.WriteLine(FindPage(bookNames, "Bat"));

int FindPage(List<string> bookNames, string wanted)
{
    for (int i = 0; i < bookNames.Count; i++)
    {
        if (bookNames[i] == wanted)
        {
            return i;
        }
        else
        {
            return -1;
        }
    }
    return -1;
}`,expect:{out:"-1",warning:"CS0162"}},{type:"text",md:"It prints `-1`, and Bat is at index 1. On the first pass `Grub` is not `Bat`, so the `else` returns -1, and there is never a second pass. The build warns `warning CS0162: Unreachable code detected`, pointing at `i++`: every pass ends in a `return`, so the step can never run."},{type:"note",kind:"trap",md:'"This one does not match" is not "not there". -1 belongs after the loop, where it means every index was tried. In an `else` inside the loop, it means only index 0 was.'},{type:"text",md:"## Empty lists\n\nAn empty list needs nothing special in a loop. `Count` is 0, the test `0 < 0` is false before the first pass, and the body never runs."},{type:"code",code:`List<string> emptyBook = new List<string>();
Console.WriteLine(emptyBook.Count);
Console.WriteLine(FindPage(emptyBook, "Grub"));

int FindPage(List<string> bookNames, string wanted)
{
    for (int i = 0; i < bookNames.Count; i++)
    {
        if (bookNames[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,expect:{out:`0
-1`}},{type:"text",md:"`FindPage` goes straight to `return -1;`. What crashes on an empty list is an index read outside a loop, like `bookNames[0]`.\n\n## Without the list\n\nIn Section 4.3, `HealthOf` needed one test per index and missed the Slime at index 3. With a list and a loop, one test covers every index, and `FindPage` searches a book of 3 pages or 300. Without the list there is no loop to write. `page0`, `page1`, and `page2` are three separate names, and a loop cannot count through names. Each one needs its own test."},{type:"ap",md:"The 2025 exam's Set 2, question 2(b), asked for *a modification the other programmer could make to this code segment that would result in a logic error*, and why. A loop over a list gives you specific changes that build and run and give the wrong answer. An `else { return -1; }` inside `FindPage`'s loop makes `FindPage(bookNames, \"Bat\")` return -1 with Bat at index 1, because only index 0 is ever looked at. A test of `i < names.Count - 1` leaves the last item out. Name the change, then a call and what it gives."},{type:"mcq",id:"for-2-q1",question:"The party is Rook, Mote, and Hero. What does `PrintNames(names)` print?",code:`void PrintNames(List<string> names)
{
    for (int i = 0; i < names.Count - 1; i++)
    {
        Console.WriteLine(names[i]);
    }
}`,choices:["Rook and Mote","Rook, Mote, and Hero","Mote and Hero","Rook, Mote, and Hero, then it crashes"],answer:0,why:["With three names the test works out to i < 2, so i takes only 0 and 1. Hero, at index 2, is left out. It builds and runs: a logic error.","That needs i < names.Count. This test stops one index early.","The start is 0, so Rook prints first.","The loop stops early, not late. No index past the end is read."],verify:{run:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
PrintNames(names);
void PrintNames(List<string> names)
{
    for (int i = 0; i < names.Count - 1; i++)
    {
        Console.WriteLine(names[i]);
    }
}`,out:`Rook
Mote`}},{type:"mcq",id:"for-2-q2",question:'The book is Grub, Bat, and Wolf. In the call `FindPage(bookNames, "Bat")`, how many times is the test `bookNames[i] == wanted` asked?',code:`int FindPage(List<string> bookNames, string wanted)
{
    for (int i = 0; i < bookNames.Count; i++)
    {
        if (bookNames[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,choices:["2","3","1","4"],answer:0,why:["Once for Grub at index 0, and once for Bat at index 1. The second test is true, and return i ends the function.","3 would mean Wolf was tested too. The function returned at index 1.","Grub is tested first, and it is not Bat.","The book has three pages, and the test is never asked for an index that is not there."],verify:{run:`int asked = 0;
List<string> bookNames = new List<string>();
bookNames.Add("Grub");
bookNames.Add("Bat");
bookNames.Add("Wolf");
int where = FindPage(bookNames, "Bat");
Console.WriteLine(where + " " + asked);
int FindPage(List<string> bookNames, string wanted)
{
    for (int i = 0; i < bookNames.Count; i++)
    {
        asked = asked + 1;
        if (bookNames[i] == wanted)
        {
            return i;
        }
    }
    return -1;
}`,out:"1 2"}},{type:"mcq",id:"for-2-q3",question:"`names` is an empty list. Which line crashes when it runs?",choices:["string first = names[0];","int howMany = names.Count;","for (int i = 0; i < names.Count; i++)",'string joined = "";'],mono:!0,answer:0,why:["An empty list has no index 0. This builds, then crashes with ArgumentOutOfRangeException.","Count of an empty list is 0. Asking for it is always safe.","The test 0 < 0 is false before the first pass, so the body, and any names[i] in it, never runs.","This line does not touch the list."],verify:{cases:[{run:`List<string> names = new List<string>();
string first = names[0];
Console.WriteLine(first);`,crash:"ArgumentOutOfRangeException"},{run:`List<string> names = new List<string>();
int howMany = names.Count;
Console.WriteLine(howMany);`,out:"0"},{run:`List<string> names = new List<string>();
for (int i = 0; i < names.Count; i++)
{
    Console.WriteLine(names[i]);
}
Console.WriteLine("done");`,out:"done"},{run:`List<string> names = new List<string>();
string joined = "";
Console.WriteLine("[" + joined + "]");`,out:"[]"}]}},{type:"parsons",id:"for-2-p1",prompt:"Put the lines in order so the program prints the pack as a numbered list: `1) rope`, `2) torch`, `3) potion`.",lines:["List<string> pack = new List<string>();",'pack.Add("rope");','pack.Add("torch");','pack.Add("potion");',"for (int i = 0; i < pack.Count; i++)","{",'    Console.WriteLine((i + 1) + ") " + pack[i]);',"}"],distractors:["for (int i = 0; i <= pack.Count; i++)",'    Console.WriteLine((i + 1) + ") " + pack[i + 1]);'],expect:{out:`1) rope
2) torch
3) potion`}},{type:"exercise",id:"for-2-e1",prompt:'`names` and `carrying` are parallel lists: `carrying[i]` is the item that `names[i]` carries. Write `WhoHas`. It returns the name of the first character carrying `wanted`, or `"nobody"` when no one is, or when the lists are empty.',starter:`string WhoHas(List<string> names, List<string> carrying, string wanted)
{
    return "?";
}`,solution:`string WhoHas(List<string> names, List<string> carrying, string wanted)
{
    for (int i = 0; i < carrying.Count; i++)
    {
        if (carrying[i] == wanted)
        {
            return names[i];
        }
    }
    return "nobody";
}`,given:`List<string> names = new List<string>();
List<string> carrying = new List<string>();
names.Add("Rook");
carrying.Add("rope");
names.Add("Mote");
carrying.Add("torch");
names.Add("Hero");
carrying.Add("potion");
names.Add("Pip");
carrying.Add("torch");`,tests:[{call:'WhoHas(names, carrying, "rope")',expect:"Rook"},{call:'WhoHas(names, carrying, "potion")',expect:"Hero"},{call:'WhoHas(names, carrying, "torch")',expect:"Mote"},{call:'WhoHas(names, carrying, "arrow")',expect:"nobody"},{call:'WhoHas(new List<string>(), new List<string>(), "rope")',expect:"nobody"}],hints:["Loop over `carrying` with `i < carrying.Count`, and test `carrying[i] == wanted`.","When it matches, return the name at the same index: `names[i]`.",'`return "nobody";` goes after the loop, not in an `else`.']},{type:"summary",items:["`for (int i = 0; i < names.Count; i++)` visits every index of a list of any length, from 0 to `Count - 1`.","One `i` reads parallel lists: `names[i]` and `health[i]` are the same character on every pass.","`i <= names.Count` prints every item, then crashes with `ArgumentOutOfRangeException` on the extra pass.",'`return` inside a loop leaves the whole function. `FindPage(bookNames, "Bat")` tests two pages and returns 1.','-1 for "not there" goes after the loop. An `else { return -1; }` inside it looks only at index 0 and warns `CS0162`.',"On an empty list the loop runs zero times. An index read like `names[0]` outside a loop is what crashes."]}]};var fl={id:"for-3",chapter:5,number:"5.3",title:"Totals, counts, and the biggest so far",from:"For 3 \xB7 Day 13",minutes:30,skills:["listloop","wr-nolist"],goals:["Write a loop with a variable declared before it, changed inside it, and returned after it","Add up a list, and count the items that pass a test","Keep the index of the biggest so far, and say which index wins a tie","Say which answer a yes or no loop can give early, and which has to wait"],blocks:[{type:"text",md:"A loop that works out one answer from a list has three parts: a variable declared **before** the loop, changed **inside** it, and returned **after** it. The jobs in this section differ in what that variable starts as, and in whether the loop may stop early."},{type:"recipe",title:"Before the loop",template:"{Type} {answer} = {start};",parts:[{slot:"{Type}",meaning:"`int` for a total, a count, or an index. `bool` for a yes or no"},{slot:"{answer}",meaning:"declared outside the loop's braces, so it is still there after the loop"},{slot:"{start}",meaning:"the answer before any item is looked at: 0 for a total or a count, index 0 for the best so far"}]},{type:"text",md:"## A total\n\nThe HUD's `Total health: 25` comes from a function like this one."},{type:"code",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine("Total health: " + TotalHealth(health));

int TotalHealth(List<int> health)
{
    int total = 0;
    for (int i = 0; i < health.Count; i++)
    {
        total = total + health[i];
    }
    return total;
}`,expect:{out:"Total health: 25"}},{type:"text",md:"`int total = 0;` is before the loop, `total = total + health[i];` is inside it, and `return total;` is after it. Move the first of those lines inside the loop's braces and the build stops:"},{type:"code",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine("Total health: " + TotalHealth(health));

int TotalHealth(List<int> health)
{
    for (int i = 0; i < health.Count; i++)
    {
        int total = 0;
        total = total + health[i];
    }
    return total;
}`,expect:{error:"CS0103"}},{type:"text",md:"The error is `CS0103: The name 'total' does not exist in the current context`, on the `return` line. A variable declared inside the braces exists only inside them, and it is made again, at 0, on every pass."},{type:"text",md:"## A count\n\nA count is a total that adds 1 only when a test is true. `CountHurt` counts the characters below full health."},{type:"code",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine(CountHurt(health, 10) + " hurt");

int CountHurt(List<int> health, int maxHp)
{
    int count = 0;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < maxHp)
        {
            count = count + 1;
        }
    }
    return count;
}`,expect:{out:"2 hurt"}},{type:"text",md:"## The biggest so far\n\n`ToughestIndex` keeps the index of the toughest monster seen so far in `best`. `best` starts at 0: before the loop, index 0 is the only monster seen, so it is the toughest so far. The loop starts at 1, because comparing index 0 with itself changes nothing. Step through it and watch `best` change."},{type:"step",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Wolf");
bookHealth.Add(6);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Ogre");
bookHealth.Add(9);
int toughest = ToughestIndex(bookHealth);
Console.WriteLine(toughest + " " + bookNames[toughest] + " " + bookHealth[toughest]);

int ToughestIndex(List<int> health)
{
    int best = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > health[best])
        {
            best = i;
        }
    }
    return best;
}`,notes:{16:"best holds an index, not a health. Before anything is compared, index 0 is the best so far.",17:"The loop starts at 1, because index 0 is already best.",19:"Compares this monster's health with the health at index best.",21:"A new record. best now holds this index.",12:"The index becomes a name with bookNames[toughest] and a health with bookHealth[toughest]."},expect:{out:"3 Ogre 9"}},{type:"text",md:"## A tie\n\nNow the Wolf and the Ogre both have 9 health. With `>`, a later monster takes the record only if it is strictly tougher, so the first of a tie keeps it."},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Wolf");
bookHealth.Add(9);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Ogre");
bookHealth.Add(9);
Console.WriteLine(bookNames[ToughestIndex(bookHealth)]);

int ToughestIndex(List<int> health)
{
    int best = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > health[best])
        {
            best = i;
        }
    }
    return best;
}`,expect:{out:"Wolf"}},{type:"text",md:"It prints `Wolf`. Change `>` to `>=` and run it again: `Ogre`. With `>=`, a tie hands the record to the later monster, so the last of a tie keeps it."},{type:"code",code:`List<string> bookNames = new List<string>();
List<int> bookHealth = new List<int>();
bookNames.Add("Grub");
bookHealth.Add(4);
bookNames.Add("Wolf");
bookHealth.Add(9);
bookNames.Add("Bat");
bookHealth.Add(2);
bookNames.Add("Ogre");
bookHealth.Add(9);
Console.WriteLine(bookNames[ToughestIndex(bookHealth)]);

int ToughestIndex(List<int> health)
{
    int best = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] >= health[best])
        {
            best = i;
        }
    }
    return best;
}`,expect:{out:"Ogre"}},{type:"text",md:"## Yes or no\n\n`AnyoneHurt` answers one question about the whole party. One hurt character is enough to say yes, so `return true;` is inside the loop. To say no, every character has to be checked, so `return false;` is after it."},{type:"code",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine(AnyoneHurt(health, 10));

bool AnyoneHurt(List<int> health, int maxHp)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < maxHp)
        {
            return true;
        }
    }
    return false;
}`,expect:{out:"True"}},{type:"text",md:"It prints `True`. Mote is at 7 of 10, so the loop returns at index 1 and never looks at Hero. Here is the same function with an `else` inside the loop:"},{type:"code",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine(AnyoneHurt(health, 10));

bool AnyoneHurt(List<int> health, int maxHp)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < maxHp)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    return false;
}`,expect:{out:"False",warning:"CS0162"}},{type:"note",kind:"trap",md:"With the `else`, it prints `False` while Mote is at 7 of 10. Rook is at full health, so the `else` answered for the whole party after one character. The build warns `warning CS0162: Unreachable code detected`, and runs anyway. One answer can be given early. The other is known only after the loop."},{type:"text",md:"## Without the list\n\nHere is `TotalHealth` for a party of three with no list."},{type:"code",code:`int health1 = 10;
int health2 = 7;
int health3 = 8;
Console.WriteLine("Total health: " + TotalHealth(health1, health2, health3));

int TotalHealth(int health1, int health2, int health3)
{
    return health1 + health2 + health3;
}`,expect:{out:"Total health: 25"}},{type:"text",md:"It prints the same `Total health: 25`. A fourth character costs a variable, a parameter, `+ health4` in the body, and a change to every call. A character who joins while the game runs cannot be added at all. `ToughestIndex` without the list is a nest of `if`s comparing each variable with every other one, and a new monster means rewriting every comparison."},{type:"ap",md:"For the 2026 exam's question 2(c), the code segment in your own program is probably a loop like these. Section 4.3 has the whole question. Without the list, the answer names: one variable per item (`health1`, `health2`, `health3`), one parameter per item on the code segment's first line, what replaces the loop (`health1 + health2 + health3` for a total, one `if` per item for a count), and what each new item costs. For a count, the `if`s have to be separate, not `else if`: an `else if` chain stops at the first match, as Section 4.3's `HowMany` showed."},{type:"mcq",id:"for-3-q1",question:"The line inside the loop is `total = health[i];`. What is printed?",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine(TotalHealth(health));

int TotalHealth(List<int> health)
{
    int total = 0;
    for (int i = 0; i < health.Count; i++)
    {
        total = health[i];
    }
    return total;
}`,choices:["8","25","10","0"],answer:0,why:["Each pass replaces total with the item, so after the loop total is the last item, 8. A total needs total = total + health[i].","25 needs the old total added in on every pass.","10 is the first item. Every later pass replaces it.","total is replaced on the first pass, so it is not 0 by the end."],verify:{out:"8"}},{type:"mcq",id:"for-3-q2",question:"`HealthiestIndex` is `ToughestIndex` with a new name. What is printed?",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(7);
health.Add(8);
Console.WriteLine(HealthiestIndex(health));

int HealthiestIndex(List<int> health)
{
    int best = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > health[best])
        {
            best = i;
        }
    }
    return best;
}`,choices:["0","10","2","3"],answer:0,why:["best is an index. 7 and 8 are both less than 10, so best is never changed and stays at index 0.","10 is the health at index 0. health[HealthiestIndex(health)] would print 10.","Index 2 has 8 health, which is less than 10.","3 is the Count. The last index is 2."],verify:{out:"0"}},{type:"mcq",id:"for-3-q3",question:"What is printed?",code:`List<int> health = new List<int>();
health.Add(10);
health.Add(10);
health.Add(7);
Console.WriteLine(AllFull(health, 10));
Console.WriteLine(AllFull(new List<int>(), 10));

bool AllFull(List<int> health, int maxHp)
{
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] < maxHp)
        {
            return false;
        }
    }
    return true;
}`,choices:["False, then True","False, then False","True, then True","False, then it crashes"],answer:0,why:["The 7 at index 2 returns false. For the empty list the loop runs zero times, nothing returns false, and the line after the loop returns true.","Nothing in the empty list is below 10, so the loop never returns false.","Index 2 is 7, below 10, so the first call returns false there.","The loop runs zero times on an empty list, so health[i] is never read."],verify:{out:`False
True`}},{type:"mcq",id:"for-3-q4",question:"The loop in `ToughestIndex` is changed to start at `int i = 0`. What changes?",choices:["Nothing it returns: the first pass compares index 0 with itself, and > is false.","It returns the last index of every list.","It crashes on the first pass.","It returns -1 for every list."],answer:0,why:["health[0] > health[0] is false, so best stays 0 on that pass. Every later pass is the same as before.","Only >= on a tie moves the record to a later index. Starting at 0 adds one pass that changes nothing.","Index 0 is in every list that is not empty, so reading it is safe.","best starts at 0 and is only ever set to an index, so it is never -1."],verify:{run:`List<int> a = new List<int>();
a.Add(10);
a.Add(7);
a.Add(8);
List<int> b = new List<int>();
b.Add(4);
b.Add(9);
b.Add(2);
b.Add(9);
Console.WriteLine(FromOne(a) + " " + FromOne(b));
Console.WriteLine(FromZero(a) + " " + FromZero(b));
int FromOne(List<int> health)
{
    int best = 0;
    for (int i = 1; i < health.Count; i++)
    {
        if (health[i] > health[best])
        {
            best = i;
        }
    }
    return best;
}
int FromZero(List<int> health)
{
    int best = 0;
    for (int i = 0; i < health.Count; i++)
    {
        if (health[i] > health[best])
        {
            best = i;
        }
    }
    return best;
}`,out:`0 1
0 1`}},{type:"parsons",id:"for-3-p1",prompt:"Put the lines in order so the program prints `50`, the gold in three piles added up.",lines:["List<int> gold = new List<int>();","gold.Add(12);","gold.Add(30);","gold.Add(8);","int total = 0;","for (int i = 0; i < gold.Count; i++)","{","    total = total + gold[i];","}","Console.WriteLine(total);"],distractors:["    total = gold[i];","    int total = 0;"],expect:{out:"50"}},{type:"exercise",id:"for-3-e1",prompt:'`names` and `gold` are parallel lists: `gold[i]` is how much gold `names[i]` carries. Write `RichestName`. It returns the name of the character with the most gold, the first one on a tie, or `"nobody"` when the lists are empty.',starter:`string RichestName(List<string> names, List<int> gold)
{
    return "?";
}`,solution:`string RichestName(List<string> names, List<int> gold)
{
    if (names.Count == 0)
    {
        return "nobody";
    }
    int best = 0;
    for (int i = 1; i < gold.Count; i++)
    {
        if (gold[i] > gold[best])
        {
            best = i;
        }
    }
    return names[best];
}`,given:`List<string> names = new List<string>();
names.Add("Rook");
names.Add("Mote");
names.Add("Hero");
names.Add("Pip");

List<int> Gold(int a, int b, int c, int d)
{
    List<int> gold = new List<int>();
    gold.Add(a);
    gold.Add(b);
    gold.Add(c);
    gold.Add(d);
    return gold;
}`,tests:[{call:"RichestName(names, Gold(3, 1, 2, 9))",expect:"Pip"},{call:"RichestName(names, Gold(8, 1, 2, 3))",expect:"Rook"},{call:"RichestName(names, Gold(12, 30, 30, 5))",expect:"Mote"},{call:"RichestName(new List<string>(), new List<int>())",expect:"nobody"}],hints:["Keep an index, `int best = 0;`, and compare `gold[i]` with `gold[best]`.","`>` keeps the first of a tie.","Test for the empty list first: `names[best]` on an empty list crashes."]},{type:"summary",items:["One answer from a list: declare it before the loop, change it inside, `return` it after.","A total starts at 0 and adds every item: `total = total + health[i];`. Declared inside the loop, it does not build (`CS0103`).","A count starts at 0 and adds 1 only when a test is true.","The biggest so far keeps an index: `best` starts at 0 and the loop starts at 1. `>` keeps the first of a tie, `>=` the last.","A yes or no loop returns one answer early, inside the loop, and the other after it. An `else` that returns inside the loop decides after one item and warns `CS0162`.","Without the list, a total is one variable and one parameter per item, added by hand: `health1 + health2 + health3`."]}]};var Ut=`List<string> MakeLevel1()
{
    List<string> level = new List<string>();
    level.Add("##########");
    level.Add("#@...#..+#");
    level.Add("#.##.#.#.#");
    level.Add("#.#..M.#.#");
    level.Add("#.#.##.#.#");
    level.Add("#...#..$.#");
    level.Add("##########");
    return level;
}`,ks=`int CountInRow(List<string> level, int y, char tile)
{
    int count = 0;
    for (int x = 0; x < level[y].Length; x++)
    {
        if (level[y][x] == tile)
        {
            count = count + 1;
        }
    }
    return count;
}`,gl={id:"for-4",chapter:5,number:"5.4",title:"Rows and columns: a loop inside a loop",from:"For 4 \xB7 Day 14",minutes:30,skills:["listloop"],goals:["Read one tile of a level with `level[y][x]`, row first","Compare a tile with a `char` in single quotes, like `'M'`","Visit every tile of a level with a loop inside a loop","Work out how many times the body of the inner loop runs"],blocks:[{type:"text",md:"A level in the game is a `List<string>`: one string per row, every row the same length, one character per tile. `level[1]` is a whole row, a string. `level[1][3]` is one character of that row. The first index picks the row and the second picks the tile inside it: row first."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(level[1]);
Console.WriteLine(level[1][1]);
Console.WriteLine(level[5][7]);

${Ut}`,expect:{out:`#@...#..+#
@
$`}},{type:"text",md:"Find the `$` in `MakeLevel1`: count down the `Add` lines to row 5, calling the first one row 0, then count across that string to column 7, calling the first character column 0."},{type:"recipe",title:"Reading one tile",template:"{level}[{y}][{x}]",parts:[{slot:"{level}",meaning:"the list of rows"},{slot:"[{y}]",meaning:"picks one row, a `string`. `y` counts down from 0 at the top."},{slot:"[{x}]",meaning:"picks one character of that row, a `char`. `x` counts across from 0 at the left."}]},{type:"text",md:"## One character is a char\n\nOne character has its own type, `char`, written in single quotes: `'M'`. Double quotes make a string, so `\"M\"` is a string with one letter in it. A row is a string, so its width is `level[y].Length`. The level is a list, so its height is `level.Count`.\n\nOne loop walks across one row: `y` stays where it is, and `x` runs from 0 to the end of the row."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 1, '.'));
Console.WriteLine(CountInRow(level, 0, '#'));

${ks}

${Ut}`,expect:{out:`5
10`}},{type:"text",md:"Row 1 is `#@...#..+#`, which has five dots. Row 0 is all wall: ten `#`."},{type:"note",kind:"trap",md:"A tile is a `char`, and `==` will not compare a `char` with a string. `level[3][5] == \"M\"` stops the build with `CS0019: Operator '==' cannot be applied to operands of type 'char' and 'string'`. Run the line below, then change `\"M\"` to `'M'` and run it again."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(level[3][5] == "M");

${Ut}`,expect:{error:"CS0019"}},{type:"text",md:"## A loop inside a loop\n\nTo visit every tile, put the loop across a row inside a loop down the rows. The outer loop picks a row with `y`. For each `y`, the inner loop runs `x` all the way across that row."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(CountOnLevel(level, 'M'));
Console.WriteLine(CountOnLevel(level, '.'));

int CountOnLevel(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == tile)
            {
                count = count + 1;
            }
        }
    }
    return count;
}

${Ut}`,expect:{out:`1
24`}},{type:"text",md:"Level 1 has one `M` and 24 dots. The game has this function too: `CountTiles` in `Levels.cs` is the same two loops, and `CheckLevel` uses `CountTiles(level, '+') < 1` to refuse a level with no door.\n\nWhich of `y` and `x` moves first? Step through this room of two rows and three columns, and watch both in the Variables pane."},{type:"step",code:`List<string> room = new List<string>();
room.Add("#M.");
room.Add("$.#");
for (int y = 0; y < room.Count; y++)
{
    for (int x = 0; x < room[y].Length; x++)
    {
        Console.WriteLine($"y {y}, x {x}: {room[y][x]}");
    }
}`,notes:{4:"The outer loop. y picks the row, and it changes only after the inner loop has finished.",6:"The inner loop. x runs across the row y is on, starting from 0 each time the outer loop comes round.",8:"Prints the tile at row y, column x."},expect:{out:`y 0, x 0: #
y 0, x 1: M
y 0, x 2: .
y 1, x 0: $
y 1, x 1: .
y 1, x 2: #`}},{type:"text",md:"`x` runs 0, 1, 2 while `y` stays 0. When row 0 is finished, `y` moves to 1 and `x` starts again at 0. The inner loop finishes a whole row on every pass of the outer loop, so the body runs once per tile: 2 rows of 3 tiles is 6 lines."},{type:"text",md:"## Backwards: level[x][y]\n\nOn a graph, across comes first. Here is `CountOnLevel` with the two indexes swapped, run on level 1."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(CountOnLevel(level, 'M'));

int CountOnLevel(List<string> level, char tile)
{
    int count = 0;
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[x][y] == tile)
            {
                count = count + 1;
            }
        }
    }
    return count;
}

${Ut}`,expect:{out:"",crash:"ArgumentOutOfRangeException"}},{type:"text",md:"It builds, then stops with `ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection.` `level[x]` asks the list for a row. Level 1 has rows 0 to 6, and on row 0 `x` runs to 9, so when `x` reaches 7 there is no row 7. Put the indexes back to `level[y][x]` and run it again."},{type:"note",kind:"trap",md:"On a level as tall as it is wide, `level[x][y]` does not crash. It reads the tile at the wrong place, and nothing warns you. On level 1, which is wider than it is tall, it crashes. Write `level[y][x]`: the row first."},{type:"ap",md:"Question 2(b) on the 2026 exam asks for a call to your own procedure that is accepted but makes the procedure behave incorrectly. `CountInRow(level, 7, '.')` builds, because 7 is an `int`. When it runs, `level[y]` asks level 1 for row 7, and the program stops with `ArgumentOutOfRangeException`. A strong answer gives the call with its numbers, the line that fails, and why: level 1 has rows 0 to 6."},{type:"mcq",id:"for-4-q1",question:"A level has 11 rows of 20 tiles. `CountOnLevel` is called once on it. How many times does the `if` inside the two loops run?",choices:["220","31","20","11"],answer:0,why:["The inner loop runs 20 times for each of the 11 rows: 11 times 20 is 220, once per tile.","31 adds the two loops. The inner loop is inside the outer one, so it runs all 20 passes again for every row.","20 is one row. The outer loop runs the inner loop once for each of the 11 rows.","11 is how many times the outer loop runs. Each of those passes runs the inner loop 20 times."],verify:{run:`List<string> level = new List<string>();
for (int i = 0; i < 11; i++)
{
    level.Add("####################");
}
int checks = 0;
for (int y = 0; y < level.Count; y++)
{
    for (int x = 0; x < level[y].Length; x++)
    {
        if (level[y][x] == 'M')
        {
            Console.WriteLine("monster");
        }
        checks = checks + 1;
    }
}
Console.WriteLine(checks);`,out:"220"}},{type:"mcq",id:"for-4-q2",question:"What is printed?",code:`List<string> room = new List<string>();
room.Add("#M#");
room.Add("...");
room.Add("#$#");
int x = 1;
int y = 2;
Console.WriteLine(room[x][y]);`,choices:[".","$","M","It crashes with ArgumentOutOfRangeException."],answer:0,why:["room[x][y] is room[1][2]: row 1, column 2, a floor tile. The room is square, so the swapped indexes do not crash.","The $ is at column 1 of row 2, which is room[y][x], room[2][1]. The first index picks the row.","The M is room[0][1], row 0. Neither index here is 0.","The room has rows 0 to 2 and each row has columns 0 to 2. room[1][2] is inside both."],verify:{out:"."}},{type:"mcq",id:"for-4-q3",question:"The inner loop tests `x < hall.Count`. What is printed?",code:`List<string> hall = new List<string>();
hall.Add("##$$#");
hall.Add("#$..$");
hall.Add("#####");
int loot = 0;
for (int y = 0; y < hall.Count; y++)
{
    for (int x = 0; x < hall.Count; x++)
    {
        if (hall[y][x] == '$')
        {
            loot = loot + 1;
        }
    }
}
Console.WriteLine(loot);`,choices:["2","4","3","It crashes with IndexOutOfRangeException."],answer:0,why:["hall.Count is 3, the number of rows, so x only reaches columns 0, 1, and 2. Those hold one $ in row 0 and one in row 1. Columns 3 and 4 are never looked at.","4 is every $ in the hall. The inner loop stops at hall.Count, 3, and two of the $ are in columns 3 and 4.","Count the $ in columns 0 to 2 only: row 0 has one, at column 2, and row 1 has one, at column 1.","Every row is 5 wide, so columns 0 to 2 are all there. Stopping early does not crash; it skips tiles. The width of a row is hall[y].Length."],verify:{out:"2"}},{type:"mcq",id:"for-4-q4",question:"`level` is level 1, seven rows of ten. Which call to `CountInRow` builds, then crashes when it runs?",choices:["CountInRow(level, 7, '.')","CountInRow(level, 6, '.')","CountInRow(level, 0, 'M')",'CountInRow(level, 1, "M")'],mono:!0,answer:0,why:["7 is an int, so it builds. Level 1 has rows 0 to 6, and level[7] stops the program with ArgumentOutOfRangeException.","Row 6 is the bottom wall, the last row. It runs and returns 0.","Row 0 is all wall, so it returns 0. Finding nothing is not a crash.",'"M" is a string and the parameter is a char. This one does not build: CS1503.'],verify:{cases:[{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 7, '.'));

${ks}

${Ut}`,out:"",crash:"ArgumentOutOfRangeException"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 6, '.'));

${ks}

${Ut}`,out:"0"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 0, 'M'));

${ks}

${Ut}`,out:"0"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 1, "M"));

${ks}

${Ut}`,error:"CS1503"}]}},{type:"parsons",id:"for-4-p1",prompt:"Put the lines in order so the program prints every tile of `room`, one per line, row 0 first: `#`, `M`, `#`, then `#`, `.`, `#`.",lines:['List<string> room = new List<string> { "#M#", "#.#" };',"for (int y = 0; y < room.Count; y++)","{","    for (int x = 0; x < room[y].Length; x++)","    {","        Console.WriteLine(room[y][x]);","    }","}"],distractors:["        Console.WriteLine(room[x][y]);"],expect:{out:`#
M
#
#
.
#`}},{type:"exercise",id:"for-4-e1",prompt:"Write `RowOf`. It returns the number of the first row, from the top, that has `tile` in it, or `-1` when no row has it. Level 1 has its `M` in row 3, so `RowOf(MakeLevel1(), 'M')` is `3`.",starter:`int RowOf(List<string> level, char tile)
{
    return 0;
}`,solution:`int RowOf(List<string> level, char tile)
{
    for (int y = 0; y < level.Count; y++)
    {
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == tile)
            {
                return y;
            }
        }
    }
    return -1;
}`,given:`${Ut}

List<string> Cave()
{
    List<string> level = new List<string>();
    level.Add("#####");
    level.Add("#@.$#");
    level.Add("#####");
    return level;
}`,tests:[{call:"RowOf(MakeLevel1(), 'M')",expect:"3"},{call:"RowOf(MakeLevel1(), '+')",expect:"1"},{call:"RowOf(MakeLevel1(), '$')",expect:"5"},{call:"RowOf(Cave(), '$')",expect:"1"},{call:"RowOf(Cave(), 'M')",expect:"-1"}],hints:["Use the two loops from `CountOnLevel`. When `level[y][x] == tile`, the answer is the row, so return `y`.","`return -1;` goes after both loops have finished, once every tile has been checked."]},{type:"summary",items:["A level is a `List<string>`, one string per row. `level[y][x]` is one tile: the row first, then the column.","A tile is a `char`, written in single quotes: `'M'`. Comparing a tile with `\"M\"` does not build (CS0019).","A row's width is `level[y].Length`. The level's height is `level.Count`.","In a loop inside a loop, `x` runs all the way across a row before `y` moves once. The body runs once per tile: rows times columns.","`level[x][y]` builds. On level 1 it crashes with `ArgumentOutOfRangeException`; on a square room it reads the wrong tile."]}]};var Oh=`List<string> MakeLevel1()
{
    List<string> level = new List<string>();
    level.Add("##########");
    level.Add("#@...#..+#");
    level.Add("#.##.#.#.#");
    level.Add("#.#..M.#.#");
    level.Add("#.#.##.#.#");
    level.Add("#...#..$.#");
    level.Add("##########");
    return level;
}`,Mr=`List<string> MakeRoom()
{
    List<string> room = new List<string>();
    room.Add("######");
    room.Add("#@.M.#");
    room.Add("#..$+#");
    room.Add("######");
    return room;
}`,wl={id:"for-5",chapter:5,number:"5.5",title:"Draw a level: build a row, then print it",from:"For 5 \xB7 Day 15",minutes:30,skills:["listloop"],goals:["Draw a level by building each row as a string and printing it once",'Say why `string row = "";` goes inside the outer loop',"Add two characters to a string without getting a number","Draw the player from `playerX` and `playerY`, not from the `@` in the data"],blocks:[{type:"text",md:"The two loops that count tiles can also draw them. The outer loop starts an empty string for each row. The inner loop adds one character to it for each tile. When the inner loop is over, the row is full, and one `Console.WriteLine` prints it."},{type:"code",code:`List<string> level = MakeLevel1();
DrawPlain(level);

void DrawPlain(List<string> level)
{
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (level[y][x] == '#')
            {
                row = row + "#";
            }
            else
            {
                row = row + " ";
            }
        }
        Console.WriteLine(row);
    }
}

${Oh}`,expect:{out:`##########
#    #   #
# ## # # #
# #    # #
# # ## # #
#   #    #
##########`}},{type:"text",md:"Walls are drawn as `#` and every other tile as a space, so only the shape of level 1 shows. The level has seven rows, and the screen shows seven lines."},{type:"recipe",title:"Drawing a grid",template:`for (int y = 0; y < {level}.Count; y++)
{
    string row = "";
    for (int x = 0; x < {level}[y].Length; x++)
    {
        row = row + {tile};
    }
    Console.WriteLine(row);
}`,parts:[{slot:"{level}",meaning:"the list of rows to draw"},{slot:'string row = "";',meaning:"inside the outer loop and above the inner one: a new, empty row for every `y`"},{slot:"row = row + {tile};",meaning:"inside the inner loop: one more character on the end of the row for every `x`. `{tile}` is what to draw for `level[y][x]`."},{slot:"Console.WriteLine(row);",meaning:"after the inner loop's closing brace and inside the outer loop: prints the row once, when it is full"}]},{type:"text",md:'Step through this room of two rows and watch `row` in the Variables pane. It grows one character at a time, and it goes back to `""` when `y` moves.'},{type:"step",code:`List<string> room = new List<string>();
room.Add("#@.#");
room.Add("#$M#");
for (int y = 0; y < room.Count; y++)
{
    string row = "";
    for (int x = 0; x < room[y].Length; x++)
    {
        row = row + room[y][x];
    }
    Console.WriteLine(row);
}`,notes:{6:'A new, empty row. This line runs once for each y, so row starts again at "" on every row.',9:"Adds the tile at row y, column x to the end of row. Nothing is printed yet.",11:"The inner loop has finished, so row holds the whole line. It is printed once."},expect:{out:`#@.#
#$M#`}},{type:"text",md:"## A char plus a char\n\n`row + room[y][x]` is a string plus a `char`, and that is a string one character longer. A `char` plus a `char` is different: C# adds the two characters' codes as numbers. Drawing every tile twice, for a wider map, shows the difference."},{type:"code",code:`string hall = "#@.$#";
string wrong = "";
string wide = "";
for (int x = 0; x < hall.Length; x++)
{
    wrong = wrong + (hall[x] + hall[x]);
    wide = wide + hall[x] + hall[x];
}
Console.WriteLine(wrong);
Console.WriteLine(wide);`,expect:{out:`70128927270
##@@..$$##`}},{type:"note",kind:"trap",md:"`(hall[x] + hall[x])` adds two `char`s first, because of the brackets, and gives a number: `#` is 35, so two of them are 70. The first line prints `70128927270`. Without the brackets, `wide + hall[x]` is a string, and adding the second `hall[x]` to that string gives `##@@..$$##`. Add the characters to the string one at a time."},{type:"text",md:'## Where the row is declared\n\nHere is the same drawing with `string row = "";` moved above both loops.'},{type:"code",code:`List<string> room = MakeRoom();
string row = "";
for (int y = 0; y < room.Count; y++)
{
    for (int x = 0; x < room[y].Length; x++)
    {
        row = row + room[y][x];
    }
    Console.WriteLine(row);
}

${Mr}`,expect:{out:`######
#######@.M.#
#######@.M.##..$+#
#######@.M.##..$+#######`}},{type:"text",md:"The first line is `######`, the top wall. The second is `#######@.M.#`: row 0 and row 1 together, because nothing emptied `row` when `y` moved. Every line holds every row so far. A count lasts for the whole level, so it is declared above both loops. A row lasts for one `y`, so it is declared inside the outer loop."},{type:"text",md:"## The player\n\nThe game's `DrawLevel` in `Levels.cs` has the same shape, with `playerX` and `playerY` as parameters and three rules for each tile, tested in this order:\n\n1. The square at `playerX`, `playerY` is drawn as `@`.\n2. The `@` in the data, where the player started, is drawn as `.`.\n3. Every other tile is drawn as it is."},{type:"code",code:`List<string> room = MakeRoom();
DrawLevel(room, 1, 1);
Console.WriteLine();
DrawLevel(room, 2, 1);

void DrawLevel(List<string> level, int playerX, int playerY)
{
    for (int y = 0; y < level.Count; y++)
    {
        string row = "";
        for (int x = 0; x < level[y].Length; x++)
        {
            if (x == playerX && y == playerY)
            {
                row = row + "@";
            }
            else if (level[y][x] == '@')
            {
                row = row + ".";
            }
            else
            {
                row = row + level[y][x];
            }
        }
        Console.WriteLine(row);
    }
}

${Mr}`,expect:{out:`######
#@.M.#
#..$+#
######

######
#.@M.#
#..$+#
######`}},{type:"note",kind:"trap",md:"The `@` in the data is where the player started, and it never moves. Where the player is now comes from `playerX` and `playerY`. After one step to the right, row 1 is `#.@M.#`: the start square is floor. Test the player's square first. With the `@` test first, a player standing on the start square is drawn as `.`."},{type:"ap",md:'Question 2(b) on the 2025 exam (Set 2) asks for a modification to your code that would result in a logic error, and why. Moving `string row = "";` above both loops is one: the program still builds and runs, but nothing empties `row` when `y` moves, so each printed line holds every row so far. On the room above, the second line is `#######@.M.#` where it should be `#@.M.#`. A strong answer names the line that moved, what prints, and why.'},{type:"mcq",id:"for-5-q1",question:"A level has 11 rows of 20 tiles. It is drawn with the recipe above. How many times does `Console.WriteLine(row);` run?",choices:["11","220","20","31"],answer:0,why:["The line is after the inner loop and inside the outer one, so it runs once per row. The 20 decides how long each line is.","220 is how many times the inner loop's body runs, once per tile. The WriteLine is outside the inner loop.","20 is the width of a row: the length of each printed line, not the number of lines.","31 adds rows and columns. The WriteLine runs once for each pass of the outer loop."],verify:{run:`List<string> level = new List<string>();
for (int i = 0; i < 11; i++)
{
    level.Add("....................");
}
int lines = 0;
for (int y = 0; y < level.Count; y++)
{
    string row = "";
    for (int x = 0; x < level[y].Length; x++)
    {
        row = row + level[y][x];
    }
    lines = lines + 1;
}
Console.WriteLine(lines);`,out:"11"}},{type:"mcq",id:"for-5-q2",question:"What is printed?",code:`string row = "#";
row = row + ('$' + '$');
row = row + "#";
Console.WriteLine(row);`,choices:["#72#","#$$#","#$#","It does not build."],answer:0,why:[`The brackets add the two chars first. '$' is 36, so the sum is the number 72, and "#" + 72 + "#" is #72#.`,"That needs the chars added to the string one at a time: row + '$' + '$'.","Two chars are added, and the brackets make them a number before they reach the string.","A string plus a number builds. The number is turned into its digits."],verify:{out:"#72#"}},{type:"mcq",id:"for-5-q3",question:"What is the second line printed?",code:`List<string> room = new List<string>();
room.Add("#M#");
room.Add("#$#");
string row = "";
for (int y = 0; y < room.Count; y++)
{
    for (int x = 0; x < room[y].Length; x++)
    {
        row = row + room[y][x];
    }
    Console.WriteLine(row);
}`,choices:["#M##$#","#$#","#M#","#$##M#"],answer:0,why:["row is declared above both loops, so it still holds #M# when y moves to 1, and row 1 is added to the end of it.",'#$# is row 1 by itself. That needs string row = ""; inside the outer loop.',"#M# is the first line. The second pass adds row 1 to it.","Row 0 is added first, so it comes first in the string."],verify:{out:`#M#
#M##$#`}},{type:"mcq",id:"for-5-q4",question:"The `@` test comes before the player test. The player is standing on the start square, at x 1 and y 1. What is the second line printed?",code:`List<string> room = new List<string>();
room.Add("#####");
room.Add("#@.$#");
room.Add("#####");
int playerX = 1;
int playerY = 1;
for (int y = 0; y < room.Count; y++)
{
    string row = "";
    for (int x = 0; x < room[y].Length; x++)
    {
        if (room[y][x] == '@')
        {
            row = row + ".";
        }
        else if (x == playerX && y == playerY)
        {
            row = row + "@";
        }
        else
        {
            row = row + room[y][x];
        }
    }
    Console.WriteLine(row);
}`,choices:["#..$#","#@.$#","#.@$#","#@@$#"],answer:0,why:["At x 1 the first test, room[y][x] == '@', is true, so a . is added and the else if is never asked. The player disappears.","That needs the player test first. Here the @ test wins, because it comes first in the chain.","The player is at x 1, not x 2. Nothing in this code moves anything.","One tile adds one character: only one branch of an if chain runs."],verify:{out:`#####
#..$#
#####`}},{type:"parsons",id:"for-5-p1",prompt:"Put the lines in order so the program draws `room` with every tile twice: `##MM##`, then `##$$##`.",lines:['List<string> room = new List<string> { "#M#", "#$#" };',"for (int y = 0; y < room.Count; y++)","{",'    string row = "";',"    for (int x = 0; x < room[y].Length; x++)","    {","        row = row + room[y][x] + room[y][x];","    }","    Console.WriteLine(row);","}"],distractors:["        row = row + (room[y][x] + room[y][x]);"],expect:{out:`##MM##
##$$##`}},{type:"exercise",id:"for-5-e1",prompt:"Write `DrawRow`. It returns row `y` of the level as the game draws it, by the three rules: `@` at `playerX`, `playerY`; `.` where the data has `@`; every other tile as it is. In `MakeRoom()`, row 1 is `#@.M.#`, so `DrawRow(MakeRoom(), 1, 2, 1)` is `#.@M.#`.",starter:`string DrawRow(List<string> level, int y, int playerX, int playerY)
{
    return "?";
}`,solution:`string DrawRow(List<string> level, int y, int playerX, int playerY)
{
    string row = "";
    for (int x = 0; x < level[y].Length; x++)
    {
        if (x == playerX && y == playerY)
        {
            row = row + "@";
        }
        else if (level[y][x] == '@')
        {
            row = row + ".";
        }
        else
        {
            row = row + level[y][x];
        }
    }
    return row;
}`,given:Mr,tests:[{call:"DrawRow(MakeRoom(), 1, 1, 1)",expect:"#@.M.#"},{call:"DrawRow(MakeRoom(), 1, 2, 1)",expect:"#.@M.#"},{call:"DrawRow(MakeRoom(), 2, 2, 1)",expect:"#..$+#"},{call:"DrawRow(MakeRoom(), 2, 3, 2)",expect:"#..@+#"},{call:"DrawRow(MakeRoom(), 1, 3, 2)",expect:"#..M.#"}],hints:["This is the inner loop of `DrawLevel`, with `y` handed in. Build `row` and return it instead of printing it.","The player is at this square when `x == playerX && y == playerY`. Test that before the test for `'@'`."]},{type:"summary",items:["To draw a level, build each row as a string in the inner loop and print it once, after the inner loop, inside the outer one.",'`string row = "";` goes inside the outer loop, so every `y` starts with an empty row. Above both loops, each line holds every row so far.',"A string plus a `char` is a string. A `char` plus a `char` is a number: `'#' + '#'` is 70.","`Console.WriteLine(row);` runs once per row. The width of the level decides how long each line is.","The `@` in the data is the start. The player is drawn from `playerX` and `playerY`, tested first."]}]};var Xn=`int StepX(string command)
{
    if (command == "a")
    {
        return -1;
    }
    else if (command == "d")
    {
        return 1;
    }
    else
    {
        return 0;
    }
}`,ra=`int StepY(string command)
{
    if (command == "w")
    {
        return -1;
    }
    else if (command == "s")
    {
        return 1;
    }
    else
    {
        return 0;
    }
}`,zh=`void DrawHall(string hall, int playerX)
{
    string row = "";
    for (int x = 0; x < hall.Length; x++)
    {
        if (x == playerX)
        {
            row = row + "@";
        }
        else
        {
            row = row + hall[x];
        }
    }
    Console.WriteLine(row);
}`,yl=`string hall = "#....+#";
int playerX = 1;
int turns = 0;
bool playing = true;
while (playing)
{
    DrawHall(hall, playerX);
    string command = Console.ReadLine();
    turns = turns + 1;
    if (command == "quit")
    {
        playing = false;
    }
    else
    {
        playerX = playerX + StepX(command);
        if (hall[playerX] == '+')
        {
            Console.WriteLine("Through the door.");
            playing = false;
        }
    }
}
Console.WriteLine("Turns: " + turns);

${zh}

${Xn}`,Er=e=>`int CountMoves(List<string> commands)
{
    int moves = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        if (StepX(commands[i]) != 0 ${e} StepY(commands[i]) != 0)
        {
            moves = moves + 1;
        }
    }
    return moves;
}`,bl={id:"for-6",chapter:5,number:"5.6",title:"The game loop, and a walk replayed with for",from:"For 6 \xB7 Day 16",minutes:30,skills:["listloop"],goals:["Say why the game loop is a `while` and every other loop is a `for`","Name what makes `playing` false and ends the game","Turn a command into a step with `StepX` and `StepY`","Replay a list of commands with a `for` loop, starting from where the player started"],blocks:[{type:"text",md:"A `for` loop knows before its first pass how many passes it will make: `i < commands.Count`. The game cannot know how many commands the player will type. It runs until the player quits, wins, or loses, so `Program.cs` has one loop that is not a `for`:\n\n- `bool playing = true;`\n- `while (playing)`\n\nAs long as `playing` is true, the braces run again. A line inside them sets `playing` to false: when the player types `quit`, goes through the last door, or when nobody in the party is alive."},{type:"recipe",title:"A while loop",template:`while ({condition})
{
    {body}
}`,parts:[{slot:"{condition}",meaning:"a `bool`, asked before every pass. When it is false, the loop stops and the line after the closing brace runs."},{slot:"{body}",meaning:"one pass. In the game, one pass is one turn."}]},{type:"text",md:"## One pass, one turn\n\nThis is a game loop on a hall one row tall. Each pass draws the hall, reads one command, and decides what it does. The program reads its commands from the input, one per line: `d`, `help`, `d`, `d`, `d`."},{type:"code",code:yl,stdin:`d
help
d
d
d
`,expect:{out:`#@...+#
#.@..+#
#.@..+#
#..@.+#
#...@+#
Through the door.
Turns: 5`}},{type:"text",md:"The loop made five passes, one per command, and drew the hall on each. `help` is not a move, so the third drawing is the same as the second. The fifth `d` puts the player on the `+`, the line inside sets `playing` to false, and the loop stops. Two lines in this loop set `playing` to false, and nothing before the loop starts says which one will run, or when."},{type:"note",kind:"trap",md:"Something inside a `while` loop has to make the condition false. If no line ever sets `playing` to false, the loop never stops, and the program runs until it is stopped by hand."},{type:"text",md:"## StepX and StepY\n\n`StepX` and `StepY` in `Screens.cs` turn a command into a step. `StepX` gives `-1` for `a`, `1` for `d`, and `0` for anything else. `StepY` gives `-1` for `w` and `1` for `s`. `Program.cs` uses them as `int newX = playerX + StepX(command);`."},{type:"code",code:`Console.WriteLine(StepX("a"));
Console.WriteLine(StepX("d"));
Console.WriteLine(StepX("help"));
Console.WriteLine(StepY("w"));
Console.WriteLine(StepY("d"));

${Xn}

${ra}`,expect:{out:`-1
1
0
-1
0`}},{type:"text",md:"## Replaying a recording\n\nA recording of a game is a list of commands. A list knows how long it is, so a `for` loop can replay it. `CountMoves` counts the commands that move the player at all, across or down."},{type:"code",code:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Er("||")}

${Xn}

${ra}`,expect:{out:"2"}},{type:"text",md:"`d` moves across and `s` moves down. `help` is 0 and 0, so the `if` is false for it.\n\nTo find where a walk ends, start where the player started and add each step to it. Step through `WalkX` and watch `x` in the Variables pane."},{type:"step",code:`List<string> commands = new List<string>();
commands.Add("d");
commands.Add("d");
commands.Add("s");
commands.Add("a");
Console.WriteLine(WalkX(commands, 1));

int WalkX(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}

${Xn}`,notes:{6:"Calls WalkX with the list and a start of 1.",10:"The walk starts where it is told: x is startX, 1.",11:"commands.Count is 4, so the loop knows before it starts that it makes 4 passes.",13:"StepX turns the command into -1, 0, or 1, and that is added to where x already is."},expect:{out:"2"}},{type:"text",md:"`x` goes 1, 2, 3, 3, 2. The `s` changes nothing across, and the `a` takes one away."},{type:"note",kind:"trap",md:"Two ways to get the walk wrong, both of which build. `x = StepX(commands[i]);`, with no `x +`, replaces `x` on every pass, so only the last command counts: the walk above gives `-1`. `int x = 0;` in place of `int x = startX;` starts the walk at the left wall: it gives `1`."},{type:"code",code:`List<string> commands = new List<string> { "d", "d", "s", "a" };
Console.WriteLine(WalkReplace(commands, 1));
Console.WriteLine(WalkFromZero(commands, 1));

int WalkReplace(List<string> commands, int startX)
{
    int x = startX;
    for (int i = 0; i < commands.Count; i++)
    {
        x = StepX(commands[i]);
    }
    return x;
}

int WalkFromZero(List<string> commands, int startX)
{
    int x = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        x = x + StepX(commands[i]);
    }
    return x;
}

${Xn}`,expect:{out:`-1
1`}},{type:"ap",md:'Question 2(a) on the 2025 exam asks about a Boolean expression in your own code: what it is, and which values make it true and which make it false. In `CountMoves` the expression is `StepX(commands[i]) != 0 || StepY(commands[i]) != 0`. It is true when `commands[i]` is `"d"`, because `StepX("d")` is 1, and false when it is `"help"`, because both steps are 0. A strong answer copies the expression from the code and gives a specific value on each side.'},{type:"mcq",id:"for-6-q1",question:"Why is the game loop a `while` and not a `for`?",choices:["A for loop knows how many passes it will make before it starts, and the game cannot know how many commands the player will type.","A while loop runs faster than a for loop.","Only a while loop can call Console.ReadLine inside it.","A for loop cannot have an if inside it."],answer:0,why:["The game runs until the player quits, wins, or loses. Nothing before the first turn says when that will be.","Speed is not the reason. A loop is a while when the number of passes is not known before it starts.","Any loop can read input. The game reads one command per pass because it does not know how many passes there will be.","CountMoves has an if inside its for loop. The difference is whether the number of passes is known."],verify:null},{type:"mcq",id:"for-6-q2",question:"`CountMoves` is written with `&&` in place of `||`. What is printed?",code:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Er("&&")}`,choices:["0","2","1","3"],answer:0,why:["&& needs both steps to be nonzero. No command moves across and down at once, so the if is never true.","2 is what || gives: any move at all. && asks for a move across and a move down in one command.","d moves across but not down, and s moves down but not across. Neither passes &&.","3 counts every command. help is 0 and 0, and it fails both versions of the test."],verify:{run:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Er("&&")}

${Xn}

${ra}`,out:"0"}},{type:"mcq",id:"for-6-q3",question:"The game loop from the top of this section is run with this input, one command per line: `a`, `quit`, `d`, `d`. What is the last line printed?",choices:["Turns: 2","Turns: 4","Through the door.","Turns: 1"],answer:0,why:["The first pass reads a and moves the player to x 0. The second reads quit and sets playing to false, so the loop stops. The two d commands are never read.","The loop stops at quit. Nothing after it is read.","The player never reaches the +. The a moves away from it, and the loop ends at quit.","turns goes up on every pass, the quit pass too."],verify:{run:yl,stdin:`a
quit
d
d
`,out:`#@...+#
@....+#
Turns: 2`}},{type:"mcq",id:"for-6-q4",question:"What is printed?",code:`List<string> commands = new List<string> { "s", "s", "w" };
Console.WriteLine(WalkY(commands, 3));

int WalkY(List<string> commands, int startY)
{
    int y = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        y = y + StepY(commands[i]);
    }
    return y;
}`,choices:["1","4","-1","3"],answer:0,why:["y starts at 0, not at startY. Down, down, and up from 0 ends at 1.","4 is the right walk: down, down, and up from 3. That needs y to start at startY.","-1 is the last command alone. This loop adds each step to y.","3 is where the walk starts, startY. The loop never uses startY."],verify:{run:`List<string> commands = new List<string> { "s", "s", "w" };
Console.WriteLine(WalkY(commands, 3));

int WalkY(List<string> commands, int startY)
{
    int y = 0;
    for (int i = 0; i < commands.Count; i++)
    {
        y = y + StepY(commands[i]);
    }
    return y;
}

${ra}`,out:"1"}},{type:"parsons",id:"for-6-p1",prompt:"Put the lines in order so the program counts the commands that move across, `a` or `d`, and prints `2`.",lines:['List<string> typed = new List<string> { "d", "help", "a", "s" };',"int across = 0;","for (int i = 0; i < typed.Count; i++)","{",'    if (typed[i] == "a" || typed[i] == "d")',"    {","        across = across + 1;","    }","}","Console.WriteLine(across);"],distractors:['    if (typed[i] == "a" && typed[i] == "d")'],expect:{out:"2"}},{type:"exercise",id:"for-6-e1",prompt:"A recording is a list of commands, one per turn. Write `TurnsPlayed`. It returns how many turns the game lasted: the commands up to and including the first `quit`, or all of them when there is no `quit`. For `d`, `help`, `quit`, `s` it is `3`.",starter:`int TurnsPlayed(List<string> commands)
{
    return 0;
}`,solution:`int TurnsPlayed(List<string> commands)
{
    for (int i = 0; i < commands.Count; i++)
    {
        if (commands[i] == "quit")
        {
            return i + 1;
        }
    }
    return commands.Count;
}`,tests:[{call:'TurnsPlayed(new List<string> { "d", "help", "quit", "s" })',expect:"3"},{call:'TurnsPlayed(new List<string> { "quit", "d" })',expect:"1"},{call:'TurnsPlayed(new List<string> { "d", "d", "s" })',expect:"3"},{call:'TurnsPlayed(new List<string> { "a", "quit", "w", "quit" })',expect:"2"},{call:"TurnsPlayed(new List<string>())",expect:"0"}],hints:['When `commands[i]` is `"quit"`, the turns so far are `i + 1`, because `i` counts from 0. Return that.',"If the loop finishes without finding a `quit`, every command was a turn: return `commands.Count` after the loop."]},{type:"summary",items:["A `for` loop knows how many passes it will make before it starts. The game loop cannot, so it is the one `while` in the game: `while (playing)`.","A `while` loop runs until its condition is false. In the game, `playing` is set to false by `quit`, the last door, or a party with nobody alive.","One pass of the game loop is one turn: draw, read a command, decide.","`StepX` gives -1 for `a`, 1 for `d`, and 0 for anything else. `StepY` does the same for `w` and `s`.","To replay a walk, start at `startX` and add each step: `x = x + StepX(commands[i]);`."]}]};var Wr=[{n:1,title:"Variables",from:"Review 1"},{n:2,title:"If statements",from:"Review 2"},{n:3,title:"Functions",from:"Functions 1 to 6"},{n:4,title:"Lists",from:"Lists 1 to 3"},{n:5,title:"For loops",from:"For 1 to 6"}],St=[Jo,Qo,el,tl,nl,sl,al,rl,il,ol,ll,cl,hl,dl,ul,pl,ml,fl,gl,wl,bl];var Ze=class extends Error{constructor(t,n,s,a,r="error"){super(n),this.code=t,this.line=s,this.col=a,this.severity=r}},Fh=new Set(["int","double","bool","string","char","void","var","object","float","long","decimal","byte","short","uint","ulong","if","else","for","foreach","in","while","do","break","continue","return","new","true","false","null","static","const","using","class","struct","namespace","public","private","protected","internal","switch","case","default","try","catch","finally","throw","this","base","out","ref","params","goto","is","as","typeof","sizeof","enum","interface"]),jh=["<<=",">>=","??=","=>","==","!=","<=",">=","&&","||","++","--","+=","-=","*=","/=","%=","&=","|=","^=","??","?.","::","<<","+","-","*","/","%","=","<",">","!","&","|","^","~","?",":",";",",",".","(",")","{","}","[","]"];function vl(e,t={offset:0,line:1,col:1}){let n=[],s=0,a=t.line,r=t.col,i=e.length,o=(f=1)=>{for(let d=0;d<f;d++)e[s]===`
`?(a++,r=1):r++,s++},l=(f,d,m,w,x,$={})=>n.push({kind:f,value:d,start:t.offset+m,end:t.offset+s,line:w,col:x,endLine:a,endCol:r,...$});for(;s<i;){let f=e[s];if(f===" "||f==="	"||f==="\r"||f===`
`||f==="\uFEFF"){o();continue}if(f==="/"&&e[s+1]==="/"){for(;s<i&&e[s]!==`
`;)o();continue}if(f==="/"&&e[s+1]==="*"){let $=a,A=r;for(o(2);s<i&&!(e[s]==="*"&&e[s+1]==="/");)o();if(s>=i)throw new Ze("CS1035","End-of-file found, '*/' expected",$,A);o(2);continue}if(f==="#"){for(;s<i&&e[s]!==`
`;)o();continue}let d=s,m=a,w=r;if(/[A-Za-z_]/.test(f)||f==="@"&&/[A-Za-z_]/.test(e[s+1]||"")){for(f==="@"&&o();s<i&&/[A-Za-z0-9_]/.test(e[s]);)o();let $=e.slice(d,s).replace(/^@/,"");l(Fh.has($)&&f!=="@"?"kw":"id",$,d,m,w);continue}if(/[0-9]/.test(f)||f==="."&&/[0-9]/.test(e[s+1]||"")){let $=!1;if(f==="0"&&(e[s+1]==="x"||e[s+1]==="X")){for(o(2);s<i&&/[0-9A-Fa-f_]/.test(e[s]);)o();let B=e.slice(d+2,s).replace(/_/g,""),z=parseInt(B,16);l("int",z,d,m,w,{text:e.slice(d,s)});continue}for(;s<i&&/[0-9_]/.test(e[s]);)o();if(e[s]==="."&&/[0-9]/.test(e[s+1]||""))for($=!0,o();s<i&&/[0-9_]/.test(e[s]);)o();if((e[s]==="e"||e[s]==="E")&&/[0-9+-]/.test(e[s+1]||""))for($=!0,o(),(e[s]==="+"||e[s]==="-")&&o();s<i&&/[0-9]/.test(e[s]);)o();let A="";s<i&&/[dDfFmMlLuU]/.test(e[s])&&(A=e[s].toLowerCase(),o(),/[lLuU]/.test(e[s]||"")&&o());let L=e.slice(d,s),g=L.replace(/_/g,"").replace(/[dDfFmMlLuU]+$/,"");if(A==="f"||A==="m")l("badnum",g,d,m,w,{suffix:A,text:L});else if(A==="l"||A==="u")l("badnum",g,d,m,w,{suffix:A,text:L});else if($||A==="d")l("double",Number(g),d,m,w,{text:L});else{let B=Number(g);B>2147483647?B<=4294967295?l("badnum",g,d,m,w,{suffix:"u",text:L}):l("badnum",g,d,m,w,{suffix:"l",text:L}):l("int",B,d,m,w,{text:L})}continue}if(f==='"'||f==="@"&&e[s+1]==='"'){let $=f==="@";$&&o(),o();let A="";for(;;){if(s>=i||!$&&e[s]===`
`)throw new Ze("CS1010","Newline in constant",m,w);let L=e[s];if(L==='"'){if($&&e[s+1]==='"'){A+='"',o(2);continue}o();break}if(L==="\\"&&!$){A+=h();continue}A+=L,o()}l("string",A,d,m,w);continue}if(f==="$"&&(e[s+1]==='"'||e[s+1]==="@"&&e[s+2]==='"')){let $=e[s+1]==="@";o($?3:2);let A=[],L="";for(;;){if(s>=i||!$&&e[s]===`
`)throw new Ze("CS1010","Newline in constant",m,w);let g=e[s];if(g==='"'){if($&&e[s+1]==='"'){L+='"',o(2);continue}o();break}if(g==="{"&&e[s+1]==="{"){L+="{",o(2);continue}if(g==="}"&&e[s+1]==="}"){L+="}",o(2);continue}if(g==="\\"&&!$){L+=h();continue}if(g==="{"){L&&A.push({text:L}),L="",o();let B=s,z=a,_=r,F=0,K=null,k=null,j=-1;for(;s<i;){let C=e[s];if(C==='"'||C==="'"){let W=C;for(o();s<i&&e[s]!==W;)e[s]==="\\"&&o(),o();o();continue}if(C==="("||C==="["||C==="{")F++;else if(C===")"||C==="]")F--;else if(C==="}"){if(F===0)break;F--}else if(C===":"&&F===0&&j<0){j=s,o();let W=s;for(;s<i&&e[s]!=="}";)o();K=e.slice(W,s);break}else if(C===","&&F===0&&j<0){j=s,o();let W=s;for(;s<i&&e[s]!=="}"&&e[s]!==":";)o();if(k=e.slice(W,s).trim(),e[s]===":"){o();let R=s;for(;s<i&&e[s]!=="}";)o();K=e.slice(R,s)}break}else if(C===`
`&&!$)throw new Ze("CS1010","Newline in constant",m,w);o()}if(s>=i)throw new Ze("CS1010","Newline in constant",m,w);let O=e.slice(B,j>=0?j:s);o(),A.push({expr:O,base:{offset:t.offset+B,line:z,col:_},fmt:K,align:k});continue}L+=g,o()}L&&A.push({text:L}),l("interp",A,d,m,w);continue}if(f==="'"){o();let $;if(e[s]==="\\")$=h();else{if(e[s]==="'"||e[s]===`
`||s>=i)throw new Ze("CS1011","Empty character literal",m,w);$=e[s],o()}if(e[s]!=="'"){for(;s<i&&e[s]!=="'"&&e[s]!==`
`;)o();throw e[s]==="'"&&o(),new Ze("CS1012","Too many characters in character literal",m,w)}o(),l("char",$,d,m,w);continue}let x=jh.find($=>e.startsWith($,s));if(x){o(x.length),l("op",x,d,m,w);continue}throw new Ze("CS1056",`Unexpected character '${f}'`,m,w)}return n.push({kind:"eof",value:"",start:t.offset+s,end:t.offset+s,line:a,col:r,endLine:a,endCol:r}),n;function h(){let f=a,d=r;o();let m=e[s];switch(o(),m){case"n":return`
`;case"t":return"	";case"r":return"\r";case"0":return"\0";case"\\":return"\\";case'"':return'"';case"'":return"'";case"a":return"\x07";case"b":return"\b";case"f":return"\f";case"v":return"\v";case"u":{let w=e.slice(s,s+4);return o(4),String.fromCharCode(parseInt(w,16))}default:throw new Ze("CS1009","Unrecognized escape sequence",f,d)}}}var qr=new Set(["int","double","bool","string","char","void","var","object","float","long","decimal","byte","short","uint","ulong"]),Vh=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>=","??="]);function qn(e){let t=vl(e),n=0,s=(v=0)=>t[Math.min(n+v,t.length-1)],a=()=>t[Math.max(0,n-1)],r=()=>t[n++],i=(v,Y=0)=>{let Q=s(Y);return(Q.kind==="op"||Q.kind==="kw")&&Q.value===v},o=v=>i(v)?r():null,l=v=>({line:v.line,col:v.col,start:v.start}),h=v=>(v.end=a().end,v.endLine=a().endLine,v.endCol=a().endCol,v),f=(v,Y)=>{let Q=a(),Ae=Q.end,Ce=Q.endCol;for(;Ae<e.length&&(e[Ae]===" "||e[Ae]==="	");)Ae++,Ce++;return(e[Ae]==="\r"||e[Ae]===`
`||Ae>=e.length)&&(Ae=Q.end,Ce=Q.endCol),new Ze(v,Y,Q.endLine,Ce)},d=(v,Y,Q)=>new Ze(Y,Q,v.line,v.col),m=v=>v.kind==="eof"?"":v.kind==="string"?JSON.stringify(v.value):v.kind==="char"?`'${v.value}'`:String(v.text??v.value);function w(v){if(i(v))return r();throw v===";"?f("CS1002","; expected"):v===")"?f("CS1026",") expected"):v==="}"?f("CS1513","} expected"):v==="{"?f("CS1514","{ expected"):v==="]"?f("CS1003","Syntax error, ']' expected"):f("CS1003",`Syntax error, '${v}' expected`)}function x(){let v=s();if(v.kind==="id")return r();throw v.kind==="kw"?d(v,"CS1041",`Identifier expected; '${v.value}' is a keyword`):f("CS1001","Identifier expected")}function $(){let v=n;try{return A()}catch{return n=v,null}}function A(){let v=s(),Y;if(v.kind==="kw"&&qr.has(v.value))r(),Y={name:v.value,args:[],tok:v};else if(v.kind==="id"){for(r(),Y={name:v.value,args:[],tok:v};i(".")&&s(1).kind==="id"&&/^(System|Collections|Generic)$/.test(Y.name.split(".").pop());)r(),Y.name+="."+r().value;if(i("<")){for(r(),Y.args.push(A());o(",");)Y.args.push(A());if(!i(">"))throw new Error("not a type");r()}}else throw new Error("not a type");if(i("?")&&!(s(1).kind==="id"&&i(":",2))){let Q=s(1);Q.kind==="op"&&Q.value==="("||(r(),Y.nullable=!0)}for(;i("[")&&i("]",1);)r(),r(),Y.array=!0;return Y.end=a().end,Y}function L(){let v=[];for(;i("using")&&s(1).kind==="id";){for(;!i(";")&&s().kind!=="eof";)r();w(";")}for(;s().kind!=="eof";)v.push(z(!0));return{k:"Program",body:v,src:e}}function g(){let v=w("{"),Y=[];for(;!i("}");){if(s().kind==="eof")throw f("CS1513","} expected");Y.push(z())}return r(),h({k:"Block",body:Y,...l(v)})}function B(){let v=s(),Y=z();if(Y.k==="VarDecl")throw new Ze("CS1023","Embedded statement cannot be a declaration or labeled statement",v.line,v.col);return Y}function z(v=!1){let Y=s();if(Y.kind==="op"&&Y.value==="{")return g();if(Y.kind==="op"&&Y.value===";")return r(),h({k:"Empty",...l(Y)});if(Y.kind==="kw")switch(Y.value){case"if":{r(),w("(");let Ce=j();w(")");let Ye=B(),Ne=null;return i("else")&&(r(),Ne=B()),h({k:"If",cond:Ce,then:Ye,else:Ne,...l(Y)})}case"else":throw d(Y,"CS8641","'else' cannot start a statement.");case"while":{r(),w("(");let Ce=j();w(")");let Ye=B();return h({k:"While",cond:Ce,body:Ye,...l(Y)})}case"do":{r();let Ce=B();if(!i("while"))throw f("CS1003","Syntax error, 'while' expected");r(),w("(");let Ye=j();return w(")"),w(";"),h({k:"Do",body:Ce,cond:Ye,...l(Y)})}case"for":{r(),w("(");let Ce=[];if(!i(";")){let yt=F();if(yt)Ce=[yt];else for(Ce.push(k());o(",");)Ce.push(k())}w(";");let Ye=i(";")?null:j();w(";");let Ne=[];if(!i(")"))for(Ne.push(k());o(",");)Ne.push(k());w(")");let wt=B();return h({k:"For",init:Ce,cond:Ye,update:Ne,body:wt,...l(Y)})}case"foreach":{r(),w("(");let Ce=A(),Ye=x();if(!i("in"))throw f("CS1515","'in' expected");r();let Ne=j();w(")");let wt=B();return h({k:"Foreach",type:Ce,name:Ye.value,nameTok:Ye,coll:Ne,body:wt,...l(Y)})}case"break":return r(),w(";"),h({k:"Break",...l(Y)});case"continue":return r(),w(";"),h({k:"Continue",...l(Y)});case"return":{r();let Ce=i(";")?null:j();return w(";"),h({k:"Return",expr:Ce,...l(Y)})}case"class":case"struct":case"namespace":case"enum":case"interface":case"public":case"private":case"protected":case"internal":throw J(Y,Y.value==="namespace"?"namespace":"class");case"switch":throw J(Y,"switch");case"try":case"throw":throw J(Y,Y.value);case"using":throw J(Y,"using");case"goto":throw J(Y,"goto")}let Q=F(!0);if(Q)return Q.k==="VarDecl"&&_(),Q;let Ae=k();return w(";"),h({k:"ExprStmt",expr:Ae,...l(Y)})}function _(){if(i(";")){r();return}throw s().kind==="id"||s().kind==="kw"?f("CS1003","Syntax error, ',' expected"):f("CS1002","; expected")}function F(v=!1){let Y=n,Q=s(),Ae=!1,Ce=!1;for(;i("static")||i("const");)r().value==="const"?Ae=!0:Ce=!0;let Ye=$();if(!Ye||s().kind!=="id")return n=Y,null;let Ne=s(1);if(!(Ne.kind==="eof"||Ne.kind==="op"&&["=",";",",","("].includes(Ne.value)||Ne.kind==="id"||Ne.kind==="kw"))return n=Y,null;if(Ne.kind==="op"&&Ne.value==="("){if(!v)return n=Y,null;let bt=r();r();let Jt=[];if(!i(")"))do{for(;i("ref")||i("out")||i("params")||i("this");)throw J(s(),s().value+" parameters");let st=A(),vt=x();if(i("="))throw J(s(),"default parameter values");Jt.push({type:st,name:vt.value,tok:vt})}while(o(","));w(")");let Tn;if(i("=>")){let st=r(),vt=j();w(";"),Tn={k:"Block",body:[Ye.name==="void"?{k:"ExprStmt",expr:vt,line:st.line,col:st.col,start:st.start,end:vt.end}:{k:"Return",expr:vt,line:st.line,col:st.col,start:st.start,end:vt.end}],line:st.line,col:st.col,start:st.start,end:a().end,arrow:!0}}else Tn=g();return h({k:"Func",ret:Ye,name:bt.value,nameTok:bt,params:Jt,body:Tn,isStatic:Ce,...l(Q)})}let yt=[];for(;;){let bt=x(),Jt=null;if(o("=")&&(Jt=K()),yt.push({name:bt.value,nameTok:bt,init:Jt}),!o(","))break}return h({k:"VarDecl",type:Ye,decls:yt,isConst:Ae,...l(Q)})}function K(){if(i("{"))throw J(s(),"array initializers");return j()}function k(){return j()}function j(){return O()}function O(){let v=C(),Y=s();if(Y.kind==="op"&&Vh.has(Y.value)){r();let Q=O();return{k:"Assign",op:Y.value,target:v,value:Q,line:v.line,col:v.col,start:v.start,end:Q.end,opTok:Y}}if(Y.kind==="op"&&Y.value==="=>")throw v.k==="Name"?d(Y,"CS1660","Cannot convert lambda expression to type 'bool' because it is not a delegate type"):J(Y,"lambdas");return v}function C(){let v=R(0);if(i("?")){r();let Y=O();w(":");let Q=O();return{k:"Cond",test:v,a:Y,b:Q,line:v.line,col:v.col,start:v.start,end:Q.end}}return v}let W=[["??"],["||"],["&&"],["|"],["^"],["&"],["==","!="],["<",">","<=",">=","is","as"],["<<",">>"],["+","-"],["*","/","%"]];function R(v){if(v>=W.length)return E();let Y=R(v+1);for(;;){let Q=s(),Ae=(Q.kind==="op"||Q.kind==="kw")&&W[v].includes(Q.value)?Q.value:null;if(!Ae&&v===8&&i(">")&&i(">",1)&&s(1).start===Q.end&&(Ae=">>"),!Ae)return Y;if(Ae==="is"||Ae==="as")throw J(Q,`'${Ae}'`);r(),Ae===">>"&&r();let Ce=R(v+1);Y={k:"Binary",op:Ae,left:Y,right:Ce,line:Y.line,col:Y.col,start:Y.start,end:Ce.end,opTok:Q}}}function E(){let v=s();if(v.kind==="op"&&["-","+","!","~"].includes(v.value)){r();let Y=E();return v.value==="-"&&Y.k==="Lit"&&Y.type==="uint"&&!Y.paren&&Y.value===2147483648?{...Y,type:"int",value:-2147483648,neg:!0,line:v.line,col:v.col,start:v.start}:{k:"Unary",op:v.value,operand:Y,line:v.line,col:v.col,start:v.start,end:Y.end}}if(v.kind==="op"&&(v.value==="++"||v.value==="--")){r();let Y=E();return{k:"IncDec",op:v.value,prefix:!0,operand:Y,line:v.line,col:v.col,start:v.start,end:Y.end}}if(v.kind==="op"&&v.value==="("&&s(1).kind==="kw"&&qr.has(s(1).value)&&i(")",2)){r();let Y=r();r();let Q=E();return{k:"Cast",type:{name:Y.value,args:[],tok:Y},operand:Q,line:v.line,col:v.col,start:v.start,end:Q.end}}return V(q())}function V(v){for(;;){let Y=s();if(Y.kind!=="op")return v;if(Y.value==="."){r();let Q=x();v={k:"Member",obj:v,name:Q.value,nameTok:Q,line:v.line,col:v.col,start:v.start,end:Q.end}}else{if(Y.value==="?.")throw J(Y,"'?.'");if(Y.value==="("){r();let Q=[];if(!i(")"))do{if(i("out")||i("ref"))throw J(s(),"out and ref arguments");if(s().kind==="id"&&i(":",1))throw J(s(),"named arguments");Q.push(j())}while(o(","));w(")"),v={k:"Call",callee:v,args:Q,line:v.line,col:v.col,start:v.start,end:a().end,parenTok:Y}}else if(Y.value==="["){r();let Q=j();if(i(","))throw J(s(),"multidimensional indexing");w("]"),v={k:"Index",obj:v,index:Q,line:v.line,col:v.col,start:v.start,end:a().end,bracketTok:Y}}else if(Y.value==="++"||Y.value==="--")r(),v={k:"IncDec",op:Y.value,prefix:!1,operand:v,line:v.line,col:v.col,start:v.start,end:Y.end};else return v}}}function q(){let v=s();switch(v.kind){case"int":return r(),{k:"Lit",type:"int",value:v.value,line:v.line,col:v.col,start:v.start,end:v.end};case"double":return r(),{k:"Lit",type:"double",value:v.value,line:v.line,col:v.col,start:v.start,end:v.end};case"badnum":return r(),{k:"Lit",type:v.suffix==="f"?"float":v.suffix==="m"?"decimal":v.suffix==="u"?"uint":"long",value:Number(v.value),line:v.line,col:v.col,start:v.start,end:v.end};case"string":return r(),{k:"Lit",type:"string",value:v.value,line:v.line,col:v.col,start:v.start,end:v.end};case"char":return r(),{k:"Lit",type:"char",value:v.value,line:v.line,col:v.col,start:v.start,end:v.end};case"interp":return r(),{k:"Interp",parts:v.value.map(Q=>Q.text!==void 0?Q:{expr:qn.subExpr(Q.expr,Q.base),fmt:Q.fmt,align:Q.align}),line:v.line,col:v.col,start:v.start,end:v.end};case"id":return r(),{k:"Name",name:v.value,line:v.line,col:v.col,start:v.start,end:v.end,tok:v};case"kw":if(v.value==="true"||v.value==="false")return r(),{k:"Lit",type:"bool",value:v.value==="true",line:v.line,col:v.col,start:v.start,end:v.end};if(v.value==="null")return r(),{k:"Lit",type:"null",value:null,line:v.line,col:v.col,start:v.start,end:v.end};if(qr.has(v.value)&&i(".",1))return r(),{k:"TypeRef",type:v.value,line:v.line,col:v.col,start:v.start,end:v.end};if(v.value==="new")return N();throw v.value==="this"||v.value==="base"?J(v,`'${v.value}'`):v.value==="typeof"||v.value==="sizeof"?J(v,`'${v.value}'`):d(v,"CS1525",`Invalid expression term '${v.value}'`);case"op":if(v.value==="("){r();let Y=j();if(i(","))throw J(s(),"tuples");return w(")"),{...Y,paren:!0,pline:v.line,pcol:v.col,start:v.start,end:a().end}}throw v.value==="["?J(v,"collection expressions"):d(v,"CS1525",`Invalid expression term '${v.value}'`);case"eof":throw f("CS1733","Expected expression");default:throw d(v,"CS1525",`Invalid expression term '${m(v)}'`)}}function N(){let v=r();if(i("(")){r(),w(")");let Ce=null;return i("{")&&(Ce=Z()),{k:"New",type:null,args:[],init:Ce,line:v.line,col:v.col,start:v.start,end:a().end}}let Y=$();if(!Y)throw d(s(),"CS1526","A new expression requires an argument list or (), [], or {} after type");if(i("["))throw J(v,"arrays");let Q=null,Ae=null;if(i("(")){if(r(),Q=[],!i(")"))do Q.push(j());while(o(","));w(")")}if(i("{")&&(Ae=Z()),!Q&&!Ae)throw d(s(),"CS1526","A new expression requires an argument list or (), [], or {} after type");return{k:"New",type:Y,args:Q||[],init:Ae,line:v.line,col:v.col,start:v.start,end:a().end}}function Z(){w("{");let v=[];for(;!i("}");){if(i("{"))throw J(s(),"nested initializers");if(v.push(j()),!o(","))break}return w("}"),v}function J(v,Y){return new Ze("CSP001",`This page runs the C# from this course, and ${Y} is not part of it. Try this code in VS Code.`,v.line,v.col)}return L()}qn.subExpr=function(e,t){return qn.__exprOnly(e,t)};qn.__exprOnly=function(e,t){let n=" ".repeat(Math.max(0,t.col-1)),s=`
`.repeat(t.line-1),a=s+n+e+";",r=qn(a),i=r.body[0];if(!i||i.k!=="ExprStmt"||r.body.length!==1)throw new Ze("CS1525",`Invalid expression term '${e.trim()}'`,t.line,t.col);let o=t.offset-(s.length+n.length),l=h=>{if(h&&typeof h=="object"){typeof h.start=="number"&&h.line&&(h.start+=o,typeof h.end=="number"&&(h.end+=o));for(let f of Object.values(h))f&&typeof f=="object"&&f!==h&&l(f)}};return l(i.expr),i.expr};var rt=e=>typeof e=="string"&&e.startsWith("List<"),gt=e=>e.slice(5,-1),Bt=e=>e==="int"||e==="double"||e==="char",ht=e=>e==="string"||e==="string?",Me=e=>e==="string?"?"string":e,$e=e=>Me(e).replace(/List</g,"System.Collections.Generic.List<"),ze=e=>Me(e);function xn(e){if(!e)return null;let t=e.name;if(t==="List"||t==="System.Collections.Generic.List"||t==="Collections.Generic.List"||t==="Generic.List"){if(e.args.length!==1)return{error:["CS0305","Using the generic type 'List<T>' requires 1 type arguments"]};let s=xn(e.args[0]);return s.error||s.unsupported?s:s.t==="void"||s.t==="var"?{error:["CS1547",`Keyword '${s.t}' cannot be used in this context`]}:{t:`List<${s.t}>`}}if(e.args.length)return{error:["CS0246",`The type or namespace name '${t}<>' could not be found (are you missing a using directive or an assembly reference?)`]};let n={int:"int",Int32:"int","System.Int32":"int",double:"double",Double:"double",bool:"bool",Boolean:"bool",string:"string",String:"string",char:"char",Char:"char",void:"void",var:"var"};if(e.array)return{unsupported:"arrays"};if(n[t]){let s=n[t];if(e.nullable)if(s==="string")s="string?";else return{unsupported:"nullable value types"};return{t:s}}return["float","long","decimal","byte","short","uint","ulong","object","Random","Dictionary","StringBuilder"].includes(t)?{unsupported:`the type '${t}'`}:{error:["CS0246",`The type or namespace name '${t}' could not be found (are you missing a using directive or an assembly reference?)`]}}function Qe(e,t){return e==="error"||t==="error"||e===t?"id":Me(e)===Me(t)?"implicit":t==="object"?e==="void"?"none":"implicit":e==="null"?ht(t)||rt(t)?"implicit":"none":t==="double"?e==="int"||e==="char"?"implicit":"none":t==="int"?e==="char"?"implicit":e==="double"?"explicit":"none":t==="char"&&(e==="int"||e==="double")?"explicit":"none"}var Gh={int:"System.Int32",double:"System.Double",string:"System.String",bool:"System.Boolean",char:"System.Char"};function oa(e){return e=Me(e),rt(e)?"System.Collections.Generic.List`1["+oa(gt(e))+"]":Gh[e]||e}var ia=e=>e.some(t=>t==="double")?"double":"int",qt={Console:{WriteLine:[{params:[],ret:"void"},{params:["any"],names:["value"],ret:"void"}],Write:[{params:["any"],names:["value"],ret:"void"}],ReadLine:[{params:[],ret:"string?"}],Clear:[{params:[],ret:"void"}]},Math:{Max:[{params:["num","num"],ret:ia}],Min:[{params:["num","num"],ret:ia}],Abs:[{params:["num"],ret:ia}],Sqrt:[{params:["double"],names:["d"],ret:"double"}],Pow:[{params:["double","double"],names:["x","y"],ret:"double"}],Round:[{params:["double"],names:["a"],ret:"double"},{params:["double","int"],names:["value","digits"],ret:"double"}],Floor:[{params:["double"],names:["d"],ret:"double"}],Ceiling:[{params:["double"],names:["a"],ret:"double"}],Clamp:[{params:["num","num","num"],ret:ia}],Sign:[{params:["num"],ret:()=>"int"}],PI:"double",E:"double"},int:{Parse:[{params:["string"],names:["s"],ret:"int",sig:"int int.Parse(string s)"}],MaxValue:"int",MinValue:"int"},double:{Parse:[{params:["string"],names:["s"],ret:"double",sig:"double double.Parse(string s)"}],MaxValue:"double",MinValue:"double",NaN:"double",PositiveInfinity:"double",NegativeInfinity:"double"},string:{Join:[{params:["string","list"],names:["separator","values"],ret:"string"}],IsNullOrEmpty:[{params:["string"],names:["value"],ret:"bool",nullOk:!0}],IsNullOrWhiteSpace:[{params:["string"],names:["value"],ret:"bool",nullOk:!0}],Empty:"string"},char:{IsDigit:[{params:["char"],names:["c"],ret:"bool"}],IsLetter:[{params:["char"],names:["c"],ret:"bool"}],IsLetterOrDigit:[{params:["char"],names:["c"],ret:"bool"}],IsUpper:[{params:["char"],names:["c"],ret:"bool"}],IsLower:[{params:["char"],names:["c"],ret:"bool"}],IsWhiteSpace:[{params:["char"],names:["c"],ret:"bool"}],ToUpper:[{params:["char"],names:["c"],ret:"char"}],ToLower:[{params:["char"],names:["c"],ret:"char"}]},Convert:{ToInt32:[{params:["anyconv"],names:["value"],ret:"int"}],ToDouble:[{params:["anyconv"],names:["value"],ret:"double"}],ToString:[{params:["any"],names:["value"],ret:"string"}]}};qt.String=qt.string;qt.Int32=qt.int;qt.Double=qt.double;qt.Char=qt.char;var la={string:{Length:"int",ToUpper:[{params:[],ret:"string"}],ToLower:[{params:[],ret:"string"}],Trim:[{params:[],ret:"string"}],TrimStart:[{params:[],ret:"string"}],TrimEnd:[{params:[],ret:"string"}],Contains:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],StartsWith:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],EndsWith:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],IndexOf:[{params:["string"],names:["value"],ret:"int"},{params:["char"],names:["value"],ret:"int"}],LastIndexOf:[{params:["string"],names:["value"],ret:"int"},{params:["char"],names:["value"],ret:"int"}],Substring:[{params:["int"],names:["startIndex"],ret:"string"},{params:["int","int"],names:["startIndex","length"],ret:"string"}],Replace:[{params:["string","string"],names:["oldValue","newValue"],ret:"string"},{params:["char","char"],names:["oldChar","newChar"],ret:"string"}],PadLeft:[{params:["int"],names:["totalWidth"],ret:"string"},{params:["int","char"],names:["totalWidth","paddingChar"],ret:"string"}],PadRight:[{params:["int"],names:["totalWidth"],ret:"string"},{params:["int","char"],names:["totalWidth","paddingChar"],ret:"string"}],Equals:[{params:["string"],names:["value"],ret:"bool"}],ToString:[{params:[],ret:"string"}],Count:[{params:[],ret:"int",linq:!0}],Split:"unsupported",ToCharArray:"unsupported"},list:{Count:"int",Add:[{params:["T"],names:["item"],ret:"void"}],Insert:[{params:["int","T"],names:["index","item"],ret:"void"}],Remove:[{params:["T"],names:["item"],ret:"bool"}],RemoveAt:[{params:["int"],names:["index"],ret:"void"}],Contains:[{params:["T"],names:["item"],ret:"bool"}],IndexOf:[{params:["T"],names:["item"],ret:"int"}],Clear:[{params:[],ret:"void"}],Sort:[{params:[],ret:"void"}],Reverse:[{params:[],ret:"void"}],ToString:[{params:[],ret:"string"}],Count_:[{params:[],ret:"int",linq:!0}],Sum:[{params:[],ret:"T",linq:!0,numeric:!0}],Max:[{params:[],ret:"T",linq:!0,numeric:!0}],Min:[{params:[],ret:"T",linq:!0,numeric:!0}],Average:[{params:[],ret:"double",linq:!0,numeric:!0}],AddRange:[{params:["self"],names:["collection"],ret:"void"}],Where:"unsupported",Select:"unsupported",ToArray:"unsupported",ForEach:"unsupported",Find:"unsupported",OrderBy:"unsupported"},value:{ToString:[{params:[],ret:"string"},{params:["string"],names:["format"],ret:"string"}],CompareTo:"unsupported",Equals:[{params:["self"],names:["obj"],ret:"bool"}]}};var Br=new Set(Object.keys(qt));function kl(e){let t=[],n=(p,H,I)=>t.push({severity:"error",code:p,message:H,line:I.line,col:I.col,start:I.start??0}),s=(p,H,I)=>t.push({severity:"warning",code:p,message:H,line:I.line,col:I.col,start:I.start??0}),a=(p,H)=>n("CSP001",`This page runs the C# from this course, and ${p} is not part of it. Try this code in VS Code.`,H),r=p=>p.paren?{line:p.pline,col:p.pcol,start:p.start}:p,i=0,o=[],l=[],h={name:"<Main>$",ret:"void",params:[],slots:0,depth:0,parent:null,isTop:!0},f=h,d=null,m={live:!0,da:new Set},w=[],x=!1;function $(p){return d={parent:d,names:new Map,fn:f,kind:p},d}function A(){d=d.parent}function L(p){for(let H=d;H;H=H.parent)if(H.names.has(p))return H.names.get(p);return null}function g(p,H){if(d.names.has(p.name))return n("CS0128",`A local variable or function named '${p.name}' is already defined in this scope`,H),!1;for(let I=d.parent;I&&I.fn===f;I=I.parent)if(I.names.has(p.name))return n("CS0136",`A local or parameter named '${p.name}' cannot be declared in this scope because that name is used in an enclosing local scope to define a local or parameter`,H),!1;return d.names.set(p.name,p),!0}function B(p,H,I,D={}){let G={kind:"var",id:i++,name:p,type:H,fn:f,slot:f.slots++,declStart:I.start,line:I.line,col:I.col,read:!1,assigns:0,constAssigns:0,maybeNull:!1,...D};return o.push(G),G}function z(p){for(let H of p)if(H.k==="Func"){let I=xn(H.ret),D=I.t||"error";I.unsupported?a(I.unsupported,H.ret.tok):I.error&&n(I.error[0],I.error[1],H.ret.tok);let G={kind:"func",name:H.name,ret:D,node:H,used:!1,line:H.nameTok.line,col:H.nameTok.col,slot:f.slots++,fn:f};G.params=H.params.map(ee=>{let re=xn(ee.type);return re.unsupported?a(re.unsupported,ee.type.tok):re.error?n(re.error[0],re.error[1],ee.type.tok):(re.t==="void"||re.t==="var")&&n(re.t==="void"?"CS1536":"CS0825",re.t==="void"?"Invalid parameter type 'void'":"The contextual keyword 'var' may only appear within a local variable declaration or in script code",ee.type.tok),{name:ee.name,type:re.t&&re.t!=="var"&&re.t!=="void"?re.t:"error",tok:ee.tok}}),G.sigTypes=`${H.name}(${G.params.map(ee=>ze(ee.type)).join(", ")})`,H.sym=G,l.push(G),g(G,H.nameTok)}else if(H.k==="VarDecl")for(let I of H.decls){let D={kind:"var",pending:!0,name:I.name,declStart:I.nameTok.start,node:I};I.pre=D,g(D,I.nameTok)}}function _(p){let H=[],I=new Set;for(let D=d;D&&D.fn===f;D=D.parent)for(let G of D.names.values()){let ee=G.real||G;ee.kind!=="var"||I.has(ee.name)||ee.pending||ee.declStart>p.start&&!ee.isParam||(I.add(ee.name),H.push(ee))}return H.sort((D,G)=>D.declStart-G.declStart)}let F=p=>({live:p.live,da:new Set(p.da)});function K(p,H){return p.live?H.live?{live:!0,da:new Set([...p.da].filter(I=>H.da.has(I)))}:F(p):F(H)}let k=()=>({live:!1,da:new Set});function j(p,H=!0){H&&$("block"),z(p);let I=!1;for(let D of p)!m.live&&!I&&D.k!=="Func"&&D.k!=="Empty"&&!x&&(s("CS0162","Unreachable code detected",O(D)),I=!0),W(D);H&&A()}function O(p){return p.k==="ExprStmt"?C(p.expr):p.k==="Block"?p.body.length?O(p.body[0]):p:p.k==="VarDecl"&&p.type.tok?{line:p.type.tok.line,col:p.type.tok.col,start:p.start}:p}function C(p){if(p.paren)return{line:p.pline,col:p.pcol,start:p.start};switch(p.k){case"Binary":case"Assign":return C(p.k==="Assign"?p.target:p.left);case"Cond":return C(p.test);case"Call":return C(p.callee);case"Member":return C(p.obj);case"Index":return C(p.obj);case"IncDec":return p.prefix?p:C(p.operand);default:return p}}function W(p){switch(p.vis=_(p),p.k){case"Block":j(p.body);break;case"Empty":break;case"VarDecl":q(p),p.visAfter=_({start:p.end});break;case"Func":N(p);break;case"ExprStmt":{let H=p.expr;H.k==="Assign"||H.k==="Call"||H.k==="IncDec"||H.k==="New"?Q(H,null,{statement:!0}):(Q(H),n("CS0201","Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement",C(H)));break}case"If":{let H=V(p.cond),I=F(m);H===!1&&(m.live=!1),R(p.then),W(p.then);let D=m;m=F(I),H===!0&&(m.live=!1),p.else&&(R(p.else),W(p.else)),H===!0&&p.else&&I.live,m=K(D,m),H===!1&&!p.else&&(m=I);break}case"While":{let H=V(p.cond),I=F(m);w.push({breaks:[],continues:0}),H===!1&&(m.live=!1),R(p.body),W(p.body);let D=w.pop();m=H===!0?D.breaks.reduce((G,ee)=>K(G,ee),k()):D.breaks.reduce((G,ee)=>K(G,ee),I),H===!0&&!D.breaks.length&&(m={live:!1,da:I.da});break}case"Do":{w.push({breaks:[],continues:0}),W(p.body);let H=w.pop();H.continues&&(m.live=!0),m=V(p.cond)===!0?H.breaks.reduce((D,G)=>K(D,G),k()):H.breaks.reduce((D,G)=>K(D,G),F(m));break}case"For":{$("for");for(let re of p.init)re.k==="VarDecl"?(z([re]),q(re)):(E(re),Q(re,null,{statement:!0}));p.visLoop=_({start:p.end});let H=p.cond?V(p.cond):!0,I=F(m);w.push({breaks:[],continues:0}),H===!1&&(m.live=!1),R(p.body),W(p.body);let D=w.pop(),G=m.live||D.continues>0;!G&&p.update.length&&I.live&&s("CS0162","Unreachable code detected",C(p.update[0]));let ee=m;m={live:G,da:new Set(I.da)};for(let re of p.update)E(re),Q(re,null,{statement:!0});m=ee,m=H===!0?D.breaks.reduce((re,le)=>K(re,le),k()):D.breaks.reduce((re,le)=>K(re,le),I),H===!0&&!D.breaks.length&&(m={live:!1,da:I.da}),A();break}case"Foreach":{let H=Q(p.coll),I="error";rt(H)?I=gt(H):ht(H)?I="char":H!=="error"&&n("CS1579",`foreach statement cannot operate on variables of type '${ze(H)}' because '${ze(H)}' does not contain a public instance or extension definition for 'GetEnumerator'`,C(p.coll)),p.collKind=rt(H)?"list":"string",$("for");let D=xn(p.type),G=D.t;if(D.unsupported?(a(D.unsupported,p.type.tok),G="error"):D.error&&(n(D.error[0],D.error[1],p.type.tok),G="error"),G==="var")G=I;else if(I!=="error"&&G!=="error"){let he=Qe(I,G);he==="none"&&n("CS0030",`Cannot convert type '${$e(I)}' to '${$e(G)}'`,p.type.tok),p.conv=he!=="id"?{from:I,to:G}:null}let ee=B(p.name,G,p.nameTok,{iter:!0});g(ee,p.nameTok),p.sym=ee,m.da.add(ee.id),ee.assigns++,p.visLoop=_({start:p.end});let re=F(m);w.push({breaks:[],continues:0}),R(p.body),W(p.body),m=w.pop().breaks.reduce((he,ue)=>K(he,ue),re),A();break}case"Break":case"Continue":{w.length?p.k==="Break"?w[w.length-1].breaks.push(F(m)):w[w.length-1].continues++:n("CS0139","No enclosing loop out of which to break or continue",p),m=k();break}case"Return":{if(p.expr)if(f.ret==="void"&&!f.isTop)Q(p.expr),n("CS0127",`Since '${f.sym.sigTypes}' returns void, a return keyword must not be followed by an object expression`,p);else if(f.isTop){let H=Q(p.expr);H!=="int"&&H!=="error"&&n("CS0029",`Cannot implicitly convert type '${$e(H)}' to 'int'`,r(p.expr))}else Z(p.expr,f.ret,p.expr);else f.ret!=="void"&&!f.isTop&&f.ret!=="error"&&n("CS0126",`An object of a type convertible to '${$e(f.ret)}' is required`,p);m=k();break}default:throw new Error("unknown statement "+p.k)}}function R(p){p.k==="Empty"&&s("CS0642","Possible mistaken empty statement",p)}function E(p){p.k==="Assign"||p.k==="Call"||p.k==="IncDec"||p.k==="New"||n("CS0201","Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement",C(p))}function V(p){let H=Q(p,"bool");return H!=="bool"&&H!=="error"&&n("CS0029",`Cannot implicitly convert type '${$e(H)}' to 'bool'`,r(p)),typeof p.cv=="boolean"?p.cv:void 0}function q(p){let H=xn(p.type),I=H.t;H.unsupported?(a(H.unsupported,p.type.tok),I="error"):H.error&&(n(H.error[0],H.error[1],p.type.tok),I="error"),I==="void"&&(n("CS1547","Keyword 'void' cannot be used in this context",p.type.tok),I="error");for(let D of p.decls){let G=I;if(G==="var")if(!D.init)n("CS0818","Implicitly-typed variables must be initialized",D.nameTok),G="error";else{let re=Q(D.init);re==="null"?(n("CS0815","Cannot assign <null> to an implicitly-typed variable",D.nameTok),G="error"):re==="void"?(n("CS0815","Cannot assign void to an implicitly-typed variable",D.nameTok),G="error"):G=re==="string?"?"string?":re}let ee=B(D.name,G,D.nameTok,{isConst:p.isConst,node:D});D.pre&&(D.pre.pending=!1,D.pre.real=ee,Object.assign(D.pre,{kind:"alias"}));for(let re=d;re;re=re.parent)if(re.names.get(D.name)===D.pre){re.names.set(D.name,ee);break}D.sym=ee,p.isConst&&!D.init&&n("CS0145","A const field requires a value to be provided",D.nameTok),D.init&&(I!=="var"&&(G==="error"?Q(D.init):Z(D.init,G,D.init,{nullableTarget:G==="string?"})),D.init.maybeNull&&G==="string"&&(ee.maybeNull=!0),D.init.maybeNull&&G==="string?"&&(ee.maybeNull=!0),ee.assigns++,(D.init.cv!==void 0||D.init.k==="Lit")&&ee.constAssigns++,p.isConst&&(D.init.cv===void 0?n("CS0133",`The expression being assigned to '${D.name}' must be constant`,r(D.init)):ee.constValue=D.init.cv),m.da.add(ee.id))}}function N(p){let H=p.sym,I=f,D=m,G=w.splice(0),ee={name:p.name,ret:H.ret,params:[],slots:0,depth:I.depth+1,parent:I,sym:H};p.fn=ee,f=ee,$("func"),m={live:!0,da:new Set};for(let re of o)re.fn!==f&&m.da.add(re.id);ee.params=H.params.map(re=>{let le=B(re.name,re.type,re.tok,{isParam:!0});return le.declStart=-1,le.assigns++,m.da.add(le.id),g(le,re.tok),le}),j(p.body.body,!0),m.live&&H.ret!=="void"&&H.ret!=="error"&&n("CS0161",`'${H.sigTypes}': not all code paths return a value`,p.nameTok),A(),f=I,m=D,w.push(...G)}function Z(p,H,I,D={}){let G=Q(p,H);if(G==="error"||H==="error"||p.k==="Cond"&&p.targetTyped)return;let ee=Qe(G,H);ee==="none"?G==="void"?n("CS0029",`Cannot implicitly convert type 'void' to '${$e(H)}'`,r(p)):n("CS0029",`Cannot implicitly convert type '${$e(G)}' to '${$e(H)}'`,r(p)):ee==="explicit"?n("CS0266",`Cannot implicitly convert type '${$e(G)}' to '${$e(H)}'. An explicit conversion exists (are you missing a cast?)`,r(p)):ee==="implicit"&&Me(G)!==Me(H)&&(p.to=H),ht(H)&&H!=="string?"&&!D.nullableTarget&&p.maybeNull&&s("CS8600","Converting null literal or possible null value to non-nullable type.",r(p))}function J(p){return!!(p.t==="null"||p.t==="string?"&&!(p.k==="Name"&&p.sym&&!p.sym.maybeNull)||p.k==="Name"&&p.sym&&p.sym.maybeNull)}function v(p){p.maybeNull&&(s("CS8602","Dereference of a possibly null reference.",r(p)),p.k==="Name"&&p.sym&&(p.sym.maybeNull=!1))}function Y(p,H,I){p.maybeNull&&I&&(s("CS8604",`Possible null reference argument for parameter '${H}' in '${I}'.`,r(p)),p.k==="Name"&&p.sym&&(p.sym.maybeNull=!1))}function Q(p,H=null,I={}){let D=Ae(p,H,I);return p.t=D,p.maybeNull=J(p),D}function Ae(p,H,I){switch(p.k){case"Lit":return["float","decimal","long","uint"].includes(p.type)?(a(`the type '${p.type}'`,p),"error"):(p.type!=="null"&&p.type!=="string"&&(p.cv=p.value),p.type==="string"&&(p.cv=p.value),p.type);case"Interp":{for(let D of p.parts)D.expr&&(Q(D.expr)==="void"&&n("CS0029","Cannot implicitly convert type 'void' to 'object'",r(D.expr)),D.align&&!/^-?\d+$/.test(D.align)&&a("that alignment",p));return"string"}case"Name":return Ye(p,I);case"TypeRef":return n("CS0119",`'${p.type}' is a type, which is not valid in the given context`,p),"error";case"Member":return vt(p,I);case"Call":return Es(p,I);case"Index":{let D=Q(p.obj);if(D==="error")return Q(p.index),"error";if(v(p.obj),rt(D)){let G=Q(p.index);return G!=="error"&&Qe(G,"int")!=="id"&&Qe(G,"int")!=="implicit"?n("CS1503",`Argument 1: cannot convert from '${$e(G)}' to 'int'`,r(p.index)):G==="char"&&(p.index.to="int"),p.idx="list",gt(D)}if(ht(D)){let G=Q(p.index);return G!=="error"&&Qe(G,"int")==="none"?n("CS1503",`Argument 1: cannot convert from '${$e(G)}' to 'int'`,r(p.index)):G==="double"?n("CS1503","Argument 1: cannot convert from 'double' to 'int'",r(p.index)):G==="char"&&(p.index.to="int"),p.idx="string","char"}return Q(p.index),n("CS0021",`Cannot apply indexing with [] to an expression of type '${ze(D)}'`,C(p)),"error"}case"Unary":{let D=Q(p.operand);if(D==="error")return"error";if(p.op==="!")return D!=="bool"?(n("CS0023",`Operator '!' cannot be applied to operand of type '${ze(D)}'`,p),"error"):(typeof p.operand.cv=="boolean"&&(p.cv=!p.operand.cv),"bool");if(p.op==="~")return D!=="int"&&D!=="char"?(n("CS0023",`Operator '~' cannot be applied to operand of type '${ze(D)}'`,p),"error"):(D==="char"&&(p.operand.to="int"),"int");if(!Bt(D))return n("CS0023",`Operator '${p.op}' cannot be applied to operand of type '${ze(D)}'`,p),"error";let G=D==="double"?"double":"int";if(D==="char"&&(p.operand.to="int"),typeof p.operand.cv=="number"||D==="char"&&p.operand.cv!==void 0){let ee=D==="char"?p.operand.cv.charCodeAt(0):p.operand.cv;p.op==="-"?G==="int"&&ee===-2147483648?n("CS0220","The operation overflows at compile time in checked mode",p):p.cv=G==="int"?-ee|0:-ee:p.cv=ee}return G}case"IncDec":{let D=Q(p.operand,null,{lvalue:!0,readToo:!0});return D==="error"?"error":Bt(D)?Ne(p.operand,!0)?D:"error":(n("CS0023",`Operator '${p.op}' cannot be applied to operand of type '${ze(D)}'`,p.prefix?p:C(p)),"error")}case"Cast":{let D=xn(p.type);if(D.unsupported)return a(D.unsupported,p),Q(p.operand),"error";let G=Q(p.operand),ee=D.t;if(G==="error")return ee;if(Qe(G,ee)==="none")return n("CS0030",`Cannot convert type '${$e(G)}' to '${$e(ee)}'`,p),"error";if(p.from=G,p.operand.cv!==void 0){let le=p.operand.cv;ee==="int"&&G==="double"?p.cv=Math.trunc(le):ee==="int"&&G==="char"?p.cv=le.charCodeAt(0):ee==="double"&&G==="int"?p.cv=le:ee==="char"&&G==="int"?p.cv=String.fromCharCode(le&65535):ee===G&&(p.cv=le)}return ee}case"Binary":return bt(p);case"Assign":return wt(p,I);case"Cond":{let D=V(p.test),G=F(m),ee=Q(p.a),re=m;m=F(G);let le=Q(p.b);if(m=K(re,m),ee==="error"||le==="error")return"error";let he=null;if(Me(ee)===Me(le)?he=ee==="string?"||le==="string?"?"string?":ee:Qe(ee,le)==="implicit"||ee==="null"&&le!=="null"?he=le:(Qe(le,ee)==="implicit"||le==="null"&&ee!=="null")&&(he=ee),he)return Me(ee)!==Me(he)&&(p.a.to=he),Me(le)!==Me(he)&&(p.b.to=he),typeof D=="boolean"&&(D?p.a:p.b).cv!==void 0&&(p.cv=(D?p.a:p.b).cv),he;if(H){p.targetTyped=!0;for(let[ue,mn]of[[p.a,ee],[p.b,le]]){let Tt=Qe(mn,H);Tt==="none"?n("CS0029",`Cannot implicitly convert type '${$e(mn)}' to '${$e(H)}'`,r(ue)):Tt==="explicit"?n("CS0266",`Cannot implicitly convert type '${$e(mn)}' to '${$e(H)}'. An explicit conversion exists (are you missing a cast?)`,r(ue)):Tt==="implicit"&&(ue.to=H)}return H}return n("CS0173",`Type of conditional expression cannot be determined because there is no implicit conversion between '${$e(ee)}' and '${$e(le)}'`,C(p)),"error"}case"New":{let D;if(p.type){let G=xn(p.type);if(G.unsupported)return a(G.unsupported,p),"error";if(G.error)return n(G.error[0],G.error[1],p.type.tok),"error";if(D=G.t,!rt(D))return a(`'new ${ze(D)}'`,p),"error"}else{if(!H||!rt(H))return a("target-typed new() outside a List declaration",p),"error";D=H}if(p.listType=D,p.args.length>1)return n("CS1729",`'List<${ze(gt(D))}>' does not contain a constructor that takes ${p.args.length} arguments`,p),D;if(p.args.length===1){let G=Q(p.args[0]);G==="int"?p.capacity=!0:G!=="error"&&Me(G)!==D?n("CS1503",`Argument 1: cannot convert from '${$e(G)}' to 'int'`,r(p.args[0])):p.copyFrom=!0}if(p.init)for(let G of p.init){let ee=Q(G);if(ee==="error")continue;let re=Qe(ee,gt(D));re==="none"||re==="explicit"?n("CS1950",`The best overloaded Add method 'List<${ze(gt(D))}>.Add(${ze(gt(D))})' for the collection initializer has some invalid arguments`,r(G)):re==="implicit"&&(G.to=gt(D))}return D}default:throw new Error("unknown expression "+p.k)}}function Ce(p,H){p.read=!0,p.fn===f&&!m.da.has(p.id)&&m.live&&!p.reportedUnassigned&&(n("CS0165",`Use of unassigned local variable '${p.name}'`,H),p.reportedUnassigned=!0,m.da.add(p.id))}function Ye(p,H){let I=L(p.name);return I&&I.kind==="alias"&&(I=I.real),I?I.pending?(n("CS0841",`Cannot use local variable '${p.name}' before it is declared`,p),"error"):(p.sym=I,I.kind==="func"?(I.used=!0,H.callee?"func":(p.methodGroup=!0,"methodgroup")):I.declStart>p.start&&!I.isParam?(n("CS0841",`Cannot use local variable '${p.name}' before it is declared`,p),"error"):((!H.lvalue||H.readToo)&&Ce(I,p),I.isConst&&I.constValue!==void 0&&(p.cv=I.constValue),I.type)):Br.has(p.name)?(n("CS0119",`'${p.name}' is a type, which is not valid in the given context`,p),"error"):(n("CS0103",`The name '${p.name}' does not exist in the current context`,p),"error")}function Ne(p,H=!1){return p.k==="Name"&&p.sym?p.sym.kind==="func"?(n("CS1656",`Cannot assign to '${p.name}' because it is a 'method group'`,p),!1):p.sym.isConst?(n("CS0131","The left-hand side of an assignment must be a variable, property or indexer",p),!1):p.sym.iter?(n("CS1656",`Cannot assign to '${p.name}' because it is a 'foreach iteration variable'`,p),!1):!0:p.k==="Index"?p.idx==="string"?(n("CS0200","Property or indexer 'string.this[int]' cannot be assigned to -- it is read only",C(p)),!1):p.idx==="list":p.k==="Member"&&p.prop?(n("CS0200",`Property or indexer '${p.propOwner}.${p.name}' cannot be assigned to -- it is read only`,C(p)),!1):(p.t==="error"||n(H?"CS1059":"CS0131",H?"The operand of an increment or decrement operator must be a variable, property or indexer":"The left-hand side of an assignment must be a variable, property or indexer",C(p)),!1)}function wt(p,H){let I=p.op;if(["&=","|=","^=","<<=",">>=","??="].includes(I))return a(`'${I}'`,p.opTok),"error";let D=I==="=",G=Q(p.target,null,{lvalue:!0,readToo:!D});if(G==="error"||!Ne(p.target))return Q(p.value),"error";if(D){if(Z(p.value,G,p.value,{nullableTarget:G==="string?"}),p.target.k==="Name"&&p.target.sym){let ue=p.target.sym;ue.assigns++,(p.value.cv!==void 0||p.value.k==="Lit")&&ue.constAssigns++,m.da.add(ue.id),ue.maybeNull=!!p.value.maybeNull}return G}let ee=I.slice(0,-1),re=Q(p.value);if(re==="error")return"error";p.target.k==="Name"&&p.target.sym&&(p.target.sym.assigns++,p.target.sym.read=!0);let le=yt(ee,G,re,p.opTok,p,!0);if(le==="error")return"error";p.bop=ee,p.opType=le;let he=Qe(le,G);return he==="none"?(n("CS0029",`Cannot implicitly convert type '${$e(le)}' to '${$e(G)}'`,C(p)),"error"):he==="explicit"&&!(G==="char"&&re!=="double")&&!(Bt(re)&&Qe(re,G)!=="none"&&Qe(re,G)!=="explicit")?(n("CS0266",`Cannot implicitly convert type '${$e(le)}' to '${$e(G)}'. An explicit conversion exists (are you missing a cast?)`,C(p)),"error"):G}function yt(p,H,I,D,G,ee=!1){let re=G.left||G.target,le=G.right||G.value,he=()=>(n("CS0019",`Operator '${p}' cannot be applied to operands of type '${ze(H)}' and '${ze(I)}'`,C(G)),"error");if(H==="void"||I==="void"||H==="methodgroup"||I==="methodgroup")return he();switch(p){case"+":if(ht(H)||ht(I))return G.concat=!0,"string";if(H==="null"||I==="null")return he();case"-":case"*":case"/":case"%":{if(!Bt(H)||!Bt(I))return he();let ue=H==="double"||I==="double"?"double":"int";return(H==="char"||H!==ue)&&(re.to=ue),(I==="char"||I!==ue)&&(le.to=ue),ue}case"<":case">":case"<=":case">=":{if(!Bt(H)||!Bt(I))return he();if(!(H==="char"&&I==="char")){let ue=H==="double"||I==="double"?"double":"int";H!==ue&&(re.to=ue),I!==ue&&(le.to=ue)}return"bool"}case"==":case"!=":{if(Bt(H)&&Bt(I)){if(!(H==="char"&&I==="char")){let ue=H==="double"||I==="double"?"double":"int";H!==ue&&(re.to=ue),I!==ue&&(le.to=ue)}return"bool"}return H==="bool"&&I==="bool"||ht(H)&&ht(I)||H==="null"&&(ht(I)||rt(I)||I==="null")||I==="null"&&(ht(H)||rt(H))?"bool":rt(H)&&H===I?(G.refEq=!0,"bool"):he()}case"&&":case"||":return H!=="bool"||I!=="bool"?he():"bool";case"&":case"|":case"^":return H==="bool"&&I==="bool"?"bool":(H==="int"||H==="char")&&(I==="int"||I==="char")?(H==="char"&&(re.to="int"),I==="char"&&(le.to="int"),"int"):he();case"<<":case">>":return(H==="int"||H==="char")&&(I==="int"||I==="char")?(H==="char"&&(re.to="int"),I==="char"&&(le.to="int"),"int"):he();case"??":return a("'??'",D),"error"}return he()}function bt(p){let H,I;if(p.op==="&&"||p.op==="||"){H=Q(p.left);let G=F(m);I=Q(p.right),m=G}else H=Q(p.left),I=Q(p.right);if(H==="error"||I==="error")return"error";let D=yt(p.op,H,I,p.opTok,p);return D==="error"||Jt(p,D),D}function Jt(p,H){let I=p.left.cv,D=p.right.cv;if(I===void 0||D===void 0)return;let G=(ue,mn)=>mn==="char"?ue.charCodeAt(0):ue,ee=p.left.t,re=p.right.t;if(p.op==="&&"){p.cv=I&&D;return}if(p.op==="||"){p.cv=I||D;return}if(H==="string"){typeof I=="string"&&typeof D=="string"&&ee==="string"&&re==="string"&&(p.cv=I+D);return}if(H==="bool"&&(ee==="bool"||ht(ee))){p.op==="=="?p.cv=I===D:p.op==="!="&&(p.cv=I!==D);return}let le=G(I,ee),he=G(D,re);if(H==="int"&&["+","-","*","/","%"].includes(p.op)){if((p.op==="/"||p.op==="%")&&he===0){n("CS0020","Division by constant zero",C(p));return}let ue;switch(p.op){case"+":ue=le+he;break;case"-":ue=le-he;break;case"*":ue=le*he;break;case"/":ue=Math.trunc(le/he);break;case"%":ue=le%he;break}if(ue>2147483647||ue<-2147483648){n("CS0220","The operation overflows at compile time in checked mode",C(p));return}p.cv=ue;return}if(H==="double"){switch(p.op){case"+":p.cv=le+he;break;case"-":p.cv=le-he;break;case"*":p.cv=le*he;break;case"/":p.cv=le/he;break;case"%":p.cv=le%he;break}return}if(H==="bool")switch(p.op){case"<":p.cv=le<he;break;case">":p.cv=le>he;break;case"<=":p.cv=le<=he;break;case">=":p.cv=le>=he;break;case"==":p.cv=le===he;break;case"!=":p.cv=le!==he;break}}function Tn(p){return p.k==="TypeRef"?p.type:p.k==="Name"&&Br.has(p.name)&&!L(p.name)||p.k==="Member"&&p.obj.k==="Name"&&p.obj.name==="System"&&Br.has(p.name)?p.name:null}let st=p=>({String:"string",Int32:"int",Double:"double",Char:"char"})[p]||p;function vt(p,H){let I=Tn(p.obj);if(I){let le=qt[I][p.name];return le===void 0?(n("CS0117",`'${st(I)}' does not contain a definition for '${p.name}'`,p.nameTok),"error"):Array.isArray(le)?H.callee?(p.static=I,"method"):(n("CS0428",`Cannot convert method group '${p.name}' to non-delegate type 'object'. Did you intend to invoke the method?`,C(p)),"error"):(p.static=I,p.prop=!0,p.propOwner=st(I),p.name==="PI"?p.cv=Math.PI:p.name==="E"?p.cv=Math.E:I==="int"||I==="Int32"?p.cv=p.name==="MaxValue"?2147483647:-2147483648:p.name==="Empty"&&(p.cv=""),le)}if(p.obj.k==="Name"&&p.obj.name==="System"&&!L("System"))return n("CS0234",`The type or namespace name '${p.name}' does not exist in the namespace 'System' (are you missing an assembly reference?)`,p.nameTok),"error";let D=Q(p.obj);if(D==="error")return"error";if(D==="void"||D==="null"||D==="methodgroup")return n("CS0023",`Operator '.' cannot be applied to operand of type '${D==="methodgroup"?"method group":D==="null"?"<null>":"void"}'`,p.nameTok),"error";v(p.obj);let G=rt(D)?"list":ht(D)?"string":"value",ee=la[G],re=ee[p.name];return G==="list"&&p.name==="Count"&&H.callee&&(re=ee.Count_),re==="unsupported"?(a(`'${p.name}'`,p.nameTok),"error"):re===void 0||G==="value"&&p.name==="Equals"&&!1?(n("CS1061",`'${ze(D)}' does not contain a definition for '${p.name}' and no accessible extension method '${p.name}' accepting a first argument of type '${ze(D)}' could be found (are you missing a using directive or an assembly reference?)`,p.nameTok),"error"):(p.recv=G,p.recvType=D,Array.isArray(re)?H.callee?"method":G==="string"&&p.name==="Count"?(p.methodGroupArg=!0,"methodgroup"):(n("CS0428",`Cannot convert method group '${p.name}' to non-delegate type 'object'. Did you intend to invoke the method?`,C(p)),"error"):H.callee?(n("CS1955",`Non-invocable member '${ze(D)}.${p.name}' cannot be used like a method.`,p.nameTok),"error"):(p.prop=!0,p.propOwner=ze(D),re))}function Es(p){let H=p.callee;if(H.k==="Name"){let I=Q(H,null,{callee:!0});if(I==="error")return p.args.forEach(G=>Q(G)),"error";if(I!=="func")return p.args.forEach(G=>Q(G)),n("CS0149","Method name expected",H),"error";let D=H.sym;return p.user=D,Ws(p,D),D.ret}if(H.k==="Member"){let I=Q(H,null,{callee:!0});if(I==="error")return p.args.forEach(ee=>Q(ee)),"error";if(I!=="method")return p.args.forEach(ee=>Q(ee)),n("CS0149","Method name expected",C(H)),"error";if(H.static)return p.builtin={kind:"static",type:H.static,name:H.name},In(p,qt[H.static][H.name],H.name,null);let D=H.recv,G=la[D][H.name];return D==="list"&&H.name==="Count"&&(G=la.list.Count_),p.builtin={kind:"inst",recv:D,name:H.name,recvType:H.recvType},In(p,G,H.name,H.recvType)}return Q(H),p.args.forEach(I=>Q(I)),H.t!=="error"&&n("CS0149","Method name expected",C(H)),"error"}function Ws(p,H){let I=H.params,D=p.args.map(ee=>Q(ee));if(p.args.length<I.length){n("CS7036",`There is no argument given that corresponds to the required parameter '${I[p.args.length].name}' of '${H.sigTypes}'`,C(p.callee));return}if(p.args.length>I.length){n("CS1501",`No overload for method '${H.name}' takes ${p.args.length} arguments`,C(p.callee));return}let G=`${ze(H.ret)} ${H.name}(${I.map(ee=>`${ze(ee.type)} ${ee.name}`).join(", ")})`;p.args.forEach((ee,re)=>{let le=D[re],he=I[re].type;if(le==="error"||he==="error")return;if(le==="methodgroup"){n("CS1503",`Argument ${re+1}: cannot convert from 'method group' to '${$e(he)}'`,r(ee));return}let ue=Qe(le,he);ue==="none"||ue==="explicit"?n("CS1503",`Argument ${re+1}: cannot convert from '${$e(le)}' to '${$e(he)}'`,r(ee)):ue==="implicit"&&Me(le)!==Me(he)&&(ee.to=he),ht(he)&&he!=="string?"&&Y(ee,I[re].name,G)})}function In(p,H,I,D){let G=p.args.map(De=>Q(De));if(G.includes("error"))return"error";let ee=D&&rt(D)?gt(D):null,re=De=>De==="T"?ee:De==="self"?Me(D):De,le=De=>De.params.length===G.length&&De.params.every((Ee,Xe)=>{let kt=G[Xe];if(Ee=re(Ee),kt==="void"||kt==="methodgroup")return!1;if(Ee==="any")return!0;if(Ee==="anyconv")return["int","double","string","string?","char","bool"].includes(kt);if(Ee==="num")return Bt(kt);if(Ee==="list")return rt(kt);let Ta=Qe(kt,Ee);return Ta==="id"||Ta==="implicit"}),he=H.filter(De=>De.params.length===G.length);if(!he.length)return n("CS1501",`No overload for method '${I}' takes ${G.length} arguments`,C(p.callee).line?Dn(p.callee):p),"error";let ue=he.find(De=>De.params.every((Ee,Xe)=>re(Ee)===Me(G[Xe])))||he.find(le);if(!ue){let De=he[0];for(let Ee=0;Ee<G.length;Ee++){let Xe=re(De.params[Ee]),kt=G[Ee];if(Xe==="any"&&(kt==="void"||kt==="methodgroup"))return n("CS1503",`Argument ${Ee+1}: cannot convert from '${kt==="void"?"void":"method group"}' to 'bool'`,r(p.args[Ee])),"error";if(Xe==="num"&&(Xe="int"),Xe==="list"&&(Xe="System.Collections.Generic.IEnumerable<string>"),Xe==="anyconv"&&(Xe="object"),!(Xe==="any"||Qe(kt,Xe)==="id"||Qe(kt,Xe)==="implicit"))return n("CS1503",`Argument ${Ee+1}: cannot convert from '${$e(kt)}' to '${$e(Xe)}'`,r(p.args[Ee])),"error"}return n("CS1503",`Argument 1: cannot convert from '${$e(G[0])}' to '${$e(re(De.params[0]))}'`,r(p.args[0])),"error"}p.overload=ue;let mn=ue.sig;if(p.args.forEach((De,Ee)=>{let Xe=re(ue.params[Ee]);Xe==="double"&&G[Ee]!=="double"?De.to="double":Xe==="int"&&G[Ee]==="char"?De.to="int":Xe===ee&&Me(G[Ee])!==Me(ee)&&ee&&(De.to=ee),ht(Xe)&&!ue.nullOk&&De.maybeNull&&(mn?Y(De,ue.names[Ee],mn):p.builtin.kind==="inst"&&Y(De,ue.names[Ee],`${ue.ret==="bool"?"bool":ze(ue.ret)} string.${I}(string ${ue.names[Ee]})`))}),ue.numeric&&ee&&!Bt(ee))return a(`'${I}' on a List<${ee}>`,p),"error";let Tt=ue.ret;return typeof Tt=="function"&&(Tt=Tt(G.map(Me))),Tt==="T"&&(Tt=ee),p.builtin.kind==="static"&&(I==="Max"||I==="Min"||I==="Abs"||I==="Clamp")&&p.args.forEach((De,Ee)=>{(G[Ee]==="char"||Tt==="double"&&G[Ee]!=="double")&&(De.to=Tt)}),Tt}function Dn(p){return p.nameTok?p.nameTok:p}$("block"),d.fn=h;let On=e.body;j(On,!1),A();for(let p of o)p.isParam||p.iter||p.read||(p.assigns===0?s("CS0168",`The variable '${p.name}' is declared but never used`,p):p.assigns===p.constAssigns&&s("CS0219",`The variable '${p.name}' is assigned but its value is never used`,p));for(let p of l)p.used||s("CS8321",`The local function '${p.name}' is declared but never used`,p);return h.vars=o,{diags:t,top:h}}var we=class extends Error{constructor(t,n){super(n),this.type=t}},Yt=class extends Error{},ha=class extends Error{},An=Symbol("unset"),_n=1,Kn=2,Cs=class{constructor(t,n=[]){this.t=t,this.a=n}};function da(e){if(Number.isNaN(e))return"NaN";if(e===1/0)return"\u221E";if(e===-1/0)return"-\u221E";if(e===0)return Object.is(e,-0)?"-0":"0";let t=e.toExponential(),n=/^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(t),s=n[1],a=n[2]+(n[3]||""),r=Number(n[4]);if(r>=17||r<-4){let i=a.length>1?a[0]+"."+a.slice(1):a,o=Math.abs(r)<10?"0"+Math.abs(r):String(Math.abs(r));return`${s}${i}E${r<0?"-":"+"}${o}`}return r<0?s+"0."+"0".repeat(-r-1)+a:a.length<=r+1?s+a+"0".repeat(r+1-a.length):s+a.slice(0,r+1)+"."+a.slice(r+1)}function dt(e,t){if(e==null||e===An)return"";switch(t=Me(t),t){case"int":return String(e);case"double":return da(e);case"bool":return e?"True":"False";case"char":case"string":return e}return e instanceof Cs?oa(e.t):typeof e=="number"?Number.isInteger(e)?String(e):da(e):typeof e=="boolean"?e?"True":"False":String(e)}function ca(e){let[t,n]=e.split("."),s=t.startsWith("-"),r=(s?t.slice(1):t).replace(/\B(?=(\d{3})+(?!\d))/g,",");return(s?"-":"")+r+(n!==void 0?"."+n:"")}function Uh(e,t){let n=new DataView(new ArrayBuffer(8));n.setFloat64(0,e);let s=n.getUint32(0),a=n.getUint32(4),r=s>>>20&2047,i=BigInt(s&1048575)<<32n|BigInt(a),o;if(r===0?o=-1074:(i|=1n<<52n,o=r-1075),o>=0)return!1;let l=i*10n**BigInt(t)*2n,h=1n<<BigInt(-o);return l%h!==0n?!1:l/h%2n===1n}function xs(e,t){let n=Math.abs(e),s=n.toFixed(t),a=10**t,r=n*a;if(Number.isFinite(r)&&r<9e15&&Math.abs(r%1-.5)<1e-6&&Uh(n,t)){let i=Math.floor(r),o=i%2===0?i:i+1,l=String(o).padStart(t+1,"0");s=t?l.slice(0,-t)+"."+l.slice(-t):l}return(e<0||Object.is(e,-0)?"-":"")+s}function xl(e,t,n){t=Me(t);let s=/^([FfNnDdEePpXxCcGg])(\d*)$/.exec(n||"");if(!s){if(n&&/^[0#.,]+$/.test(n)){let o=n.includes(".")?n.split(".")[1].length:0,l=t==="char"?e.charCodeAt(0):e,h=xs(l,o);return n.includes(",")&&(h=ca(h)),h}return dt(e,t)}let a=s[1].toUpperCase(),r=s[2]===""?null:Number(s[2]),i=typeof e=="number"?e:t==="char"?e.charCodeAt(0):e;switch(a){case"F":return xs(i,r??2);case"N":{let o=xs(i,r??2);return ca(o)}case"D":{if(t!=="int")throw new we("FormatException","Format specifier was invalid.");let o=String(Math.abs(i)).padStart(r??0,"0");return(i<0?"-":"")+o}case"P":{let o=xs(i*100,r??2);return ca(o)+" %"}case"C":{let o=xs(Math.abs(i),r??2);return o="$"+ca(o),i<0?"-"+o:o}case"X":{if(t!=="int")throw new we("FormatException","Format specifier was invalid.");let o=(i>>>0).toString(16);return(s[1]==="X"?o.toUpperCase():o).padStart(r??0,"0")}case"E":{let o=i.toExponential(r??6),[l,h]=o.split("e"),f=Number(h);return`${l}${s[1]}${f<0?"-":"+"}${String(Math.abs(f)).padStart(3,"0")}`}case"G":return dt(e,t)}return dt(e,t)}function Xt(e,t){if(e===An||e===void 0)return{value:"(no value yet)"};if(t=Me(t),e===null)return{value:"null"};if(e instanceof Cs){let n=gt(e.t);return{value:`Count = ${e.a.length}`,items:e.a.map(s=>Xt(s,n).value)}}switch(t){case"string":return{value:JSON.stringify(e)};case"char":return{value:`'${e}'`};case"bool":return{value:e?"true":"false"};case"double":return{value:da(e)};default:return{value:String(e)}}}function Yh(e,t){if(t===0)throw new we("DivideByZeroException","Attempted to divide by zero.");if(e===-2147483648&&t===-1)throw new we("OverflowException","Arithmetic operation resulted in an overflow.");return e/t|0}function Xh(e,t){if(t===0)throw new we("DivideByZeroException","Attempted to divide by zero.");return t===-1?0:e%t}function Cl(e){return Number.isNaN(e)?0:e>=2147483647?2147483647:e<=-2147483648?-2147483648:Math.trunc(e)}function Zn(e,t,n){if(t=Me(t),n=Me(n),t===n||e===null)return e;if(t==="char"){let s=e.charCodeAt(0);return n==="char"?e:s}if(n==="char"){let s=t==="double"?Cl(e):e;return String.fromCharCode((s%65536+65536)%65536)}return n==="int"&&t==="double"?Cl(e):e}function Hr(e){let t=Math.round(e);return Math.abs(e%1)===.5?2*Math.round(e/2):t}function Al(e){if(e==null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 's')");let t=/^[\s]*([+-]?)(\d+)[\s]*$/.exec(e);if(!t)throw new we("FormatException",`The input string '${e}' was not in a correct format.`);let n=Number(t[1]+t[2].replace(/^0+(?=\d)/,""));if(n>2147483647||n<-2147483648)throw new we("OverflowException","Value was either too large or too small for an Int32.");return n}function Sl(e){if(e==null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 's')");let t=e.trim();if(/^[+-]?(∞|Infinity)$/i.test(t))return t.startsWith("-")?-1/0:1/0;if(/^NaN$/i.test(t))return NaN;if(!/^[+-]?(\d{1,3}(,\d{3})+|\d+)?(\.\d*)?([eE][+-]?\d+)?$/.test(t)||!/\d/.test(t))throw new we("FormatException",`The input string '${e}' was not in a correct format.`);return Number(t.replace(/,/g,""))}var Pr=()=>new we("ArgumentOutOfRangeException","Index was out of range. Must be non-negative and less than the size of the collection. (Parameter 'index')");function $l(e,t){if(e===null)throw Cn();if(t<0||t>=e.a.length)throw Pr();return e.a[t]}function _h(e,t){if(e===null)throw Cn();if(t<0||t>=e.length)throw new we("IndexOutOfRangeException","Index was outside the bounds of the array.");return e[t]}var Cn=()=>new we("NullReferenceException","Object reference not set to an instance of an object.");function Nr(e,t){return e===t}function Kh(e,t){return e.localeCompare(t,"en-US")}function Tl(e,t){let n=new Map,s=new Map;function a(k,j,O){for(let W of k)C(W);function C(W){if(W)switch(W.k){case"Func":O.push(W);break;case"Block":W.body.forEach(C);break;case"If":C(W.then),C(W.else);break;case"While":case"Do":case"Foreach":C(W.body);break;case"For":C(W.body);break}}return O}function r(k,j){let O=j.depth-k.fn.depth,C=k.slot;return O===0?W=>W.s[C]:O===1?W=>W.p.s[C]:W=>{let R=W;for(let E=0;E<O;E++)R=R.p;return R.s[C]}}function i(k,j){let O=j.depth-k.fn.depth;return O===0?C=>C:C=>{let W=C;for(let R=0;R<O;R++)W=W.p;return W}}function o(k,j){let O=l(k,j);if(k.cv!==void 0&&k.k!=="Assign"&&k.k!=="IncDec"&&k.k!=="Call"){let C=k.cv;O=()=>C}if(k.to&&Me(k.to)!==Me(k.t)){let C=O,W=k.t,R=k.to;O=(E,V)=>Zn(C(E,V),W,R)}return O}function l(k,j){switch(k.k){case"Lit":{let O=k.value;return()=>O}case"Interp":{let O=k.parts.map(C=>{if(C.text!==void 0){let q=C.text;return()=>q}let W=o(C.expr,j),R=C.expr.t,E=C.fmt,V=C.align?Number(C.align):0;return(q,N)=>{let Z=E?xl(W(q,N),R,E):dt(W(q,N),R);return V>0?Z=Z.padStart(V):V<0&&(Z=Z.padEnd(-V)),Z}});return(C,W)=>{let R="";for(let E of O)R+=E(C,W);return R}}case"Name":return k.sym.kind==="func"?()=>null:r(k.sym,j);case"Member":{if(k.static){let C=k.cv;if(C!==void 0)return()=>C;let R={MaxValue:k.static==="double"||k.static==="Double"?Number.MAX_VALUE:2147483647,MinValue:k.static==="double"||k.static==="Double"?-Number.MAX_VALUE:-2147483648,NaN:NaN,PositiveInfinity:1/0,NegativeInfinity:-1/0}[k.name];return()=>R}let O=o(k.obj,j);if(k.name==="Count")return(C,W)=>{let R=O(C,W);if(R===null)throw Cn();return R.a.length};if(k.name==="Length")return(C,W)=>{let R=O(C,W);if(R===null)throw Cn();return R.length};throw new Error("member "+k.name)}case"Index":{let O=o(k.obj,j),C=o(k.index,j);return k.idx==="list"?(W,R)=>{let E=O(W,R);return $l(E,C(W,R))}:(W,R)=>{let E=O(W,R);return _h(E,C(W,R))}}case"Unary":{let O=o(k.operand,j);return k.op==="!"?(C,W)=>!O(C,W):k.op==="~"?(C,W)=>~O(C,W):k.op==="+"?O:k.t==="int"?(C,W)=>-O(C,W)|0:(C,W)=>-O(C,W)}case"Cast":{let O=o(k.operand,j),C=k.from,W=k.t;return(R,E)=>Zn(O(R,E),C,W)}case"Binary":return f(k,j);case"Cond":{let O=o(k.test,j),C=o(k.a,j),W=o(k.b,j);return(R,E)=>O(R,E)?C(R,E):W(R,E)}case"Assign":return m(k,j);case"IncDec":return w(k,j);case"Call":return x(k,j);case"New":{let O=k.listType,C=(k.init||[]).map(E=>o(E,j)),W=k.copyFrom?o(k.args[0],j):null,R=k.capacity?o(k.args[0],j):null;return(E,V)=>{let q=[];if(W){let N=W(E,V);if(N===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'collection')");q=N.a.slice()}if(R&&R(E,V)<0)throw new we("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'capacity')");for(let N of C)q.push(N(E,V));return new Cs(O,q)}}}throw new Error("cannot compile "+k.k)}function h(k,j,O){if(j==="string")return null;switch(k){case"+":return j==="int"?(C,W)=>C+W|0:(C,W)=>C+W;case"-":return j==="int"?(C,W)=>C-W|0:(C,W)=>C-W;case"*":return j==="int"?(C,W)=>Math.imul(C,W):(C,W)=>C*W;case"/":return j==="int"?Yh:(C,W)=>C/W;case"%":return j==="int"?Xh:(C,W)=>C%W;case"<":return(C,W)=>C<W;case">":return(C,W)=>C>W;case"<=":return(C,W)=>C<=W;case">=":return(C,W)=>C>=W;case"==":return(C,W)=>C===W||(O==="double"&&C!==C&&W!==W?!1:C===W);case"!=":return(C,W)=>C!==W;case"&":return j==="bool"?(C,W)=>C&&W:(C,W)=>C&W;case"|":return j==="bool"?(C,W)=>C||W:(C,W)=>C|W;case"^":return j==="bool"?(C,W)=>C!==W:(C,W)=>C^W;case"<<":return(C,W)=>C<<(W&31);case">>":return(C,W)=>C>>(W&31)}throw new Error("op "+k)}function f(k,j){let O=o(k.left,j),C=o(k.right,j);if(k.op==="&&")return(E,V)=>O(E,V)&&C(E,V);if(k.op==="||")return(E,V)=>O(E,V)||C(E,V);if(k.concat){let E=k.left.to||k.left.t,V=k.right.to||k.right.t;return(q,N)=>dt(O(q,N),E)+dt(C(q,N),V)}let W=k.left.to||k.left.t,R=h(k.op,k.t,W);return(E,V)=>R(O(E,V),C(E,V))}function d(k,j){if(k.k==="Name"){let O=k.sym,C=O.slot,W=i(O,j);return{prep:R=>W(R),get:R=>R.s[C],set:(R,E)=>{R.s[C]=E}}}if(k.k==="Index"){let O=o(k.obj,j),C=o(k.index,j);return{prep:(W,R)=>{let E=O(W,R),V=C(W,R);if(E===null)throw Cn();return[E,V]},get:([W,R])=>$l(W,R),set:([W,R],E)=>{if(R<0||R>=W.a.length)throw Pr();W.a[R]=E}}}throw new Error("place "+k.k)}function m(k,j){let O=d(k.target,j),C=o(k.value,j);if(k.op==="=")return k.target.k==="Index"?(N,Z)=>{let J=O.prep(N,Z),v=C(N,Z);return O.set(J,v),v}:(N,Z)=>{let J=O.prep(N,Z),v=C(N,Z);return O.set(J,v),v};let W=k.target.t,R=k.opType,E=k.target.to||W,V=k.value.to||k.value.t,q;return R==="string"?q=(N,Z)=>dt(N,E)+dt(Z,V):q=h(k.bop,R,E),(N,Z)=>{let J=O.prep(N,Z),v=Zn(O.get(J),W,R==="string"?W:R),Y=Zn(q(v,C(N,Z)),R,W);return O.set(J,Y),Y}}function w(k,j){let O=d(k.operand,j),C=k.operand.t,W=k.op==="++"?1:-1,R=C==="int"?E=>E+W|0:C==="char"?E=>String.fromCharCode((E.charCodeAt(0)+W+65536)%65536):E=>E+W;return k.prefix?(E,V)=>{let q=O.prep(E,V),N=R(O.get(q));return O.set(q,N),N}:(E,V)=>{let q=O.prep(E,V),N=O.get(q);return O.set(q,R(N)),N}}function x(k,j){let O=k.args.map(R=>o(R,j));if(k.user)return $(k,j,O);let C=k.builtin;if(C.kind==="static")return A(k,C,O);let W=o(k.callee.obj,j);return L(k,C,W,O)}function $(k,j,O){let C=k.user,W=r(C,j),R=()=>C.node.fn,E=q=>e.src.slice(q.start,q.end),V=k.args.map(E);return(q,N)=>{let Z=W(q),J=O.map(Q=>Q(q,N)),v=N.line,Y=g(Z,J,N,V);return N.line=v,Y}}function A(k,j,O){let C=k.args.map(R=>R.to||R.t),W=j.type;switch(W==="String"?"string":W==="Int32"?"int":W==="Double"?"double":W==="Char"?"char":W){case"Console":switch(j.name){case"WriteLine":return O.length?(R,E)=>{E.write(dt(O[0](R,E),C[0])+`
`)}:(R,E)=>{E.write(`
`)};case"Write":return(R,E)=>{E.write(dt(O[0](R,E),C[0]))};case"ReadLine":return(R,E)=>E.readLine();case"Clear":return()=>{}}break;case"Math":{let R=O;switch(j.name){case"Max":return(E,V)=>{let q=R[0](E,V),N=R[1](E,V);return Number.isNaN(q)||Number.isNaN(N)?NaN:Math.max(q,N)};case"Min":return(E,V)=>{let q=R[0](E,V),N=R[1](E,V);return Number.isNaN(q)||Number.isNaN(N)?NaN:Math.min(q,N)};case"Abs":return k.t==="int"?(E,V)=>{let q=R[0](E,V);if(q===-2147483648)throw new we("OverflowException","Negating the minimum value of a twos complement number is invalid.");return Math.abs(q)}:(E,V)=>Math.abs(R[0](E,V));case"Sqrt":return(E,V)=>Math.sqrt(R[0](E,V));case"Pow":return(E,V)=>Math.pow(R[0](E,V),R[1](E,V));case"Round":return R.length===2?(E,V)=>{let q=R[0](E,V),N=R[1](E,V);if(N<0||N>15)throw new we("ArgumentOutOfRangeException","Rounding digits must be between 0 and 15, inclusive. (Parameter 'digits')");let Z=10**N;return Hr(q*Z)/Z}:(E,V)=>Hr(R[0](E,V));case"Floor":return(E,V)=>Math.floor(R[0](E,V));case"Ceiling":return(E,V)=>Math.ceil(R[0](E,V));case"Clamp":return(E,V)=>{let q=R[0](E,V),N=R[1](E,V),Z=R[2](E,V);if(N>Z)throw new we("ArgumentException",`'${dt(N,k.t)}' cannot be greater than ${dt(Z,k.t)}.`);return Math.min(Math.max(q,N),Z)};case"Sign":return(E,V)=>{let q=R[0](E,V);if(Number.isNaN(q))throw new we("ArithmeticException","Function does not accept floating point Not-a-Number values.");return Math.sign(q)|0}}break}case"int":if(j.name==="Parse")return(R,E)=>Al(O[0](R,E));break;case"double":if(j.name==="Parse")return(R,E)=>Sl(O[0](R,E));break;case"string":switch(j.name){case"Join":{let R=k.args[1].t;return(E,V)=>{let q=O[0](E,V)??"",N=O[1](E,V);if(N===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'values')");return N.a.map(Z=>dt(Z,gt(R))).join(q)}}case"IsNullOrEmpty":return(R,E)=>{let V=O[0](R,E);return V===null||V===""};case"IsNullOrWhiteSpace":return(R,E)=>{let V=O[0](R,E);return V===null||V.trim()===""}}break;case"char":{let R={IsDigit:E=>/[0-9]/.test(E),IsLetter:E=>/\p{L}/u.test(E),IsLetterOrDigit:E=>/[\p{L}\p{Nd}]/u.test(E),IsUpper:E=>/\p{Lu}/u.test(E),IsLower:E=>/\p{Ll}/u.test(E),IsWhiteSpace:E=>/\s/.test(E),ToUpper:E=>E.toUpperCase(),ToLower:E=>E.toLowerCase()}[j.name];return(E,V)=>R(O[0](E,V))}case"Convert":{let R=C[0];if(j.name==="ToInt32")return(E,V)=>{let q=O[0](E,V);if(R==="string"||R==="string?")return q===null?0:Al(q);if(R==="double"){if(Number.isNaN(q)||q>=21474836475e-1||q<-21474836485e-1)throw new we("OverflowException","Value was either too large or too small for an Int32.");return Hr(q)}return R==="char"?q.charCodeAt(0):R==="bool"?q?1:0:q};if(j.name==="ToDouble")return(E,V)=>{let q=O[0](E,V);if(R==="string"||R==="string?")return q===null?0:Sl(q);if(R==="char")throw new we("InvalidCastException","Invalid cast from 'Char' to 'Double'.");return R==="bool"?q?1:0:q};if(j.name==="ToString")return(E,V)=>dt(O[0](E,V),R);break}}throw new Error(`static ${W}.${j.name}`)}function L(k,j,O,C){let W=j.name,R=j.recvType;if(j.recv==="string"){let E=(q,N)=>{let Z=O(q,N);if(Z===null)throw Cn();return Z},V=k.args.map(q=>q.to||q.t);switch(W){case"ToUpper":return(q,N)=>E(q,N).toUpperCase();case"ToLower":return(q,N)=>E(q,N).toLowerCase();case"Trim":return(q,N)=>E(q,N).trim();case"TrimStart":return(q,N)=>E(q,N).trimStart();case"TrimEnd":return(q,N)=>E(q,N).trimEnd();case"Contains":return(q,N)=>{let Z=E(q,N),J=C[0](q,N);if(J===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'value')");return Z.includes(J)};case"StartsWith":return(q,N)=>{let Z=E(q,N),J=C[0](q,N);if(J===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'value')");return Z.startsWith(J)};case"EndsWith":return(q,N)=>{let Z=E(q,N),J=C[0](q,N);if(J===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'value')");return Z.endsWith(J)};case"IndexOf":return(q,N)=>E(q,N).indexOf(C[0](q,N));case"LastIndexOf":return(q,N)=>E(q,N).lastIndexOf(C[0](q,N));case"Substring":return C.length===1?(q,N)=>{let Z=E(q,N),J=C[0](q,N);if(J<0)throw new we("ArgumentOutOfRangeException","StartIndex cannot be less than zero. (Parameter 'startIndex')");if(J>Z.length)throw new we("ArgumentOutOfRangeException","startIndex cannot be larger than length of string. (Parameter 'startIndex')");return Z.slice(J)}:(q,N)=>{let Z=E(q,N),J=C[0](q,N),v=C[1](q,N);if(J<0)throw new we("ArgumentOutOfRangeException","StartIndex cannot be less than zero. (Parameter 'startIndex')");if(J>Z.length)throw new we("ArgumentOutOfRangeException","startIndex cannot be larger than length of string. (Parameter 'startIndex')");if(v<0)throw new we("ArgumentOutOfRangeException","Length cannot be less than zero. (Parameter 'length')");if(J+v>Z.length)throw new we("ArgumentOutOfRangeException","Index and length must refer to a location within the string. (Parameter 'length')");return Z.substr(J,v)};case"Replace":return(q,N)=>{let Z=E(q,N),J=C[0](q,N),v=C[1](q,N);if(J===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'oldValue')");if(J==="")throw new we("ArgumentException","The value cannot be an empty string. (Parameter 'oldValue')");return Z.split(J).join(v??"")};case"PadLeft":return(q,N)=>{let Z=E(q,N),J=C[0](q,N),v=C[1]?C[1](q,N):" ";if(J<0)throw new we("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'totalWidth')");return Z.padStart(J,v)};case"PadRight":return(q,N)=>{let Z=E(q,N),J=C[0](q,N),v=C[1]?C[1](q,N):" ";if(J<0)throw new we("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'totalWidth')");return Z.padEnd(J,v)};case"Equals":return(q,N)=>E(q,N)===C[0](q,N);case"ToString":return(q,N)=>E(q,N);case"Count":return(q,N)=>{let Z=O(q,N);if(Z===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'source')");return Z.length}}}if(j.recv==="list"){let E=gt(R),V=(q,N)=>{let Z=O(q,N);if(Z===null)throw Cn();return Z};switch(W){case"Add":return(q,N)=>{V(q,N).a.push(C[0](q,N))};case"AddRange":return(q,N)=>{let Z=V(q,N),J=C[0](q,N);if(J===null)throw new we("ArgumentNullException","Value cannot be null. (Parameter 'collection')");Z.a.push(...J.a.slice())};case"Insert":return(q,N)=>{let Z=V(q,N),J=C[0](q,N),v=C[1](q,N);if(J<0||J>Z.a.length)throw new we("ArgumentOutOfRangeException","Index must be within the bounds of the List. (Parameter 'index')");Z.a.splice(J,0,v)};case"Remove":return(q,N)=>{let Z=V(q,N),J=C[0](q,N),v=Z.a.findIndex(Y=>Nr(Y,J));return v<0?!1:(Z.a.splice(v,1),!0)};case"RemoveAt":return(q,N)=>{let Z=V(q,N),J=C[0](q,N);if(J<0||J>=Z.a.length)throw Pr();Z.a.splice(J,1)};case"Contains":return(q,N)=>{let Z=V(q,N),J=C[0](q,N);return Z.a.some(v=>Nr(v,J))};case"IndexOf":return(q,N)=>{let Z=V(q,N),J=C[0](q,N);return Z.a.findIndex(v=>Nr(v,J))};case"Clear":return(q,N)=>{V(q,N).a.length=0};case"Reverse":return(q,N)=>{V(q,N).a.reverse()};case"Sort":return(q,N)=>{let Z=V(q,N);if(rt(E))throw new we("InvalidOperationException","Failed to compare two elements in the array.");Z.a.sort((J,v)=>E==="string"?J===null?v===null?0:-1:v===null?1:Kh(J,v):J<v?-1:J>v?1:0)};case"ToString":return(q,N)=>oa(V(q,N).t);case"Count":return(q,N)=>V(q,N).a.length;case"Sum":return(q,N)=>{let Z=V(q,N).a,J=0;for(let v of Z)J=E==="int"?(()=>{let Y=J+v;if(Y>2147483647||Y<-2147483648)throw new we("OverflowException","Arithmetic operation resulted in an overflow.");return Y})():J+v;return J};case"Max":case"Min":return(q,N)=>{let Z=V(q,N).a;if(!Z.length)throw new we("InvalidOperationException","Sequence contains no elements");return Z.reduce((J,v)=>W==="Max"?v>J?v:J:v<J?v:J)};case"Average":return(q,N)=>{let Z=V(q,N).a;if(!Z.length)throw new we("InvalidOperationException","Sequence contains no elements");return Z.reduce((J,v)=>J+v,0)/Z.length}}}if(j.recv==="value"){if(W==="ToString"){let E=R;return C.length?(V,q)=>xl(O(V,q),E,C[0](V,q)):(V,q)=>dt(O(V,q),E)}if(W==="Equals")return(E,V)=>O(E,V)===C[0](E,V)}throw new Error(`instance ${j.recv}.${W}`)}function g(k,j,O,C){let W=k.node,R=W.fn;if(++O.depth>2e3)throw new we("StackOverflow","Stack overflow.");let E={s:new Array(R.slots).fill(An),p:k.env,fn:R,line:W.line,cur:null};R.params.forEach((q,N)=>{E.s[q.slot]=j[N]});for(let q of s.get(R))E.s[q.sym.slot]={node:q,env:E};if(O.stack.push(E),O.debug){let q=R.params.length?R.params.map((N,Z)=>{let J=Xt(j[Z],N.type),v=C&&C[Z];return J.items?`${N.name} is ${v&&v!==N.name&&/^\w+$/.test(v)?`the list ${v}`:"a list"}, with ${J.items.length} item${J.items.length===1?"":"s"}`:`${N.name} is ${J.value}${v&&v!==N.name&&!/^[-\d"']/.test(v)&&v!==J.value?` (from ${v})`:""}`}).join(", "):"";O.pause(W.line,`${W.name} starts.${q?" "+q+".":""}`,E,{vis:R.params})}let V;try{let q=n.get(W)(E,O);q&&typeof q=="object"&&(V=q.v)}finally{O.stack.pop(),O.depth--}return O.debug&&O.events.push({kind:"return",name:W.name,value:R.ret==="void"?null:Xt(V,R.ret).value,void:R.ret==="void"}),V}function B(k,j){let O=k.line,C=_(k,j);return k.k==="Block"||k.k==="Func"||k.k==="Empty"?C:(W,R)=>{if(++R.steps>R.maxSteps)throw new Yt;return R.line=O,W.cur=k,C(W,R)}}function z(k){return e.src.slice(k.start,k.end).replace(/\s+/g," ")}function _(k,j){switch(k.k){case"Block":{let O=k.body.map(W=>B(W,j)).filter(Boolean),C=O.length;return(W,R)=>{for(let E=0;E<C;E++){let V=O[E](W,R);if(V)return V}return 0}}case"Empty":return()=>0;case"Func":return n.set(k,F(k)),()=>0;case"VarDecl":{let O=k.decls.map(C=>({slot:C.sym.slot,init:C.init?o(C.init,j):null,sym:C.sym}));return(C,W)=>{let R=W.debug?W.before(C):null;for(let E of O)C.s[E.slot]=E.init?E.init(C,W):An;return W.debug&&W.after(k,C,R),0}}case"ExprStmt":{let O=o(k.expr,j);return(C,W)=>{let R=W.debug?W.before(C):null;return O(C,W),W.debug&&W.after(k,C,R),0}}case"If":{let O=o(k.cond,j),C=B(k.then,j),W=k.else?B(k.else,j):null,R=z(k.cond);return(E,V)=>{let q=O(E,V);return V.debug&&V.test(k,E,`The test ${R} is ${q?"true":"false"}, so ${q?"the if body runs":W?"the else part runs":"the body is skipped"}.`),q?C(E,V):W?W(E,V):0}}case"While":{let O=o(k.cond,j),C=B(k.body,j),W=z(k.cond);return(R,E)=>{for(;;){if(++E.steps>E.maxSteps)throw new Yt;E.line=k.line;let V=O(R,E);if(E.debug&&E.test(k,R,`The test ${W} is ${V?"true, so the loop body runs":"false, so the loop ends"}.`),!V)return 0;let q=C(R,E);if(q===_n)return 0;if(q&&q!==Kn)return q}}}case"Do":{let O=o(k.cond,j),C=B(k.body,j),W=z(k.cond);return(R,E)=>{for(;;){let V=C(R,E);if(V===_n)return 0;if(V&&V!==Kn)return V;if(++E.steps>E.maxSteps)throw new Yt;let q=O(R,E);if(E.debug&&E.test(k,R,`The test ${W} is ${q?"true, so the loop runs again":"false, so the loop ends"}.`,k.cond.line),!q)return 0}}}case"For":{let O=k.init.flatMap(N=>N.k==="VarDecl"?N.decls.map(Z=>{let J=Z.sym.slot,v=Z.init?o(Z.init,j):null;return(Y,Q)=>{Y.s[J]=v?v(Y,Q):An}}):[(()=>{let Z=o(N,j);return(J,v)=>{Z(J,v)}})()]),C=k.cond?o(k.cond,j):()=>!0,W=k.update.map(N=>o(N,j)),R=B(k.body,j),E=k.cond?z(k.cond):"",V=k.update.map(z).join(", "),q=k.init.filter(N=>N.k==="VarDecl").flatMap(N=>N.decls.map(Z=>Z.sym));return(N,Z)=>{N.cur=k;let J=Z.debug?Z.before(N):null;for(let v of O)v(N,Z);for(Z.debug&&Z.after(k,N,J,q.length?`${q.map(v=>`${v.name} starts at ${Xt(N.s[v.slot],v.type).value}`).join(", ")}.`:null);;){if(++Z.steps>Z.maxSteps)throw new Yt;Z.line=k.line,N.cur=k;let v=C(N,Z);if(Z.debug&&k.cond&&Z.test(k,N,`The test ${E} is ${v?"true, so the loop body runs":"false, so the loop ends"}.`),!v)return 0;let Y=R(N,Z);if(Y===_n)return 0;if(Y&&Y!==Kn)return Y;Z.line=k.line,N.cur=k;let Q=Z.debug?Z.before(N):null;for(let Ae of W)Ae(N,Z);Z.debug&&W.length&&Z.after({...k,k:"ForUpdate"},N,Q,null,V)}}}case"Foreach":{let O=o(k.coll,j),C=B(k.body,j),W=k.sym.slot,R=k.sym.type,E=k.conv;return(V,q)=>{let N=O(V,q);if(N===null)throw Cn();if(typeof N=="string"){for(let v=0;v<N.length;v++){if(++q.steps>q.maxSteps)throw new Yt;q.line=k.line,V.cur=k,V.s[W]=E?Zn(N[v],E.from,E.to):N[v],q.debug&&q.test(k,V,`${k.name} is ${Xt(V.s[W],R).value}.`);let Y=C(V,q);if(Y===_n)return 0;if(Y&&Y!==Kn)return Y}return q.debug&&q.test(k,V,"No items left, so the loop ends."),0}let Z=N.a,J=Z.length;for(let v=0;;v++){if(Z.length!==J||N.__mod)throw new we("InvalidOperationException","Collection was modified; enumeration operation may not execute.");if(v>=Z.length)break;if(++q.steps>q.maxSteps)throw new Yt;q.line=k.line,V.cur=k,V.s[W]=E?Zn(Z[v],E.from,E.to):Z[v],q.debug&&q.test(k,V,`${k.name} is ${Xt(V.s[W],R).value}.`);let Y=C(V,q);if(Y===_n)return 0;if(Y&&Y!==Kn)return Y}return q.debug&&q.test(k,V,"No items left, so the loop ends."),0}}case"Break":return(O,C)=>(C.debug&&C.test(k,O,"break leaves the loop."),_n);case"Continue":return(O,C)=>(C.debug&&C.test(k,O,"continue skips to the next pass of the loop."),Kn);case"Return":{let O=k.expr?o(k.expr,j):null,C=j.isTop,W=j.name,R=j.ret;return(E,V)=>{let q=O?O(E,V):void 0;if(V.debug){let N=V.takeEvents();V.pause(k.line,C?"return ends the program.":O?`${W} returns ${Xt(q,R).value}.`:`${W} ends here.`,E,k,N)}return{v:q}}}}throw new Error("statement "+k.k)}function F(k){let j=k.fn;s.set(j,a(k.body.body,j,[]));let O=B(k.body,j);return(C,W)=>{let R=O(C,W);return W.debug&&(!R||typeof R!="object")&&W.pause(k.body.endLine||k.line,`${k.name} ends.`,C,null),R}}return s.set(t,a(e.body,t,[])),{main:e.body.map(k=>({line:k.line,endLine:k.endLine,f:B(k,t),func:k.k==="Func"})),top:t,localFuncsOf:s}}function Rr(e,t={}){let{stdin:n="",maxSteps:s=5e6,debug:a=!1,maxPauses:r=3e3,onlyFromLine:i=0,perStatement:o=null,skipBeforeLine:l=0}=t,h=n===null?[]:n.replace(/\r\n/g,`
`).split(`
`);h.length&&h[h.length-1]===""&&n.endsWith(`
`)&&h.pop(),n===""&&(h.length=0);let f="",d=[],m={steps:0,maxSteps:s,line:0,depth:0,debug:a,stack:[],events:[],write(g){if(f+=g,f.length>2e6)throw new we("OutputLimit","The program printed more than 2,000,000 characters.");a&&m.events.push({kind:"out",text:g})},readLine(){let g=h.length?h.shift():null;return a&&m.events.push({kind:"in",text:g}),g},takeEvents(){let g=m.events;return m.events=[],g},before(g){return Ml(g)},after(g,B,z,_=null,F=null){let K=m.takeEvents(),k=_||Jh(g,B,z,K,F);m.pause(g.line,k,B,g,K)},test(g,B,z,_){let F=m.takeEvents();m.pause(_||g.line,z,B,g,F)},pause(g,B,z,_,F=null){if(a){if(d.length>=r)throw new ha;d.push({line:g,note:B,stdout:f,frames:Ll(m.stack,z,_),events:F||[]})}}},w={s:new Array(e.top.slots).fill(An),p:null,fn:e.top,line:1,cur:null};for(let g of e.localFuncsOf.get(e.top))w.s[g.sym.slot]={node:g,env:w};m.stack.push(w);let x=null,$=!1,A=!1,L=[];try{for(let g of e.main){if(l&&g.line<l&&!g.func||i&&!l&&g.line<i&&!g.func)continue;if(o&&g.line>=i){let z=f.length;try{g.f(w,m),L.push({out:f.slice(z),exception:null})}catch(_){if(_ instanceof we)L.push({out:f.slice(z),exception:{type:_.type,message:_.message,line:m.line}});else if(_ instanceof Yt)L.push({out:f.slice(z),exception:{type:"StepLimit",message:"too many steps"}}),m.steps=0;else throw _;m.stack.length=1,m.depth=0}continue}let B=g.f(w,m);if(B&&typeof B=="object")break}a&&m.pause(Zh(e),"The program ends.",w,null,m.takeEvents())}catch(g){if(g instanceof we){if(x={type:g.type,message:g.message,line:m.line},a)try{d.push({line:m.line,note:`The program stops: ${g.type}.`,stdout:f,frames:Ll(m.stack,m.stack[m.stack.length-1],null),events:m.takeEvents(),exception:x})}catch{}}else if(g instanceof Yt)$=!0;else if(g instanceof ha)A=!0;else if(g instanceof RangeError&&/call stack/i.test(g.message))x={type:"StackOverflow",message:"Stack overflow.",line:m.line};else throw g}return{stdout:f,exception:x,limit:$,pauseLimit:A,steps:m.steps,pauses:d,tests:L}}function Zh(e){let t=e.main.filter(n=>!n.func);return t.length?t[t.length-1].endLine||t[t.length-1].line:1}function Ml(e){let t=e.cur,n=t&&(t.visLoop||t.visAfter||t.vis)||[],s=new Map;for(let a of n)s.set(a.name,Xt(e.s[a.slot],a.type));return s}function Ll(e,t,n){return e.map(s=>{let a=s===t&&n?n:s.cur,r=(a&&(a.visLoop||a.visAfter||a.vis)||[]).filter(i=>s.s[i.slot]!==An||i.isParam).map(i=>({name:i.name,type:ze(i.type),...Xt(s.s[i.slot],i.type)}));return{name:s.fn.isTop?"Program":s.fn.name,vars:r}})}function Jh(e,t,n,s,a){let r=Ml(t),i=[],o=s.filter(m=>m.kind==="return");for(let m of o)i.push(m.void?`${m.name} finished.`:`${m.name} returned ${m.value}.`);let l=e.vis||[],h=e.k==="VarDecl"?new Set(e.decls.map(m=>m.name)):new Set;if(e.k==="VarDecl")for(let m of e.decls){let w=m.sym,x=Xt(t.s[w.slot],w.type);t.s[w.slot]===An?i.push(`Makes ${w.name}, with no value yet.`):i.push(x.items?`Makes ${w.name}, a list with ${x.items.length} item${x.items.length===1?"":"s"}.`:`Makes ${w.name} and stores ${x.value}.`)}for(let[m,w]of r){if(h.has(m))continue;let x=n.get(m);if(!x||x.value!==w.value||JSON.stringify(x.items)!==JSON.stringify(w.items))if(w.items){let $=x&&x.items?x.items.length:0;w.items.length>$?i.push(`${m} now has ${w.items.length} item${w.items.length===1?"":"s"}; the new one is ${w.items[w.items.length-1]}.`.replace(";",",")):w.items.length<$?i.push(`${m} now has ${w.items.length} item${w.items.length===1?"":"s"}.`):i.push(`An item in ${m} changed.`)}else x?i.push(`${m} is now ${w.value}.`):i.push(`${m} is ${w.value}.`)}let f=s.filter(m=>m.kind==="out").map(m=>m.text).join("");if(f){let m=f.replace(/\n$/,"").split(`
`);i.push(m.length===1?m[0]===""?"Prints an empty line.":`Prints ${JSON.stringify(m[0])}.`:`Prints ${m.length} lines.`)}let d=s.filter(m=>m.kind==="in");for(let m of d)i.unshift(m.text===null?"Console.ReadLine() finds no more input and gives back null.":`Console.ReadLine() reads ${JSON.stringify(m.text)}.`);return e.k==="ForUpdate"&&!i.length&&i.push(`Runs ${a}.`),i.length||i.push("Runs this line."),i.join(" ")}function Qh(e){let t=n=>n.severity==="error"?0:1;return e.slice().sort((n,s)=>t(n)-t(s)||n.line-s.line||n.col-s.col)}function El(e){let t;try{t=qn(e)}catch(i){if(i instanceof Ze)return{ok:!1,diagnostics:[{severity:i.severity,code:i.code,message:i.message,line:i.line,col:i.col}]};throw i}let{diags:n,top:s}=kl(t),a=Qh(n);if(a.some(i=>i.severity==="error"))return{ok:!1,diagnostics:a};let r=Tl(t,s);return{ok:!0,diagnostics:a,compiled:r,prog:t}}function Ir(e,t={}){let n=El(e);if(!n.ok)return{ok:!1,diagnostics:n.diagnostics};let s=Rr(n.compiled,t);return{ok:!0,diagnostics:n.diagnostics,...s}}function Wl(e,t={}){return Ir(e,{...t,debug:!0})}function ql(e,t,n,s={}){let a=e+`
`+(t||"")+`
`,r=a.split(`
`).length,i=a+n.map(d=>`Console.WriteLine(${d});`).join(`
`),o=El(i),l=e.split(`
`).length,h=d=>d.line<=l?"code":d.line<r?"given":"test";if(!o.ok)return{ok:!1,diagnostics:o.diagnostics.map(d=>({...d,where:h(d),test:d.line>=r?d.line-r:null}))};let f=Rr(o.compiled,{...s,skipBeforeLine:l+1,onlyFromLine:r,perStatement:!0});return f.exception?{ok:!0,diagnostics:[],results:n.map(()=>({printed:"",exception:f.exception}))}:{ok:!0,diagnostics:o.diagnostics.filter(d=>h(d)==="code"),results:f.tests.map(d=>({printed:d.out.replace(/\n$/,""),exception:d.exception}))}}function ua(e){return`Program.cs(${e.line},${e.col}): ${e.severity} ${e.code}: ${e.message}`}function Dr(e){return e?e.type==="StackOverflow"?`Stack overflow.
   (the function keeps calling itself; line ${e.line})`:`Unhandled exception. System.${e.type}: ${e.message}
   at Program.cs:line ${e.line}`:""}var ye=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Bn(e){let t=/(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*"?)|('(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|do|break|continue|new|true|false|var|double|char|in|null|const|static)\b|\b(List|Console|Math)\b/g,n="",s=0,a;for(;a=t.exec(e);){n+=ye(e.slice(s,a.index));let r=a[1]?"co":a[2]||a[3]?"st":a[4]?"nu":a[5]?"kw":"ty";n+=`<span class="${r}">${ye(a[0])}</span>`,s=t.lastIndex}return n+ye(e.slice(s))}var ed=0;function Or(e,{code:t="",label:n="Code",onChange:s=null,minLines:a=3}={}){let r="ed"+ ++ed+"-"+Math.random().toString(36).slice(2,6);e.classList.add("ed"),e.innerHTML=`<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-main">
      <pre class="ed-hl" aria-hidden="true"><code></code></pre>
      <textarea class="ed-ta" id="${r}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${ye(n)}. Esc, then Tab, to leave the editor."></textarea>
    </div>`;let i=e.querySelector("textarea"),o=e.querySelector(".ed-hl code"),l=e.querySelector(".ed-gutter"),h=e.querySelector(".ed-main"),f={};i.value=t;function d(){let A=i.value,L=A.split(`
`),g=Math.max(L.length,a),B=Bn(A+(A.endsWith(`
`)?" ":"")).split(`
`);o.innerHTML=B.map((_,F)=>`<span class="ln${f[F+1]?" "+f[F+1]:""}">${_||" "}</span>`).join(`
`);let z="";for(let _=1;_<=g;_++)z+=`<span class="${f[_]?f[_]:""}">${_}</span>`;l.innerHTML=z,i.rows=g,i.style.height="auto",i.style.height=Math.max(i.scrollHeight,g*m()+w())+"px",h.style.height=i.style.height}let m=()=>parseFloat(getComputedStyle(i).lineHeight)||21,w=()=>{let A=getComputedStyle(i);return parseFloat(A.paddingTop)+parseFloat(A.paddingBottom)+2};i.addEventListener("scroll",()=>{o.parentElement.scrollLeft=i.scrollLeft}),i.addEventListener("input",()=>{f={},d(),s?.(i.value)}),i.addEventListener("keydown",A=>{if(A.key==="Escape"){i.blur();return}let L=i.selectionStart,g=i.selectionEnd,B=i.value;if(A.key==="Tab"){A.preventDefault();let z=B.lastIndexOf(`
`,L-1)+1;if(A.shiftKey){let _=B.indexOf(`
`,g),F=_<0?B.length:_,K=B.slice(z,F).split(`
`).map(k=>k.replace(/^ {1,4}/,"")).join(`
`);$(B.slice(0,z)+K+B.slice(F),z,z+K.length)}else if(L!==g&&B.slice(L,g).includes(`
`)){let _=B.indexOf(`
`,g-1),F=_<0?B.length:_,K=B.slice(z,F).split(`
`).map(k=>"    "+k).join(`
`);$(B.slice(0,z)+K+B.slice(F),z,z+K.length)}else x("    ");return}if(A.key==="Enter"&&!A.shiftKey&&!A.metaKey&&!A.ctrlKey){A.preventDefault();let z=B.lastIndexOf(`
`,L-1)+1,_=B.slice(z,L),F=/^\s*/.exec(_)[0];/\{\s*$/.test(_)&&(F+="    "),x(`
`+F);return}if(A.key==="}"){let z=B.lastIndexOf(`
`,L-1)+1,_=B.slice(z,L);/^ {4,}$/.test(_)&&L===g&&(A.preventDefault(),$(B.slice(0,L-4)+"}"+B.slice(g),L-3,L-3))}});function x(A){let L=i.selectionStart,g=i.selectionEnd;(!document.execCommand||!document.execCommand("insertText",!1,A))&&$(i.value.slice(0,L)+A+i.value.slice(g),L+A.length,L+A.length)}function $(A,L,g){i.value=A,i.setSelectionRange(L,g),f={},d(),s?.(i.value)}return d(),document.fonts?.ready&&document.fonts.ready.then(d),{get value(){return i.value},set value(A){i.value=A,f={},d()},mark(A,L){f=A?{[A]:L}:{},d()},clearMarks(){f={},d()},focusLine(A){let L=i.value.split(`
`),g=0;for(let B=0;B<A-1&&B<L.length;B++)g+=L[B].length+1;i.focus(),i.setSelectionRange(g,g+(L[A-1]||"").length)},textarea:i}}var zr=e=>(...t)=>{try{return e(...t)}catch(n){return console.error(n),{ok:!1,diagnostics:[{severity:"error",code:"CSP002",message:`The runner on this page could not run this code (${n.message}). Try it in VS Code.`,line:1,col:1}]}}},Bl=zr(Ir),Hl=zr(Wl),td=zr(ql);var pa=Object.fromEntries(St.map(e=>[e.id,e])),Jn=e=>e.blocks.filter(t=>["mcq","parsons","exercise"].includes(t.type)).map(t=>t.id);function Nl(e){return St.filter(t=>(t.skills||[]).includes(e))}var Pl=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},Te=(e,t=document)=>t.querySelector(e),ma=(e,t=document)=>[...t.querySelectorAll(e)];function _t(e){return String(e).split(/(`[^`]*`)/g).map(n=>n.startsWith("`")&&n.endsWith("`")&&n.length>1?`<code>${ye(n.slice(1,-1))}</code>`:ye(n).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,"$1<em>$2</em>")).join("")}function hn(e){return String(e??"").replace(/\r\n/g,`
`).split(/\n{2,}/).map(n=>{let s=n.split(`
`);return/^###\s/.test(s[0])?`<h4>${_t(s[0].replace(/^###\s+/,""))}</h4>`+(s.length>1?hn(s.slice(1).join(`
`)):""):/^##\s/.test(s[0])?`<h3>${_t(s[0].replace(/^##\s+/,""))}</h3>`+(s.length>1?hn(s.slice(1).join(`
`)):""):s.every(a=>/^\s*-\s/.test(a))?`<ul>${s.map(a=>`<li>${_t(a.replace(/^\s*-\s+/,""))}</li>`).join("")}</ul>`:s.every(a=>/^\s*\d+\.\s/.test(a))?`<ol>${s.map(a=>`<li>${_t(a.replace(/^\s*\d+\.\s+/,""))}</li>`).join("")}</ol>`:`<p>${s.map(_t).join("<br>")}</p>`}).join("")}function As(e,{label:t="Output"}={}){let n=(e.diagnostics||[]).filter(r=>r.severity==="error"),s=(e.diagnostics||[]).filter(r=>r.severity==="warning"&&r.code!=="CS8321"),a="";return n.length&&(a+=`<div class="term bad" role="status"><div class="term-h">Build failed</div>${n.map(r=>`<div class="diag err" data-line="${r.line}">${ye(ua(r))}</div>`).join("")}</div>`),s.length&&(a+=`<div class="term warnbox"><div class="term-h">${s.length} warning${s.length>1?"s":""}: the program still builds and runs</div>${s.map(r=>`<div class="diag warn" data-line="${r.line}">${ye(ua(r))}</div>`).join("")}</div>`),e.ok&&(a+=`<div class="term" role="status"><div class="term-h">${ye(t)}</div><pre class="out">${ye(e.stdout)||'<span class="muted">(nothing printed)</span>'}</pre>`,e.exception&&(a+=`<pre class="exc">${ye(Dr(e.exception))}</pre>`),e.limit&&(a+='<pre class="exc">Stopped after 5,000,000 steps. A loop that never ends looks like this: check its test, and check that something in the loop changes it.</pre>'),a+="</div>"),a}function nd(e){return`<div class="stepper">
    <div class="st-code" aria-hidden="false"><ol class="st-lines">${e.split(`
`).map((n,s)=>`<li data-l="${s+1}"><span class="st-arrow" aria-hidden="true"></span><span class="st-n">${s+1}</span><code>${Bn(n)||" "}</code></li>`).join("")}</ol></div>
    <div class="st-side">
      <p class="st-note" aria-live="polite"></p>
      <div class="st-ctl"><button class="btn" data-act="first" aria-label="First step">|&lt;</button><button class="btn" data-act="back">Back</button><span class="st-count small muted"></span><button class="btn primary" data-act="next">Next</button></div>
      <div class="st-vars"></div>
      <div class="st-out"><div class="term-h">Output so far</div><pre class="out"></pre></div>
    </div></div>`}function Rl(e,t,n,s={}){e.innerHTML=nd(t);let a=n.pauses,r=0,i=new Map,o=a.map(h=>{let f=i.get(h.line)||0;return i.set(h.line,f+1),f===0&&s[String(h.line)]?s[String(h.line)]:null});function l(){let h=a[r];ma(".st-lines li",e).forEach(d=>d.classList.toggle("cur",+d.dataset.l===h.line));let f=Te(`.st-lines li[data-l="${h.line}"]`,e);if(f){let d=Te(".st-code",e),m=f.offsetTop-d.clientHeight/2;d.scrollTo({top:Math.max(0,m)})}Te(".st-note",e).innerHTML=`<b>Line ${h.line}.</b> ${ye(o[r]||h.note)}${o[r]&&h.note&&!/^Runs this line/.test(h.note)?`<br><span class="small muted">${ye(h.note)}</span>`:""}${h.exception?`<br><span class="bad-t">${ye(Dr(h.exception).split(`
`)[0])}</span>`:""}`,Te(".st-count",e).textContent=`Step ${r+1} of ${a.length}${n.pauseLimit&&r===a.length-1?" (stepping stops here)":""}`,Te(".st-vars",e).innerHTML=h.frames.slice().reverse().map((d,m)=>`<div class="st-frame${m===0?" top":""}"><div class="term-h">${ye(d.name==="Program"?"Program (top level)":d.name)}${m===0&&h.frames.length>1?" \xB7 running now":""}</div>
      ${d.vars.length?`<table class="st-vt"><tbody>${d.vars.map(w=>`<tr><td class="mono">${ye(w.name)}</td><td class="small muted">${ye(w.type)}</td><td class="mono">${ye(w.value)}${w.items?`<div class="st-items">${w.items.map((x,$)=>`<span><i>[${$}]</i> ${ye(x)}</span>`).join("")}</div>`:""}</td></tr>`).join("")}</tbody></table>`:'<p class="small muted">No variables yet.</p>'}</div>`).join(""),Te(".st-out pre",e).textContent=h.stdout||"",Te("[data-act=back]",e).disabled=r===0,Te("[data-act=first]",e).disabled=r===0,Te("[data-act=next]",e).disabled=r===a.length-1}e.addEventListener("click",h=>{let f=h.target.closest("[data-act]")?.dataset.act;f&&(f==="next"&&r<a.length-1&&r++,f==="back"&&r>0&&r--,f==="first"&&(r=0),l())}),e.addEventListener("keydown",h=>{h.key==="ArrowRight"&&r<a.length-1&&(r++,l(),h.preventDefault()),h.key==="ArrowLeft"&&r>0&&(r--,l(),h.preventDefault())}),l()}function Il(e,t){let n=t.book(),s=Object.entries(n).filter(([a])=>pa[a]).sort((a,r)=>(r[1].t||0)-(a[1].t||0))[0];e.className="",e.innerHTML=`
  <section class="hero"><span class="eyebrow">AP Computer Science Principles</span><h1>Learn</h1>
    <p class="muted">Every topic from the fall, from variables to the game loop. Run every example, step through it line by line, and check yourself as you go.</p></section>
  ${s?`<a class="panel resume" href="#learn-${s[0]}"><span class="eyebrow">Pick up where you left off</span><b>${ye(pa[s[0]].number)} ${ye(pa[s[0]].title)}</b></a>`:""}
  ${Wr.map(a=>{let r=St.filter(i=>i.chapter===a.n);return`<section class="panel"><div class="row spread"><h2>${a.n} \xB7 ${ye(a.title)}</h2><span class="small muted">${ye(a.from)}</span></div>
      <ol class="toc">${r.map(i=>{let o=Jn(i),l=n[i.id]||{},h=o.filter(d=>l.a&&l.a[d]).length,f=o.length&&h===o.length;return`<li><a href="#learn-${i.id}"><span class="toc-n">${ye(i.number)}</span><span class="toc-t">${ye(i.title)}<span class="small muted"> \xB7 ${ye(i.from)} \xB7 ${i.minutes} min</span></span>
          <span class="toc-p ${f?"full":""}" title="${h} of ${o.length} activities">${f?"\u2713 done":h?`${h} / ${o.length}`:""}</span></a></li>`}).join("")}</ol></section>`}).join("")}`}function Dl(e,t,n){var A;let s=pa[t];if(!s){e.innerHTML='<section class="panel"><h1>No such section</h1><p><a href="#learn">Back to Learn</a></p></section>';return}let a=n.book(),r=a[A=s.id]||(a[A]={a:{},code:{}});r.a||(r.a={}),r.code||(r.code={}),r.t=Date.now(),n.saveSoon();let i=St.indexOf(s),o=St[i-1],l=St[i+1],h=Wr.find(L=>L.n===s.chapter),f=Jn(s);e.className="book",e.innerHTML=`
    <nav class="crumbs small"><a href="#learn">Learn</a> / <span>${h.n} ${ye(h.title)}</span></nav>
    <header class="sec-head"><span class="eyebrow">${ye(s.from)} \xB7 about ${s.minutes} minutes</span><h1><span class="sec-n">${ye(s.number)}</span> ${ye(s.title)}</h1>
      <div class="sec-prog" id="secprog"></div></header>
    ${s.goals?.length?`<aside class="goals"><b>After this section you can</b><ul>${s.goals.map(L=>`<li>${_t(L)}</li>`).join("")}</ul></aside>`:""}
    <div class="blocks"></div>
    <nav class="sec-nav">${o?`<a class="btn" href="#learn-${o.id}">\u2190 ${ye(o.number)} ${ye(o.title)}</a>`:"<span></span>"}${l?`<a class="btn primary" href="#learn-${l.id}">${ye(l.number)} ${ye(l.title)} \u2192</a>`:'<a class="btn" href="#learn">Back to Learn</a>'}</nav>`;let d=Te(".blocks",e),m=0,w=0,x=()=>{let L=f.filter(g=>r.a[g]).length;Te("#secprog",e).innerHTML=f.length?`<div class="meter ${L===f.length?"good":""}" role="img" aria-label="${L} of ${f.length} activities done"><i style="width:${100*L/f.length}%"></i></div><span class="small muted">${L} of ${f.length} activities${L===f.length?" \xB7 section done":""}</span>`:""},$=(L,g)=>{r.a[L]||(r.a[L]=g||1,f.every(B=>r.a[B])&&(r.done=Date.now()),n.saveSoon(),x())};x();for(let L of s.blocks){let g=document.createElement("div");switch(g.className="blk blk-"+L.type,d.append(g),L.type){case"text":g.innerHTML=hn(L.md);break;case"note":g.innerHTML=`<div class="note ${L.kind==="trap"?"trap":""}"><span class="eyebrow">${L.kind==="trap"?"Trap":"Note"}</span>${hn(L.md)}</div>`;break;case"ap":g.innerHTML=`<div class="note ap"><span class="eyebrow">On the AP exam</span>${hn(L.md)}</div>`;break;case"recipe":g.innerHTML=sd(L);break;case"summary":g.innerHTML=`<div class="summary"><h3>Summary</h3><ul>${L.items.map(B=>`<li>${_t(B)}</li>`).join("")}</ul></div>`;break;case"code":ad(g,L);break;case"step":rd(g,L);break;case"mcq":id(g,L,++m,++w,$,r);break;case"parsons":od(g,L,++m,$,r);break;case"exercise":ld(g,L,++m,$,r,n);break}}}function sd(e){let t=ye(e.template).replace(/\{([A-Za-z][\w -]*)\}/g,'<span class="slot">{$1}</span>');return`<div class="recipe"><span class="eyebrow">The recipe</span><h4>${_t(e.title)}</h4><pre class="code recipe-t"><code>${t}</code></pre>
    <dl>${e.parts.map(n=>`<div><dt><code>${ye(n.slot)}</code></dt><dd>${_t(n.meaning)}</dd></div>`).join("")}</dl></div>`}function ad(e,t,{title:n="Example"}={}){let s=t.stdin!==void 0||/Console\.ReadLine/.test(t.code);e.innerHTML=`<div class="runner">
    <div class="ed-host"></div>
    ${s?`<div class="stdin"><label class="small muted">Input, one line per <code>Console.ReadLine()</code><textarea class="stdin-ta" rows="${Math.max(1,(t.stdin||"").split(`
`).filter(Boolean).length)}" spellcheck="false">${ye((t.stdin||"").replace(/\n$/,""))}</textarea></label></div>`:""}
    <div class="row run-bar"><button class="btn primary" data-act="run">Run</button><button class="btn" data-act="step">Step through</button><button class="btn ghost" data-act="reset">Reset</button></div>
    <div class="run-out"></div><div class="run-step"></div></div>`;let a=Or(Te(".ed-host",e),{code:t.code,label:n}),r=()=>{let h=Te(".stdin-ta",e);return h?h.value+`
`:""},i=Te(".run-out",e),o=Te(".run-step",e),l=()=>ma(".diag",i).forEach(h=>h.addEventListener("click",()=>a.focusLine(+h.dataset.line)));e.addEventListener("click",h=>{let f=h.target.closest("[data-act]")?.dataset.act;if(f)if(f==="run"){o.innerHTML="";let d=Bl(a.value,{stdin:r()});i.innerHTML=As(d),l();let m=(d.diagnostics||[]).find(w=>w.severity==="error")?.line||d.exception?.line;a.mark(m||0,"bad")}else if(f==="step"){let d=Hl(a.value,{stdin:r()});if(!d.ok){i.innerHTML=As(d),l(),o.innerHTML="";return}i.innerHTML="",Rl(o,a.value,d),Te("[data-act=next]",o)?.focus({preventScroll:!0})}else f==="reset"&&(a.value=t.code,i.innerHTML="",o.innerHTML="")})}function rd(e,t){e.innerHTML=`<div class="step-wrap"><div class="row spread"><span class="eyebrow">Step through it</span><span class="small muted">Next and Back, or the arrow keys</span></div>
    ${t.stdin!==void 0?`<p class="small muted">Input: ${ye(t.stdin.replace(/\n$/,"").split(`
`).join(", "))}</p>`:""}<div class="step-host" tabindex="-1"></div></div>`;let n=Hl(t.code,{stdin:t.stdin||""});if(!n.ok){Te(".step-host",e).innerHTML=As(n);return}Rl(Te(".step-host",e),t.code,n,t.notes||{})}function Fr(e,t){return`<div class="act-head"><span class="eyebrow">Activity ${t}</span><span class="chip">${e}</span></div>`}function id(e,t,n,s,a,r){let i=Pl(t.choices.map((h,f)=>f)),o=!!r.a[t.id];e.innerHTML=`<div class="act">${Fr("Check your understanding",n)}
    <div class="q">${hn(t.question)}</div>${t.code?`<pre class="code"><code>${Bn(t.code)}</code></pre>`:""}
    <div class="opts">${i.map((h,f)=>`<button class="opt ${t.mono?"mono":""}" data-k="${h}"><span class="letter">${"ABCDEF"[f]}</span><span class="txt">${ye(t.choices[h])}</span></button>`).join("")}</div>
    <p class="small muted act-foot">${o?"You answered this one already. Try it again if you like.":"Pick one. A wrong pick tells you why, and you can try again."}</p></div>`;let l=0;ma(".opt",e).forEach(h=>h.addEventListener("click",()=>{let f=+h.dataset.k;l++;let d=f===t.answer;h.classList.add(d?"right":"wrong"),h.disabled=!0,Te(".why",h)?.remove(),h.insertAdjacentHTML("beforeend",`<span class="why">${_t(t.why[f])}</span>`),d&&(ma(".opt",e).forEach(m=>{m.disabled=!0}),Te(".act-foot",e).textContent=l===1?"Right the first time.":`Right, on try ${l}.`,a(t.id,l))}))}function od(e,t,n,s,a){let r=Pl([...t.lines.map((l,h)=>({t:l,i:h,real:!0})),...(t.distractors||[]).map((l,h)=>({t:l,i:100+h,real:!1}))]),i=[];e.innerHTML=`<div class="act">${Fr("Mixed-up code",n)}<div class="q">${hn(t.prompt)}</div>
    ${t.distractors?.length?`<p class="small muted">${t.distractors.length===1?"One block is not needed.":`${t.distractors.length} blocks are not needed.`}</p>`:""}
    <div class="parsons"><div><div class="term-h">Blocks</div><ol class="pz pool"></ol></div><div><div class="term-h">Your program</div><ol class="pz ans"></ol></div></div>
    <div class="row"><button class="btn primary" data-act="check">Check</button><button class="btn ghost" data-act="reset">Start over</button></div><div class="pz-out"></div></div>`;let o=()=>{Te(".pool",e).innerHTML=r.filter(l=>!i.includes(l)).map(l=>`<li><button class="pz-b" data-from="pool" data-i="${l.i}" aria-label="Add: ${ye(l.t.trim())}"><code>${Bn(l.t)}</code></button></li>`).join("")||'<li class="small muted">All blocks are in your program.</li>',Te(".ans",e).innerHTML=i.map((l,h)=>`<li><span class="pz-ln">${h+1}</span><code class="pz-c">${Bn(l.t)}</code><span class="pz-tools"><button class="btn ghost" data-mv="up" data-k="${h}" aria-label="Move up" ${h===0?"disabled":""}>\u2191</button><button class="btn ghost" data-mv="down" data-k="${h}" aria-label="Move down" ${h===i.length-1?"disabled":""}>\u2193</button><button class="btn ghost" data-mv="out" data-k="${h}" aria-label="Take out">\u2715</button></span></li>`).join("")||'<li class="small muted">Click a block to add it here.</li>'};o(),e.addEventListener("click",l=>{let h=l.target.closest("[data-from=pool]");if(h){i.push(r.find(m=>m.i===+h.dataset.i)),o();return}let f=l.target.closest("[data-mv]");if(f){let m=+f.dataset.k;f.dataset.mv==="up"&&([i[m-1],i[m]]=[i[m],i[m-1]]),f.dataset.mv==="down"&&([i[m+1],i[m]]=[i[m],i[m+1]]),f.dataset.mv==="out"&&i.splice(m,1),o();return}let d=l.target.closest("[data-act]")?.dataset.act;if(d==="reset"&&(i.length=0,o(),Te(".pz-out",e).innerHTML=""),d==="check"){let m=i.map(g=>g.t).join(`
`),w=Te(".pz-out",e);if(!i.length){w.innerHTML='<p class="small muted">Add blocks first.</p>';return}let x=Bl(m),$=(t.expect?.out??"").replace(/\n+$/,""),A=x.ok&&!x.exception?x.stdout.replace(/\r/g,"").replace(/\n+$/,""):null,L=A!==null&&A.split(`
`).map(g=>g.trimEnd()).join(`
`)===$;w.innerHTML=L?'<div class="feedback ok"><span class="verdict">Right. It prints what it should.</span></div>'+As(x):`<div class="feedback no"><span class="verdict">Not yet. ${x.ok?x.exception?"It crashes.":"It prints something else.":"It does not build."}</span><p class="small">It should print:</p><pre class="out">${ye($)}</pre></div>`+As(x),L&&s(t.id,1)}})}function ld(e,t,n,s,a,r){let i=a.code[t.id],o=0,l=0;e.innerHTML=`<div class="act">${Fr("Coding exercise",n)}<div class="q">${hn(t.prompt)}</div>
    <div class="ed-host"></div>
    <div class="row run-bar"><button class="btn primary" data-act="check">Check</button><button class="btn" data-act="hint">Hint</button><button class="btn ghost" data-act="reset">Start over</button><button class="btn ghost" data-act="sol" hidden>Show a solution</button></div>
    <div class="hints"></div><div class="ex-out"></div><div class="sol"></div></div>`;let h=Or(Te(".ed-host",e),{code:i??t.starter,label:"Exercise code",onChange:d=>{a.code[t.id]=d,r.saveSoon()}}),f=Te("[data-act=hint]",e);t.hints?.length||(f.hidden=!0),e.addEventListener("click",d=>{let m=d.target.closest("[data-act]")?.dataset.act;if(m&&(m==="hint"&&(l<t.hints.length&&(Te(".hints",e).insertAdjacentHTML("beforeend",`<div class="note"><span class="eyebrow">Hint ${l+1}</span>${hn(t.hints[l])}</div>`),l++),l>=t.hints.length&&(f.disabled=!0)),m==="reset"&&(h.value=t.starter,a.code[t.id]=t.starter,r.saveSoon(),Te(".ex-out",e).innerHTML=""),m==="sol"&&(Te(".sol",e).innerHTML=`<div class="note"><span class="eyebrow">One solution</span><pre class="code"><code>${Bn(t.solution)}</code></pre></div>`),m==="check")){o++,o>=2&&(Te("[data-act=sol]",e).hidden=!1);let w=td(h.value,t.given||"",t.tests.map(L=>L.call)),x=Te(".ex-out",e);if(!w.ok){let L=w.diagnostics.filter(z=>z.severity==="error"),g=L.find(z=>z.where!=="code");x.innerHTML=`<div class="term bad"><div class="term-h">Build failed</div>${L.filter(z=>z.where==="code").map(z=>`<div class="diag err">${ye(ua(z))}</div>`).join("")}
          ${g&&!L.some(z=>z.where==="code")?`<div class="diag err">The tests call your function as <code>${ye(t.tests[g.test]?.call||"")}</code>, and that does not build: ${ye(g.code)}: ${ye(g.message)}. Check the function's name, its parameters, and its return type.</div>`:""}</div>`;let B=L.find(z=>z.where==="code");h.mark(B?B.line:0,"bad");return}h.clearMarks();let $=t.tests.map((L,g)=>{let B=w.results[g],z=B.exception?`a crash (${B.exception.type})`:B.printed,_=!B.exception&&B.printed===L.expect;return{t:L,got:z,pass:_}}),A=$.filter(L=>L.pass).length;x.innerHTML=`<div class="tablewrap"><table class="checks"><thead><tr><th>Row</th><th>Test</th><th>Result</th></tr></thead><tbody>
        ${$.map((L,g)=>`<tr><td class="num">${g+1}</td><td class="mono small">${ye(L.t.call)}</td><td>${L.pass?'<span class="chip good">PASS</span>':`should be <code>${ye(L.t.expect)}</code> (yours gives <code>${ye(L.got)}</code>)`}</td></tr>`).join("")}</tbody></table></div>
        <div class="feedback ${A===$.length?"ok":"no"}"><span class="verdict">${A} of ${$.length} rows pass.</span></div>`,A===$.length&&s(t.id,o)}})}var se=(e,t=document)=>t.querySelector(e),qe=(e,t=document)=>[...t.querySelectorAll(e)],S=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ut=e=>X.skills.find(t=>t.id===e)?.name||e,hd=e=>X.skills.find(t=>t.id===e)?.from||"",dd={mcq:"Code reading",output:"Type the output",trace:"Trace table",wr:"Written response",vocab:"Vocabulary",fr:"Free response",frq:"Free response"},zl=(e,t)=>{try{return Zo.renderToString(e,{displayMode:t,output:"mathml",throwOnError:!1})}catch{return S(e)}};function _r(e){return String(e??"").replace(/\\\$/g,"\0").split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map(t=>/^\$\$[\s\S]+\$\$$/.test(t)?zl(t.slice(2,-2),!0):/^\$[^$]+\$$/.test(t)?zl(t.slice(1,-1),!1):S(t).replace(/\n/g,"<br>")).join("").replace(/\u0000/g,"$")}var tt=e=>X.lang==="math"?_r(e):S(e),as=e=>X.typeNames?.[e]||dd[e]||e,un=e=>e.type==="mcq"||e.type==="vocab",ya={dbq:["Document-based question","Write an essay that responds to the question, using at least four of the documents and evidence beyond them. On the exam this is 60 minutes, with a 15-minute reading period."],leq:["Long essay question","Write an essay that responds to the question with a thesis, context, specific evidence, and reasoning. On the exam this is 40 minutes."],scotus:["SCOTUS comparison question","Answer each part in a few sentences, comparing the case described with the required Supreme Court case. On the exam this is about 20 minutes."],argument:["Argument essay","Write an essay with a defensible claim, evidence from at least one of the listed foundational documents and one more piece of evidence, reasoning, and a response to an opposing view. On the exam this is about 25 minutes."]},Kr=e=>(ya[e.kind]||ya.leq)[0],ud=e=>(ya[e.kind]||ya.leq)[1],$n=e=>X.lang==="java"?rs(e):X.lang==="math"?_r(e):S(e),pd=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},$t=e=>Math.round(e*100),Fl={csharp:/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(\d+)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|new|true|false|var|double|char|in|null)\b|\b(List|Console)\b/g,java:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|\b(\d+(?:\.\d+)?)\b|\b(int|boolean|void|return|if|else|for|while|do|new|true|false|double|char|null|public|private|static|final|class|break|continue)\b|\b(String|Math|System|Integer|Double)\b/g};function md(e){let t=new RegExp(Fl[X?.lang]||Fl.csharp),n="",s=0,a;for(;a=t.exec(e);){n+=S(e.slice(s,a.index));let r=a[1]?"co":a[2]?"st":a[3]?"nu":a[4]?"kw":"ty";n+=`<span class="${r}">${S(a[0])}</span>`,s=t.lastIndex}return n+S(e.slice(s))}var it=(e,t)=>(t?`<div class="code-label">${S(t)}</div>`:"")+`<pre class="code"><code>${md(e)}</code></pre>`;function rs(e){let t=n=>S(n).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");return String(e??"").split(/\n{2,}/).map(n=>{let s=n.split(`
`),a=s.filter(i=>!/^\s*- /.test(i)),r=s.filter(i=>/^\s*- /.test(i));return r.length?`${a.length?t(a.join(`
`)).replace(/\n/g,"<br>"):""}</p><ul>${r.map(i=>`<li>${t(i.replace(/^\s*- /,""))}</li>`).join("")}</ul><p>`:t(n).replace(/\n/g,"<br>")}).join("</p><p>")}function Ge(e){return X.lang==="java"?rs(e):X.lang==="math"?_r(e):X.lang!=="csharp"?S(e):S(e).replace(/(\b[A-Za-z_]+\[[^\]]*\]|\b[A-Za-z_]+\.(?:Count|Add|Length)\b(?: - \d)?|\b(?:i|n) (?:&lt;|&lt;=|&gt;|==|!=) [\w.]+|\bi\+\+|\breturn [-\w]+;?|\bint i = \d|\belse if\b|\bList&lt;\w+&gt;|\b[A-Z][a-zA-Z]+\([^)]*\))/g,"<code>$1</code>")}function Re(e){let t=document.createElement("div");t.className="toast",t.textContent=e,t.setAttribute("role","status"),document.body.append(t),setTimeout(()=>t.remove(),3200)}function Nn(e){if(!e)return"never";let t=(Date.now()-e)/1e3;return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} d ago`}var Ql=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Gr=e=>{let[t,n,s]=e.split("-").map(Number);return new Date(t,n-1,s).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"})},ec=()=>dn.filter(e=>(e.courses||[]).includes(ge.id)&&e.date>=Ql()).sort((e,t)=>e.date.localeCompare(t.date)),ba=e=>{let t=new Set(e.topics||[]);return n=>t.has(n.skill)||n.topic!==void 0&&t.has(String(n.topic))};function fd(e){let t={};for(let a of e.forms||[]){let r=/^Topic (\d+\.\d+) Quiz: (.*)$/.exec(a.name);r&&(t[r[1]]=r[2])}let n=[...e.items,...(e.forms||[]).flatMap(a=>a.items)],s=(a,r)=>{let[i,o]=a.split(".").map(Number),[l,h]=r.split(".").map(Number);return i-l||o-h||a.localeCompare(r)};return e.skills.map(a=>({sk:a,topics:[...new Set(n.filter(r=>r.skill===a.id&&r.topic!==void 0).map(r=>String(r.topic)))].sort(s).map(r=>({t:r,name:t[r]||""}))})).filter(a=>n.some(r=>r.skill===a.sk.id))}var tc=e=>(e.topics||[]).map(t=>X.skills.find(n=>n.id===t)?.name||t).join(", ");function va(){let e=new Date;e.setHours(0,0,0,0);let t=m=>{let[w,x,$]=m.split("-").map(Number);return new Date(w,x-1,$)},s=[...ec().map(m=>({name:m.name,date:m.date})),...X.dates||(X.quizDate?[{name:X.quizName||X.title,date:X.quizDate}]:[])].sort((m,w)=>m.date.localeCompare(w.date)).find(m=>t(m.date)>=e);if(!s)return"";let[a,r,i]=s.date.split("-").map(Number),o=new Date(a,r-1,i),l=new Date;l.setHours(0,0,0,0);let h=Math.round((o-l)/864e5),f=o.toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});if(h<0)return"";let d=s.name;return h===0?`${d} is today, ${f}.`:h===1?`${d} is tomorrow, ${f}.`:`${d} is ${f}, in ${h} days.`}var Zr=new URLSearchParams(location.search),es=Zr.has("demo")||!Jl,de,Le=null,He=null,Ie=null,Lt=null,ge=xt[0],X=ge.decks[0],ss=[...new Set(xt.flatMap(e=>e.decks))];Da(ss);var Pt=[],dn=[],Jr=()=>Lt?Lt.admin?xt:xt.filter(e=>(Lt.courses||[]).includes(e.id)):[],Ls=()=>{let e=[...Jr(),...Ie?Ia(Ie).map(Fn):[]];return e.filter((t,n)=>t&&e.indexOf(t)===n)},Ur=()=>!!Ie||!!Lt,Ts=()=>Ie?Ie.id:"t-"+Le.uid,Ca=()=>Ie?.name||Le?.name||(Le?.login?"@"+Le.login:Le?.email||"");function Qr(e,t=!0){let n=Ls().find(s=>s.id===e)||Ls()[0]||xt[0];if(ge=n,X=n.decks[0],ic[X.id]=n.id,t)try{localStorage.setItem("ap-review-course",n.id)}catch{}}var xe=document.getElementById("view"),ke={session:null,mock:null};function It(){var e,t;return He.decks||(He.decks={}),(e=He.decks)[t=X.id]||(e[t]={cards:{},mocks:[]})}async function is(){He.lastActive=Date.now();try{await de.saveProgress(Ts(),He)}catch(e){Re("Not saved. Check your connection, then answer the next one."),console.error(e)}}var jl=null;function gd(){clearTimeout(jl),jl=setTimeout(is,1500)}var wd=2*6e4,yd=10*6e4,nc=15e3,bd=6e4,We={on:!1,pid:null,lastInput:0,lastTick:0,carry:0,lastFlush:0,dirty:!1},sc=()=>We.on&&Ie&&!Lt&&He&&Ts()===We.pid,Aa=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};function vd(e,t){var l,h;We.carry+=e;let n=Math.floor(We.carry/1e3);if(!n||!He)return;We.carry-=n*1e3;let s=He.time||(He.time={days:{},sessions:[]}),a=ge?.id||"",r=(l=s.days)[h=Aa(t)]||(l[h]={s:0,c:{}});r.s+=n,r.c[a]=(r.c[a]||0)+n;let i=s.sessions[s.sessions.length-1];i&&t-i.end<yd&&i.c===a?(i.end=t,i.s+=n):s.sessions.push({start:t-n*1e3,end:t,s:n,c:a}),s.sessions.length>300&&s.sessions.splice(0,s.sessions.length-300);let o=Object.keys(s.days).sort();if(o.length>400)for(let f of o.slice(0,o.length-400))delete s.days[f];We.dirty=!0}function Vl(){let e=Date.now(),t=Math.min(e-We.lastTick,2*nc);if(We.lastTick=e,!sc()){We.dirty=!1,We.carry=0;return}document.visibilityState==="visible"&&e-We.lastInput<wd&&vd(t,e),We.dirty&&e-We.lastFlush>=bd&&(We.lastFlush=e,We.dirty=!1,is())}function kd(){if(We.pid=Ts(),We.carry=0,We.dirty=!1,We.lastInput=We.lastTick=We.lastFlush=Date.now(),We.on)return;We.on=!0;let e=()=>{We.lastInput=Date.now()};for(let n of["pointerdown","keydown","wheel","touchstart","scroll"])addEventListener(n,e,{passive:!0,capture:!0});setInterval(Vl,nc);let t=()=>{Vl(),We.dirty&&sc()&&(We.dirty=!1,We.lastFlush=Date.now(),is())};document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?t():We.lastTick=We.lastInput=Date.now()}),addEventListener("pagehide",t)}function Kt(e,t,n){return Object.entries(e?.time?.days||{}).filter(([s])=>s>=t).reduce((s,[,a])=>s+(n?a.c?.[n]||0:a.s||0),0)}var ts=e=>Aa(Date.now()-e*864e5);function Zt(e){if(!e)return"0 min";let t=Math.round(e/60);return t<1?"under 1 min":t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}var Gl={book:()=>He.book||(He.book={}),saveSoon:gd};function xd(e,t,n={}){let s=It();return s.cards[e.id]=en(s.cards[e.id]||zn(),t,Date.now(),n),is()}var $s=()=>!!Lt,Ul=e=>{let t=(e.name||e.login||e.email||"").trim().toLowerCase(),n=t.split(/\s+/);return n[n.length-1]+" "+t},ac=(e,t)=>Ul(e).localeCompare(Ul(t)),jr=()=>!!Lt?.admin,rc=()=>$s()&&Jr().some(e=>e.decks.includes(X)),Cd=e=>e.subject||e.short.replace(/ \([^)]*\)$/,""),ic={};function Ad(e){if(e.length<2)return"";let t=[...new Set(e.map(a=>a.decks[0]))].map(a=>e.filter(r=>r.decks[0]===a)),n=a=>a.includes(ge)?ge:a.find(r=>r.id===ic[r.decks[0].id])||a[0],s=t.find(a=>a.includes(ge))||[];return`${t.length>1?`<label class="coursepick"><span class="sr">Course</span><select id="coursepick">${t.map(a=>`<option value="${n(a).id}" ${a.includes(ge)?"selected":""}>${S(Cd(a[0]))}</option>`).join("")}</select></label>`:""}
    ${s.length>1?`<label class="coursepick"><span class="sr">Section</span><select id="sectionpick">${s.map(a=>`<option value="${a.id}" ${a===ge?"selected":""}>${S(a.period||a.short)}</option>`).join("")}</select></label>`:""}`}function Yl(){let e=location.hash.slice(1)||"home",t=[["home","Home"],...ge.book?[["learn","Learn"]]:[],["review","Review"],["misses","My misses"],...X.mock?[["mock",X.mock.name]]:[]];$s()&&t.push(["teacher","Class"]),rc()&&t.push(["questions","Questions"]);let n=Le&&Ur()?Ls():[];se("#bar").innerHTML=`<div class="bar-in">
    <a class="mark" href="#home"><span class="tile" aria-hidden="true"></span>AP Review</a>
    ${Ad(n)}
    ${Le&&Ur()?`<nav aria-label="Sections">${t.map(([s,a])=>`<a href="#${s}" ${e===s||s==="learn"&&e.startsWith("learn-")?'aria-current="page"':""}>${a}</a>`).join("")}</nav>`:""}
    ${Le?`<div class="who">${Le.photo?`<img src="${S(Le.photo)}" alt="">`:""}<a href="#account" title="Your account">${S(Ca())}</a><button class="btn ghost small" id="signout">Sign out</button></div>`:""}
  </div>`,se("#signout")?.addEventListener("click",async()=>{await de.signOut(),location.hash=""}),qe("#coursepick, #sectionpick").forEach(s=>s.addEventListener("change",a=>{Qr(a.target.value),ke.session=null,ke.mock=null,ke.focus=null;let r=location.hash.slice(1)||"home";r==="home"||r==="review"||r==="mock"||r==="teacher"||r==="questions"?pn():location.hash="home"})),se("#demoband").hidden=!es}var Xl='<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';function _l(e){let t=e?.code||"";return t==="auth/popup-closed-by-user"||t==="auth/cancelled-popup-request"?null:t==="auth/popup-blocked"?"The sign-in window was blocked. Allow pop-ups for this site and try again.":t==="auth/invalid-credential"||t==="auth/wrong-password"||t==="auth/user-not-found"||t==="auth/invalid-email"?"That email and password do not match. Check both, or use Forgot password.":t==="auth/too-many-requests"?"Too many tries. Wait a few minutes, or use Forgot password.":t==="auth/account-exists-with-different-credential"?"GitHub sign-in is not turned on yet for an email that also has a password. For now, sign in with your school email and password, and tell your teacher.":"Sign-in did not finish: "+(t||e?.message||"unknown error")}function Sd(){xe.className="",xe.innerHTML=`<section class="panel signin enter">
    <span class="eyebrow">Sierra Canyon</span>
    <h1>AP Review</h1>
    <p>Spaced review and mock tests for your AP course. What you get wrong comes back sooner.</p>
    <div class="stack">
      <b>Sign in with GitHub</b>
      ${es?`<button class="btn primary big" data-as="student">${Xl} Try it as a student (GitHub)</button>
        <button class="btn big" data-as="teacher">Try it as the teacher</button>
        <button class="btn ghost" data-as="stranger">Try it as someone not on the class list</button>`:`<button class="btn primary big" id="signin">${Xl} Sign in with GitHub</button>
        <p class="small muted">Computer science courses: use the GitHub account you use for Classroom 50.</p>`}
    </div>
    <form class="stack" id="pwform" autocomplete="on">
      <b>Or sign in with your school email</b>
      <label class="small muted" for="pwemail">School email</label>
      <input type="email" id="pwemail" autocomplete="username" placeholder="first.last@scsstudent.org" required>
      <label class="small muted" for="pwpass">Password</label>
      <input type="password" id="pwpass" autocomplete="current-password" required>
      <div class="row"><button class="btn primary" type="submit">Sign in</button><button class="btn ghost" type="button" id="forgot">Forgot password?</button></div>
      <p class="small muted" id="pwmsg" role="status"></p>
      ${es?`<p class="small muted">Demo: try <code>demo.email@scsstudent.org</code> with the password <code>${Ln}</code>, or the history teacher <code>history.teacher@sierracanyonschool.org</code> with <code>teach-demo-7</code>.</p>`:""}
    </form>
    ${es?'<p class="small muted">Demo mode: there is no real sign-in, and progress is kept in this browser only.</p>':""}
  </section>`,qe("[data-as]").forEach(e=>e.addEventListener("click",()=>de.signInGithub(e.dataset.as))),se("#signin")?.addEventListener("click",async()=>{try{let e=await de.signInGithub();e?.login&&await ri(e)}catch(e){let t=_l(e);t&&Re(t)}}),se("#pwform").addEventListener("submit",async e=>{e.preventDefault();let t=se("#pwmsg");t.textContent="Signing in...";try{await de.signInEmail(se("#pwemail").value,se("#pwpass").value),t.textContent=""}catch(n){t.textContent=_l(n)||""}}),se("#forgot").addEventListener("click",async()=>{let e=se("#pwmsg"),t=se("#pwemail").value.trim();if(!/@/.test(t)){e.textContent="Type your school email above, then press Forgot password again.",se("#pwemail").focus();return}try{await de.sendReset(t)}catch{}e.textContent=`If ${t} has a sign-in here, a link to choose a new password is on its way. Check your school email, including the spam folder.`})}function $d(){xe.className="",xe.innerHTML=Le.provider==="github"?`<section class="panel signin enter">
    <h1>You are not on a class list yet</h1>
    <p>You signed in as <b>@${S(Le.login||"")}</b>. Your teacher has been sent a request to add this account.</p>
    <p class="muted">If this is not the GitHub account you use for Classroom 50, sign out and sign in with that one.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`:`<section class="panel signin enter">
    <h1>You are not on a class list</h1>
    <p>You signed in as <b>${S(Le.email)}</b>, and no course has that email on its list. Ask your teacher to add it.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`,se("#again").addEventListener("click",()=>ri(Le)),se("#so2").addEventListener("click",()=>de.signOut())}function oc(e){return`${e?'<label class="small muted" for="pwcur">Current password</label><input type="password" id="pwcur" autocomplete="current-password" required>':""}
    <label class="small muted" for="pwnew">New password (at least 8 characters)</label><input type="password" id="pwnew" autocomplete="new-password" minlength="8" required>
    <label class="small muted" for="pwnew2">The new password again</label><input type="password" id="pwnew2" autocomplete="new-password" minlength="8" required>`}async function lc(e,t){let n=se(".pwmsg",e),s=se("#pwnew",e).value;if(s.length<8)return n.textContent="Use at least 8 characters.",!1;if(s.trim().toLowerCase()===Ln)return n.textContent=`Choose a password other than ${Ln}: everyone starts with that one.`,!1;if(s!==se("#pwnew2",e).value)return n.textContent="The two new passwords are different. Type them again.",!1;n.textContent="Saving...";try{await de.setPassword(s,t?se("#pwcur",e).value:void 0)}catch(a){return n.textContent=a?.code==="auth/requires-recent-login"?"For safety, sign out, sign in again, and then change it.":a?.code==="auth/invalid-credential"||a?.code==="auth/wrong-password"?"The current password is not right.":"Not saved: "+(a?.code||a?.message),!1}return He.pwSet=!0,await is(),!0}function Ld(){xe.className="",xe.innerHTML=`<section class="panel signin enter">
    <h1>Choose your own password</h1>
    <p>You signed in with the first password everyone starts with. Choose one only you know. You sign in with <b>${S(Le.email)}</b> and this password from now on.</p>
    <form class="stack" id="firstpw">${oc(!1)}<div class="row"><button class="btn primary" type="submit">Save my password</button></div><p class="small muted pwmsg" role="status"></p></form>
  </section>`,se("#firstpw").addEventListener("submit",async e=>{e.preventDefault(),await lc(e.target,!1)&&(Re("Password saved."),pn())})}function Td(){xe.className="",xe.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Your account</span><h1>${S(Ca())}</h1>
    <div class="tablewrap"><table><tbody>
      ${Ie?.email||Le.email?`<tr><td>School email</td><td>${S(Ie?.email||Le.email)}</td></tr>`:""}
      ${Ie&&!Lt?`<tr><td>Time on the site</td><td>${S(Zt(Kt(He,ts(6))))} in the last 7 days, ${S(Zt(Kt(He,"")))} in all. Your teacher sees this too. Only time while you are using the site counts.</td></tr>`:""}
      ${Ie?.ghId||Le.ghId?`<tr><td>GitHub</td><td>${Ie?.login||Le.login?"@"+S(Ie?.login||Le.login):"linked"}</td></tr>`:""}
      <tr><td>Signed in with</td><td>${Le.provider==="github"?"GitHub":"school email and password"}</td></tr>
      ${Ie?`<tr><td>Courses</td><td>${Ia(Ie).map(e=>S(Fn(e)?.name||e)).join(", ")}</td></tr>`:""}
    </tbody></table></div>
    ${Ie?.email&&Ie?.ghId?'<p class="small muted">Either way of signing in opens this same account.</p>':""}
  </section>
  ${Le.provider==="password"?`<section class="panel"><h2>Change your password</h2>
    <form class="stack" id="chpw">${oc(!0)}<div class="row"><button class="btn primary" type="submit">Change password</button><button class="btn ghost" type="button" id="resetme">Forgot the current one?</button></div><p class="small muted pwmsg" role="status"></p></form></section>`:""}`,se("#chpw")?.addEventListener("submit",async e=>{e.preventDefault(),await lc(e.target,!0)&&(e.target.reset(),se(".pwmsg",e.target).textContent="Password changed.")}),se("#resetme")?.addEventListener("click",async()=>{try{await de.sendReset(Le.email)}catch{}se("#chpw .pwmsg").textContent=`A link to choose a new password is on its way to ${Le.email}.`})}function Md(e,t){let n=e?.time;if(!n)return'<section class="panel"><h2>Time on the site</h2><p class="small muted">No time recorded yet. Time is counted from 11/21/2026, while the site is open and in use (idle time is not counted).</p></section>';let s=Array.from({length:14},(l,h)=>{let f=Date.now()-(13-h)*864e5,d=Aa(f);return{t:f,key:d,s:n.days[d]?.c?.[t]||0}}),a=Math.max(1800,...s.map(l=>l.s)),r=(n.sessions||[]).filter(l=>l.c===t).slice(-12).reverse(),i=l=>new Date(l).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),o=l=>new Date(l).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});return`<section class="panel"><h2>Time on the site</h2>
    <p>${Zt(Kt(e,ts(6),t))} in the last 7 days \xB7 ${Zt(Kt(e,ts(29),t))} in the last 30 days \xB7 ${Zt(Kt(e,"",t))} in all</p>
    <div class="timebars" role="img" aria-label="Minutes on the site each day for the last 14 days">${s.map(l=>`<div class="tb" title="${S(o(l.t))}: ${S(Zt(l.s))}"><i><span style="height:${Math.round(l.s/a*100)}%"></span></i><small>${new Date(l.t).getDate()}</small></div>`).join("")}</div>
    ${r.length?`<div class="tablewrap"><table><thead><tr><th>Day</th><th>From</th><th>To</th><th class="num">Active</th></tr></thead><tbody>${r.map(l=>`<tr><td>${S(o(l.start))}</td><td>${S(i(l.start))}</td><td>${S(i(l.end))}</td><td class="num">${S(Zt(l.s))}</td></tr>`).join("")}</tbody></table></div>`:""}
    <p class="small muted">Active time only: the site counts time while it is open and the student has clicked, typed, or scrolled in the last 2 minutes. A session ends after 10 minutes without activity.</p></section>`}function Ed(){xe.className="";let e=It(),t=qa(X,e.cards),n=Wa(X,e.cards),s=Object.values(e.cards).reduce((l,h)=>l+(h.n||0),0),a=e.mocks[e.mocks.length-1],r=e.mocks.reduce((l,h)=>Math.max(l,h.score),-1),i=t.next<1/0?Math.max(1,Math.round((t.next-Date.now())/6e4)):null,o=i===null?"":i<90?`${i} min`:i<2880?`${Math.round(i/60)} h`:`${Math.round(i/1440)} days`;xe.innerHTML=`
  <section class="hero">
    <span class="eyebrow">${S(X.course)}</span>
    <h1>${S(X.title)}</h1>
    ${va()?`<p class="countdown">${S(va())}</p>`:""}
  </section>
  <section class="choices-home">
    <div class="panel mode">
      <span class="eyebrow">Review</span>
      <div class="row"><span class="num">${t.due}</span><span class="muted">due now</span><span class="num">${t.fresh}</span><span class="muted">new</span></div>
      <p class="small muted">${t.due+t.fresh?"Ten at a time. Anything you miss comes back in the same set.":`All caught up. The next card is due in ${S(o)}. Keep going to practice the ones you know least.`}</p>
      <button class="btn primary big" data-focus="">${t.due+t.fresh?"Start review":"Keep going"}</button>
      ${X.focus?`<div class="row small"><span class="muted">Only:</span>${X.focus.map(l=>`<button class="btn ghost small" data-focus="${l.id}">${S(l.name)}</button>`).join("")}</div>`:""}
      ${ec().slice(0,3).map(l=>`<div class="assess"><div><b>${S(l.name)}</b> <span class="small muted">\xB7 ${S(Gr(l.date))} \xB7 ${X.items.filter(ba(l)).length} questions on ${S(tc(l))}</span></div>
        <div class="row small"><button class="btn small" data-focus="a:${S(l.id)}">Review for it</button>${(X.forms||[]).filter(h=>h.items.length&&h.items.every(ba(l))).map(h=>`<button class="btn ghost small" data-startform="${S(h.id)}" title="${S(h.name)}">${S(h.short||h.name)} quiz</button>`).join("")}</div></div>`).join("")}
    </div>
    ${ge.book?`<div class="panel mode">
      <span class="eyebrow">Learn</span>
      <div class="row"><span class="num">${St.filter(l=>{let h=Jn(l),f=(He.book||{})[l.id];return h.length&&f&&h.every(d=>f.a&&f.a[d])}).length}</span><span class="muted">of ${St.length} sections done</span></div>
      <p class="small muted">Variables, if statements, functions, lists, and for loops, with code you can run and step through.</p>
      <a class="btn big" href="#learn">Open the book</a>
    </div>`:""}
    ${X.mock?`<div class="panel mode">
      <span class="eyebrow">${S(X.mock.name)}</span>
      <div class="row"><span class="num">${X.mock.stat?X.mock.stat[0]:X.mock.total}</span><span class="muted">${S(X.mock.stat?X.mock.stat[1]:"points")}</span></div>
      <p class="small muted">${S(X.mock.blurb)}${a?` Last: ${a.score} / ${a.total??X.mock.total}.`:""}</p>
      <a class="btn big" href="#mock">${S(X.mock.cta||`Take a ${X.mock.name.toLowerCase()}`)}</a>
    </div>`:""}
  </section>
  ${Bd(e.cards)}
  <section class="panel">
    <div class="row spread"><h2>Skills</h2><span class="small muted">${s} answered</span></div>
    <div class="skills">
      ${X.skills.filter(l=>n[l.id].total).map(l=>`<div class="skill">
        <div><b>${S(l.name)}</b> <span class="from">${S(l.from)} \xB7 seen ${n[l.id].seen} of ${n[l.id].total}</span></div>
        <div class="meter ${n[l.id].value>=.8?"good":""}" role="img" aria-label="${$t(n[l.id].value)} percent"><i style="width:${$t(n[l.id].value)}%"></i></div>
        <span class="pct">${$t(n[l.id].value)}%</span></div>`).join("")}
    </div>
    <p class="small muted">A skill is full when every item in it has been answered right three times in a row, spaced out over days.</p>
  </section>`,si(),qe("[data-startform]").forEach(l=>l.addEventListener("click",()=>{ke.startForm=l.dataset.startform,ke.mock=null,location.hash==="#mock"?pn():location.hash="mock"})),qe("[data-focus]").forEach(l=>l.addEventListener("click",()=>{ke.focus=l.dataset.focus||null,ke.session=null,location.hash==="#review"?pn():location.hash="review"}))}function Rt(e,t=!0){let n=s=>{let a=s.lead?`<b>${S(s.lead)}</b> `:"";return s.ul?`<div class="sblock">${a?`<p>${a}</p>`:""}<ul>${s.ul.map(r=>`<li>${tt(r)}</li>`).join("")}</ul></div>`:s.svg?`<figure class="graphwrap">${s.svg}${s.caption?`<figcaption class="small muted">${tt(s.caption)}</figcaption>`:""}</figure>`:s.img?`<figure class="imgwrap"><img src="${S(s.img)}" alt="${S(s.alt||"")}" loading="lazy" decoding="async"${s.w&&s.h?` width="${s.w}" height="${s.h}"`:""}>${s.caption?`<figcaption class="small">${tt(s.caption)}</figcaption>`:""}<p class="credit small muted">${S(s.credit||"")}${s.license?` (${S(s.license)})`:""}${s.url?` <a href="${S(s.url)}" target="_blank" rel="noopener">(source)</a>`:""}</p></figure>`:s.cite!==void 0?`<p class="cite small muted">${s.kind==="practice"||s.kind==="map"?S(s.cite):`Source: ${S(s.cite)}${s.url?` <a href="${S(s.url)}" target="_blank" rel="noopener">(text)</a>`:""}`}</p>`:s.pre?`<div class="sblock">${a?`<p>${a}</p>`:""}<pre class="log">${S(s.pre)}</pre></div>`:s.table?`<div class="tablewrap"><table class="srctable"><thead><tr>${s.table.head.map(r=>`<th>${tt(r)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map(i=>`<td>${tt(i)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p>${a}${tt(s.p)}</p>`};return`<details class="sources" ${t?"open":""}><summary>${S(e.label||"Sources")}: ${S(e.name)}</summary>
    <p class="small muted">${tt(e.intro)}</p>
    ${e.sources.map(s=>`<section class="source">${s.title?`<h3>${S(s.title)}</h3>`:""}${s.blocks.map(n).join("")}</section>`).join("")}</details>`}var ei=e=>/^(SAQ|Concept|Quantitative)/.test(e.part)?`<p class="small muted">${S(e.part)}. ${tt(e.lead)}</p><div class="prompt"><b>(${S(e.sub)})</b> ${tt(e.prompt)}</div>`:`<p class="small muted">Part ${S(e.part)}. ${tt(e.lead)}</p><div class="prompt"><b>${S(e.part)} (${S(e.sub)})</b> ${tt(e.prompt)}</div>`,ti=e=>`${e.lead?`<p>${tt(e.lead)}</p>`:""}<div class="prompt">${e.part?`<b>${S(e.part)}</b> `:""}${tt(e.prompt)}</div>`,cc=e=>X.lang==="math"&&X.calcChips!==!1&&(un(e)||e.type==="frq")?`<span class="chip ${e.calc?"accent":""}">${e.calc?"Calculator":"No calculator"}</span>`:"";function Wd(e,t={}){let n=`<div class="row"><span class="chip accent">${S(ut(e.skill))}</span><span class="chip">${S(as(e.type))}</span>${cc(e)}${t.tag?`<span class="chip">${S(t.tag)}</span>`:""}</div>`;return e.type==="frq"?`${n}
      ${e.set?Rt(X.sets[e.set],t.sourcesOpen!==!1):""}
      ${ti(e)}
      <label for="wr-${e.id}" class="small muted">Your work and answer (or work on paper, then score yourself)</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="false"></textarea>`:e.type==="essay"?`${n}
      ${e.set?Rt(X.sets[e.set],t.sourcesOpen!==!1):""}
      <div class="prompt"><b>${Kr(e)}.</b> ${S(e.prompt)}</div>
      <p class="small muted">${ud(e)}</p>
      <label for="wr-${e.id}" class="small muted">Your essay</label>
      <textarea class="wr essay-in" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="code"?`${n}
      <h3 class="ctitle">${S(e.title)}</h3>
      <div class="prompt md"><p>${rs(e.prompt)}</p></div>
      ${e.given?it(e.given):""}
      ${e.sample?`<pre class="log">${S(e.sample)}</pre>`:""}
      <label for="wr-${e.id}" class="small muted">Your code</label>
      <textarea class="wr code-in" id="wr-${e.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>`:e.type==="fr"?`${n}
      ${e.set?Rt(X.sets[e.set],t.sourcesOpen!==!1):""}
      ${ei(e)}
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="wr"?`${n}
      <span class="src">${S(e.source)}</span>
      <p class="small muted">Answer in full sentences, about the code shown. Use the names from the code.</p>
      ${it(e.listI,ka(e,0))}
      ${it(e.listII,ka(e,1))}
      ${e.call?`<p class="small">It is called as <code>${S(e.call)}</code></p>`:""}
      <div class="prompt">${S(e.prompt)}</div>
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:`${n}
    ${e.set&&X.sets?.[e.set]?Rt(X.sets[e.set],t.sourcesOpen!==!1):""}
    ${e.stem?`<p>${Ge(e.stem)}</p>`:""}
    ${e.classes?it(e.classes):""}
    ${e.methods?it(e.methods):""}
    ${e.code?it(e.code):""}
    ${e.log?`<pre class="log">${S(e.log)}</pre>`:""}
    <p><b>${Ge(e.question)}</b></p>`}function hc(e,t,{mode:n="review",onAnswer:s,saved:a,sourcesOpen:r=!0}={}){e.innerHTML=Wd(t,{mode:n,sourcesOpen:r}),e.dataset.item=t.id;let i=document.createElement("div");if(i.className="stack",e.append(i),un(t)){let o=a?.order||pd(t.choices.map((h,f)=>f));i.innerHTML=`<div class="opts" role="group" aria-label="Choices">${o.map((h,f)=>`
      <button class="opt ${t.mono?"mono":""}" data-k="${h}"><span class="letter">${"ABCD"[f]}</span><span class="txt">${$n(t.choices[h])}</span></button>`).join("")}</div>`;let l=qe(".opt",i);a?.choice!==void 0&&l.find(h=>+h.dataset.k===a.choice)?.classList.add("picked"),l.forEach(h=>h.addEventListener("click",()=>{let f=+h.dataset.k;if(n==="mock"){l.forEach(w=>w.classList.toggle("picked",w===h)),s?.({choice:f,order:o,right:f===t.answer});return}l.forEach(w=>{w.disabled=!0});let d=f===t.answer;h.classList.add(d?"right":"wrong");let m=l.find(w=>+w.dataset.k===t.answer);m.classList.add("right");for(let w of new Set([h,m]))w.insertAdjacentHTML("beforeend",`<span class="why">${Ge(t.why[+w.dataset.k])}</span>`);i.insertAdjacentHTML("beforeend",`<div class="feedback ${d?"ok":"no"}"><span class="verdict">${d?"Right.":"Not this time."}</span></div>`),s?.({result:d?1:0,extra:{choice:f}})}));return}if(t.type==="output"){i.innerHTML=`<label class="small muted" for="out-${t.id}">What is printed</label>
      <textarea class="out" id="out-${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`;let o=se("textarea",i);se("#check",i).addEventListener("click",()=>{let l=Ha(o.value),h=Ha(t.answer),f=l===h;o.readOnly=!0,se("#check",i).remove();let d=l.split(`
`),m=h.split(`
`),w=m.findIndex((A,L)=>A!==d[L]),x=w===-1?d.length>m.length?m.length:-1:w,$=(A,L)=>A.map((g,B)=>B===L?`<mark>${S(g)||" "}</mark>`:S(g)).join(`
`);i.insertAdjacentHTML("beforeend",`<div class="feedback ${f?"ok":"no"}">
        <span class="verdict">${f?"Right.":"Not quite. The first line that differs is marked."}</span>
        ${f?"":`<div class="cmp"><div><span class="small muted">You typed</span><pre>${$(d,x)}</pre></div><div><span class="small muted">Printed</span><pre>${$(m,-1)}</pre></div></div>`}
        <p>${Ge(t.why)}</p></div>`),s?.({result:f?1:0,extra:{typed:o.value}})});return}if(t.type==="trace"){let o=new Set(t.given.map(([l,h])=>l+","+h));i.innerHTML=`<div class="tablewrap"><table class="trace"><thead><tr>${t.columns.map(l=>`<th>${S(l)}</th>`).join("")}</tr></thead><tbody>
      ${t.rows.map((l,h)=>`<tr>${l.map((f,d)=>o.has(h+","+d)?`<td class="given">${S(f)}</td>`:`<td><input type="text" id="t-${t.id}-${h}-${d}" data-r="${h}" data-c="${d}" aria-label="${S(t.columns[d])}, row ${h+1}" autocapitalize="off" autocomplete="off" spellcheck="false"></td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`,se("#check",i).addEventListener("click",()=>{let l=!0;qe("input",i).forEach(h=>{let f=t.rows[+h.dataset.r][+h.dataset.c],d=Na(h.value)===Na(f);l&&(l=d),h.classList.add(d?"ok":"no"),h.readOnly=!0,d||(h.title="Answer: "+f)}),se("#check",i).remove(),i.insertAdjacentHTML("beforeend",`<div class="feedback ${l?"ok":"no"}">
        <span class="verdict">${l?"Right.":"Not quite. The red cells are wrong. The right table:"}</span>
        ${l?"":`<div class="tablewrap"><table><thead><tr>${t.columns.map(h=>`<th>${S(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(h=>`<tr>${h.map(f=>`<td class="mono">${S(f)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
        <p>${Ge(t.why)}</p></div>`),s?.({result:l?1:0})});return}if(t.type==="frq"){let o=se("textarea",e);if(a?.text&&(o.value=a.text),n==="mock"){o.addEventListener("input",()=>s?.({text:o.value}));return}i.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',se("#score",i).addEventListener("click",()=>{o.readOnly=!0,se("#score",i).remove(),ga(i,t,(l,h)=>s?.({result:wa(t,l),extra:{wr:{text:o.value.slice(0,4e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="essay"){let o=se("textarea",e);if(a?.text&&(o.value=a.text),n==="mock"){o.addEventListener("input",()=>s?.({text:o.value}));return}i.innerHTML='<div class="row"><button class="btn primary" id="score">Score my essay</button></div>',se("#score",i).addEventListener("click",()=>{o.readOnly=!0,se("#score",i).remove(),ga(i,t,(l,h)=>s?.({result:wa(t,l),extra:{wr:{text:o.value.slice(0,8e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="code"){let o=se("textarea",e);if(o.addEventListener("keydown",l=>{if(l.key==="Tab"){l.preventDefault();let h=o.selectionStart;o.setRangeText("    ",h,o.selectionEnd,"end"),n==="mock"&&s?.({text:o.value})}}),a?.text&&(o.value=a.text),n==="mock"){o.addEventListener("input",()=>s?.({text:o.value}));return}i.innerHTML='<div class="row"><button class="btn primary" id="score">Score my code</button></div>',se("#score",i).addEventListener("click",()=>{o.readOnly=!0,se("#score",i).remove(),ga(i,t,(l,h)=>s?.({result:wa(t,l),extra:{wr:{text:o.value.slice(0,4e3),score:l,levels:h,ts:Date.now()}}}))});return}if(t.type==="fr"){let o=se("textarea",e);if(a?.text&&(o.value=a.text),n==="mock"){o.addEventListener("input",()=>s?.({text:o.value}));return}i.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',se("#score",i).addEventListener("click",()=>{o.readOnly=!0,se("#score",i).remove(),uc(i,t,l=>s?.({result:l,extra:{wr:{text:o.value.slice(0,3e3),score:l,levels:[l],ts:Date.now()}}}))});return}if(t.type==="wr"){let o=se("textarea",e);if(a?.text&&(o.value=a.text),n==="mock"){o.addEventListener("input",()=>s?.({text:o.value}));return}i.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',se("#score",i).addEventListener("click",()=>{o.readOnly=!0,se("#score",i).remove(),mc(i,t,o.value,(l,h)=>s?.({result:l===4?1:l>=2?.5:0,extra:{wr:{text:o.value.slice(0,3e3),score:l,levels:h,ts:Date.now()}}}))})}}function ga(e,t,n,{showModel:s=!0}={}){let a=document.createElement("div");a.className="stack";let r=t.rows.map(l=>({...l,levels:l.levels||["Not earned",l.earns]}));a.innerHTML=`<p><b>${t.type==="essay"?"Score your essay with the AP rubric, one row at a time.":t.type==="frq"?"Score your work with the scoring guidelines, one point at a time.":"Score your code, one row at a time."}</b> ${t.type==="essay"?"Pick the level your essay reaches in each row.":t.type==="frq"?"Give a point only when your work shows exactly what it says, with the supporting work.":"Each row is a point. Give the point only when your code does what the row says."}</p>
    <div class="rubric">${r.map((l,h)=>`<fieldset class="rrow"><legend>${S(l.name)}</legend>
      ${l.levels.map((f,d)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${h}" value="${d}" id="r-${t.id}-${h}-${d}"><span class="pts">${d} pt${d===1?"":"s"}</span><span>${Ge(f)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    ${t.notes?`<p class="small muted">${Ge(t.notes)}</p>`:""}
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let i=se("#savewr",a),o=()=>r.map((l,h)=>{let f=se(`input[name="r-${t.id}-${h}"]:checked`,a);return f?+f.value:null});a.addEventListener("change",()=>{i.disabled=o().some(l=>l===null)}),i.addEventListener("click",()=>{let l=o(),h=l.reduce((f,d)=>f+d,0);qe("input",a).forEach(f=>{f.disabled=!0}),i.remove(),s&&a.insertAdjacentHTML("beforeend",dc(t,h)),n(h,l)})}function dc(e,t){let n=ot(e),s=`<div class="feedback ${t===n?"ok":t*2>=n?"part":"no"}"><span class="verdict">${t} / ${n}.</span></div>`;return e.type==="frq"?`${s}
    <div class="stack"><b>A full-credit solution</b><div class="model">${tt(e.solution)}</div></div>`:e.type==="essay"?`${s}
    <div class="stack"><b>A strong response</b><div class="model">${S(e.model)}</div></div>
    ${e.docs?.length?`<div class="stack"><b>What each document offers</b><ul class="small">${e.docs.map(a=>`<li>${S(a)}</li>`).join("")}</ul></div>`:""}
    ${e.evidence?.length?`<div class="stack"><b>Evidence a strong essay could use</b><ul class="small">${e.evidence.map(a=>`<li>${S(a)}</li>`).join("")}</ul></div>`:""}`:`${s}
    <div class="stack"><b>A full-credit solution</b>${it(e.solution)}</div>`}function uc(e,t,n,{showExamples:s=!0}={}){let a=document.createElement("div");a.className="stack",a.innerHTML=`<p><b>Score your answer.</b> One point, all or nothing, the way the AP exam scores it.</p>
    <div class="guide"><p><b>Earns the point:</b> ${S(t.earns)}</p>
      <div class="cols2"><div><b class="small">Answers that earn the point</b><ul>${t.yes.map(i=>`<li>${S(i)}</li>`).join("")}</ul></div>
      <div><b class="small">Answers that do not</b><ul>${t.no.map(i=>`<li>${S(i)}</li>`).join("")}</ul></div></div></div>
    <fieldset class="rrow"><legend>Your answer</legend>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="1" id="f-${t.id}-1"><span class="pts">1 pt</span><span>earns the point</span></label>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="0" id="f-${t.id}-0"><span class="pts">0 pts</span><span>does not earn it</span></label>
    </fieldset>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let r=se("#savewr",a);a.addEventListener("change",()=>{r.disabled=!se(`input[name="f-${t.id}"]:checked`,a)}),r.addEventListener("click",()=>{let i=+se(`input[name="f-${t.id}"]:checked`,a).value;qe("input",a).forEach(o=>{o.disabled=!0}),r.remove(),s&&a.insertAdjacentHTML("beforeend",pc(t,i)),n(i)})}function pc(e,t){return`<div class="feedback ${t?"ok":"no"}"><span class="verdict">${t} / 1.</span></div>
    <div class="stack"><b>An answer that earns the point</b><div class="model">${S(e.example)}</div></div>
    <div class="stack"><b>An answer that does not</b><div class="model weak">${S(e.notExample)}</div></div>`}var ka=(e,t)=>e.labels?.[t]||["List (i)","List (ii)"][t];function mc(e,t,n,s,{showModel:a=!0}={}){let r=document.createElement("div");r.className="stack",r.innerHTML=`<p><b>Score your answer against the quiz's rubric rows.</b> Read your answer, then pick the level it reaches in each row.</p>
    <div class="rubric">${t.rows.map((l,h)=>`<fieldset class="rrow"><legend>${S(l.name)}</legend>
      ${l.levels.map((f,d)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${h}" value="${d}" id="r-${t.id}-${h}-${d}"><span class="pts">${d} pt${d===1?"":"s"}</span><span>${Ge(f)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    <p class="small muted">${S(t.note)}</p>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(r);let i=se("#savewr",r),o=()=>t.rows.map((l,h)=>{let f=se(`input[name="r-${t.id}-${h}"]:checked`,r);return f?+f.value:null});r.addEventListener("change",()=>{i.disabled=o().some(l=>l===null)}),i.addEventListener("click",()=>{let l=o(),h=l.reduce((d,m)=>d+m,0);qe("input",r).forEach(d=>{d.disabled=!0}),i.remove();let f=l.every(d=>d===2);a&&r.insertAdjacentHTML("beforeend",fc(t,h,f)),s(h,l)})}function fc(e,t,n){return`<div class="feedback ${t===4?"ok":t>=2?"part":"no"}">
    <span class="verdict">${t} / 4. ${n?"Both halves are there, so the exam would give the point.":"On the exam this earns no point: the exam gives its one point only when both halves are there."}</span></div>
    <div class="stack"><b>A model answer</b><div class="model">${S(e.model)}</div></div>
    ${e.facts?`<p class="small"><b>From a run of the code:</b> ${Ge(e.facts)}</p>`:""}
    ${e.factsTable?`<div class="stack"><b>Changes that build and run, and what they print</b><div class="tablewrap"><table><thead><tr><th>Change</th><th>What comes out</th></tr></thead><tbody>${e.factsTable.map(([s,a])=>`<tr><td class="mono">${S(s)}</td><td>${Ge(a)}</td></tr>`).join("")}</tbody></table></div></div>`:""}`}var Sa=()=>[...X.items,...(X.forms||[]).flatMap(e=>e.items)];function qd(e){let t=(X.forms||[]).find(n=>n.items.includes(e));return t?t.name:"Review"}function Rn(e){return Sa().filter(t=>e[t.id]?.n&&e[t.id].last!==null&&e[t.id].last<1).sort((t,n)=>e[n.id].ts-e[t.id].ts)}function gc(e){var n;let t={};for(let s of Sa()){let a=e[s.id];if(!a?.n)continue;let r=t[n=s.skill]||(t[n]={skill:s.skill,n:0,c:0,seen:0,missed:0});r.n+=a.n,r.c+=a.c,r.seen++,a.last!==null&&a.last<1&&r.missed++}return Object.values(t).map(s=>({...s,acc:s.c/s.n})).sort((s,a)=>a.missed/a.seen-s.missed/s.seen||s.acc-a.acc)}var ni=e=>{let t=e.type==="essay"?e.prompt:e.type==="code"?e.title:e.type==="fr"?`${e.part} (${e.sub}) ${e.prompt}`:e.type==="frq"?`${e.part||""} ${e.prompt}`:e.type==="wr"?e.prompt:e.type==="vocab"?e.stem:(e.stem&&!/^Consider the following/.test(e.stem)?e.stem+" ":"")+(e.question||""),n=String(t).replace(/`/g,"").replace(/\*\*/g,"");if(n.length<=110)return n;let s=107;if((n.slice(0,s).match(/(^|[^\\])\$/g)||[]).length%2){let a=n.indexOf("$",s);s=a<0?n.length:a+1}return n.slice(0,s)+(s<n.length?"...":"")};function Bd(e){let t=Rn(e),n=gc(e).filter(s=>s.missed).slice(0,3);return t.length?`<section class="panel">
    <div class="row spread"><h2>My misses</h2><a class="btn" href="#misses">See them all</a></div>
    <p>${t.length} ${t.length===1?"question":"questions"} to answer again${n.length?`. Most missed: ${n.map(s=>`<b>${S(ut(s.skill))}</b>`).join(", ")}`:""}.</p>
    <div class="row"><button class="btn primary" data-drill="misses">Practice my misses</button></div>
  </section>`:""}function $a(e,t,n){if(!e.length){Re("Nothing to practice there yet.");return}ke.session={queue:e.slice(0,10).map(s=>({it:s,again:!1})),i:0,marks:[],extra:!1,requeued:{},focus:t,again:n},location.hash==="#review"?La():location.hash="review"}function wc(){$a(Rn(It().cards),"My misses",wc)}function yc(e){let t=It().cards,n=Rn(t).filter(a=>a.skill===e),s=Qt(X).filter(a=>a.skill===e&&!n.includes(a)).sort((a,r)=>(t[a.id]?.n?t[a.id].b:.5)-(t[r.id]?.n?t[r.id].b:.5)||(t[a.id]?.ts||0)-(t[r.id]?.ts||0));$a([...n,...s.filter(a=>!["wr","fr","code","essay","frq"].includes(a.type)),...s.filter(a=>["wr","fr","code","essay","frq"].includes(a.type)).slice(0,1)],ut(e),()=>yc(e))}function bc(e,t){let n=It().cards,s=new Date().toISOString().slice(0,10),a=d=>!["wr","fr","code","essay","frq"].includes(d.type),r=Qt(X).filter(d=>d.topic===e&&a(d)),i=r.filter(d=>n[d.id]?.n&&n[d.id].last!==null&&n[d.id].last<1),o=(X.forms||[]).filter(d=>d.id!==t&&(d.date||"")<s).flatMap(d=>d.items).filter(d=>d.topic===e&&a(d)),l=new Set,h=[...i,...r,...o].filter(d=>!l.has(d.id)&&l.add(d.id)),f=X.guide[e];$a(h.slice(0,10),`Topic ${e}: ${f?f.name:""}`,()=>bc(e,t))}function Hd(e,t,n,s=[]){if(!X.guide)return"";let a=new Map;for(let m of t){if(!m.topic||!X.guide[m.topic])continue;let w=a.get(m.topic)||{n:0,ok:0,rows:[]};w.n++,n.answers[m.id]?.choice===m.answer&&w.ok++,a.set(m.topic,w)}for(let m of s){if(!m.topic||!X.guide[m.topic]||!m.rows)continue;let w=a.get(m.topic)||{n:0,ok:0,rows:[]},x=n.wr[m.id]?.levels||[];m.rows.forEach(($,A)=>{w.n++,x[A]?w.ok++:w.rows.push($.name)}),a.set(m.topic,w)}if(!a.size)return"";let r=m=>m.split(".").map(Number),i=[...a.entries()].sort((m,w)=>m[1].ok/m[1].n-w[1].ok/w[1].n||r(m[0])[0]-r(w[0])[0]||r(m[0])[1]-r(w[0])[1]),o=i.filter(([,m])=>m.ok<m.n),l=i.filter(([,m])=>m.ok===m.n),h=new Date().toISOString().slice(0,10),f=m=>!["wr","fr","code","essay","frq"].includes(m.type),d=m=>Qt(X).filter(w=>w.topic===m&&f(w)).length+(X.forms||[]).filter(w=>w.id!==e&&(w.date||"")<h).flatMap(w=>w.items).filter(w=>w.topic===m&&f(w)).length;return`<div class="stack focusreport"><b>What to focus on</b>
    ${o.length?`<p class="small muted">Topics from this quiz where points were lost, the weakest first (a free-response row is a point). Read the CSAwesome lesson, then practice the topic here until it feels easy.</p>
    <div class="tablewrap"><table><thead><tr><th>Topic</th><th class="num">Earned</th><th>CSAwesome</th><th>On this site</th></tr></thead><tbody>${o.map(([m,w])=>{let x=X.guide[m],$=d(m);return`<tr><td><b>${S(m)}</b> ${S(x.name)}${w.rows.length?`<br><span class="small muted">Free-response rows missed: ${w.rows.map(S).join("; ")}</span>`:""}</td><td class="num">${w.ok} of ${w.n}</td><td><a href="${S(x.url)}" target="_blank" rel="noopener">Read ${S(m)}</a></td><td>${$?`<button class="btn small primary" data-drill="topic:${S(m)}|${S(e||"")}">Practice ${S(m)} (${Math.min($,10)})</button>`:`<button class="btn small" data-drill="skill:${S(X.items.find(A=>A.topic===m)?.skill||t.find(A=>A.topic===m).skill)}">Practice the skill</button>`}</td></tr>`}).join("")}</tbody></table></div>`:"<p>Every point on this quiz was earned.</p>"}
    ${l.length?`<p class="small"><b>Solid:</b> ${l.map(([m])=>`${S(m)} ${S(X.guide[m].name)}`).join(" \xB7 ")}</p>`:""}
  </div>`}function si(e=xe){qe("[data-drill]",e).forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.drill;if(n==="misses")wc();else if(n.startsWith("skill:"))yc(n.slice(6));else if(n.startsWith("topic:"))bc(...n.slice(6).split("|"));else if(n.startsWith("mock:")){let s=n.slice(5).split(",");$a(Sa().filter(a=>s.includes(a.id)),"Missed on the mock",null)}}))}function Nd(){var a;xe.className="";let e=It().cards,t=Rn(e),n=gc(e),s={};for(let r of t)(s[a=r.skill]||(s[a]=[])).push(r);xe.innerHTML=`
  <section class="hero"><span class="eyebrow">${S(X.course)}</span><h1>My misses</h1>
    <p class="muted">Everything you answered wrong the last time you saw it, in review and on mocks. Answer it right and it leaves this list.</p></section>
  ${n.length?`<section class="panel">
    <h2>Skills, weakest first</h2>
    <p class="small muted">Right is the share of all your answers in the skill. Missed now is how many of its questions you got wrong the last time.</p>
    <div class="tablewrap"><table><thead><tr><th>Skill</th><th class="num">Right</th><th class="num">Missed now</th><th></th></tr></thead><tbody>
      ${n.map(r=>`<tr><td><b>${S(ut(r.skill))}</b> <span class="small muted">${S(hd(r.skill))}</span></td>
        <td class="num"><span class="heat ${r.acc<.5?"h0":r.acc<.8?"h1":"h2"}">${$t(r.acc)}%</span></td>
        <td class="num">${r.missed} of ${r.seen}</td>
        <td class="num"><button class="btn ${r.missed?"primary":""} small" data-drill="skill:${S(r.skill)}">Practice</button></td></tr>`).join("")}
    </tbody></table></div></section>`:'<section class="panel"><p>Nothing answered yet. Start a review set or a mock, and anything you miss shows up here.</p><a class="btn primary" href="#review">Start review</a></section>'}
  ${t.length?`<section class="panel">
    <div class="row spread"><h2>To answer again (${t.length})</h2><button class="btn primary" data-drill="misses">Practice my misses</button></div>
    <p class="small muted">Ten at a time, most recent first. A skill's Practice button starts with its misses, then the questions in that skill you know least.</p>
    ${Object.entries(s).map(([r,i])=>`<h3>${S(ut(r))}</h3><ul class="list-plain misses">${i.map(o=>{let l=e[o.id],h=l.n-Math.round(l.c);return`<li><span class="chip">${S(as(o.type))}</span> <span>${tt(ni(o))}</span>${o.code?` <code class="small">${S(o.code.split(`
`)[0].slice(0,60))}</code>`:""}<br><span class="small muted">${S(qd(o))} \xB7 missed ${h} of ${l.n} \xB7 ${Nn(l.ts)}</span></li>`}).join("")}</ul>`).join("")}
  </section>`:n.length?'<section class="panel"><p><b>No misses right now.</b> Every question you have answered, you got right the last time.</p></section>':""}`,si()}function vc(){let e=It(),t=ke.focus?.startsWith("a:")?dn.find(a=>a.id===ke.focus.slice(2)):null,n=t?{name:"Review for "+t.name,filter:ba(t)}:X.focus?.find(a=>a.id===ke.focus),s=ci(X,e.cards,n?{types:n.types,skills:n.skills,filter:n.filter,size:n.size||10,longCap:n.size||2}:{mix:X.mix||null});ke.session={queue:s.items.map(a=>({it:a,again:!1})),i:0,marks:[],extra:s.extra,requeued:{},focus:n?.name||""},La()}function La(){xe.className="";let e=ke.session;if(!e)return vc();if(e.i>=e.queue.length)return Pd();let{it:t,again:n}=e.queue[e.i];xe.innerHTML=`
    <div class="progress" aria-label="Item ${e.i+1} of ${e.queue.length}">${e.queue.map((s,a)=>`<span class="${a<e.i?e.marks[a]===1?"ok":e.marks[a]===0?"no":"done":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.focus?S(e.focus)+" \xB7 ":""}${e.i+1} of ${e.queue.length}${n?" \xB7 back again":""}${e.extra?" \xB7 extra practice":""}</span><a href="#home">Stop</a></div>
    <section class="panel enter" id="card"></section>
    <div class="row" id="nextrow" hidden><button class="btn primary big" id="next">Next</button></div>`,hc(se("#card"),t,{mode:"review",onAnswer:async({result:s,extra:a})=>{if(e.marks[e.i]=s,s===0&&!e.requeued[t.id]&&(e.requeued[t.id]=1,e.queue.splice(Math.min(e.i+4,e.queue.length),0,{it:t,again:!0})),se("#nextrow").hidden=!1,s<1&&ge.book){let r=Nl(t.skill);r.length&&se("#card").insertAdjacentHTML("beforeend",`<p class="small">Read it again: ${r.map(i=>`<a href="#learn-${i.id}">${S(i.number)} ${S(i.title)}</a>`).join(" \xB7 ")}</p>`)}se("#next").focus({preventScroll:!0}),await xd(t,s,a)}}),se("#next").addEventListener("click",()=>{e.i++,La(),window.scrollTo(0,0)})}function Pd(){let e=ke.session,t=e.queue.map((a,r)=>({q:a,m:e.marks[r]})).filter(a=>!a.q.again),n=t.filter(a=>a.m===1).length,s=qa(X,It().cards);xe.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Set done</span>
    <div class="row"><span class="scorebig">${n} / ${t.length}</span><span class="muted">right the first time</span></div>
    <ul class="list-plain">${t.map(a=>`<li class="row"><span class="chip ${a.m===1?"good":a.m===.5?"warn":"bad"}">${a.m===1?"right":a.m===.5?"partly":"missed"}</span><span>${S(ut(a.q.it.skill))} \xB7 ${S(as(a.q.it.type))}</span></li>`).join("")}</ul>
    <p class="muted">${s.due+s.fresh?`${s.due} due and ${s.fresh} new still waiting.`:"Nothing is due right now."}</p>
    <div class="row">${e.again===null?'<a class="btn primary big" href="#misses">My misses</a>':`<button class="btn primary big" id="more">Another set${e.focus?`: ${S(e.focus.toLowerCase())}`:""}</button>`}<a class="btn big" href="#home">Home</a></div>
  </section>`,se("#more")?.addEventListener("click",()=>{ke.session=null,e.again?e.again():vc()})}function Rd(e){let t=new Date;t.setHours(0,0,0,0);let n=[],s=d=>{if(!d)return null;let[m,w,x]=d.split("-").map(Number);return new Date(m,w-1,x)};for(let d of X.forms){let m=n.find(w=>w.name===(d.group||e.title));m||n.push(m={name:d.group||e.title,date:d.date,past:d.past,forms:[],dates:[]}),m.forms.push(d),d.date&&m.dates.push(d.date)}for(let d of n)if(d.dates.length){let m=[...d.dates].sort();d.date=m.find(w=>s(w)>=t)||m[m.length-1]}let a=d=>s(d).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"}),r=d=>{let m=It().mocks.filter($=>$.form===d.id),w=m.reduce(($,A)=>Math.max($,A.score),-1),x=d.total??e.total;return`<div class="formrow"><div><b>${S(d.name)}</b> <span class="small muted">\xB7 ${x} points</span><br><span class="small muted">${m.length?`Taken ${m.length===1?"once":m.length+" times"} \xB7 best ${w} / ${x}`:"Not taken yet"}</span></div>
      <button class="btn ${m.length?"":"primary"}" data-form="${d.id}">${m.length?"Take it again":"Start"}</button></div>`},i=d=>`<div class="fgroup"><h3>${S(d.name)}${d.date?` <span class="small muted">\xB7 ${a(d.date)}</span>`:""}</h3><div class="forms">${d.forms.map(r).join("")}</div></div>`,o=d=>d.past||d.date&&s(d.date)<t,l=n.some(d=>d.date||d.past),h=l?[...n.filter(d=>d.date&&!o(d)).sort((d,m)=>d.date.localeCompare(m.date)),...n.filter(d=>!d.date&&!o(d))]:n,f=l?[...n.filter(d=>d.date&&o(d)).reverse(),...n.filter(d=>!d.date&&d.past)]:[];return`${h.length?`${l&&f.length?"<h2>Coming up</h2>":""}${h.map(i).join("")}`:""}
    ${f.length?`<details class="pastforms"${h.length?"":" open"}><summary><b>Earlier this year</b> <span class="small muted">(${f.length} assessments, for review before the midterm and the AP exam)</span></summary>${f.map(i).join("")}</details>`:""}
    <p class="small muted">A second try at the same form shows what you remember, not what you can do cold. Take the ones you have not taken first.</p>`}var Ms=()=>X.mock.partB.kind==="fr",et=(e,t)=>t.wr[e.id]?.score||0,xa=e=>X.forms?.find(t=>t.id===e),ns=(e,t)=>X.mock.sections?.[e.type+(e.calc?"-calc":"")]||X.mock.sections?.[e.type]||(t?"Part B":"Part A"),Id=e=>`${e} point${e===1?"":"s"}`;function Dd(e,t){var o;let n=2166136261;for(let l of e)n=Math.imul(n^l.charCodeAt(0),16777619);let s=()=>(n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),n^=n>>>16,(n>>>0)/4294967296),a=l=>{for(let h=l.length-1;h>0;h--){let f=Math.floor(s()*(h+1));[l[h],l[f]]=[l[f],l[h]]}return l},r={},i={};for(let l of t)un(l)&&l.choices.length>1&&(i[o=l.choices.length]||(i[o]=[])).push(l);for(let[l,h]of Object.entries(i)){let f;for(let d=0;d<50;d++){for(f=[];f.length<h.length;)f.push(...a([...Array(+l).keys()]));if(f=a(f.slice(0,h.length)),!f.some((m,w)=>w>1&&m===f[w-1]&&m===f[w-2]))break}h.forEach((d,m)=>{let w=a(d.choices.map((x,$)=>$).filter(x=>x!==d.answer));w.splice(f[m],0,d.answer),r[d.id]={order:w}})}return r}function ai(e){let t=hi(X,It().cards,Math.random,e),n=[...t.partA,...t.partB];ke.mock={deck:X.id,form:e||null,items:n,partA:t.partA.length,i:0,answers:e?Dd(e,n):{},start:Date.now(),phase:"take"},Pn()}function Pn(){xe.className="";let e=ke.mock,t=X.mock;if(!e||e.deck!==X.id){ke.mock=null,xe.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${S(t.name)}</span><h1>${S(t.title)}</h1>
      ${t.intro.map(([r,i])=>`<p class="${r?"":"muted"}">${r?`<b>${S(r)}</b> `:""}${S(i)}</p>`).join("")}
      ${X.forms?`${Rd(t)}<div class="row"><a class="btn big" href="#home">Not now</a></div>`:'<div class="row"><button class="btn primary big" data-form="">Start</button><a class="btn big" href="#home">Not now</a></div>'}</section>`,qe("[data-form]").forEach(r=>r.addEventListener("click",()=>ai(r.dataset.form||null)));return}if(e.phase==="score")return kc();if(e.phase==="done")return zd();let n=e.items[e.i],s=e.i>=e.partA,a=Id(s?Ms()?1:["code","essay","fr","frq"].includes(n.type)?ot(n):t.partB.points:t.partA.points);if(xe.className=s&&(Ms()||n.set)?"wide":"",xe.innerHTML=`
    <div class="progress">${e.items.map((r,i)=>`<span class="${e.answers[r.id]&&(e.answers[r.id].choice!==void 0||e.answers[r.id].text)?"done":""} ${i===e.i?"here":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.form?S(xa(e.form).name)+" \xB7 ":""}${S(ns(n,s))} \xB7 ${e.i+1} of ${e.items.length} \xB7 ${a}</span><span id="clock"></span></div>
    <section class="panel enter" id="card"></section>
    <div class="row spread"><button class="btn" id="prev" ${e.i===0?"disabled":""}>Back</button>
      ${e.i<e.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="finish">Finish and score</button>'}</div>`,hc(se("#card"),n,{mode:"mock",saved:e.answers[n.id],sourcesOpen:!ke.sourcesClosed,onAnswer:r=>{e.answers[n.id]={...e.answers[n.id],...r}}}),se("#card details.sources")?.addEventListener("toggle",r=>{ke.sourcesClosed=!r.target.open}),un(n)&&!e.answers[n.id]&&(e.answers[n.id]={}),t.clock){let r=()=>{let i=Math.floor((Date.now()-e.start)/1e3),o=se("#clock");o&&(o.textContent=`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")} of ${t.clock}`)};r(),clearInterval(ke.clock),ke.clock=setInterval(r,1e3)}se("#prev").addEventListener("click",()=>{e.i--,Pn()}),se("#next")?.addEventListener("click",()=>{e.i++,Pn(),window.scrollTo(0,0)}),se("#finish")?.addEventListener("click",()=>{let r=e.items.filter(i=>un(i)?e.answers[i.id]?.choice===void 0:!e.answers[i.id]?.text?.trim()).length;if(r&&!ke.confirmBlank){ke.confirmBlank=!0,Re(`${r} left blank. Press Finish again to score anyway.`);return}if(ke.confirmBlank=!1,clearInterval(ke.clock),e.minutes=Math.round((Date.now()-e.start)/6e4),e.phase="score",e.wi=0,e.wr={},e.items.length===e.partA){xc();return}Pn(),window.scrollTo(0,0)})}function kc(){let e=ke.mock,t=e.items.slice(e.partA),n=t[e.wi];xe.className=Ms()||n.set?"wide":"",xe.innerHTML=`<div class="row spread small muted"><span>Scoring ${X.mock.sections?"your written answers":"Part B"} \xB7 ${e.wi+1} of ${t.length} \xB7 ${S(ns(n,!0))}</span></div>
    <section class="panel enter" id="card"></section>`;let s=se("#card"),a=`<div class="stack"><b>Your answer</b><div class="your">${S(e.answers[n.id]?.text||"(blank)")}</div></div>`,r=`<div class="stack"><b>Your code</b><pre class="code"><code>${S(e.answers[n.id]?.text||"(blank)")}</code></pre></div>`;s.innerHTML=n.type==="code"?`<div class="row"><span class="chip accent">${S(ut(n.skill))}</span></div><h3 class="ctitle">${S(n.title)}</h3><details class="sources"><summary>The task</summary><div class="md"><p>${rs(n.prompt)}</p></div>${n.given?it(n.given):""}</details>${r}`:n.type==="fr"?`<div class="row"><span class="chip accent">${S(ut(n.skill))}</span></div>${n.set?Rt(X.sets[n.set],!1):""}${ei(n)}${a}`:n.type==="frq"?`<div class="row"><span class="chip accent">${S(ut(n.skill))}</span>${cc(n)}</div>${n.set?Rt(X.sets[n.set],!1):""}${ti(n)}${a}`:n.type==="essay"?`<div class="row"><span class="chip accent">${S(ut(n.skill))}</span></div>${n.set?Rt(X.sets[n.set],!1):""}<div class="prompt"><b>${Kr(n)}.</b> ${S(n.prompt)}</div><div class="stack"><b>Your essay</b><div class="your">${S(e.answers[n.id]?.text||"(blank)")}</div></div>`:`<div class="row"><span class="chip accent">${S(ut(n.skill))}</span><span class="src">${S(n.source)}</span></div>
    ${it(n.listII,ka(n,1))}<div class="prompt">${S(n.prompt)}</div>${a}`;let i=document.createElement("div");i.className="stack",s.append(i);let o=(l,h)=>{e.wr[n.id]={score:l,levels:h||[l]},i.insertAdjacentHTML("beforeend",`<div class="row"><button class="btn primary big" id="nextwr">${e.wi<t.length-1?"Next":"See my score"}</button></div>`),se("#nextwr").addEventListener("click",async()=>{if(e.wi<t.length-1){e.wi++,kc(),window.scrollTo(0,0);return}await xc(),window.scrollTo(0,0)}),se("#nextwr").focus({preventScroll:!0})};n.type==="code"||n.type==="essay"||n.type==="frq"?ga(i,n,o,{showModel:!1}):n.type==="fr"?uc(i,n,l=>o(l),{showExamples:!1}):mc(i,n,e.answers[n.id]?.text||"",o,{showModel:!1})}var wa=(e,t)=>{if(e.type==="fr")return t;let n=e.type==="wr"?4:ot(e);return t===n?1:t*2>=n?.5:0};async function xc(){let e=ke.mock,t=e.items.slice(0,e.partA),n=e.items.slice(e.partA),s=t.reduce((h,f)=>h+(e.answers[f.id]?.choice===f.answer?X.mock.partA.points:0),0),a=di(X,n.map(h=>et(h,e)),n);e.score=s+a,e.a=s,e.b=a;let r=It(),i=Date.now();for(let h of t){let f=e.answers[h.id]?.choice;r.cards[h.id]=en(r.cards[h.id]||zn(),f===h.answer?1:0,i,{choice:f??-1})}for(let h of n){let f=et(h,e);r.cards[h.id]=en(r.cards[h.id]||zn(),wa(h,f),i,{wr:{text:(e.answers[h.id]?.text||"").slice(0,3e3),score:f,levels:e.wr[h.id]?.levels,ts:i}})}let o=xa(e.form)?.total??t.length*X.mock.partA.points+Ba(X,n),l=Object.fromEntries(e.items.map((h,f)=>[h.id,f<e.partA?e.answers[h.id]?.choice??-1:et(h,e)]));r.mocks.push({ts:i,score:e.score,total:o,a:s,b:a,minutes:e.minutes,form:e.form,items:e.items.map(h=>h.id),resp:l}),r.mocks.length>30&&(r.mocks=r.mocks.slice(-30)),e.phase="done",await is(),Pn()}function Od(e,t,n){let s=[];for(let a of[...t,...n]){let r=ns(a,n.includes(a)),i=s.find(o=>o.name===r);i||s.push(i={name:r,got:0,max:0}),i.got+=t.includes(a)?e.answers[a.id]?.choice===a.answer?X.mock.partA.points:0:et(a,e),i.max+=t.includes(a)?X.mock.partA.points:ot(a)}return s.map(a=>`${S(a.name)} ${a.got} / ${a.max}`).join(" \xB7 ")}function zd(){let e=ke.mock,t=X.mock,n=e.items.slice(0,e.partA),s=e.items.slice(e.partA),a=n.length*t.partA.points,r=Ba(X,s),i=Ms()&&s[0]?.set&&s.every(d=>d.set===s[0].set)?X.sets[s[0].set]:null,o=xa(e.form)?.total??a+r,l={},h=[];for(let d of n)e.answers[d.id]?.choice!==d.answer&&(l[d.skill]=(l[d.skill]||0)+t.partA.points,h.push(d.id));for(let d of s){let m=d.type==="wr"?4:ot(d),w=et(d,e);w<m&&(l[d.skill]=(l[d.skill]||0)+(d.type==="fr"&&Ms()?d.scale??t.partB.scale:1)*(m-w),h.push(d.id))}let f=Object.entries(l).sort((d,m)=>m[1]-d[1]);xe.className="",xe.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${e.form?S(xa(e.form).name):S(t.name)}</span>
      <div class="row"><span class="scorebig">${e.score} / ${o}</span><span class="muted">${s.length?t.sections?Od(e,n,s):n.length?`Part A ${e.a} / ${a} \xB7 Part B ${e.b} / ${r}`:`${s.length} free response${s.length===1?"":"s"}`:`${n.length} multiple choice`}${i?` (${s.filter(d=>et(d,e)).length} of ${s.length} subparts \xD7 ${s[0].scale??t.partB.scale})`:""}${t.clock?` \xB7 ${e.minutes} min`:""}</span></div>
      ${f.length?`<div class="stack"><b>Where you lost points</b>
        <div class="tablewrap"><table><tbody>${f.map(([d,m])=>`<tr><td>${S(ut(d))}</td><td class="num">${+m.toFixed(1)} point${m===1?"":"s"}</td><td class="num"><button class="btn small" data-drill="skill:${S(d)}">Practice this skill</button></td></tr>`).join("")}</tbody></table></div>
        <div class="row"><button class="btn primary" data-drill="mock:${h.join(",")}">Practice the ${h.length} I missed</button></div></div>`:"<p><b>Every point earned.</b></p>"}
      ${Hd(e.form,n,e,s)}
      <div class="row"><button class="btn primary" id="again">${X.forms?"All mocks":`Another ${S(t.name.toLowerCase())}`}</button><a class="btn" href="#review">Review</a><a class="btn ghost" href="#home">Home</a></div>
    </section>
    ${n.length&&s.length?`<h2>${S(t.sections?.mcq||"Part A")}</h2>`:""}
    ${n.map((d,m)=>{let w=e.answers[d.id]?.choice,x=w===d.answer;return`<details class="panel" ${x?"":"open"}><summary><span class="chip ${x?"good":"bad"}">${x?t.partA.points:0} / ${t.partA.points}</span> ${m+1}. ${S(ut(d.skill))}</summary>
        <div class="stack">${d.stem?`<p>${Ge(d.stem)}</p>`:""}${d.classes?it(d.classes):""}${d.methods?it(d.methods):""}${d.code?it(d.code):""}${d.log?`<pre class="log">${S(d.log)}</pre>`:""}<p><b>${Ge(d.question)}</b></p>
        ${w!==void 0&&!x?`<div class="feedback no"><span class="verdict">You chose: ${$n(d.choices[w])}</span><p>${Ge(d.why[w])}</p></div>`:w===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
        <div class="feedback ok"><span class="verdict">Answer: ${$n(d.choices[d.answer])}</span><p>${Ge(d.why[d.answer])}</p></div></div></details>`}).join("")}
    ${s.length&&!t.sections?`<h2>${n.length?"Part B":"Free response"}${i?`: ${S(i.name)}`:""}</h2>`:""}
    ${i?Rt(i,!1):""}
    ${s.map((d,m)=>(t.sections&&ns(d)!==ns(s[m-1]||n[0])?`<h2>${S(ns(d,!0))}</h2>`:"")+(!i&&d.set&&d.set!==s[m-1]?.set?Rt(X.sets[d.set],!1):"")+(d.type==="code"||d.type==="essay"||d.type==="frq"?`<details class="panel" open><summary><span class="chip ${et(d,e)===ot(d)?"good":et(d,e)*2>=ot(d)?"warn":"bad"}">${et(d,e)} / ${ot(d)}</span> ${d.type==="essay"?Kr(d):d.type==="frq"?`${S(d.part||"")} ${tt(d.prompt)}`:S(d.title)}</summary>
        <div class="stack">${d.type==="essay"?`<div class="prompt">${S(d.prompt)}</div><b>Your essay</b><div class="your">${S(e.answers[d.id]?.text||"(blank)")}</div>`:d.type==="frq"?`<b>Your work</b><div class="your">${S(e.answers[d.id]?.text||"(blank)")}</div>`:`<b>Your code</b><pre class="code"><code>${S(e.answers[d.id]?.text||"(blank)")}</code></pre>`}
        <div class="tablewrap"><table><tbody>${d.rows.map((w,x)=>{let $=(e.wr[d.id].levels||[])[x]||0,A=w.max??(w.levels?w.levels.length-1:1);return`<tr><td class="num">${A===1?$?"\u2713":"\xB7":`${$} / ${A}`}</td><td><b>${S(w.name)}</b><br><span class="small">${Ge(w.levels?w.levels[$]:w.earns||"")}</span></td></tr>`}).join("")}</tbody></table></div>
        ${dc(d,et(d,e))}</div></details>`:d.type==="fr"?`<details class="panel" ${et(d,e)?"":"open"}><summary><span class="chip ${et(d,e)?"good":"bad"}">${et(d,e)} / 1</span> ${S(d.part)} (${S(d.sub)}) ${S(d.prompt)}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${S(e.answers[d.id]?.text||"(blank)")}</div>${pc(d,et(d,e))}</div></details>`:`<details class="panel" open><summary><span class="chip ${et(d,e)===4?"good":et(d,e)>=2?"warn":"bad"}">${et(d,e)} / 4</span> ${S(ut(d.skill))}</summary>
      <div class="stack"><div class="your">${S(e.answers[d.id]?.text||"(blank)")}</div>${fc(d,et(d,e),e.wr[d.id].levels.every(w=>w===2))}</div></details>`)).join("")}`,se("#again").addEventListener("click",()=>{ke.mock=null,X.forms?Pn():ai(),window.scrollTo(0,0)}),si()}var Fd=new Set(["code","classes","methods","given","solution"]),jd=new Set(["log","sample"]),Yr=e=>X.lang!=="math"&&Fd.has(e);function Vd(e,t){return Array.isArray(t)?`<ul class="small">${t.map(n=>`<li>${Ge(n)}</li>`).join("")}</ul>`:Yr(e)?it(t):jd.has(e)?`<pre class="log">${S(t)}</pre>`:e==="listII"?it(t,"List (ii)"):`<p>${X.lang==="java"?rs(t):Ge(t)}</p>`}function Cc(e){let t=hs(e),n=Array.isArray(e.choices)&&typeof e.answer=="number";return`${e.set&&X.sets?.[e.set]?Rt(X.sets[e.set],!1):""}
    ${t.filter(([s])=>!(n&&(s==="choices"||s==="why"))).map(([s,a])=>`<div class="qfield"><span class="small muted">${S(a)}</span>${Vd(s,e[s])}</div>`).join("")}
    ${n?`<ol class="qchoices" type="A">${e.choices.map((s,a)=>`<li class="${a===e.answer?"right":""}"><b>${a===e.answer?"\u2713 ":""}${$n(s)}</b>${e.why?.[a]?`<br><span class="small muted">${Ge(e.why[a])}</span>`:""}</li>`).join("")}</ol>`:""}
    ${e.rows?`<div class="qfield"><span class="small muted">Rubric</span><ul class="small">${e.rows.map(s=>`<li><b>${S(s.name)}</b>${s.earns?`: ${Ge(s.earns)}`:""}</li>`).join("")}</ul></div>`:""}
    <div class="row"><button class="btn small" data-qedit="${S(e.id)}">Edit</button></div>`}function Gd(e){let t=hs(e),n=Array.isArray(e.choices)&&typeof e.answer=="number",s=(a,r,i)=>`<textarea class="wr ${Yr(i)?"mono":""}" name="${a}" rows="${Math.min(14,Math.max(2,Math.ceil(String(r).length/80)+String(r).split(`
`).length-1))}" spellcheck="${Yr(i)?"false":"true"}">${S(r)}</textarea>`;return`<form class="stack qedit" data-qform="${S(e.id)}">
    ${t.filter(([a])=>!(n&&(a==="choices"||a==="why"))).map(([a,r])=>`<label class="stack"><span class="small muted">${S(r)}</span>
      ${Array.isArray(e[a])?e[a].map((i,o)=>s(`${a}.${o}`,i,a)).join(""):s(a,e[a],a)}</label>`).join("")}
    ${n?`<fieldset class="stack"><legend class="small muted">Choices. Pick the right answer; each choice has its explanation under it.</legend>
      ${e.choices.map((a,r)=>`<div class="qchoice"><label class="small"><input type="radio" name="answer" value="${r}" ${r===e.answer?"checked":""}> Right answer: choice ${"ABCDEFGH"[r]}</label>
        <span class="small muted">Choice ${"ABCDEFGH"[r]}</span>${s(`choices.${r}`,a,X.lang==="none"?"":"code")}${Array.isArray(e.why)?`<span class="small muted">Explanation of choice ${"ABCDEFGH"[r]}</span>${s(`why.${r}`,e.why[r]||"","")}`:""}</div>`).join("")}</fieldset>`:""}
    <label class="small"><input type="checkbox" name="hidden" ${e.hidden?"checked":""}> Hide this question from students (it stays here, and its points come off the total)</label>
    ${e.verify?'<p class="small muted">This question was checked by running its code. An edit is not rechecked, so run any changed code yourself.</p>':""}
    <div class="row"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-qcancel="${S(e.id)}">Cancel</button>
      ${e.edited?`<button class="btn ghost" type="button" data-qrestore="${S(e.id)}">Restore original</button>`:""}</div></form>`}function Vr(e,t,n=!1){let s=`${e.hidden?'<span class="chip bad">Hidden</span>':""}${e.edited?`<span class="chip warn" title="${S(new Date(e.edited.ts).toLocaleString())}">Edited by ${S(e.edited.by||"a teacher")} \xB7 ${Nn(e.edited.ts)}</span>`:""}`;return`<details class="qitem" data-qid="${S(e.id)}" ${n?"open":""}><summary><b>${t}.</b> <span class="chip">${S(as(e.type))}</span>${e.topic?`<span class="chip">${S(e.topic)}</span>`:""}${s} ${tt(ni(e))}</summary>
    <div class="qbody stack">${n?Cc(e):""}</div></details>`}function Ud(){xe.className="";let e=Oa(X),t=new Map;for(let m of e){let w=m.form||null;t.has(w)||t.set(w,[]),t.get(w).push(m.it)}let n=[];for(let m of X.forms||[]){let w=m.group||X.mock?.title||"Mocks",x=n.find($=>$.name===w);x||n.push(x={name:w,forms:[]}),x.forms.push(m)}let s=m=>{let w=t.get(m)||[],x=w.filter($=>$.hidden).length;return`${S(m.name)} <span class="small muted">\xB7 ${w.length} questions${x?`, ${x} hidden`:""} \xB7 ${m.total??X.mock?.total} points</span>`},a=m=>`<details class="qform" data-form="${S(m.id)}"><summary><h3>${s(m)}</h3></summary>${(t.get(m)||[]).map((w,x)=>Vr(w,x+1)).join("")}</details>`,r=t.get(null)||[],i=X.skills.map(m=>({sk:m,list:r.filter(w=>w.skill===m.id)})).filter(m=>m.list.length),o=e.filter(m=>m.it.edited).length;xe.innerHTML=`<div id="qpage"><section class="hero"><span class="eyebrow">Questions \xB7 ${S(ge.name)}</span><h1>Every question</h1>
      <p class="muted">Open a question to read it with its sources and answer. <b>Edit</b> changes it for every student${xt.filter(m=>m.decks.includes(X)).length>1?" in every section":""}, from their next visit; <b>Hide</b> takes it off without deleting it; <b>Restore original</b> undoes an edit.${o?` ${o} question${o===1?" is":"s are"} edited now.`:""}</p></section>
    <div class="row"><label class="sr" for="qsearch">Search the questions</label><input id="qsearch" type="search" placeholder="Search the questions" class="wide-in"></div>
    ${n.map(m=>`<details class="panel qgroup"><summary><b>${S(m.name)}</b> <span class="small muted">\xB7 ${m.forms.length} form${m.forms.length===1?"":"s"}</span></summary>${m.forms.map(a).join("")}</details>`).join("")}
    ${i.length?`<details class="panel qgroup"><summary><b>Review</b> <span class="small muted">\xB7 ${r.length} questions</span></summary>
      ${i.map(({sk:m,list:w})=>`<details class="qform"><summary><h3>${S(m.name)} <span class="small muted">\xB7 ${w.length} questions</span></h3></summary>${w.map((x,$)=>Vr(x,$+1)).join("")}</details>`).join("")}</details>`:""}</div>`;let l=se("#qpage"),h=m=>e.find(w=>w.it.id===m)?.it,f=m=>+m.querySelector("summary b").textContent.replace(".",""),d=(m,w=!0)=>{let x=se(`details.qitem[data-qid="${CSS.escape(m)}"]`);x.outerHTML=Vr(h(m),f(x),w);let $=e.find(A=>A.it.id===m)?.form;$&&(se(`.qform[data-form="${CSS.escape($.id)}"] h3`).innerHTML=s($))};l.addEventListener("toggle",m=>{let w=m.target;if(!w.matches?.("details.qitem")||!w.open)return;let x=se(".qbody",w);x.innerHTML.trim()||(x.innerHTML=Cc(h(w.dataset.qid)))},!0),l.addEventListener("click",async m=>{let w=m.target.closest("[data-qedit],[data-qcancel],[data-qrestore]");if(w){if(m.preventDefault(),w.dataset.qedit){let x=h(w.dataset.qedit);se(".qbody",w.closest("details")).innerHTML=Gd(x);return}if(w.dataset.qcancel)return d(w.dataset.qcancel);if(w.dataset.qrestore){let x=h(w.dataset.qrestore),$=Bs(X,x);try{await de.deleteEdit($)}catch(A){Re("Not restored: "+(A.code||A.message));return}Pt=Pt.filter(A=>A.id!==$),ds(ss,Pt),d(x.id),Re("Restored the original.")}}}),l.addEventListener("submit",async m=>{let w=m.target.closest("form[data-qform]");if(!w)return;m.preventDefault();let x=h(w.dataset.qform),$=new FormData(w),A={};for(let[z]of hs(Hs(X,x))){let _=Hs(X,x)[z];A[z]=Array.isArray(_)?_.map((F,K)=>String($.get(`${z}.${K}`)??x[z][K]).replace(/\r\n/g,`
`)):String($.get(z)??x[z]).replace(/\r\n/g,`
`)}let L=$.has("answer")?+$.get("answer"):x.answer,g=gi(X,x,A,L,$.has("hidden")),B=Bs(X,x);try{if(g){let z={deck:X.id,item:x.id,...g,by:Ca()||Le.email||"",ts:Date.now()};await de.saveEdit(B,z),Pt=[...Pt.filter(_=>_.id!==B),{id:B,...z}]}else await de.deleteEdit(B).catch(()=>{}),Pt=Pt.filter(z=>z.id!==B)}catch(z){Re("Not saved: "+(z.code||z.message));return}ds(ss,Pt),d(x.id),Re(g?g.hidden?"Saved. The question is hidden from students.":"Saved. Students see the change on their next visit.":"No changes from the original, so the original stays.")}),se("#qsearch").addEventListener("input",m=>{let w=m.target.value.trim().toLowerCase();qe("details.qitem").forEach(x=>{let $=h(x.dataset.qid);x.hidden=!!w&&!JSON.stringify([$.id,...hs($).map(([A])=>$[A])]).toLowerCase().includes(w)}),qe("details.qform, details.qgroup").forEach(x=>{let $=qe("details.qitem",x).some(A=>!A.hidden);x.hidden=!!w&&!$,w&&(x.open=$)})})}var Yd=e=>e.split("@")[0].split(/[._]/).filter(Boolean).map(t=>t[0].toUpperCase()+t.slice(1)).join(" ");function Xd(e){let t=e.split(/[,\t]/).map(f=>f.trim()).filter(Boolean);if(!t.length)return null;let n=f=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f),s=(t.find(n)||"").toLowerCase(),a=t.find(f=>/^\d+$/.test(f))||"",r=t.filter(f=>!n(f)&&f!==a),i=r.find(f=>f.startsWith("@")),o=r.filter(f=>!f.startsWith("@")),l=o[0]||(s?Yd(s):""),h=i?i.slice(1):o[1]||"";return{name:l||h,email:s,ghId:a,login:h}}var Qn=e=>({name:e.name||"",email:(e.email||"").toLowerCase(),ghId:e.ghId?String(e.ghId):"",login:e.login||"",courses:e.courses||[]}),Ln="goblazers",fa="maple river cedar harbor meadow canyon pebble summit willow lantern falcon orchard prairie comet island garden copper violet amber thunder".split(" "),Kl=()=>`${fa[Math.floor(Math.random()*fa.length)]}-${fa[Math.floor(Math.random()*fa.length)]}-${10+Math.floor(Math.random()*90)}`;async function Zl(e,t,n=()=>{}){let s=0,a=0;for(let r of e){n(`Adding ${r.name}...`);let i=await de.findStudent({email:r.email,ghId:r.ghId}),o=Qn({name:r.name||i?.name,email:r.email||i?.email,ghId:r.ghId||i?.ghId,login:r.login||i?.login,courses:[...new Set([...i?.courses||[],t.id])]}),l=ii(o);if(await de.saveStudent(l,o),i&&i.id!==l){let h=(await de.loadProgressMany([i.id]))[i.id];h&&(await de.saveProgress(l,h),await de.deleteProgress(i.id)),await de.deleteStudent(i.id)}t.passwords&&o.email&&!o.ghId&&await de.createLogin(o.email,Ln)==="created"&&a++,s++}return{added:s,logins:a}}async function _d(){let e=await de.listOldRoster();if(!e.length)return;let t=await de.listOldUsers(),n=0;for(let s of e){if(await de.findStudent({ghId:s.id}))continue;let a="gh-"+s.id;await de.saveStudent(a,Qn({name:s.name,ghId:s.id,login:s.login,courses:s.courses?.length?s.courses:["csp"]}));let r=t.find(i=>String(i.ghId)===String(s.id));r&&!await de.loadProgress(a)&&await de.saveProgress(a,{firstSeen:r.firstSeen||Date.now(),lastActive:r.lastActive||0,decks:r.decks||{},book:r.book||{}}),n++}n&&Re(`Moved ${n} students from the old roster.`)}function Ss(e=null){let t=se("#assesspanel");if(!t)return;let n=Jr().filter(f=>f.decks[0]===X),s=dn.filter(f=>f.deck===X.id&&(f.courses||[]).some(d=>n.some(m=>m.id===d))).sort((f,d)=>f.date.localeCompare(d.date)),a=Ql(),r=fd(X),i=e?dn.find(f=>f.id===e):null,o=new Set(i?.topics||[]),l=f=>n.length>1?f.courses.map(d=>Fn(d)?.period||d).join(", ")+" \xB7 ":"";t.innerHTML=`<h2>Assessments</h2>
    <p class="small muted">Put a quiz or test on the calendar with the units or topics it covers. Students in the sections checked see a countdown and a <b>Review for it</b> set made of just those questions.</p>
    ${s.length?`<div class="tablewrap"><table><tbody>${s.map(f=>`<tr${f.date<a?' class="muted"':""}><td><b>${S(f.name)}</b> <span class="small muted">\xB7 ${S(Gr(f.date))}${f.date<a?" (past)":""}</span><br><span class="small muted">${S(l(f))}${S(tc(f))} \xB7 ${X.items.filter(ba(f)).length} review questions</span></td>
      <td class="num"><button class="btn ghost small" data-aedit="${S(f.id)}">Edit</button><button class="btn ghost small" data-adel="${S(f.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
    <details id="assessadd" ${i?"open":""}><summary><b>${i?"Edit "+S(i.name):"Add an assessment"}</b></summary>
    <form id="assessform" class="stack">
      <div class="row"><label class="stack"><span class="small muted">Name</span><input name="name" required maxlength="100" value="${S(i?.name||"")}" placeholder="Unit 3 Quiz"></label>
        <label class="stack"><span class="small muted">Date</span><input type="date" name="date" required value="${S(i?.date||"")}"></label></div>
      ${n.length>1?`<div class="row small"><span class="muted">Sections:</span>${n.map(f=>`<label><input type="checkbox" name="course" value="${f.id}" ${(i?i.courses.includes(f.id):f===ge)?"checked":""}> ${S(f.period||f.short)}</label>`).join("")}</div>`:""}
      <div class="stack"><span class="small muted">What it covers: check a whole unit, or open a unit and check its topics.</span>
        ${r.map(({sk:f,topics:d})=>`<details class="aunit"><summary><label><input type="checkbox" name="unit" value="${S(f.id)}" ${o.has(f.id)?"checked":""}> ${S(f.name)}</label>${d.length?` <span class="small muted">\xB7 ${d.length} topics</span>`:""}</summary>
          ${d.length?`<div class="atopics">${d.map(({t:m,name:w})=>`<label class="small"><input type="checkbox" name="topic" value="${S(m)}" data-unit="${S(f.id)}" ${o.has(m)||o.has(f.id)?"checked":""}> <b>${S(m)}</b>${w?" "+S(w):""}</label>`).join("")}</div>`:""}</details>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">${i?"Save":"Add"}</button>${i?'<button class="btn" type="button" id="acancel">Cancel</button>':""}<span class="small" id="amsg"></span></div>
    </form></details>`;let h=se("#assessform",t);h.addEventListener("change",f=>{let d=f.target;if(d.name==="unit"&&qe(`input[name=topic][data-unit="${CSS.escape(d.value)}"]`,h).forEach(m=>{m.checked=d.checked}),d.name==="topic"){let m=qe(`input[name=topic][data-unit="${CSS.escape(d.dataset.unit)}"]`,h);se(`input[name=unit][value="${CSS.escape(d.dataset.unit)}"]`,h).checked=m.every(w=>w.checked)}}),se("#acancel",t)?.addEventListener("click",()=>Ss()),h.addEventListener("submit",async f=>{f.preventDefault();let d=new FormData(h),m=se("#amsg",t),w=[];for(let{sk:L,topics:g}of r)se(`input[name=unit][value="${CSS.escape(L.id)}"]`,h).checked?w.push(L.id):w.push(...g.map(B=>B.t).filter(B=>se(`input[name=topic][value="${CSS.escape(B)}"]`,h).checked));let x=n.length>1?d.getAll("course"):[ge.id];if(!w.length){m.textContent="Check at least one unit or topic.";return}if(!x.length){m.textContent="Check at least one section.";return}let $=i?.id||"a"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),A={courses:x,deck:X.id,name:String(d.get("name")).trim().slice(0,100),date:String(d.get("date")),topics:w,by:Ca()||Le.email||"",ts:Date.now()};try{await de.saveAssessment($,A)}catch(L){m.textContent="Not saved: "+(L.code||L.message);return}dn=[...dn.filter(L=>L.id!==$),{id:$,...A}],Re(`${A.name} is on the calendar for ${Gr(A.date)}. Students see it on their next visit.`),Ss()}),qe("[data-aedit]",t).forEach(f=>f.addEventListener("click",()=>{Ss(f.dataset.aedit),se("#assessadd").scrollIntoView({block:"nearest"})})),qe("[data-adel]",t).forEach(f=>f.addEventListener("click",async()=>{if(f.dataset.armed!=="1"){f.dataset.armed="1",f.textContent="Delete it?";return}try{await de.deleteAssessment(f.dataset.adel)}catch(d){Re("Not deleted: "+(d.code||d.message));return}dn=dn.filter(d=>d.id!==f.dataset.adel),Re("Deleted."),Ss()}))}async function Xr(){let e=se("#teacherspanel");if(!e)return;let t=await de.listTeachers().catch(()=>[]);e.innerHTML=`<h2>Teachers</h2>
    <p class="small muted">A teacher signs in with their school email and sees the Class tab of the courses checked here. Adding a teacher makes their sign-in and emails them a link to choose a password. You (GitHub @jd12) see every course.</p>
    <div class="tablewrap"><table><tbody>${t.map(n=>`<tr><td><b>${S(n.name)}</b><br><span class="small muted">${S(n.id)}</span></td><td class="small">${(n.courses||[]).map(s=>S(Fn(s)?.short||s)).join(", ")}</td>
      <td class="num"><button class="btn ghost small" data-treset="${S(n.id)}">Send reset link</button><button class="btn ghost small" data-tdel="${S(n.id)}">Remove</button></td></tr>`).join("")||'<tr><td class="muted">No other teachers yet.</td></tr>'}</tbody></table></div>
    <form class="stack" id="addteacher"><b>Add a teacher</b>
      <div class="row"><input type="text" id="tname" placeholder="Name" required><input type="email" id="temail" placeholder="school email" required></div>
      <div class="row">${xt.map(n=>`<label class="small"><input type="checkbox" value="${n.id}"> ${S(n.short)}</label>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">Add teacher</button><span class="small muted" id="tmsg"></span></div></form>`,qe("[data-treset]",e).forEach(n=>n.addEventListener("click",async()=>{await de.sendReset(n.dataset.treset),Re(`Reset link sent to ${n.dataset.treset}.`)})),qe("[data-tdel]",e).forEach(n=>n.addEventListener("click",async()=>{if(!n.dataset.sure){n.dataset.sure="1",n.textContent="Remove for good";return}await de.deleteTeacher(n.dataset.tdel),Xr()})),se("#addteacher",e).addEventListener("submit",async n=>{n.preventDefault();let s=se("#temail",e).value.trim().toLowerCase(),a=se("#tname",e).value.trim(),r=qe("input[type=checkbox]:checked",e).map(i=>i.value);if(!r.length){se("#tmsg",e).textContent="Check at least one course.";return}se("#tmsg",e).textContent="Adding...";try{let i=await de.createLogin(s,Kl()+Kl());await de.saveTeacher(s,{name:a,courses:r}),await de.sendReset(s),Re(i==="created"?`Added. ${s} was emailed a link to choose a password.`:`Added. ${s} already had a sign-in; a reset link was emailed too.`),Xr()}catch(i){se("#tmsg",e).textContent="Not added: "+(i.code||i.message)}})}async function Kd(){xe.className="wide",xe.innerHTML='<p class="muted">Loading...</p>';let e=(await de.listStudents(ge.id)).filter(r=>r.email||r.ghId),t=await de.loadProgressMany(e.filter(r=>!r.ghId).map(r=>r.id)),n=[];for(let r of e.sort(ac)){if(r.ghId){n.push({...r,github:!0});continue}t[r.id]?.pwSet||n.push({...r,password:Ln})}let s=location.origin+location.pathname,a=n.filter(r=>r.github).length;xe.innerHTML=`<div class="row noprint"><a class="btn" href="#teacher">Back to the Class tab</a><button class="btn primary" id="printcards">Print</button><span class="small muted">${n.length-a} students have not chosen their own password yet${a?`; ${a} sign in with GitHub`:""}.</span></div>
    <div class="cards">${n.map(r=>`<div class="logincard"><b>${S(r.name)}</b><span>${S(ge.name)}</span><span>Go to <span class="mono">${S(s)}</span></span>
      ${r.github?`<span><b>Sign in with GitHub</b>${r.login?`, as <span class="mono">@${S(r.login)}</span>`:""}.</span><span class="small">Use the GitHub button, not the email form. Your progress is the same in every course.</span>`:`<span>Email: <span class="mono">${S(r.email)}</span></span><span>First password: <span class="mono">${S(r.password)}</span></span><span class="small">You choose your own password the first time you sign in.</span>`}</div>`).join("")}</div>`,se("#printcards").addEventListener("click",()=>window.print())}async function Zd(e){xe.className="wide",xe.innerHTML='<p class="muted">Loading...</p>';let n=(await de.listStudents(ge.id).catch(()=>[])).find(A=>A.id===e);if(!n){xe.innerHTML=`<section class="panel"><p>That student is not on the ${S(ge.short)} roster.</p><a class="btn" href="#teacher">Back to the class</a></section>`;return}let s=(await de.loadProgressMany([e]))[e],a=s?.decks?.[X.id]||{cards:{},mocks:[]},r=a.cards||{},i=Object.fromEntries(Sa().map(A=>[A.id,A])),o=A=>X.forms?.find(L=>L.id===A)?.name||X.mock?.name||"Mock",l=A=>new Date(A).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),h=Object.values(r).reduce((A,L)=>A+(L.n||0),0),f=Object.values(r).reduce((A,L)=>A+(L.c||0),0),d=A=>A.type==="fr"?1:A.type==="wr"?4:ot(A),m=(A,{choice:L,score:g,latest:B})=>{let z=r[A.id];if(un(A)){let K=L===A.answer;return`<div class="feedback ${K?"ok":"no"}"><span class="verdict">${L==null?"Answer not recorded.":L<0?"Left blank.":`${K?"Right":"Wrong"}: ${$n(A.choices[L])}`}</span></div>${K?"":`<p class="small"><b>Answer:</b> ${$n(A.choices[A.answer])}</p>`}`}if(A.type==="output"||A.type==="trace")return`<div class="feedback ${z?.last===1?"ok":"no"}"><span class="verdict">${z?.last===1?"Right":"Wrong"}</span></div>${z?.typed?`<pre class="log">${S(z.typed)}</pre>`:""}`;let _=B!==!1&&z?.wr?z.wr.text:null,F=g??z?.wr?.score;return`<div class="feedback ${F===d(A)?"ok":F?"part":"no"}"><span class="verdict">Self-scored ${F??"?"} / ${d(A)}</span></div>${_!==null?`<div class="your">${S(_||"(blank)")}</div>`:'<p class="small muted">The written answer kept is from their latest attempt.</p>'}`},w=(A,L,g)=>`<div class="stuq"><p><b>${L+1}.</b> <span class="chip">${S(as(A.type))}</span>${A.topic?`<span class="chip">${S(A.topic)}</span>`:""} ${tt(ni(A))}</p>${m(A,g)}</div>`,x=[...a.mocks||[]].sort((A,L)=>L.ts-A.ts),$=X.skills.map(A=>({sk:A,list:X.items.filter(L=>L.skill===A.id&&r[L.id]?.n)})).filter(A=>A.list.length);xe.innerHTML=`<p><a href="#teacher">&larr; ${S(ge.period||ge.short)} class</a></p>
    <section class="hero"><span class="eyebrow">${S(ge.name)}</span><h1>${S(n.name||n.login)}</h1>
      <p class="muted">${S(n.email||"")}${n.login?` \xB7 GitHub @${S(n.login)}`:""} \xB7 ${s?"last active "+Nn(s.lastActive):"not signed in yet"} \xB7 ${h} answers${h?`, ${$t(f/h)}% right`:""} \xB7 ${Rn(r).length} to redo</p></section>
    ${Md(s,ge.id)}
    <section class="panel"><h2>Quizzes and tests</h2>
      ${x.length?x.map((A,L)=>`<details class="stuattempt" data-k="${L}"><summary><b>${S(o(A.form))}</b> <span class="small muted">\xB7 ${S(l(A.ts))}${A.minutes?` \xB7 ${A.minutes} min`:""}</span> <span class="chip ${A.score>=A.total*.8?"good":A.score>=A.total*.5?"warn":"bad"}">${A.score} / ${A.total}</span></summary><div class="stack"></div></details>`).join(""):'<p class="muted">None taken yet.</p>'}
    </section>
    <section class="panel"><h2>Review</h2>
      ${$.length?$.map(({sk:A,list:L})=>{let g=L.reduce((z,_)=>z+r[_.id].n,0),B=L.reduce((z,_)=>z+r[_.id].c,0);return`<details class="stuskill" data-skill="${S(A.id)}"><summary><b>${S(A.name)}</b> <span class="small muted">\xB7 ${L.length} question${L.length===1?"":"s"}, ${g} answer${g===1?"":"s"}, ${$t(B/g)}% right</span></summary><div class="stack"></div></details>`}).join(""):'<p class="muted">No review yet.</p>'}
    </section>`,qe("details.stuattempt").forEach(A=>A.addEventListener("toggle",()=>{let L=se(".stack",A);if(!A.open||L.innerHTML)return;let g=x[+A.dataset.k],B=g===x.find(_=>_.form===g.form),z=g.items?.length?g.items:(X.forms?.find(_=>_.id===g.form)?.items||[]).map(_=>_.id);L.innerHTML=z.map((_,F)=>{let K=i[_];if(!K)return"";let k=g.resp?.[_];return w(K,F,un(K)?{choice:k!==void 0?k:B?r[_]?.pick:void 0}:{score:k,latest:B})}).join("")||'<p class="muted">The questions of this attempt were not recorded.</p>'})),qe("details.stuskill").forEach(A=>A.addEventListener("toggle",()=>{let L=se(".stack",A);if(!A.open||L.innerHTML)return;let g=$.find(B=>B.sk.id===A.dataset.skill).list.sort((B,z)=>r[z.id].ts-r[B.id].ts);L.innerHTML=g.map((B,z)=>{let _=r[B.id];return`${w(B,z,un(B)?{choice:_.last===1?B.answer:_.pick}:{})}<p class="small muted">Seen ${_.n} time${_.n===1?"":"s"}, last ${Nn(_.ts)}.</p>`}).join("")}))}async function Hn(){xe.className="wide",xe.innerHTML='<p class="muted">Loading the class...</p>';let e,t,n,s={};try{jr()&&await _d(),[e,t]=await Promise.all([de.listStudents(ge.id),de.listRequests()]),n=await de.loadProgressMany(e.map(g=>g.id))}catch(g){xe.innerHTML=`<section class="panel"><h1>Could not load the class</h1><p>${S(g.message)}</p><p class="muted">Check that the rules in firestore.rules are published, and that your account is a teacher of this course.</p></section>`;return}let a=e.map(g=>({...g,user:n[g.id]})).sort(ac),r=g=>{let B=g?.decks?.[X.id];if(!B)return null;let z=Object.values(B.cards||{}),_=z.reduce((K,k)=>K+(k.n||0),0),F=z.reduce((K,k)=>K+(k.c||0),0);return{n:_,acc:_?F/_:0,sm:Wa(X,B.cards||{}),mocks:B.mocks||[],cards:B.cards||{}}};a.forEach(g=>{g.s=r(g.user)});let i=X.skills.filter(g=>X.items.some(B=>B.skill===g.id)),o=new Set(a.flatMap(g=>(g.s?.mocks||[]).map(B=>B.form))),l=g=>g.col||g.group||g.name,h=[...new Set((X.forms||[]).map(l))],f=(X.forms||[]).length>6?h.map(g=>{let B=X.forms.filter(z=>l(z)===g);return{label:g.replace(/^Quiz (\d+).*/,"Q$1").replace(/^Unit (\w+) Test.*/,"U$1").replace(/^Unit (\d+): .*/,"U$1 test").replace(/^Unit (\d+) topic quizzes$/,"U$1 quiz").replace(/^Unit 4A Checkpoint/,"4A").replace(/^AP Practice Section/,"PS").replace(/^AP Practice Exam/,"AP").replace(/^Midterm/,"Mid"),title:g+": best percent on any practice form",ids:B.map(z=>z.id),fmt:z=>$t(Math.max(...z.map(_=>_.score/(_.total||1))))+"%"}}).filter(g=>g.ids.some(B=>o.has(B))):(X.forms||[]).map(g=>({label:g.short||g.name.replace(/^Mock (Test|Quiz) /,"Mock "),title:`${g.name}: best score of ${g.total??X.mock.total}`,ids:[g.id],fmt:B=>Math.max(...B.map(z=>z.score))})),d=a.filter(g=>g.user?.lastActive>Date.now()-7*864e5).length,m=a.reduce((g,B)=>g+(B.s?.n||0),0),w=a.reduce((g,B)=>g+(B.s?B.s.acc*B.s.n:0),0),x=a.flatMap(g=>g.s?.mocks||[]),$=(X.forms||[]).flatMap(g=>g.items.map(B=>({...B,form:g.name}))).filter(g=>a.some(B=>B.s?.cards?.[g.id]?.n)),A=[...X.items,...$].map(g=>{let B=0,z=0,_=0,F=0,K={},k=[];for(let O of a){let C=O.s?.cards?.[g.id];if(C?.n){F++,B+=C.n,z+=C.c,C.last===0&&_++;for(let[W,R]of Object.entries(C.wrong||{}))K[W]=(K[W]||0)+R;C.wr&&k.push({who:O.name||O.login,...C.wr})}}let j=Object.entries(K).filter(([O])=>O!=="-1").sort((O,C)=>C[1]-O[1])[0];return{it:g,n:B,c:z,acc:B?z/B:null,missedLast:_,students:F,top:j,wrs:k}}).sort((g,B)=>(g.acc??2)-(B.acc??2)),L=g=>g==null?'<span class="heat hx">no data</span>':`<span class="heat ${g<.5?"h0":g<.8?"h1":"h2"}">${$t(g)}%</span>`;xe.innerHTML=`
  <section class="hero"><span class="eyebrow">Class view \xB7 ${S(ge.name)} \xB7 ${S(X.title)}</span><h1>${S(ge.period||ge.name)}</h1>${va()?`<p class="countdown">${S(va())}</p>`:""}</section>
  <section class="kpis">
    <div class="kpi"><b>${a.filter(g=>!g.off).length}</b><span class="small muted">on the roster</span></div>
    <div class="kpi"><b>${d}</b><span class="small muted">active in the last 7 days</span></div>
    <div class="kpi"><b>${Zt(a.reduce((g,B)=>g+Kt(B.user,ts(6),ge.id),0))}</b><span class="small muted">on the site in the last 7 days, the whole class</span></div>
    <div class="kpi"><b>${m}</b><span class="small muted">answers</span></div>
    <div class="kpi"><b>${m?$t(w/m)+"%":"\u2013"}</b><span class="small muted">right, all answers</span></div>
    ${X.mock?`<div class="kpi"><b>${x.length}</b><span class="small muted">${S(X.mock.name.toLowerCase())}s taken${x.length?`, mean ${$t(x.reduce((g,B)=>g+B.score/(B.total||X.mock.total),0)/x.length)}%`:""}</span></div>`:""}
  </section>
  ${t.length?`<section class="panel"><h2>Waiting to be added</h2><p class="small muted">These accounts signed in and are not on any roster. <b>Add</b> puts them in ${S(ge.short)}.</p>
    <div class="tablewrap"><table><tbody>${t.map(g=>`<tr><td><b>@${S(g.login)}</b> <span class="muted small">${S(g.name)} \xB7 GitHub ${S(g.ghId)} \xB7 ${Nn(g.ts)}</span></td>
      <td class="num"><input type="text" id="nm-${S(g.ghId)}" placeholder="Name on the roster" value="${S(g.name)}" style="max-width:220px"> <button class="btn primary" data-approve="${S(g.ghId)}" data-login="${S(g.login)}">Add</button> <button class="btn ghost" data-dismiss="${S(g.ghId)}">Dismiss</button></td></tr>`).join("")}</tbody></table></div></section>`:""}
  <section class="panel">
    <div class="row spread"><h2>Students</h2><button class="btn" id="csv">Download CSV</button></div>
    <div class="tablewrap"><table>
      <thead><tr><th>Student</th><th>Last active</th><th class="num" title="Active time in this course in the last 7 days (idle time not counted)">Time, 7 days</th><th class="num">Answers</th><th class="num">Right</th><th class="num" title="Questions answered wrong the last time, review and mocks">To redo</th>${X.forms?f.map(g=>`<th class="num" title="${S(g.title)}">${S(g.label)}</th>`).join(""):'<th class="num">Mock best</th><th class="num">Mock last</th>'}${ge.book?'<th class="num" title="Book sections with every activity done">Book</th>':""}${i.map(g=>`<th title="${S(g.name)}">${S(g.short||g.from)}</th>`).join("")}</tr></thead>
      <tbody>${a.map(g=>`<tr>
        <td><a href="#student-${encodeURIComponent(g.id)}"><b>${S(g.name||g.login)}</b></a><br><span class="small muted">${S(g.email||(g.login?"@"+g.login:""))}</span></td>
        <td class="small">${g.user?Nn(g.user.lastActive):"not signed in yet"}</td>
        <td class="num" style="white-space:nowrap" title="${g.user?`All time in this course: ${Zt(Kt(g.user,"",ge.id))}`:""}">${g.user?.time?Zt(Kt(g.user,ts(6),ge.id)):"\u2013"}</td>
        <td class="num">${g.s?.n||0}</td>
        <td class="num">${g.s?.n?$t(g.s.acc)+"%":"\u2013"}</td>
        <td class="num">${g.s?Rn(g.s.cards).length:"\u2013"}</td>
        ${X.forms?f.map(B=>{let z=(g.s?.mocks||[]).filter(_=>B.ids.includes(_.form));return`<td class="num" title="${z.length} taken">${z.length?B.fmt(z):"\u2013"}</td>`}).join(""):`<td class="num">${g.s?.mocks.length?Math.max(...g.s.mocks.map(B=>B.score)):"\u2013"}</td>
        <td class="num">${g.s?.mocks.length?g.s.mocks[g.s.mocks.length-1].score:"\u2013"}</td>`}
        ${ge.book?`<td class="num">${Jd(g.user)} / ${St.length}</td>`:""}
        ${i.map(B=>`<td>${g.s&&g.s.sm[B.id].seen?L(g.s.sm[B.id].value):'<span class="heat hx">\u2013</span>'}</td>`).join("")}
      </tr>`).join("")}</tbody></table></div>
    <p class="small muted">Skill cells are mastery: 100% means every item in the skill was answered right three times in a row, spaced over days. A dash means the student has not tried that skill.</p>
  </section>
  ${ge.book?`<section class="panel">
    <h2>Book</h2>
    <p class="small muted">For each section: students who opened it, and students who finished every activity in it.</p>
    <div class="tablewrap"><table><thead><tr><th>Section</th><th class="num">Opened</th><th class="num">Finished</th><th>Not finished</th></tr></thead><tbody>
      ${St.map(g=>{let B=a.filter(F=>F.user?.book?.[g.id]),z=B.filter(F=>{let K=Jn(g),k=F.user.book[g.id];return K.length&&K.every(j=>k.a&&k.a[j])}),_=B.filter(F=>!z.includes(F));return`<tr><td><a href="#learn-${g.id}">${S(g.number)} ${S(g.title)}</a></td><td class="num">${B.length}</td><td class="num">${z.length}</td><td class="small">${_.map(F=>S(F.name||F.login)).join(", ")}</td></tr>`}).join("")}</tbody></table></div>
  </section>`:""}
  <section class="panel">
    <h2>Items, hardest first</h2>
    <p class="small muted">Right is the share of all attempts. Missed last is how many students got it wrong the last time they saw it. Open a row for the item, the wrong answer picked most, and the written responses.${A.some(g=>!g.n)?` ${A.filter(g=>!g.n).length} items nobody has tried yet are not listed.`:""}</p>
    <div class="stack">${A.filter(g=>g.n).map(({it:g,n:B,acc:z,missedLast:_,students:F,top:K,wrs:k})=>`<details>
      <summary><span class="row" style="display:inline-flex">${L(z)} <span class="mono small">${S(g.id)}</span>${g.form?` <span class="chip">${S(g.form)}</span>`:""} <span>${S(ut(g.skill))} \xB7 ${S(as(g.type))}${g.type==="fr"?` \xB7 ${S(g.set&&(X.sets[g.set]?.short||X.sets[g.set]?.name)||"")} ${S(g.part)} (${S(g.sub)})`:""}</span> <span class="small muted">${F} students \xB7 ${B} attempts${_?` \xB7 missed last: ${_}`:""}</span></span></summary>
      <div class="stack panel">
        ${g.type==="essay"?`<div class="prompt">${S(g.prompt)}</div>`:g.type==="code"?`<h3 class="ctitle">${S(g.title)}</h3><div class="md"><p>${rs(g.prompt)}</p></div>`:g.type==="wr"?`${it(g.listII,ka(g,1))}<div class="prompt">${S(g.prompt)}</div>`:g.type==="fr"?`${ei(g)}<p class="small"><b>Earns the point:</b> ${S(g.earns)}</p>`:g.type==="frq"?`${g.set?Rt(X.sets[g.set],!1):""}${ti(g)}`:`${g.stem?`<p>${Ge(g.stem)}</p>`:""}${g.code?it(g.code):""}${g.log?`<pre class="log">${S(g.log)}</pre>`:""}<p><b>${Ge(g.question)}</b></p>`}
        ${un(g)?`<p><b>Answer:</b> ${$n(g.choices[g.answer])}</p>${K?`<p><b>Wrong answer picked most</b> (${K[1]} times): ${$n(g.choices[K[0]])}<br><span class="small muted">${Ge(g.why[K[0]])}</span></p>`:""}`:""}
        ${g.type==="output"?`<p><b>Answer:</b></p><pre class="code"><code>${S(g.answer)}</code></pre>`:""}
        ${k.length?`<b>Latest written responses</b>${k.sort((j,O)=>O.ts-j.ts).map(j=>`<div class="stack"><span class="small"><b>${S(j.who)}</b> \xB7 self-scored ${j.score} / ${g.type==="fr"?1:g.type==="code"||g.type==="essay"||g.type==="frq"?ot(g):4}${g.type==="fr"?"":` (${(j.levels||[]).join(" + ")})`} \xB7 ${Nn(j.ts)}</span><div class="your">${S(j.text||"(blank)")}</div></div>`).join("")}`:""}
      </div></details>`).join("")}</div>
  </section>
  <section class="panel">
    <h2>Roster: ${S(ge.name)}</h2>
    <p class="small muted">Paste one student per line: <code>Name, school email</code>, with a GitHub username after it for a course that signs in with GitHub. Name is what the student goes by in class; it is the only name the site shows. A student already on another course keeps that course and gets this one too.${ge.passwords?" A new school email gets a sign-in with a first password you can print; the student chooses their own the first time.":""}</p>
    <label for="rosterin" class="small muted">Students to add</label>
    <textarea id="rosterin" rows="5" class="out" placeholder="Brooklyn Chen, Sicheng.Chen@scsstudent.org${ge.passwords?"":", brooklyn-gh"}"></textarea>
    <div class="row"><button class="btn primary" id="addroster">Add to roster</button>${ge.passwords?'<a class="btn" href="#cards">Print sign-in cards</a>':""}<span class="small muted" id="rostermsg"></span></div>
    <details ${e.length<40?"open":""}><summary>${e.length} on the roster</summary><div class="stack"><div class="tablewrap"><table class="rostertable"><thead><tr><th>Name</th><th>School email</th><th>GitHub</th>${ge.passwords?"<th>Password</th>":""}<th></th></tr></thead><tbody>${a.map(g=>`<tr>
      <td><input type="text" value="${S(g.name)}" data-name="${S(g.id)}" aria-label="Name in class"></td>
      <td class="small">${S(g.email)||'<span class="muted">none yet</span>'}</td>
      <td class="small"><input type="text" class="mono" value="${g.login?"@"+S(g.login):g.ghId?S(g.ghId):""}" data-gh="${S(g.id)}" placeholder="@username" aria-label="GitHub username"></td>
      ${ge.passwords?`<td class="small">${g.ghId?"GitHub":g.email?g.user?.pwSet?"chosen":`first: <span class="mono">${S(Ln)}</span>`:""}</td>`:""}
      <td class="num">${g.email&&ge.passwords?`<button class="btn ghost small" data-reset="${S(g.email)}">Send reset link</button>`:""}<button class="btn ghost small" data-remove="${S(g.id)}">Remove</button></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted">Edit a name and press Enter to save it. Type a GitHub username and press Enter, and that student signs in with GitHub from then on (their email sign-in still works).${ge.passwords?" Send reset link emails the student a link to choose a new password.":""} Remove takes the student off ${S(ge.short)} only.</p></div></details>
  </section>
  <section class="panel" id="assesspanel"></section>
  ${jr()?'<section class="panel" id="teacherspanel"><h2>Teachers</h2><p class="muted">Loading...</p></section>':""}`,qe("[data-name]").forEach(g=>g.addEventListener("keydown",async B=>{if(B.key!=="Enter")return;let z=e.find(F=>F.id===g.dataset.name),_=g.value.trim();_&&(await de.saveStudent(z.id,Qn({...z,name:_})),Re("Saved."),g.blur())})),qe("[data-gh]").forEach(g=>g.addEventListener("keydown",async B=>{if(B.key!=="Enter")return;let z=e.find(k=>k.id===g.dataset.gh),_=g.value.trim().replace(/^@/,"");if(!_)return await de.saveStudent(z.id,Qn({...z,ghId:"",login:""})),Re("GitHub removed."),Hn();let F;try{let k=await fetch(`https://api.github.com/users/${encodeURIComponent(_)}`);if(!k.ok)throw new Error(k.status);F=await k.json()}catch{Re(`No GitHub account named @${_}.`);return}let K=await de.findStudent({ghId:String(F.id)});if(K&&K.id!==z.id){Re(`@${F.login} is already on file for ${K.name}.`);return}await de.saveStudent(z.id,Qn({...z,ghId:String(F.id),login:F.login})),Re(`${z.name} signs in with GitHub as @${F.login} from now on.`),Hn()})),qe("[data-reset]").forEach(g=>g.addEventListener("click",async()=>{try{await de.sendReset(g.dataset.reset),Re(`Reset link sent to ${g.dataset.reset}.`)}catch(B){Re("Not sent: "+(B.code||B.message))}})),qe("[data-approve]").forEach(g=>g.addEventListener("click",async()=>{let B=g.dataset.approve;await Zl([{ghId:B,login:g.dataset.login,name:se(`#nm-${CSS.escape(B)}`).value.trim()||g.dataset.login,email:""}],ge),await de.removeRequest(B),Re("Added."),Hn()})),qe("[data-dismiss]").forEach(g=>g.addEventListener("click",async()=>{await de.removeRequest(g.dataset.dismiss),Hn()})),qe("[data-remove]").forEach(g=>g.addEventListener("click",async()=>{if(g.dataset.sure){let B=e.find(_=>_.id===g.dataset.remove),z=(B.courses||[]).filter(_=>_!==ge.id);z.length?await de.saveStudent(B.id,Qn({...B,courses:z})):await de.deleteStudent(B.id),Re(`Removed from ${ge.short}.`),Hn()}else g.dataset.sure="1",g.textContent="Remove for good"})),se("#addroster").addEventListener("click",async()=>{let g=se("#rostermsg"),B=se("#rosterin").value.split(`
`).map(Xd).filter(Boolean),z=[],_=[];for(let K of B){if(K.login&&!K.ghId){g.textContent=`Looking up @${K.login}...`;try{let k=await fetch(`https://api.github.com/users/${encodeURIComponent(K.login)}`);if(!k.ok)throw new Error(k.status);let j=await k.json();K.ghId=String(j.id),K.login=j.login}catch{z.push("@"+K.login);continue}}if(!K.email&&!K.ghId){z.push(K.name);continue}_.push(K)}g.textContent="Adding...";let F;try{F=await Zl(_,ge,K=>{g.textContent=K})}catch(K){g.textContent="",Re("Stopped: "+(K.code||K.message));return}g.textContent="",Re(`Added ${F.added}.${F.logins?` ${F.logins} new sign-ins with first passwords.`:""}${z.length?` Not added: ${z.join(", ")}.`:""}`),z.length||Hn()}),Ss(),jr()&&Xr(),se("#csv").addEventListener("click",()=>{let g=["name","login","last_active","minutes_7_days","minutes_all_time","answers","right_pct","mock_best","mock_last","to_redo",...(X.forms||[]).map(F=>F.id+"_best"),...X.skills.map(F=>F.id)],B=a.map(F=>[F.name||"",F.login||"",F.user?.lastActive?new Date(F.user.lastActive).toISOString():"",Math.round(Kt(F.user,ts(6),ge.id)/60),Math.round(Kt(F.user,"",ge.id)/60),F.s?.n||0,F.s?.n?$t(F.s.acc):"",F.s?.mocks.length?Math.max(...F.s.mocks.map(K=>K.score)):"",F.s?.mocks.length?F.s.mocks[F.s.mocks.length-1].score:"",F.s?Rn(F.s.cards).length:"",...(X.forms||[]).map(K=>{let k=(F.s?.mocks||[]).filter(j=>j.form===K.id);return k.length?Math.max(...k.map(j=>j.score)):""}),...X.skills.map(K=>F.s&&F.s.sm[K.id].seen?$t(F.s.sm[K.id].value):"")]),z=[g,...B].map(F=>F.map(K=>`"${String(K).replace(/"/g,'""')}"`).join(",")).join(`
`),_=document.createElement("a");_.href=URL.createObjectURL(new Blob([z],{type:"text/csv"})),_.download=`${X.id}-class-${new Date().toISOString().slice(0,10)}.csv`,_.click()})}function Jd(e){return e?.book?St.filter(t=>{let n=Jn(t),s=e.book[t.id];return n.length&&s&&n.every(a=>s.a&&s.a[a])}).length:0}async function Ac(e){e.lazy&&(await pi(e),Da([e]),ds([e],Pt))}async function pn(){Le&&X.lazy&&(xe.innerHTML=`<p class="muted">Loading ${S(ge.short)}...</p>`,await Ac(X)),Qd()}function Qd(){if(Yl(),!Le)return Sd();if(!Ur())return $d();if(Le.provider==="password"&&Ie&&!Lt&&!He?.pwSet)return Ld();let e=location.hash.slice(1)||"home";if(e==="account")return Td();if(e==="cards"&&$s())return Kd();if(clearInterval(ke.clock),(e==="learn"||e.startsWith("learn-"))&&!ge.book){let t=Ls().find(n=>n.book);if(!t){location.hash="home";return}if(Qr(t.id),Yl(),X.lazy)return pn()}if(e==="misses")return Nd();if(e==="review")return(!ke.session||ke.session.i>=ke.session.queue.length)&&(ke.session=null),La();if(e==="mock"&&!X.mock){location.hash="home";return}if(e==="mock"){if(ke.mock&&ke.mock.phase==="done"&&(ke.mock=null),ke.startForm){let t=ke.startForm;return ke.startForm=null,ai(t)}return Pn()}return e==="teacher"&&$s()?Hn():e.startsWith("student-")&&$s()?Zd(decodeURIComponent(e.slice(8))):e==="questions"&&rc()?Ud():e==="learn"?Il(xe,Gl):e.startsWith("learn-")?Dl(xe,e.slice(6),Gl):Ed()}window.addEventListener("hashchange",()=>{window.scrollTo(0,0),pn()});var Sc=null;async function ri(e){if(Le=e,!e)return He=null,Ie=null,Lt=null,pn();let t=(async()=>{if(!e.login&&e.ghId)try{let a=await fetch(`https://api.github.com/user/${e.ghId}`);a.ok&&(e.login=(await a.json()).login)}catch{}if({teacher:Lt,student:Ie}=await de.whoIs(e).catch(()=>({teacher:null,student:null})),!Ie&&!Lt)return e.provider==="github"&&await de.requestAccess(e),pn();if(Pt=await de.listEdits().catch(()=>[]),dn=await de.listAssessments().catch(()=>[]),ds(ss,Pt),He=await de.loadProgress(Ts()).catch(()=>null),!He&&Ie&&e.provider==="github"){let a=await de.loadOldUser(e.uid);a&&(He={firstSeen:a.firstSeen||Date.now(),decks:a.decks||{},book:a.book||{}})}let n=Date.now();He||(He={firstSeen:n,decks:{}}),He.lastActive=n,Ie&&e.ghId&&!Ie.login&&e.login&&(Ie.login=e.login),await de.saveProgress(Ts(),He).catch(a=>console.error(a)),Ie&&!Lt&&kd();let s=null;try{s=localStorage.getItem("ap-review-course")}catch{}Qr(Zr.get("course")||s||Ls()[0]?.id,!1),pn()})();Sc=t,await t}function eu(e,t){let n=7,s=()=>(n=n*16807%2147483647)/2147483647,a={index:.85,parallel:.7,byhand:.72,forloop:.65,listloop:.55,"wr-nolist":.45,"wr-logic":.6,controls:.5,risk:.55,"fr-risk":.5,"fr-control":.4,"fr-log":.55},r=0;for(let i of xt){let o=i.decks[0];if(o.lazy)continue;let l=i.id==="cyber"?6:7;for(let h=0;h<l;h++,r++){let f=`Example ${i.short} Student ${"ABCDEFG"[h]}`,d=String(2e6+r),m="demo-ex-"+r,w=.75+(s()-.5)*.5,x=`example.${i.id}${h+1}@scsstudent.org`,$=x;if(e.students[$]={name:f,email:x,ghId:i.passwords?"":d,login:i.passwords?"":`example-${i.id}-${h+1}`,courses:[i.id]},i.passwords&&(e.accounts[x]={password:Ln}),h===l-1)continue;let A={},L=Date.now()-3*864e5,g=Math.max(1,Math.ceil(o.items.length/200));for(let F of o.items.filter((K,k)=>k%g===0)){if(s()<.3)continue;let K=zn(),k=1+Math.floor(s()*3);for(let j=0;j<k;j++){L+=10*6e4;let O=s()<(a[F.skill]??.7)*w+.1;if(F.type==="wr"){let C=O?s()<.5?4:3:Math.floor(s()*3);K=en(K,C===4?1:C>=2?.5:0,L,{wr:{text:"(example answer)",score:C,levels:[Math.min(2,Math.ceil(C/2)),Math.floor(C/2)],ts:L}})}else if(F.type==="essay"){let C=ot(F),W=O?C-Math.floor(s()*3):Math.floor(s()*3);K=en(K,W===C?1:W*2>=C?.5:0,L,{wr:{text:"(example essay)",score:W,levels:F.rows.map(()=>0),ts:L}})}else if(F.type==="code"||F.type==="frq"){let C=F.rows.length,W=O?C-Math.floor(s()*2):Math.floor(s()*4);K=en(K,W===C?1:W*2>=C?.5:0,L,{wr:{text:"(example code)",score:W,levels:F.rows.map((R,E)=>E<W?1:0),ts:L}})}else F.type==="fr"?K=en(K,O?1:0,L,{wr:{text:"(example answer)",score:O?1:0,levels:[O?1:0],ts:L}}):K=en(K,O?1:0,L,(F.type==="mcq"||F.type==="vocab")&&!O?{choice:1+Math.floor(s()*3)}:{})}A[F.id]=K}let B=o.forms?[o.forms.find(F=>F.col&&F.date),o.forms.filter(F=>F.date&&!F.col).pop()||o.forms.filter(F=>F.group!=="Practice exams").pop()].filter(Boolean):[null],z=o.mock&&s()<.7?B.map(F=>{let K=F?.total??o.mock.total;return{ts:L,score:Math.round(K*(.45+w*.4)),total:K,a:0,b:0,minutes:21,form:F?F.id:null,items:[]}}):[];e.progress[$]={firstSeen:L-864e5,lastActive:L-Math.floor(s()*4)*864e5,pwSet:s()<.6,decks:{[o.id]:{cards:A,mocks:z}}};let _={days:{},sessions:[]};for(let F=13;F>=0;F--){if(s()<.45)continue;let K=new Date(Date.now()-F*864e5);K.setHours(15+Math.floor(s()*5),Math.floor(s()*60),0,0);let k=60*(5+Math.floor(s()*40)),j=+K;j+k*1e3>Date.now()||(_.sessions.push({start:j,end:j+k*1e3+6e4*Math.floor(s()*6),s:k,c:i.id}),_.days[Aa(j)]={s:k,c:{[i.id]:k}})}e.progress[$].time=_}}e.requests[2000099]={login:"example-new-account",name:"Example New Account",ts:Date.now()-36e5},e.students["demo.student@scsstudent.org"]={name:"Demo Student",email:"demo.student@scsstudent.org",ghId:t.student.ghId,login:t.student.login,courses:xt.filter(i=>!i.passwords).map(i=>i.id)},e.students["demo.email@scsstudent.org"]={name:"Demo Email Student",email:"demo.email@scsstudent.org",ghId:"",login:"",courses:[...xt.filter(i=>i.passwords).map(i=>i.id),"csp"]},e.accounts["demo.email@scsstudent.org"]={password:Ln},e.teachers["history.teacher@sierracanyonschool.org"]={name:"Example History Teacher",courses:xt.filter(i=>i.id.startsWith("whap")).map(i=>i.id)},e.accounts["history.teacher@sierracanyonschool.org"]={password:"teach-demo-7"}}(async function(){try{es&&await Promise.all((Zr.has("lazy")?ss.filter(t=>t.id==="csa"):ss).map(Ac)),de=es?li({adminGithubIds:Ol,seed:eu}):await oi(Jl,cd,{adminGithubIds:Ol})}catch(t){xe.innerHTML=`<section class="panel"><h1>The site could not start</h1><p>${S(t.message)}</p></section>`;return}de.onAuth(t=>{Sc&&t&&Le&&t.uid===Le.uid||ri(t)})})();
