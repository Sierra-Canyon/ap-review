import"./bundle/chunk-4TEAAF43.js";import{firebaseConfig as Yd,teacherGithubIds as qd,firebaseSdk as up}from"./firebase-config.js";var Wt=e=>String(e||"").trim().toLowerCase(),$r=e=>e.email?Wt(e.email):e.ghId?"gh-"+e.ghId:"",Di=e=>e&&typeof e.toMillis=="function"?e.toMillis():e??null,Ca=e=>e?{...e,started:Di(e.started),submittedAt:Di(e.submittedAt),saved:Di(e.saved)}:null;async function Lr(e,t,{adminGithubIds:n=[]}={}){let s=await import(t),a=s.initializeApp(e),i=s.getAuth(a),o=s.getFirestore(a),r=null,d=null,c=()=>d||(d=s.getAuth(s.initializeApp(e,"account-maker"))),u=w=>{if(!w)return null;let x=w.providerData.find(T=>T.providerId==="github.com"),k=w.providerData.find(T=>T.providerId==="password");return{uid:w.uid,provider:x?"github":"password",ghId:x?String(x.uid):null,email:k?Wt(w.email):null,login:r,name:w.displayName||x?.displayName||"",photo:w.photoURL||x?.photoURL||""}},m=async w=>{let x=await s.getDocs(w);return x.empty?null:{id:x.docs[0].id,...x.docs[0].data()}},l=async w=>(await s.getDocs(w)).docs.map(x=>({id:x.id,...x.data()})),p=async(w,x)=>{let k=await s.getDoc(s.doc(o,w,x));return k.exists()?{id:k.id,...k.data()}:null};return{mode:"firebase",onAuth(w){s.onAuthStateChanged(i,x=>w(u(x)))},async signInGithub(){let w=await s.signInWithPopup(i,new s.GithubAuthProvider);return r=s.getAdditionalUserInfo(w)?.username||null,u(w.user)},async signInEmail(w,x){return u((await s.signInWithEmailAndPassword(i,Wt(w),x)).user)},async signOut(){await s.signOut(i)},async sendReset(w){await s.sendPasswordResetEmail(i,Wt(w))},async setPassword(w,x){x&&await s.reauthenticateWithCredential(i.currentUser,s.EmailAuthProvider.credential(i.currentUser.email,x)),await s.updatePassword(i.currentUser,w)},async whoIs(w){let k=!!w.ghId&&n.includes(String(w.ghId))?{admin:!0,courses:null}:null;if(!k&&w.email){let y=await p("teachers",w.email).catch(()=>null);y&&(k={...y,admin:!1})}let T=null;try{w.ghId&&(T=await m(s.query(s.collection(o,"students"),s.where("ghId","==",String(w.ghId)),s.limit(1)))),!T&&w.email&&(T=await m(s.query(s.collection(o,"students"),s.where("email","==",w.email),s.limit(1))))}catch{T=null}return{teacher:k,student:T}},async loadProgress(w){let x=await p("progress",w);return x?(delete x.id,x):null},async saveProgress(w,x){await s.setDoc(s.doc(o,"progress",w),x)},async loadOldUser(w){return p("users",w).catch(()=>null)},async requestAccess(w){try{await s.setDoc(s.doc(o,"requests",String(w.ghId)),{login:w.login||"",name:w.name||"",ts:Date.now()})}catch{}},async listStudents(w){return l(s.query(s.collection(o,"students"),s.where("courses","array-contains",w)))},async findStudent({email:w,ghId:x}){if(w){let k=await m(s.query(s.collection(o,"students"),s.where("email","==",Wt(w)),s.limit(1)));if(k)return k}return x?m(s.query(s.collection(o,"students"),s.where("ghId","==",String(x)),s.limit(1))):null},async saveStudent(w,x){await s.setDoc(s.doc(o,"students",w),x)},async deleteStudent(w){await s.deleteDoc(s.doc(o,"students",w))},async loadProgressMany(w){return Object.fromEntries(await Promise.all(w.map(async x=>[x,await p("progress",x).catch(()=>null)])))},async deleteProgress(w){await s.deleteDoc(s.doc(o,"progress",w))},async getCard(w){return p("cards",w).catch(()=>null)},async saveCard(w,x){await s.setDoc(s.doc(o,"cards",w),x)},async createLogin(w,x){let k=c();try{return await s.createUserWithEmailAndPassword(k,Wt(w),x),await s.signOut(k),"created"}catch(T){try{await s.signOut(k)}catch{}if(T?.code==="auth/email-already-in-use")return"exists";throw T}},async listRequests(){return l(s.collection(o,"requests")).then(w=>w.map(x=>({...x,ghId:x.id})))},async removeRequest(w){await s.deleteDoc(s.doc(o,"requests",String(w)))},async listTeachers(){return l(s.collection(o,"teachers"))},async saveTeacher(w,x){await s.setDoc(s.doc(o,"teachers",Wt(w)),x)},async deleteTeacher(w){await s.deleteDoc(s.doc(o,"teachers",Wt(w)))},async listEdits(){return l(s.collection(o,"edits"))},async listAssessments(){return l(s.collection(o,"assessments"))},async saveAssessment(w,x){await s.setDoc(s.doc(o,"assessments",w),x)},async deleteAssessment(w){await s.deleteDoc(s.doc(o,"assessments",w))},async saveEdit(w,x){await s.setDoc(s.doc(o,"edits",w),x)},async deleteEdit(w){await s.deleteDoc(s.doc(o,"edits",w))},async listOldRoster(){return l(s.collection(o,"roster")).catch(()=>[])},async listOldUsers(){return l(s.collection(o,"users")).catch(()=>[])},uid:()=>i.currentUser?.uid||"",async listExams(){return l(s.collection(o,"exams"))},async saveExam(w,x){await s.setDoc(s.doc(o,"exams",w),x)},async updateExam(w,x){await s.updateDoc(s.doc(o,"exams",w),x)},async deleteExam(w){for(let x of["examItems","examKeys","examSecrets"])await s.deleteDoc(s.doc(o,x,w)).catch(()=>{});await s.deleteDoc(s.doc(o,"exams",w))},async saveExamParts(w,{items:x,key:k,secret:T}){await s.setDoc(s.doc(o,"examItems",w),x),await s.setDoc(s.doc(o,"examKeys",w),k),await s.setDoc(s.doc(o,"examSecrets",w),T)},async getExamItems(w){return p("examItems",w)},async getExamKey(w){return p("examKeys",w)},async getExamSecret(w){return p("examSecrets",w).catch(()=>null)},watchExam(w,x){return s.onSnapshot(s.doc(o,"exams",w),k=>x(k.exists()?{id:k.id,...k.data()}:null),()=>{})},attemptId(w){return w+"__"+(i.currentUser?.uid||"")},async startAttempt(w,x){let k=w+"__"+i.currentUser.uid;return await s.setDoc(s.doc(o,"examAttempts",k),{...x,started:s.serverTimestamp()}),Ca(await p("examAttempts",k))},async getAttempt(w){return Ca(await p("examAttempts",w).catch(()=>null))},async saveAttempt(w,x){let k={...x,saved:s.serverTimestamp()};x.status==="submitted"&&(k.submittedAt=s.serverTimestamp()),await s.updateDoc(s.doc(o,"examAttempts",w),k)},async teacherUpdateAttempt(w,x){await s.updateDoc(s.doc(o,"examAttempts",w),x)},async deleteAttempt(w){await s.deleteDoc(s.doc(o,"examAttempts",w)),await s.deleteDoc(s.doc(o,"examScores",w)).catch(()=>{})},watchAttempt(w,x){return s.onSnapshot(s.doc(o,"examAttempts",w),k=>x(k.exists()?Ca({id:k.id,...k.data()}):null),()=>{})},watchAttempts(w,x){return s.onSnapshot(s.query(s.collection(o,"examAttempts"),s.where("exam","==",w)),k=>x(k.docs.map(T=>Ca({id:T.id,...T.data()}))),k=>x(null,k))},async listScores(w){return l(s.query(s.collection(o,"examScores"),s.where("exam","==",w)))},async saveScore(w,x){await s.setDoc(s.doc(o,"examScores",w),x)},async getScore(w){return p("examScores",w).catch(()=>null)}}}var qi="ap-review-demo-v4";function fh(){try{return JSON.parse(localStorage.getItem(qi))||null}catch{return null}}var Ys=null;function gh(){return Ys||(Ys=fh()||{session:null,students:{},progress:{},cards:{},teachers:{},requests:{},accounts:{},sent:[],edits:{},assessments:{}}),Ys}function ht(){try{localStorage.setItem(qi,JSON.stringify(Ys))}catch{}}var Oe=e=>e==null?e:JSON.parse(JSON.stringify(e)),Tr="ap-review-demo-exams",ct=()=>{try{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{},...JSON.parse(localStorage.getItem(Tr)||"{}")}}catch{return{exams:{},items:{},keys:{},secrets:{},attempts:{},scores:{}}}},In=e=>{try{localStorage.setItem(Tr,JSON.stringify(e))}catch{}};function Er({adminGithubIds:e,seed:t}){let n={student:{uid:"demo-student",provider:"github",ghId:"1000001",email:null,login:"demo-student",name:"Demo Student",photo:""},teacher:{uid:"demo-teacher",provider:"github",ghId:e[0]||"1",email:null,login:"jd12",name:"J.D. DeVaughn-Brown",photo:""},stranger:{uid:"demo-stranger",provider:"github",ghId:"1000099",email:null,login:"not-on-the-list",name:"Not On The List",photo:""}},s=()=>{},a=gh();!a.seeded&&t&&(t(a,n),a.seeded=!0,ht());let i=l=>Object.entries(a.students).map(([p,w])=>({id:p,...w})).find(p=>l.ghId&&p.ghId===String(l.ghId)||l.email&&p.email===l.email)||null,o=l=>({uid:"demo-pw-"+l,provider:"password",ghId:null,email:l,login:"",name:"",photo:""}),r=()=>a.session?.startsWith("pw:")?o(a.session.slice(3)):n[a.session]||null,d=()=>a.session==="teacher",c=()=>Object.assign(new Error("Missing or insufficient permissions."),{code:"permission-denied"}),u=l=>{let p=Date.now();return l.open&&p>=l.opensAt&&p<l.closesAt},m=(l,p)=>{let w=null,x=()=>{let T=l(),y=JSON.stringify(T);y!==w&&(w=y,p(Oe(T)))};x();let k=setInterval(x,400);return()=>clearInterval(k)};return{mode:"demo",people:n,onAuth(l){s=l,l(r())},async signInGithub(l="student"){return a.session=l,ht(),s(n[l]),n[l]},async signInEmail(l,p){let w=Wt(l),x=a.accounts[w];if(!x||x.password!==p)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});a.session="pw:"+w,ht();let k=o(w);return s(k),k},async signOut(){a.session=null,ht(),s(null)},async sendReset(l){a.sent.push({email:Wt(l),ts:Date.now()}),ht()},async setPassword(l,p){let w=a.session?.slice(3),x=a.accounts[w];if(p!==void 0&&x.password!==p)throw Object.assign(new Error("wrong"),{code:"auth/invalid-credential"});x.password=l,ht()},async whoIs(l){let p=!!l.ghId&&e.includes(String(l.ghId)),w=!p&&l.email?a.teachers[l.email]:null;return{teacher:p?{admin:!0,courses:null}:w?{...Oe(w),admin:!1}:null,student:Oe(i(l))}},async loadProgress(l){return Oe(a.progress[l])||null},async saveProgress(l,p){a.progress[l]=Oe(p),ht()},async loadOldUser(){return null},async requestAccess(l){a.requests[l.ghId]={login:l.login,name:l.name,ts:Date.now()},ht()},async listStudents(l){return Object.entries(a.students).map(([p,w])=>({id:p,...Oe(w)})).filter(p=>(p.courses||[]).includes(l))},async findStudent({email:l,ghId:p}){let w=Object.entries(a.students).map(([x,k])=>({id:x,...Oe(k)}));return w.find(x=>l&&x.email===Wt(l))||w.find(x=>p&&x.ghId===String(p))||null},async saveStudent(l,p){a.students[l]=Oe(p),ht()},async deleteStudent(l){delete a.students[l],ht()},async loadProgressMany(l){return Object.fromEntries(l.map(p=>[p,Oe(a.progress[p])||null]))},async deleteProgress(l){delete a.progress[l],ht()},async getCard(l){return Oe(a.cards[l])||null},async saveCard(l,p){a.cards[l]=Oe(p),ht()},async createLogin(l,p){let w=Wt(l);return a.accounts[w]?"exists":(a.accounts[w]={password:p},ht(),"created")},async listRequests(){return Object.entries(a.requests).map(([l,p])=>({ghId:l,...p}))},async removeRequest(l){delete a.requests[l],ht()},async listTeachers(){return Object.entries(a.teachers).map(([l,p])=>({id:l,...Oe(p)}))},async saveTeacher(l,p){a.teachers[Wt(l)]=Oe(p),ht()},async deleteTeacher(l){delete a.teachers[Wt(l)],ht()},async listEdits(){return Object.entries(a.edits||{}).map(([l,p])=>({id:l,...Oe(p)}))},async listAssessments(){return Object.entries(a.assessments||{}).map(([l,p])=>({id:l,...Oe(p)}))},async saveAssessment(l,p){(a.assessments||(a.assessments={}))[l]=Oe(p),ht()},async deleteAssessment(l){delete(a.assessments||{})[l],ht()},async saveEdit(l,p){(a.edits||(a.edits={}))[l]=Oe(p),ht()},async deleteEdit(l){delete(a.edits||{})[l],ht()},async listOldRoster(){return[]},async listOldUsers(){return[]},uid:()=>r()?.uid||"",async listExams(){let l=ct();return Object.entries(l.exams).map(([p,w])=>({id:p,...Oe(w)}))},async saveExam(l,p){let w=ct();w.exams[l]=Oe(p),In(w)},async updateExam(l,p){let w=ct();w.exams[l]={...w.exams[l],...Oe(p)},In(w)},async deleteExam(l){let p=ct();for(let w of["exams","items","keys","secrets"])delete p[w][l];In(p)},async saveExamParts(l,{items:p,key:w,secret:x}){let k=ct();k.items[l]=Oe(p),k.keys[l]=Oe(w),k.secrets[l]=Oe(x),In(k)},async getExamItems(l){let p=ct(),w=p.exams[l],x=p.attempts[l+"__"+r()?.uid];if(!w)return null;if(!d()&&!(x&&(u(w)||w.released)))throw c();return Oe(p.items[l])||null},async getExamKey(l){let p=ct(),w=p.exams[l];if(!d()&&!(w?.released&&p.attempts[l+"__"+r()?.uid]))throw c();return Oe(p.keys[l])||null},async getExamSecret(l){return d()&&Oe(ct().secrets[l])||null},watchExam(l,p){return m(()=>ct().exams[l]?{id:l,...ct().exams[l]}:null,p)},attemptId(l){return l+"__"+(r()?.uid||"")},async startAttempt(l,p){let w=ct(),x=w.exams[l],k=l+"__"+r().uid,T=a.students[p.sid];if(!x||!u(x)||w.attempts[k]||!T||!(T.courses||[]).some(y=>x.courses.includes(y))||x.needCode&&String(p.code||"")!==String(w.secrets[l]?.code||""))throw c();return w.attempts[k]={...Oe(p),started:Date.now()},In(w),{id:k,...Oe(w.attempts[k])}},async getAttempt(l){let p=ct().attempts[l];return p?{id:l,...Oe(p)}:null},async saveAttempt(l,p){let w=ct(),x=w.attempts[l],k=x&&w.exams[x.exam],T=Date.now();if(!x||T>x.started+((k.minutes+(x.extra||0))*60+120)*1e3||T>k.closesAt+12e4)throw c();let y=Object.keys(p),W=x.status==="in"&&y.every(P=>["answers","exits","status","lockReason","screens"].includes(P)),z=x.status==="locked"&&y.every(P=>["lockReason","exits"].includes(P));if(!W&&!z)throw c();Object.assign(x,Oe(p),{saved:T},p.status==="submitted"?{submittedAt:T}:{}),In(w)},async teacherUpdateAttempt(l,p){let w=ct();if(!w.attempts[l])throw c();Object.assign(w.attempts[l],Oe(p)),In(w)},async deleteAttempt(l){let p=ct();delete p.attempts[l],delete p.scores[l],In(p)},watchAttempt(l,p){return m(()=>ct().attempts[l]?{id:l,...ct().attempts[l]}:null,p)},watchAttempts(l,p){return m(()=>Object.entries(ct().attempts).filter(([,w])=>w.exam===l).map(([w,x])=>({id:w,...x})),p)},async listScores(l){return Object.entries(ct().scores).filter(([,p])=>p.exam===l).map(([p,w])=>({id:p,...Oe(w)}))},async saveScore(l,p){let w=ct();w.scores[l]=Oe(p),In(w)},async getScore(l){let p=ct(),w=p.scores[l];if(!w)return null;if(!d()&&!p.exams[w.exam]?.released)throw c();return{id:l,...Oe(w)}},sentResets:()=>Oe(a.sent),reset(){Ys=null;try{localStorage.removeItem(qi)}catch{}}}}var Pi=[3e5,864e5,1728e5,3456e5,6912e5,13824e5];function bs(){return{b:0,due:0,n:0,c:0,last:null,wrong:{},ts:0}}function Dn(e,t,n=Date.now(),s={}){let a={...bs(),...e,wrong:{...e?.wrong||{}}};return a.n+=1,a.ts=n,t===1?(a.c+=1,a.b=Math.min(5,a.b+1),a.due=n+Pi[a.b],a.last=1):t===.5?(a.c+=.5,a.due=n+Pi[Math.max(1,Math.min(a.b,1))],a.last=.5):(a.b=0,a.due=n+Pi[0],a.last=0),s.choice!==void 0&&t!==1&&(a.wrong[s.choice]=(a.wrong[s.choice]||0)+1),s.wr&&(a.wr=s.wr),s.choice!==void 0&&(a.pick=s.choice),s.typed!==void 0&&(a.typed=String(s.typed).slice(0,500)),a}function wh(e){return!e||!e.n?0:Math.min(e.b,3)/3}var yh=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},bh=(e,t=Date.now())=>!e.opens||e.opens<=yh(t),hn=(e,t=Date.now())=>e.items.filter(n=>bh(n,t));function Wi(e,t){let n={};for(let s of e.skills){let a=hn(e).filter(o=>o.skill===s.id),i=a.filter(o=>t[o.id]?.n);n[s.id]={value:a.length?a.reduce((o,r)=>o+wh(t[r.id]),0)/a.length:0,seen:i.length,total:a.length}}return n}function vh(e,t){var i;let n={};for(let o of e)(n[i=o.skill]||(n[i]=[])).push(o);for(let o in n)n[o].sort(()=>t()-.5);let s=Object.keys(n).sort(()=>t()-.5),a=[];for(;s.some(o=>n[o].length);)for(let o of s)n[o].length&&a.push(n[o].shift());return a}var Vs=new Set(["wr","fr","code","essay","frq"]);function Mr(e,t,{size:n=10,now:s=Date.now(),rand:a=Math.random,types:i=null,skills:o=null,filter:r=null,longCap:d=2,mix:c=null}={}){let u=hn(e,s).filter(k=>(!i||i.includes(k.type))&&(!o||o.includes(k.skill))&&(!r||r(k))),m=u.filter(k=>t[k.id]?.n&&t[k.id].due<=s).sort((k,T)=>t[k.id].b-t[T.id].b||t[k.id].due-t[T.id].due),l=vh(u.filter(k=>!t[k.id]?.n),a),p=[],w=0;for(let k of[...m,...l]){if(p.length>=n)break;if(Vs.has(k.type)){if(w>=d)continue;w++}p.push(k)}if(c&&p.length){let k=Math.min(c.per,p.length),T=[...m,...l].filter(y=>c.filter(y)&&!p.includes(y)&&!Vs.has(y.type));for(let y=p.length-1;y>=0&&p.filter(c.filter).length<k&&T.length;y--){let W=p[y];!c.filter(W)&&!Vs.has(W.type)&&!t[W.id]?.n&&(p[y]=T.shift())}}let x=!1;if(!p.length){x=!0;let k=u.every(y=>Vs.has(y.type)),T=u.filter(y=>k||!Vs.has(y.type)).sort((y,W)=>(t[y.id]?.b??0)-(t[W.id]?.b??0)||(t[y.id]?.due??0)-(t[W.id]?.due??0));p.push(...T.slice(0,n))}return{items:p,extra:x,due:m.length,fresh:l.length}}function Ni(e,t,n=Date.now()){let s=0,a=0,i=1/0;for(let o of hn(e,n)){let r=t[o.id];r?.n?r.due<=n?s++:i=Math.min(i,r.due):a++}return{due:s,fresh:a,next:i}}function Ir(e,t,n=Math.random,s=null){let a=e.mock,i=e.forms?.find(m=>m.id===s);if(i)return{partA:i.items.filter(m=>m.type==="mcq"),partB:i.items.filter(m=>m.type!=="mcq")};let o=m=>t[m.id]?.ts||0,r=(m,l)=>m.filter(w=>!l.has(w.id)).sort((w,x)=>o(w)-o(x)||n()-.5).slice(0,3).sort(()=>n()-.5)[0],d=new Set,c=[];for(let m of a.partA.slots){let l=r(hn(e).filter(p=>p.type==="mcq"&&m.includes(p.skill)),d);l&&(d.add(l.id),c.push(l))}let u=[];if(a.partB.kind==="wr")for(let m of a.partB.slots){let l=r(hn(e).filter(p=>m.includes(p.skill)),d);l&&(d.add(l.id),u.push(l))}else u=Object.keys(e.sets).map(l=>({id:l,items:e.items.filter(p=>p.type==="fr"&&p.set===l)})).map(l=>({...l,last:Math.max(0,...l.items.map(o))+n()})).sort((l,p)=>l.last-p.last)[0]?.items||[];return{partA:c,partB:u}}function Dr(e,t,n=[]){return e.mock.partB.kind==="fr"?t.reduce((s,a,i)=>s+(a||0)*(n[i]?.scale??e.mock.partB.scale),0):t.reduce((s,a)=>s+(a||0),0)}var xt=e=>e.type==="fr"?1:(e.rows||[]).reduce((t,n)=>t+(n.max??(n.levels?n.levels.length-1:1)),0);function Ri(e,t){let n=e.mock.partB.kind;return n==="fr"?t.reduce((s,a)=>s+(a.scale??e.mock.partB.scale),0):n==="rubric"?t.reduce((s,a)=>s+xt(a),0):t.length*e.mock.partB.points}function Oi(e){return String(e??"").replace(/\r\n/g,`
`).split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/^\n+|\n+$/g,"")}function Hi(e){return String(e??"").trim().toLowerCase().replace(/^["']|["']$/g,"").replace(/\s+/g," ")}var kh={id:"csp-q3",lazy:()=>import("./bundle/csp-q3-O4VCFT65.js")},xh={id:"cyber-u2",lazy:()=>import("./bundle/cyber-u2-U4AEAD2N.js")},Ah={id:"csa",lazy:()=>import("./bundle/csa-KI43XE3J.js")},Bi={id:"whap",lazy:()=>import("./bundle/whap-OXCYIESV.js")},Fi={id:"calc",lazy:()=>import("./bundle/calc-XKBXG5LY.js")},Ch={id:"calcbc",lazy:()=>import("./bundle/calcbc-QNTVCLIR.js")},qr={id:"gov",lazy:()=>import("./bundle/gov-NOZWFJZX.js")},Sh={id:"precalc",lazy:()=>import("./bundle/precalc-NFQIVE2Q.js")},$h={id:"phys1",lazy:()=>import("./bundle/phys1-Y7RXX2ZQ.js")},Lh={id:"apush",lazy:()=>import("./bundle/apush-FCVVFD3D.js")},Bt=[{id:"csp",name:"AP Computer Science Principles",short:"AP CSP",period:"Period D",book:!0,course:!0,decks:[kh]},{id:"csa",name:"AP Computer Science A",short:"AP CSA",period:"Period B",book:!1,decks:[Ah]},{id:"cyber",name:"AP Cybersecurity",short:"AP Cyber",period:"Period F",book:!1,decks:[xh]},{id:"whap",name:"AP World History: Modern",short:"AP World (B)",period:"Period B",book:!1,passwords:!0,decks:[Bi]},{id:"whap-c",name:"AP World History: Modern",short:"AP World (C)",period:"Period C",book:!1,passwords:!0,decks:[Bi]},{id:"whap-d",name:"AP World History: Modern",short:"AP World (D)",period:"Period D",book:!1,passwords:!0,decks:[Bi]},{id:"calc-a",name:"AP Calculus AB",short:"AP Calc AB (A)",period:"Period A",book:!1,passwords:!0,decks:[Fi]},{id:"calc",name:"AP Calculus AB",short:"AP Calc AB (B)",period:"Period B",book:!1,passwords:!0,decks:[Fi]},{id:"calc-d",name:"AP Calculus AB",short:"AP Calc AB (D)",period:"Period D",book:!1,passwords:!0,decks:[Fi]},{id:"gov-b",name:"AP U.S. Government and Politics",short:"AP Gov (B)",period:"Period B",book:!1,passwords:!0,decks:[qr]},{id:"gov-h",name:"AP U.S. Government and Politics",short:"AP Gov (H)",period:"Period H",book:!1,passwords:!0,decks:[qr]},{id:"precalc",name:"AP Precalculus",short:"AP Precalc",period:"Sections to come",book:!1,passwords:!0,decks:[Sh]},{id:"phys1",name:"AP Physics 1",short:"AP Physics 1",period:"Sections to come",book:!1,passwords:!0,decks:[$h]},{id:"apush",name:"AP U.S. History",short:"AP U.S. History",period:"Sections to come",book:!1,passwords:!0,decks:[Lh]},{id:"calcbc",name:"AP Calculus BC",short:"AP Calc BC",period:"Sections to come",book:!1,passwords:!0,decks:[Ch]}],os=e=>Bt.find(t=>t.id===e),zi=e=>(e?.courses?.length?e.courses:["csp"]).filter(t=>os(t));async function Pr(e){if(!e.lazy)return e;let t=e.lazy;return e.loading||(e.loading=t().then(n=>{Object.assign(e,n.default),delete e.lazy,delete e.loading})),await e.loading,e}var Wr=[["title","Title"],["source","Source line"],["lead","Lead-in"],["stem","Stem"],["classes","Classes (code)"],["methods","Methods (code)"],["code","Code"],["log","Log"],["given","Given code"],["sample","Sample output"],["listII","List (ii)"],["question","Question"],["prompt","Prompt"],["choices","Choices"],["answer","Answer"],["why","Explanation"],["earns","Earns the point"],["yes","Answers that earn the point"],["no","Answers that do not"],["example","An answer that earns the point"],["notExample","An answer that does not"],["solution","Solution"],["model","Model answer"],["evidence","Evidence a strong essay could use"],["docs","What each document offers"],["notes","Notes"],["note","Note"]],Nr=e=>typeof e=="string"||Array.isArray(e)&&e.every(t=>typeof t=="string"),Us=e=>Wr.filter(([t])=>t in e&&Nr(e[t])&&!(t==="answer"&&typeof e[t]!="string")),$a=(e,t)=>`${e.id}:${t.id}`,Sa=e=>JSON.parse(JSON.stringify(e)),Gs=new WeakMap;function ji(e){for(let t of e){if(t.lazy||Gs.has(t))continue;let n=new Map;for(let s of[...t.items,...(t.forms||[]).flatMap(a=>a.items)])n.set(s.id,Sa(s));Gs.set(t,{items:[...t.items],forms:(t.forms||[]).map(s=>({form:s,items:[...s.items],total:s.total})),original:n})}}function Yi(e){let t=Gs.get(e);return[...t.items.map(n=>({it:n,form:null})),...t.forms.flatMap(n=>n.items.map(s=>({it:s,form:n.form})))]}var La=(e,t)=>Gs.get(e)?.original.get(t.id);function Th(e,t){return t.type==="fr"?e.mock?.partB?.kind==="fr"?t.scale??e.mock.partB.scale:1:t.rows&&t.type!=="trace"?xt(t):e.mock?.partA?.points??1}function Xs(e,t){let n=new Map(t.map(s=>[s.id,s]));for(let s of e){let a=Gs.get(s);if(a){for(let{it:i}of Yi(s)){let o=a.original.get(i.id),r=n.get($a(s,i));for(let[d]of Wr)d in o&&(i[d]=Sa(o[d]));if("answer"in o&&(i.answer=Sa(o.answer)),delete i.edited,delete i.hidden,!!r){for(let[d,c]of Object.entries(r.fields||{}))d in o&&Nr(c)&&(i[d]=Sa(c));typeof o.answer=="number"&&Number.isInteger(r.answer)&&r.answer>=0&&r.answer<(i.choices||[]).length&&(i.answer=r.answer),i.edited={by:r.by||"",ts:r.ts||0},r.hidden&&(i.hidden=!0)}}s.items=a.items.filter(i=>!i.hidden);for(let i of a.forms){i.form.items=i.items.filter(d=>!d.hidden);let o=i.items.filter(d=>d.hidden).reduce((d,c)=>d+Th(s,c),0),r=i.total??s.mock?.total;(i.total!==void 0||o)&&(i.form.total=r-o)}}}}function Rr(e,t,n,s,a){let i=La(e,t),o={};for(let[d,c]of Object.entries(n))JSON.stringify(c)!==JSON.stringify(i[d])&&(o[d]=c);let r={fields:o};return typeof i.answer=="number"&&s!==i.answer&&(r.answer=s),a&&(r.hidden=!0),Object.keys(o).length||"answer"in r||a?r:null}var tn=class gl{constructor(t,n,s){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=n,this.end=s}static range(t,n){return n?!t||!t.loc||!n.loc||t.loc.lexer!==n.loc.lexer?null:new gl(t.loc.lexer,t.loc.start,n.loc.end):t&&t.loc}},fn=class wl{constructor(t,n){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=n}range(t,n){return new wl(n,tn.range(this,t))}},ue=class yl{constructor(t,n){this.name=void 0,this.position=void 0,this.length=void 0,this.rawMessage=void 0;var s="KaTeX parse error: "+t,a,i,o=n&&n.loc;if(o&&o.start<=o.end){var r=o.lexer.input;a=o.start,i=o.end,a===r.length?s+=" at end of input: ":s+=" at position "+(a+1)+": ";var d=r.slice(a,i).replace(/[^]/g,"$&\u0332"),c;a>15?c="\u2026"+r.slice(a-15,a):c=r.slice(0,a);var u;i+15<r.length?u=r.slice(i,i+15)+"\u2026":u=r.slice(i),s+=c+d+u}var m=new Error(s);return m.name="ParseError",m.__proto__=yl.prototype,m.position=a,a!=null&&i!=null&&(m.length=i-a),m.rawMessage=t,m}};ue.prototype.__proto__=Error.prototype;var Eh=function(e,t){return e.indexOf(t)!==-1},Mh=function(e,t){return e===void 0?t:e},Ih=/([A-Z])/g,Dh=function(e){return e.replace(Ih,"-$1").toLowerCase()},qh={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},Ph=/[&><"']/g;function Wh(e){return String(e).replace(Ph,t=>qh[t])}var bl=function e(t){return t.type==="ordgroup"||t.type==="color"?t.body.length===1?e(t.body[0]):t:t.type==="font"?e(t.body):t},Nh=function(e){var t=bl(e);return t.type==="mathord"||t.type==="textord"||t.type==="atom"},Rh=function(e){if(!e)throw new Error("Expected non-null, but got "+String(e));return e},Oh=function(e){var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},$e={contains:Eh,deflt:Mh,escape:Wh,hyphenate:Dh,getBaseElem:bl,isCharacterBox:Nh,protocolFromUrl:Oh},Ha={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function Hh(e){if(e.default)return e.default;var t=e.type,n=Array.isArray(t)?t[0]:t;if(typeof n!="string")return n.enum[0];switch(n){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{}}}var mo=class{constructor(e){this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var t in Ha)if(Ha.hasOwnProperty(t)){var n=Ha[t];this[t]=e[t]!==void 0?n.processor?n.processor(e[t]):e[t]:Hh(n)}}reportNonstrict(e,t,n){var s=this.strict;if(typeof s=="function"&&(s=s(e,t,n)),!(!s||s==="ignore")){if(s===!0||s==="error")throw new ue("LaTeX-incompatible input and strict mode is set to 'error': "+(t+" ["+e+"]"),n);s==="warn"?typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")):typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]"))}}useStrictBehavior(e,t,n){var s=this.strict;if(typeof s=="function")try{s=s(e,t,n)}catch{s="error"}return!s||s==="ignore"?!1:s===!0||s==="error"?!0:s==="warn"?(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(t+" ["+e+"]")),!1):(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+s+"': "+t+" ["+e+"]")),!1)}isTrusted(e){if(e.url&&!e.protocol){var t=$e.protocolFromUrl(e.url);if(t==null)return!1;e.protocol=t}var n=typeof this.trust=="function"?this.trust(e):this.trust;return!!n}},Gn=class{constructor(e,t,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=n}sup(){return un[Bh[this.id]]}sub(){return un[Fh[this.id]]}fracNum(){return un[zh[this.id]]}fracDen(){return un[jh[this.id]]}cramp(){return un[Yh[this.id]]}text(){return un[Vh[this.id]]}isTight(){return this.size>=2}},fo=0,Fa=1,ks=2,Wn=3,Js=4,_t=5,xs=6,Mt=7,un=[new Gn(fo,0,!1),new Gn(Fa,0,!0),new Gn(ks,1,!1),new Gn(Wn,1,!0),new Gn(Js,2,!1),new Gn(_t,2,!0),new Gn(xs,3,!1),new Gn(Mt,3,!0)],Bh=[Js,_t,Js,_t,xs,Mt,xs,Mt],Fh=[_t,_t,_t,_t,Mt,Mt,Mt,Mt],zh=[ks,Wn,Js,_t,xs,Mt,xs,Mt],jh=[Wn,Wn,_t,_t,Mt,Mt,Mt,Mt],Yh=[Fa,Fa,Wn,Wn,_t,_t,Mt,Mt],Vh=[fo,Fa,ks,Wn,ks,Wn,ks,Wn],Te={DISPLAY:un[fo],TEXT:un[ks],SCRIPT:un[Js],SCRIPTSCRIPT:un[xs]},ao=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function Gh(e){for(var t=0;t<ao.length;t++)for(var n=ao[t],s=0;s<n.blocks.length;s++){var a=n.blocks[s];if(e>=a[0]&&e<=a[1])return n.name}return null}var Ba=[];ao.forEach(e=>e.blocks.forEach(t=>Ba.push(...t)));function vl(e){for(var t=0;t<Ba.length;t+=2)if(e>=Ba[t]&&e<=Ba[t+1])return!0;return!1}var vs=80,Uh=function(e,t){return"M95,"+(622+e+t)+`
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
M`+(834+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},Xh=function(e,t){return"M263,"+(601+e+t)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},_h=function(e,t){return"M983 "+(10+e+t)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"},Kh=function(e,t){return"M424,"+(2398+e+t)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+t+`
h400000v`+(40+e)+"h-400000z"},Qh=function(e,t){return"M473,"+(2713+e+t)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+t+"h400000v"+(40+e)+"H1017.7z"},Zh=function(e){var t=e/2;return"M400000 "+e+" H0 L"+t+" 0 l65 45 L145 "+(e-80)+" H400000z"},Jh=function(e,t,n){var s=n-54-t-e;return"M702 "+(e+t)+"H400000"+(40+e)+`
H742v`+s+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+t+"H400000v"+(40+e)+"H742z"},eu=function(e,t,n){t=1e3*t;var s="";switch(e){case"sqrtMain":s=Uh(t,vs);break;case"sqrtSize1":s=Xh(t,vs);break;case"sqrtSize2":s=_h(t,vs);break;case"sqrtSize3":s=Kh(t,vs);break;case"sqrtSize4":s=Qh(t,vs);break;case"sqrtTall":s=Jh(t,vs,n)}return s},tu=function(e,t){switch(e){case"\u239C":return"M291 0 H417 V"+t+" H291z M291 0 H417 V"+t+" H291z";case"\u2223":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z";case"\u2225":return"M145 0 H188 V"+t+" H145z M145 0 H188 V"+t+" H145z"+("M367 0 H410 V"+t+" H367z M367 0 H410 V"+t+" H367z");case"\u239F":return"M457 0 H583 V"+t+" H457z M457 0 H583 V"+t+" H457z";case"\u23A2":return"M319 0 H403 V"+t+" H319z M319 0 H403 V"+t+" H319z";case"\u23A5":return"M263 0 H347 V"+t+" H263z M263 0 H347 V"+t+" H263z";case"\u23AA":return"M384 0 H504 V"+t+" H384z M384 0 H504 V"+t+" H384z";case"\u23D0":return"M312 0 H355 V"+t+" H312z M312 0 H355 V"+t+" H312z";case"\u2016":return"M257 0 H300 V"+t+" H257z M257 0 H300 V"+t+" H257z"+("M478 0 H521 V"+t+" H478z M478 0 H521 V"+t+" H478z");default:return""}},Or={doubleleftarrow:`M262 157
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
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},nu=function(e,t){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+` v1759 h347 v-84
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
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}},ta=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return $e.contains(this.classes,e)}toNode(){for(var e=document.createDocumentFragment(),t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){for(var e="",t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){var e=t=>t.toText();return this.children.map(e).join("")}},pn={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},Ta={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Hr={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function su(e,t){pn[e]=t}function go(e,t,n){if(!pn[t])throw new Error("Font metrics not found for font: "+t+".");var s=e.charCodeAt(0),a=pn[t][s];if(!a&&e[0]in Hr&&(s=Hr[e[0]].charCodeAt(0),a=pn[t][s]),!a&&n==="text"&&vl(s)&&(a=pn[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var Vi={};function au(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!Vi[t]){var n=Vi[t]={cssEmPerMu:Ta.quad[t]/18};for(var s in Ta)Ta.hasOwnProperty(s)&&(n[s]=Ta[s][t])}return Vi[t]}var iu=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Br=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Fr=function(e,t){return t.size<2?e:iu[e-1][t.size-1]},kl=class ls{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||ls.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=Br[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var n={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};for(var s in t)t.hasOwnProperty(s)&&(n[s]=t[s]);return new ls(n)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:Fr(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:Br[t-1]})}havingBaseStyle(t){t=t||this.style.text();var n=Fr(ls.BASESIZE,t);return this.size===n&&this.textSize===ls.BASESIZE&&this.style===t?this:this.extend({style:t,size:n})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==ls.BASESIZE?["sizing","reset-size"+this.size,"size"+ls.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=au(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};kl.BASESIZE=6;var io={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},ou={ex:!0,em:!0,mu:!0},xl=function(e){return typeof e!="string"&&(e=e.unit),e in io||e in ou||e==="ex"},ot=function(e,t){var n;if(e.unit in io)n=io[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if(e.unit==="mu")n=t.fontMetrics().cssEmPerMu;else{var s;if(t.style.isTight()?s=t.havingStyle(t.style.text()):s=t,e.unit==="ex")n=s.fontMetrics().xHeight;else if(e.unit==="em")n=s.fontMetrics().quad;else throw new ue("Invalid unit: '"+e.unit+"'");s!==t&&(n*=s.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*n,t.maxSize)},me=function(e){return+e.toFixed(4)+"em"},_n=function(e){return e.filter(t=>t).join(" ")},Al=function(e,t,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},t){t.style.isTight()&&this.classes.push("mtight");var s=t.getColor();s&&(this.style.color=s)}},Cl=function(e){var t=document.createElement(e);t.className=_n(this.classes);for(var n in this.style)this.style.hasOwnProperty(n)&&(t.style[n]=this.style[n]);for(var s in this.attributes)this.attributes.hasOwnProperty(s)&&t.setAttribute(s,this.attributes[s]);for(var a=0;a<this.children.length;a++)t.appendChild(this.children[a].toNode());return t},ru=/[\s"'>/=\x00-\x1f]/,Sl=function(e){var t="<"+e;this.classes.length&&(t+=' class="'+$e.escape(_n(this.classes))+'"');var n="";for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=$e.hyphenate(s)+":"+this.style[s]+";");n&&(t+=' style="'+$e.escape(n)+'"');for(var a in this.attributes)if(this.attributes.hasOwnProperty(a)){if(ru.test(a))throw new ue("Invalid attribute name '"+a+"'");t+=" "+a+'="'+$e.escape(this.attributes[a])+'"'}t+=">";for(var i=0;i<this.children.length;i++)t+=this.children[i].toMarkup();return t+="</"+e+">",t},na=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,Al.call(this,e,n,s),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return $e.contains(this.classes,e)}toNode(){return Cl.call(this,"span")}toMarkup(){return Sl.call(this,"span")}},wo=class{constructor(e,t,n,s){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Al.call(this,t,s),this.children=n||[],this.setAttribute("href",e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return $e.contains(this.classes,e)}toNode(){return Cl.call(this,"a")}toMarkup(){return Sl.call(this,"a")}},lu=class{constructor(e,t,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=["mord"],this.style=n}hasClass(e){return $e.contains(this.classes,e)}toNode(){var e=document.createElement("img");e.src=this.src,e.alt=this.alt,e.className="mord";for(var t in this.style)this.style.hasOwnProperty(t)&&(e.style[t]=this.style[t]);return e}toMarkup(){var e='<img src="'+$e.escape(this.src)+'"'+(' alt="'+$e.escape(this.alt)+'"'),t="";for(var n in this.style)this.style.hasOwnProperty(n)&&(t+=$e.hyphenate(n)+":"+this.style[n]+";");return t&&(e+=' style="'+$e.escape(t)+'"'),e+="'/>",e}},cu={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},Kt=class{constructor(e,t,n,s,a,i,o,r){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=n||0,this.italic=s||0,this.skew=a||0,this.width=i||0,this.classes=o||[],this.style=r||{},this.maxFontSize=0;var d=Gh(this.text.charCodeAt(0));d&&this.classes.push(d+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=cu[this.text])}hasClass(e){return $e.contains(this.classes,e)}toNode(){var e=document.createTextNode(this.text),t=null;this.italic>0&&(t=document.createElement("span"),t.style.marginRight=me(this.italic)),this.classes.length>0&&(t=t||document.createElement("span"),t.className=_n(this.classes));for(var n in this.style)this.style.hasOwnProperty(n)&&(t=t||document.createElement("span"),t.style[n]=this.style[n]);return t?(t.appendChild(e),t):e}toMarkup(){var e=!1,t="<span";this.classes.length&&(e=!0,t+=' class="',t+=$e.escape(_n(this.classes)),t+='"');var n="";this.italic>0&&(n+="margin-right:"+this.italic+"em;");for(var s in this.style)this.style.hasOwnProperty(s)&&(n+=$e.hyphenate(s)+":"+this.style[s]+";");n&&(e=!0,t+=' style="'+$e.escape(n)+'"');var a=$e.escape(this.text);return e?(t+=">",t+=a,t+="</span>",t):a}},Rn=class{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);for(var s=0;s<this.children.length;s++)t.appendChild(this.children[s].toNode());return t}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+$e.escape(this.attributes[t])+'"');e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</svg>",e}},Kn=class{constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"path");return this.alternate?t.setAttribute("d",this.alternate):t.setAttribute("d",Or[this.pathName]),t}toMarkup(){return this.alternate?'<path d="'+$e.escape(this.alternate)+'"/>':'<path d="'+$e.escape(Or[this.pathName])+'"/>'}},oo=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"line");for(var n in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,n)&&t.setAttribute(n,this.attributes[n]);return t}toMarkup(){var e="<line";for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="'+$e.escape(this.attributes[t])+'"');return e+="/>",e}};function zr(e){if(e instanceof Kt)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function du(e){if(e instanceof na)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var hu={bin:1,close:1,inner:1,open:1,punct:1,rel:1},uu={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1},tt={math:{},text:{}};function h(e,t,n,s,a,i){tt[e][a]={font:t,group:n,replace:s},i&&s&&(tt[e][s]=tt[e][a])}var f="math",ie="text",b="main",D="ams",nt="accent-token",ye="bin",It="close",As="inner",Le="mathord",ut="op-token",zt="open",Ga="punct",q="rel",Bn="spacing",F="textord";h(f,b,q,"\u2261","\\equiv",!0);h(f,b,q,"\u227A","\\prec",!0);h(f,b,q,"\u227B","\\succ",!0);h(f,b,q,"\u223C","\\sim",!0);h(f,b,q,"\u22A5","\\perp");h(f,b,q,"\u2AAF","\\preceq",!0);h(f,b,q,"\u2AB0","\\succeq",!0);h(f,b,q,"\u2243","\\simeq",!0);h(f,b,q,"\u2223","\\mid",!0);h(f,b,q,"\u226A","\\ll",!0);h(f,b,q,"\u226B","\\gg",!0);h(f,b,q,"\u224D","\\asymp",!0);h(f,b,q,"\u2225","\\parallel");h(f,b,q,"\u22C8","\\bowtie",!0);h(f,b,q,"\u2323","\\smile",!0);h(f,b,q,"\u2291","\\sqsubseteq",!0);h(f,b,q,"\u2292","\\sqsupseteq",!0);h(f,b,q,"\u2250","\\doteq",!0);h(f,b,q,"\u2322","\\frown",!0);h(f,b,q,"\u220B","\\ni",!0);h(f,b,q,"\u221D","\\propto",!0);h(f,b,q,"\u22A2","\\vdash",!0);h(f,b,q,"\u22A3","\\dashv",!0);h(f,b,q,"\u220B","\\owns");h(f,b,Ga,".","\\ldotp");h(f,b,Ga,"\u22C5","\\cdotp");h(f,b,F,"#","\\#");h(ie,b,F,"#","\\#");h(f,b,F,"&","\\&");h(ie,b,F,"&","\\&");h(f,b,F,"\u2135","\\aleph",!0);h(f,b,F,"\u2200","\\forall",!0);h(f,b,F,"\u210F","\\hbar",!0);h(f,b,F,"\u2203","\\exists",!0);h(f,b,F,"\u2207","\\nabla",!0);h(f,b,F,"\u266D","\\flat",!0);h(f,b,F,"\u2113","\\ell",!0);h(f,b,F,"\u266E","\\natural",!0);h(f,b,F,"\u2663","\\clubsuit",!0);h(f,b,F,"\u2118","\\wp",!0);h(f,b,F,"\u266F","\\sharp",!0);h(f,b,F,"\u2662","\\diamondsuit",!0);h(f,b,F,"\u211C","\\Re",!0);h(f,b,F,"\u2661","\\heartsuit",!0);h(f,b,F,"\u2111","\\Im",!0);h(f,b,F,"\u2660","\\spadesuit",!0);h(f,b,F,"\xA7","\\S",!0);h(ie,b,F,"\xA7","\\S");h(f,b,F,"\xB6","\\P",!0);h(ie,b,F,"\xB6","\\P");h(f,b,F,"\u2020","\\dag");h(ie,b,F,"\u2020","\\dag");h(ie,b,F,"\u2020","\\textdagger");h(f,b,F,"\u2021","\\ddag");h(ie,b,F,"\u2021","\\ddag");h(ie,b,F,"\u2021","\\textdaggerdbl");h(f,b,It,"\u23B1","\\rmoustache",!0);h(f,b,zt,"\u23B0","\\lmoustache",!0);h(f,b,It,"\u27EF","\\rgroup",!0);h(f,b,zt,"\u27EE","\\lgroup",!0);h(f,b,ye,"\u2213","\\mp",!0);h(f,b,ye,"\u2296","\\ominus",!0);h(f,b,ye,"\u228E","\\uplus",!0);h(f,b,ye,"\u2293","\\sqcap",!0);h(f,b,ye,"\u2217","\\ast");h(f,b,ye,"\u2294","\\sqcup",!0);h(f,b,ye,"\u25EF","\\bigcirc",!0);h(f,b,ye,"\u2219","\\bullet",!0);h(f,b,ye,"\u2021","\\ddagger");h(f,b,ye,"\u2240","\\wr",!0);h(f,b,ye,"\u2A3F","\\amalg");h(f,b,ye,"&","\\And");h(f,b,q,"\u27F5","\\longleftarrow",!0);h(f,b,q,"\u21D0","\\Leftarrow",!0);h(f,b,q,"\u27F8","\\Longleftarrow",!0);h(f,b,q,"\u27F6","\\longrightarrow",!0);h(f,b,q,"\u21D2","\\Rightarrow",!0);h(f,b,q,"\u27F9","\\Longrightarrow",!0);h(f,b,q,"\u2194","\\leftrightarrow",!0);h(f,b,q,"\u27F7","\\longleftrightarrow",!0);h(f,b,q,"\u21D4","\\Leftrightarrow",!0);h(f,b,q,"\u27FA","\\Longleftrightarrow",!0);h(f,b,q,"\u21A6","\\mapsto",!0);h(f,b,q,"\u27FC","\\longmapsto",!0);h(f,b,q,"\u2197","\\nearrow",!0);h(f,b,q,"\u21A9","\\hookleftarrow",!0);h(f,b,q,"\u21AA","\\hookrightarrow",!0);h(f,b,q,"\u2198","\\searrow",!0);h(f,b,q,"\u21BC","\\leftharpoonup",!0);h(f,b,q,"\u21C0","\\rightharpoonup",!0);h(f,b,q,"\u2199","\\swarrow",!0);h(f,b,q,"\u21BD","\\leftharpoondown",!0);h(f,b,q,"\u21C1","\\rightharpoondown",!0);h(f,b,q,"\u2196","\\nwarrow",!0);h(f,b,q,"\u21CC","\\rightleftharpoons",!0);h(f,D,q,"\u226E","\\nless",!0);h(f,D,q,"\uE010","\\@nleqslant");h(f,D,q,"\uE011","\\@nleqq");h(f,D,q,"\u2A87","\\lneq",!0);h(f,D,q,"\u2268","\\lneqq",!0);h(f,D,q,"\uE00C","\\@lvertneqq");h(f,D,q,"\u22E6","\\lnsim",!0);h(f,D,q,"\u2A89","\\lnapprox",!0);h(f,D,q,"\u2280","\\nprec",!0);h(f,D,q,"\u22E0","\\npreceq",!0);h(f,D,q,"\u22E8","\\precnsim",!0);h(f,D,q,"\u2AB9","\\precnapprox",!0);h(f,D,q,"\u2241","\\nsim",!0);h(f,D,q,"\uE006","\\@nshortmid");h(f,D,q,"\u2224","\\nmid",!0);h(f,D,q,"\u22AC","\\nvdash",!0);h(f,D,q,"\u22AD","\\nvDash",!0);h(f,D,q,"\u22EA","\\ntriangleleft");h(f,D,q,"\u22EC","\\ntrianglelefteq",!0);h(f,D,q,"\u228A","\\subsetneq",!0);h(f,D,q,"\uE01A","\\@varsubsetneq");h(f,D,q,"\u2ACB","\\subsetneqq",!0);h(f,D,q,"\uE017","\\@varsubsetneqq");h(f,D,q,"\u226F","\\ngtr",!0);h(f,D,q,"\uE00F","\\@ngeqslant");h(f,D,q,"\uE00E","\\@ngeqq");h(f,D,q,"\u2A88","\\gneq",!0);h(f,D,q,"\u2269","\\gneqq",!0);h(f,D,q,"\uE00D","\\@gvertneqq");h(f,D,q,"\u22E7","\\gnsim",!0);h(f,D,q,"\u2A8A","\\gnapprox",!0);h(f,D,q,"\u2281","\\nsucc",!0);h(f,D,q,"\u22E1","\\nsucceq",!0);h(f,D,q,"\u22E9","\\succnsim",!0);h(f,D,q,"\u2ABA","\\succnapprox",!0);h(f,D,q,"\u2246","\\ncong",!0);h(f,D,q,"\uE007","\\@nshortparallel");h(f,D,q,"\u2226","\\nparallel",!0);h(f,D,q,"\u22AF","\\nVDash",!0);h(f,D,q,"\u22EB","\\ntriangleright");h(f,D,q,"\u22ED","\\ntrianglerighteq",!0);h(f,D,q,"\uE018","\\@nsupseteqq");h(f,D,q,"\u228B","\\supsetneq",!0);h(f,D,q,"\uE01B","\\@varsupsetneq");h(f,D,q,"\u2ACC","\\supsetneqq",!0);h(f,D,q,"\uE019","\\@varsupsetneqq");h(f,D,q,"\u22AE","\\nVdash",!0);h(f,D,q,"\u2AB5","\\precneqq",!0);h(f,D,q,"\u2AB6","\\succneqq",!0);h(f,D,q,"\uE016","\\@nsubseteqq");h(f,D,ye,"\u22B4","\\unlhd");h(f,D,ye,"\u22B5","\\unrhd");h(f,D,q,"\u219A","\\nleftarrow",!0);h(f,D,q,"\u219B","\\nrightarrow",!0);h(f,D,q,"\u21CD","\\nLeftarrow",!0);h(f,D,q,"\u21CF","\\nRightarrow",!0);h(f,D,q,"\u21AE","\\nleftrightarrow",!0);h(f,D,q,"\u21CE","\\nLeftrightarrow",!0);h(f,D,q,"\u25B3","\\vartriangle");h(f,D,F,"\u210F","\\hslash");h(f,D,F,"\u25BD","\\triangledown");h(f,D,F,"\u25CA","\\lozenge");h(f,D,F,"\u24C8","\\circledS");h(f,D,F,"\xAE","\\circledR");h(ie,D,F,"\xAE","\\circledR");h(f,D,F,"\u2221","\\measuredangle",!0);h(f,D,F,"\u2204","\\nexists");h(f,D,F,"\u2127","\\mho");h(f,D,F,"\u2132","\\Finv",!0);h(f,D,F,"\u2141","\\Game",!0);h(f,D,F,"\u2035","\\backprime");h(f,D,F,"\u25B2","\\blacktriangle");h(f,D,F,"\u25BC","\\blacktriangledown");h(f,D,F,"\u25A0","\\blacksquare");h(f,D,F,"\u29EB","\\blacklozenge");h(f,D,F,"\u2605","\\bigstar");h(f,D,F,"\u2222","\\sphericalangle",!0);h(f,D,F,"\u2201","\\complement",!0);h(f,D,F,"\xF0","\\eth",!0);h(ie,b,F,"\xF0","\xF0");h(f,D,F,"\u2571","\\diagup");h(f,D,F,"\u2572","\\diagdown");h(f,D,F,"\u25A1","\\square");h(f,D,F,"\u25A1","\\Box");h(f,D,F,"\u25CA","\\Diamond");h(f,D,F,"\xA5","\\yen",!0);h(ie,D,F,"\xA5","\\yen",!0);h(f,D,F,"\u2713","\\checkmark",!0);h(ie,D,F,"\u2713","\\checkmark");h(f,D,F,"\u2136","\\beth",!0);h(f,D,F,"\u2138","\\daleth",!0);h(f,D,F,"\u2137","\\gimel",!0);h(f,D,F,"\u03DD","\\digamma",!0);h(f,D,F,"\u03F0","\\varkappa");h(f,D,zt,"\u250C","\\@ulcorner",!0);h(f,D,It,"\u2510","\\@urcorner",!0);h(f,D,zt,"\u2514","\\@llcorner",!0);h(f,D,It,"\u2518","\\@lrcorner",!0);h(f,D,q,"\u2266","\\leqq",!0);h(f,D,q,"\u2A7D","\\leqslant",!0);h(f,D,q,"\u2A95","\\eqslantless",!0);h(f,D,q,"\u2272","\\lesssim",!0);h(f,D,q,"\u2A85","\\lessapprox",!0);h(f,D,q,"\u224A","\\approxeq",!0);h(f,D,ye,"\u22D6","\\lessdot");h(f,D,q,"\u22D8","\\lll",!0);h(f,D,q,"\u2276","\\lessgtr",!0);h(f,D,q,"\u22DA","\\lesseqgtr",!0);h(f,D,q,"\u2A8B","\\lesseqqgtr",!0);h(f,D,q,"\u2251","\\doteqdot");h(f,D,q,"\u2253","\\risingdotseq",!0);h(f,D,q,"\u2252","\\fallingdotseq",!0);h(f,D,q,"\u223D","\\backsim",!0);h(f,D,q,"\u22CD","\\backsimeq",!0);h(f,D,q,"\u2AC5","\\subseteqq",!0);h(f,D,q,"\u22D0","\\Subset",!0);h(f,D,q,"\u228F","\\sqsubset",!0);h(f,D,q,"\u227C","\\preccurlyeq",!0);h(f,D,q,"\u22DE","\\curlyeqprec",!0);h(f,D,q,"\u227E","\\precsim",!0);h(f,D,q,"\u2AB7","\\precapprox",!0);h(f,D,q,"\u22B2","\\vartriangleleft");h(f,D,q,"\u22B4","\\trianglelefteq");h(f,D,q,"\u22A8","\\vDash",!0);h(f,D,q,"\u22AA","\\Vvdash",!0);h(f,D,q,"\u2323","\\smallsmile");h(f,D,q,"\u2322","\\smallfrown");h(f,D,q,"\u224F","\\bumpeq",!0);h(f,D,q,"\u224E","\\Bumpeq",!0);h(f,D,q,"\u2267","\\geqq",!0);h(f,D,q,"\u2A7E","\\geqslant",!0);h(f,D,q,"\u2A96","\\eqslantgtr",!0);h(f,D,q,"\u2273","\\gtrsim",!0);h(f,D,q,"\u2A86","\\gtrapprox",!0);h(f,D,ye,"\u22D7","\\gtrdot");h(f,D,q,"\u22D9","\\ggg",!0);h(f,D,q,"\u2277","\\gtrless",!0);h(f,D,q,"\u22DB","\\gtreqless",!0);h(f,D,q,"\u2A8C","\\gtreqqless",!0);h(f,D,q,"\u2256","\\eqcirc",!0);h(f,D,q,"\u2257","\\circeq",!0);h(f,D,q,"\u225C","\\triangleq",!0);h(f,D,q,"\u223C","\\thicksim");h(f,D,q,"\u2248","\\thickapprox");h(f,D,q,"\u2AC6","\\supseteqq",!0);h(f,D,q,"\u22D1","\\Supset",!0);h(f,D,q,"\u2290","\\sqsupset",!0);h(f,D,q,"\u227D","\\succcurlyeq",!0);h(f,D,q,"\u22DF","\\curlyeqsucc",!0);h(f,D,q,"\u227F","\\succsim",!0);h(f,D,q,"\u2AB8","\\succapprox",!0);h(f,D,q,"\u22B3","\\vartriangleright");h(f,D,q,"\u22B5","\\trianglerighteq");h(f,D,q,"\u22A9","\\Vdash",!0);h(f,D,q,"\u2223","\\shortmid");h(f,D,q,"\u2225","\\shortparallel");h(f,D,q,"\u226C","\\between",!0);h(f,D,q,"\u22D4","\\pitchfork",!0);h(f,D,q,"\u221D","\\varpropto");h(f,D,q,"\u25C0","\\blacktriangleleft");h(f,D,q,"\u2234","\\therefore",!0);h(f,D,q,"\u220D","\\backepsilon");h(f,D,q,"\u25B6","\\blacktriangleright");h(f,D,q,"\u2235","\\because",!0);h(f,D,q,"\u22D8","\\llless");h(f,D,q,"\u22D9","\\gggtr");h(f,D,ye,"\u22B2","\\lhd");h(f,D,ye,"\u22B3","\\rhd");h(f,D,q,"\u2242","\\eqsim",!0);h(f,b,q,"\u22C8","\\Join");h(f,D,q,"\u2251","\\Doteq",!0);h(f,D,ye,"\u2214","\\dotplus",!0);h(f,D,ye,"\u2216","\\smallsetminus");h(f,D,ye,"\u22D2","\\Cap",!0);h(f,D,ye,"\u22D3","\\Cup",!0);h(f,D,ye,"\u2A5E","\\doublebarwedge",!0);h(f,D,ye,"\u229F","\\boxminus",!0);h(f,D,ye,"\u229E","\\boxplus",!0);h(f,D,ye,"\u22C7","\\divideontimes",!0);h(f,D,ye,"\u22C9","\\ltimes",!0);h(f,D,ye,"\u22CA","\\rtimes",!0);h(f,D,ye,"\u22CB","\\leftthreetimes",!0);h(f,D,ye,"\u22CC","\\rightthreetimes",!0);h(f,D,ye,"\u22CF","\\curlywedge",!0);h(f,D,ye,"\u22CE","\\curlyvee",!0);h(f,D,ye,"\u229D","\\circleddash",!0);h(f,D,ye,"\u229B","\\circledast",!0);h(f,D,ye,"\u22C5","\\centerdot");h(f,D,ye,"\u22BA","\\intercal",!0);h(f,D,ye,"\u22D2","\\doublecap");h(f,D,ye,"\u22D3","\\doublecup");h(f,D,ye,"\u22A0","\\boxtimes",!0);h(f,D,q,"\u21E2","\\dashrightarrow",!0);h(f,D,q,"\u21E0","\\dashleftarrow",!0);h(f,D,q,"\u21C7","\\leftleftarrows",!0);h(f,D,q,"\u21C6","\\leftrightarrows",!0);h(f,D,q,"\u21DA","\\Lleftarrow",!0);h(f,D,q,"\u219E","\\twoheadleftarrow",!0);h(f,D,q,"\u21A2","\\leftarrowtail",!0);h(f,D,q,"\u21AB","\\looparrowleft",!0);h(f,D,q,"\u21CB","\\leftrightharpoons",!0);h(f,D,q,"\u21B6","\\curvearrowleft",!0);h(f,D,q,"\u21BA","\\circlearrowleft",!0);h(f,D,q,"\u21B0","\\Lsh",!0);h(f,D,q,"\u21C8","\\upuparrows",!0);h(f,D,q,"\u21BF","\\upharpoonleft",!0);h(f,D,q,"\u21C3","\\downharpoonleft",!0);h(f,b,q,"\u22B6","\\origof",!0);h(f,b,q,"\u22B7","\\imageof",!0);h(f,D,q,"\u22B8","\\multimap",!0);h(f,D,q,"\u21AD","\\leftrightsquigarrow",!0);h(f,D,q,"\u21C9","\\rightrightarrows",!0);h(f,D,q,"\u21C4","\\rightleftarrows",!0);h(f,D,q,"\u21A0","\\twoheadrightarrow",!0);h(f,D,q,"\u21A3","\\rightarrowtail",!0);h(f,D,q,"\u21AC","\\looparrowright",!0);h(f,D,q,"\u21B7","\\curvearrowright",!0);h(f,D,q,"\u21BB","\\circlearrowright",!0);h(f,D,q,"\u21B1","\\Rsh",!0);h(f,D,q,"\u21CA","\\downdownarrows",!0);h(f,D,q,"\u21BE","\\upharpoonright",!0);h(f,D,q,"\u21C2","\\downharpoonright",!0);h(f,D,q,"\u21DD","\\rightsquigarrow",!0);h(f,D,q,"\u21DD","\\leadsto");h(f,D,q,"\u21DB","\\Rrightarrow",!0);h(f,D,q,"\u21BE","\\restriction");h(f,b,F,"\u2018","`");h(f,b,F,"$","\\$");h(ie,b,F,"$","\\$");h(ie,b,F,"$","\\textdollar");h(f,b,F,"%","\\%");h(ie,b,F,"%","\\%");h(f,b,F,"_","\\_");h(ie,b,F,"_","\\_");h(ie,b,F,"_","\\textunderscore");h(f,b,F,"\u2220","\\angle",!0);h(f,b,F,"\u221E","\\infty",!0);h(f,b,F,"\u2032","\\prime");h(f,b,F,"\u25B3","\\triangle");h(f,b,F,"\u0393","\\Gamma",!0);h(f,b,F,"\u0394","\\Delta",!0);h(f,b,F,"\u0398","\\Theta",!0);h(f,b,F,"\u039B","\\Lambda",!0);h(f,b,F,"\u039E","\\Xi",!0);h(f,b,F,"\u03A0","\\Pi",!0);h(f,b,F,"\u03A3","\\Sigma",!0);h(f,b,F,"\u03A5","\\Upsilon",!0);h(f,b,F,"\u03A6","\\Phi",!0);h(f,b,F,"\u03A8","\\Psi",!0);h(f,b,F,"\u03A9","\\Omega",!0);h(f,b,F,"A","\u0391");h(f,b,F,"B","\u0392");h(f,b,F,"E","\u0395");h(f,b,F,"Z","\u0396");h(f,b,F,"H","\u0397");h(f,b,F,"I","\u0399");h(f,b,F,"K","\u039A");h(f,b,F,"M","\u039C");h(f,b,F,"N","\u039D");h(f,b,F,"O","\u039F");h(f,b,F,"P","\u03A1");h(f,b,F,"T","\u03A4");h(f,b,F,"X","\u03A7");h(f,b,F,"\xAC","\\neg",!0);h(f,b,F,"\xAC","\\lnot");h(f,b,F,"\u22A4","\\top");h(f,b,F,"\u22A5","\\bot");h(f,b,F,"\u2205","\\emptyset");h(f,D,F,"\u2205","\\varnothing");h(f,b,Le,"\u03B1","\\alpha",!0);h(f,b,Le,"\u03B2","\\beta",!0);h(f,b,Le,"\u03B3","\\gamma",!0);h(f,b,Le,"\u03B4","\\delta",!0);h(f,b,Le,"\u03F5","\\epsilon",!0);h(f,b,Le,"\u03B6","\\zeta",!0);h(f,b,Le,"\u03B7","\\eta",!0);h(f,b,Le,"\u03B8","\\theta",!0);h(f,b,Le,"\u03B9","\\iota",!0);h(f,b,Le,"\u03BA","\\kappa",!0);h(f,b,Le,"\u03BB","\\lambda",!0);h(f,b,Le,"\u03BC","\\mu",!0);h(f,b,Le,"\u03BD","\\nu",!0);h(f,b,Le,"\u03BE","\\xi",!0);h(f,b,Le,"\u03BF","\\omicron",!0);h(f,b,Le,"\u03C0","\\pi",!0);h(f,b,Le,"\u03C1","\\rho",!0);h(f,b,Le,"\u03C3","\\sigma",!0);h(f,b,Le,"\u03C4","\\tau",!0);h(f,b,Le,"\u03C5","\\upsilon",!0);h(f,b,Le,"\u03D5","\\phi",!0);h(f,b,Le,"\u03C7","\\chi",!0);h(f,b,Le,"\u03C8","\\psi",!0);h(f,b,Le,"\u03C9","\\omega",!0);h(f,b,Le,"\u03B5","\\varepsilon",!0);h(f,b,Le,"\u03D1","\\vartheta",!0);h(f,b,Le,"\u03D6","\\varpi",!0);h(f,b,Le,"\u03F1","\\varrho",!0);h(f,b,Le,"\u03C2","\\varsigma",!0);h(f,b,Le,"\u03C6","\\varphi",!0);h(f,b,ye,"\u2217","*",!0);h(f,b,ye,"+","+");h(f,b,ye,"\u2212","-",!0);h(f,b,ye,"\u22C5","\\cdot",!0);h(f,b,ye,"\u2218","\\circ",!0);h(f,b,ye,"\xF7","\\div",!0);h(f,b,ye,"\xB1","\\pm",!0);h(f,b,ye,"\xD7","\\times",!0);h(f,b,ye,"\u2229","\\cap",!0);h(f,b,ye,"\u222A","\\cup",!0);h(f,b,ye,"\u2216","\\setminus",!0);h(f,b,ye,"\u2227","\\land");h(f,b,ye,"\u2228","\\lor");h(f,b,ye,"\u2227","\\wedge",!0);h(f,b,ye,"\u2228","\\vee",!0);h(f,b,F,"\u221A","\\surd");h(f,b,zt,"\u27E8","\\langle",!0);h(f,b,zt,"\u2223","\\lvert");h(f,b,zt,"\u2225","\\lVert");h(f,b,It,"?","?");h(f,b,It,"!","!");h(f,b,It,"\u27E9","\\rangle",!0);h(f,b,It,"\u2223","\\rvert");h(f,b,It,"\u2225","\\rVert");h(f,b,q,"=","=");h(f,b,q,":",":");h(f,b,q,"\u2248","\\approx",!0);h(f,b,q,"\u2245","\\cong",!0);h(f,b,q,"\u2265","\\ge");h(f,b,q,"\u2265","\\geq",!0);h(f,b,q,"\u2190","\\gets");h(f,b,q,">","\\gt",!0);h(f,b,q,"\u2208","\\in",!0);h(f,b,q,"\uE020","\\@not");h(f,b,q,"\u2282","\\subset",!0);h(f,b,q,"\u2283","\\supset",!0);h(f,b,q,"\u2286","\\subseteq",!0);h(f,b,q,"\u2287","\\supseteq",!0);h(f,D,q,"\u2288","\\nsubseteq",!0);h(f,D,q,"\u2289","\\nsupseteq",!0);h(f,b,q,"\u22A8","\\models");h(f,b,q,"\u2190","\\leftarrow",!0);h(f,b,q,"\u2264","\\le");h(f,b,q,"\u2264","\\leq",!0);h(f,b,q,"<","\\lt",!0);h(f,b,q,"\u2192","\\rightarrow",!0);h(f,b,q,"\u2192","\\to");h(f,D,q,"\u2271","\\ngeq",!0);h(f,D,q,"\u2270","\\nleq",!0);h(f,b,Bn,"\xA0","\\ ");h(f,b,Bn,"\xA0","\\space");h(f,b,Bn,"\xA0","\\nobreakspace");h(ie,b,Bn,"\xA0","\\ ");h(ie,b,Bn,"\xA0"," ");h(ie,b,Bn,"\xA0","\\space");h(ie,b,Bn,"\xA0","\\nobreakspace");h(f,b,Bn,null,"\\nobreak");h(f,b,Bn,null,"\\allowbreak");h(f,b,Ga,",",",");h(f,b,Ga,";",";");h(f,D,ye,"\u22BC","\\barwedge",!0);h(f,D,ye,"\u22BB","\\veebar",!0);h(f,b,ye,"\u2299","\\odot",!0);h(f,b,ye,"\u2295","\\oplus",!0);h(f,b,ye,"\u2297","\\otimes",!0);h(f,b,F,"\u2202","\\partial",!0);h(f,b,ye,"\u2298","\\oslash",!0);h(f,D,ye,"\u229A","\\circledcirc",!0);h(f,D,ye,"\u22A1","\\boxdot",!0);h(f,b,ye,"\u25B3","\\bigtriangleup");h(f,b,ye,"\u25BD","\\bigtriangledown");h(f,b,ye,"\u2020","\\dagger");h(f,b,ye,"\u22C4","\\diamond");h(f,b,ye,"\u22C6","\\star");h(f,b,ye,"\u25C3","\\triangleleft");h(f,b,ye,"\u25B9","\\triangleright");h(f,b,zt,"{","\\{");h(ie,b,F,"{","\\{");h(ie,b,F,"{","\\textbraceleft");h(f,b,It,"}","\\}");h(ie,b,F,"}","\\}");h(ie,b,F,"}","\\textbraceright");h(f,b,zt,"{","\\lbrace");h(f,b,It,"}","\\rbrace");h(f,b,zt,"[","\\lbrack",!0);h(ie,b,F,"[","\\lbrack",!0);h(f,b,It,"]","\\rbrack",!0);h(ie,b,F,"]","\\rbrack",!0);h(f,b,zt,"(","\\lparen",!0);h(f,b,It,")","\\rparen",!0);h(ie,b,F,"<","\\textless",!0);h(ie,b,F,">","\\textgreater",!0);h(f,b,zt,"\u230A","\\lfloor",!0);h(f,b,It,"\u230B","\\rfloor",!0);h(f,b,zt,"\u2308","\\lceil",!0);h(f,b,It,"\u2309","\\rceil",!0);h(f,b,F,"\\","\\backslash");h(f,b,F,"\u2223","|");h(f,b,F,"\u2223","\\vert");h(ie,b,F,"|","\\textbar",!0);h(f,b,F,"\u2225","\\|");h(f,b,F,"\u2225","\\Vert");h(ie,b,F,"\u2225","\\textbardbl");h(ie,b,F,"~","\\textasciitilde");h(ie,b,F,"\\","\\textbackslash");h(ie,b,F,"^","\\textasciicircum");h(f,b,q,"\u2191","\\uparrow",!0);h(f,b,q,"\u21D1","\\Uparrow",!0);h(f,b,q,"\u2193","\\downarrow",!0);h(f,b,q,"\u21D3","\\Downarrow",!0);h(f,b,q,"\u2195","\\updownarrow",!0);h(f,b,q,"\u21D5","\\Updownarrow",!0);h(f,b,ut,"\u2210","\\coprod");h(f,b,ut,"\u22C1","\\bigvee");h(f,b,ut,"\u22C0","\\bigwedge");h(f,b,ut,"\u2A04","\\biguplus");h(f,b,ut,"\u22C2","\\bigcap");h(f,b,ut,"\u22C3","\\bigcup");h(f,b,ut,"\u222B","\\int");h(f,b,ut,"\u222B","\\intop");h(f,b,ut,"\u222C","\\iint");h(f,b,ut,"\u222D","\\iiint");h(f,b,ut,"\u220F","\\prod");h(f,b,ut,"\u2211","\\sum");h(f,b,ut,"\u2A02","\\bigotimes");h(f,b,ut,"\u2A01","\\bigoplus");h(f,b,ut,"\u2A00","\\bigodot");h(f,b,ut,"\u222E","\\oint");h(f,b,ut,"\u222F","\\oiint");h(f,b,ut,"\u2230","\\oiiint");h(f,b,ut,"\u2A06","\\bigsqcup");h(f,b,ut,"\u222B","\\smallint");h(ie,b,As,"\u2026","\\textellipsis");h(f,b,As,"\u2026","\\mathellipsis");h(ie,b,As,"\u2026","\\ldots",!0);h(f,b,As,"\u2026","\\ldots",!0);h(f,b,As,"\u22EF","\\@cdots",!0);h(f,b,As,"\u22F1","\\ddots",!0);h(f,b,F,"\u22EE","\\varvdots");h(ie,b,F,"\u22EE","\\varvdots");h(f,b,nt,"\u02CA","\\acute");h(f,b,nt,"\u02CB","\\grave");h(f,b,nt,"\xA8","\\ddot");h(f,b,nt,"~","\\tilde");h(f,b,nt,"\u02C9","\\bar");h(f,b,nt,"\u02D8","\\breve");h(f,b,nt,"\u02C7","\\check");h(f,b,nt,"^","\\hat");h(f,b,nt,"\u20D7","\\vec");h(f,b,nt,"\u02D9","\\dot");h(f,b,nt,"\u02DA","\\mathring");h(f,b,Le,"\uE131","\\@imath");h(f,b,Le,"\uE237","\\@jmath");h(f,b,F,"\u0131","\u0131");h(f,b,F,"\u0237","\u0237");h(ie,b,F,"\u0131","\\i",!0);h(ie,b,F,"\u0237","\\j",!0);h(ie,b,F,"\xDF","\\ss",!0);h(ie,b,F,"\xE6","\\ae",!0);h(ie,b,F,"\u0153","\\oe",!0);h(ie,b,F,"\xF8","\\o",!0);h(ie,b,F,"\xC6","\\AE",!0);h(ie,b,F,"\u0152","\\OE",!0);h(ie,b,F,"\xD8","\\O",!0);h(ie,b,nt,"\u02CA","\\'");h(ie,b,nt,"\u02CB","\\`");h(ie,b,nt,"\u02C6","\\^");h(ie,b,nt,"\u02DC","\\~");h(ie,b,nt,"\u02C9","\\=");h(ie,b,nt,"\u02D8","\\u");h(ie,b,nt,"\u02D9","\\.");h(ie,b,nt,"\xB8","\\c");h(ie,b,nt,"\u02DA","\\r");h(ie,b,nt,"\u02C7","\\v");h(ie,b,nt,"\xA8",'\\"');h(ie,b,nt,"\u02DD","\\H");h(ie,b,nt,"\u25EF","\\textcircled");var $l={"--":!0,"---":!0,"``":!0,"''":!0};h(ie,b,F,"\u2013","--",!0);h(ie,b,F,"\u2013","\\textendash");h(ie,b,F,"\u2014","---",!0);h(ie,b,F,"\u2014","\\textemdash");h(ie,b,F,"\u2018","`",!0);h(ie,b,F,"\u2018","\\textquoteleft");h(ie,b,F,"\u2019","'",!0);h(ie,b,F,"\u2019","\\textquoteright");h(ie,b,F,"\u201C","``",!0);h(ie,b,F,"\u201C","\\textquotedblleft");h(ie,b,F,"\u201D","''",!0);h(ie,b,F,"\u201D","\\textquotedblright");h(f,b,F,"\xB0","\\degree",!0);h(ie,b,F,"\xB0","\\degree");h(ie,b,F,"\xB0","\\textdegree",!0);h(f,b,F,"\xA3","\\pounds");h(f,b,F,"\xA3","\\mathsterling",!0);h(ie,b,F,"\xA3","\\pounds");h(ie,b,F,"\xA3","\\textsterling",!0);h(f,D,F,"\u2720","\\maltese");h(ie,D,F,"\u2720","\\maltese");var jr='0123456789/@."';for(Ea=0;Ea<jr.length;Ea++)Gi=jr.charAt(Ea),h(f,b,F,Gi,Gi);var Gi,Ea,Yr='0123456789!@*()-=+";:?/.,';for(Ma=0;Ma<Yr.length;Ma++)Ui=Yr.charAt(Ma),h(ie,b,F,Ui,Ui);var Ui,Ma,za="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(Ia=0;Ia<za.length;Ia++)_s=za.charAt(Ia),h(f,b,Le,_s,_s),h(ie,b,F,_s,_s);var _s,Ia;h(f,D,F,"C","\u2102");h(ie,D,F,"C","\u2102");h(f,D,F,"H","\u210D");h(ie,D,F,"H","\u210D");h(f,D,F,"N","\u2115");h(ie,D,F,"N","\u2115");h(f,D,F,"P","\u2119");h(ie,D,F,"P","\u2119");h(f,D,F,"Q","\u211A");h(ie,D,F,"Q","\u211A");h(f,D,F,"R","\u211D");h(ie,D,F,"R","\u211D");h(f,D,F,"Z","\u2124");h(ie,D,F,"Z","\u2124");h(f,b,Le,"h","\u210E");h(ie,b,Le,"h","\u210E");var Me="";for(At=0;At<za.length;At++)at=za.charAt(At),Me=String.fromCharCode(55349,56320+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56372+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56424+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56580+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56684+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56736+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56788+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56840+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56944+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),At<26&&(Me=String.fromCharCode(55349,56632+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me),Me=String.fromCharCode(55349,56476+At),h(f,b,Le,at,Me),h(ie,b,F,at,Me));var at,At;Me="\u{1D55C}";h(f,b,Le,"k",Me);h(ie,b,F,"k",Me);for(Un=0;Un<10;Un++)qn=Un.toString(),Me=String.fromCharCode(55349,57294+Un),h(f,b,Le,qn,Me),h(ie,b,F,qn,Me),Me=String.fromCharCode(55349,57314+Un),h(f,b,Le,qn,Me),h(ie,b,F,qn,Me),Me=String.fromCharCode(55349,57324+Un),h(f,b,Le,qn,Me),h(ie,b,F,qn,Me),Me=String.fromCharCode(55349,57334+Un),h(f,b,Le,qn,Me),h(ie,b,F,qn,Me);var qn,Un,ro="\xD0\xDE\xFE";for(Da=0;Da<ro.length;Da++)Ks=ro.charAt(Da),h(f,b,Le,Ks,Ks),h(ie,b,F,Ks,Ks);var Ks,Da,qa=[["mathbf","textbf","Main-Bold"],["mathbf","textbf","Main-Bold"],["mathnormal","textit","Math-Italic"],["mathnormal","textit","Math-Italic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["boldsymbol","boldsymbol","Main-BoldItalic"],["mathscr","textscr","Script-Regular"],["","",""],["","",""],["","",""],["mathfrak","textfrak","Fraktur-Regular"],["mathfrak","textfrak","Fraktur-Regular"],["mathbb","textbb","AMS-Regular"],["mathbb","textbb","AMS-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathboldfrak","textboldfrak","Fraktur-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathitsf","textitsf","SansSerif-Italic"],["mathitsf","textitsf","SansSerif-Italic"],["","",""],["","",""],["mathtt","texttt","Typewriter-Regular"],["mathtt","texttt","Typewriter-Regular"]],Vr=[["mathbf","textbf","Main-Bold"],["","",""],["mathsf","textsf","SansSerif-Regular"],["mathboldsf","textboldsf","SansSerif-Bold"],["mathtt","texttt","Typewriter-Regular"]],pu=function(e,t){var n=e.charCodeAt(0),s=e.charCodeAt(1),a=(n-55296)*1024+(s-56320)+65536,i=t==="math"?0:1;if(119808<=a&&a<120484){var o=Math.floor((a-119808)/26);return[qa[o][2],qa[o][i]]}else if(120782<=a&&a<=120831){var r=Math.floor((a-120782)/10);return[Vr[r][2],Vr[r][i]]}else{if(a===120485||a===120486)return[qa[0][2],qa[0][i]];if(120486<a&&a<120782)return["",""];throw new ue("Unsupported character: "+e)}},Ua=function(e,t,n){return tt[n][e]&&tt[n][e].replace&&(e=tt[n][e].replace),{value:e,metrics:go(e,t,n)}},nn=function(e,t,n,s,a){var i=Ua(e,t,n),o=i.metrics;e=i.value;var r;if(o){var d=o.italic;(n==="text"||s&&s.font==="mathit")&&(d=0),r=new Kt(e,o.height,o.depth,d,o.skew,o.width,a)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+t+"' and mode '"+n+"'")),r=new Kt(e,0,0,0,0,0,a);if(s){r.maxFontSize=s.sizeMultiplier,s.style.isTight()&&r.classes.push("mtight");var c=s.getColor();c&&(r.style.color=c)}return r},mu=function(e,t,n,s){return s===void 0&&(s=[]),n.font==="boldsymbol"&&Ua(e,"Main-Bold",t).metrics?nn(e,"Main-Bold",t,n,s.concat(["mathbf"])):e==="\\"||tt[t][e].font==="main"?nn(e,"Main-Regular",t,n,s):nn(e,"AMS-Regular",t,n,s.concat(["amsrm"]))},fu=function(e,t,n,s,a){return a!=="textord"&&Ua(e,"Math-BoldItalic",t).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},gu=function(e,t,n){var s=e.mode,a=e.text,i=["mord"],o=s==="math"||s==="text"&&t.font,r=o?t.font:t.fontFamily,d="",c="";if(a.charCodeAt(0)===55349&&([d,c]=pu(a,s)),d.length>0)return nn(a,d,s,t,i.concat(c));if(r){var u,m;if(r==="boldsymbol"){var l=fu(a,s,t,i,n);u=l.fontName,m=[l.fontClass]}else o?(u=El[r].fontName,m=[r]):(u=Pa(r,t.fontWeight,t.fontShape),m=[r,t.fontWeight,t.fontShape]);if(Ua(a,u,s).metrics)return nn(a,u,s,t,i.concat(m));if($l.hasOwnProperty(a)&&u.slice(0,10)==="Typewriter"){for(var p=[],w=0;w<a.length;w++)p.push(nn(a[w],u,s,t,i.concat(m)));return Tl(p)}}if(n==="mathord")return nn(a,"Math-Italic",s,t,i.concat(["mathnormal"]));if(n==="textord"){var x=tt[s][a]&&tt[s][a].font;if(x==="ams"){var k=Pa("amsrm",t.fontWeight,t.fontShape);return nn(a,k,s,t,i.concat("amsrm",t.fontWeight,t.fontShape))}else if(x==="main"||!x){var T=Pa("textrm",t.fontWeight,t.fontShape);return nn(a,T,s,t,i.concat(t.fontWeight,t.fontShape))}else{var y=Pa(x,t.fontWeight,t.fontShape);return nn(a,y,s,t,i.concat(y,t.fontWeight,t.fontShape))}}else throw new Error("unexpected type: "+n+" in makeOrd")},wu=(e,t)=>{if(_n(e.classes)!==_n(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize)return!1;if(e.classes.length===1){var n=e.classes[0];if(n==="mbin"||n==="mord")return!1}for(var s in e.style)if(e.style.hasOwnProperty(s)&&e.style[s]!==t.style[s])return!1;for(var a in t.style)if(t.style.hasOwnProperty(a)&&e.style[a]!==t.style[a])return!1;return!0},yu=e=>{for(var t=0;t<e.length-1;t++){var n=e[t],s=e[t+1];n instanceof Kt&&s instanceof Kt&&wu(n,s)&&(n.text+=s.text,n.height=Math.max(n.height,s.height),n.depth=Math.max(n.depth,s.depth),n.italic=s.italic,e.splice(t+1,1),t--)}return e},yo=function(e){for(var t=0,n=0,s=0,a=0;a<e.children.length;a++){var i=e.children[a];i.height>t&&(t=i.height),i.depth>n&&(n=i.depth),i.maxFontSize>s&&(s=i.maxFontSize)}e.height=t,e.depth=n,e.maxFontSize=s},Nt=function(e,t,n,s){var a=new na(e,t,n,s);return yo(a),a},Ll=(e,t,n,s)=>new na(e,t,n,s),bu=function(e,t,n){var s=Nt([e],[],t);return s.height=Math.max(n||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),s.style.borderBottomWidth=me(s.height),s.maxFontSize=1,s},vu=function(e,t,n,s){var a=new wo(e,t,n,s);return yo(a),a},Tl=function(e){var t=new ta(e);return yo(t),t},ku=function(e,t){return e instanceof ta?Nt([],[e],t):e},xu=function(e){if(e.positionType==="individualShift"){for(var t=e.children,n=[t[0]],s=-t[0].shift-t[0].elem.depth,a=s,i=1;i<t.length;i++){var o=-t[i].shift-a-t[i].elem.depth,r=o-(t[i-1].elem.height+t[i-1].elem.depth);a=a+o,n.push({type:"kern",size:r}),n.push(t[i])}return{children:n,depth:s}}var d;if(e.positionType==="top"){for(var c=e.positionData,u=0;u<e.children.length;u++){var m=e.children[u];c-=m.type==="kern"?m.size:m.elem.height+m.elem.depth}d=c}else if(e.positionType==="bottom")d=-e.positionData;else{var l=e.children[0];if(l.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")d=-l.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")d=-l.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:d}},Au=function(e,t){for(var{children:n,depth:s}=xu(e),a=0,i=0;i<n.length;i++){var o=n[i];if(o.type==="elem"){var r=o.elem;a=Math.max(a,r.maxFontSize,r.height)}}a+=2;var d=Nt(["pstrut"],[]);d.style.height=me(a);for(var c=[],u=s,m=s,l=s,p=0;p<n.length;p++){var w=n[p];if(w.type==="kern")l+=w.size;else{var x=w.elem,k=w.wrapperClasses||[],T=w.wrapperStyle||{},y=Nt(k,[d,x],void 0,T);y.style.top=me(-a-l-x.depth),w.marginLeft&&(y.style.marginLeft=w.marginLeft),w.marginRight&&(y.style.marginRight=w.marginRight),c.push(y),l+=x.height+x.depth}u=Math.min(u,l),m=Math.max(m,l)}var W=Nt(["vlist"],c);W.style.height=me(m);var z;if(u<0){var P=Nt([],[]),R=Nt(["vlist"],[P]);R.style.height=me(-u);var U=Nt(["vlist-s"],[new Kt("\u200B")]);z=[Nt(["vlist-r"],[W,U]),Nt(["vlist-r"],[R])]}else z=[Nt(["vlist-r"],[W])];var S=Nt(["vlist-t"],z);return z.length===2&&S.classes.push("vlist-t2"),S.height=m,S.depth=-u,S},Cu=(e,t)=>{var n=Nt(["mspace"],[],t),s=ot(e,t);return n.style.marginRight=me(s),n},Pa=function(e,t,n){var s="";switch(e){case"amsrm":s="AMS";break;case"textrm":s="Main";break;case"textsf":s="SansSerif";break;case"texttt":s="Typewriter";break;default:s=e}var a;return t==="textbf"&&n==="textit"?a="BoldItalic":t==="textbf"?a="Bold":t==="textit"?a="Italic":a="Regular",s+"-"+a},El={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Ml={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Su=function(e,t){var[n,s,a]=Ml[e],i=new Kn(n),o=new Rn([i],{width:me(s),height:me(a),style:"width:"+me(s),viewBox:"0 0 "+1e3*s+" "+1e3*a,preserveAspectRatio:"xMinYMin"}),r=Ll(["overlay"],[o],t);return r.height=a,r.style.height=me(a),r.style.width=me(s),r},K={fontMap:El,makeSymbol:nn,mathsym:mu,makeSpan:Nt,makeSvgSpan:Ll,makeLineSpan:bu,makeAnchor:vu,makeFragment:Tl,wrapFragment:ku,makeVList:Au,makeOrd:gu,makeGlue:Cu,staticSvg:Su,svgData:Ml,tryCombineChars:yu},it={number:3,unit:"mu"},rs={number:4,unit:"mu"},Pn={number:5,unit:"mu"},$u={mord:{mop:it,mbin:rs,mrel:Pn,minner:it},mop:{mord:it,mop:it,mrel:Pn,minner:it},mbin:{mord:rs,mop:rs,mopen:rs,minner:rs},mrel:{mord:Pn,mop:Pn,mopen:Pn,minner:Pn},mopen:{},mclose:{mop:it,mbin:rs,mrel:Pn,minner:it},mpunct:{mord:it,mop:it,mrel:Pn,mopen:it,mclose:it,mpunct:it,minner:it},minner:{mord:it,mop:it,mbin:rs,mrel:Pn,mopen:it,mpunct:it,minner:it}},Lu={mord:{mop:it},mop:{mord:it,mop:it},mbin:{},mrel:{},mopen:{},mclose:{mop:it},mpunct:{},minner:{mop:it}},Il={},ja={},Ya={};function we(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:i,mathmlBuilder:o}=e,r={type:t,numArgs:s.numArgs,argTypes:s.argTypes,allowedInArgument:!!s.allowedInArgument,allowedInText:!!s.allowedInText,allowedInMath:s.allowedInMath===void 0?!0:s.allowedInMath,numOptionalArgs:s.numOptionalArgs||0,infix:!!s.infix,primitive:!!s.primitive,handler:a},d=0;d<n.length;++d)Il[n[d]]=r;t&&(i&&(ja[t]=i),o&&(Ya[t]=o))}function cs(e){var{type:t,htmlBuilder:n,mathmlBuilder:s}=e;we({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:n,mathmlBuilder:s})}var Va=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},dt=function(e){return e.type==="ordgroup"?e.body:[e]},On=K.makeSpan,Tu=["leftmost","mbin","mopen","mrel","mop","mpunct"],Eu=["rightmost","mrel","mclose","mpunct"],Mu={display:Te.DISPLAY,text:Te.TEXT,script:Te.SCRIPT,scriptscript:Te.SCRIPTSCRIPT},Iu={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},mt=function(e,t,n,s){s===void 0&&(s=[null,null]);for(var a=[],i=0;i<e.length;i++){var o=He(e[i],t);if(o instanceof ta){var r=o.children;a.push(...r)}else a.push(o)}if(K.tryCombineChars(a),!n)return a;var d=t;if(e.length===1){var c=e[0];c.type==="sizing"?d=t.havingSize(c.size):c.type==="styling"&&(d=t.havingStyle(Mu[c.style]))}var u=On([s[0]||"leftmost"],[],t),m=On([s[1]||"rightmost"],[],t),l=n==="root";return Gr(a,(p,w)=>{var x=w.classes[0],k=p.classes[0];x==="mbin"&&$e.contains(Eu,k)?w.classes[0]="mord":k==="mbin"&&$e.contains(Tu,x)&&(p.classes[0]="mord")},{node:u},m,l),Gr(a,(p,w)=>{var x=lo(w),k=lo(p),T=x&&k?p.hasClass("mtight")?Lu[x][k]:$u[x][k]:null;if(T)return K.makeGlue(T,d)},{node:u},m,l),a},Gr=function e(t,n,s,a,i){a&&t.push(a);for(var o=0;o<t.length;o++){var r=t[o],d=Dl(r);if(d){e(d.children,n,s,null,i);continue}var c=!r.hasClass("mspace");if(c){var u=n(r,s.node);u&&(s.insertAfter?s.insertAfter(u):(t.unshift(u),o++))}c?s.node=r:i&&r.hasClass("newline")&&(s.node=On(["leftmost"])),s.insertAfter=(m=>l=>{t.splice(m+1,0,l),o++})(o)}a&&t.pop()},Dl=function(e){return e instanceof ta||e instanceof wo||e instanceof na&&e.hasClass("enclosing")?e:null},Du=function e(t,n){var s=Dl(t);if(s){var a=s.children;if(a.length){if(n==="right")return e(a[a.length-1],"right");if(n==="left")return e(a[0],"left")}}return t},lo=function(e,t){return e?(t&&(e=Du(e,t)),Iu[e.classes[0]]||null):null},ea=function(e,t){var n=["nulldelimiter"].concat(e.baseSizingClasses());return On(t.concat(n))},He=function(e,t,n){if(!e)return On();if(ja[e.type]){var s=ja[e.type](e,t);if(n&&t.size!==n.size){s=On(t.sizingClasses(n),[s],t);var a=t.sizeMultiplier/n.sizeMultiplier;s.height*=a,s.depth*=a}return s}else throw new ue("Got group of unknown type: '"+e.type+"'")};function Wa(e,t){var n=On(["base"],e,t),s=On(["strut"]);return s.style.height=me(n.height+n.depth),n.depth&&(s.style.verticalAlign=me(-n.depth)),n.children.unshift(s),n}function co(e,t){var n=null;e.length===1&&e[0].type==="tag"&&(n=e[0].tag,e=e[0].body);var s=mt(e,t,"root"),a;s.length===2&&s[1].hasClass("tag")&&(a=s.pop());for(var i=[],o=[],r=0;r<s.length;r++)if(o.push(s[r]),s[r].hasClass("mbin")||s[r].hasClass("mrel")||s[r].hasClass("allowbreak")){for(var d=!1;r<s.length-1&&s[r+1].hasClass("mspace")&&!s[r+1].hasClass("newline");)r++,o.push(s[r]),s[r].hasClass("nobreak")&&(d=!0);d||(i.push(Wa(o,t)),o=[])}else s[r].hasClass("newline")&&(o.pop(),o.length>0&&(i.push(Wa(o,t)),o=[]),i.push(s[r]));o.length>0&&i.push(Wa(o,t));var c;n?(c=Wa(mt(n,t,!0)),c.classes=["tag"],i.push(c)):a&&i.push(a);var u=On(["katex-html"],i);if(u.setAttribute("aria-hidden","true"),c){var m=c.children[0];m.style.height=me(u.height+u.depth),u.depth&&(m.style.verticalAlign=me(-u.depth))}return u}function ql(e){return new ta(e)}var Ft=class{constructor(e,t,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=n||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&e.setAttribute(t,this.attributes[t]);this.classes.length>0&&(e.className=_n(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof mn&&this.children[n+1]instanceof mn){for(var s=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof mn;)s+=this.children[++n].toText();e.appendChild(new mn(s).toNode())}else e.appendChild(this.children[n].toNode());return e}toMarkup(){var e="<"+this.type;for(var t in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,t)&&(e+=" "+t+'="',e+=$e.escape(this.attributes[t]),e+='"');this.classes.length>0&&(e+=' class ="'+$e.escape(_n(this.classes))+'"'),e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},mn=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return $e.escape(this.toText())}toText(){return this.text}},qu=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",me(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+me(this.width)+'"/>'}toText(){return this.character?this.character:" "}},re={MathNode:Ft,TextNode:mn,SpaceNode:qu,newDocumentFragment:ql},Qt=function(e,t,n){return tt[t][e]&&tt[t][e].replace&&e.charCodeAt(0)!==55349&&!($l.hasOwnProperty(e)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(e=tt[t][e].replace),new re.TextNode(e)},bo=function(e){return e.length===1?e[0]:new re.MathNode("mrow",e)},vo=function(e,t){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold";var n=t.font;if(!n||n==="mathnormal")return null;var s=e.mode;if(n==="mathit")return"italic";if(n==="boldsymbol")return e.type==="textord"?"bold":"bold-italic";if(n==="mathbf")return"bold";if(n==="mathbb")return"double-struck";if(n==="mathsfit")return"sans-serif-italic";if(n==="mathfrak")return"fraktur";if(n==="mathscr"||n==="mathcal")return"script";if(n==="mathsf")return"sans-serif";if(n==="mathtt")return"monospace";var a=e.text;if($e.contains(["\\imath","\\jmath"],a))return null;tt[s][a]&&tt[s][a].replace&&(a=tt[s][a].replace);var i=K.fontMap[n].fontName;return go(a,i,s)?K.fontMap[n].variant:null};function Xi(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof mn&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var n=e.children[0];return n instanceof mn&&n.text===","}else return!1}var Rt=function(e,t,n){if(e.length===1){var s=Je(e[0],t);return n&&s instanceof Ft&&s.type==="mo"&&(s.setAttribute("lspace","0em"),s.setAttribute("rspace","0em")),[s]}for(var a=[],i,o=0;o<e.length;o++){var r=Je(e[o],t);if(r instanceof Ft&&i instanceof Ft){if(r.type==="mtext"&&i.type==="mtext"&&r.getAttribute("mathvariant")===i.getAttribute("mathvariant")){i.children.push(...r.children);continue}else if(r.type==="mn"&&i.type==="mn"){i.children.push(...r.children);continue}else if(Xi(r)&&i.type==="mn"){i.children.push(...r.children);continue}else if(r.type==="mn"&&Xi(i))r.children=[...i.children,...r.children],a.pop();else if((r.type==="msup"||r.type==="msub")&&r.children.length>=1&&(i.type==="mn"||Xi(i))){var d=r.children[0];d instanceof Ft&&d.type==="mn"&&(d.children=[...i.children,...d.children],a.pop())}else if(i.type==="mi"&&i.children.length===1){var c=i.children[0];if(c instanceof mn&&c.text==="\u0338"&&(r.type==="mo"||r.type==="mi"||r.type==="mn")){var u=r.children[0];u instanceof mn&&u.text.length>0&&(u.text=u.text.slice(0,1)+"\u0338"+u.text.slice(1),a.pop())}}}a.push(r),i=r}return a},Qn=function(e,t,n){return bo(Rt(e,t,n))},Je=function(e,t){if(!e)return new re.MathNode("mrow");if(Ya[e.type]){var n=Ya[e.type](e,t);return n}else throw new ue("Got group of unknown type: '"+e.type+"'")};function Ur(e,t,n,s,a){var i=Rt(e,n),o;i.length===1&&i[0]instanceof Ft&&$e.contains(["mrow","mtable"],i[0].type)?o=i[0]:o=new re.MathNode("mrow",i);var r=new re.MathNode("annotation",[new re.TextNode(t)]);r.setAttribute("encoding","application/x-tex");var d=new re.MathNode("semantics",[o,r]),c=new re.MathNode("math",[d]);c.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),s&&c.setAttribute("display","block");var u=a?"katex":"katex-mathml";return K.makeSpan([u],[c])}var Pl=function(e){return new kl({style:e.displayMode?Te.DISPLAY:Te.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},Wl=function(e,t){if(t.displayMode){var n=["katex-display"];t.leqno&&n.push("leqno"),t.fleqn&&n.push("fleqn"),e=K.makeSpan(n,[e])}return e},Pu=function(e,t,n){var s=Pl(n),a;if(n.output==="mathml")return Ur(e,t,s,n.displayMode,!0);if(n.output==="html"){var i=co(e,s);a=K.makeSpan(["katex"],[i])}else{var o=Ur(e,t,s,n.displayMode,!1),r=co(e,s);a=K.makeSpan(["katex"],[o,r])}return Wl(a,n)},Wu=function(e,t,n){var s=Pl(n),a=co(e,s),i=K.makeSpan(["katex"],[a]);return Wl(i,n)},Nu={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},Ru=function(e){var t=new re.MathNode("mo",[new re.TextNode(Nu[e.replace(/^\\/,"")])]);return t.setAttribute("stretchy","true"),t},Ou={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},Hu=function(e){return e.type==="ordgroup"?e.body.length:1},Bu=function(e,t){function n(){var o=4e5,r=e.label.slice(1);if($e.contains(["widehat","widecheck","widetilde","utilde"],r)){var d=e,c=Hu(d.base),u,m,l;if(c>5)r==="widehat"||r==="widecheck"?(u=420,o=2364,l=.42,m=r+"4"):(u=312,o=2340,l=.34,m="tilde4");else{var p=[1,1,2,2,3,3][c];r==="widehat"||r==="widecheck"?(o=[0,1062,2364,2364,2364][p],u=[0,239,300,360,420][p],l=[0,.24,.3,.3,.36,.42][p],m=r+p):(o=[0,600,1033,2339,2340][p],u=[0,260,286,306,312][p],l=[0,.26,.286,.3,.306,.34][p],m="tilde"+p)}var w=new Kn(m),x=new Rn([w],{width:"100%",height:me(l),viewBox:"0 0 "+o+" "+u,preserveAspectRatio:"none"});return{span:K.makeSvgSpan([],[x],t),minWidth:0,height:l}}else{var k=[],T=Ou[r],[y,W,z]=T,P=z/1e3,R=y.length,U,S;if(R===1){var X=T[3];U=["hide-tail"],S=[X]}else if(R===2)U=["halfarrow-left","halfarrow-right"],S=["xMinYMin","xMaxYMin"];else if(R===3)U=["brace-left","brace-center","brace-right"],S=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+R+" children.");for(var j=0;j<R;j++){var L=new Kn(y[j]),N=new Rn([L],{width:"400em",height:me(P),viewBox:"0 0 "+o+" "+z,preserveAspectRatio:S[j]+" slice"}),v=K.makeSvgSpan([U[j]],[N],t);if(R===1)return{span:v,minWidth:W,height:P};v.style.height=me(P),k.push(v)}return{span:K.makeSpan(["stretchy"],k,t),minWidth:W,height:P}}}var{span:s,minWidth:a,height:i}=n();return s.height=i,s.style.height=me(i),a>0&&(s.style.minWidth=me(a)),s},Fu=function(e,t,n,s,a){var i,o=e.height+e.depth+n+s;if(/fbox|color|angl/.test(t)){if(i=K.makeSpan(["stretchy",t],[],a),t==="fbox"){var r=a.color&&a.getColor();r&&(i.style.borderColor=r)}}else{var d=[];/^[bx]cancel$/.test(t)&&d.push(new oo({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(t)&&d.push(new oo({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var c=new Rn(d,{width:"100%",height:me(o)});i=K.makeSvgSpan([],[c],a)}return i.height=o,i.style.height=me(o),i},Hn={encloseSpan:Fu,mathMLnode:Ru,svgSpan:Bu};function qe(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function ko(e){var t=Xa(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function Xa(e){return e&&(e.type==="atom"||uu.hasOwnProperty(e.type))?e:null}var xo=(e,t)=>{var n,s,a;e&&e.type==="supsub"?(s=qe(e.base,"accent"),n=s.base,e.base=n,a=du(He(e,t)),e.base=s):(s=qe(e,"accent"),n=s.base);var i=He(n,t.havingCrampedStyle()),o=s.isShifty&&$e.isCharacterBox(n),r=0;if(o){var d=$e.getBaseElem(n),c=He(d,t.havingCrampedStyle());r=zr(c).skew}var u=s.label==="\\c",m=u?i.height+i.depth:Math.min(i.height,t.fontMetrics().xHeight),l;if(s.isStretchy)l=Hn.svgSpan(s,t),l=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:l,wrapperClasses:["svg-align"],wrapperStyle:r>0?{width:"calc(100% - "+me(2*r)+")",marginLeft:me(2*r)}:void 0}]},t);else{var p,w;s.label==="\\vec"?(p=K.staticSvg("vec",t),w=K.svgData.vec[1]):(p=K.makeOrd({mode:s.mode,text:s.label},t,"textord"),p=zr(p),p.italic=0,w=p.width,u&&(m+=p.depth)),l=K.makeSpan(["accent-body"],[p]);var x=s.label==="\\textcircled";x&&(l.classes.push("accent-full"),m=i.height);var k=r;x||(k-=w/2),l.style.left=me(k),s.label==="\\textcircled"&&(l.style.top=".2em"),l=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-m},{type:"elem",elem:l}]},t)}var T=K.makeSpan(["mord","accent"],[l],t);return a?(a.children[0]=T,a.height=Math.max(T.height,a.height),a.classes[0]="mord",a):T},Nl=(e,t)=>{var n=e.isStretchy?Hn.mathMLnode(e.label):new re.MathNode("mo",[Qt(e.label,e.mode)]),s=new re.MathNode("mover",[Je(e.base,t),n]);return s.setAttribute("accent","true"),s},zu=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));we({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var n=Va(t[0]),s=!zu.test(e.funcName),a=!s||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:s,isShifty:a,base:n}},htmlBuilder:xo,mathmlBuilder:Nl});we({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var n=t[0],s=e.parser.mode;return s==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),s="text"),{type:"accent",mode:s,label:e.funcName,isStretchy:!1,isShifty:!0,base:n}},htmlBuilder:xo,mathmlBuilder:Nl});we({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"accentUnder",mode:n.mode,label:s,base:a}},htmlBuilder:(e,t)=>{var n=He(e.base,t),s=Hn.svgSpan(e,t),a=e.label==="\\utilde"?.12:0,i=K.makeVList({positionType:"top",positionData:n.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:n}]},t);return K.makeSpan(["mord","accentunder"],[i],t)},mathmlBuilder:(e,t)=>{var n=Hn.mathMLnode(e.label),s=new re.MathNode("munder",[Je(e.base,t),n]);return s.setAttribute("accentunder","true"),s}});var Na=e=>{var t=new re.MathNode("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};we({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s,funcName:a}=e;return{type:"xArrow",mode:s.mode,label:a,body:t[0],below:n[0]}},htmlBuilder(e,t){var n=t.style,s=t.havingStyle(n.sup()),a=K.wrapFragment(He(e.body,s,t),t),i=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(i+"-arrow-pad");var o;e.below&&(s=t.havingStyle(n.sub()),o=K.wrapFragment(He(e.below,s,t),t),o.classes.push(i+"-arrow-pad"));var r=Hn.svgSpan(e,t),d=-t.fontMetrics().axisHeight+.5*r.height,c=-t.fontMetrics().axisHeight-.5*r.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(c-=a.depth);var u;if(o){var m=-t.fontMetrics().axisHeight+o.height+.5*r.height+.111;u=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:c},{type:"elem",elem:r,shift:d},{type:"elem",elem:o,shift:m}]},t)}else u=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:a,shift:c},{type:"elem",elem:r,shift:d}]},t);return u.children[0].children[0].children[1].classes.push("svg-align"),K.makeSpan(["mrel","x-arrow"],[u],t)},mathmlBuilder(e,t){var n=Hn.mathMLnode(e.label);n.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var s;if(e.body){var a=Na(Je(e.body,t));if(e.below){var i=Na(Je(e.below,t));s=new re.MathNode("munderover",[n,i,a])}else s=new re.MathNode("mover",[n,a])}else if(e.below){var o=Na(Je(e.below,t));s=new re.MathNode("munder",[n,o])}else s=Na(),s=new re.MathNode("mover",[n,s]);return s}});var ju=K.makeSpan;function Rl(e,t){var n=mt(e.body,t,!0);return ju([e.mclass],n,t)}function Ol(e,t){var n,s=Rt(e.body,t);return e.mclass==="minner"?n=new re.MathNode("mpadded",s):e.mclass==="mord"?e.isCharacterBox?(n=s[0],n.type="mi"):n=new re.MathNode("mi",s):(e.isCharacterBox?(n=s[0],n.type="mo"):n=new re.MathNode("mo",s),e.mclass==="mbin"?(n.attributes.lspace="0.22em",n.attributes.rspace="0.22em"):e.mclass==="mpunct"?(n.attributes.lspace="0em",n.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(n.attributes.lspace="0em",n.attributes.rspace="0em"):e.mclass==="minner"&&(n.attributes.lspace="0.0556em",n.attributes.width="+0.1111em")),n}we({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"mclass",mode:n.mode,mclass:"m"+s.slice(5),body:dt(a),isCharacterBox:$e.isCharacterBox(a)}},htmlBuilder:Rl,mathmlBuilder:Ol});var _a=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};we({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:n}=e;return{type:"mclass",mode:n.mode,mclass:_a(t[0]),body:dt(t[1]),isCharacterBox:$e.isCharacterBox(t[1])}}});we({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:n,funcName:s}=e,a=t[1],i=t[0],o;s!=="\\stackrel"?o=_a(a):o="mrel";var r={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:s!=="\\stackrel",body:dt(a)},d={type:"supsub",mode:i.mode,base:r,sup:s==="\\underset"?null:i,sub:s==="\\underset"?i:null};return{type:"mclass",mode:n.mode,mclass:o,body:[d],isCharacterBox:$e.isCharacterBox(d)}},htmlBuilder:Rl,mathmlBuilder:Ol});we({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"pmb",mode:n.mode,mclass:_a(t[0]),body:dt(t[0])}},htmlBuilder(e,t){var n=mt(e.body,t,!0),s=K.makeSpan([e.mclass],n,t);return s.style.textShadow="0.02em 0.01em 0.04px",s},mathmlBuilder(e,t){var n=Rt(e.body,t),s=new re.MathNode("mstyle",n);return s.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),s}});var Yu={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},Xr=()=>({type:"styling",body:[],mode:"math",style:"display"}),_r=e=>e.type==="textord"&&e.text==="@",Vu=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function Gu(e,t,n){var s=Yu[e];switch(s){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return n.callFunction(s,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=n.callFunction("\\\\cdleft",[t[0]],[]),i={type:"atom",text:s,mode:"math",family:"rel"},o=n.callFunction("\\Big",[i],[]),r=n.callFunction("\\\\cdright",[t[1]],[]),d={type:"ordgroup",mode:"math",body:[a,o,r]};return n.callFunction("\\\\cdparent",[d],[])}case"\\\\cdlongequal":return n.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var c={type:"textord",text:"\\Vert",mode:"math"};return n.callFunction("\\Big",[c],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Uu(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var n=e.fetch().text;if(n==="&"||n==="\\\\")e.consume();else if(n==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new ue("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var s=[],a=[s],i=0;i<t.length;i++){for(var o=t[i],r=Xr(),d=0;d<o.length;d++)if(!_r(o[d]))r.body.push(o[d]);else{s.push(r),d+=1;var c=ko(o[d]).text,u=new Array(2);if(u[0]={type:"ordgroup",mode:"math",body:[]},u[1]={type:"ordgroup",mode:"math",body:[]},!("=|.".indexOf(c)>-1))if("<>AV".indexOf(c)>-1)for(var m=0;m<2;m++){for(var l=!0,p=d+1;p<o.length;p++){if(Vu(o[p],c)){l=!1,d=p;break}if(_r(o[p]))throw new ue("Missing a "+c+" character to complete a CD arrow.",o[p]);u[m].body.push(o[p])}if(l)throw new ue("Missing a "+c+" character to complete a CD arrow.",o[d])}else throw new ue('Expected one of "<>AV=|." after @',o[d]);var w=Gu(c,u,e),x={type:"styling",body:[w],mode:"math",style:"display"};s.push(x),r=Xr()}i%2===0?s.push(r):s.shift(),s=[],a.push(s)}e.gullet.endGroup(),e.gullet.endGroup();var k=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:k,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}we({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"cdlabel",mode:n.mode,side:s.slice(4),label:t[0]}},htmlBuilder(e,t){var n=t.havingStyle(t.style.sup()),s=K.wrapFragment(He(e.label,n,t),t);return s.classes.push("cd-label-"+e.side),s.style.bottom=me(.8-s.depth),s.height=0,s.depth=0,s},mathmlBuilder(e,t){var n=new re.MathNode("mrow",[Je(e.label,t)]);return n=new re.MathNode("mpadded",[n]),n.setAttribute("width","0"),e.side==="left"&&n.setAttribute("lspace","-1width"),n.setAttribute("voffset","0.7em"),n=new re.MathNode("mstyle",[n]),n.setAttribute("displaystyle","false"),n.setAttribute("scriptlevel","1"),n}});we({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:n}=e;return{type:"cdlabelparent",mode:n.mode,fragment:t[0]}},htmlBuilder(e,t){var n=K.wrapFragment(He(e.fragment,t),t);return n.classes.push("cd-vert-arrow"),n},mathmlBuilder(e,t){return new re.MathNode("mrow",[Je(e.fragment,t)])}});we({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:n}=e,s=qe(t[0],"ordgroup"),a=s.body,i="",o=0;o<a.length;o++){var r=qe(a[o],"textord");i+=r.text}var d=parseInt(i),c;if(isNaN(d))throw new ue("\\@char has non-numeric argument "+i);if(d<0||d>=1114111)throw new ue("\\@char with invalid code point "+i);return d<=65535?c=String.fromCharCode(d):(d-=65536,c=String.fromCharCode((d>>10)+55296,(d&1023)+56320)),{type:"textord",mode:n.mode,text:c}}});var Hl=(e,t)=>{var n=mt(e.body,t.withColor(e.color),!1);return K.makeFragment(n)},Bl=(e,t)=>{var n=Rt(e.body,t.withColor(e.color)),s=new re.MathNode("mstyle",n);return s.setAttribute("mathcolor",e.color),s};we({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:n}=e,s=qe(t[0],"color-token").color,a=t[1];return{type:"color",mode:n.mode,color:s,body:dt(a)}},htmlBuilder:Hl,mathmlBuilder:Bl});we({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:n,breakOnTokenText:s}=e,a=qe(t[0],"color-token").color;n.gullet.macros.set("\\current@color",a);var i=n.parseExpression(!0,s);return{type:"color",mode:n.mode,color:a,body:i}},htmlBuilder:Hl,mathmlBuilder:Bl});we({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,n){var{parser:s}=e,a=s.gullet.future().text==="["?s.parseSizeGroup(!0):null,i=!s.settings.displayMode||!s.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:s.mode,newLine:i,size:a&&qe(a,"size").value}},htmlBuilder(e,t){var n=K.makeSpan(["mspace"],[],t);return e.newLine&&(n.classes.push("newline"),e.size&&(n.style.marginTop=me(ot(e.size,t)))),n},mathmlBuilder(e,t){var n=new re.MathNode("mspace");return e.newLine&&(n.setAttribute("linebreak","newline"),e.size&&n.setAttribute("height",me(ot(e.size,t)))),n}});var ho={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},Fl=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new ue("Expected a control sequence",e);return t},Xu=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},zl=(e,t,n,s)=>{var a=e.gullet.macros.get(n.text);a==null&&(n.noexpand=!0,a={tokens:[n],numArgs:0,unexpandable:!e.gullet.isExpandable(n.text)}),e.gullet.macros.set(t,a,s)};we({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:n}=e;t.consumeSpaces();var s=t.fetch();if(ho[s.text])return(n==="\\global"||n==="\\\\globallong")&&(s.text=ho[s.text]),qe(t.parseFunction(),"internal");throw new ue("Invalid token after macro prefix",s)}});we({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=t.gullet.popToken(),a=s.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new ue("Expected a control sequence",s);for(var i=0,o,r=[[]];t.gullet.future().text!=="{";)if(s=t.gullet.popToken(),s.text==="#"){if(t.gullet.future().text==="{"){o=t.gullet.future(),r[i].push("{");break}if(s=t.gullet.popToken(),!/^[1-9]$/.test(s.text))throw new ue('Invalid argument number "'+s.text+'"');if(parseInt(s.text)!==i+1)throw new ue('Argument number "'+s.text+'" out of order');i++,r.push([])}else{if(s.text==="EOF")throw new ue("Expected a macro definition");r[i].push(s.text)}var{tokens:d}=t.gullet.consumeArg();return o&&d.unshift(o),(n==="\\edef"||n==="\\xdef")&&(d=t.gullet.expandTokens(d),d.reverse()),t.gullet.macros.set(a,{tokens:d,numArgs:i,delimiters:r},n===ho[n]),{type:"internal",mode:t.mode}}});we({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=Fl(t.gullet.popToken());t.gullet.consumeSpaces();var a=Xu(t);return zl(t,s,a,n==="\\\\globallet"),{type:"internal",mode:t.mode}}});we({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:n}=e,s=Fl(t.gullet.popToken()),a=t.gullet.popToken(),i=t.gullet.popToken();return zl(t,s,i,n==="\\\\globalfuture"),t.gullet.pushToken(i),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var Qs=function(e,t,n){var s=tt.math[e]&&tt.math[e].replace,a=go(s||e,t,n);if(!a)throw new Error("Unsupported symbol "+e+" and font size "+t+".");return a},Ao=function(e,t,n,s){var a=n.havingBaseStyle(t),i=K.makeSpan(s.concat(a.sizingClasses(n)),[e],n),o=a.sizeMultiplier/n.sizeMultiplier;return i.height*=o,i.depth*=o,i.maxFontSize=a.sizeMultiplier,i},jl=function(e,t,n){var s=t.havingBaseStyle(n),a=(1-t.sizeMultiplier/s.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=me(a),e.height-=a,e.depth+=a},_u=function(e,t,n,s,a,i){var o=K.makeSymbol(e,"Main-Regular",a,s),r=Ao(o,t,s,i);return n&&jl(r,s,t),r},Ku=function(e,t,n,s){return K.makeSymbol(e,"Size"+t+"-Regular",n,s)},Yl=function(e,t,n,s,a,i){var o=Ku(e,t,a,s),r=Ao(K.makeSpan(["delimsizing","size"+t],[o],s),Te.TEXT,s,i);return n&&jl(r,s,Te.TEXT),r},_i=function(e,t,n){var s;t==="Size1-Regular"?s="delim-size1":s="delim-size4";var a=K.makeSpan(["delimsizinginner",s],[K.makeSpan([],[K.makeSymbol(e,t,n)])]);return{type:"elem",elem:a}},Ki=function(e,t,n){var s=pn["Size4-Regular"][e.charCodeAt(0)]?pn["Size4-Regular"][e.charCodeAt(0)][4]:pn["Size1-Regular"][e.charCodeAt(0)][4],a=new Kn("inner",tu(e,Math.round(1e3*t))),i=new Rn([a],{width:me(s),height:me(t),style:"width:"+me(s),viewBox:"0 0 "+1e3*s+" "+Math.round(1e3*t),preserveAspectRatio:"xMinYMin"}),o=K.makeSvgSpan([],[i],n);return o.height=t,o.style.height=me(t),o.style.width=me(s),{type:"elem",elem:o}},uo=.008,Ra={type:"kern",size:-1*uo},Qu=["|","\\lvert","\\rvert","\\vert"],Zu=["\\|","\\lVert","\\rVert","\\Vert"],Vl=function(e,t,n,s,a,i){var o,r,d,c,u="",m=0;o=d=c=e,r=null;var l="Size1-Regular";e==="\\uparrow"?d=c="\u23D0":e==="\\Uparrow"?d=c="\u2016":e==="\\downarrow"?o=d="\u23D0":e==="\\Downarrow"?o=d="\u2016":e==="\\updownarrow"?(o="\\uparrow",d="\u23D0",c="\\downarrow"):e==="\\Updownarrow"?(o="\\Uparrow",d="\u2016",c="\\Downarrow"):$e.contains(Qu,e)?(d="\u2223",u="vert",m=333):$e.contains(Zu,e)?(d="\u2225",u="doublevert",m=556):e==="["||e==="\\lbrack"?(o="\u23A1",d="\u23A2",c="\u23A3",l="Size4-Regular",u="lbrack",m=667):e==="]"||e==="\\rbrack"?(o="\u23A4",d="\u23A5",c="\u23A6",l="Size4-Regular",u="rbrack",m=667):e==="\\lfloor"||e==="\u230A"?(d=o="\u23A2",c="\u23A3",l="Size4-Regular",u="lfloor",m=667):e==="\\lceil"||e==="\u2308"?(o="\u23A1",d=c="\u23A2",l="Size4-Regular",u="lceil",m=667):e==="\\rfloor"||e==="\u230B"?(d=o="\u23A5",c="\u23A6",l="Size4-Regular",u="rfloor",m=667):e==="\\rceil"||e==="\u2309"?(o="\u23A4",d=c="\u23A5",l="Size4-Regular",u="rceil",m=667):e==="("||e==="\\lparen"?(o="\u239B",d="\u239C",c="\u239D",l="Size4-Regular",u="lparen",m=875):e===")"||e==="\\rparen"?(o="\u239E",d="\u239F",c="\u23A0",l="Size4-Regular",u="rparen",m=875):e==="\\{"||e==="\\lbrace"?(o="\u23A7",r="\u23A8",c="\u23A9",d="\u23AA",l="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(o="\u23AB",r="\u23AC",c="\u23AD",d="\u23AA",l="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(o="\u23A7",c="\u23A9",d="\u23AA",l="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(o="\u23AB",c="\u23AD",d="\u23AA",l="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(o="\u23A7",c="\u23AD",d="\u23AA",l="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(o="\u23AB",c="\u23A9",d="\u23AA",l="Size4-Regular");var p=Qs(o,l,a),w=p.height+p.depth,x=Qs(d,l,a),k=x.height+x.depth,T=Qs(c,l,a),y=T.height+T.depth,W=0,z=1;if(r!==null){var P=Qs(r,l,a);W=P.height+P.depth,z=2}var R=w+y+W,U=Math.max(0,Math.ceil((t-R)/(z*k))),S=R+U*z*k,X=s.fontMetrics().axisHeight;n&&(X*=s.sizeMultiplier);var j=S/2-X,L=[];if(u.length>0){var N=S-w-y,v=Math.round(S*1e3),A=nu(u,Math.round(N*1e3)),I=new Kn(u,A),M=(m/1e3).toFixed(3)+"em",O=(v/1e3).toFixed(3)+"em",ee=new Rn([I],{width:M,height:O,viewBox:"0 0 "+m+" "+v}),te=K.makeSvgSpan([],[ee],s);te.height=v/1e3,te.style.width=M,te.style.height=O,L.push({type:"elem",elem:te})}else{if(L.push(_i(c,l,a)),L.push(Ra),r===null){var $=S-w-y+2*uo;L.push(Ki(d,$,s))}else{var Z=(S-w-y-W)/2+2*uo;L.push(Ki(d,Z,s)),L.push(Ra),L.push(_i(r,l,a)),L.push(Ra),L.push(Ki(d,Z,s))}L.push(Ra),L.push(_i(o,l,a))}var ne=s.havingBaseStyle(Te.TEXT),Ne=K.makeVList({positionType:"bottom",positionData:j,children:L},ne);return Ao(K.makeSpan(["delimsizing","mult"],[Ne],ne),Te.TEXT,s,i)},Qi=80,Zi=.08,Ji=function(e,t,n,s,a){var i=eu(e,s,n),o=new Kn(e,i),r=new Rn([o],{width:"400em",height:me(t),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return K.makeSvgSpan(["hide-tail"],[r],a)},Ju=function(e,t){var n=t.havingBaseSizing(),s=_l("\\surd",e*n.sizeMultiplier,Xl,n),a=n.sizeMultiplier,i=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness),o,r=0,d=0,c=0,u;return s.type==="small"?(c=1e3+1e3*i+Qi,e<1?a=1:e<1.4&&(a=.7),r=(1+i+Zi)/a,d=(1+i)/a,o=Ji("sqrtMain",r,c,i,t),o.style.minWidth="0.853em",u=.833/a):s.type==="large"?(c=(1e3+Qi)*Zs[s.size],d=(Zs[s.size]+i)/a,r=(Zs[s.size]+i+Zi)/a,o=Ji("sqrtSize"+s.size,r,c,i,t),o.style.minWidth="1.02em",u=1/a):(r=e+i+Zi,d=e+i,c=Math.floor(1e3*e+i)+Qi,o=Ji("sqrtTall",r,c,i,t),o.style.minWidth="0.742em",u=1.056),o.height=d,o.style.height=me(r),{span:o,advanceWidth:u,ruleWidth:(t.fontMetrics().sqrtRuleThickness+i)*a}},Gl=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"],e0=["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"],Ul=["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"],Zs=[0,1.2,1.8,2.4,3],t0=function(e,t,n,s,a){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),$e.contains(Gl,e)||$e.contains(Ul,e))return Yl(e,t,!1,n,s,a);if($e.contains(e0,e))return Vl(e,Zs[t],!1,n,s,a);throw new ue("Illegal delimiter: '"+e+"'")},n0=[{type:"small",style:Te.SCRIPTSCRIPT},{type:"small",style:Te.SCRIPT},{type:"small",style:Te.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],s0=[{type:"small",style:Te.SCRIPTSCRIPT},{type:"small",style:Te.SCRIPT},{type:"small",style:Te.TEXT},{type:"stack"}],Xl=[{type:"small",style:Te.SCRIPTSCRIPT},{type:"small",style:Te.SCRIPT},{type:"small",style:Te.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],a0=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";throw new Error("Add support for delim type '"+e.type+"' here.")},_l=function(e,t,n,s){for(var a=Math.min(2,3-s.style.size),i=a;i<n.length&&n[i].type!=="stack";i++){var o=Qs(e,a0(n[i]),"math"),r=o.height+o.depth;if(n[i].type==="small"){var d=s.havingBaseStyle(n[i].style);r*=d.sizeMultiplier}if(r>t)return n[i]}return n[n.length-1]},Kl=function(e,t,n,s,a,i){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var o;$e.contains(Ul,e)?o=n0:$e.contains(Gl,e)?o=Xl:o=s0;var r=_l(e,t,o,s);return r.type==="small"?_u(e,r.style,n,s,a,i):r.type==="large"?Yl(e,r.size,n,s,a,i):Vl(e,t,n,s,a,i)},i0=function(e,t,n,s,a,i){var o=s.fontMetrics().axisHeight*s.sizeMultiplier,r=901,d=5/s.fontMetrics().ptPerEm,c=Math.max(t-o,n+o),u=Math.max(c/500*r,2*c-d);return Kl(e,u,!0,s,a,i)},Nn={sqrtImage:Ju,sizedDelim:t0,sizeToMaxHeight:Zs,customSizedDelim:Kl,leftRightDelim:i0},Kr={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},o0=["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."];function Ka(e,t){var n=Xa(e);if(n&&$e.contains(o0,n.text))return n;throw n?new ue("Invalid delimiter '"+n.text+"' after '"+t.funcName+"'",e):new ue("Invalid delimiter type '"+e.type+"'",e)}we({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var n=Ka(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:Kr[e.funcName].size,mclass:Kr[e.funcName].mclass,delim:n.text}},htmlBuilder:(e,t)=>e.delim==="."?K.makeSpan([e.mclass]):Nn.sizedDelim(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(Qt(e.delim,e.mode));var n=new re.MathNode("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?n.setAttribute("fence","true"):n.setAttribute("fence","false"),n.setAttribute("stretchy","true");var s=me(Nn.sizeToMaxHeight[e.size]);return n.setAttribute("minsize",s),n.setAttribute("maxsize",s),n}});function Qr(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}we({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=e.parser.gullet.macros.get("\\current@color");if(n&&typeof n!="string")throw new ue("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:Ka(t[0],e).text,color:n}}});we({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Ka(t[0],e),s=e.parser;++s.leftrightDepth;var a=s.parseExpression(!1);--s.leftrightDepth,s.expect("\\right",!1);var i=qe(s.parseFunction(),"leftright-right");return{type:"leftright",mode:s.mode,body:a,left:n.text,right:i.delim,rightColor:i.color}},htmlBuilder:(e,t)=>{Qr(e);for(var n=mt(e.body,t,!0,["mopen","mclose"]),s=0,a=0,i=!1,o=0;o<n.length;o++)n[o].isMiddle?i=!0:(s=Math.max(n[o].height,s),a=Math.max(n[o].depth,a));s*=t.sizeMultiplier,a*=t.sizeMultiplier;var r;if(e.left==="."?r=ea(t,["mopen"]):r=Nn.leftRightDelim(e.left,s,a,t,e.mode,["mopen"]),n.unshift(r),i)for(var d=1;d<n.length;d++){var c=n[d],u=c.isMiddle;u&&(n[d]=Nn.leftRightDelim(u.delim,s,a,u.options,e.mode,[]))}var m;if(e.right===".")m=ea(t,["mclose"]);else{var l=e.rightColor?t.withColor(e.rightColor):t;m=Nn.leftRightDelim(e.right,s,a,l,e.mode,["mclose"])}return n.push(m),K.makeSpan(["minner"],n,t)},mathmlBuilder:(e,t)=>{Qr(e);var n=Rt(e.body,t);if(e.left!=="."){var s=new re.MathNode("mo",[Qt(e.left,e.mode)]);s.setAttribute("fence","true"),n.unshift(s)}if(e.right!=="."){var a=new re.MathNode("mo",[Qt(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),n.push(a)}return bo(n)}});we({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var n=Ka(t[0],e);if(!e.parser.leftrightDepth)throw new ue("\\middle without preceding \\left",n);return{type:"middle",mode:e.parser.mode,delim:n.text}},htmlBuilder:(e,t)=>{var n;if(e.delim===".")n=ea(t,[]);else{n=Nn.sizedDelim(e.delim,1,t,e.mode,[]);var s={delim:e.delim,options:t};n.isMiddle=s}return n},mathmlBuilder:(e,t)=>{var n=e.delim==="\\vert"||e.delim==="|"?Qt("|","text"):Qt(e.delim,e.mode),s=new re.MathNode("mo",[n]);return s.setAttribute("fence","true"),s.setAttribute("lspace","0.05em"),s.setAttribute("rspace","0.05em"),s}});var Co=(e,t)=>{var n=K.wrapFragment(He(e.body,t),t),s=e.label.slice(1),a=t.sizeMultiplier,i,o=0,r=$e.isCharacterBox(e.body);if(s==="sout")i=K.makeSpan(["stretchy","sout"]),i.height=t.fontMetrics().defaultRuleThickness/a,o=-.5*t.fontMetrics().xHeight;else if(s==="phase"){var d=ot({number:.6,unit:"pt"},t),c=ot({number:.35,unit:"ex"},t),u=t.havingBaseSizing();a=a/u.sizeMultiplier;var m=n.height+n.depth+d+c;n.style.paddingLeft=me(m/2+d);var l=Math.floor(1e3*m*a),p=Zh(l),w=new Rn([new Kn("phase",p)],{width:"400em",height:me(l/1e3),viewBox:"0 0 400000 "+l,preserveAspectRatio:"xMinYMin slice"});i=K.makeSvgSpan(["hide-tail"],[w],t),i.style.height=me(m),o=n.depth+d+c}else{/cancel/.test(s)?r||n.classes.push("cancel-pad"):s==="angl"?n.classes.push("anglpad"):n.classes.push("boxpad");var x=0,k=0,T=0;/box/.test(s)?(T=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),x=t.fontMetrics().fboxsep+(s==="colorbox"?0:T),k=x):s==="angl"?(T=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),x=4*T,k=Math.max(0,.25-n.depth)):(x=r?.2:0,k=x),i=Hn.encloseSpan(n,s,x,k,t),/fbox|boxed|fcolorbox/.test(s)?(i.style.borderStyle="solid",i.style.borderWidth=me(T)):s==="angl"&&T!==.049&&(i.style.borderTopWidth=me(T),i.style.borderRightWidth=me(T)),o=n.depth+k,e.backgroundColor&&(i.style.backgroundColor=e.backgroundColor,e.borderColor&&(i.style.borderColor=e.borderColor))}var y;if(e.backgroundColor)y=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:i,shift:o},{type:"elem",elem:n,shift:0}]},t);else{var W=/cancel|phase/.test(s)?["svg-align"]:[];y=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:n,shift:0},{type:"elem",elem:i,shift:o,wrapperClasses:W}]},t)}return/cancel/.test(s)&&(y.height=n.height,y.depth=n.depth),/cancel/.test(s)&&!r?K.makeSpan(["mord","cancel-lap"],[y],t):K.makeSpan(["mord"],[y],t)},So=(e,t)=>{var n=0,s=new re.MathNode(e.label.indexOf("colorbox")>-1?"mpadded":"menclose",[Je(e.body,t)]);switch(e.label){case"\\cancel":s.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":s.setAttribute("notation","downdiagonalstrike");break;case"\\phase":s.setAttribute("notation","phasorangle");break;case"\\sout":s.setAttribute("notation","horizontalstrike");break;case"\\fbox":s.setAttribute("notation","box");break;case"\\angl":s.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(n=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,s.setAttribute("width","+"+2*n+"pt"),s.setAttribute("height","+"+2*n+"pt"),s.setAttribute("lspace",n+"pt"),s.setAttribute("voffset",n+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);s.setAttribute("style","border: "+a+"em solid "+String(e.borderColor))}break;case"\\xcancel":s.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&s.setAttribute("mathbackground",e.backgroundColor),s};we({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,i=qe(t[0],"color-token").color,o=t[1];return{type:"enclose",mode:s.mode,label:a,backgroundColor:i,body:o}},htmlBuilder:Co,mathmlBuilder:So});we({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","text"]},handler(e,t,n){var{parser:s,funcName:a}=e,i=qe(t[0],"color-token").color,o=qe(t[1],"color-token").color,r=t[2];return{type:"enclose",mode:s.mode,label:a,backgroundColor:o,borderColor:i,body:r}},htmlBuilder:Co,mathmlBuilder:So});we({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\fbox",body:t[0]}}});we({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\sout","\\phase"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"enclose",mode:n.mode,label:s,body:a}},htmlBuilder:Co,mathmlBuilder:So});we({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"enclose",mode:n.mode,label:"\\angl",body:t[0]}}});var Ql={};function gn(e){for(var{type:t,names:n,props:s,handler:a,htmlBuilder:i,mathmlBuilder:o}=e,r={type:t,numArgs:s.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},d=0;d<n.length;++d)Ql[n[d]]=r;i&&(ja[t]=i),o&&(Ya[t]=o)}var Zl={};function C(e,t){Zl[e]=t}function Zr(e){var t=[];e.consumeSpaces();var n=e.fetch().text;for(n==="\\relax"&&(e.consume(),e.consumeSpaces(),n=e.fetch().text);n==="\\hline"||n==="\\hdashline";)e.consume(),t.push(n==="\\hdashline"),e.consumeSpaces(),n=e.fetch().text;return t}var Qa=e=>{var t=e.parser.settings;if(!t.displayMode)throw new ue("{"+e.envName+"} can be used only in display mode.")};function $o(e){if(e.indexOf("ed")===-1)return e.indexOf("*")===-1}function Zn(e,t,n){var{hskipBeforeAndAfter:s,addJot:a,cols:i,arraystretch:o,colSeparationType:r,autoTag:d,singleRow:c,emptySingleRow:u,maxNumCols:m,leqno:l}=t;if(e.gullet.beginGroup(),c||e.gullet.macros.set("\\cr","\\\\\\relax"),!o){var p=e.gullet.expandMacroAsText("\\arraystretch");if(p==null)o=1;else if(o=parseFloat(p),!o||o<0)throw new ue("Invalid \\arraystretch: "+p)}e.gullet.beginGroup();var w=[],x=[w],k=[],T=[],y=d!=null?[]:void 0;function W(){d&&e.gullet.macros.set("\\@eqnsw","1",!0)}function z(){y&&(e.gullet.macros.get("\\df@tag")?(y.push(e.subparse([new fn("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):y.push(!!d&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(W(),T.push(Zr(e));;){var P=e.parseExpression(!1,c?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup(),P={type:"ordgroup",mode:e.mode,body:P},n&&(P={type:"styling",mode:e.mode,style:n,body:[P]}),w.push(P);var R=e.fetch().text;if(R==="&"){if(m&&w.length===m){if(c||r)throw new ue("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(R==="\\end"){z(),w.length===1&&P.type==="styling"&&P.body[0].body.length===0&&(x.length>1||!u)&&x.pop(),T.length<x.length+1&&T.push([]);break}else if(R==="\\\\"){e.consume();var U=void 0;e.gullet.future().text!==" "&&(U=e.parseSizeGroup(!0)),k.push(U?U.value:null),z(),T.push(Zr(e)),w=[],x.push(w),W()}else throw new ue("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:o,body:x,cols:i,rowGaps:k,hskipBeforeAndAfter:s,hLinesBeforeRow:T,colSeparationType:r,tags:y,leqno:l}}function Lo(e){return e.slice(0,1)==="d"?"display":"text"}var wn=function(e,t){var n,s,a=e.body.length,i=e.hLinesBeforeRow,o=0,r=new Array(a),d=[],c=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),u=1/t.fontMetrics().ptPerEm,m=5*u;if(e.colSeparationType&&e.colSeparationType==="small"){var l=t.havingStyle(Te.SCRIPT).sizeMultiplier;m=.2778*(l/t.sizeMultiplier)}var p=e.colSeparationType==="CD"?ot({number:3,unit:"ex"},t):12*u,w=3*u,x=e.arraystretch*p,k=.7*x,T=.3*x,y=0;function W(ln){for(var cn=0;cn<ln.length;++cn)cn>0&&(y+=.25),d.push({pos:y,isDashed:ln[cn]})}for(W(i[0]),n=0;n<e.body.length;++n){var z=e.body[n],P=k,R=T;o<z.length&&(o=z.length);var U=new Array(z.length);for(s=0;s<z.length;++s){var S=He(z[s],t);R<S.depth&&(R=S.depth),P<S.height&&(P=S.height),U[s]=S}var X=e.rowGaps[n],j=0;X&&(j=ot(X,t),j>0&&(j+=T,R<j&&(R=j),j=0)),e.addJot&&(R+=w),U.height=P,U.depth=R,y+=P,U.pos=y,y+=R+j,r[n]=U,W(i[n+1])}var L=y/2+t.fontMetrics().axisHeight,N=e.cols||[],v=[],A,I,M=[];if(e.tags&&e.tags.some(ln=>ln))for(n=0;n<a;++n){var O=r[n],ee=O.pos-L,te=e.tags[n],$=void 0;te===!0?$=K.makeSpan(["eqn-num"],[],t):te===!1?$=K.makeSpan([],[],t):$=K.makeSpan([],mt(te,t,!0),t),$.depth=O.depth,$.height=O.height,M.push({type:"elem",elem:$,shift:ee})}for(s=0,I=0;s<o||I<N.length;++s,++I){for(var Z=N[I]||{},ne=!0;Z.type==="separator";){if(ne||(A=K.makeSpan(["arraycolsep"],[]),A.style.width=me(t.fontMetrics().doubleRuleSep),v.push(A)),Z.separator==="|"||Z.separator===":"){var Ne=Z.separator==="|"?"solid":"dashed",We=K.makeSpan(["vertical-separator"],[],t);We.style.height=me(y),We.style.borderRightWidth=me(c),We.style.borderRightStyle=Ne,We.style.margin="0 "+me(-c/2);var lt=y-L;lt&&(We.style.verticalAlign=me(-lt)),v.push(We)}else throw new ue("Invalid separator type: "+Z.separator);I++,Z=N[I]||{},ne=!1}if(!(s>=o)){var Ke=void 0;(s>0||e.hskipBeforeAndAfter)&&(Ke=$e.deflt(Z.pregap,m),Ke!==0&&(A=K.makeSpan(["arraycolsep"],[]),A.style.width=me(Ke),v.push(A)));var bt=[];for(n=0;n<a;++n){var $t=r[n],Lt=$t[s];if(Lt){var Gt=$t.pos-L;Lt.depth=$t.depth,Lt.height=$t.height,bt.push({type:"elem",elem:Lt,shift:Gt})}}bt=K.makeVList({positionType:"individualShift",children:bt},t),bt=K.makeSpan(["col-align-"+(Z.align||"c")],[bt]),v.push(bt),(s<o-1||e.hskipBeforeAndAfter)&&(Ke=$e.deflt(Z.postgap,m),Ke!==0&&(A=K.makeSpan(["arraycolsep"],[]),A.style.width=me(Ke),v.push(A)))}}if(r=K.makeSpan(["mtable"],v),d.length>0){for(var Ut=K.makeLineSpan("hline",t,c),ft=K.makeLineSpan("hdashline",t,c),kt=[{type:"elem",elem:r,shift:0}];d.length>0;){var as=d.pop(),Mn=as.pos-L;as.isDashed?kt.push({type:"elem",elem:ft,shift:Mn}):kt.push({type:"elem",elem:Ut,shift:Mn})}r=K.makeVList({positionType:"individualShift",children:kt},t)}if(M.length===0)return K.makeSpan(["mord"],[r],t);var Yn=K.makeVList({positionType:"individualShift",children:M},t);return Yn=K.makeSpan(["tag"],[Yn],t),K.makeFragment([r,Yn])},r0={c:"center ",l:"left ",r:"right "},yn=function(e,t){for(var n=[],s=new re.MathNode("mtd",[],["mtr-glue"]),a=new re.MathNode("mtd",[],["mml-eqn-num"]),i=0;i<e.body.length;i++){for(var o=e.body[i],r=[],d=0;d<o.length;d++)r.push(new re.MathNode("mtd",[Je(o[d],t)]));e.tags&&e.tags[i]&&(r.unshift(s),r.push(s),e.leqno?r.unshift(a):r.push(a)),n.push(new re.MathNode("mtr",r))}var c=new re.MathNode("mtable",n),u=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);c.setAttribute("rowspacing",me(u));var m="",l="";if(e.cols&&e.cols.length>0){var p=e.cols,w="",x=!1,k=0,T=p.length;p[0].type==="separator"&&(m+="top ",k=1),p[p.length-1].type==="separator"&&(m+="bottom ",T-=1);for(var y=k;y<T;y++)p[y].type==="align"?(l+=r0[p[y].align],x&&(w+="none "),x=!0):p[y].type==="separator"&&x&&(w+=p[y].separator==="|"?"solid ":"dashed ",x=!1);c.setAttribute("columnalign",l.trim()),/[sd]/.test(w)&&c.setAttribute("columnlines",w.trim())}if(e.colSeparationType==="align"){for(var W=e.cols||[],z="",P=1;P<W.length;P++)z+=P%2?"0em ":"1em ";c.setAttribute("columnspacing",z.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?c.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?c.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?c.setAttribute("columnspacing","0.5em"):c.setAttribute("columnspacing","1em");var R="",U=e.hLinesBeforeRow;m+=U[0].length>0?"left ":"",m+=U[U.length-1].length>0?"right ":"";for(var S=1;S<U.length-1;S++)R+=U[S].length===0?"none ":U[S][0]?"dashed ":"solid ";return/[sd]/.test(R)&&c.setAttribute("rowlines",R.trim()),m!==""&&(c=new re.MathNode("menclose",[c]),c.setAttribute("notation",m.trim())),e.arraystretch&&e.arraystretch<1&&(c=new re.MathNode("mstyle",[c]),c.setAttribute("scriptlevel","1")),c},Jl=function(e,t){e.envName.indexOf("ed")===-1&&Qa(e);var n=[],s=e.envName.indexOf("at")>-1?"alignat":"align",a=e.envName==="split",i=Zn(e.parser,{cols:n,addJot:!0,autoTag:a?void 0:$o(e.envName),emptySingleRow:!0,colSeparationType:s,maxNumCols:a?2:void 0,leqno:e.parser.settings.leqno},"display"),o,r=0,d={type:"ordgroup",mode:e.mode,body:[]};if(t[0]&&t[0].type==="ordgroup"){for(var c="",u=0;u<t[0].body.length;u++){var m=qe(t[0].body[u],"textord");c+=m.text}o=Number(c),r=o*2}var l=!r;i.body.forEach(function(k){for(var T=1;T<k.length;T+=2){var y=qe(k[T],"styling"),W=qe(y.body[0],"ordgroup");W.body.unshift(d)}if(l)r<k.length&&(r=k.length);else{var z=k.length/2;if(o<z)throw new ue("Too many math in a row: "+("expected "+o+", but got "+z),k[0])}});for(var p=0;p<r;++p){var w="r",x=0;p%2===1?w="l":p>0&&l&&(x=1),n[p]={type:"align",align:w,pregap:x,postgap:0}}return i.colSeparationType=l?"align":"alignat",i};gn({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var n=Xa(t[0]),s=n?[t[0]]:qe(t[0],"ordgroup").body,a=s.map(function(o){var r=ko(o),d=r.text;if("lcr".indexOf(d)!==-1)return{type:"align",align:d};if(d==="|")return{type:"separator",separator:"|"};if(d===":")return{type:"separator",separator:":"};throw new ue("Unknown column alignment: "+d,o)}),i={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return Zn(e.parser,i,Lo(e.envName))},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],n="c",s={hskipBeforeAndAfter:!1,cols:[{type:"align",align:n}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),n=a.fetch().text,"lcr".indexOf(n)===-1)throw new ue("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),s.cols=[{type:"align",align:n}]}}var i=Zn(e.parser,s,Lo(e.envName)),o=Math.max(0,...i.body.map(r=>r.length));return i.cols=new Array(o).fill({type:"align",align:n}),t?{type:"leftright",mode:e.mode,body:[i],left:t[0],right:t[1],rightColor:void 0}:i},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},n=Zn(e.parser,t,"script");return n.colSeparationType="small",n},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var n=Xa(t[0]),s=n?[t[0]]:qe(t[0],"ordgroup").body,a=s.map(function(o){var r=ko(o),d=r.text;if("lc".indexOf(d)!==-1)return{type:"align",align:d};throw new ue("Unknown column alignment: "+d,o)});if(a.length>1)throw new ue("{subarray} can contain only one column");var i={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5};if(i=Zn(e.parser,i,"script"),i.body.length>0&&i.body[0].length>1)throw new ue("{subarray} can contain only one column");return i},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},n=Zn(e.parser,t,Lo(e.envName));return{type:"leftright",mode:e.mode,body:[n],left:e.envName.indexOf("r")>-1?".":"\\{",right:e.envName.indexOf("r")>-1?"\\}":".",rightColor:void 0}},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:Jl,htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){$e.contains(["gather","gather*"],e.envName)&&Qa(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:$o(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return Zn(e.parser,t,"display")},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:Jl,htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){Qa(e);var t={autoTag:$o(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return Zn(e.parser,t,"display")},htmlBuilder:wn,mathmlBuilder:yn});gn({type:"array",names:["CD"],props:{numArgs:0},handler(e){return Qa(e),Uu(e.parser)},htmlBuilder:wn,mathmlBuilder:yn});C("\\nonumber","\\gdef\\@eqnsw{0}");C("\\notag","\\nonumber");we({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new ue(e.funcName+" valid only within array environment")}});var Jr=Ql;we({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];if(a.type!=="ordgroup")throw new ue("Invalid environment name",a);for(var i="",o=0;o<a.body.length;++o)i+=qe(a.body[o],"textord").text;if(s==="\\begin"){if(!Jr.hasOwnProperty(i))throw new ue("No such environment: "+i,a);var r=Jr[i],{args:d,optArgs:c}=n.parseArguments("\\begin{"+i+"}",r),u={mode:n.mode,envName:i,parser:n},m=r.handler(u,d,c);n.expect("\\end",!1);var l=n.nextToken,p=qe(n.parseFunction(),"environment");if(p.name!==i)throw new ue("Mismatch: \\begin{"+i+"} matched by \\end{"+p.name+"}",l);return m}return{type:"environment",mode:n.mode,name:i,nameGroup:a}}});var ec=(e,t)=>{var n=e.font,s=t.withFont(n);return He(e.body,s)},tc=(e,t)=>{var n=e.font,s=t.withFont(n);return Je(e.body,s)},el={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak","\\bm":"\\boldsymbol"};we({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=Va(t[0]),i=s;return i in el&&(i=el[i]),{type:"font",mode:n.mode,font:i.slice(1),body:a}},htmlBuilder:ec,mathmlBuilder:tc});we({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:n}=e,s=t[0],a=$e.isCharacterBox(s);return{type:"mclass",mode:n.mode,mclass:_a(s),body:[{type:"font",mode:n.mode,font:"boldsymbol",body:s}],isCharacterBox:a}}});we({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,breakOnTokenText:a}=e,{mode:i}=n,o=n.parseExpression(!0,a),r="math"+s.slice(1);return{type:"font",mode:i,font:r,body:{type:"ordgroup",mode:n.mode,body:o}}},htmlBuilder:ec,mathmlBuilder:tc});var nc=(e,t)=>{var n=t;return e==="display"?n=n.id>=Te.SCRIPT.id?n.text():Te.DISPLAY:e==="text"&&n.size===Te.DISPLAY.size?n=Te.TEXT:e==="script"?n=Te.SCRIPT:e==="scriptscript"&&(n=Te.SCRIPTSCRIPT),n},To=(e,t)=>{var n=nc(e.size,t.style),s=n.fracNum(),a=n.fracDen(),i;i=t.havingStyle(s);var o=He(e.numer,i,t);if(e.continued){var r=8.5/t.fontMetrics().ptPerEm,d=3.5/t.fontMetrics().ptPerEm;o.height=o.height<r?r:o.height,o.depth=o.depth<d?d:o.depth}i=t.havingStyle(a);var c=He(e.denom,i,t),u,m,l;e.hasBarLine?(e.barSize?(m=ot(e.barSize,t),u=K.makeLineSpan("frac-line",t,m)):u=K.makeLineSpan("frac-line",t),m=u.height,l=u.height):(u=null,m=0,l=t.fontMetrics().defaultRuleThickness);var p,w,x;n.size===Te.DISPLAY.size||e.size==="display"?(p=t.fontMetrics().num1,m>0?w=3*l:w=7*l,x=t.fontMetrics().denom1):(m>0?(p=t.fontMetrics().num2,w=l):(p=t.fontMetrics().num3,w=3*l),x=t.fontMetrics().denom2);var k;if(u){var T=t.fontMetrics().axisHeight;p-o.depth-(T+.5*m)<w&&(p+=w-(p-o.depth-(T+.5*m))),T-.5*m-(c.height-x)<w&&(x+=w-(T-.5*m-(c.height-x)));var y=-(T-.5*m);k=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:c,shift:x},{type:"elem",elem:u,shift:y},{type:"elem",elem:o,shift:-p}]},t)}else{var W=p-o.depth-(c.height-x);W<w&&(p+=.5*(w-W),x+=.5*(w-W)),k=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:c,shift:x},{type:"elem",elem:o,shift:-p}]},t)}i=t.havingStyle(n),k.height*=i.sizeMultiplier/t.sizeMultiplier,k.depth*=i.sizeMultiplier/t.sizeMultiplier;var z;n.size===Te.DISPLAY.size?z=t.fontMetrics().delim1:n.size===Te.SCRIPTSCRIPT.size?z=t.havingStyle(Te.SCRIPT).fontMetrics().delim2:z=t.fontMetrics().delim2;var P,R;return e.leftDelim==null?P=ea(t,["mopen"]):P=Nn.customSizedDelim(e.leftDelim,z,!0,t.havingStyle(n),e.mode,["mopen"]),e.continued?R=K.makeSpan([]):e.rightDelim==null?R=ea(t,["mclose"]):R=Nn.customSizedDelim(e.rightDelim,z,!0,t.havingStyle(n),e.mode,["mclose"]),K.makeSpan(["mord"].concat(i.sizingClasses(t)),[P,K.makeSpan(["mfrac"],[k]),R],t)},Eo=(e,t)=>{var n=new re.MathNode("mfrac",[Je(e.numer,t),Je(e.denom,t)]);if(!e.hasBarLine)n.setAttribute("linethickness","0px");else if(e.barSize){var s=ot(e.barSize,t);n.setAttribute("linethickness",me(s))}var a=nc(e.size,t.style);if(a.size!==t.style.size){n=new re.MathNode("mstyle",[n]);var i=a.size===Te.DISPLAY.size?"true":"false";n.setAttribute("displaystyle",i),n.setAttribute("scriptlevel","0")}if(e.leftDelim!=null||e.rightDelim!=null){var o=[];if(e.leftDelim!=null){var r=new re.MathNode("mo",[new re.TextNode(e.leftDelim.replace("\\",""))]);r.setAttribute("fence","true"),o.push(r)}if(o.push(n),e.rightDelim!=null){var d=new re.MathNode("mo",[new re.TextNode(e.rightDelim.replace("\\",""))]);d.setAttribute("fence","true"),o.push(d)}return bo(o)}return n};we({type:"genfrac",names:["\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],i=t[1],o,r=null,d=null,c="auto";switch(s){case"\\dfrac":case"\\frac":case"\\tfrac":o=!0;break;case"\\\\atopfrac":o=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":o=!1,r="(",d=")";break;case"\\\\bracefrac":o=!1,r="\\{",d="\\}";break;case"\\\\brackfrac":o=!1,r="[",d="]";break;default:throw new Error("Unrecognized genfrac command")}switch(s){case"\\dfrac":case"\\dbinom":c="display";break;case"\\tfrac":case"\\tbinom":c="text";break}return{type:"genfrac",mode:n.mode,continued:!1,numer:a,denom:i,hasBarLine:o,leftDelim:r,rightDelim:d,size:c,barSize:null}},htmlBuilder:To,mathmlBuilder:Eo});we({type:"genfrac",names:["\\cfrac"],props:{numArgs:2},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],i=t[1];return{type:"genfrac",mode:n.mode,continued:!0,numer:a,denom:i,hasBarLine:!0,leftDelim:null,rightDelim:null,size:"display",barSize:null}}});we({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:n,token:s}=e,a;switch(n){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:s}}});var tl=["display","text","script","scriptscript"],nl=function(e){var t=null;return e.length>0&&(t=e,t=t==="."?null:t),t};we({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:n}=e,s=t[4],a=t[5],i=Va(t[0]),o=i.type==="atom"&&i.family==="open"?nl(i.text):null,r=Va(t[1]),d=r.type==="atom"&&r.family==="close"?nl(r.text):null,c=qe(t[2],"size"),u,m=null;c.isBlank?u=!0:(m=c.value,u=m.number>0);var l="auto",p=t[3];if(p.type==="ordgroup"){if(p.body.length>0){var w=qe(p.body[0],"textord");l=tl[Number(w.text)]}}else p=qe(p,"textord"),l=tl[Number(p.text)];return{type:"genfrac",mode:n.mode,numer:s,denom:a,continued:!1,hasBarLine:u,barSize:m,leftDelim:o,rightDelim:d,size:l}},htmlBuilder:To,mathmlBuilder:Eo});we({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:n,funcName:s,token:a}=e;return{type:"infix",mode:n.mode,replaceWith:"\\\\abovefrac",size:qe(t[0],"size").value,token:a}}});we({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0],i=Rh(qe(t[1],"infix").size),o=t[2],r=i.number>0;return{type:"genfrac",mode:n.mode,numer:a,denom:o,continued:!1,hasBarLine:r,barSize:i,leftDelim:null,rightDelim:null,size:"auto"}},htmlBuilder:To,mathmlBuilder:Eo});var sc=(e,t)=>{var n=t.style,s,a;e.type==="supsub"?(s=e.sup?He(e.sup,t.havingStyle(n.sup()),t):He(e.sub,t.havingStyle(n.sub()),t),a=qe(e.base,"horizBrace")):a=qe(e,"horizBrace");var i=He(a.base,t.havingBaseStyle(Te.DISPLAY)),o=Hn.svgSpan(a,t),r;if(a.isOver?(r=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:o}]},t),r.children[0].children[0].children[1].classes.push("svg-align")):(r=K.makeVList({positionType:"bottom",positionData:i.depth+.1+o.height,children:[{type:"elem",elem:o},{type:"kern",size:.1},{type:"elem",elem:i}]},t),r.children[0].children[0].children[0].classes.push("svg-align")),s){var d=K.makeSpan(["mord",a.isOver?"mover":"munder"],[r],t);a.isOver?r=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:d},{type:"kern",size:.2},{type:"elem",elem:s}]},t):r=K.makeVList({positionType:"bottom",positionData:d.depth+.2+s.height+s.depth,children:[{type:"elem",elem:s},{type:"kern",size:.2},{type:"elem",elem:d}]},t)}return K.makeSpan(["mord",a.isOver?"mover":"munder"],[r],t)},l0=(e,t)=>{var n=Hn.mathMLnode(e.label);return new re.MathNode(e.isOver?"mover":"munder",[Je(e.base,t),n])};we({type:"horizBrace",names:["\\overbrace","\\underbrace"],props:{numArgs:1},handler(e,t){var{parser:n,funcName:s}=e;return{type:"horizBrace",mode:n.mode,label:s,isOver:/^\\over/.test(s),base:t[0]}},htmlBuilder:sc,mathmlBuilder:l0});we({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[1],a=qe(t[0],"url").url;return n.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:n.mode,href:a,body:dt(s)}:n.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var n=mt(e.body,t,!1);return K.makeAnchor(e.href,[],n,t)},mathmlBuilder:(e,t)=>{var n=Qn(e.body,t);return n instanceof Ft||(n=new Ft("mrow",[n])),n.setAttribute("href",e.href),n}});we({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=qe(t[0],"url").url;if(!n.settings.isTrusted({command:"\\url",url:s}))return n.formatUnsupportedCmd("\\url");for(var a=[],i=0;i<s.length;i++){var o=s[i];o==="~"&&(o="\\textasciitilde"),a.push({type:"textord",mode:"text",text:o})}var r={type:"text",mode:n.mode,font:"\\texttt",body:a};return{type:"href",mode:n.mode,href:s,body:dt(r)}}});we({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:n}=e;return{type:"hbox",mode:n.mode,body:dt(t[0])}},htmlBuilder(e,t){var n=mt(e.body,t,!1);return K.makeFragment(n)},mathmlBuilder(e,t){return new re.MathNode("mrow",Rt(e.body,t))}});we({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s,token:a}=e,i=qe(t[0],"raw").string,o=t[1];n.settings.strict&&n.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var r,d={};switch(s){case"\\htmlClass":d.class=i,r={command:"\\htmlClass",class:i};break;case"\\htmlId":d.id=i,r={command:"\\htmlId",id:i};break;case"\\htmlStyle":d.style=i,r={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var c=i.split(","),u=0;u<c.length;u++){var m=c[u].split("=");if(m.length!==2)throw new ue("Error parsing key-value for \\htmlData");d["data-"+m[0].trim()]=m[1].trim()}r={command:"\\htmlData",attributes:d};break}default:throw new Error("Unrecognized html command")}return n.settings.isTrusted(r)?{type:"html",mode:n.mode,attributes:d,body:dt(o)}:n.formatUnsupportedCmd(s)},htmlBuilder:(e,t)=>{var n=mt(e.body,t,!1),s=["enclosing"];e.attributes.class&&s.push(...e.attributes.class.trim().split(/\s+/));var a=K.makeSpan(s,n,t);for(var i in e.attributes)i!=="class"&&e.attributes.hasOwnProperty(i)&&a.setAttribute(i,e.attributes[i]);return a},mathmlBuilder:(e,t)=>Qn(e.body,t)});we({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"htmlmathml",mode:n.mode,html:dt(t[0]),mathml:dt(t[1])}},htmlBuilder:(e,t)=>{var n=mt(e.html,t,!1);return K.makeFragment(n)},mathmlBuilder:(e,t)=>Qn(e.mathml,t)});var eo=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new ue("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(t[1]+t[2]),unit:t[3]};if(!xl(n))throw new ue("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};we({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,n)=>{var{parser:s}=e,a={number:0,unit:"em"},i={number:.9,unit:"em"},o={number:0,unit:"em"},r="";if(n[0])for(var d=qe(n[0],"raw").string,c=d.split(","),u=0;u<c.length;u++){var m=c[u].split("=");if(m.length===2){var l=m[1].trim();switch(m[0].trim()){case"alt":r=l;break;case"width":a=eo(l);break;case"height":i=eo(l);break;case"totalheight":o=eo(l);break;default:throw new ue("Invalid key: '"+m[0]+"' in \\includegraphics.")}}}var p=qe(t[0],"url").url;return r===""&&(r=p,r=r.replace(/^.*[\\/]/,""),r=r.substring(0,r.lastIndexOf("."))),s.settings.isTrusted({command:"\\includegraphics",url:p})?{type:"includegraphics",mode:s.mode,alt:r,width:a,height:i,totalheight:o,src:p}:s.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var n=ot(e.height,t),s=0;e.totalheight.number>0&&(s=ot(e.totalheight,t)-n);var a=0;e.width.number>0&&(a=ot(e.width,t));var i={height:me(n+s)};a>0&&(i.width=me(a)),s>0&&(i.verticalAlign=me(-s));var o=new lu(e.src,e.alt,i);return o.height=n,o.depth=s,o},mathmlBuilder:(e,t)=>{var n=new re.MathNode("mglyph",[]);n.setAttribute("alt",e.alt);var s=ot(e.height,t),a=0;if(e.totalheight.number>0&&(a=ot(e.totalheight,t)-s,n.setAttribute("valign",me(-a))),n.setAttribute("height",me(s+a)),e.width.number>0){var i=ot(e.width,t);n.setAttribute("width",me(i))}return n.setAttribute("src",e.src),n}});we({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=qe(t[0],"size");if(n.settings.strict){var i=s[1]==="m",o=a.value.unit==="mu";i?(o||n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" supports only mu units, "+("not "+a.value.unit+" units")),n.mode!=="math"&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" works only in math mode")):o&&n.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+s+" doesn't support mu units")}return{type:"kern",mode:n.mode,dimension:a.value}},htmlBuilder(e,t){return K.makeGlue(e.dimension,t)},mathmlBuilder(e,t){var n=ot(e.dimension,t);return new re.SpaceNode(n)}});we({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"lap",mode:n.mode,alignment:s.slice(5),body:a}},htmlBuilder:(e,t)=>{var n;e.alignment==="clap"?(n=K.makeSpan([],[He(e.body,t)]),n=K.makeSpan(["inner"],[n],t)):n=K.makeSpan(["inner"],[He(e.body,t)]);var s=K.makeSpan(["fix"],[]),a=K.makeSpan([e.alignment],[n,s],t),i=K.makeSpan(["strut"]);return i.style.height=me(a.height+a.depth),a.depth&&(i.style.verticalAlign=me(-a.depth)),a.children.unshift(i),a=K.makeSpan(["thinbox"],[a],t),K.makeSpan(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var n=new re.MathNode("mpadded",[Je(e.body,t)]);if(e.alignment!=="rlap"){var s=e.alignment==="llap"?"-1":"-0.5";n.setAttribute("lspace",s+"width")}return n.setAttribute("width","0px"),n}});we({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:n,parser:s}=e,a=s.mode;s.switchMode("math");var i=n==="\\("?"\\)":"$",o=s.parseExpression(!1,i);return s.expect(i),s.switchMode(a),{type:"styling",mode:s.mode,style:"text",body:o}}});we({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new ue("Mismatched "+e.funcName)}});var sl=(e,t)=>{switch(t.style.size){case Te.DISPLAY.size:return e.display;case Te.TEXT.size:return e.text;case Te.SCRIPT.size:return e.script;case Te.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};we({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:n}=e;return{type:"mathchoice",mode:n.mode,display:dt(t[0]),text:dt(t[1]),script:dt(t[2]),scriptscript:dt(t[3])}},htmlBuilder:(e,t)=>{var n=sl(e,t),s=mt(n,t,!1);return K.makeFragment(s)},mathmlBuilder:(e,t)=>{var n=sl(e,t);return Qn(n,t)}});var ac=(e,t,n,s,a,i,o)=>{e=K.makeSpan([],[e]);var r=n&&$e.isCharacterBox(n),d,c;if(t){var u=He(t,s.havingStyle(a.sup()),s);c={elem:u,kern:Math.max(s.fontMetrics().bigOpSpacing1,s.fontMetrics().bigOpSpacing3-u.depth)}}if(n){var m=He(n,s.havingStyle(a.sub()),s);d={elem:m,kern:Math.max(s.fontMetrics().bigOpSpacing2,s.fontMetrics().bigOpSpacing4-m.height)}}var l;if(c&&d){var p=s.fontMetrics().bigOpSpacing5+d.elem.height+d.elem.depth+d.kern+e.depth+o;l=K.makeVList({positionType:"bottom",positionData:p,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:d.elem,marginLeft:me(-i)},{type:"kern",size:d.kern},{type:"elem",elem:e},{type:"kern",size:c.kern},{type:"elem",elem:c.elem,marginLeft:me(i)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else if(d){var w=e.height-o;l=K.makeVList({positionType:"top",positionData:w,children:[{type:"kern",size:s.fontMetrics().bigOpSpacing5},{type:"elem",elem:d.elem,marginLeft:me(-i)},{type:"kern",size:d.kern},{type:"elem",elem:e}]},s)}else if(c){var x=e.depth+o;l=K.makeVList({positionType:"bottom",positionData:x,children:[{type:"elem",elem:e},{type:"kern",size:c.kern},{type:"elem",elem:c.elem,marginLeft:me(i)},{type:"kern",size:s.fontMetrics().bigOpSpacing5}]},s)}else return e;var k=[l];if(d&&i!==0&&!r){var T=K.makeSpan(["mspace"],[],s);T.style.marginRight=me(i),k.unshift(T)}return K.makeSpan(["mop","op-limits"],k,s)},ic=["\\smallint"],Cs=(e,t)=>{var n,s,a=!1,i;e.type==="supsub"?(n=e.sup,s=e.sub,i=qe(e.base,"op"),a=!0):i=qe(e,"op");var o=t.style,r=!1;o.size===Te.DISPLAY.size&&i.symbol&&!$e.contains(ic,i.name)&&(r=!0);var d;if(i.symbol){var c=r?"Size2-Regular":"Size1-Regular",u="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(u=i.name.slice(1),i.name=u==="oiint"?"\\iint":"\\iiint"),d=K.makeSymbol(i.name,c,"math",t,["mop","op-symbol",r?"large-op":"small-op"]),u.length>0){var m=d.italic,l=K.staticSvg(u+"Size"+(r?"2":"1"),t);d=K.makeVList({positionType:"individualShift",children:[{type:"elem",elem:d,shift:0},{type:"elem",elem:l,shift:r?.08:0}]},t),i.name="\\"+u,d.classes.unshift("mop"),d.italic=m}}else if(i.body){var p=mt(i.body,t,!0);p.length===1&&p[0]instanceof Kt?(d=p[0],d.classes[0]="mop"):d=K.makeSpan(["mop"],p,t)}else{for(var w=[],x=1;x<i.name.length;x++)w.push(K.mathsym(i.name[x],i.mode,t));d=K.makeSpan(["mop"],w,t)}var k=0,T=0;return(d instanceof Kt||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift&&(k=(d.height-d.depth)/2-t.fontMetrics().axisHeight,T=d.italic),a?ac(d,n,s,t,o,T,k):(k&&(d.style.position="relative",d.style.top=me(k)),d)},sa=(e,t)=>{var n;if(e.symbol)n=new Ft("mo",[Qt(e.name,e.mode)]),$e.contains(ic,e.name)&&n.setAttribute("largeop","false");else if(e.body)n=new Ft("mo",Rt(e.body,t));else{n=new Ft("mi",[new mn(e.name.slice(1))]);var s=new Ft("mo",[Qt("\u2061","text")]);e.parentIsSupSub?n=new Ft("mrow",[n,s]):n=ql([n,s])}return n},c0={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};we({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=s;return a.length===1&&(a=c0[a]),{type:"op",mode:n.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:Cs,mathmlBuilder:sa});we({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"op",mode:n.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:dt(s)}},htmlBuilder:Cs,mathmlBuilder:sa});var d0={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};we({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Cs,mathmlBuilder:sa});we({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:n}},htmlBuilder:Cs,mathmlBuilder:sa});we({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0},handler(e){var{parser:t,funcName:n}=e,s=n;return s.length===1&&(s=d0[s]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:s}},htmlBuilder:Cs,mathmlBuilder:sa});var oc=(e,t)=>{var n,s,a=!1,i;e.type==="supsub"?(n=e.sup,s=e.sub,i=qe(e.base,"operatorname"),a=!0):i=qe(e,"operatorname");var o;if(i.body.length>0){for(var r=i.body.map(m=>{var l=m.text;return typeof l=="string"?{type:"textord",mode:m.mode,text:l}:m}),d=mt(r,t.withFont("mathrm"),!0),c=0;c<d.length;c++){var u=d[c];u instanceof Kt&&(u.text=u.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}o=K.makeSpan(["mop"],d,t)}else o=K.makeSpan(["mop"],[],t);return a?ac(o,n,s,t,t.style,0,0):o},h0=(e,t)=>{for(var n=Rt(e.body,t.withFont("mathrm")),s=!0,a=0;a<n.length;a++){var i=n[a];if(!(i instanceof re.SpaceNode))if(i instanceof re.MathNode)switch(i.type){case"mi":case"mn":case"ms":case"mspace":case"mtext":break;case"mo":{var o=i.children[0];i.children.length===1&&o instanceof re.TextNode?o.text=o.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):s=!1;break}default:s=!1}else s=!1}if(s){var r=n.map(u=>u.toText()).join("");n=[new re.TextNode(r)]}var d=new re.MathNode("mi",n);d.setAttribute("mathvariant","normal");var c=new re.MathNode("mo",[Qt("\u2061","text")]);return e.parentIsSupSub?new re.MathNode("mrow",[d,c]):re.newDocumentFragment([d,c])};we({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:n,funcName:s}=e,a=t[0];return{type:"operatorname",mode:n.mode,body:dt(a),alwaysHandleSupSub:s==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:oc,mathmlBuilder:h0});C("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");cs({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?K.makeFragment(mt(e.body,t,!1)):K.makeSpan(["mord"],mt(e.body,t,!0),t)},mathmlBuilder(e,t){return Qn(e.body,t,!0)}});we({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:n}=e,s=t[0];return{type:"overline",mode:n.mode,body:s}},htmlBuilder(e,t){var n=He(e.body,t.havingCrampedStyle()),s=K.makeLineSpan("overline-line",t),a=t.fontMetrics().defaultRuleThickness,i=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:s},{type:"kern",size:a}]},t);return K.makeSpan(["mord","overline"],[i],t)},mathmlBuilder(e,t){var n=new re.MathNode("mo",[new re.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new re.MathNode("mover",[Je(e.body,t),n]);return s.setAttribute("accent","true"),s}});we({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"phantom",mode:n.mode,body:dt(s)}},htmlBuilder:(e,t)=>{var n=mt(e.body,t.withPhantom(),!1);return K.makeFragment(n)},mathmlBuilder:(e,t)=>{var n=Rt(e.body,t);return new re.MathNode("mphantom",n)}});we({type:"hphantom",names:["\\hphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"hphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=K.makeSpan([],[He(e.body,t.withPhantom())]);if(n.height=0,n.depth=0,n.children)for(var s=0;s<n.children.length;s++)n.children[s].height=0,n.children[s].depth=0;return n=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t),K.makeSpan(["mord"],[n],t)},mathmlBuilder:(e,t)=>{var n=Rt(dt(e.body),t),s=new re.MathNode("mphantom",n),a=new re.MathNode("mpadded",[s]);return a.setAttribute("height","0px"),a.setAttribute("depth","0px"),a}});we({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:n}=e,s=t[0];return{type:"vphantom",mode:n.mode,body:s}},htmlBuilder:(e,t)=>{var n=K.makeSpan(["inner"],[He(e.body,t.withPhantom())]),s=K.makeSpan(["fix"],[]);return K.makeSpan(["mord","rlap"],[n,s],t)},mathmlBuilder:(e,t)=>{var n=Rt(dt(e.body),t),s=new re.MathNode("mphantom",n),a=new re.MathNode("mpadded",[s]);return a.setAttribute("width","0px"),a}});we({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:n}=e,s=qe(t[0],"size").value,a=t[1];return{type:"raisebox",mode:n.mode,dy:s,body:a}},htmlBuilder(e,t){var n=He(e.body,t),s=ot(e.dy,t);return K.makeVList({positionType:"shift",positionData:-s,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){var n=new re.MathNode("mpadded",[Je(e.body,t)]),s=e.dy.number+e.dy.unit;return n.setAttribute("voffset",s),n}});we({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});we({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,n){var{parser:s}=e,a=n[0],i=qe(t[0],"size"),o=qe(t[1],"size");return{type:"rule",mode:s.mode,shift:a&&qe(a,"size").value,width:i.value,height:o.value}},htmlBuilder(e,t){var n=K.makeSpan(["mord","rule"],[],t),s=ot(e.width,t),a=ot(e.height,t),i=e.shift?ot(e.shift,t):0;return n.style.borderRightWidth=me(s),n.style.borderTopWidth=me(a),n.style.bottom=me(i),n.width=s,n.height=a+i,n.depth=-i,n.maxFontSize=a*1.125*t.sizeMultiplier,n},mathmlBuilder(e,t){var n=ot(e.width,t),s=ot(e.height,t),a=e.shift?ot(e.shift,t):0,i=t.color&&t.getColor()||"black",o=new re.MathNode("mspace");o.setAttribute("mathbackground",i),o.setAttribute("width",me(n)),o.setAttribute("height",me(s));var r=new re.MathNode("mpadded",[o]);return a>=0?r.setAttribute("height",me(a)):(r.setAttribute("height",me(a)),r.setAttribute("depth",me(-a))),r.setAttribute("voffset",me(a)),r}});function rc(e,t,n){for(var s=mt(e,t,!1),a=t.sizeMultiplier/n.sizeMultiplier,i=0;i<s.length;i++){var o=s[i].classes.indexOf("sizing");o<0?Array.prototype.push.apply(s[i].classes,t.sizingClasses(n)):s[i].classes[o+1]==="reset-size"+t.size&&(s[i].classes[o+1]="reset-size"+n.size),s[i].height*=a,s[i].depth*=a}return K.makeFragment(s)}var al=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],u0=(e,t)=>{var n=t.havingSize(e.size);return rc(e.body,n,t)};we({type:"sizing",names:al,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:n,funcName:s,parser:a}=e,i=a.parseExpression(!1,n);return{type:"sizing",mode:a.mode,size:al.indexOf(s)+1,body:i}},htmlBuilder:u0,mathmlBuilder:(e,t)=>{var n=t.havingSize(e.size),s=Rt(e.body,n),a=new re.MathNode("mstyle",s);return a.setAttribute("mathsize",me(n.sizeMultiplier)),a}});we({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,n)=>{var{parser:s}=e,a=!1,i=!1,o=n[0]&&qe(n[0],"ordgroup");if(o)for(var r="",d=0;d<o.body.length;++d){var c=o.body[d];if(r=c.text,r==="t")a=!0;else if(r==="b")i=!0;else{a=!1,i=!1;break}}else a=!0,i=!0;var u=t[0];return{type:"smash",mode:s.mode,body:u,smashHeight:a,smashDepth:i}},htmlBuilder:(e,t)=>{var n=K.makeSpan([],[He(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return n;if(e.smashHeight&&(n.height=0,n.children))for(var s=0;s<n.children.length;s++)n.children[s].height=0;if(e.smashDepth&&(n.depth=0,n.children))for(var a=0;a<n.children.length;a++)n.children[a].depth=0;var i=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n}]},t);return K.makeSpan(["mord"],[i],t)},mathmlBuilder:(e,t)=>{var n=new re.MathNode("mpadded",[Je(e.body,t)]);return e.smashHeight&&n.setAttribute("height","0px"),e.smashDepth&&n.setAttribute("depth","0px"),n}});we({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,n){var{parser:s}=e,a=n[0],i=t[0];return{type:"sqrt",mode:s.mode,body:i,index:a}},htmlBuilder(e,t){var n=He(e.body,t.havingCrampedStyle());n.height===0&&(n.height=t.fontMetrics().xHeight),n=K.wrapFragment(n,t);var s=t.fontMetrics(),a=s.defaultRuleThickness,i=a;t.style.id<Te.TEXT.id&&(i=t.fontMetrics().xHeight);var o=a+i/4,r=n.height+n.depth+o+a,{span:d,ruleWidth:c,advanceWidth:u}=Nn.sqrtImage(r,t),m=d.height-c;m>n.height+n.depth+o&&(o=(o+m-n.height-n.depth)/2);var l=d.height-n.height-o-c;n.style.paddingLeft=me(u);var p=K.makeVList({positionType:"firstBaseline",children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:-(n.height+l)},{type:"elem",elem:d},{type:"kern",size:c}]},t);if(e.index){var w=t.havingStyle(Te.SCRIPTSCRIPT),x=He(e.index,w,t),k=.6*(p.height-p.depth),T=K.makeVList({positionType:"shift",positionData:-k,children:[{type:"elem",elem:x}]},t),y=K.makeSpan(["root"],[T]);return K.makeSpan(["mord","sqrt"],[y,p],t)}else return K.makeSpan(["mord","sqrt"],[p],t)},mathmlBuilder(e,t){var{body:n,index:s}=e;return s?new re.MathNode("mroot",[Je(n,t),Je(s,t)]):new re.MathNode("msqrt",[Je(n,t)])}});var il={display:Te.DISPLAY,text:Te.TEXT,script:Te.SCRIPT,scriptscript:Te.SCRIPTSCRIPT};we({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:n,funcName:s,parser:a}=e,i=a.parseExpression(!0,n),o=s.slice(1,s.length-5);return{type:"styling",mode:a.mode,style:o,body:i}},htmlBuilder(e,t){var n=il[e.style],s=t.havingStyle(n).withFont("");return rc(e.body,s,t)},mathmlBuilder(e,t){var n=il[e.style],s=t.havingStyle(n),a=Rt(e.body,s),i=new re.MathNode("mstyle",a),o={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},r=o[e.style];return i.setAttribute("scriptlevel",r[0]),i.setAttribute("displaystyle",r[1]),i}});var p0=function(e,t){var n=e.base;if(n)if(n.type==="op"){var s=n.limits&&(t.style.size===Te.DISPLAY.size||n.alwaysHandleSupSub);return s?Cs:null}else if(n.type==="operatorname"){var a=n.alwaysHandleSupSub&&(t.style.size===Te.DISPLAY.size||n.limits);return a?oc:null}else{if(n.type==="accent")return $e.isCharacterBox(n.base)?xo:null;if(n.type==="horizBrace"){var i=!e.sub;return i===n.isOver?sc:null}else return null}else return null};cs({type:"supsub",htmlBuilder(e,t){var n=p0(e,t);if(n)return n(e,t);var{base:s,sup:a,sub:i}=e,o=He(s,t),r,d,c=t.fontMetrics(),u=0,m=0,l=s&&$e.isCharacterBox(s);if(a){var p=t.havingStyle(t.style.sup());r=He(a,p,t),l||(u=o.height-p.fontMetrics().supDrop*p.sizeMultiplier/t.sizeMultiplier)}if(i){var w=t.havingStyle(t.style.sub());d=He(i,w,t),l||(m=o.depth+w.fontMetrics().subDrop*w.sizeMultiplier/t.sizeMultiplier)}var x;t.style===Te.DISPLAY?x=c.sup1:t.style.cramped?x=c.sup3:x=c.sup2;var k=t.sizeMultiplier,T=me(.5/c.ptPerEm/k),y=null;if(d){var W=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");(o instanceof Kt||W)&&(y=me(-o.italic))}var z;if(r&&d){u=Math.max(u,x,r.depth+.25*c.xHeight),m=Math.max(m,c.sub2);var P=c.defaultRuleThickness,R=4*P;if(u-r.depth-(d.height-m)<R){m=R-(u-r.depth)+d.height;var U=.8*c.xHeight-(u-r.depth);U>0&&(u+=U,m-=U)}var S=[{type:"elem",elem:d,shift:m,marginRight:T,marginLeft:y},{type:"elem",elem:r,shift:-u,marginRight:T}];z=K.makeVList({positionType:"individualShift",children:S},t)}else if(d){m=Math.max(m,c.sub1,d.height-.8*c.xHeight);var X=[{type:"elem",elem:d,marginLeft:y,marginRight:T}];z=K.makeVList({positionType:"shift",positionData:m,children:X},t)}else if(r)u=Math.max(u,x,r.depth+.25*c.xHeight),z=K.makeVList({positionType:"shift",positionData:-u,children:[{type:"elem",elem:r,marginRight:T}]},t);else throw new Error("supsub must have either sup or sub.");var j=lo(o,"right")||"mord";return K.makeSpan([j],[o,K.makeSpan(["msupsub"],[z])],t)},mathmlBuilder(e,t){var n=!1,s,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(n=!0,s=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var i=[Je(e.base,t)];e.sub&&i.push(Je(e.sub,t)),e.sup&&i.push(Je(e.sup,t));var o;if(n)o=s?"mover":"munder";else if(e.sub)if(e.sup){var r=e.base;r&&r.type==="op"&&r.limits&&t.style===Te.DISPLAY||r&&r.type==="operatorname"&&r.alwaysHandleSupSub&&(t.style===Te.DISPLAY||r.limits)?o="munderover":o="msubsup"}else{var d=e.base;d&&d.type==="op"&&d.limits&&(t.style===Te.DISPLAY||d.alwaysHandleSupSub)||d&&d.type==="operatorname"&&d.alwaysHandleSupSub&&(d.limits||t.style===Te.DISPLAY)?o="munder":o="msub"}else{var c=e.base;c&&c.type==="op"&&c.limits&&(t.style===Te.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||t.style===Te.DISPLAY)?o="mover":o="msup"}return new re.MathNode(o,i)}});cs({type:"atom",htmlBuilder(e,t){return K.mathsym(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var n=new re.MathNode("mo",[Qt(e.text,e.mode)]);if(e.family==="bin"){var s=vo(e,t);s==="bold-italic"&&n.setAttribute("mathvariant",s)}else e.family==="punct"?n.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&n.setAttribute("stretchy","false");return n}});var lc={mi:"italic",mn:"normal",mtext:"normal"};cs({type:"mathord",htmlBuilder(e,t){return K.makeOrd(e,t,"mathord")},mathmlBuilder(e,t){var n=new re.MathNode("mi",[Qt(e.text,e.mode,t)]),s=vo(e,t)||"italic";return s!==lc[n.type]&&n.setAttribute("mathvariant",s),n}});cs({type:"textord",htmlBuilder(e,t){return K.makeOrd(e,t,"textord")},mathmlBuilder(e,t){var n=Qt(e.text,e.mode,t),s=vo(e,t)||"normal",a;return e.mode==="text"?a=new re.MathNode("mtext",[n]):/[0-9]/.test(e.text)?a=new re.MathNode("mn",[n]):e.text==="\\prime"?a=new re.MathNode("mo",[n]):a=new re.MathNode("mi",[n]),s!==lc[a.type]&&a.setAttribute("mathvariant",s),a}});var to={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},no={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};cs({type:"spacing",htmlBuilder(e,t){if(no.hasOwnProperty(e.text)){var n=no[e.text].className||"";if(e.mode==="text"){var s=K.makeOrd(e,t,"textord");return s.classes.push(n),s}else return K.makeSpan(["mspace",n],[K.mathsym(e.text,e.mode,t)],t)}else{if(to.hasOwnProperty(e.text))return K.makeSpan(["mspace",to[e.text]],[],t);throw new ue('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var n;if(no.hasOwnProperty(e.text))n=new re.MathNode("mtext",[new re.TextNode("\xA0")]);else{if(to.hasOwnProperty(e.text))return new re.MathNode("mspace");throw new ue('Unknown type of space "'+e.text+'"')}return n}});var ol=()=>{var e=new re.MathNode("mtd",[]);return e.setAttribute("width","50%"),e};cs({type:"tag",mathmlBuilder(e,t){var n=new re.MathNode("mtable",[new re.MathNode("mtr",[ol(),new re.MathNode("mtd",[Qn(e.body,t)]),ol(),new re.MathNode("mtd",[Qn(e.tag,t)])])]);return n.setAttribute("width","100%"),n}});var rl={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},ll={"\\textbf":"textbf","\\textmd":"textmd"},m0={"\\textit":"textit","\\textup":"textup"},cl=(e,t)=>{var n=e.font;if(n){if(rl[n])return t.withTextFontFamily(rl[n]);if(ll[n])return t.withTextFontWeight(ll[n]);if(n==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(m0[n])};we({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:n,funcName:s}=e,a=t[0];return{type:"text",mode:n.mode,body:dt(a),font:s}},htmlBuilder(e,t){var n=cl(e,t),s=mt(e.body,n,!0);return K.makeSpan(["mord","text"],s,n)},mathmlBuilder(e,t){var n=cl(e,t);return Qn(e.body,n)}});we({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:n}=e;return{type:"underline",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=He(e.body,t),s=K.makeLineSpan("underline-line",t),a=t.fontMetrics().defaultRuleThickness,i=K.makeVList({positionType:"top",positionData:n.height,children:[{type:"kern",size:a},{type:"elem",elem:s},{type:"kern",size:3*a},{type:"elem",elem:n}]},t);return K.makeSpan(["mord","underline"],[i],t)},mathmlBuilder(e,t){var n=new re.MathNode("mo",[new re.TextNode("\u203E")]);n.setAttribute("stretchy","true");var s=new re.MathNode("munder",[Je(e.body,t),n]);return s.setAttribute("accentunder","true"),s}});we({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:n}=e;return{type:"vcenter",mode:n.mode,body:t[0]}},htmlBuilder(e,t){var n=He(e.body,t),s=t.fontMetrics().axisHeight,a=.5*(n.height-s-(n.depth+s));return K.makeVList({positionType:"shift",positionData:a,children:[{type:"elem",elem:n}]},t)},mathmlBuilder(e,t){return new re.MathNode("mpadded",[Je(e.body,t)],["vcenter"])}});we({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,n){throw new ue("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var n=dl(e),s=[],a=t.havingStyle(t.style.text()),i=0;i<n.length;i++){var o=n[i];o==="~"&&(o="\\textasciitilde"),s.push(K.makeSymbol(o,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return K.makeSpan(["mord","text"].concat(a.sizingClasses(t)),K.tryCombineChars(s),a)},mathmlBuilder(e,t){var n=new re.TextNode(dl(e)),s=new re.MathNode("mtext",[n]);return s.setAttribute("mathvariant","monospace"),s}});var dl=e=>e.body.replace(/ /g,e.star?"\u2423":"\xA0"),Xn=Il,cc=`[ \r
	]`,f0="\\\\[a-zA-Z@]+",g0="\\\\[^\uD800-\uDFFF]",w0="("+f0+")"+cc+"*",y0=`\\\\(
|[ \r	]+
?)[ \r	]*`,po="[\u0300-\u036F]",b0=new RegExp(po+"+$"),v0="("+cc+"+)|"+(y0+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(po+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(po+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+w0)+("|"+g0+")"),hl=class{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(v0,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){var e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new fn("EOF",new tn(this,t,t));var n=this.tokenRegex.exec(e);if(n===null||n.index!==t)throw new ue("Unexpected character: '"+e[t]+"'",new fn(e[t],new tn(this,t,t+1)));var s=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[s]===14){var a=e.indexOf(`
`,this.tokenRegex.lastIndex);return a===-1?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=a+1,this.lex()}return new fn(s,new tn(this,t,this.tokenRegex.lastIndex))}},k0=class{constructor(e,t){e===void 0&&(e={}),t===void 0&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new ue("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var t in e)e.hasOwnProperty(t)&&(e[t]==null?delete this.current[t]:this.current[t]=e[t])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return this.current.hasOwnProperty(e)||this.builtins.hasOwnProperty(e)}get(e){return this.current.hasOwnProperty(e)?this.current[e]:this.builtins[e]}set(e,t,n){if(n===void 0&&(n=!1),n){for(var s=0;s<this.undefStack.length;s++)delete this.undefStack[s][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{var a=this.undefStack[this.undefStack.length-1];a&&!a.hasOwnProperty(e)&&(a[e]=this.current[e])}t==null?delete this.current[e]:this.current[e]=t}},x0=Zl;C("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});C("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});C("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});C("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});C("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var n=e.future();return t[0].length===1&&t[0][0].text===n.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});C("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");C("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var ul={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};C("\\char",function(e){var t=e.popToken(),n,s="";if(t.text==="'")n=8,t=e.popToken();else if(t.text==='"')n=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")s=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new ue("\\char` missing argument");s=t.text.charCodeAt(0)}else n=10;if(n){if(s=ul[t.text],s==null||s>=n)throw new ue("Invalid base-"+n+" digit "+t.text);for(var a;(a=ul[e.future().text])!=null&&a<n;)s*=n,s+=a,e.popToken()}return"\\@char{"+s+"}"});var Mo=(e,t,n,s)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new ue("\\newcommand's first argument must be a macro name");var i=a[0].text,o=e.isDefined(i);if(o&&!t)throw new ue("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!o&&!n)throw new ue("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var r=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var d="",c=e.expandNextToken();c.text!=="]"&&c.text!=="EOF";)d+=c.text,c=e.expandNextToken();if(!d.match(/^\s*[0-9]+\s*$/))throw new ue("Invalid number of arguments: "+d);r=parseInt(d),a=e.consumeArg().tokens}return o&&s||e.macros.set(i,{tokens:a,numArgs:r}),""};C("\\newcommand",e=>Mo(e,!1,!0,!1));C("\\renewcommand",e=>Mo(e,!0,!1,!1));C("\\providecommand",e=>Mo(e,!0,!0,!0));C("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(n=>n.text).join("")),""});C("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(n=>n.text).join("")),""});C("\\show",e=>{var t=e.popToken(),n=t.text;return console.log(t,e.macros.get(n),Xn[n],tt.math[n],tt.text[n]),""});C("\\bgroup","{");C("\\egroup","}");C("~","\\nobreakspace");C("\\lq","`");C("\\rq","'");C("\\aa","\\r a");C("\\AA","\\r A");C("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");C("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");C("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");C("\u212C","\\mathscr{B}");C("\u2130","\\mathscr{E}");C("\u2131","\\mathscr{F}");C("\u210B","\\mathscr{H}");C("\u2110","\\mathscr{I}");C("\u2112","\\mathscr{L}");C("\u2133","\\mathscr{M}");C("\u211B","\\mathscr{R}");C("\u212D","\\mathfrak{C}");C("\u210C","\\mathfrak{H}");C("\u2128","\\mathfrak{Z}");C("\\Bbbk","\\Bbb{k}");C("\xB7","\\cdotp");C("\\llap","\\mathllap{\\textrm{#1}}");C("\\rlap","\\mathrlap{\\textrm{#1}}");C("\\clap","\\mathclap{\\textrm{#1}}");C("\\mathstrut","\\vphantom{(}");C("\\underbar","\\underline{\\text{#1}}");C("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}');C("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");C("\\ne","\\neq");C("\u2260","\\neq");C("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");C("\u2209","\\notin");C("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");C("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");C("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");C("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");C("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");C("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");C("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");C("\u27C2","\\perp");C("\u203C","\\mathclose{!\\mkern-0.8mu!}");C("\u220C","\\notni");C("\u231C","\\ulcorner");C("\u231D","\\urcorner");C("\u231E","\\llcorner");C("\u231F","\\lrcorner");C("\xA9","\\copyright");C("\xAE","\\textregistered");C("\uFE0F","\\textregistered");C("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');C("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');C("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');C("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');C("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");C("\u22EE","\\vdots");C("\\varGamma","\\mathit{\\Gamma}");C("\\varDelta","\\mathit{\\Delta}");C("\\varTheta","\\mathit{\\Theta}");C("\\varLambda","\\mathit{\\Lambda}");C("\\varXi","\\mathit{\\Xi}");C("\\varPi","\\mathit{\\Pi}");C("\\varSigma","\\mathit{\\Sigma}");C("\\varUpsilon","\\mathit{\\Upsilon}");C("\\varPhi","\\mathit{\\Phi}");C("\\varPsi","\\mathit{\\Psi}");C("\\varOmega","\\mathit{\\Omega}");C("\\substack","\\begin{subarray}{c}#1\\end{subarray}");C("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");C("\\boxed","\\fbox{$\\displaystyle{#1}$}");C("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");C("\\implies","\\DOTSB\\;\\Longrightarrow\\;");C("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");C("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");C("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var pl={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"};C("\\dots",function(e){var t="\\dotso",n=e.expandAfterFuture().text;return n in pl?t=pl[n]:(n.slice(0,4)==="\\not"||n in tt.math&&$e.contains(["bin","rel"],tt.math[n].group))&&(t="\\dotsb"),t});var Io={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};C("\\dotso",function(e){var t=e.future().text;return t in Io?"\\ldots\\,":"\\ldots"});C("\\dotsc",function(e){var t=e.future().text;return t in Io&&t!==","?"\\ldots\\,":"\\ldots"});C("\\cdots",function(e){var t=e.future().text;return t in Io?"\\@cdots\\,":"\\@cdots"});C("\\dotsb","\\cdots");C("\\dotsm","\\cdots");C("\\dotsi","\\!\\cdots");C("\\dotsx","\\ldots\\,");C("\\DOTSI","\\relax");C("\\DOTSB","\\relax");C("\\DOTSX","\\relax");C("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");C("\\,","\\tmspace+{3mu}{.1667em}");C("\\thinspace","\\,");C("\\>","\\mskip{4mu}");C("\\:","\\tmspace+{4mu}{.2222em}");C("\\medspace","\\:");C("\\;","\\tmspace+{5mu}{.2777em}");C("\\thickspace","\\;");C("\\!","\\tmspace-{3mu}{.1667em}");C("\\negthinspace","\\!");C("\\negmedspace","\\tmspace-{4mu}{.2222em}");C("\\negthickspace","\\tmspace-{5mu}{.277em}");C("\\enspace","\\kern.5em ");C("\\enskip","\\hskip.5em\\relax");C("\\quad","\\hskip1em\\relax");C("\\qquad","\\hskip2em\\relax");C("\\tag","\\@ifstar\\tag@literal\\tag@paren");C("\\tag@paren","\\tag@literal{({#1})}");C("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new ue("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});C("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");C("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");C("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");C("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");C("\\newline","\\\\\\relax");C("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var dc=me(pn["Main-Regular"][84][1]-.7*pn["Main-Regular"][65][1]);C("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+dc+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");C("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+dc+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");C("\\hspace","\\@ifstar\\@hspacer\\@hspace");C("\\@hspace","\\hskip #1\\relax");C("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");C("\\ordinarycolon",":");C("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");C("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');C("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');C("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');C("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');C("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');C("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');C("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');C("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');C("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');C("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');C("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');C("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');C("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');C("\u2237","\\dblcolon");C("\u2239","\\eqcolon");C("\u2254","\\coloneqq");C("\u2255","\\eqqcolon");C("\u2A74","\\Coloneqq");C("\\ratio","\\vcentcolon");C("\\coloncolon","\\dblcolon");C("\\colonequals","\\coloneqq");C("\\coloncolonequals","\\Coloneqq");C("\\equalscolon","\\eqqcolon");C("\\equalscoloncolon","\\Eqqcolon");C("\\colonminus","\\coloneq");C("\\coloncolonminus","\\Coloneq");C("\\minuscolon","\\eqcolon");C("\\minuscoloncolon","\\Eqcolon");C("\\coloncolonapprox","\\Colonapprox");C("\\coloncolonsim","\\Colonsim");C("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");C("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");C("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");C("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");C("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");C("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");C("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");C("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");C("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");C("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");C("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");C("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");C("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");C("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");C("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");C("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");C("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");C("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");C("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");C("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");C("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");C("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");C("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");C("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");C("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");C("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");C("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");C("\\imath","\\html@mathml{\\@imath}{\u0131}");C("\\jmath","\\html@mathml{\\@jmath}{\u0237}");C("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");C("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");C("\u27E6","\\llbracket");C("\u27E7","\\rrbracket");C("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");C("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");C("\u2983","\\lBrace");C("\u2984","\\rBrace");C("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");C("\u29B5","\\minuso");C("\\darr","\\downarrow");C("\\dArr","\\Downarrow");C("\\Darr","\\Downarrow");C("\\lang","\\langle");C("\\rang","\\rangle");C("\\uarr","\\uparrow");C("\\uArr","\\Uparrow");C("\\Uarr","\\Uparrow");C("\\N","\\mathbb{N}");C("\\R","\\mathbb{R}");C("\\Z","\\mathbb{Z}");C("\\alef","\\aleph");C("\\alefsym","\\aleph");C("\\Alpha","\\mathrm{A}");C("\\Beta","\\mathrm{B}");C("\\bull","\\bullet");C("\\Chi","\\mathrm{X}");C("\\clubs","\\clubsuit");C("\\cnums","\\mathbb{C}");C("\\Complex","\\mathbb{C}");C("\\Dagger","\\ddagger");C("\\diamonds","\\diamondsuit");C("\\empty","\\emptyset");C("\\Epsilon","\\mathrm{E}");C("\\Eta","\\mathrm{H}");C("\\exist","\\exists");C("\\harr","\\leftrightarrow");C("\\hArr","\\Leftrightarrow");C("\\Harr","\\Leftrightarrow");C("\\hearts","\\heartsuit");C("\\image","\\Im");C("\\infin","\\infty");C("\\Iota","\\mathrm{I}");C("\\isin","\\in");C("\\Kappa","\\mathrm{K}");C("\\larr","\\leftarrow");C("\\lArr","\\Leftarrow");C("\\Larr","\\Leftarrow");C("\\lrarr","\\leftrightarrow");C("\\lrArr","\\Leftrightarrow");C("\\Lrarr","\\Leftrightarrow");C("\\Mu","\\mathrm{M}");C("\\natnums","\\mathbb{N}");C("\\Nu","\\mathrm{N}");C("\\Omicron","\\mathrm{O}");C("\\plusmn","\\pm");C("\\rarr","\\rightarrow");C("\\rArr","\\Rightarrow");C("\\Rarr","\\Rightarrow");C("\\real","\\Re");C("\\reals","\\mathbb{R}");C("\\Reals","\\mathbb{R}");C("\\Rho","\\mathrm{P}");C("\\sdot","\\cdot");C("\\sect","\\S");C("\\spades","\\spadesuit");C("\\sub","\\subset");C("\\sube","\\subseteq");C("\\supe","\\supseteq");C("\\Tau","\\mathrm{T}");C("\\thetasym","\\vartheta");C("\\weierp","\\wp");C("\\Zeta","\\mathrm{Z}");C("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");C("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");C("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");C("\\bra","\\mathinner{\\langle{#1}|}");C("\\ket","\\mathinner{|{#1}\\rangle}");C("\\braket","\\mathinner{\\langle{#1}\\rangle}");C("\\Bra","\\left\\langle#1\\right|");C("\\Ket","\\left|#1\\right\\rangle");var hc=e=>t=>{var n=t.consumeArg().tokens,s=t.consumeArg().tokens,a=t.consumeArg().tokens,i=t.consumeArg().tokens,o=t.macros.get("|"),r=t.macros.get("\\|");t.macros.beginGroup();var d=m=>l=>{e&&(l.macros.set("|",o),a.length&&l.macros.set("\\|",r));var p=m;if(!m&&a.length){var w=l.future();w.text==="|"&&(l.popToken(),p=!0)}return{tokens:p?a:s,numArgs:0}};t.macros.set("|",d(!1)),a.length&&t.macros.set("\\|",d(!0));var c=t.consumeArg().tokens,u=t.expandTokens([...i,...c,...n]);return t.macros.endGroup(),{tokens:u.reverse(),numArgs:0}};C("\\bra@ket",hc(!1));C("\\bra@set",hc(!0));C("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");C("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");C("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");C("\\angln","{\\angl n}");C("\\blue","\\textcolor{##6495ed}{#1}");C("\\orange","\\textcolor{##ffa500}{#1}");C("\\pink","\\textcolor{##ff00af}{#1}");C("\\red","\\textcolor{##df0030}{#1}");C("\\green","\\textcolor{##28ae7b}{#1}");C("\\gray","\\textcolor{gray}{#1}");C("\\purple","\\textcolor{##9d38bd}{#1}");C("\\blueA","\\textcolor{##ccfaff}{#1}");C("\\blueB","\\textcolor{##80f6ff}{#1}");C("\\blueC","\\textcolor{##63d9ea}{#1}");C("\\blueD","\\textcolor{##11accd}{#1}");C("\\blueE","\\textcolor{##0c7f99}{#1}");C("\\tealA","\\textcolor{##94fff5}{#1}");C("\\tealB","\\textcolor{##26edd5}{#1}");C("\\tealC","\\textcolor{##01d1c1}{#1}");C("\\tealD","\\textcolor{##01a995}{#1}");C("\\tealE","\\textcolor{##208170}{#1}");C("\\greenA","\\textcolor{##b6ffb0}{#1}");C("\\greenB","\\textcolor{##8af281}{#1}");C("\\greenC","\\textcolor{##74cf70}{#1}");C("\\greenD","\\textcolor{##1fab54}{#1}");C("\\greenE","\\textcolor{##0d923f}{#1}");C("\\goldA","\\textcolor{##ffd0a9}{#1}");C("\\goldB","\\textcolor{##ffbb71}{#1}");C("\\goldC","\\textcolor{##ff9c39}{#1}");C("\\goldD","\\textcolor{##e07d10}{#1}");C("\\goldE","\\textcolor{##a75a05}{#1}");C("\\redA","\\textcolor{##fca9a9}{#1}");C("\\redB","\\textcolor{##ff8482}{#1}");C("\\redC","\\textcolor{##f9685d}{#1}");C("\\redD","\\textcolor{##e84d39}{#1}");C("\\redE","\\textcolor{##bc2612}{#1}");C("\\maroonA","\\textcolor{##ffbde0}{#1}");C("\\maroonB","\\textcolor{##ff92c6}{#1}");C("\\maroonC","\\textcolor{##ed5fa6}{#1}");C("\\maroonD","\\textcolor{##ca337c}{#1}");C("\\maroonE","\\textcolor{##9e034e}{#1}");C("\\purpleA","\\textcolor{##ddd7ff}{#1}");C("\\purpleB","\\textcolor{##c6b9fc}{#1}");C("\\purpleC","\\textcolor{##aa87ff}{#1}");C("\\purpleD","\\textcolor{##7854ab}{#1}");C("\\purpleE","\\textcolor{##543b78}{#1}");C("\\mintA","\\textcolor{##f5f9e8}{#1}");C("\\mintB","\\textcolor{##edf2df}{#1}");C("\\mintC","\\textcolor{##e0e5cc}{#1}");C("\\grayA","\\textcolor{##f6f7f7}{#1}");C("\\grayB","\\textcolor{##f0f1f2}{#1}");C("\\grayC","\\textcolor{##e3e5e6}{#1}");C("\\grayD","\\textcolor{##d6d8da}{#1}");C("\\grayE","\\textcolor{##babec2}{#1}");C("\\grayF","\\textcolor{##888d93}{#1}");C("\\grayG","\\textcolor{##626569}{#1}");C("\\grayH","\\textcolor{##3b3e40}{#1}");C("\\grayI","\\textcolor{##21242c}{#1}");C("\\kaBlue","\\textcolor{##314453}{#1}");C("\\kaGreen","\\textcolor{##71B307}{#1}");var uc={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},A0=class{constructor(e,t,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new k0(x0,t.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new hl(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var t,n,s;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;t=this.popToken(),{tokens:s,end:n}=this.consumeArg(["]"])}else({tokens:s,start:t,end:n}=this.consumeArg());return this.pushToken(new fn("EOF",n.loc)),this.pushTokens(s),t.range(n,"")}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var t=[],n=e&&e.length>0;n||this.consumeSpaces();var s=this.future(),a,i=0,o=0;do{if(a=this.popToken(),t.push(a),a.text==="{")++i;else if(a.text==="}"){if(--i,i===-1)throw new ue("Extra }",a)}else if(a.text==="EOF")throw new ue("Unexpected end of input in a macro argument, expected '"+(e&&n?e[o]:"}")+"'",a);if(e&&n)if((i===0||i===1&&e[o]==="{")&&a.text===e[o]){if(++o,o===e.length){t.splice(-o,o);break}}else o=0}while(i!==0||n);return s.text==="{"&&t[t.length-1].text==="}"&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:s,end:a}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new ue("The length of delimiters doesn't match the number of args!");for(var n=t[0],s=0;s<n.length;s++){var a=this.popToken();if(n[s]!==a.text)throw new ue("Use of the macro doesn't match its definition",a)}}for(var i=[],o=0;o<e;o++)i.push(this.consumeArg(t&&t[o+1]).tokens);return i}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new ue("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var t=this.popToken(),n=t.text,s=t.noexpand?null:this._getExpansion(n);if(s==null||e&&s.unexpandable){if(e&&s==null&&n[0]==="\\"&&!this.isDefined(n))throw new ue("Undefined control sequence: "+n);return this.pushToken(t),!1}this.countExpansion(1);var a=s.tokens,i=this.consumeArgs(s.numArgs,s.delimiters);if(s.numArgs){a=a.slice();for(var o=a.length-1;o>=0;--o){var r=a[o];if(r.text==="#"){if(o===0)throw new ue("Incomplete placeholder at end of macro body",r);if(r=a[--o],r.text==="#")a.splice(o+1,1);else if(/^[1-9]$/.test(r.text))a.splice(o,2,...i[+r.text-1]);else throw new ue("Not a valid argument number",r)}}}return this.pushTokens(a),a.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}throw new Error}expandMacro(e){return this.macros.has(e)?this.expandTokens([new fn(e)]):void 0}expandTokens(e){var t=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var s=this.stack.pop();s.treatAsRelax&&(s.noexpand=!1,s.treatAsRelax=!1),t.push(s)}return this.countExpansion(t.length),t}expandMacroAsText(e){var t=this.expandMacro(e);return t&&t.map(n=>n.text).join("")}_getExpansion(e){var t=this.macros.get(e);if(t==null)return t;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var s=typeof t=="function"?t(this):t;if(typeof s=="string"){var a=0;if(s.indexOf("#")!==-1)for(var i=s.replace(/##/g,"");i.indexOf("#"+(a+1))!==-1;)++a;for(var o=new hl(s,this.settings),r=[],d=o.lex();d.text!=="EOF";)r.push(d),d=o.lex();r.reverse();var c={tokens:r,numArgs:a};return c}return s}isDefined(e){return this.macros.has(e)||Xn.hasOwnProperty(e)||tt.math.hasOwnProperty(e)||tt.text.hasOwnProperty(e)||uc.hasOwnProperty(e)}isExpandable(e){var t=this.macros.get(e);return t!=null?typeof t=="string"||typeof t=="function"||!t.unexpandable:Xn.hasOwnProperty(e)&&!Xn[e].primitive}},ml=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Oa=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),so={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},fl={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},pc=class mc{constructor(t,n){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new A0(t,n,this.mode),this.settings=n,this.leftrightDepth=0}expect(t,n){if(n===void 0&&(n=!0),this.fetch().text!==t)throw new ue("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());n&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var n=this.nextToken;this.consume(),this.gullet.pushToken(new fn("}")),this.gullet.pushTokens(t);var s=this.parseExpression(!1);return this.expect("}"),this.nextToken=n,s}parseExpression(t,n){for(var s=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(mc.endOfExpression.indexOf(a.text)!==-1||n&&a.text===n||t&&Xn[a.text]&&Xn[a.text].infix)break;var i=this.parseAtom(n);if(i){if(i.type==="internal")continue}else break;s.push(i)}return this.mode==="text"&&this.formLigatures(s),this.handleInfixNodes(s)}handleInfixNodes(t){for(var n=-1,s,a=0;a<t.length;a++)if(t[a].type==="infix"){if(n!==-1)throw new ue("only one infix operator per group",t[a].token);n=a,s=t[a].replaceWith}if(n!==-1&&s){var i,o,r=t.slice(0,n),d=t.slice(n+1);r.length===1&&r[0].type==="ordgroup"?i=r[0]:i={type:"ordgroup",mode:this.mode,body:r},d.length===1&&d[0].type==="ordgroup"?o=d[0]:o={type:"ordgroup",mode:this.mode,body:d};var c;return s==="\\\\abovefrac"?c=this.callFunction(s,[i,t[n],o],[]):c=this.callFunction(s,[i,o],[]),[c]}else return t}handleSupSubscript(t){var n=this.fetch(),s=n.text;this.consume(),this.consumeSpaces();var a;do{var i;a=this.parseGroup(t)}while(((i=a)==null?void 0:i.type)==="internal");if(!a)throw new ue("Expected group after '"+s+"'",n);return a}formatUnsupportedCmd(t){for(var n=[],s=0;s<t.length;s++)n.push({type:"textord",mode:"text",text:t[s]});var a={type:"text",mode:this.mode,body:n},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return i}parseAtom(t){var n=this.parseGroup("atom",t);if(n?.type==="internal"||this.mode==="text")return n;for(var s,a;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(n&&n.type==="op"){var o=i.text==="\\limits";n.limits=o,n.alwaysHandleSupSub=!0}else if(n&&n.type==="operatorname")n.alwaysHandleSupSub&&(n.limits=i.text==="\\limits");else throw new ue("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(s)throw new ue("Double superscript",i);s=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(a)throw new ue("Double subscript",i);a=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(s)throw new ue("Double superscript",i);var r={type:"textord",mode:this.mode,text:"\\prime"},d=[r];for(this.consume();this.fetch().text==="'";)d.push(r),this.consume();this.fetch().text==="^"&&d.push(this.handleSupSubscript("superscript")),s={type:"ordgroup",mode:this.mode,body:d}}else if(Oa[i.text]){var c=ml.test(i.text),u=[];for(u.push(new fn(Oa[i.text])),this.consume();;){var m=this.fetch().text;if(!Oa[m]||ml.test(m)!==c)break;u.unshift(new fn(Oa[m])),this.consume()}var l=this.subparse(u);c?a={type:"ordgroup",mode:"math",body:l}:s={type:"ordgroup",mode:"math",body:l}}else break}return s||a?{type:"supsub",mode:this.mode,base:n,sup:s,sub:a}:n}parseFunction(t,n){var s=this.fetch(),a=s.text,i=Xn[a];if(!i)return null;if(this.consume(),n&&n!=="atom"&&!i.allowedInArgument)throw new ue("Got function '"+a+"' with no arguments"+(n?" as "+n:""),s);if(this.mode==="text"&&!i.allowedInText)throw new ue("Can't use function '"+a+"' in text mode",s);if(this.mode==="math"&&i.allowedInMath===!1)throw new ue("Can't use function '"+a+"' in math mode",s);var{args:o,optArgs:r}=this.parseArguments(a,i);return this.callFunction(a,o,r,s,t)}callFunction(t,n,s,a,i){var o={funcName:t,parser:this,token:a,breakOnTokenText:i},r=Xn[t];if(r&&r.handler)return r.handler(o,n,s);throw new ue("No function handler for "+t)}parseArguments(t,n){var s=n.numArgs+n.numOptionalArgs;if(s===0)return{args:[],optArgs:[]};for(var a=[],i=[],o=0;o<s;o++){var r=n.argTypes&&n.argTypes[o],d=o<n.numOptionalArgs;(n.primitive&&r==null||n.type==="sqrt"&&o===1&&i[0]==null)&&(r="primitive");var c=this.parseGroupOfType("argument to '"+t+"'",r,d);if(d)i.push(c);else if(c!=null)a.push(c);else throw new ue("Null argument, please report this as a bug")}return{args:a,optArgs:i}}parseGroupOfType(t,n,s){switch(n){case"color":return this.parseColorGroup(s);case"size":return this.parseSizeGroup(s);case"url":return this.parseUrlGroup(s);case"math":case"text":return this.parseArgumentGroup(s,n);case"hbox":{var a=this.parseArgumentGroup(s,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text"}:null}case"raw":{var i=this.parseStringGroup("raw",s);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(s)throw new ue("A primitive argument cannot be optional");var o=this.parseGroup(t);if(o==null)throw new ue("Expected group as "+t,this.fetch());return o}case"original":case null:case void 0:return this.parseArgumentGroup(s);default:throw new ue("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,n){var s=this.gullet.scanArgument(n);if(s==null)return null;for(var a="",i;(i=this.fetch()).text!=="EOF";)a+=i.text,this.consume();return this.consume(),s.text=a,s}parseRegexGroup(t,n){for(var s=this.fetch(),a=s,i="",o;(o=this.fetch()).text!=="EOF"&&t.test(i+o.text);)a=o,i+=a.text,this.consume();if(i==="")throw new ue("Invalid "+n+": '"+s.text+"'",s);return s.range(a,i)}parseColorGroup(t){var n=this.parseStringGroup("color",t);if(n==null)return null;var s=/^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);if(!s)throw new ue("Invalid color: '"+n.text+"'",n);var a=s[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var n,s=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?n=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):n=this.parseStringGroup("size",t),!n)return null;!t&&n.text.length===0&&(n.text="0pt",s=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);if(!a)throw new ue("Invalid size: '"+n.text+"'",n);var i={number:+(a[1]+a[2]),unit:a[3]};if(!xl(i))throw new ue("Invalid unit: '"+i.unit+"'",n);return{type:"size",mode:this.mode,value:i,isBlank:s}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var n=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),n==null)return null;var s=n.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:s}}parseArgumentGroup(t,n){var s=this.gullet.scanArgument(t);if(s==null)return null;var a=this.mode;n&&this.switchMode(n),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var o={type:"ordgroup",mode:this.mode,loc:s.loc,body:i};return n&&this.switchMode(a),o}parseGroup(t,n){var s=this.fetch(),a=s.text,i;if(a==="{"||a==="\\begingroup"){this.consume();var o=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var r=this.parseExpression(!1,o),d=this.fetch();this.expect(o),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:tn.range(s,d),body:r,semisimple:a==="\\begingroup"||void 0}}else if(i=this.parseFunction(n,t)||this.parseSymbol(),i==null&&a[0]==="\\"&&!uc.hasOwnProperty(a)){if(this.settings.throwOnError)throw new ue("Undefined control sequence: "+a,s);i=this.formatUnsupportedCmd(a),this.consume()}return i}formLigatures(t){for(var n=t.length-1,s=0;s<n;++s){var a=t[s],i=a.text;i==="-"&&t[s+1].text==="-"&&(s+1<n&&t[s+2].text==="-"?(t.splice(s,3,{type:"textord",mode:"text",loc:tn.range(a,t[s+2]),text:"---"}),n-=2):(t.splice(s,2,{type:"textord",mode:"text",loc:tn.range(a,t[s+1]),text:"--"}),n-=1)),(i==="'"||i==="`")&&t[s+1].text===i&&(t.splice(s,2,{type:"textord",mode:"text",loc:tn.range(a,t[s+1]),text:i+i}),n-=1)}}parseSymbol(){var t=this.fetch(),n=t.text;if(/^\\verb[^a-zA-Z]/.test(n)){this.consume();var s=n.slice(5),a=s.charAt(0)==="*";if(a&&(s=s.slice(1)),s.length<2||s.charAt(0)!==s.slice(-1))throw new ue(`\\verb assertion failed --
                    please report what input caused this bug`);return s=s.slice(1,-1),{type:"verb",mode:"text",body:s,star:a}}fl.hasOwnProperty(n[0])&&!tt[this.mode][n[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+n[0]+'" used in math mode',t),n=fl[n[0]]+n.slice(1));var i=b0.exec(n);i&&(n=n.substring(0,i.index),n==="i"?n="\u0131":n==="j"&&(n="\u0237"));var o;if(tt[this.mode][n]){this.settings.strict&&this.mode==="math"&&ro.indexOf(n)>=0&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+n[0]+'" used in math mode',t);var r=tt[this.mode][n].group,d=tn.range(t),c;if(hu.hasOwnProperty(r)){var u=r;c={type:"atom",mode:this.mode,family:u,loc:d,text:n}}else c={type:r,mode:this.mode,loc:d,text:n};o=c}else if(n.charCodeAt(0)>=128)this.settings.strict&&(vl(n.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+n[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+n[0]+'"'+(" ("+n.charCodeAt(0)+")"),t)),o={type:"textord",mode:"text",loc:tn.range(t),text:n};else return null;if(this.consume(),i)for(var m=0;m<i[0].length;m++){var l=i[0][m];if(!so[l])throw new ue("Unknown accent ' "+l+"'",t);var p=so[l][this.mode]||so[l].text;if(!p)throw new ue("Accent "+l+" unsupported in "+this.mode+" mode",t);o={type:"accent",mode:this.mode,loc:tn.range(t),label:p,isStretchy:!1,isShifty:!0,base:o}}return o}};pc.endOfExpression=["}","\\endgroup","\\end","\\right","&"];var Do=function(e,t){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new pc(e,t);delete n.gullet.macros.current["\\df@tag"];var s=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!t.displayMode)throw new ue("\\tag works only in display equations");s=[{type:"tag",mode:"text",body:s,tag:n.subparse([new fn("\\df@tag")])}]}return s},fc=function(e,t,n){t.textContent="";var s=qo(e,n).toNode();t.appendChild(s)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),fc=function(){throw new ue("KaTeX doesn't work in quirks mode.")});var C0=function(e,t){var n=qo(e,t).toMarkup();return n},S0=function(e,t){var n=new mo(t);return Do(e,n)},gc=function(e,t,n){if(n.throwOnError||!(e instanceof ue))throw e;var s=K.makeSpan(["katex-error"],[new Kt(t)]);return s.setAttribute("title",e.toString()),s.setAttribute("style","color:"+n.errorColor),s},qo=function(e,t){var n=new mo(t);try{var s=Do(e,n);return Pu(s,e,n)}catch(a){return gc(a,e,n)}},$0=function(e,t){var n=new mo(t);try{var s=Do(e,n);return Wu(s,e,n)}catch(a){return gc(a,e,n)}},L0="0.16.22",T0={Span:na,Anchor:wo,SymbolNode:Kt,SvgNode:Rn,PathNode:Kn,LineNode:oo},wc={version:L0,render:fc,renderToString:C0,ParseError:ue,SETTINGS_SCHEMA:Ha,__parse:S0,__renderToDomTree:qo,__renderToHTMLTree:$0,__setFontMetrics:su,__defineSymbol:h,__defineFunction:we,__defineMacro:C,__domTree:T0};var yc={id:"variables-1",chapter:1,number:"1.1",title:"Make a variable, change it, read it",from:"Review 1 \xB7 Day 0",minutes:20,skills:[],goals:["Make a variable of type `int`, `double`, `string`, or `bool`","Change a variable and say what it holds after each line","Tell a string from a variable's name by its quotation marks"],blocks:[{type:"text",md:"A **variable** is a name that holds a value. Line 6 of the game's `Program.cs` makes one:\n\n`int maxHp = 10;`\n\nThe game reads `maxHp` in many places, every health bar under the map among them. Change the 10 on line 6, and every place that reads `maxHp` gets the new number."},{type:"recipe",title:"Making a variable",template:"{Type} {name} = {value};",parts:[{slot:"{Type}",meaning:"the kind of value it holds: `int`, `double`, `string`, or `bool`"},{slot:"{name}",meaning:"the name you use to read it or change it later"},{slot:"=",meaning:"stores the value on the right in the variable on the left"},{slot:"{value}",meaning:"what the variable holds first"}]},{type:"text",md:'## Four types\n\n- `int` is a whole number: `10`, `0`, `-3`.\n- `double` is a number with a decimal point: `1.5`, `8.25`.\n- `string` is text in double quotation marks: `"Rook"`, `"torch"`.\n- `bool` is `true` or `false`.'},{type:"code",code:`string name = "Rook";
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
}`,tests:[{call:"AfterFight(10, 3)",expect:"11"},{call:"AfterFight(7, 7)",expect:"4"},{call:"AfterFight(2, 0)",expect:"6"},{call:"AfterFight(8, 12)",expect:"0"}],hints:["Each line has the shape `hp = hp ... ;`, with `hp` on both sides of the `=`.","No `int` in front of `hp`. It already exists, and `int hp = hp + 4;` stops the build with CS0136."]},{type:"summary",items:["`int hp = 10;` makes a variable: a type, a name, `=`, and a first value.","`int` holds whole numbers, `double` numbers with a decimal point, `string` text in quotation marks, and `bool` `true` or `false`.","`hp = hp - 2;` works out the right side with the old `hp`, then stores the answer in `hp`.","The type goes in front of the name once. A second `int hp` does not build (CS0128).",'`"loot"` is text. `loot` is a name. With no variable by that name, the build stops (CS0103).',"`b = a;` copies the value. Changing `a` later leaves `b` as it was."]}]};var bc={id:"variables-2",chapter:1,number:"1.2",title:"Arithmetic, and dividing whole numbers",from:"Review 1 \xB7 Day 0",minutes:25,skills:[],goals:["Work out an expression with `+`, `-`, `*`, `/`, and `%` in the order C# does","Say what `/` gives when both sides are `int`, and when one side is a `double`","Split a total into full groups and a remainder with `/` and `%`","Predict what `+` prints when one side is a string"],blocks:[{type:"text",md:"C# does arithmetic with `+`, `-`, `*` (times), and `/` (divided by). `*` and `/` go before `+` and `-`, and anything in parentheses goes first."},{type:"code",code:`int attack = 4;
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
}`,tests:[{call:"Split(25)",expect:"8 each, 1 left"},{call:"Split(30)",expect:"10 each, 0 left"},{call:"Split(14)",expect:"4 each, 2 left"},{call:"Split(2)",expect:"0 each, 2 left"}],hints:["`gold / 3` is what each hero gets. `gold % 3` is what is left.",'Join the pieces with `+`: `each + " each, " + ...`. Watch the spaces inside the quotation marks.']},{type:"summary",items:["`*` and `/` go before `+` and `-`, and parentheses go first.","An `int` divided by an `int` is an `int`: `7 / 2` is 3. The decimal part is dropped, never rounded.","`%` is the remainder: `19 % 10` is 9.","If either side of `/` is a `double`, the answer is a `double`: `25 / 3.0` is 8.333333333333334.","`double average = total / 3;` still stores 8. The `int` division happens before the value is stored.",'With a string on the left, `+` joins: `"HP: " + 4 + 3` is `HP: 43`.']}]};var vc={id:"variables-3",chapter:1,number:"1.3",title:"Read what the player types, print it back",from:"Review 1 \xB7 Day 0",minutes:25,skills:[],goals:["Read a line of input with `Console.ReadLine()`","Turn typed digits into a number with `int.Parse` or `double.Parse`",'Print values inside text with an interpolated string, `$"{hp}"`',"Say which input makes `int.Parse` crash, and what the CS8600 and CS8604 warnings mean"],blocks:[{type:"text",md:"`Console.ReadLine()` waits for the player to type a line and press Enter, then gives back what they typed as a `string`. This program runs with `Mote` as its input."},{type:"code",code:`Console.WriteLine("Name your hero:");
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
}`,tests:[{call:"Receipt(15, 3, 50)",expect:"Total: 45, change: 5"},{call:"Receipt(10, 2, 20)",expect:"Total: 20, change: 0"},{call:"Receipt(7, 4, 30)",expect:"Total: 28, change: 2"}],hints:["Work out the total first: `int total = price * count;`","Braces can hold arithmetic, so the change can go straight into the text as `{paid - total}`."]},{type:"summary",items:['`Console.ReadLine()` gives back what the player typed as a `string`, even when it is digits: `"7" + 1` is `71`.',"`int.Parse(Console.ReadLine())` reads a whole number, and `double.Parse` reads one with a decimal point.","`int.Parse` on input like `ten` or `3.5` builds, then crashes with `FormatException`.","`warning CS8600` and `warning CS8604` on these lines are warnings. The program builds and runs.",'`$"{name} has {hp} health."` puts each value in place of its braces. Without the `$`, the braces print as typed.']}]};var kc={id:"if-1",chapter:2,number:"2.1",title:"if and else, and comparing two values",from:"Review 2 \xB7 Day 0",minutes:25,skills:[],goals:["Write an `if` with an `else` and say which block runs","Compare two values with `<`, `<=`, `>`, `>=`, `==`, and `!=`","Tell `=` (store) from `==` (compare)","Test a condition with the number right on its boundary"],blocks:[{type:"text",md:"An `if` runs a block of code only when its **condition** is true. The condition goes in parentheses. The block goes in braces, each brace on its own line."},{type:"code",code:`int hp = 3;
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
}`,tests:[{call:"Door(3)",expect:"open"},{call:"Door(2)",expect:"locked"},{call:"Door(10)",expect:"open"},{call:"Door(0)",expect:"locked"}],hints:['Inside the `if`, change `result` with no `string` in front: `result = "open";`',"3 is on the boundary, and 3 keys opens the door. Which of `>` and `>=` is true for 3?"]},{type:"summary",items:["`if (condition)` runs its block only when the condition is `true`. The `else` block runs only when it is `false`.","The comparisons are `<`, `<=`, `>`, `>=`, `==`, and `!=`, and each one gives `true` or `false`.","`=` stores and `==` compares. `if (hp = 0)` does not build (CS0029).","`keys > 5` is false when `keys` is 5. Test a condition with the boundary number.",'`==` on strings counts capital letters: `"Open" == "open"` is false.',"A `;` right after `if (...)` ends the `if`, and the block below it always runs (warning CS0642)."]}]};var xc={id:"if-2",chapter:2,number:"2.2",title:"else if: the first true test wins",from:"Review 2 \xB7 Day 0",minutes:25,skills:["wr-logic"],goals:["Write an `if` / `else if` / `else` chain","Say which block of a chain runs for a value, and which tests are never asked","Put the tests of a chain in an order that gives every value the right answer","Tell a chain from a row of separate `if`s"],blocks:[{type:"text",md:"An `else if` adds another test to an `if`. C# asks the tests from the top and runs the block of the **first** one that is true. Every test below that one is skipped. A last `else` runs only when every test was false."},{type:"recipe",title:"A chain",template:`if ({test 1})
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
}`,tests:[{call:"HealthWord(0)",expect:"down"},{call:"HealthWord(-2)",expect:"down"},{call:"HealthWord(3)",expect:"critical"},{call:"HealthWord(4)",expect:"wounded"},{call:"HealthWord(7)",expect:"wounded"},{call:"HealthWord(8)",expect:"fine"}],hints:["Ask the smallest boundary first: `hp <= 0`, then `hp <= 3`, then `hp <= 7`.",'`word` already holds `"fine"`, so the chain needs no `else`.',"If every number from 1 to 7 gives the same word, a later test is catching it first, or the chain is separate `if`s."]},{type:"summary",items:["A chain asks its tests from the top and runs only the block of the first true one.","Tests below the first true one are never asked. `else` runs only when every test was false.","With `<=` tests, put the smallest number first. A larger one first claims every value below it.","Separate `if`s are each asked every time, and a later block stores over an earlier one.","Inside a block, change a variable with no type in front. `string threat = ...` there does not build (CS0136).","A wrong order builds and runs with no message: a logic error."]}]};var Ac={id:"if-3",chapter:2,number:"2.3",title:"And, or, not, and an if inside an if",from:"Review 2 \xB7 Day 0",minutes:25,skills:[],goals:["Join two conditions with `&&` (and) or `||` (or)","Store a condition in a `bool` variable and flip it with `!`","Put an `if` inside another `if` and say when the inner one is asked"],blocks:[{type:"text",md:"Three operators combine conditions:\n\n- `&&` (and) is true when both sides are true.\n- `||` (or) is true when at least one side is true.\n- `!` (not) turns `true` into `false` and `false` into `true`."},{type:"code",code:`int hp = 6;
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
}`,tests:[{call:'Vault(5, "new")',expect:"open"},{call:'Vault(9, "full")',expect:"open"},{call:'Vault(3, "full")',expect:"open"},{call:'Vault(4, "new")',expect:"shut"},{call:'Vault(3, "Full")',expect:"shut"},{call:'Vault(2, "full")',expect:"shut"}],hints:["There are two ways in: `level >= 5`, or level 3 or more with a full moon. Join the two ways with `||`.","The second way is two conditions that both have to be true, joined with `&&` and wrapped in parentheses.",'`Vault(3, "Full")` should be `"shut"`: compare `moon` with `==`, which counts the capital F.']},{type:"summary",items:["`a && b` is true only when both are true. `a || b` is true when at least one is.","`!` flips a `bool`: `!(hp > 0)` is true when `hp` is 0 or less.","Each side of `&&` or `||` is a whole condition. `hp > 0 && < 10` does not build (CS1525).",'`bool hasRope = answer == "yes";` stores the result of the comparison, `true` or `false`.',"An `if` inside another `if` is asked only when the outer block runs."]}]};var Cc={id:"functions-1",chapter:3,number:"3.1",title:"Define a function, then call it",from:"Functions 1 \xB7 Day 1",minutes:20,skills:[],goals:["Define a function with no parameters","Call a function, and say what runs and in what order","Trace a function that calls another function","Fix `CS0103` and `CS0201` in a call"],blocks:[{type:"text",md:"A **function** is a block of code with a name. You write it once, in a **definition**, and run it as many times as you like, each time with a **call**."},{type:"recipe",title:"Defining a function with no parameters",template:`void {Name}()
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
}`,tests:[{call:"Divider()",expect:"~~~~~"},{call:"Banner()",expect:"~~~~~ QUESTS ~~~~~"}],hints:["A call is the name and the parentheses: `Divider()`.",'The spaces belong to the text in the middle: `" QUESTS "`, with a space on each side.']},{type:"summary",items:["`void PrintRule()` and a body in braces is a definition. Nothing in the body runs until a call.","A call is the name, the parentheses, and a semicolon: `PrintRule();`.","A function defined and never called prints nothing, and the build warns `CS8321`.","The order of the definitions does not matter. The order of the calls is the order things happen.","A misspelled call does not build (`CS0103`). A name with no parentheses does not build (`CS0201`)."]}]};var Sc={id:"functions-2",chapter:3,number:"3.2",title:"Hand a function one value",from:"Functions 2 \xB7 Day 2",minutes:25,skills:[],goals:["Define a function with one parameter and call it with different arguments","Point to the argument and the parameter in a call and its definition","Say what `CS7036` means and fix it","Say what a function would cost without its parameter"],blocks:[{type:"text",md:"These two functions are the same except for one word."},{type:"code",code:`PrintRookReady();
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
}`,tests:[{call:"TorchLine(5)",expect:"The torch has 5 turns left."},{call:"TorchLine(12)",expect:"The torch has 12 turns left."},{call:"TorchLine(1)",expect:"The torch has 1 turn left."},{call:"TorchLine(0)",expect:"The torch is out."}],hints:['The number in the line comes from the parameter: `"The torch has " + turns + " turns left."`.',"Test for 0 or less and for exactly 1 first. The `else` covers every other number."]},{type:"summary",items:["A parameter is written in the definition with its type: `void PrintReady(string name)`.","The argument is the value in the call. When the call runs, it is copied into the parameter.","The argument and the parameter do not need the same name. `PrintPotionAdvice(rookHp)` fills `hp`.",'`"name"` in quotes is the letters n, a, m, e. `name` without quotes is the value in the parameter.',"A call with a missing argument does not build (`CS7036`).","Without the parameter, every value needs its own copy of the function, and a rule change is an edit in every copy."]}]};var $c={id:"functions-3",chapter:3,number:"3.3",title:"Several parameters, in order",from:"Functions 3 \xB7 Day 3",minutes:25,skills:[],goals:["Define and call a function with several parameters","Match each argument to its parameter by position","Tell the swap the compiler catches (`CS1503`) from the swap it misses"],blocks:[{type:"text",md:"A function can take more than one value. Each parameter has its own type and name, and commas separate them."},{type:"recipe",title:"A function with several parameters",template:"void {Name}({Type1} {first}, {Type2} {second}, {Type3} {third})",parts:[{slot:"{Type1} {first}",meaning:"the first parameter. The first argument in every call is copied into it."},{slot:"{Type2} {second}",meaning:"the second parameter, which gets the second argument"},{slot:"{Type3} {third}",meaning:"the third parameter, which gets the third argument. A function can have as many as it needs."}]},{type:"code",code:`PrintHit("Rook", "Grub", 4);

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
}`,tests:[{call:'RestLine("Mote", 5, 7)',expect:"Mote: 5 of 7"},{call:'RestLine("Hero", 3, 8)',expect:"Hero: 3 of 8"},{call:'RestLine("Rook", 10, 10)',expect:"Rook: 10 of 10 (full)"}],hints:["Build the line in a variable first, then add to it inside an `if` when the health is full.","The test is `hp == maxHp`. Return the variable after the `if`, so both paths reach the `return`."]},{type:"summary",items:["Parameters are separated by commas, and each has its own type: `(string attacker, string target, int damage)`.","Arguments go to parameters by position. The names are never compared.","An argument of the wrong type does not build: `CS1503`, with one line for each argument that does not fit.","Two arguments of the same type in the wrong order build, run, and print a wrong answer."]}]};var Lc={id:"functions-4",chapter:3,number:"3.4",title:"Return a value",from:"Functions 4 \xB7 Day 4",minutes:30,skills:[],goals:["Write a function that returns an `int`, a `bool`, or a `string`","Keep a returned value in a variable, or use the call where a value goes","Say the difference between printing a value and returning it","Fix `CS0161` by giving every path a `return`"],blocks:[{type:"text",md:"Every function so far printed something. This one prints nothing. It works out a number and hands it back to the code that called it."},{type:"recipe",title:"A function that returns a value",template:`{ReturnType} {Name}({parameters})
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
}`,tests:[{call:"GoldAfter(10, 4)",expect:"6"},{call:"GoldAfter(3, 8)",expect:"3"},{call:"GoldAfter(5, 5)",expect:"0"}],hints:["`-99` is the stub's answer. Every test that still says `-99` has not reached one of your `return` lines.","An `if` with a `return` and an `else` with a `return` covers every case. Without the `else` return, the build stops with `CS0161`."]},{type:"summary",items:["The word in front of the name is the return type. `void` means nothing comes back.","`return` hands a value back to the call. It does not print.","A returned value has to be kept in a variable or used where it is. A call alone on a line throws the answer away.","`Heal(hp);` does not change `hp`. `hp = Heal(hp);` does.","A function that promises a value needs a `return` on every path, or the build stops with `CS0161`."]}]};var Tc={id:"functions-5",chapter:3,number:"3.5",title:"Where a variable lives",from:"Functions 5 \xB7 Day 5",minutes:30,skills:[],goals:["Say where a variable starts and stops existing","Fix `CS0103` for a variable used outside its braces","Get a value from one function into another with a parameter and a `return`","Split a long program into functions that each do one job"],blocks:[{type:"text",md:"A variable lives from the line that declares it to the closing brace of the block it was declared in. That stretch of code is the variable's **scope**. A function sees its own parameters and the variables declared in its own body, and nothing from any other function."},{type:"code",code:`PrintManaLine(6, 6);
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
}`,tests:[{call:"ShopLine(10, 4)",expect:"You can buy it."},{call:"ShopLine(2, 5)",expect:"You need 3 more gold."},{call:"ShopLine(1, 9)",expect:"You need 8 more gold."},{call:"ShopLine(6, 6)",expect:"You can buy it."}],hints:["`ShortBy(gold, price)` is a value, like a variable. It can go right inside the `+`.","`ShortBy` takes `gold` first and `price` second. Swapped, it gives a negative number."]},{type:"summary",items:["A variable lives from its declaration to the closing brace of the block it was declared in.","A variable declared inside an `if` is gone after the `if`'s closing brace. Using it there gives `CS0103`.","A variable declared but not set on every path gives `CS0165` when it is used.","A function cannot see another function's variables. Values go in as arguments and come out with `return`.","Two variables with the same name in two functions are two different variables.","A piece of code typed out twice becomes one function, with a parameter for each value that differed."]}]};var Ec={id:"functions-6",chapter:3,number:"3.6",title:"Read the first line, and what a parameter saves",from:"Functions 6 and Review \xB7 Days 6 and 7",minutes:35,skills:[],goals:["Call a function from its first line alone: its name, its parameters in order, and its return type","Turn functions that differ only in their values into one function with parameters","Rewrite a function with parameters as copies with no parameters","Describe what a program would need without a procedure's parameter, the way the AP written response asks"],blocks:[{type:"text",md:"The game has 130 functions in 16 files, and its catalog, `dungeon/README.txt`, lists each one as its first line and one sentence. Two of them:\n\n`int Clamp(int value, int low, int high)` Forces value to stay between low and high.\n\n`int Damage(int attackPower, int defense)` attackPower minus defense, but never less than 1. ORDER MATTERS.\n\nThat is enough to call either one. You do not need to read how they work."},{type:"recipe",title:"Reading a function's first line",template:"{ReturnType} {Name}({Type} {parameter}, {Type} {parameter})",parts:[{slot:"{ReturnType}",meaning:"what the call hands back. An `int` call can be kept in an `int` variable or used where an `int` goes. A `void` call stands alone on its line."},{slot:"{Name}",meaning:"what you type in the call, letter for letter"},{slot:"({Type} {parameter}, ...)",meaning:"how many arguments the call needs, the type of each, and their order. The parameter names tell you what each one means."}]},{type:"code",code:`Console.WriteLine(SafeGold(3, -5));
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
}`,tests:[{call:'TrapLabel("spike", 3)',expect:"spike trap: 3 damage"},{call:'TrapLabel("poison", 4)',expect:"poison trap: 4 damage"},{call:"FireTrapLabel()",expect:"fire trap: 5 damage"},{call:"IceTrapLabel()",expect:"ice trap: 2 damage"}],hints:["Put the two written-out labels side by side. The word and the number differ, and those are `kind` and `damage`.",'The body of `FireTrapLabel` is one line: `return` and a call to `TrapLabel` with `"fire"` and `5`.',"`IceTrapLabel` looks like `SpikeTrapLabel`, with its own word and number."]},{type:"summary",items:["A function's first line gives its return type, its name, and its parameters in order. That is enough to call it.","Two arguments of the same type in the wrong order build and give a wrong answer: `Clamp(gold + change, 99, 0)` returns 99.","When functions differ only in their values, each value that differs becomes a parameter of one function.","Taking a parameter out moves its value into the body, so every value needs its own copy of the function.","With the parameter, a rule change is one edit. Without it, the edit goes into every copy.","An answer about a missing parameter names the parameter, the copies, and the edit in every copy."]}]};var Mc={id:"lists-1",chapter:4,number:"4.1",title:"Make a list, add to it, count it",from:"Lists 1 \xB7 Day 8",minutes:25,skills:["index"],goals:["Make a `List<string>` or a `List<int>` and add items to it","Read an item by its index, counting from 0","Find the last item of a list of any length with `Count - 1`","Say what goes wrong when an index is past the end"],blocks:[{type:"text",md:"Until now one variable held one value: `maxHp` held one number and `name` held one word. A **list** is one variable that holds many values, in order, with room for more."},{type:"recipe",title:"Making a list",template:"List<{Type}> {name} = new List<{Type}>();",parts:[{slot:"{Type}",meaning:"what every item in the list is: `string`, `int`, `double`, or `bool`"},{slot:"{name}",meaning:"the name of the variable that holds the list"},{slot:"new List<{Type}>()",meaning:"makes a new list with nothing in it"}]},{type:"text",md:"`Add` puts one more item on the end of the list. `Count` is how many items the list has right now."},{type:"code",code:`List<string> camp = new List<string>();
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
}`,tests:[{call:'FirstSupply(Camp("rope", "torch", "bread"))',expect:"rope"},{call:'FirstSupply(Camp("flint", "map", "coin"))',expect:"flint"},{call:"FirstSupply(new List<string>())",expect:"nothing"}],hints:["The first item is at index 0.","`supplies.Count == 0` is true for an empty list. Put that `if` before the line that reads `supplies[0]`."]},{type:"summary",items:["`List<string> camp = new List<string>();` makes an empty list. `camp.Add(x)` puts `x` on the end.","`camp.Count` is how many items there are. A new list has a `Count` of 0.","Indexes start at 0, so the last index is `camp.Count - 1`.","An index past the end builds, then crashes with `ArgumentOutOfRangeException` when the line runs.","A list has `Count`, not `Length`. `camp.Length` does not build (CS1061).","Without a list, every item is its own variable and the count is kept by hand."]}]};var Ic={id:"lists-2",chapter:4,number:"4.2",title:"Parallel lists: one index, several lists",from:"Lists 2 \xB7 Day 9",minutes:25,skills:["parallel"],goals:["Keep one character's name, health, and attack at the same index in three lists","Pass whole lists to a function and read all of them with one index `i`","Say why two `List<int>` arguments can be swapped and still build","Say what goes wrong when one list misses an `Add`"],blocks:[{type:"text",md:"In the game, the party is three lists: `names`, `health`, and `attack`. There is no variable called `rook`. Rook is index 0 of all three lists: `names[0]`, `health[0]`, and `attack[0]`."},{type:"code",code:`List<string> names = new List<string>();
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
AddCharacter(names, health, attack, "Pip", 6, 2);`,tests:[{call:'names.Count + " " + health.Count + " " + attack.Count',expect:"3 3 3"},{call:"Card(names, health, attack, 0)",expect:"Rook: 10 health, 4 attack"},{call:"Card(names, health, attack, 1)",expect:"Mote: 7 health, 3 attack"},{call:"Card(names, health, attack, 2)",expect:"Pip: 6 health, 2 attack"}],hints:["`AddCharacter` needs one `Add` for each list: `health.Add(hp);` and `attack.Add(atk);`.","In `Card`, the same `i` goes in the brackets of all three lists."]},{type:"summary",items:["Parallel lists keep one character's facts at the same index: `names[0]`, `health[0]`, and `attack[0]` are Rook.","A function can take a whole list as a parameter, `List<int> health`, and read any index of it.","The lists line up only because every character is added to every list, in the same order. A missing `Add` builds, hands the next item's value to the wrong character, and crashes past the end of the short list.","Two lists of the same type can be swapped in a call and it still builds: `PrintMember(names, attack, health, 0)` prints `0: Rook has 4 health and 10 attack.`","A value of the wrong type is caught: adding a `string` to a `List<int>` stops at `CS1503`.","Without lists, every character is three variables, and a function that reads the party needs three parameters per character."]}]};var Dc={id:"lists-3",chapter:4,number:"4.3",title:'Finding something by hand, and -1 for "not there"',from:"Lists 3 \xB7 Day 10",minutes:35,skills:["byhand","wr-nolist"],goals:["Search a list with one `if` per index, and answer from a second list at the same index",'Return -1 for "not there", and check for -1 before an answer goes in square brackets','Say why `"bat"` does not match `"Bat"`',"Answer the 2026 exam's question 2(c): how a code segment changes without its list"],blocks:[{type:"text",md:"The monster book is two parallel lists: `bookNames` and `bookHealth`. To find a monster's health by its name, look for the name in `bookNames`, then read `bookHealth` at the same index. With only `if` and an index, that takes one test for each index."},{type:"recipe",title:"One test per index",template:"else if ({list}[{k}] == {wanted})",parts:[{slot:"{list}",meaning:"the list you search"},{slot:"{k}",meaning:"one index, typed by hand. Each test looks at exactly one place in the list"},{slot:"{wanted}",meaning:"what you are looking for, usually a parameter"},{slot:"else if",meaning:"the first test is a plain `if`. Every test after it is an `else if`, so the chain stops at the first match"}]},{type:"text",md:"Step through `HealthOf`. Watch which tests run for `Bat`, and which run for `Ogre`, who is not in the book."},{type:"step",code:`List<string> bookNames = new List<string>();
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
}`,tests:[{call:'SlotOf("rope", "torch", "potion", "arrow", "arrow")',expect:"3"},{call:'SlotOf("rope", "torch", "potion", "arrow", "rope")',expect:"0"},{call:'SlotOf("torch", "rope", "torch", "arrow", "torch")',expect:"0"},{call:'SlotOf("rope", "torch", "potion", "arrow", "Torch")',expect:"-1"},{call:'SlotOf("rope", "torch", "potion", "arrow", "map")',expect:"-1"}],hints:["One `if` and three `else if`s, one test for each slot.","The third test has two torches. The chain has to stop at the first one.","`return -1;` goes after the chain, for when no slot matched."]},{type:"summary",items:["A search by hand has one test per index: `bookNames[0] == wanted`, then `else if` for index 1, and so on.","The name is found in one list and the answer comes from another at the same index: `return bookHealth[1];`.","-1 means not there, because -1 is never an index. Check `where != -1` before `bookHealth[where]`, or it crashes with `ArgumentOutOfRangeException`.",'`==` on strings is exact: `"bat"` does not match `"Bat"`.',"A search by hand fits one length. `HealthOf` with three tests returns -1 for a monster at index 3.","Without the list, each item is a variable and a parameter, each `pack[k]` becomes that variable, and every new item costs a variable, a parameter, a test, and a changed call."]}]};var qc={id:"for-1",chapter:5,number:"5.1",title:"The three parts of a for loop",from:"For 1 \xB7 Day 11",minutes:25,skills:["forloop"],goals:["Name the start, the test, and the step of a `for` loop","Say how many times `i < n` runs the body, and what `i` is when the loop stops","Build a string one piece per pass and return it after the loop","Spot the `<=` off-by-one from its output"],blocks:[{type:"text",md:"A `for` loop runs the lines in its braces again and again, and keeps count with a variable, usually called `i`. Run this."},{type:"code",code:`for (int i = 0; i < 3; i++)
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
}`,tests:[{call:"Row(5, 2)",expect:"..M.."},{call:"Row(4, 0)",expect:"M..."},{call:"Row(1, 0)",expect:"M"},{call:"Row(3, 7)",expect:"..."},{call:'"[" + Row(0, 0) + "]"',expect:"[]"}],hints:['`string row = "";` before the loop, and `return row;` after it.',"The loop runs `width` times: `i < width`.","Inside the loop, `i == monsterAt` decides between `M` and `.`."]},{type:"summary",items:["A `for` loop has a start (`int i = 0`), a test (`i < n`), and a step (`i++`).","The test is asked before every pass, the first included. When it is false the loop stops.","Starting at 0 with `i < n` runs the body `n` times. When the loop stops, `i` is `n`.",'When `n` is 0 the body runs zero times: `Coins(0)` returns `""`.',"`i <= n` runs one pass too many: `Coins(3)` gives `$$$$` and `Coins(0)` gives `$`.","Build the string before the loop, add to it inside, and `return` it after the closing brace."]}]};var Pc={id:"for-2",chapter:5,number:"5.2",title:"Looping over a list",from:"For 2 \xB7 Day 12",minutes:25,skills:["listloop"],goals:["Visit every index of a list of any length with `i < list.Count`","Read parallel lists with the loop's one `i`","Return from inside a loop when the answer is found, and return -1 after the loop","Say what an `else` that returns does to a search, and what a loop does with an empty list"],blocks:[{type:"text",md:"In Section 5.1 the loop ran `n` times, for a number handed to it. A loop over a list asks the list instead: `i < names.Count`. `i` takes every index in turn, from 0 to `Count - 1`, the last index."},{type:"recipe",title:"A loop over a list",template:"for (int i = 0; i < {list}.Count; i++)",parts:[{slot:"{list}",meaning:"the list to visit. Inside the loop, `{list}[i]` is the item for this pass"},{slot:"i < {list}.Count",meaning:"true for every index from 0 to `Count - 1`, and false when `i` reaches `Count`"}]},{type:"code",code:`List<string> names = new List<string>();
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
carrying.Add("torch");`,tests:[{call:'WhoHas(names, carrying, "rope")',expect:"Rook"},{call:'WhoHas(names, carrying, "potion")',expect:"Hero"},{call:'WhoHas(names, carrying, "torch")',expect:"Mote"},{call:'WhoHas(names, carrying, "arrow")',expect:"nobody"},{call:'WhoHas(new List<string>(), new List<string>(), "rope")',expect:"nobody"}],hints:["Loop over `carrying` with `i < carrying.Count`, and test `carrying[i] == wanted`.","When it matches, return the name at the same index: `names[i]`.",'`return "nobody";` goes after the loop, not in an `else`.']},{type:"summary",items:["`for (int i = 0; i < names.Count; i++)` visits every index of a list of any length, from 0 to `Count - 1`.","One `i` reads parallel lists: `names[i]` and `health[i]` are the same character on every pass.","`i <= names.Count` prints every item, then crashes with `ArgumentOutOfRangeException` on the extra pass.",'`return` inside a loop leaves the whole function. `FindPage(bookNames, "Bat")` tests two pages and returns 1.','-1 for "not there" goes after the loop. An `else { return -1; }` inside it looks only at index 0 and warns `CS0162`.',"On an empty list the loop runs zero times. An index read like `names[0]` outside a loop is what crashes."]}]};var Wc={id:"for-3",chapter:5,number:"5.3",title:"Totals, counts, and the biggest so far",from:"For 3 \xB7 Day 13",minutes:30,skills:["listloop","wr-nolist"],goals:["Write a loop with a variable declared before it, changed inside it, and returned after it","Add up a list, and count the items that pass a test","Keep the index of the biggest so far, and say which index wins a tie","Say which answer a yes or no loop can give early, and which has to wait"],blocks:[{type:"text",md:"A loop that works out one answer from a list has three parts: a variable declared **before** the loop, changed **inside** it, and returned **after** it. The jobs in this section differ in what that variable starts as, and in whether the loop may stop early."},{type:"recipe",title:"Before the loop",template:"{Type} {answer} = {start};",parts:[{slot:"{Type}",meaning:"`int` for a total, a count, or an index. `bool` for a yes or no"},{slot:"{answer}",meaning:"declared outside the loop's braces, so it is still there after the loop"},{slot:"{start}",meaning:"the answer before any item is looked at: 0 for a total or a count, index 0 for the best so far"}]},{type:"text",md:"## A total\n\nThe HUD's `Total health: 25` comes from a function like this one."},{type:"code",code:`List<int> health = new List<int>();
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
}`,tests:[{call:"RichestName(names, Gold(3, 1, 2, 9))",expect:"Pip"},{call:"RichestName(names, Gold(8, 1, 2, 3))",expect:"Rook"},{call:"RichestName(names, Gold(12, 30, 30, 5))",expect:"Mote"},{call:"RichestName(new List<string>(), new List<int>())",expect:"nobody"}],hints:["Keep an index, `int best = 0;`, and compare `gold[i]` with `gold[best]`.","`>` keeps the first of a tie.","Test for the empty list first: `names[best]` on an empty list crashes."]},{type:"summary",items:["One answer from a list: declare it before the loop, change it inside, `return` it after.","A total starts at 0 and adds every item: `total = total + health[i];`. Declared inside the loop, it does not build (`CS0103`).","A count starts at 0 and adds 1 only when a test is true.","The biggest so far keeps an index: `best` starts at 0 and the loop starts at 1. `>` keeps the first of a tie, `>=` the last.","A yes or no loop returns one answer early, inside the loop, and the other after it. An `else` that returns inside the loop decides after one item and warns `CS0162`.","Without the list, a total is one variable and one parameter per item, added by hand: `health1 + health2 + health3`."]}]};var bn=`List<string> MakeLevel1()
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
}`,aa=`int CountInRow(List<string> level, int y, char tile)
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
}`,Nc={id:"for-4",chapter:5,number:"5.4",title:"Rows and columns: a loop inside a loop",from:"For 4 \xB7 Day 14",minutes:30,skills:["listloop"],goals:["Read one tile of a level with `level[y][x]`, row first","Compare a tile with a `char` in single quotes, like `'M'`","Visit every tile of a level with a loop inside a loop","Work out how many times the body of the inner loop runs"],blocks:[{type:"text",md:"A level in the game is a `List<string>`: one string per row, every row the same length, one character per tile. `level[1]` is a whole row, a string. `level[1][3]` is one character of that row. The first index picks the row and the second picks the tile inside it: row first."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(level[1]);
Console.WriteLine(level[1][1]);
Console.WriteLine(level[5][7]);

${bn}`,expect:{out:`#@...#..+#
@
$`}},{type:"text",md:"Find the `$` in `MakeLevel1`: count down the `Add` lines to row 5, calling the first one row 0, then count across that string to column 7, calling the first character column 0."},{type:"recipe",title:"Reading one tile",template:"{level}[{y}][{x}]",parts:[{slot:"{level}",meaning:"the list of rows"},{slot:"[{y}]",meaning:"picks one row, a `string`. `y` counts down from 0 at the top."},{slot:"[{x}]",meaning:"picks one character of that row, a `char`. `x` counts across from 0 at the left."}]},{type:"text",md:"## One character is a char\n\nOne character has its own type, `char`, written in single quotes: `'M'`. Double quotes make a string, so `\"M\"` is a string with one letter in it. A row is a string, so its width is `level[y].Length`. The level is a list, so its height is `level.Count`.\n\nOne loop walks across one row: `y` stays where it is, and `x` runs from 0 to the end of the row."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 1, '.'));
Console.WriteLine(CountInRow(level, 0, '#'));

${aa}

${bn}`,expect:{out:`5
10`}},{type:"text",md:"Row 1 is `#@...#..+#`, which has five dots. Row 0 is all wall: ten `#`."},{type:"note",kind:"trap",md:"A tile is a `char`, and `==` will not compare a `char` with a string. `level[3][5] == \"M\"` stops the build with `CS0019: Operator '==' cannot be applied to operands of type 'char' and 'string'`. Run the line below, then change `\"M\"` to `'M'` and run it again."},{type:"code",code:`List<string> level = MakeLevel1();
Console.WriteLine(level[3][5] == "M");

${bn}`,expect:{error:"CS0019"}},{type:"text",md:"## A loop inside a loop\n\nTo visit every tile, put the loop across a row inside a loop down the rows. The outer loop picks a row with `y`. For each `y`, the inner loop runs `x` all the way across that row."},{type:"code",code:`List<string> level = MakeLevel1();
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

${bn}`,expect:{out:`1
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

${bn}`,expect:{out:"",crash:"ArgumentOutOfRangeException"}},{type:"text",md:"It builds, then stops with `ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection.` `level[x]` asks the list for a row. Level 1 has rows 0 to 6, and on row 0 `x` runs to 9, so when `x` reaches 7 there is no row 7. Put the indexes back to `level[y][x]` and run it again."},{type:"note",kind:"trap",md:"On a level as tall as it is wide, `level[x][y]` does not crash. It reads the tile at the wrong place, and nothing warns you. On level 1, which is wider than it is tall, it crashes. Write `level[y][x]`: the row first."},{type:"ap",md:"Question 2(b) on the 2026 exam asks for a call to your own procedure that is accepted but makes the procedure behave incorrectly. `CountInRow(level, 7, '.')` builds, because 7 is an `int`. When it runs, `level[y]` asks level 1 for row 7, and the program stops with `ArgumentOutOfRangeException`. A strong answer gives the call with its numbers, the line that fails, and why: level 1 has rows 0 to 6."},{type:"mcq",id:"for-4-q1",question:"A level has 11 rows of 20 tiles. `CountOnLevel` is called once on it. How many times does the `if` inside the two loops run?",choices:["220","31","20","11"],answer:0,why:["The inner loop runs 20 times for each of the 11 rows: 11 times 20 is 220, once per tile.","31 adds the two loops. The inner loop is inside the outer one, so it runs all 20 passes again for every row.","20 is one row. The outer loop runs the inner loop once for each of the 11 rows.","11 is how many times the outer loop runs. Each of those passes runs the inner loop 20 times."],verify:{run:`List<string> level = new List<string>();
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

${aa}

${bn}`,out:"",crash:"ArgumentOutOfRangeException"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 6, '.'));

${aa}

${bn}`,out:"0"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 0, 'M'));

${aa}

${bn}`,out:"0"},{run:`List<string> level = MakeLevel1();
Console.WriteLine(CountInRow(level, 1, "M"));

${aa}

${bn}`,error:"CS1503"}]}},{type:"parsons",id:"for-4-p1",prompt:"Put the lines in order so the program prints every tile of `room`, one per line, row 0 first: `#`, `M`, `#`, then `#`, `.`, `#`.",lines:['List<string> room = new List<string> { "#M#", "#.#" };',"for (int y = 0; y < room.Count; y++)","{","    for (int x = 0; x < room[y].Length; x++)","    {","        Console.WriteLine(room[y][x]);","    }","}"],distractors:["        Console.WriteLine(room[x][y]);"],expect:{out:`#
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
}`,given:`${bn}

List<string> Cave()
{
    List<string> level = new List<string>();
    level.Add("#####");
    level.Add("#@.$#");
    level.Add("#####");
    return level;
}`,tests:[{call:"RowOf(MakeLevel1(), 'M')",expect:"3"},{call:"RowOf(MakeLevel1(), '+')",expect:"1"},{call:"RowOf(MakeLevel1(), '$')",expect:"5"},{call:"RowOf(Cave(), '$')",expect:"1"},{call:"RowOf(Cave(), 'M')",expect:"-1"}],hints:["Use the two loops from `CountOnLevel`. When `level[y][x] == tile`, the answer is the row, so return `y`.","`return -1;` goes after both loops have finished, once every tile has been checked."]},{type:"summary",items:["A level is a `List<string>`, one string per row. `level[y][x]` is one tile: the row first, then the column.","A tile is a `char`, written in single quotes: `'M'`. Comparing a tile with `\"M\"` does not build (CS0019).","A row's width is `level[y].Length`. The level's height is `level.Count`.","In a loop inside a loop, `x` runs all the way across a row before `y` moves once. The body runs once per tile: rows times columns.","`level[x][y]` builds. On level 1 it crashes with `ArgumentOutOfRangeException`; on a square room it reads the wrong tile."]}]};var E0=`List<string> MakeLevel1()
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
}`,Po=`List<string> MakeRoom()
{
    List<string> room = new List<string>();
    room.Add("######");
    room.Add("#@.M.#");
    room.Add("#..$+#");
    room.Add("######");
    return room;
}`,Rc={id:"for-5",chapter:5,number:"5.5",title:"Draw a level: build a row, then print it",from:"For 5 \xB7 Day 15",minutes:30,skills:["listloop"],goals:["Draw a level by building each row as a string and printing it once",'Say why `string row = "";` goes inside the outer loop',"Add two characters to a string without getting a number","Draw the player from `playerX` and `playerY`, not from the `@` in the data"],blocks:[{type:"text",md:"The two loops that count tiles can also draw them. The outer loop starts an empty string for each row. The inner loop adds one character to it for each tile. When the inner loop is over, the row is full, and one `Console.WriteLine` prints it."},{type:"code",code:`List<string> level = MakeLevel1();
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

${E0}`,expect:{out:`##########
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

${Po}`,expect:{out:`######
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

${Po}`,expect:{out:`######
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
}`,given:Po,tests:[{call:"DrawRow(MakeRoom(), 1, 1, 1)",expect:"#@.M.#"},{call:"DrawRow(MakeRoom(), 1, 2, 1)",expect:"#.@M.#"},{call:"DrawRow(MakeRoom(), 2, 2, 1)",expect:"#..$+#"},{call:"DrawRow(MakeRoom(), 2, 3, 2)",expect:"#..@+#"},{call:"DrawRow(MakeRoom(), 1, 3, 2)",expect:"#..M.#"}],hints:["This is the inner loop of `DrawLevel`, with `y` handed in. Build `row` and return it instead of printing it.","The player is at this square when `x == playerX && y == playerY`. Test that before the test for `'@'`."]},{type:"summary",items:["To draw a level, build each row as a string in the inner loop and print it once, after the inner loop, inside the outer one.",'`string row = "";` goes inside the outer loop, so every `y` starts with an empty row. Above both loops, each line holds every row so far.',"A string plus a `char` is a string. A `char` plus a `char` is a number: `'#' + '#'` is 70.","`Console.WriteLine(row);` runs once per row. The width of the level decides how long each line is.","The `@` in the data is the start. The player is drawn from `playerX` and `playerY`, tested first."]}]};var Ss=`int StepX(string command)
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
}`,Za=`int StepY(string command)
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
}`,M0=`void DrawHall(string hall, int playerX)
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
}`,Oc=`string hall = "#....+#";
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

${M0}

${Ss}`,Wo=e=>`int CountMoves(List<string> commands)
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
}`,Hc={id:"for-6",chapter:5,number:"5.6",title:"The game loop, and a walk replayed with for",from:"For 6 \xB7 Day 16",minutes:30,skills:["listloop"],goals:["Say why the game loop is a `while` and every other loop is a `for`","Name what makes `playing` false and ends the game","Turn a command into a step with `StepX` and `StepY`","Replay a list of commands with a `for` loop, starting from where the player started"],blocks:[{type:"text",md:"A `for` loop knows before its first pass how many passes it will make: `i < commands.Count`. The game cannot know how many commands the player will type. It runs until the player quits, wins, or loses, so `Program.cs` has one loop that is not a `for`:\n\n- `bool playing = true;`\n- `while (playing)`\n\nAs long as `playing` is true, the braces run again. A line inside them sets `playing` to false: when the player types `quit`, goes through the last door, or when nobody in the party is alive."},{type:"recipe",title:"A while loop",template:`while ({condition})
{
    {body}
}`,parts:[{slot:"{condition}",meaning:"a `bool`, asked before every pass. When it is false, the loop stops and the line after the closing brace runs."},{slot:"{body}",meaning:"one pass. In the game, one pass is one turn."}]},{type:"text",md:"## One pass, one turn\n\nThis is a game loop on a hall one row tall. Each pass draws the hall, reads one command, and decides what it does. The program reads its commands from the input, one per line: `d`, `help`, `d`, `d`, `d`."},{type:"code",code:Oc,stdin:`d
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

${Ss}

${Za}`,expect:{out:`-1
1
0
-1
0`}},{type:"text",md:"## Replaying a recording\n\nA recording of a game is a list of commands. A list knows how long it is, so a `for` loop can replay it. `CountMoves` counts the commands that move the player at all, across or down."},{type:"code",code:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Wo("||")}

${Ss}

${Za}`,expect:{out:"2"}},{type:"text",md:"`d` moves across and `s` moves down. `help` is 0 and 0, so the `if` is false for it.\n\nTo find where a walk ends, start where the player started and add each step to it. Step through `WalkX` and watch `x` in the Variables pane."},{type:"step",code:`List<string> commands = new List<string>();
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

${Ss}`,notes:{6:"Calls WalkX with the list and a start of 1.",10:"The walk starts where it is told: x is startX, 1.",11:"commands.Count is 4, so the loop knows before it starts that it makes 4 passes.",13:"StepX turns the command into -1, 0, or 1, and that is added to where x already is."},expect:{out:"2"}},{type:"text",md:"`x` goes 1, 2, 3, 3, 2. The `s` changes nothing across, and the `a` takes one away."},{type:"note",kind:"trap",md:"Two ways to get the walk wrong, both of which build. `x = StepX(commands[i]);`, with no `x +`, replaces `x` on every pass, so only the last command counts: the walk above gives `-1`. `int x = 0;` in place of `int x = startX;` starts the walk at the left wall: it gives `1`."},{type:"code",code:`List<string> commands = new List<string> { "d", "d", "s", "a" };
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

${Ss}`,expect:{out:`-1
1`}},{type:"ap",md:'Question 2(a) on the 2025 exam asks about a Boolean expression in your own code: what it is, and which values make it true and which make it false. In `CountMoves` the expression is `StepX(commands[i]) != 0 || StepY(commands[i]) != 0`. It is true when `commands[i]` is `"d"`, because `StepX("d")` is 1, and false when it is `"help"`, because both steps are 0. A strong answer copies the expression from the code and gives a specific value on each side.'},{type:"mcq",id:"for-6-q1",question:"Why is the game loop a `while` and not a `for`?",choices:["A for loop knows how many passes it will make before it starts, and the game cannot know how many commands the player will type.","A while loop runs faster than a for loop.","Only a while loop can call Console.ReadLine inside it.","A for loop cannot have an if inside it."],answer:0,why:["The game runs until the player quits, wins, or loses. Nothing before the first turn says when that will be.","Speed is not the reason. A loop is a while when the number of passes is not known before it starts.","Any loop can read input. The game reads one command per pass because it does not know how many passes there will be.","CountMoves has an if inside its for loop. The difference is whether the number of passes is known."],verify:null},{type:"mcq",id:"for-6-q2",question:"`CountMoves` is written with `&&` in place of `||`. What is printed?",code:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Wo("&&")}`,choices:["0","2","1","3"],answer:0,why:["&& needs both steps to be nonzero. No command moves across and down at once, so the if is never true.","2 is what || gives: any move at all. && asks for a move across and a move down in one command.","d moves across but not down, and s moves down but not across. Neither passes &&.","3 counts every command. help is 0 and 0, and it fails both versions of the test."],verify:{run:`List<string> typed = new List<string>();
typed.Add("d");
typed.Add("help");
typed.Add("s");
Console.WriteLine(CountMoves(typed));

${Wo("&&")}

${Ss}

${Za}`,out:"0"}},{type:"mcq",id:"for-6-q3",question:"The game loop from the top of this section is run with this input, one command per line: `a`, `quit`, `d`, `d`. What is the last line printed?",choices:["Turns: 2","Turns: 4","Through the door.","Turns: 1"],answer:0,why:["The first pass reads a and moves the player to x 0. The second reads quit and sets playing to false, so the loop stops. The two d commands are never read.","The loop stops at quit. Nothing after it is read.","The player never reaches the +. The a moves away from it, and the loop ends at quit.","turns goes up on every pass, the quit pass too."],verify:{run:Oc,stdin:`a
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

${Za}`,out:"1"}},{type:"parsons",id:"for-6-p1",prompt:"Put the lines in order so the program counts the commands that move across, `a` or `d`, and prints `2`.",lines:['List<string> typed = new List<string> { "d", "help", "a", "s" };',"int across = 0;","for (int i = 0; i < typed.Count; i++)","{",'    if (typed[i] == "a" || typed[i] == "d")',"    {","        across = across + 1;","    }","}","Console.WriteLine(across);"],distractors:['    if (typed[i] == "a" && typed[i] == "d")'],expect:{out:"2"}},{type:"exercise",id:"for-6-e1",prompt:"A recording is a list of commands, one per turn. Write `TurnsPlayed`. It returns how many turns the game lasted: the commands up to and including the first `quit`, or all of them when there is no `quit`. For `d`, `help`, `quit`, `s` it is `3`.",starter:`int TurnsPlayed(List<string> commands)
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
}`,tests:[{call:'TurnsPlayed(new List<string> { "d", "help", "quit", "s" })',expect:"3"},{call:'TurnsPlayed(new List<string> { "quit", "d" })',expect:"1"},{call:'TurnsPlayed(new List<string> { "d", "d", "s" })',expect:"3"},{call:'TurnsPlayed(new List<string> { "a", "quit", "w", "quit" })',expect:"2"},{call:"TurnsPlayed(new List<string>())",expect:"0"}],hints:['When `commands[i]` is `"quit"`, the turns so far are `i + 1`, because `i` counts from 0. Return that.',"If the loop finishes without finding a `quit`, every command was a turn: return `commands.Count` after the loop."]},{type:"summary",items:["A `for` loop knows how many passes it will make before it starts. The game loop cannot, so it is the one `while` in the game: `while (playing)`.","A `while` loop runs until its condition is false. In the game, `playing` is set to false by `quit`, the last door, or a party with nobody alive.","One pass of the game loop is one turn: draw, read a command, decide.","`StepX` gives -1 for `a`, 1 for `d`, and 0 for anything else. `StepY` does the same for `w` and `s`.","To replay a walk, start at `startX` and add each step: `x = x + StepX(commands[i]);`."]}]};var No=[{n:1,title:"Variables",from:"Review 1"},{n:2,title:"If statements",from:"Review 2"},{n:3,title:"Functions",from:"Functions 1 to 6"},{n:4,title:"Lists",from:"Lists 1 to 3"},{n:5,title:"For loops",from:"For 1 to 6"}],jt=[yc,bc,vc,kc,xc,Ac,Cc,Sc,$c,Lc,Tc,Ec,Mc,Ic,Dc,qc,Pc,Wc,Nc,Rc,Hc];var pt=class extends Error{constructor(t,n,s,a,i="error"){super(n),this.code=t,this.line=s,this.col=a,this.severity=i}},I0=new Set(["int","double","bool","string","char","void","var","object","float","long","decimal","byte","short","uint","ulong","if","else","for","foreach","in","while","do","break","continue","return","new","true","false","null","static","const","using","class","struct","namespace","public","private","protected","internal","switch","case","default","try","catch","finally","throw","this","base","out","ref","params","goto","is","as","typeof","sizeof","enum","interface"]),D0=["<<=",">>=","??=","=>","==","!=","<=",">=","&&","||","++","--","+=","-=","*=","/=","%=","&=","|=","^=","??","?.","::","<<","+","-","*","/","%","=","<",">","!","&","|","^","~","?",":",";",",",".","(",")","{","}","[","]"];function Bc(e,t={offset:0,line:1,col:1}){let n=[],s=0,a=t.line,i=t.col,o=e.length,r=(u=1)=>{for(let m=0;m<u;m++)e[s]===`
`?(a++,i=1):i++,s++},d=(u,m,l,p,w,x={})=>n.push({kind:u,value:m,start:t.offset+l,end:t.offset+s,line:p,col:w,endLine:a,endCol:i,...x});for(;s<o;){let u=e[s];if(u===" "||u==="	"||u==="\r"||u===`
`||u==="\uFEFF"){r();continue}if(u==="/"&&e[s+1]==="/"){for(;s<o&&e[s]!==`
`;)r();continue}if(u==="/"&&e[s+1]==="*"){let x=a,k=i;for(r(2);s<o&&!(e[s]==="*"&&e[s+1]==="/");)r();if(s>=o)throw new pt("CS1035","End-of-file found, '*/' expected",x,k);r(2);continue}if(u==="#"){for(;s<o&&e[s]!==`
`;)r();continue}let m=s,l=a,p=i;if(/[A-Za-z_]/.test(u)||u==="@"&&/[A-Za-z_]/.test(e[s+1]||"")){for(u==="@"&&r();s<o&&/[A-Za-z0-9_]/.test(e[s]);)r();let x=e.slice(m,s).replace(/^@/,"");d(I0.has(x)&&u!=="@"?"kw":"id",x,m,l,p);continue}if(/[0-9]/.test(u)||u==="."&&/[0-9]/.test(e[s+1]||"")){let x=!1;if(u==="0"&&(e[s+1]==="x"||e[s+1]==="X")){for(r(2);s<o&&/[0-9A-Fa-f_]/.test(e[s]);)r();let W=e.slice(m+2,s).replace(/_/g,""),z=parseInt(W,16);d("int",z,m,l,p,{text:e.slice(m,s)});continue}for(;s<o&&/[0-9_]/.test(e[s]);)r();if(e[s]==="."&&/[0-9]/.test(e[s+1]||""))for(x=!0,r();s<o&&/[0-9_]/.test(e[s]);)r();if((e[s]==="e"||e[s]==="E")&&/[0-9+-]/.test(e[s+1]||""))for(x=!0,r(),(e[s]==="+"||e[s]==="-")&&r();s<o&&/[0-9]/.test(e[s]);)r();let k="";s<o&&/[dDfFmMlLuU]/.test(e[s])&&(k=e[s].toLowerCase(),r(),/[lLuU]/.test(e[s]||"")&&r());let T=e.slice(m,s),y=T.replace(/_/g,"").replace(/[dDfFmMlLuU]+$/,"");if(k==="f"||k==="m")d("badnum",y,m,l,p,{suffix:k,text:T});else if(k==="l"||k==="u")d("badnum",y,m,l,p,{suffix:k,text:T});else if(x||k==="d")d("double",Number(y),m,l,p,{text:T});else{let W=Number(y);W>2147483647?W<=4294967295?d("badnum",y,m,l,p,{suffix:"u",text:T}):d("badnum",y,m,l,p,{suffix:"l",text:T}):d("int",W,m,l,p,{text:T})}continue}if(u==='"'||u==="@"&&e[s+1]==='"'){let x=u==="@";x&&r(),r();let k="";for(;;){if(s>=o||!x&&e[s]===`
`)throw new pt("CS1010","Newline in constant",l,p);let T=e[s];if(T==='"'){if(x&&e[s+1]==='"'){k+='"',r(2);continue}r();break}if(T==="\\"&&!x){k+=c();continue}k+=T,r()}d("string",k,m,l,p);continue}if(u==="$"&&(e[s+1]==='"'||e[s+1]==="@"&&e[s+2]==='"')){let x=e[s+1]==="@";r(x?3:2);let k=[],T="";for(;;){if(s>=o||!x&&e[s]===`
`)throw new pt("CS1010","Newline in constant",l,p);let y=e[s];if(y==='"'){if(x&&e[s+1]==='"'){T+='"',r(2);continue}r();break}if(y==="{"&&e[s+1]==="{"){T+="{",r(2);continue}if(y==="}"&&e[s+1]==="}"){T+="}",r(2);continue}if(y==="\\"&&!x){T+=c();continue}if(y==="{"){T&&k.push({text:T}),T="",r();let W=s,z=a,P=i,R=0,U=null,S=null,X=-1;for(;s<o;){let L=e[s];if(L==='"'||L==="'"){let N=L;for(r();s<o&&e[s]!==N;)e[s]==="\\"&&r(),r();r();continue}if(L==="("||L==="["||L==="{")R++;else if(L===")"||L==="]")R--;else if(L==="}"){if(R===0)break;R--}else if(L===":"&&R===0&&X<0){X=s,r();let N=s;for(;s<o&&e[s]!=="}";)r();U=e.slice(N,s);break}else if(L===","&&R===0&&X<0){X=s,r();let N=s;for(;s<o&&e[s]!=="}"&&e[s]!==":";)r();if(S=e.slice(N,s).trim(),e[s]===":"){r();let v=s;for(;s<o&&e[s]!=="}";)r();U=e.slice(v,s)}break}else if(L===`
`&&!x)throw new pt("CS1010","Newline in constant",l,p);r()}if(s>=o)throw new pt("CS1010","Newline in constant",l,p);let j=e.slice(W,X>=0?X:s);r(),k.push({expr:j,base:{offset:t.offset+W,line:z,col:P},fmt:U,align:S});continue}T+=y,r()}T&&k.push({text:T}),d("interp",k,m,l,p);continue}if(u==="'"){r();let x;if(e[s]==="\\")x=c();else{if(e[s]==="'"||e[s]===`
`||s>=o)throw new pt("CS1011","Empty character literal",l,p);x=e[s],r()}if(e[s]!=="'"){for(;s<o&&e[s]!=="'"&&e[s]!==`
`;)r();throw e[s]==="'"&&r(),new pt("CS1012","Too many characters in character literal",l,p)}r(),d("char",x,m,l,p);continue}let w=D0.find(x=>e.startsWith(x,s));if(w){r(w.length),d("op",w,m,l,p);continue}throw new pt("CS1056",`Unexpected character '${u}'`,l,p)}return n.push({kind:"eof",value:"",start:t.offset+s,end:t.offset+s,line:a,col:i,endLine:a,endCol:i}),n;function c(){let u=a,m=i;r();let l=e[s];switch(r(),l){case"n":return`
`;case"t":return"	";case"r":return"\r";case"0":return"\0";case"\\":return"\\";case'"':return'"';case"'":return"'";case"a":return"\x07";case"b":return"\b";case"f":return"\f";case"v":return"\v";case"u":{let p=e.slice(s,s+4);return r(4),String.fromCharCode(parseInt(p,16))}default:throw new pt("CS1009","Unrecognized escape sequence",u,m)}}}var Ro=new Set(["int","double","bool","string","char","void","var","object","float","long","decimal","byte","short","uint","ulong"]),q0=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>=","??="]);function ds(e){let t=Bc(e),n=0,s=($=0)=>t[Math.min(n+$,t.length-1)],a=()=>t[Math.max(0,n-1)],i=()=>t[n++],o=($,Z=0)=>{let ne=s(Z);return(ne.kind==="op"||ne.kind==="kw")&&ne.value===$},r=$=>o($)?i():null,d=$=>({line:$.line,col:$.col,start:$.start}),c=$=>($.end=a().end,$.endLine=a().endLine,$.endCol=a().endCol,$),u=($,Z)=>{let ne=a(),Ne=ne.end,We=ne.endCol;for(;Ne<e.length&&(e[Ne]===" "||e[Ne]==="	");)Ne++,We++;return(e[Ne]==="\r"||e[Ne]===`
`||Ne>=e.length)&&(Ne=ne.end,We=ne.endCol),new pt($,Z,ne.endLine,We)},m=($,Z,ne)=>new pt(Z,ne,$.line,$.col),l=$=>$.kind==="eof"?"":$.kind==="string"?JSON.stringify($.value):$.kind==="char"?`'${$.value}'`:String($.text??$.value);function p($){if(o($))return i();throw $===";"?u("CS1002","; expected"):$===")"?u("CS1026",") expected"):$==="}"?u("CS1513","} expected"):$==="{"?u("CS1514","{ expected"):$==="]"?u("CS1003","Syntax error, ']' expected"):u("CS1003",`Syntax error, '${$}' expected`)}function w(){let $=s();if($.kind==="id")return i();throw $.kind==="kw"?m($,"CS1041",`Identifier expected; '${$.value}' is a keyword`):u("CS1001","Identifier expected")}function x(){let $=n;try{return k()}catch{return n=$,null}}function k(){let $=s(),Z;if($.kind==="kw"&&Ro.has($.value))i(),Z={name:$.value,args:[],tok:$};else if($.kind==="id"){for(i(),Z={name:$.value,args:[],tok:$};o(".")&&s(1).kind==="id"&&/^(System|Collections|Generic)$/.test(Z.name.split(".").pop());)i(),Z.name+="."+i().value;if(o("<")){for(i(),Z.args.push(k());r(",");)Z.args.push(k());if(!o(">"))throw new Error("not a type");i()}}else throw new Error("not a type");if(o("?")&&!(s(1).kind==="id"&&o(":",2))){let ne=s(1);ne.kind==="op"&&ne.value==="("||(i(),Z.nullable=!0)}for(;o("[")&&o("]",1);)i(),i(),Z.array=!0;return Z.end=a().end,Z}function T(){let $=[];for(;o("using")&&s(1).kind==="id";){for(;!o(";")&&s().kind!=="eof";)i();p(";")}for(;s().kind!=="eof";)$.push(z(!0));return{k:"Program",body:$,src:e}}function y(){let $=p("{"),Z=[];for(;!o("}");){if(s().kind==="eof")throw u("CS1513","} expected");Z.push(z())}return i(),c({k:"Block",body:Z,...d($)})}function W(){let $=s(),Z=z();if(Z.k==="VarDecl")throw new pt("CS1023","Embedded statement cannot be a declaration or labeled statement",$.line,$.col);return Z}function z($=!1){let Z=s();if(Z.kind==="op"&&Z.value==="{")return y();if(Z.kind==="op"&&Z.value===";")return i(),c({k:"Empty",...d(Z)});if(Z.kind==="kw")switch(Z.value){case"if":{i(),p("(");let We=X();p(")");let lt=W(),Ke=null;return o("else")&&(i(),Ke=W()),c({k:"If",cond:We,then:lt,else:Ke,...d(Z)})}case"else":throw m(Z,"CS8641","'else' cannot start a statement.");case"while":{i(),p("(");let We=X();p(")");let lt=W();return c({k:"While",cond:We,body:lt,...d(Z)})}case"do":{i();let We=W();if(!o("while"))throw u("CS1003","Syntax error, 'while' expected");i(),p("(");let lt=X();return p(")"),p(";"),c({k:"Do",body:We,cond:lt,...d(Z)})}case"for":{i(),p("(");let We=[];if(!o(";")){let $t=R();if($t)We=[$t];else for(We.push(S());r(",");)We.push(S())}p(";");let lt=o(";")?null:X();p(";");let Ke=[];if(!o(")"))for(Ke.push(S());r(",");)Ke.push(S());p(")");let bt=W();return c({k:"For",init:We,cond:lt,update:Ke,body:bt,...d(Z)})}case"foreach":{i(),p("(");let We=k(),lt=w();if(!o("in"))throw u("CS1515","'in' expected");i();let Ke=X();p(")");let bt=W();return c({k:"Foreach",type:We,name:lt.value,nameTok:lt,coll:Ke,body:bt,...d(Z)})}case"break":return i(),p(";"),c({k:"Break",...d(Z)});case"continue":return i(),p(";"),c({k:"Continue",...d(Z)});case"return":{i();let We=o(";")?null:X();return p(";"),c({k:"Return",expr:We,...d(Z)})}case"class":case"struct":case"namespace":case"enum":case"interface":case"public":case"private":case"protected":case"internal":throw te(Z,Z.value==="namespace"?"namespace":"class");case"switch":throw te(Z,"switch");case"try":case"throw":throw te(Z,Z.value);case"using":throw te(Z,"using");case"goto":throw te(Z,"goto")}let ne=R(!0);if(ne)return ne.k==="VarDecl"&&P(),ne;let Ne=S();return p(";"),c({k:"ExprStmt",expr:Ne,...d(Z)})}function P(){if(o(";")){i();return}throw s().kind==="id"||s().kind==="kw"?u("CS1003","Syntax error, ',' expected"):u("CS1002","; expected")}function R($=!1){let Z=n,ne=s(),Ne=!1,We=!1;for(;o("static")||o("const");)i().value==="const"?Ne=!0:We=!0;let lt=x();if(!lt||s().kind!=="id")return n=Z,null;let Ke=s(1);if(!(Ke.kind==="eof"||Ke.kind==="op"&&["=",";",",","("].includes(Ke.value)||Ke.kind==="id"||Ke.kind==="kw"))return n=Z,null;if(Ke.kind==="op"&&Ke.value==="("){if(!$)return n=Z,null;let Lt=i();i();let Gt=[];if(!o(")"))do{for(;o("ref")||o("out")||o("params")||o("this");)throw te(s(),s().value+" parameters");let ft=k(),kt=w();if(o("="))throw te(s(),"default parameter values");Gt.push({type:ft,name:kt.value,tok:kt})}while(r(","));p(")");let Ut;if(o("=>")){let ft=i(),kt=X();p(";"),Ut={k:"Block",body:[lt.name==="void"?{k:"ExprStmt",expr:kt,line:ft.line,col:ft.col,start:ft.start,end:kt.end}:{k:"Return",expr:kt,line:ft.line,col:ft.col,start:ft.start,end:kt.end}],line:ft.line,col:ft.col,start:ft.start,end:a().end,arrow:!0}}else Ut=y();return c({k:"Func",ret:lt,name:Lt.value,nameTok:Lt,params:Gt,body:Ut,isStatic:We,...d(ne)})}let $t=[];for(;;){let Lt=w(),Gt=null;if(r("=")&&(Gt=U()),$t.push({name:Lt.value,nameTok:Lt,init:Gt}),!r(","))break}return c({k:"VarDecl",type:lt,decls:$t,isConst:Ne,...d(ne)})}function U(){if(o("{"))throw te(s(),"array initializers");return X()}function S(){return X()}function X(){return j()}function j(){let $=L(),Z=s();if(Z.kind==="op"&&q0.has(Z.value)){i();let ne=j();return{k:"Assign",op:Z.value,target:$,value:ne,line:$.line,col:$.col,start:$.start,end:ne.end,opTok:Z}}if(Z.kind==="op"&&Z.value==="=>")throw $.k==="Name"?m(Z,"CS1660","Cannot convert lambda expression to type 'bool' because it is not a delegate type"):te(Z,"lambdas");return $}function L(){let $=v(0);if(o("?")){i();let Z=j();p(":");let ne=j();return{k:"Cond",test:$,a:Z,b:ne,line:$.line,col:$.col,start:$.start,end:ne.end}}return $}let N=[["??"],["||"],["&&"],["|"],["^"],["&"],["==","!="],["<",">","<=",">=","is","as"],["<<",">>"],["+","-"],["*","/","%"]];function v($){if($>=N.length)return A();let Z=v($+1);for(;;){let ne=s(),Ne=(ne.kind==="op"||ne.kind==="kw")&&N[$].includes(ne.value)?ne.value:null;if(!Ne&&$===8&&o(">")&&o(">",1)&&s(1).start===ne.end&&(Ne=">>"),!Ne)return Z;if(Ne==="is"||Ne==="as")throw te(ne,`'${Ne}'`);i(),Ne===">>"&&i();let We=v($+1);Z={k:"Binary",op:Ne,left:Z,right:We,line:Z.line,col:Z.col,start:Z.start,end:We.end,opTok:ne}}}function A(){let $=s();if($.kind==="op"&&["-","+","!","~"].includes($.value)){i();let Z=A();return $.value==="-"&&Z.k==="Lit"&&Z.type==="uint"&&!Z.paren&&Z.value===2147483648?{...Z,type:"int",value:-2147483648,neg:!0,line:$.line,col:$.col,start:$.start}:{k:"Unary",op:$.value,operand:Z,line:$.line,col:$.col,start:$.start,end:Z.end}}if($.kind==="op"&&($.value==="++"||$.value==="--")){i();let Z=A();return{k:"IncDec",op:$.value,prefix:!0,operand:Z,line:$.line,col:$.col,start:$.start,end:Z.end}}if($.kind==="op"&&$.value==="("&&s(1).kind==="kw"&&Ro.has(s(1).value)&&o(")",2)){i();let Z=i();i();let ne=A();return{k:"Cast",type:{name:Z.value,args:[],tok:Z},operand:ne,line:$.line,col:$.col,start:$.start,end:ne.end}}return I(M())}function I($){for(;;){let Z=s();if(Z.kind!=="op")return $;if(Z.value==="."){i();let ne=w();$={k:"Member",obj:$,name:ne.value,nameTok:ne,line:$.line,col:$.col,start:$.start,end:ne.end}}else{if(Z.value==="?.")throw te(Z,"'?.'");if(Z.value==="("){i();let ne=[];if(!o(")"))do{if(o("out")||o("ref"))throw te(s(),"out and ref arguments");if(s().kind==="id"&&o(":",1))throw te(s(),"named arguments");ne.push(X())}while(r(","));p(")"),$={k:"Call",callee:$,args:ne,line:$.line,col:$.col,start:$.start,end:a().end,parenTok:Z}}else if(Z.value==="["){i();let ne=X();if(o(","))throw te(s(),"multidimensional indexing");p("]"),$={k:"Index",obj:$,index:ne,line:$.line,col:$.col,start:$.start,end:a().end,bracketTok:Z}}else if(Z.value==="++"||Z.value==="--")i(),$={k:"IncDec",op:Z.value,prefix:!1,operand:$,line:$.line,col:$.col,start:$.start,end:Z.end};else return $}}}function M(){let $=s();switch($.kind){case"int":return i(),{k:"Lit",type:"int",value:$.value,line:$.line,col:$.col,start:$.start,end:$.end};case"double":return i(),{k:"Lit",type:"double",value:$.value,line:$.line,col:$.col,start:$.start,end:$.end};case"badnum":return i(),{k:"Lit",type:$.suffix==="f"?"float":$.suffix==="m"?"decimal":$.suffix==="u"?"uint":"long",value:Number($.value),line:$.line,col:$.col,start:$.start,end:$.end};case"string":return i(),{k:"Lit",type:"string",value:$.value,line:$.line,col:$.col,start:$.start,end:$.end};case"char":return i(),{k:"Lit",type:"char",value:$.value,line:$.line,col:$.col,start:$.start,end:$.end};case"interp":return i(),{k:"Interp",parts:$.value.map(ne=>ne.text!==void 0?ne:{expr:ds.subExpr(ne.expr,ne.base),fmt:ne.fmt,align:ne.align}),line:$.line,col:$.col,start:$.start,end:$.end};case"id":return i(),{k:"Name",name:$.value,line:$.line,col:$.col,start:$.start,end:$.end,tok:$};case"kw":if($.value==="true"||$.value==="false")return i(),{k:"Lit",type:"bool",value:$.value==="true",line:$.line,col:$.col,start:$.start,end:$.end};if($.value==="null")return i(),{k:"Lit",type:"null",value:null,line:$.line,col:$.col,start:$.start,end:$.end};if(Ro.has($.value)&&o(".",1))return i(),{k:"TypeRef",type:$.value,line:$.line,col:$.col,start:$.start,end:$.end};if($.value==="new")return O();throw $.value==="this"||$.value==="base"?te($,`'${$.value}'`):$.value==="typeof"||$.value==="sizeof"?te($,`'${$.value}'`):m($,"CS1525",`Invalid expression term '${$.value}'`);case"op":if($.value==="("){i();let Z=X();if(o(","))throw te(s(),"tuples");return p(")"),{...Z,paren:!0,pline:$.line,pcol:$.col,start:$.start,end:a().end}}throw $.value==="["?te($,"collection expressions"):m($,"CS1525",`Invalid expression term '${$.value}'`);case"eof":throw u("CS1733","Expected expression");default:throw m($,"CS1525",`Invalid expression term '${l($)}'`)}}function O(){let $=i();if(o("(")){i(),p(")");let We=null;return o("{")&&(We=ee()),{k:"New",type:null,args:[],init:We,line:$.line,col:$.col,start:$.start,end:a().end}}let Z=x();if(!Z)throw m(s(),"CS1526","A new expression requires an argument list or (), [], or {} after type");if(o("["))throw te($,"arrays");let ne=null,Ne=null;if(o("(")){if(i(),ne=[],!o(")"))do ne.push(X());while(r(","));p(")")}if(o("{")&&(Ne=ee()),!ne&&!Ne)throw m(s(),"CS1526","A new expression requires an argument list or (), [], or {} after type");return{k:"New",type:Z,args:ne||[],init:Ne,line:$.line,col:$.col,start:$.start,end:a().end}}function ee(){p("{");let $=[];for(;!o("}");){if(o("{"))throw te(s(),"nested initializers");if($.push(X()),!r(","))break}return p("}"),$}function te($,Z){return new pt("CSP001",`This page runs the C# from this course, and ${Z} is not part of it. Try this code in VS Code.`,$.line,$.col)}return T()}ds.subExpr=function(e,t){return ds.__exprOnly(e,t)};ds.__exprOnly=function(e,t){let n=" ".repeat(Math.max(0,t.col-1)),s=`
`.repeat(t.line-1),a=s+n+e+";",i=ds(a),o=i.body[0];if(!o||o.k!=="ExprStmt"||i.body.length!==1)throw new pt("CS1525",`Invalid expression term '${e.trim()}'`,t.line,t.col);let r=t.offset-(s.length+n.length),d=c=>{if(c&&typeof c=="object"){typeof c.start=="number"&&c.line&&(c.start+=r,typeof c.end=="number"&&(c.end+=r));for(let u of Object.values(c))u&&typeof u=="object"&&u!==c&&d(u)}};return d(o.expr),o.expr};var Ct=e=>typeof e=="string"&&e.startsWith("List<"),Ot=e=>e.slice(5,-1),Jt=e=>e==="int"||e==="double"||e==="char",Dt=e=>e==="string"||e==="string?",Ge=e=>e==="string?"?"string":e,Be=e=>Ge(e).replace(/List</g,"System.Collections.Generic.List<"),st=e=>Ge(e);function Jn(e){if(!e)return null;let t=e.name;if(t==="List"||t==="System.Collections.Generic.List"||t==="Collections.Generic.List"||t==="Generic.List"){if(e.args.length!==1)return{error:["CS0305","Using the generic type 'List<T>' requires 1 type arguments"]};let s=Jn(e.args[0]);return s.error||s.unsupported?s:s.t==="void"||s.t==="var"?{error:["CS1547",`Keyword '${s.t}' cannot be used in this context`]}:{t:`List<${s.t}>`}}if(e.args.length)return{error:["CS0246",`The type or namespace name '${t}<>' could not be found (are you missing a using directive or an assembly reference?)`]};let n={int:"int",Int32:"int","System.Int32":"int",double:"double",Double:"double",bool:"bool",Boolean:"bool",string:"string",String:"string",char:"char",Char:"char",void:"void",var:"var"};if(e.array)return{unsupported:"arrays"};if(n[t]){let s=n[t];if(e.nullable)if(s==="string")s="string?";else return{unsupported:"nullable value types"};return{t:s}}return["float","long","decimal","byte","short","uint","ulong","object","Random","Dictionary","StringBuilder"].includes(t)?{unsupported:`the type '${t}'`}:{error:["CS0246",`The type or namespace name '${t}' could not be found (are you missing a using directive or an assembly reference?)`]}}function gt(e,t){return e==="error"||t==="error"||e===t?"id":Ge(e)===Ge(t)?"implicit":t==="object"?e==="void"?"none":"implicit":e==="null"?Dt(t)||Ct(t)?"implicit":"none":t==="double"?e==="int"||e==="char"?"implicit":"none":t==="int"?e==="char"?"implicit":e==="double"?"explicit":"none":t==="char"&&(e==="int"||e==="double")?"explicit":"none"}var P0={int:"System.Int32",double:"System.Double",string:"System.String",bool:"System.Boolean",char:"System.Char"};function ei(e){return e=Ge(e),Ct(e)?"System.Collections.Generic.List`1["+ei(Ot(e))+"]":P0[e]||e}var Ja=e=>e.some(t=>t==="double")?"double":"int",Zt={Console:{WriteLine:[{params:[],ret:"void"},{params:["any"],names:["value"],ret:"void"}],Write:[{params:["any"],names:["value"],ret:"void"}],ReadLine:[{params:[],ret:"string?"}],Clear:[{params:[],ret:"void"}]},Math:{Max:[{params:["num","num"],ret:Ja}],Min:[{params:["num","num"],ret:Ja}],Abs:[{params:["num"],ret:Ja}],Sqrt:[{params:["double"],names:["d"],ret:"double"}],Pow:[{params:["double","double"],names:["x","y"],ret:"double"}],Round:[{params:["double"],names:["a"],ret:"double"},{params:["double","int"],names:["value","digits"],ret:"double"}],Floor:[{params:["double"],names:["d"],ret:"double"}],Ceiling:[{params:["double"],names:["a"],ret:"double"}],Clamp:[{params:["num","num","num"],ret:Ja}],Sign:[{params:["num"],ret:()=>"int"}],PI:"double",E:"double"},int:{Parse:[{params:["string"],names:["s"],ret:"int",sig:"int int.Parse(string s)"}],MaxValue:"int",MinValue:"int"},double:{Parse:[{params:["string"],names:["s"],ret:"double",sig:"double double.Parse(string s)"}],MaxValue:"double",MinValue:"double",NaN:"double",PositiveInfinity:"double",NegativeInfinity:"double"},string:{Join:[{params:["string","list"],names:["separator","values"],ret:"string"}],IsNullOrEmpty:[{params:["string"],names:["value"],ret:"bool",nullOk:!0}],IsNullOrWhiteSpace:[{params:["string"],names:["value"],ret:"bool",nullOk:!0}],Empty:"string"},char:{IsDigit:[{params:["char"],names:["c"],ret:"bool"}],IsLetter:[{params:["char"],names:["c"],ret:"bool"}],IsLetterOrDigit:[{params:["char"],names:["c"],ret:"bool"}],IsUpper:[{params:["char"],names:["c"],ret:"bool"}],IsLower:[{params:["char"],names:["c"],ret:"bool"}],IsWhiteSpace:[{params:["char"],names:["c"],ret:"bool"}],ToUpper:[{params:["char"],names:["c"],ret:"char"}],ToLower:[{params:["char"],names:["c"],ret:"char"}]},Convert:{ToInt32:[{params:["anyconv"],names:["value"],ret:"int"}],ToDouble:[{params:["anyconv"],names:["value"],ret:"double"}],ToString:[{params:["any"],names:["value"],ret:"string"}]}};Zt.String=Zt.string;Zt.Int32=Zt.int;Zt.Double=Zt.double;Zt.Char=Zt.char;var ti={string:{Length:"int",ToUpper:[{params:[],ret:"string"}],ToLower:[{params:[],ret:"string"}],Trim:[{params:[],ret:"string"}],TrimStart:[{params:[],ret:"string"}],TrimEnd:[{params:[],ret:"string"}],Contains:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],StartsWith:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],EndsWith:[{params:["string"],names:["value"],ret:"bool"},{params:["char"],names:["value"],ret:"bool"}],IndexOf:[{params:["string"],names:["value"],ret:"int"},{params:["char"],names:["value"],ret:"int"}],LastIndexOf:[{params:["string"],names:["value"],ret:"int"},{params:["char"],names:["value"],ret:"int"}],Substring:[{params:["int"],names:["startIndex"],ret:"string"},{params:["int","int"],names:["startIndex","length"],ret:"string"}],Replace:[{params:["string","string"],names:["oldValue","newValue"],ret:"string"},{params:["char","char"],names:["oldChar","newChar"],ret:"string"}],PadLeft:[{params:["int"],names:["totalWidth"],ret:"string"},{params:["int","char"],names:["totalWidth","paddingChar"],ret:"string"}],PadRight:[{params:["int"],names:["totalWidth"],ret:"string"},{params:["int","char"],names:["totalWidth","paddingChar"],ret:"string"}],Equals:[{params:["string"],names:["value"],ret:"bool"}],ToString:[{params:[],ret:"string"}],Count:[{params:[],ret:"int",linq:!0}],Split:"unsupported",ToCharArray:"unsupported"},list:{Count:"int",Add:[{params:["T"],names:["item"],ret:"void"}],Insert:[{params:["int","T"],names:["index","item"],ret:"void"}],Remove:[{params:["T"],names:["item"],ret:"bool"}],RemoveAt:[{params:["int"],names:["index"],ret:"void"}],Contains:[{params:["T"],names:["item"],ret:"bool"}],IndexOf:[{params:["T"],names:["item"],ret:"int"}],Clear:[{params:[],ret:"void"}],Sort:[{params:[],ret:"void"}],Reverse:[{params:[],ret:"void"}],ToString:[{params:[],ret:"string"}],Count_:[{params:[],ret:"int",linq:!0}],Sum:[{params:[],ret:"T",linq:!0,numeric:!0}],Max:[{params:[],ret:"T",linq:!0,numeric:!0}],Min:[{params:[],ret:"T",linq:!0,numeric:!0}],Average:[{params:[],ret:"double",linq:!0,numeric:!0}],AddRange:[{params:["self"],names:["collection"],ret:"void"}],Where:"unsupported",Select:"unsupported",ToArray:"unsupported",ForEach:"unsupported",Find:"unsupported",OrderBy:"unsupported"},value:{ToString:[{params:[],ret:"string"},{params:["string"],names:["format"],ret:"string"}],CompareTo:"unsupported",Equals:[{params:["self"],names:["obj"],ret:"bool"}]}};var Oo=new Set(Object.keys(Zt));function Fc(e){let t=[],n=(g,B,Y)=>t.push({severity:"error",code:g,message:B,line:Y.line,col:Y.col,start:Y.start??0}),s=(g,B,Y)=>t.push({severity:"warning",code:g,message:B,line:Y.line,col:Y.col,start:Y.start??0}),a=(g,B)=>n("CSP001",`This page runs the C# from this course, and ${g} is not part of it. Try this code in VS Code.`,B),i=g=>g.paren?{line:g.pline,col:g.pcol,start:g.start}:g,o=0,r=[],d=[],c={name:"<Main>$",ret:"void",params:[],slots:0,depth:0,parent:null,isTop:!0},u=c,m=null,l={live:!0,da:new Set},p=[],w=!1;function x(g){return m={parent:m,names:new Map,fn:u,kind:g},m}function k(){m=m.parent}function T(g){for(let B=m;B;B=B.parent)if(B.names.has(g))return B.names.get(g);return null}function y(g,B){if(m.names.has(g.name))return n("CS0128",`A local variable or function named '${g.name}' is already defined in this scope`,B),!1;for(let Y=m.parent;Y&&Y.fn===u;Y=Y.parent)if(Y.names.has(g.name))return n("CS0136",`A local or parameter named '${g.name}' cannot be declared in this scope because that name is used in an enclosing local scope to define a local or parameter`,B),!1;return m.names.set(g.name,g),!0}function W(g,B,Y,V={}){let _={kind:"var",id:o++,name:g,type:B,fn:u,slot:u.slots++,declStart:Y.start,line:Y.line,col:Y.col,read:!1,assigns:0,constAssigns:0,maybeNull:!1,...V};return r.push(_),_}function z(g){for(let B of g)if(B.k==="Func"){let Y=Jn(B.ret),V=Y.t||"error";Y.unsupported?a(Y.unsupported,B.ret.tok):Y.error&&n(Y.error[0],Y.error[1],B.ret.tok);let _={kind:"func",name:B.name,ret:V,node:B,used:!1,line:B.nameTok.line,col:B.nameTok.col,slot:u.slots++,fn:u};_.params=B.params.map(se=>{let he=Jn(se.type);return he.unsupported?a(he.unsupported,se.type.tok):he.error?n(he.error[0],he.error[1],se.type.tok):(he.t==="void"||he.t==="var")&&n(he.t==="void"?"CS1536":"CS0825",he.t==="void"?"Invalid parameter type 'void'":"The contextual keyword 'var' may only appear within a local variable declaration or in script code",se.type.tok),{name:se.name,type:he.t&&he.t!=="var"&&he.t!=="void"?he.t:"error",tok:se.tok}}),_.sigTypes=`${B.name}(${_.params.map(se=>st(se.type)).join(", ")})`,B.sym=_,d.push(_),y(_,B.nameTok)}else if(B.k==="VarDecl")for(let Y of B.decls){let V={kind:"var",pending:!0,name:Y.name,declStart:Y.nameTok.start,node:Y};Y.pre=V,y(V,Y.nameTok)}}function P(g){let B=[],Y=new Set;for(let V=m;V&&V.fn===u;V=V.parent)for(let _ of V.names.values()){let se=_.real||_;se.kind!=="var"||Y.has(se.name)||se.pending||se.declStart>g.start&&!se.isParam||(Y.add(se.name),B.push(se))}return B.sort((V,_)=>V.declStart-_.declStart)}let R=g=>({live:g.live,da:new Set(g.da)});function U(g,B){return g.live?B.live?{live:!0,da:new Set([...g.da].filter(Y=>B.da.has(Y)))}:R(g):R(B)}let S=()=>({live:!1,da:new Set});function X(g,B=!0){B&&x("block"),z(g);let Y=!1;for(let V of g)!l.live&&!Y&&V.k!=="Func"&&V.k!=="Empty"&&!w&&(s("CS0162","Unreachable code detected",j(V)),Y=!0),N(V);B&&k()}function j(g){return g.k==="ExprStmt"?L(g.expr):g.k==="Block"?g.body.length?j(g.body[0]):g:g.k==="VarDecl"&&g.type.tok?{line:g.type.tok.line,col:g.type.tok.col,start:g.start}:g}function L(g){if(g.paren)return{line:g.pline,col:g.pcol,start:g.start};switch(g.k){case"Binary":case"Assign":return L(g.k==="Assign"?g.target:g.left);case"Cond":return L(g.test);case"Call":return L(g.callee);case"Member":return L(g.obj);case"Index":return L(g.obj);case"IncDec":return g.prefix?g:L(g.operand);default:return g}}function N(g){switch(g.vis=P(g),g.k){case"Block":X(g.body);break;case"Empty":break;case"VarDecl":M(g),g.visAfter=P({start:g.end});break;case"Func":O(g);break;case"ExprStmt":{let B=g.expr;B.k==="Assign"||B.k==="Call"||B.k==="IncDec"||B.k==="New"?ne(B,null,{statement:!0}):(ne(B),n("CS0201","Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement",L(B)));break}case"If":{let B=I(g.cond),Y=R(l);B===!1&&(l.live=!1),v(g.then),N(g.then);let V=l;l=R(Y),B===!0&&(l.live=!1),g.else&&(v(g.else),N(g.else)),B===!0&&g.else&&Y.live,l=U(V,l),B===!1&&!g.else&&(l=Y);break}case"While":{let B=I(g.cond),Y=R(l);p.push({breaks:[],continues:0}),B===!1&&(l.live=!1),v(g.body),N(g.body);let V=p.pop();l=B===!0?V.breaks.reduce((_,se)=>U(_,se),S()):V.breaks.reduce((_,se)=>U(_,se),Y),B===!0&&!V.breaks.length&&(l={live:!1,da:Y.da});break}case"Do":{p.push({breaks:[],continues:0}),N(g.body);let B=p.pop();B.continues&&(l.live=!0),l=I(g.cond)===!0?B.breaks.reduce((V,_)=>U(V,_),S()):B.breaks.reduce((V,_)=>U(V,_),R(l));break}case"For":{x("for");for(let he of g.init)he.k==="VarDecl"?(z([he]),M(he)):(A(he),ne(he,null,{statement:!0}));g.visLoop=P({start:g.end});let B=g.cond?I(g.cond):!0,Y=R(l);p.push({breaks:[],continues:0}),B===!1&&(l.live=!1),v(g.body),N(g.body);let V=p.pop(),_=l.live||V.continues>0;!_&&g.update.length&&Y.live&&s("CS0162","Unreachable code detected",L(g.update[0]));let se=l;l={live:_,da:new Set(Y.da)};for(let he of g.update)A(he),ne(he,null,{statement:!0});l=se,l=B===!0?V.breaks.reduce((he,fe)=>U(he,fe),S()):V.breaks.reduce((he,fe)=>U(he,fe),Y),B===!0&&!V.breaks.length&&(l={live:!1,da:Y.da}),k();break}case"Foreach":{let B=ne(g.coll),Y="error";Ct(B)?Y=Ot(B):Dt(B)?Y="char":B!=="error"&&n("CS1579",`foreach statement cannot operate on variables of type '${st(B)}' because '${st(B)}' does not contain a public instance or extension definition for 'GetEnumerator'`,L(g.coll)),g.collKind=Ct(B)?"list":"string",x("for");let V=Jn(g.type),_=V.t;if(V.unsupported?(a(V.unsupported,g.type.tok),_="error"):V.error&&(n(V.error[0],V.error[1],g.type.tok),_="error"),_==="var")_=Y;else if(Y!=="error"&&_!=="error"){let be=gt(Y,_);be==="none"&&n("CS0030",`Cannot convert type '${Be(Y)}' to '${Be(_)}'`,g.type.tok),g.conv=be!=="id"?{from:Y,to:_}:null}let se=W(g.name,_,g.nameTok,{iter:!0});y(se,g.nameTok),g.sym=se,l.da.add(se.id),se.assigns++,g.visLoop=P({start:g.end});let he=R(l);p.push({breaks:[],continues:0}),v(g.body),N(g.body),l=p.pop().breaks.reduce((be,ve)=>U(be,ve),he),k();break}case"Break":case"Continue":{p.length?g.k==="Break"?p[p.length-1].breaks.push(R(l)):p[p.length-1].continues++:n("CS0139","No enclosing loop out of which to break or continue",g),l=S();break}case"Return":{if(g.expr)if(u.ret==="void"&&!u.isTop)ne(g.expr),n("CS0127",`Since '${u.sym.sigTypes}' returns void, a return keyword must not be followed by an object expression`,g);else if(u.isTop){let B=ne(g.expr);B!=="int"&&B!=="error"&&n("CS0029",`Cannot implicitly convert type '${Be(B)}' to 'int'`,i(g.expr))}else ee(g.expr,u.ret,g.expr);else u.ret!=="void"&&!u.isTop&&u.ret!=="error"&&n("CS0126",`An object of a type convertible to '${Be(u.ret)}' is required`,g);l=S();break}default:throw new Error("unknown statement "+g.k)}}function v(g){g.k==="Empty"&&s("CS0642","Possible mistaken empty statement",g)}function A(g){g.k==="Assign"||g.k==="Call"||g.k==="IncDec"||g.k==="New"||n("CS0201","Only assignment, call, increment, decrement, await, and new object expressions can be used as a statement",L(g))}function I(g){let B=ne(g,"bool");return B!=="bool"&&B!=="error"&&n("CS0029",`Cannot implicitly convert type '${Be(B)}' to 'bool'`,i(g)),typeof g.cv=="boolean"?g.cv:void 0}function M(g){let B=Jn(g.type),Y=B.t;B.unsupported?(a(B.unsupported,g.type.tok),Y="error"):B.error&&(n(B.error[0],B.error[1],g.type.tok),Y="error"),Y==="void"&&(n("CS1547","Keyword 'void' cannot be used in this context",g.type.tok),Y="error");for(let V of g.decls){let _=Y;if(_==="var")if(!V.init)n("CS0818","Implicitly-typed variables must be initialized",V.nameTok),_="error";else{let he=ne(V.init);he==="null"?(n("CS0815","Cannot assign <null> to an implicitly-typed variable",V.nameTok),_="error"):he==="void"?(n("CS0815","Cannot assign void to an implicitly-typed variable",V.nameTok),_="error"):_=he==="string?"?"string?":he}let se=W(V.name,_,V.nameTok,{isConst:g.isConst,node:V});V.pre&&(V.pre.pending=!1,V.pre.real=se,Object.assign(V.pre,{kind:"alias"}));for(let he=m;he;he=he.parent)if(he.names.get(V.name)===V.pre){he.names.set(V.name,se);break}V.sym=se,g.isConst&&!V.init&&n("CS0145","A const field requires a value to be provided",V.nameTok),V.init&&(Y!=="var"&&(_==="error"?ne(V.init):ee(V.init,_,V.init,{nullableTarget:_==="string?"})),V.init.maybeNull&&_==="string"&&(se.maybeNull=!0),V.init.maybeNull&&_==="string?"&&(se.maybeNull=!0),se.assigns++,(V.init.cv!==void 0||V.init.k==="Lit")&&se.constAssigns++,g.isConst&&(V.init.cv===void 0?n("CS0133",`The expression being assigned to '${V.name}' must be constant`,i(V.init)):se.constValue=V.init.cv),l.da.add(se.id))}}function O(g){let B=g.sym,Y=u,V=l,_=p.splice(0),se={name:g.name,ret:B.ret,params:[],slots:0,depth:Y.depth+1,parent:Y,sym:B};g.fn=se,u=se,x("func"),l={live:!0,da:new Set};for(let he of r)he.fn!==u&&l.da.add(he.id);se.params=B.params.map(he=>{let fe=W(he.name,he.type,he.tok,{isParam:!0});return fe.declStart=-1,fe.assigns++,l.da.add(fe.id),y(fe,he.tok),fe}),X(g.body.body,!0),l.live&&B.ret!=="void"&&B.ret!=="error"&&n("CS0161",`'${B.sigTypes}': not all code paths return a value`,g.nameTok),k(),u=Y,l=V,p.push(..._)}function ee(g,B,Y,V={}){let _=ne(g,B);if(_==="error"||B==="error"||g.k==="Cond"&&g.targetTyped)return;let se=gt(_,B);se==="none"?_==="void"?n("CS0029",`Cannot implicitly convert type 'void' to '${Be(B)}'`,i(g)):n("CS0029",`Cannot implicitly convert type '${Be(_)}' to '${Be(B)}'`,i(g)):se==="explicit"?n("CS0266",`Cannot implicitly convert type '${Be(_)}' to '${Be(B)}'. An explicit conversion exists (are you missing a cast?)`,i(g)):se==="implicit"&&Ge(_)!==Ge(B)&&(g.to=B),Dt(B)&&B!=="string?"&&!V.nullableTarget&&g.maybeNull&&s("CS8600","Converting null literal or possible null value to non-nullable type.",i(g))}function te(g){return!!(g.t==="null"||g.t==="string?"&&!(g.k==="Name"&&g.sym&&!g.sym.maybeNull)||g.k==="Name"&&g.sym&&g.sym.maybeNull)}function $(g){g.maybeNull&&(s("CS8602","Dereference of a possibly null reference.",i(g)),g.k==="Name"&&g.sym&&(g.sym.maybeNull=!1))}function Z(g,B,Y){g.maybeNull&&Y&&(s("CS8604",`Possible null reference argument for parameter '${B}' in '${Y}'.`,i(g)),g.k==="Name"&&g.sym&&(g.sym.maybeNull=!1))}function ne(g,B=null,Y={}){let V=Ne(g,B,Y);return g.t=V,g.maybeNull=te(g),V}function Ne(g,B,Y){switch(g.k){case"Lit":return["float","decimal","long","uint"].includes(g.type)?(a(`the type '${g.type}'`,g),"error"):(g.type!=="null"&&g.type!=="string"&&(g.cv=g.value),g.type==="string"&&(g.cv=g.value),g.type);case"Interp":{for(let V of g.parts)V.expr&&(ne(V.expr)==="void"&&n("CS0029","Cannot implicitly convert type 'void' to 'object'",i(V.expr)),V.align&&!/^-?\d+$/.test(V.align)&&a("that alignment",g));return"string"}case"Name":return lt(g,Y);case"TypeRef":return n("CS0119",`'${g.type}' is a type, which is not valid in the given context`,g),"error";case"Member":return kt(g,Y);case"Call":return as(g,Y);case"Index":{let V=ne(g.obj);if(V==="error")return ne(g.index),"error";if($(g.obj),Ct(V)){let _=ne(g.index);return _!=="error"&&gt(_,"int")!=="id"&&gt(_,"int")!=="implicit"?n("CS1503",`Argument 1: cannot convert from '${Be(_)}' to 'int'`,i(g.index)):_==="char"&&(g.index.to="int"),g.idx="list",Ot(V)}if(Dt(V)){let _=ne(g.index);return _!=="error"&&gt(_,"int")==="none"?n("CS1503",`Argument 1: cannot convert from '${Be(_)}' to 'int'`,i(g.index)):_==="double"?n("CS1503","Argument 1: cannot convert from 'double' to 'int'",i(g.index)):_==="char"&&(g.index.to="int"),g.idx="string","char"}return ne(g.index),n("CS0021",`Cannot apply indexing with [] to an expression of type '${st(V)}'`,L(g)),"error"}case"Unary":{let V=ne(g.operand);if(V==="error")return"error";if(g.op==="!")return V!=="bool"?(n("CS0023",`Operator '!' cannot be applied to operand of type '${st(V)}'`,g),"error"):(typeof g.operand.cv=="boolean"&&(g.cv=!g.operand.cv),"bool");if(g.op==="~")return V!=="int"&&V!=="char"?(n("CS0023",`Operator '~' cannot be applied to operand of type '${st(V)}'`,g),"error"):(V==="char"&&(g.operand.to="int"),"int");if(!Jt(V))return n("CS0023",`Operator '${g.op}' cannot be applied to operand of type '${st(V)}'`,g),"error";let _=V==="double"?"double":"int";if(V==="char"&&(g.operand.to="int"),typeof g.operand.cv=="number"||V==="char"&&g.operand.cv!==void 0){let se=V==="char"?g.operand.cv.charCodeAt(0):g.operand.cv;g.op==="-"?_==="int"&&se===-2147483648?n("CS0220","The operation overflows at compile time in checked mode",g):g.cv=_==="int"?-se|0:-se:g.cv=se}return _}case"IncDec":{let V=ne(g.operand,null,{lvalue:!0,readToo:!0});return V==="error"?"error":Jt(V)?Ke(g.operand,!0)?V:"error":(n("CS0023",`Operator '${g.op}' cannot be applied to operand of type '${st(V)}'`,g.prefix?g:L(g)),"error")}case"Cast":{let V=Jn(g.type);if(V.unsupported)return a(V.unsupported,g),ne(g.operand),"error";let _=ne(g.operand),se=V.t;if(_==="error")return se;if(gt(_,se)==="none")return n("CS0030",`Cannot convert type '${Be(_)}' to '${Be(se)}'`,g),"error";if(g.from=_,g.operand.cv!==void 0){let fe=g.operand.cv;se==="int"&&_==="double"?g.cv=Math.trunc(fe):se==="int"&&_==="char"?g.cv=fe.charCodeAt(0):se==="double"&&_==="int"?g.cv=fe:se==="char"&&_==="int"?g.cv=String.fromCharCode(fe&65535):se===_&&(g.cv=fe)}return se}case"Binary":return Lt(g);case"Assign":return bt(g,Y);case"Cond":{let V=I(g.test),_=R(l),se=ne(g.a),he=l;l=R(_);let fe=ne(g.b);if(l=U(he,l),se==="error"||fe==="error")return"error";let be=null;if(Ge(se)===Ge(fe)?be=se==="string?"||fe==="string?"?"string?":se:gt(se,fe)==="implicit"||se==="null"&&fe!=="null"?be=fe:(gt(fe,se)==="implicit"||fe==="null"&&se!=="null")&&(be=se),be)return Ge(se)!==Ge(be)&&(g.a.to=be),Ge(fe)!==Ge(be)&&(g.b.to=be),typeof V=="boolean"&&(V?g.a:g.b).cv!==void 0&&(g.cv=(V?g.a:g.b).cv),be;if(B){g.targetTyped=!0;for(let[ve,Xt]of[[g.a,se],[g.b,fe]]){let Tt=gt(Xt,B);Tt==="none"?n("CS0029",`Cannot implicitly convert type '${Be(Xt)}' to '${Be(B)}'`,i(ve)):Tt==="explicit"?n("CS0266",`Cannot implicitly convert type '${Be(Xt)}' to '${Be(B)}'. An explicit conversion exists (are you missing a cast?)`,i(ve)):Tt==="implicit"&&(ve.to=B)}return B}return n("CS0173",`Type of conditional expression cannot be determined because there is no implicit conversion between '${Be(se)}' and '${Be(fe)}'`,L(g)),"error"}case"New":{let V;if(g.type){let _=Jn(g.type);if(_.unsupported)return a(_.unsupported,g),"error";if(_.error)return n(_.error[0],_.error[1],g.type.tok),"error";if(V=_.t,!Ct(V))return a(`'new ${st(V)}'`,g),"error"}else{if(!B||!Ct(B))return a("target-typed new() outside a List declaration",g),"error";V=B}if(g.listType=V,g.args.length>1)return n("CS1729",`'List<${st(Ot(V))}>' does not contain a constructor that takes ${g.args.length} arguments`,g),V;if(g.args.length===1){let _=ne(g.args[0]);_==="int"?g.capacity=!0:_!=="error"&&Ge(_)!==V?n("CS1503",`Argument 1: cannot convert from '${Be(_)}' to 'int'`,i(g.args[0])):g.copyFrom=!0}if(g.init)for(let _ of g.init){let se=ne(_);if(se==="error")continue;let he=gt(se,Ot(V));he==="none"||he==="explicit"?n("CS1950",`The best overloaded Add method 'List<${st(Ot(V))}>.Add(${st(Ot(V))})' for the collection initializer has some invalid arguments`,i(_)):he==="implicit"&&(_.to=Ot(V))}return V}default:throw new Error("unknown expression "+g.k)}}function We(g,B){g.read=!0,g.fn===u&&!l.da.has(g.id)&&l.live&&!g.reportedUnassigned&&(n("CS0165",`Use of unassigned local variable '${g.name}'`,B),g.reportedUnassigned=!0,l.da.add(g.id))}function lt(g,B){let Y=T(g.name);return Y&&Y.kind==="alias"&&(Y=Y.real),Y?Y.pending?(n("CS0841",`Cannot use local variable '${g.name}' before it is declared`,g),"error"):(g.sym=Y,Y.kind==="func"?(Y.used=!0,B.callee?"func":(g.methodGroup=!0,"methodgroup")):Y.declStart>g.start&&!Y.isParam?(n("CS0841",`Cannot use local variable '${g.name}' before it is declared`,g),"error"):((!B.lvalue||B.readToo)&&We(Y,g),Y.isConst&&Y.constValue!==void 0&&(g.cv=Y.constValue),Y.type)):Oo.has(g.name)?(n("CS0119",`'${g.name}' is a type, which is not valid in the given context`,g),"error"):(n("CS0103",`The name '${g.name}' does not exist in the current context`,g),"error")}function Ke(g,B=!1){return g.k==="Name"&&g.sym?g.sym.kind==="func"?(n("CS1656",`Cannot assign to '${g.name}' because it is a 'method group'`,g),!1):g.sym.isConst?(n("CS0131","The left-hand side of an assignment must be a variable, property or indexer",g),!1):g.sym.iter?(n("CS1656",`Cannot assign to '${g.name}' because it is a 'foreach iteration variable'`,g),!1):!0:g.k==="Index"?g.idx==="string"?(n("CS0200","Property or indexer 'string.this[int]' cannot be assigned to -- it is read only",L(g)),!1):g.idx==="list":g.k==="Member"&&g.prop?(n("CS0200",`Property or indexer '${g.propOwner}.${g.name}' cannot be assigned to -- it is read only`,L(g)),!1):(g.t==="error"||n(B?"CS1059":"CS0131",B?"The operand of an increment or decrement operator must be a variable, property or indexer":"The left-hand side of an assignment must be a variable, property or indexer",L(g)),!1)}function bt(g,B){let Y=g.op;if(["&=","|=","^=","<<=",">>=","??="].includes(Y))return a(`'${Y}'`,g.opTok),"error";let V=Y==="=",_=ne(g.target,null,{lvalue:!0,readToo:!V});if(_==="error"||!Ke(g.target))return ne(g.value),"error";if(V){if(ee(g.value,_,g.value,{nullableTarget:_==="string?"}),g.target.k==="Name"&&g.target.sym){let ve=g.target.sym;ve.assigns++,(g.value.cv!==void 0||g.value.k==="Lit")&&ve.constAssigns++,l.da.add(ve.id),ve.maybeNull=!!g.value.maybeNull}return _}let se=Y.slice(0,-1),he=ne(g.value);if(he==="error")return"error";g.target.k==="Name"&&g.target.sym&&(g.target.sym.assigns++,g.target.sym.read=!0);let fe=$t(se,_,he,g.opTok,g,!0);if(fe==="error")return"error";g.bop=se,g.opType=fe;let be=gt(fe,_);return be==="none"?(n("CS0029",`Cannot implicitly convert type '${Be(fe)}' to '${Be(_)}'`,L(g)),"error"):be==="explicit"&&!(_==="char"&&he!=="double")&&!(Jt(he)&&gt(he,_)!=="none"&&gt(he,_)!=="explicit")?(n("CS0266",`Cannot implicitly convert type '${Be(fe)}' to '${Be(_)}'. An explicit conversion exists (are you missing a cast?)`,L(g)),"error"):_}function $t(g,B,Y,V,_,se=!1){let he=_.left||_.target,fe=_.right||_.value,be=()=>(n("CS0019",`Operator '${g}' cannot be applied to operands of type '${st(B)}' and '${st(Y)}'`,L(_)),"error");if(B==="void"||Y==="void"||B==="methodgroup"||Y==="methodgroup")return be();switch(g){case"+":if(Dt(B)||Dt(Y))return _.concat=!0,"string";if(B==="null"||Y==="null")return be();case"-":case"*":case"/":case"%":{if(!Jt(B)||!Jt(Y))return be();let ve=B==="double"||Y==="double"?"double":"int";return(B==="char"||B!==ve)&&(he.to=ve),(Y==="char"||Y!==ve)&&(fe.to=ve),ve}case"<":case">":case"<=":case">=":{if(!Jt(B)||!Jt(Y))return be();if(!(B==="char"&&Y==="char")){let ve=B==="double"||Y==="double"?"double":"int";B!==ve&&(he.to=ve),Y!==ve&&(fe.to=ve)}return"bool"}case"==":case"!=":{if(Jt(B)&&Jt(Y)){if(!(B==="char"&&Y==="char")){let ve=B==="double"||Y==="double"?"double":"int";B!==ve&&(he.to=ve),Y!==ve&&(fe.to=ve)}return"bool"}return B==="bool"&&Y==="bool"||Dt(B)&&Dt(Y)||B==="null"&&(Dt(Y)||Ct(Y)||Y==="null")||Y==="null"&&(Dt(B)||Ct(B))?"bool":Ct(B)&&B===Y?(_.refEq=!0,"bool"):be()}case"&&":case"||":return B!=="bool"||Y!=="bool"?be():"bool";case"&":case"|":case"^":return B==="bool"&&Y==="bool"?"bool":(B==="int"||B==="char")&&(Y==="int"||Y==="char")?(B==="char"&&(he.to="int"),Y==="char"&&(fe.to="int"),"int"):be();case"<<":case">>":return(B==="int"||B==="char")&&(Y==="int"||Y==="char")?(B==="char"&&(he.to="int"),Y==="char"&&(fe.to="int"),"int"):be();case"??":return a("'??'",V),"error"}return be()}function Lt(g){let B,Y;if(g.op==="&&"||g.op==="||"){B=ne(g.left);let _=R(l);Y=ne(g.right),l=_}else B=ne(g.left),Y=ne(g.right);if(B==="error"||Y==="error")return"error";let V=$t(g.op,B,Y,g.opTok,g);return V==="error"||Gt(g,V),V}function Gt(g,B){let Y=g.left.cv,V=g.right.cv;if(Y===void 0||V===void 0)return;let _=(ve,Xt)=>Xt==="char"?ve.charCodeAt(0):ve,se=g.left.t,he=g.right.t;if(g.op==="&&"){g.cv=Y&&V;return}if(g.op==="||"){g.cv=Y||V;return}if(B==="string"){typeof Y=="string"&&typeof V=="string"&&se==="string"&&he==="string"&&(g.cv=Y+V);return}if(B==="bool"&&(se==="bool"||Dt(se))){g.op==="=="?g.cv=Y===V:g.op==="!="&&(g.cv=Y!==V);return}let fe=_(Y,se),be=_(V,he);if(B==="int"&&["+","-","*","/","%"].includes(g.op)){if((g.op==="/"||g.op==="%")&&be===0){n("CS0020","Division by constant zero",L(g));return}let ve;switch(g.op){case"+":ve=fe+be;break;case"-":ve=fe-be;break;case"*":ve=fe*be;break;case"/":ve=Math.trunc(fe/be);break;case"%":ve=fe%be;break}if(ve>2147483647||ve<-2147483648){n("CS0220","The operation overflows at compile time in checked mode",L(g));return}g.cv=ve;return}if(B==="double"){switch(g.op){case"+":g.cv=fe+be;break;case"-":g.cv=fe-be;break;case"*":g.cv=fe*be;break;case"/":g.cv=fe/be;break;case"%":g.cv=fe%be;break}return}if(B==="bool")switch(g.op){case"<":g.cv=fe<be;break;case">":g.cv=fe>be;break;case"<=":g.cv=fe<=be;break;case">=":g.cv=fe>=be;break;case"==":g.cv=fe===be;break;case"!=":g.cv=fe!==be;break}}function Ut(g){return g.k==="TypeRef"?g.type:g.k==="Name"&&Oo.has(g.name)&&!T(g.name)||g.k==="Member"&&g.obj.k==="Name"&&g.obj.name==="System"&&Oo.has(g.name)?g.name:null}let ft=g=>({String:"string",Int32:"int",Double:"double",Char:"char"})[g]||g;function kt(g,B){let Y=Ut(g.obj);if(Y){let fe=Zt[Y][g.name];return fe===void 0?(n("CS0117",`'${ft(Y)}' does not contain a definition for '${g.name}'`,g.nameTok),"error"):Array.isArray(fe)?B.callee?(g.static=Y,"method"):(n("CS0428",`Cannot convert method group '${g.name}' to non-delegate type 'object'. Did you intend to invoke the method?`,L(g)),"error"):(g.static=Y,g.prop=!0,g.propOwner=ft(Y),g.name==="PI"?g.cv=Math.PI:g.name==="E"?g.cv=Math.E:Y==="int"||Y==="Int32"?g.cv=g.name==="MaxValue"?2147483647:-2147483648:g.name==="Empty"&&(g.cv=""),fe)}if(g.obj.k==="Name"&&g.obj.name==="System"&&!T("System"))return n("CS0234",`The type or namespace name '${g.name}' does not exist in the namespace 'System' (are you missing an assembly reference?)`,g.nameTok),"error";let V=ne(g.obj);if(V==="error")return"error";if(V==="void"||V==="null"||V==="methodgroup")return n("CS0023",`Operator '.' cannot be applied to operand of type '${V==="methodgroup"?"method group":V==="null"?"<null>":"void"}'`,g.nameTok),"error";$(g.obj);let _=Ct(V)?"list":Dt(V)?"string":"value",se=ti[_],he=se[g.name];return _==="list"&&g.name==="Count"&&B.callee&&(he=se.Count_),he==="unsupported"?(a(`'${g.name}'`,g.nameTok),"error"):he===void 0||_==="value"&&g.name==="Equals"&&!1?(n("CS1061",`'${st(V)}' does not contain a definition for '${g.name}' and no accessible extension method '${g.name}' accepting a first argument of type '${st(V)}' could be found (are you missing a using directive or an assembly reference?)`,g.nameTok),"error"):(g.recv=_,g.recvType=V,Array.isArray(he)?B.callee?"method":_==="string"&&g.name==="Count"?(g.methodGroupArg=!0,"methodgroup"):(n("CS0428",`Cannot convert method group '${g.name}' to non-delegate type 'object'. Did you intend to invoke the method?`,L(g)),"error"):B.callee?(n("CS1955",`Non-invocable member '${st(V)}.${g.name}' cannot be used like a method.`,g.nameTok),"error"):(g.prop=!0,g.propOwner=st(V),he))}function as(g){let B=g.callee;if(B.k==="Name"){let Y=ne(B,null,{callee:!0});if(Y==="error")return g.args.forEach(_=>ne(_)),"error";if(Y!=="func")return g.args.forEach(_=>ne(_)),n("CS0149","Method name expected",B),"error";let V=B.sym;return g.user=V,Mn(g,V),V.ret}if(B.k==="Member"){let Y=ne(B,null,{callee:!0});if(Y==="error")return g.args.forEach(se=>ne(se)),"error";if(Y!=="method")return g.args.forEach(se=>ne(se)),n("CS0149","Method name expected",L(B)),"error";if(B.static)return g.builtin={kind:"static",type:B.static,name:B.name},Yn(g,Zt[B.static][B.name],B.name,null);let V=B.recv,_=ti[V][B.name];return V==="list"&&B.name==="Count"&&(_=ti.list.Count_),g.builtin={kind:"inst",recv:V,name:B.name,recvType:B.recvType},Yn(g,_,B.name,B.recvType)}return ne(B),g.args.forEach(Y=>ne(Y)),B.t!=="error"&&n("CS0149","Method name expected",L(B)),"error"}function Mn(g,B){let Y=B.params,V=g.args.map(se=>ne(se));if(g.args.length<Y.length){n("CS7036",`There is no argument given that corresponds to the required parameter '${Y[g.args.length].name}' of '${B.sigTypes}'`,L(g.callee));return}if(g.args.length>Y.length){n("CS1501",`No overload for method '${B.name}' takes ${g.args.length} arguments`,L(g.callee));return}let _=`${st(B.ret)} ${B.name}(${Y.map(se=>`${st(se.type)} ${se.name}`).join(", ")})`;g.args.forEach((se,he)=>{let fe=V[he],be=Y[he].type;if(fe==="error"||be==="error")return;if(fe==="methodgroup"){n("CS1503",`Argument ${he+1}: cannot convert from 'method group' to '${Be(be)}'`,i(se));return}let ve=gt(fe,be);ve==="none"||ve==="explicit"?n("CS1503",`Argument ${he+1}: cannot convert from '${Be(fe)}' to '${Be(be)}'`,i(se)):ve==="implicit"&&Ge(fe)!==Ge(be)&&(se.to=be),Dt(be)&&be!=="string?"&&Z(se,Y[he].name,_)})}function Yn(g,B,Y,V){let _=g.args.map(Ze=>ne(Ze));if(_.includes("error"))return"error";let se=V&&Ct(V)?Ot(V):null,he=Ze=>Ze==="T"?se:Ze==="self"?Ge(V):Ze,fe=Ze=>Ze.params.length===_.length&&Ze.params.every((ze,et)=>{let Et=_[et];if(ze=he(ze),Et==="void"||Et==="methodgroup")return!1;if(ze==="any")return!0;if(ze==="anyconv")return["int","double","string","string?","char","bool"].includes(Et);if(ze==="num")return Jt(Et);if(ze==="list")return Ct(Et);let dn=gt(Et,ze);return dn==="id"||dn==="implicit"}),be=B.filter(Ze=>Ze.params.length===_.length);if(!be.length)return n("CS1501",`No overload for method '${Y}' takes ${_.length} arguments`,L(g.callee).line?ln(g.callee):g),"error";let ve=be.find(Ze=>Ze.params.every((ze,et)=>he(ze)===Ge(_[et])))||be.find(fe);if(!ve){let Ze=be[0];for(let ze=0;ze<_.length;ze++){let et=he(Ze.params[ze]),Et=_[ze];if(et==="any"&&(Et==="void"||Et==="methodgroup"))return n("CS1503",`Argument ${ze+1}: cannot convert from '${Et==="void"?"void":"method group"}' to 'bool'`,i(g.args[ze])),"error";if(et==="num"&&(et="int"),et==="list"&&(et="System.Collections.Generic.IEnumerable<string>"),et==="anyconv"&&(et="object"),!(et==="any"||gt(Et,et)==="id"||gt(Et,et)==="implicit"))return n("CS1503",`Argument ${ze+1}: cannot convert from '${Be(Et)}' to '${Be(et)}'`,i(g.args[ze])),"error"}return n("CS1503",`Argument 1: cannot convert from '${Be(_[0])}' to '${Be(he(Ze.params[0]))}'`,i(g.args[0])),"error"}g.overload=ve;let Xt=ve.sig;if(g.args.forEach((Ze,ze)=>{let et=he(ve.params[ze]);et==="double"&&_[ze]!=="double"?Ze.to="double":et==="int"&&_[ze]==="char"?Ze.to="int":et===se&&Ge(_[ze])!==Ge(se)&&se&&(Ze.to=se),Dt(et)&&!ve.nullOk&&Ze.maybeNull&&(Xt?Z(Ze,ve.names[ze],Xt):g.builtin.kind==="inst"&&Z(Ze,ve.names[ze],`${ve.ret==="bool"?"bool":st(ve.ret)} string.${Y}(string ${ve.names[ze]})`))}),ve.numeric&&se&&!Jt(se))return a(`'${Y}' on a List<${se}>`,g),"error";let Tt=ve.ret;return typeof Tt=="function"&&(Tt=Tt(_.map(Ge))),Tt==="T"&&(Tt=se),g.builtin.kind==="static"&&(Y==="Max"||Y==="Min"||Y==="Abs"||Y==="Clamp")&&g.args.forEach((Ze,ze)=>{(_[ze]==="char"||Tt==="double"&&_[ze]!=="double")&&(Ze.to=Tt)}),Tt}function ln(g){return g.nameTok?g.nameTok:g}x("block"),m.fn=c;let cn=e.body;X(cn,!1),k();for(let g of r)g.isParam||g.iter||g.read||(g.assigns===0?s("CS0168",`The variable '${g.name}' is declared but never used`,g):g.assigns===g.constAssigns&&s("CS0219",`The variable '${g.name}' is assigned but its value is never used`,g));for(let g of d)g.used||s("CS8321",`The local function '${g.name}' is declared but never used`,g);return c.vars=r,{diags:t,top:c}}var Ee=class extends Error{constructor(t,n){super(n),this.type=t}},vn=class extends Error{},si=class extends Error{},ts=Symbol("unset"),$s=1,Ls=2,oa=class{constructor(t,n=[]){this.t=t,this.a=n}};function ai(e){if(Number.isNaN(e))return"NaN";if(e===1/0)return"\u221E";if(e===-1/0)return"-\u221E";if(e===0)return Object.is(e,-0)?"-0":"0";let t=e.toExponential(),n=/^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(t),s=n[1],a=n[2]+(n[3]||""),i=Number(n[4]);if(i>=17||i<-4){let o=a.length>1?a[0]+"."+a.slice(1):a,r=Math.abs(i)<10?"0"+Math.abs(i):String(Math.abs(i));return`${s}${o}E${i<0?"-":"+"}${r}`}return i<0?s+"0."+"0".repeat(-i-1)+a:a.length<=i+1?s+a+"0".repeat(i+1-a.length):s+a.slice(0,i+1)+"."+a.slice(i+1)}function qt(e,t){if(e==null||e===ts)return"";switch(t=Ge(t),t){case"int":return String(e);case"double":return ai(e);case"bool":return e?"True":"False";case"char":case"string":return e}return e instanceof oa?ei(e.t):typeof e=="number"?Number.isInteger(e)?String(e):ai(e):typeof e=="boolean"?e?"True":"False":String(e)}function ni(e){let[t,n]=e.split("."),s=t.startsWith("-"),i=(s?t.slice(1):t).replace(/\B(?=(\d{3})+(?!\d))/g,",");return(s?"-":"")+i+(n!==void 0?"."+n:"")}function W0(e,t){let n=new DataView(new ArrayBuffer(8));n.setFloat64(0,e);let s=n.getUint32(0),a=n.getUint32(4),i=s>>>20&2047,o=BigInt(s&1048575)<<32n|BigInt(a),r;if(i===0?r=-1074:(o|=1n<<52n,r=i-1075),r>=0)return!1;let d=o*10n**BigInt(t)*2n,c=1n<<BigInt(-r);return d%c!==0n?!1:d/c%2n===1n}function ia(e,t){let n=Math.abs(e),s=n.toFixed(t),a=10**t,i=n*a;if(Number.isFinite(i)&&i<9e15&&Math.abs(i%1-.5)<1e-6&&W0(n,t)){let o=Math.floor(i),r=o%2===0?o:o+1,d=String(r).padStart(t+1,"0");s=t?d.slice(0,-t)+"."+d.slice(-t):d}return(e<0||Object.is(e,-0)?"-":"")+s}function zc(e,t,n){t=Ge(t);let s=/^([FfNnDdEePpXxCcGg])(\d*)$/.exec(n||"");if(!s){if(n&&/^[0#.,]+$/.test(n)){let r=n.includes(".")?n.split(".")[1].length:0,d=t==="char"?e.charCodeAt(0):e,c=ia(d,r);return n.includes(",")&&(c=ni(c)),c}return qt(e,t)}let a=s[1].toUpperCase(),i=s[2]===""?null:Number(s[2]),o=typeof e=="number"?e:t==="char"?e.charCodeAt(0):e;switch(a){case"F":return ia(o,i??2);case"N":{let r=ia(o,i??2);return ni(r)}case"D":{if(t!=="int")throw new Ee("FormatException","Format specifier was invalid.");let r=String(Math.abs(o)).padStart(i??0,"0");return(o<0?"-":"")+r}case"P":{let r=ia(o*100,i??2);return ni(r)+" %"}case"C":{let r=ia(Math.abs(o),i??2);return r="$"+ni(r),o<0?"-"+r:r}case"X":{if(t!=="int")throw new Ee("FormatException","Format specifier was invalid.");let r=(o>>>0).toString(16);return(s[1]==="X"?r.toUpperCase():r).padStart(i??0,"0")}case"E":{let r=o.toExponential(i??6),[d,c]=r.split("e"),u=Number(c);return`${d}${s[1]}${u<0?"-":"+"}${String(Math.abs(u)).padStart(3,"0")}`}case"G":return qt(e,t)}return qt(e,t)}function kn(e,t){if(e===ts||e===void 0)return{value:"(no value yet)"};if(t=Ge(t),e===null)return{value:"null"};if(e instanceof oa){let n=Ot(e.t);return{value:`Count = ${e.a.length}`,items:e.a.map(s=>kn(s,n).value)}}switch(t){case"string":return{value:JSON.stringify(e)};case"char":return{value:`'${e}'`};case"bool":return{value:e?"true":"false"};case"double":return{value:ai(e)};default:return{value:String(e)}}}function N0(e,t){if(t===0)throw new Ee("DivideByZeroException","Attempted to divide by zero.");if(e===-2147483648&&t===-1)throw new Ee("OverflowException","Arithmetic operation resulted in an overflow.");return e/t|0}function R0(e,t){if(t===0)throw new Ee("DivideByZeroException","Attempted to divide by zero.");return t===-1?0:e%t}function jc(e){return Number.isNaN(e)?0:e>=2147483647?2147483647:e<=-2147483648?-2147483648:Math.trunc(e)}function Ts(e,t,n){if(t=Ge(t),n=Ge(n),t===n||e===null)return e;if(t==="char"){let s=e.charCodeAt(0);return n==="char"?e:s}if(n==="char"){let s=t==="double"?jc(e):e;return String.fromCharCode((s%65536+65536)%65536)}return n==="int"&&t==="double"?jc(e):e}function Ho(e){let t=Math.round(e);return Math.abs(e%1)===.5?2*Math.round(e/2):t}function Yc(e){if(e==null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 's')");let t=/^[\s]*([+-]?)(\d+)[\s]*$/.exec(e);if(!t)throw new Ee("FormatException",`The input string '${e}' was not in a correct format.`);let n=Number(t[1]+t[2].replace(/^0+(?=\d)/,""));if(n>2147483647||n<-2147483648)throw new Ee("OverflowException","Value was either too large or too small for an Int32.");return n}function Vc(e){if(e==null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 's')");let t=e.trim();if(/^[+-]?(∞|Infinity)$/i.test(t))return t.startsWith("-")?-1/0:1/0;if(/^NaN$/i.test(t))return NaN;if(!/^[+-]?(\d{1,3}(,\d{3})+|\d+)?(\.\d*)?([eE][+-]?\d+)?$/.test(t)||!/\d/.test(t))throw new Ee("FormatException",`The input string '${e}' was not in a correct format.`);return Number(t.replace(/,/g,""))}var Fo=()=>new Ee("ArgumentOutOfRangeException","Index was out of range. Must be non-negative and less than the size of the collection. (Parameter 'index')");function Gc(e,t){if(e===null)throw es();if(t<0||t>=e.a.length)throw Fo();return e.a[t]}function O0(e,t){if(e===null)throw es();if(t<0||t>=e.length)throw new Ee("IndexOutOfRangeException","Index was outside the bounds of the array.");return e[t]}var es=()=>new Ee("NullReferenceException","Object reference not set to an instance of an object.");function Bo(e,t){return e===t}function H0(e,t){return e.localeCompare(t,"en-US")}function Xc(e,t){let n=new Map,s=new Map;function a(S,X,j){for(let N of S)L(N);function L(N){if(N)switch(N.k){case"Func":j.push(N);break;case"Block":N.body.forEach(L);break;case"If":L(N.then),L(N.else);break;case"While":case"Do":case"Foreach":L(N.body);break;case"For":L(N.body);break}}return j}function i(S,X){let j=X.depth-S.fn.depth,L=S.slot;return j===0?N=>N.s[L]:j===1?N=>N.p.s[L]:N=>{let v=N;for(let A=0;A<j;A++)v=v.p;return v.s[L]}}function o(S,X){let j=X.depth-S.fn.depth;return j===0?L=>L:L=>{let N=L;for(let v=0;v<j;v++)N=N.p;return N}}function r(S,X){let j=d(S,X);if(S.cv!==void 0&&S.k!=="Assign"&&S.k!=="IncDec"&&S.k!=="Call"){let L=S.cv;j=()=>L}if(S.to&&Ge(S.to)!==Ge(S.t)){let L=j,N=S.t,v=S.to;j=(A,I)=>Ts(L(A,I),N,v)}return j}function d(S,X){switch(S.k){case"Lit":{let j=S.value;return()=>j}case"Interp":{let j=S.parts.map(L=>{if(L.text!==void 0){let M=L.text;return()=>M}let N=r(L.expr,X),v=L.expr.t,A=L.fmt,I=L.align?Number(L.align):0;return(M,O)=>{let ee=A?zc(N(M,O),v,A):qt(N(M,O),v);return I>0?ee=ee.padStart(I):I<0&&(ee=ee.padEnd(-I)),ee}});return(L,N)=>{let v="";for(let A of j)v+=A(L,N);return v}}case"Name":return S.sym.kind==="func"?()=>null:i(S.sym,X);case"Member":{if(S.static){let L=S.cv;if(L!==void 0)return()=>L;let v={MaxValue:S.static==="double"||S.static==="Double"?Number.MAX_VALUE:2147483647,MinValue:S.static==="double"||S.static==="Double"?-Number.MAX_VALUE:-2147483648,NaN:NaN,PositiveInfinity:1/0,NegativeInfinity:-1/0}[S.name];return()=>v}let j=r(S.obj,X);if(S.name==="Count")return(L,N)=>{let v=j(L,N);if(v===null)throw es();return v.a.length};if(S.name==="Length")return(L,N)=>{let v=j(L,N);if(v===null)throw es();return v.length};throw new Error("member "+S.name)}case"Index":{let j=r(S.obj,X),L=r(S.index,X);return S.idx==="list"?(N,v)=>{let A=j(N,v);return Gc(A,L(N,v))}:(N,v)=>{let A=j(N,v);return O0(A,L(N,v))}}case"Unary":{let j=r(S.operand,X);return S.op==="!"?(L,N)=>!j(L,N):S.op==="~"?(L,N)=>~j(L,N):S.op==="+"?j:S.t==="int"?(L,N)=>-j(L,N)|0:(L,N)=>-j(L,N)}case"Cast":{let j=r(S.operand,X),L=S.from,N=S.t;return(v,A)=>Ts(j(v,A),L,N)}case"Binary":return u(S,X);case"Cond":{let j=r(S.test,X),L=r(S.a,X),N=r(S.b,X);return(v,A)=>j(v,A)?L(v,A):N(v,A)}case"Assign":return l(S,X);case"IncDec":return p(S,X);case"Call":return w(S,X);case"New":{let j=S.listType,L=(S.init||[]).map(A=>r(A,X)),N=S.copyFrom?r(S.args[0],X):null,v=S.capacity?r(S.args[0],X):null;return(A,I)=>{let M=[];if(N){let O=N(A,I);if(O===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'collection')");M=O.a.slice()}if(v&&v(A,I)<0)throw new Ee("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'capacity')");for(let O of L)M.push(O(A,I));return new oa(j,M)}}}throw new Error("cannot compile "+S.k)}function c(S,X,j){if(X==="string")return null;switch(S){case"+":return X==="int"?(L,N)=>L+N|0:(L,N)=>L+N;case"-":return X==="int"?(L,N)=>L-N|0:(L,N)=>L-N;case"*":return X==="int"?(L,N)=>Math.imul(L,N):(L,N)=>L*N;case"/":return X==="int"?N0:(L,N)=>L/N;case"%":return X==="int"?R0:(L,N)=>L%N;case"<":return(L,N)=>L<N;case">":return(L,N)=>L>N;case"<=":return(L,N)=>L<=N;case">=":return(L,N)=>L>=N;case"==":return(L,N)=>L===N||(j==="double"&&L!==L&&N!==N?!1:L===N);case"!=":return(L,N)=>L!==N;case"&":return X==="bool"?(L,N)=>L&&N:(L,N)=>L&N;case"|":return X==="bool"?(L,N)=>L||N:(L,N)=>L|N;case"^":return X==="bool"?(L,N)=>L!==N:(L,N)=>L^N;case"<<":return(L,N)=>L<<(N&31);case">>":return(L,N)=>L>>(N&31)}throw new Error("op "+S)}function u(S,X){let j=r(S.left,X),L=r(S.right,X);if(S.op==="&&")return(A,I)=>j(A,I)&&L(A,I);if(S.op==="||")return(A,I)=>j(A,I)||L(A,I);if(S.concat){let A=S.left.to||S.left.t,I=S.right.to||S.right.t;return(M,O)=>qt(j(M,O),A)+qt(L(M,O),I)}let N=S.left.to||S.left.t,v=c(S.op,S.t,N);return(A,I)=>v(j(A,I),L(A,I))}function m(S,X){if(S.k==="Name"){let j=S.sym,L=j.slot,N=o(j,X);return{prep:v=>N(v),get:v=>v.s[L],set:(v,A)=>{v.s[L]=A}}}if(S.k==="Index"){let j=r(S.obj,X),L=r(S.index,X);return{prep:(N,v)=>{let A=j(N,v),I=L(N,v);if(A===null)throw es();return[A,I]},get:([N,v])=>Gc(N,v),set:([N,v],A)=>{if(v<0||v>=N.a.length)throw Fo();N.a[v]=A}}}throw new Error("place "+S.k)}function l(S,X){let j=m(S.target,X),L=r(S.value,X);if(S.op==="=")return S.target.k==="Index"?(O,ee)=>{let te=j.prep(O,ee),$=L(O,ee);return j.set(te,$),$}:(O,ee)=>{let te=j.prep(O,ee),$=L(O,ee);return j.set(te,$),$};let N=S.target.t,v=S.opType,A=S.target.to||N,I=S.value.to||S.value.t,M;return v==="string"?M=(O,ee)=>qt(O,A)+qt(ee,I):M=c(S.bop,v,A),(O,ee)=>{let te=j.prep(O,ee),$=Ts(j.get(te),N,v==="string"?N:v),Z=Ts(M($,L(O,ee)),v,N);return j.set(te,Z),Z}}function p(S,X){let j=m(S.operand,X),L=S.operand.t,N=S.op==="++"?1:-1,v=L==="int"?A=>A+N|0:L==="char"?A=>String.fromCharCode((A.charCodeAt(0)+N+65536)%65536):A=>A+N;return S.prefix?(A,I)=>{let M=j.prep(A,I),O=v(j.get(M));return j.set(M,O),O}:(A,I)=>{let M=j.prep(A,I),O=j.get(M);return j.set(M,v(O)),O}}function w(S,X){let j=S.args.map(v=>r(v,X));if(S.user)return x(S,X,j);let L=S.builtin;if(L.kind==="static")return k(S,L,j);let N=r(S.callee.obj,X);return T(S,L,N,j)}function x(S,X,j){let L=S.user,N=i(L,X),v=()=>L.node.fn,A=M=>e.src.slice(M.start,M.end),I=S.args.map(A);return(M,O)=>{let ee=N(M),te=j.map(ne=>ne(M,O)),$=O.line,Z=y(ee,te,O,I);return O.line=$,Z}}function k(S,X,j){let L=S.args.map(v=>v.to||v.t),N=X.type;switch(N==="String"?"string":N==="Int32"?"int":N==="Double"?"double":N==="Char"?"char":N){case"Console":switch(X.name){case"WriteLine":return j.length?(v,A)=>{A.write(qt(j[0](v,A),L[0])+`
`)}:(v,A)=>{A.write(`
`)};case"Write":return(v,A)=>{A.write(qt(j[0](v,A),L[0]))};case"ReadLine":return(v,A)=>A.readLine();case"Clear":return()=>{}}break;case"Math":{let v=j;switch(X.name){case"Max":return(A,I)=>{let M=v[0](A,I),O=v[1](A,I);return Number.isNaN(M)||Number.isNaN(O)?NaN:Math.max(M,O)};case"Min":return(A,I)=>{let M=v[0](A,I),O=v[1](A,I);return Number.isNaN(M)||Number.isNaN(O)?NaN:Math.min(M,O)};case"Abs":return S.t==="int"?(A,I)=>{let M=v[0](A,I);if(M===-2147483648)throw new Ee("OverflowException","Negating the minimum value of a twos complement number is invalid.");return Math.abs(M)}:(A,I)=>Math.abs(v[0](A,I));case"Sqrt":return(A,I)=>Math.sqrt(v[0](A,I));case"Pow":return(A,I)=>Math.pow(v[0](A,I),v[1](A,I));case"Round":return v.length===2?(A,I)=>{let M=v[0](A,I),O=v[1](A,I);if(O<0||O>15)throw new Ee("ArgumentOutOfRangeException","Rounding digits must be between 0 and 15, inclusive. (Parameter 'digits')");let ee=10**O;return Ho(M*ee)/ee}:(A,I)=>Ho(v[0](A,I));case"Floor":return(A,I)=>Math.floor(v[0](A,I));case"Ceiling":return(A,I)=>Math.ceil(v[0](A,I));case"Clamp":return(A,I)=>{let M=v[0](A,I),O=v[1](A,I),ee=v[2](A,I);if(O>ee)throw new Ee("ArgumentException",`'${qt(O,S.t)}' cannot be greater than ${qt(ee,S.t)}.`);return Math.min(Math.max(M,O),ee)};case"Sign":return(A,I)=>{let M=v[0](A,I);if(Number.isNaN(M))throw new Ee("ArithmeticException","Function does not accept floating point Not-a-Number values.");return Math.sign(M)|0}}break}case"int":if(X.name==="Parse")return(v,A)=>Yc(j[0](v,A));break;case"double":if(X.name==="Parse")return(v,A)=>Vc(j[0](v,A));break;case"string":switch(X.name){case"Join":{let v=S.args[1].t;return(A,I)=>{let M=j[0](A,I)??"",O=j[1](A,I);if(O===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'values')");return O.a.map(ee=>qt(ee,Ot(v))).join(M)}}case"IsNullOrEmpty":return(v,A)=>{let I=j[0](v,A);return I===null||I===""};case"IsNullOrWhiteSpace":return(v,A)=>{let I=j[0](v,A);return I===null||I.trim()===""}}break;case"char":{let v={IsDigit:A=>/[0-9]/.test(A),IsLetter:A=>/\p{L}/u.test(A),IsLetterOrDigit:A=>/[\p{L}\p{Nd}]/u.test(A),IsUpper:A=>/\p{Lu}/u.test(A),IsLower:A=>/\p{Ll}/u.test(A),IsWhiteSpace:A=>/\s/.test(A),ToUpper:A=>A.toUpperCase(),ToLower:A=>A.toLowerCase()}[X.name];return(A,I)=>v(j[0](A,I))}case"Convert":{let v=L[0];if(X.name==="ToInt32")return(A,I)=>{let M=j[0](A,I);if(v==="string"||v==="string?")return M===null?0:Yc(M);if(v==="double"){if(Number.isNaN(M)||M>=21474836475e-1||M<-21474836485e-1)throw new Ee("OverflowException","Value was either too large or too small for an Int32.");return Ho(M)}return v==="char"?M.charCodeAt(0):v==="bool"?M?1:0:M};if(X.name==="ToDouble")return(A,I)=>{let M=j[0](A,I);if(v==="string"||v==="string?")return M===null?0:Vc(M);if(v==="char")throw new Ee("InvalidCastException","Invalid cast from 'Char' to 'Double'.");return v==="bool"?M?1:0:M};if(X.name==="ToString")return(A,I)=>qt(j[0](A,I),v);break}}throw new Error(`static ${N}.${X.name}`)}function T(S,X,j,L){let N=X.name,v=X.recvType;if(X.recv==="string"){let A=(M,O)=>{let ee=j(M,O);if(ee===null)throw es();return ee},I=S.args.map(M=>M.to||M.t);switch(N){case"ToUpper":return(M,O)=>A(M,O).toUpperCase();case"ToLower":return(M,O)=>A(M,O).toLowerCase();case"Trim":return(M,O)=>A(M,O).trim();case"TrimStart":return(M,O)=>A(M,O).trimStart();case"TrimEnd":return(M,O)=>A(M,O).trimEnd();case"Contains":return(M,O)=>{let ee=A(M,O),te=L[0](M,O);if(te===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'value')");return ee.includes(te)};case"StartsWith":return(M,O)=>{let ee=A(M,O),te=L[0](M,O);if(te===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'value')");return ee.startsWith(te)};case"EndsWith":return(M,O)=>{let ee=A(M,O),te=L[0](M,O);if(te===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'value')");return ee.endsWith(te)};case"IndexOf":return(M,O)=>A(M,O).indexOf(L[0](M,O));case"LastIndexOf":return(M,O)=>A(M,O).lastIndexOf(L[0](M,O));case"Substring":return L.length===1?(M,O)=>{let ee=A(M,O),te=L[0](M,O);if(te<0)throw new Ee("ArgumentOutOfRangeException","StartIndex cannot be less than zero. (Parameter 'startIndex')");if(te>ee.length)throw new Ee("ArgumentOutOfRangeException","startIndex cannot be larger than length of string. (Parameter 'startIndex')");return ee.slice(te)}:(M,O)=>{let ee=A(M,O),te=L[0](M,O),$=L[1](M,O);if(te<0)throw new Ee("ArgumentOutOfRangeException","StartIndex cannot be less than zero. (Parameter 'startIndex')");if(te>ee.length)throw new Ee("ArgumentOutOfRangeException","startIndex cannot be larger than length of string. (Parameter 'startIndex')");if($<0)throw new Ee("ArgumentOutOfRangeException","Length cannot be less than zero. (Parameter 'length')");if(te+$>ee.length)throw new Ee("ArgumentOutOfRangeException","Index and length must refer to a location within the string. (Parameter 'length')");return ee.substr(te,$)};case"Replace":return(M,O)=>{let ee=A(M,O),te=L[0](M,O),$=L[1](M,O);if(te===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'oldValue')");if(te==="")throw new Ee("ArgumentException","The value cannot be an empty string. (Parameter 'oldValue')");return ee.split(te).join($??"")};case"PadLeft":return(M,O)=>{let ee=A(M,O),te=L[0](M,O),$=L[1]?L[1](M,O):" ";if(te<0)throw new Ee("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'totalWidth')");return ee.padStart(te,$)};case"PadRight":return(M,O)=>{let ee=A(M,O),te=L[0](M,O),$=L[1]?L[1](M,O):" ";if(te<0)throw new Ee("ArgumentOutOfRangeException","Non-negative number required. (Parameter 'totalWidth')");return ee.padEnd(te,$)};case"Equals":return(M,O)=>A(M,O)===L[0](M,O);case"ToString":return(M,O)=>A(M,O);case"Count":return(M,O)=>{let ee=j(M,O);if(ee===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'source')");return ee.length}}}if(X.recv==="list"){let A=Ot(v),I=(M,O)=>{let ee=j(M,O);if(ee===null)throw es();return ee};switch(N){case"Add":return(M,O)=>{I(M,O).a.push(L[0](M,O))};case"AddRange":return(M,O)=>{let ee=I(M,O),te=L[0](M,O);if(te===null)throw new Ee("ArgumentNullException","Value cannot be null. (Parameter 'collection')");ee.a.push(...te.a.slice())};case"Insert":return(M,O)=>{let ee=I(M,O),te=L[0](M,O),$=L[1](M,O);if(te<0||te>ee.a.length)throw new Ee("ArgumentOutOfRangeException","Index must be within the bounds of the List. (Parameter 'index')");ee.a.splice(te,0,$)};case"Remove":return(M,O)=>{let ee=I(M,O),te=L[0](M,O),$=ee.a.findIndex(Z=>Bo(Z,te));return $<0?!1:(ee.a.splice($,1),!0)};case"RemoveAt":return(M,O)=>{let ee=I(M,O),te=L[0](M,O);if(te<0||te>=ee.a.length)throw Fo();ee.a.splice(te,1)};case"Contains":return(M,O)=>{let ee=I(M,O),te=L[0](M,O);return ee.a.some($=>Bo($,te))};case"IndexOf":return(M,O)=>{let ee=I(M,O),te=L[0](M,O);return ee.a.findIndex($=>Bo($,te))};case"Clear":return(M,O)=>{I(M,O).a.length=0};case"Reverse":return(M,O)=>{I(M,O).a.reverse()};case"Sort":return(M,O)=>{let ee=I(M,O);if(Ct(A))throw new Ee("InvalidOperationException","Failed to compare two elements in the array.");ee.a.sort((te,$)=>A==="string"?te===null?$===null?0:-1:$===null?1:H0(te,$):te<$?-1:te>$?1:0)};case"ToString":return(M,O)=>ei(I(M,O).t);case"Count":return(M,O)=>I(M,O).a.length;case"Sum":return(M,O)=>{let ee=I(M,O).a,te=0;for(let $ of ee)te=A==="int"?(()=>{let Z=te+$;if(Z>2147483647||Z<-2147483648)throw new Ee("OverflowException","Arithmetic operation resulted in an overflow.");return Z})():te+$;return te};case"Max":case"Min":return(M,O)=>{let ee=I(M,O).a;if(!ee.length)throw new Ee("InvalidOperationException","Sequence contains no elements");return ee.reduce((te,$)=>N==="Max"?$>te?$:te:$<te?$:te)};case"Average":return(M,O)=>{let ee=I(M,O).a;if(!ee.length)throw new Ee("InvalidOperationException","Sequence contains no elements");return ee.reduce((te,$)=>te+$,0)/ee.length}}}if(X.recv==="value"){if(N==="ToString"){let A=v;return L.length?(I,M)=>zc(j(I,M),A,L[0](I,M)):(I,M)=>qt(j(I,M),A)}if(N==="Equals")return(A,I)=>j(A,I)===L[0](A,I)}throw new Error(`instance ${X.recv}.${N}`)}function y(S,X,j,L){let N=S.node,v=N.fn;if(++j.depth>2e3)throw new Ee("StackOverflow","Stack overflow.");let A={s:new Array(v.slots).fill(ts),p:S.env,fn:v,line:N.line,cur:null};v.params.forEach((M,O)=>{A.s[M.slot]=X[O]});for(let M of s.get(v))A.s[M.sym.slot]={node:M,env:A};if(j.stack.push(A),j.debug){let M=v.params.length?v.params.map((O,ee)=>{let te=kn(X[ee],O.type),$=L&&L[ee];return te.items?`${O.name} is ${$&&$!==O.name&&/^\w+$/.test($)?`the list ${$}`:"a list"}, with ${te.items.length} item${te.items.length===1?"":"s"}`:`${O.name} is ${te.value}${$&&$!==O.name&&!/^[-\d"']/.test($)&&$!==te.value?` (from ${$})`:""}`}).join(", "):"";j.pause(N.line,`${N.name} starts.${M?" "+M+".":""}`,A,{vis:v.params})}let I;try{let M=n.get(N)(A,j);M&&typeof M=="object"&&(I=M.v)}finally{j.stack.pop(),j.depth--}return j.debug&&j.events.push({kind:"return",name:N.name,value:v.ret==="void"?null:kn(I,v.ret).value,void:v.ret==="void"}),I}function W(S,X){let j=S.line,L=P(S,X);return S.k==="Block"||S.k==="Func"||S.k==="Empty"?L:(N,v)=>{if(++v.steps>v.maxSteps)throw new vn;return v.line=j,N.cur=S,L(N,v)}}function z(S){return e.src.slice(S.start,S.end).replace(/\s+/g," ")}function P(S,X){switch(S.k){case"Block":{let j=S.body.map(N=>W(N,X)).filter(Boolean),L=j.length;return(N,v)=>{for(let A=0;A<L;A++){let I=j[A](N,v);if(I)return I}return 0}}case"Empty":return()=>0;case"Func":return n.set(S,R(S)),()=>0;case"VarDecl":{let j=S.decls.map(L=>({slot:L.sym.slot,init:L.init?r(L.init,X):null,sym:L.sym}));return(L,N)=>{let v=N.debug?N.before(L):null;for(let A of j)L.s[A.slot]=A.init?A.init(L,N):ts;return N.debug&&N.after(S,L,v),0}}case"ExprStmt":{let j=r(S.expr,X);return(L,N)=>{let v=N.debug?N.before(L):null;return j(L,N),N.debug&&N.after(S,L,v),0}}case"If":{let j=r(S.cond,X),L=W(S.then,X),N=S.else?W(S.else,X):null,v=z(S.cond);return(A,I)=>{let M=j(A,I);return I.debug&&I.test(S,A,`The test ${v} is ${M?"true":"false"}, so ${M?"the if body runs":N?"the else part runs":"the body is skipped"}.`),M?L(A,I):N?N(A,I):0}}case"While":{let j=r(S.cond,X),L=W(S.body,X),N=z(S.cond);return(v,A)=>{for(;;){if(++A.steps>A.maxSteps)throw new vn;A.line=S.line;let I=j(v,A);if(A.debug&&A.test(S,v,`The test ${N} is ${I?"true, so the loop body runs":"false, so the loop ends"}.`),!I)return 0;let M=L(v,A);if(M===$s)return 0;if(M&&M!==Ls)return M}}}case"Do":{let j=r(S.cond,X),L=W(S.body,X),N=z(S.cond);return(v,A)=>{for(;;){let I=L(v,A);if(I===$s)return 0;if(I&&I!==Ls)return I;if(++A.steps>A.maxSteps)throw new vn;let M=j(v,A);if(A.debug&&A.test(S,v,`The test ${N} is ${M?"true, so the loop runs again":"false, so the loop ends"}.`,S.cond.line),!M)return 0}}}case"For":{let j=S.init.flatMap(O=>O.k==="VarDecl"?O.decls.map(ee=>{let te=ee.sym.slot,$=ee.init?r(ee.init,X):null;return(Z,ne)=>{Z.s[te]=$?$(Z,ne):ts}}):[(()=>{let ee=r(O,X);return(te,$)=>{ee(te,$)}})()]),L=S.cond?r(S.cond,X):()=>!0,N=S.update.map(O=>r(O,X)),v=W(S.body,X),A=S.cond?z(S.cond):"",I=S.update.map(z).join(", "),M=S.init.filter(O=>O.k==="VarDecl").flatMap(O=>O.decls.map(ee=>ee.sym));return(O,ee)=>{O.cur=S;let te=ee.debug?ee.before(O):null;for(let $ of j)$(O,ee);for(ee.debug&&ee.after(S,O,te,M.length?`${M.map($=>`${$.name} starts at ${kn(O.s[$.slot],$.type).value}`).join(", ")}.`:null);;){if(++ee.steps>ee.maxSteps)throw new vn;ee.line=S.line,O.cur=S;let $=L(O,ee);if(ee.debug&&S.cond&&ee.test(S,O,`The test ${A} is ${$?"true, so the loop body runs":"false, so the loop ends"}.`),!$)return 0;let Z=v(O,ee);if(Z===$s)return 0;if(Z&&Z!==Ls)return Z;ee.line=S.line,O.cur=S;let ne=ee.debug?ee.before(O):null;for(let Ne of N)Ne(O,ee);ee.debug&&N.length&&ee.after({...S,k:"ForUpdate"},O,ne,null,I)}}}case"Foreach":{let j=r(S.coll,X),L=W(S.body,X),N=S.sym.slot,v=S.sym.type,A=S.conv;return(I,M)=>{let O=j(I,M);if(O===null)throw es();if(typeof O=="string"){for(let $=0;$<O.length;$++){if(++M.steps>M.maxSteps)throw new vn;M.line=S.line,I.cur=S,I.s[N]=A?Ts(O[$],A.from,A.to):O[$],M.debug&&M.test(S,I,`${S.name} is ${kn(I.s[N],v).value}.`);let Z=L(I,M);if(Z===$s)return 0;if(Z&&Z!==Ls)return Z}return M.debug&&M.test(S,I,"No items left, so the loop ends."),0}let ee=O.a,te=ee.length;for(let $=0;;$++){if(ee.length!==te||O.__mod)throw new Ee("InvalidOperationException","Collection was modified; enumeration operation may not execute.");if($>=ee.length)break;if(++M.steps>M.maxSteps)throw new vn;M.line=S.line,I.cur=S,I.s[N]=A?Ts(ee[$],A.from,A.to):ee[$],M.debug&&M.test(S,I,`${S.name} is ${kn(I.s[N],v).value}.`);let Z=L(I,M);if(Z===$s)return 0;if(Z&&Z!==Ls)return Z}return M.debug&&M.test(S,I,"No items left, so the loop ends."),0}}case"Break":return(j,L)=>(L.debug&&L.test(S,j,"break leaves the loop."),$s);case"Continue":return(j,L)=>(L.debug&&L.test(S,j,"continue skips to the next pass of the loop."),Ls);case"Return":{let j=S.expr?r(S.expr,X):null,L=X.isTop,N=X.name,v=X.ret;return(A,I)=>{let M=j?j(A,I):void 0;if(I.debug){let O=I.takeEvents();I.pause(S.line,L?"return ends the program.":j?`${N} returns ${kn(M,v).value}.`:`${N} ends here.`,A,S,O)}return{v:M}}}}throw new Error("statement "+S.k)}function R(S){let X=S.fn;s.set(X,a(S.body.body,X,[]));let j=W(S.body,X);return(L,N)=>{let v=j(L,N);return N.debug&&(!v||typeof v!="object")&&N.pause(S.body.endLine||S.line,`${S.name} ends.`,L,null),v}}return s.set(t,a(e.body,t,[])),{main:e.body.map(S=>({line:S.line,endLine:S.endLine,f:W(S,t),func:S.k==="Func"})),top:t,localFuncsOf:s}}function zo(e,t={}){let{stdin:n="",maxSteps:s=5e6,debug:a=!1,maxPauses:i=3e3,onlyFromLine:o=0,perStatement:r=null,skipBeforeLine:d=0}=t,c=n===null?[]:n.replace(/\r\n/g,`
`).split(`
`);c.length&&c[c.length-1]===""&&n.endsWith(`
`)&&c.pop(),n===""&&(c.length=0);let u="",m=[],l={steps:0,maxSteps:s,line:0,depth:0,debug:a,stack:[],events:[],write(y){if(u+=y,u.length>2e6)throw new Ee("OutputLimit","The program printed more than 2,000,000 characters.");a&&l.events.push({kind:"out",text:y})},readLine(){let y=c.length?c.shift():null;return a&&l.events.push({kind:"in",text:y}),y},takeEvents(){let y=l.events;return l.events=[],y},before(y){return _c(y)},after(y,W,z,P=null,R=null){let U=l.takeEvents(),S=P||F0(y,W,z,U,R);l.pause(y.line,S,W,y,U)},test(y,W,z,P){let R=l.takeEvents();l.pause(P||y.line,z,W,y,R)},pause(y,W,z,P,R=null){if(a){if(m.length>=i)throw new si;m.push({line:y,note:W,stdout:u,frames:Uc(l.stack,z,P),events:R||[]})}}},p={s:new Array(e.top.slots).fill(ts),p:null,fn:e.top,line:1,cur:null};for(let y of e.localFuncsOf.get(e.top))p.s[y.sym.slot]={node:y,env:p};l.stack.push(p);let w=null,x=!1,k=!1,T=[];try{for(let y of e.main){if(d&&y.line<d&&!y.func||o&&!d&&y.line<o&&!y.func)continue;if(r&&y.line>=o){let z=u.length;try{y.f(p,l),T.push({out:u.slice(z),exception:null})}catch(P){if(P instanceof Ee)T.push({out:u.slice(z),exception:{type:P.type,message:P.message,line:l.line}});else if(P instanceof vn)T.push({out:u.slice(z),exception:{type:"StepLimit",message:"too many steps"}}),l.steps=0;else throw P;l.stack.length=1,l.depth=0}continue}let W=y.f(p,l);if(W&&typeof W=="object")break}a&&l.pause(B0(e),"The program ends.",p,null,l.takeEvents())}catch(y){if(y instanceof Ee){if(w={type:y.type,message:y.message,line:l.line},a)try{m.push({line:l.line,note:`The program stops: ${y.type}.`,stdout:u,frames:Uc(l.stack,l.stack[l.stack.length-1],null),events:l.takeEvents(),exception:w})}catch{}}else if(y instanceof vn)x=!0;else if(y instanceof si)k=!0;else if(y instanceof RangeError&&/call stack/i.test(y.message))w={type:"StackOverflow",message:"Stack overflow.",line:l.line};else throw y}return{stdout:u,exception:w,limit:x,pauseLimit:k,steps:l.steps,pauses:m,tests:T}}function B0(e){let t=e.main.filter(n=>!n.func);return t.length?t[t.length-1].endLine||t[t.length-1].line:1}function _c(e){let t=e.cur,n=t&&(t.visLoop||t.visAfter||t.vis)||[],s=new Map;for(let a of n)s.set(a.name,kn(e.s[a.slot],a.type));return s}function Uc(e,t,n){return e.map(s=>{let a=s===t&&n?n:s.cur,i=(a&&(a.visLoop||a.visAfter||a.vis)||[]).filter(o=>s.s[o.slot]!==ts||o.isParam).map(o=>({name:o.name,type:st(o.type),...kn(s.s[o.slot],o.type)}));return{name:s.fn.isTop?"Program":s.fn.name,vars:i}})}function F0(e,t,n,s,a){let i=_c(t),o=[],r=s.filter(l=>l.kind==="return");for(let l of r)o.push(l.void?`${l.name} finished.`:`${l.name} returned ${l.value}.`);let d=e.vis||[],c=e.k==="VarDecl"?new Set(e.decls.map(l=>l.name)):new Set;if(e.k==="VarDecl")for(let l of e.decls){let p=l.sym,w=kn(t.s[p.slot],p.type);t.s[p.slot]===ts?o.push(`Makes ${p.name}, with no value yet.`):o.push(w.items?`Makes ${p.name}, a list with ${w.items.length} item${w.items.length===1?"":"s"}.`:`Makes ${p.name} and stores ${w.value}.`)}for(let[l,p]of i){if(c.has(l))continue;let w=n.get(l);if(!w||w.value!==p.value||JSON.stringify(w.items)!==JSON.stringify(p.items))if(p.items){let x=w&&w.items?w.items.length:0;p.items.length>x?o.push(`${l} now has ${p.items.length} item${p.items.length===1?"":"s"}; the new one is ${p.items[p.items.length-1]}.`.replace(";",",")):p.items.length<x?o.push(`${l} now has ${p.items.length} item${p.items.length===1?"":"s"}.`):o.push(`An item in ${l} changed.`)}else w?o.push(`${l} is now ${p.value}.`):o.push(`${l} is ${p.value}.`)}let u=s.filter(l=>l.kind==="out").map(l=>l.text).join("");if(u){let l=u.replace(/\n$/,"").split(`
`);o.push(l.length===1?l[0]===""?"Prints an empty line.":`Prints ${JSON.stringify(l[0])}.`:`Prints ${l.length} lines.`)}let m=s.filter(l=>l.kind==="in");for(let l of m)o.unshift(l.text===null?"Console.ReadLine() finds no more input and gives back null.":`Console.ReadLine() reads ${JSON.stringify(l.text)}.`);return e.k==="ForUpdate"&&!o.length&&o.push(`Runs ${a}.`),o.length||o.push("Runs this line."),o.join(" ")}function z0(e){let t=n=>n.severity==="error"?0:1;return e.slice().sort((n,s)=>t(n)-t(s)||n.line-s.line||n.col-s.col)}function Kc(e){let t;try{t=ds(e)}catch(o){if(o instanceof pt)return{ok:!1,diagnostics:[{severity:o.severity,code:o.code,message:o.message,line:o.line,col:o.col}]};throw o}let{diags:n,top:s}=Fc(t),a=z0(n);if(a.some(o=>o.severity==="error"))return{ok:!1,diagnostics:a};let i=Xc(t,s);return{ok:!0,diagnostics:a,compiled:i,prog:t}}function jo(e,t={}){let n=Kc(e);if(!n.ok)return{ok:!1,diagnostics:n.diagnostics};let s=zo(n.compiled,t);return{ok:!0,diagnostics:n.diagnostics,...s}}function Qc(e,t={}){return jo(e,{...t,debug:!0})}function Zc(e,t,n,s={}){let a=e+`
`+(t||"")+`
`,i=a.split(`
`).length,o=a+n.map(m=>`Console.WriteLine(${m});`).join(`
`),r=Kc(o),d=e.split(`
`).length,c=m=>m.line<=d?"code":m.line<i?"given":"test";if(!r.ok)return{ok:!1,diagnostics:r.diagnostics.map(m=>({...m,where:c(m),test:m.line>=i?m.line-i:null}))};let u=zo(r.compiled,{...s,skipBeforeLine:d+1,onlyFromLine:i,perStatement:!0});return u.exception?{ok:!0,diagnostics:[],results:n.map(()=>({printed:"",exception:u.exception}))}:{ok:!0,diagnostics:r.diagnostics.filter(m=>c(m)==="code"),results:u.tests.map(m=>({printed:m.out.replace(/\n$/,""),exception:m.exception}))}}function ii(e){return`Program.cs(${e.line},${e.col}): ${e.severity} ${e.code}: ${e.message}`}function Yo(e){return e?e.type==="StackOverflow"?`Stack overflow.
   (the function keeps calling itself; line ${e.line})`:`Unhandled exception. System.${e.type}: ${e.message}
   at Program.cs:line ${e.line}`:""}var ce=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function hs(e){let t=/(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*"?)|('(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|do|break|continue|new|true|false|var|double|char|in|null|const|static)\b|\b(List|Console|Math)\b/g,n="",s=0,a;for(;a=t.exec(e);){n+=ce(e.slice(s,a.index));let i=a[1]?"co":a[2]||a[3]?"st":a[4]?"nu":a[5]?"kw":"ty";n+=`<span class="${i}">${ce(a[0])}</span>`,s=t.lastIndex}return n+ce(e.slice(s))}var j0=0;function ra(e,{code:t="",label:n="Code",onChange:s=null,minLines:a=3}={}){let i="ed"+ ++j0+"-"+Math.random().toString(36).slice(2,6);e.classList.add("ed"),e.innerHTML=`<div class="ed-gutter" aria-hidden="true"></div>
    <div class="ed-main">
      <pre class="ed-hl" aria-hidden="true"><code></code></pre>
      <textarea class="ed-ta" id="${i}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${ce(n)}. Esc, then Tab, to leave the editor."></textarea>
    </div>`;let o=e.querySelector("textarea"),r=e.querySelector(".ed-hl code"),d=e.querySelector(".ed-gutter"),c=e.querySelector(".ed-main"),u={};o.value=t;function m(){let k=o.value,T=k.split(`
`),y=Math.max(T.length,a),W=hs(k+(k.endsWith(`
`)?" ":"")).split(`
`);r.innerHTML=W.map((P,R)=>`<span class="ln${u[R+1]?" "+u[R+1]:""}">${P||" "}</span>`).join(`
`);let z="";for(let P=1;P<=y;P++)z+=`<span class="${u[P]?u[P]:""}">${P}</span>`;d.innerHTML=z,o.rows=y,o.style.height="auto",o.style.height=Math.max(o.scrollHeight,y*l()+p())+"px",c.style.height=o.style.height}let l=()=>parseFloat(getComputedStyle(o).lineHeight)||21,p=()=>{let k=getComputedStyle(o);return parseFloat(k.paddingTop)+parseFloat(k.paddingBottom)+2};o.addEventListener("scroll",()=>{r.parentElement.scrollLeft=o.scrollLeft}),o.addEventListener("input",()=>{u={},m(),s?.(o.value)}),o.addEventListener("keydown",k=>{if(k.key==="Escape"){o.blur();return}let T=o.selectionStart,y=o.selectionEnd,W=o.value;if(k.key==="Tab"){k.preventDefault();let z=W.lastIndexOf(`
`,T-1)+1;if(k.shiftKey){let P=W.indexOf(`
`,y),R=P<0?W.length:P,U=W.slice(z,R).split(`
`).map(S=>S.replace(/^ {1,4}/,"")).join(`
`);x(W.slice(0,z)+U+W.slice(R),z,z+U.length)}else if(T!==y&&W.slice(T,y).includes(`
`)){let P=W.indexOf(`
`,y-1),R=P<0?W.length:P,U=W.slice(z,R).split(`
`).map(S=>"    "+S).join(`
`);x(W.slice(0,z)+U+W.slice(R),z,z+U.length)}else w("    ");return}if(k.key==="Enter"&&!k.shiftKey&&!k.metaKey&&!k.ctrlKey){k.preventDefault();let z=W.lastIndexOf(`
`,T-1)+1,P=W.slice(z,T),R=/^\s*/.exec(P)[0];/\{\s*$/.test(P)&&(R+="    "),w(`
`+R);return}if(k.key==="}"){let z=W.lastIndexOf(`
`,T-1)+1,P=W.slice(z,T);/^ {4,}$/.test(P)&&T===y&&(k.preventDefault(),x(W.slice(0,T-4)+"}"+W.slice(y),T-3,T-3))}});function w(k){let T=o.selectionStart,y=o.selectionEnd;(!document.execCommand||!document.execCommand("insertText",!1,k))&&x(o.value.slice(0,T)+k+o.value.slice(y),T+k.length,T+k.length)}function x(k,T,y){o.value=k,o.setSelectionRange(T,y),u={},m(),s?.(o.value)}return m(),document.fonts?.ready&&document.fonts.ready.then(m),{get value(){return o.value},set value(k){o.value=k,u={},m()},mark(k,T){u=k?{[k]:T}:{},m()},clearMarks(){u={},m()},focusLine(k){let T=o.value.split(`
`),y=0;for(let W=0;W<k-1&&W<T.length;W++)y+=T[W].length+1;o.focus(),o.setSelectionRange(y,y+(T[k-1]||"").length)},textarea:o}}var Vo=e=>(...t)=>{try{return e(...t)}catch(n){return console.error(n),{ok:!1,diagnostics:[{severity:"error",code:"CSP002",message:`The runner on this page could not run this code (${n.message}). Try it in VS Code.`,line:1,col:1}]}}},Jc=Vo(jo),ed=Vo(Qc),Y0=Vo(Zc);var oi=Object.fromEntries(jt.map(e=>[e.id,e])),Es=e=>e.blocks.filter(t=>["mcq","parsons","exercise"].includes(t.type)).map(t=>t.id);function td(e){return jt.filter(t=>(t.skills||[]).includes(e))}var nd=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},Ye=(e,t=document)=>t.querySelector(e),ri=(e,t=document)=>[...t.querySelectorAll(e)];function xn(e){return String(e).split(/(`[^`]*`)/g).map(n=>n.startsWith("`")&&n.endsWith("`")&&n.length>1?`<code>${ce(n.slice(1,-1))}</code>`:ce(n).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,"$1<em>$2</em>")).join("")}function Fn(e){return String(e??"").replace(/\r\n/g,`
`).split(/\n{2,}/).map(n=>{let s=n.split(`
`);return/^###\s/.test(s[0])?`<h4>${xn(s[0].replace(/^###\s+/,""))}</h4>`+(s.length>1?Fn(s.slice(1).join(`
`)):""):/^##\s/.test(s[0])?`<h3>${xn(s[0].replace(/^##\s+/,""))}</h3>`+(s.length>1?Fn(s.slice(1).join(`
`)):""):s.every(a=>/^\s*-\s/.test(a))?`<ul>${s.map(a=>`<li>${xn(a.replace(/^\s*-\s+/,""))}</li>`).join("")}</ul>`:s.every(a=>/^\s*\d+\.\s/.test(a))?`<ol>${s.map(a=>`<li>${xn(a.replace(/^\s*\d+\.\s+/,""))}</li>`).join("")}</ol>`:`<p>${s.map(xn).join("<br>")}</p>`}).join("")}function la(e,{label:t="Output"}={}){let n=(e.diagnostics||[]).filter(i=>i.severity==="error"),s=(e.diagnostics||[]).filter(i=>i.severity==="warning"&&i.code!=="CS8321"),a="";return n.length&&(a+=`<div class="term bad" role="status"><div class="term-h">Build failed</div>${n.map(i=>`<div class="diag err" data-line="${i.line}">${ce(ii(i))}</div>`).join("")}</div>`),s.length&&(a+=`<div class="term warnbox"><div class="term-h">${s.length} warning${s.length>1?"s":""}: the program still builds and runs</div>${s.map(i=>`<div class="diag warn" data-line="${i.line}">${ce(ii(i))}</div>`).join("")}</div>`),e.ok&&(a+=`<div class="term" role="status"><div class="term-h">${ce(t)}</div><pre class="out">${ce(e.stdout)||'<span class="muted">(nothing printed)</span>'}</pre>`,e.exception&&(a+=`<pre class="exc">${ce(Yo(e.exception))}</pre>`),e.limit&&(a+='<pre class="exc">Stopped after 5,000,000 steps. A loop that never ends looks like this: check its test, and check that something in the loop changes it.</pre>'),a+="</div>"),a}function V0(e){return`<div class="stepper">
    <div class="st-code" aria-hidden="false"><ol class="st-lines">${e.split(`
`).map((n,s)=>`<li data-l="${s+1}"><span class="st-arrow" aria-hidden="true"></span><span class="st-n">${s+1}</span><code>${hs(n)||" "}</code></li>`).join("")}</ol></div>
    <div class="st-side">
      <p class="st-note" aria-live="polite"></p>
      <div class="st-ctl"><button class="btn" data-act="first" aria-label="First step">|&lt;</button><button class="btn" data-act="back">Back</button><span class="st-count small muted"></span><button class="btn primary" data-act="next">Next</button></div>
      <div class="st-vars"></div>
      <div class="st-out"><div class="term-h">Output so far</div><pre class="out"></pre></div>
    </div></div>`}function sd(e,t,n,s={}){e.innerHTML=V0(t);let a=n.pauses,i=0,o=new Map,r=a.map(c=>{let u=o.get(c.line)||0;return o.set(c.line,u+1),u===0&&s[String(c.line)]?s[String(c.line)]:null});function d(){let c=a[i];ri(".st-lines li",e).forEach(m=>m.classList.toggle("cur",+m.dataset.l===c.line));let u=Ye(`.st-lines li[data-l="${c.line}"]`,e);if(u){let m=Ye(".st-code",e),l=u.offsetTop-m.clientHeight/2;m.scrollTo({top:Math.max(0,l)})}Ye(".st-note",e).innerHTML=`<b>Line ${c.line}.</b> ${ce(r[i]||c.note)}${r[i]&&c.note&&!/^Runs this line/.test(c.note)?`<br><span class="small muted">${ce(c.note)}</span>`:""}${c.exception?`<br><span class="bad-t">${ce(Yo(c.exception).split(`
`)[0])}</span>`:""}`,Ye(".st-count",e).textContent=`Step ${i+1} of ${a.length}${n.pauseLimit&&i===a.length-1?" (stepping stops here)":""}`,Ye(".st-vars",e).innerHTML=c.frames.slice().reverse().map((m,l)=>`<div class="st-frame${l===0?" top":""}"><div class="term-h">${ce(m.name==="Program"?"Program (top level)":m.name)}${l===0&&c.frames.length>1?" \xB7 running now":""}</div>
      ${m.vars.length?`<table class="st-vt"><tbody>${m.vars.map(p=>`<tr><td class="mono">${ce(p.name)}</td><td class="small muted">${ce(p.type)}</td><td class="mono">${ce(p.value)}${p.items?`<div class="st-items">${p.items.map((w,x)=>`<span><i>[${x}]</i> ${ce(w)}</span>`).join("")}</div>`:""}</td></tr>`).join("")}</tbody></table>`:'<p class="small muted">No variables yet.</p>'}</div>`).join(""),Ye(".st-out pre",e).textContent=c.stdout||"",Ye("[data-act=back]",e).disabled=i===0,Ye("[data-act=first]",e).disabled=i===0,Ye("[data-act=next]",e).disabled=i===a.length-1}e.addEventListener("click",c=>{let u=c.target.closest("[data-act]")?.dataset.act;u&&(u==="next"&&i<a.length-1&&i++,u==="back"&&i>0&&i--,u==="first"&&(i=0),d())}),e.addEventListener("keydown",c=>{c.key==="ArrowRight"&&i<a.length-1&&(i++,d(),c.preventDefault()),c.key==="ArrowLeft"&&i>0&&(i--,d(),c.preventDefault())}),d()}function ad(e,t){let n=t.book(),s=Object.entries(n).filter(([a])=>oi[a]).sort((a,i)=>(i[1].t||0)-(a[1].t||0))[0];e.className="",e.innerHTML=`
  <section class="hero"><span class="eyebrow">AP Computer Science Principles</span><h1>Learn</h1>
    <p class="muted">Every topic from the fall, from variables to the game loop. Run every example, step through it line by line, and check yourself as you go.</p></section>
  ${s?`<a class="panel resume" href="#learn-${s[0]}"><span class="eyebrow">Pick up where you left off</span><b>${ce(oi[s[0]].number)} ${ce(oi[s[0]].title)}</b></a>`:""}
  ${No.map(a=>{let i=jt.filter(o=>o.chapter===a.n);return`<section class="panel"><div class="row spread"><h2>${a.n} \xB7 ${ce(a.title)}</h2><span class="small muted">${ce(a.from)}</span></div>
      <ol class="toc">${i.map(o=>{let r=Es(o),d=n[o.id]||{},c=r.filter(m=>d.a&&d.a[m]).length,u=r.length&&c===r.length;return`<li><a href="#learn-${o.id}"><span class="toc-n">${ce(o.number)}</span><span class="toc-t">${ce(o.title)}<span class="small muted"> \xB7 ${ce(o.from)} \xB7 ${o.minutes} min</span></span>
          <span class="toc-p ${u?"full":""}" title="${c} of ${r.length} activities">${u?"\u2713 done":c?`${c} / ${r.length}`:""}</span></a></li>`}).join("")}</ol></section>`}).join("")}`}function id(e,t,n){var k;let s=oi[t];if(!s){e.innerHTML='<section class="panel"><h1>No such section</h1><p><a href="#learn">Back to Learn</a></p></section>';return}let a=n.book(),i=a[k=s.id]||(a[k]={a:{},code:{}});i.a||(i.a={}),i.code||(i.code={}),i.t=Date.now(),n.saveSoon();let o=jt.indexOf(s),r=jt[o-1],d=jt[o+1],c=No.find(T=>T.n===s.chapter),u=Es(s);e.className="book",e.innerHTML=`
    <nav class="crumbs small"><a href="#learn">Learn</a> / <span>${c.n} ${ce(c.title)}</span></nav>
    <header class="sec-head"><span class="eyebrow">${ce(s.from)} \xB7 about ${s.minutes} minutes</span><h1><span class="sec-n">${ce(s.number)}</span> ${ce(s.title)}</h1>
      <div class="sec-prog" id="secprog"></div></header>
    ${s.goals?.length?`<aside class="goals"><b>After this section you can</b><ul>${s.goals.map(T=>`<li>${xn(T)}</li>`).join("")}</ul></aside>`:""}
    <div class="blocks"></div>
    <nav class="sec-nav">${r?`<a class="btn" href="#learn-${r.id}">\u2190 ${ce(r.number)} ${ce(r.title)}</a>`:"<span></span>"}${d?`<a class="btn primary" href="#learn-${d.id}">${ce(d.number)} ${ce(d.title)} \u2192</a>`:'<a class="btn" href="#learn">Back to Learn</a>'}</nav>`;let m=Ye(".blocks",e),l=0,p=0,w=()=>{let T=u.filter(y=>i.a[y]).length;Ye("#secprog",e).innerHTML=u.length?`<div class="meter ${T===u.length?"good":""}" role="img" aria-label="${T} of ${u.length} activities done"><i style="width:${100*T/u.length}%"></i></div><span class="small muted">${T} of ${u.length} activities${T===u.length?" \xB7 section done":""}</span>`:""},x=(T,y)=>{i.a[T]||(i.a[T]=y||1,u.every(W=>i.a[W])&&(i.done=Date.now()),n.saveSoon(),w())};w();for(let T of s.blocks){let y=document.createElement("div");switch(y.className="blk blk-"+T.type,m.append(y),T.type){case"text":y.innerHTML=Fn(T.md);break;case"note":y.innerHTML=`<div class="note ${T.kind==="trap"?"trap":""}"><span class="eyebrow">${T.kind==="trap"?"Trap":"Note"}</span>${Fn(T.md)}</div>`;break;case"ap":y.innerHTML=`<div class="note ap"><span class="eyebrow">On the AP exam</span>${Fn(T.md)}</div>`;break;case"recipe":y.innerHTML=G0(T);break;case"summary":y.innerHTML=`<div class="summary"><h3>Summary</h3><ul>${T.items.map(W=>`<li>${xn(W)}</li>`).join("")}</ul></div>`;break;case"code":U0(y,T);break;case"step":X0(y,T);break;case"mcq":_0(y,T,++l,++p,x,i);break;case"parsons":K0(y,T,++l,x,i);break;case"exercise":Q0(y,T,++l,x,i,n);break}}}function G0(e){let t=ce(e.template).replace(/\{([A-Za-z][\w -]*)\}/g,'<span class="slot">{$1}</span>');return`<div class="recipe"><span class="eyebrow">The recipe</span><h4>${xn(e.title)}</h4><pre class="code recipe-t"><code>${t}</code></pre>
    <dl>${e.parts.map(n=>`<div><dt><code>${ce(n.slot)}</code></dt><dd>${xn(n.meaning)}</dd></div>`).join("")}</dl></div>`}function U0(e,t,{title:n="Example"}={}){let s=t.stdin!==void 0||/Console\.ReadLine/.test(t.code);e.innerHTML=`<div class="runner">
    <div class="ed-host"></div>
    ${s?`<div class="stdin"><label class="small muted">Input, one line per <code>Console.ReadLine()</code><textarea class="stdin-ta" rows="${Math.max(1,(t.stdin||"").split(`
`).filter(Boolean).length)}" spellcheck="false">${ce((t.stdin||"").replace(/\n$/,""))}</textarea></label></div>`:""}
    <div class="row run-bar"><button class="btn primary" data-act="run">Run</button><button class="btn" data-act="step">Step through</button><button class="btn ghost" data-act="reset">Reset</button></div>
    <div class="run-out"></div><div class="run-step"></div></div>`;let a=ra(Ye(".ed-host",e),{code:t.code,label:n}),i=()=>{let c=Ye(".stdin-ta",e);return c?c.value+`
`:""},o=Ye(".run-out",e),r=Ye(".run-step",e),d=()=>ri(".diag",o).forEach(c=>c.addEventListener("click",()=>a.focusLine(+c.dataset.line)));e.addEventListener("click",c=>{let u=c.target.closest("[data-act]")?.dataset.act;if(u)if(u==="run"){r.innerHTML="";let m=Jc(a.value,{stdin:i()});o.innerHTML=la(m),d();let l=(m.diagnostics||[]).find(p=>p.severity==="error")?.line||m.exception?.line;a.mark(l||0,"bad")}else if(u==="step"){let m=ed(a.value,{stdin:i()});if(!m.ok){o.innerHTML=la(m),d(),r.innerHTML="";return}o.innerHTML="",sd(r,a.value,m),Ye("[data-act=next]",r)?.focus({preventScroll:!0})}else u==="reset"&&(a.value=t.code,o.innerHTML="",r.innerHTML="")})}function X0(e,t){e.innerHTML=`<div class="step-wrap"><div class="row spread"><span class="eyebrow">Step through it</span><span class="small muted">Next and Back, or the arrow keys</span></div>
    ${t.stdin!==void 0?`<p class="small muted">Input: ${ce(t.stdin.replace(/\n$/,"").split(`
`).join(", "))}</p>`:""}<div class="step-host" tabindex="-1"></div></div>`;let n=ed(t.code,{stdin:t.stdin||""});if(!n.ok){Ye(".step-host",e).innerHTML=la(n);return}sd(Ye(".step-host",e),t.code,n,t.notes||{})}function Go(e,t){return`<div class="act-head"><span class="eyebrow">Activity ${t}</span><span class="chip">${e}</span></div>`}function _0(e,t,n,s,a,i){let o=nd(t.choices.map((c,u)=>u)),r=!!i.a[t.id];e.innerHTML=`<div class="act">${Go("Check your understanding",n)}
    <div class="q">${Fn(t.question)}</div>${t.code?`<pre class="code"><code>${hs(t.code)}</code></pre>`:""}
    <div class="opts">${o.map((c,u)=>`<button class="opt ${t.mono?"mono":""}" data-k="${c}"><span class="letter">${"ABCDEF"[u]}</span><span class="txt">${ce(t.choices[c])}</span></button>`).join("")}</div>
    <p class="small muted act-foot">${r?"You answered this one already. Try it again if you like.":"Pick one. A wrong pick tells you why, and you can try again."}</p></div>`;let d=0;ri(".opt",e).forEach(c=>c.addEventListener("click",()=>{let u=+c.dataset.k;d++;let m=u===t.answer;c.classList.add(m?"right":"wrong"),c.disabled=!0,Ye(".why",c)?.remove(),c.insertAdjacentHTML("beforeend",`<span class="why">${xn(t.why[u])}</span>`),m&&(ri(".opt",e).forEach(l=>{l.disabled=!0}),Ye(".act-foot",e).textContent=d===1?"Right the first time.":`Right, on try ${d}.`,a(t.id,d))}))}function K0(e,t,n,s,a){let i=nd([...t.lines.map((d,c)=>({t:d,i:c,real:!0})),...(t.distractors||[]).map((d,c)=>({t:d,i:100+c,real:!1}))]),o=[];e.innerHTML=`<div class="act">${Go("Mixed-up code",n)}<div class="q">${Fn(t.prompt)}</div>
    ${t.distractors?.length?`<p class="small muted">${t.distractors.length===1?"One block is not needed.":`${t.distractors.length} blocks are not needed.`}</p>`:""}
    <div class="parsons"><div><div class="term-h">Blocks</div><ol class="pz pool"></ol></div><div><div class="term-h">Your program</div><ol class="pz ans"></ol></div></div>
    <div class="row"><button class="btn primary" data-act="check">Check</button><button class="btn ghost" data-act="reset">Start over</button></div><div class="pz-out"></div></div>`;let r=()=>{Ye(".pool",e).innerHTML=i.filter(d=>!o.includes(d)).map(d=>`<li><button class="pz-b" data-from="pool" data-i="${d.i}" aria-label="Add: ${ce(d.t.trim())}"><code>${hs(d.t)}</code></button></li>`).join("")||'<li class="small muted">All blocks are in your program.</li>',Ye(".ans",e).innerHTML=o.map((d,c)=>`<li><span class="pz-ln">${c+1}</span><code class="pz-c">${hs(d.t)}</code><span class="pz-tools"><button class="btn ghost" data-mv="up" data-k="${c}" aria-label="Move up" ${c===0?"disabled":""}>\u2191</button><button class="btn ghost" data-mv="down" data-k="${c}" aria-label="Move down" ${c===o.length-1?"disabled":""}>\u2193</button><button class="btn ghost" data-mv="out" data-k="${c}" aria-label="Take out">\u2715</button></span></li>`).join("")||'<li class="small muted">Click a block to add it here.</li>'};r(),e.addEventListener("click",d=>{let c=d.target.closest("[data-from=pool]");if(c){o.push(i.find(l=>l.i===+c.dataset.i)),r();return}let u=d.target.closest("[data-mv]");if(u){let l=+u.dataset.k;u.dataset.mv==="up"&&([o[l-1],o[l]]=[o[l],o[l-1]]),u.dataset.mv==="down"&&([o[l+1],o[l]]=[o[l],o[l+1]]),u.dataset.mv==="out"&&o.splice(l,1),r();return}let m=d.target.closest("[data-act]")?.dataset.act;if(m==="reset"&&(o.length=0,r(),Ye(".pz-out",e).innerHTML=""),m==="check"){let l=o.map(y=>y.t).join(`
`),p=Ye(".pz-out",e);if(!o.length){p.innerHTML='<p class="small muted">Add blocks first.</p>';return}let w=Jc(l),x=(t.expect?.out??"").replace(/\n+$/,""),k=w.ok&&!w.exception?w.stdout.replace(/\r/g,"").replace(/\n+$/,""):null,T=k!==null&&k.split(`
`).map(y=>y.trimEnd()).join(`
`)===x;p.innerHTML=T?'<div class="feedback ok"><span class="verdict">Right. It prints what it should.</span></div>'+la(w):`<div class="feedback no"><span class="verdict">Not yet. ${w.ok?w.exception?"It crashes.":"It prints something else.":"It does not build."}</span><p class="small">It should print:</p><pre class="out">${ce(x)}</pre></div>`+la(w),T&&s(t.id,1)}})}function Q0(e,t,n,s,a,i){let o=a.code[t.id],r=0,d=0;e.innerHTML=`<div class="act">${Go("Coding exercise",n)}<div class="q">${Fn(t.prompt)}</div>
    <div class="ed-host"></div>
    <div class="row run-bar"><button class="btn primary" data-act="check">Check</button><button class="btn" data-act="hint">Hint</button><button class="btn ghost" data-act="reset">Start over</button><button class="btn ghost" data-act="sol" hidden>Show a solution</button></div>
    <div class="hints"></div><div class="ex-out"></div><div class="sol"></div></div>`;let c=ra(Ye(".ed-host",e),{code:o??t.starter,label:"Exercise code",onChange:m=>{a.code[t.id]=m,i.saveSoon()}}),u=Ye("[data-act=hint]",e);t.hints?.length||(u.hidden=!0),e.addEventListener("click",m=>{let l=m.target.closest("[data-act]")?.dataset.act;if(l&&(l==="hint"&&(d<t.hints.length&&(Ye(".hints",e).insertAdjacentHTML("beforeend",`<div class="note"><span class="eyebrow">Hint ${d+1}</span>${Fn(t.hints[d])}</div>`),d++),d>=t.hints.length&&(u.disabled=!0)),l==="reset"&&(c.value=t.starter,a.code[t.id]=t.starter,i.saveSoon(),Ye(".ex-out",e).innerHTML=""),l==="sol"&&(Ye(".sol",e).innerHTML=`<div class="note"><span class="eyebrow">One solution</span><pre class="code"><code>${hs(t.solution)}</code></pre></div>`),l==="check")){r++,r>=2&&(Ye("[data-act=sol]",e).hidden=!1);let p=Y0(c.value,t.given||"",t.tests.map(T=>T.call)),w=Ye(".ex-out",e);if(!p.ok){let T=p.diagnostics.filter(z=>z.severity==="error"),y=T.find(z=>z.where!=="code");w.innerHTML=`<div class="term bad"><div class="term-h">Build failed</div>${T.filter(z=>z.where==="code").map(z=>`<div class="diag err">${ce(ii(z))}</div>`).join("")}
          ${y&&!T.some(z=>z.where==="code")?`<div class="diag err">The tests call your function as <code>${ce(t.tests[y.test]?.call||"")}</code>, and that does not build: ${ce(y.code)}: ${ce(y.message)}. Check the function's name, its parameters, and its return type.</div>`:""}</div>`;let W=T.find(z=>z.where==="code");c.mark(W?W.line:0,"bad");return}c.clearMarks();let x=t.tests.map((T,y)=>{let W=p.results[y],z=W.exception?`a crash (${W.exception.type})`:W.printed,P=!W.exception&&W.printed===T.expect;return{t:T,got:z,pass:P}}),k=x.filter(T=>T.pass).length;w.innerHTML=`<div class="tablewrap"><table class="checks"><thead><tr><th>Row</th><th>Test</th><th>Result</th></tr></thead><tbody>
        ${x.map((T,y)=>`<tr><td class="num">${y+1}</td><td class="mono small">${ce(T.t.call)}</td><td>${T.pass?'<span class="chip good">PASS</span>':`should be <code>${ce(T.t.expect)}</code> (yours gives <code>${ce(T.got)}</code>)`}</td></tr>`).join("")}</tbody></table></div>
        <div class="feedback ${k===x.length?"ok":"no"}"><span class="verdict">${k} of ${x.length} rows pass.</span></div>`,k===x.length&&s(t.id,r)}})}var Z0=["id","skill","type","topic","calc","set","stem","classes","methods","code","log","question","choices","mono","part","sub","lead","prompt","title","given","sample","source","listI","listII","labels","call","kind"],od=new Set(["wr","fr","code","frq","essay"]);function rd(e){let{backend:t,view:n,$:s,$$:a,esc:i,toast:o,isChoice:r}=e,d=[],c=null,u=null,m=[],l=()=>Date.now(),p=H=>new Date(H).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),w=H=>{let G=Math.max(0,Math.round(H/1e3)),ae=Math.floor(G/3600),J=Math.floor(G%3600/60),pe=G%60;return(ae?ae+":"+String(J).padStart(2,"0"):J)+":"+String(pe).padStart(2,"0")},x=H=>{let G=new Date(H),ae=J=>String(J).padStart(2,"0");return`${G.getFullYear()}-${ae(G.getMonth()+1)}-${ae(G.getDate())}T${ae(G.getHours())}:${ae(G.getMinutes())}`},k=()=>{for(;m.length;)try{m.pop()()}catch{}},T=(H,G)=>r(G)?G.points??H.mock?.partA?.points??1:G.type==="wr"?4:G.type==="fr"?G.scale??H.mock?.partB?.scale??1:e.rowsMax(G),y=(H,G=l())=>H.open?G<H.opensAt?"scheduled":G>=H.closesAt?"ended":"open":"closed",W={closed:"Closed",scheduled:"Scheduled",open:"Open now",ended:"Ended"},z={closed:"",scheduled:"warn",open:"good",ended:""},P=(H,G)=>Math.min(G.started+(H.minutes+(G.extra||0))*6e4,H.closesAt),R=(H,G,ae=l())=>G.status!=="submitted"&&ae>P(H,G)+12e4,U=(H,G)=>G&&(G.status==="submitted"||R(H,G)),S=(H,G)=>G&&(r(H)?G.choice!==void 0&&G.choice!==null:!!(G.text||"").trim());async function X(){return d=await t.listExams().catch(()=>[]),d}let j=H=>d.filter(G=>(G.courses||[]).includes(H.id));function L(H,G,ae,J){let pe=e.keyOrders(G,ae),ke=[...new Set(ae.map(de=>de.set).filter(Boolean))],xe=de=>Object.fromEntries(ke.filter(Se=>de?.[Se]).map(Se=>[Se,de[Se]])),ge=ae.map(de=>{let Se=Object.fromEntries(Z0.filter(je=>de[je]!==void 0).map(je=>[je,de[je]]));return r(de)&&(Se.order=pe[de.id]?.order||de.choices.map((je,en)=>en)),Se.max=T(H,de),Se}),le=ae.map(de=>({...de,max:T(H,de)})),De=le.reduce((de,Se)=>de+Se.max,0);return{items:{items:ge,sets:xe(J)},key:{items:le,sets:xe(J)},total:De,count:ae.length}}function N(){let H=s("#exampanel");if(!H)return;let G=e.deck(),ae=e.course(),J=e.teacherCourses().filter(de=>de.decks[0]===G),pe=d.filter(de=>de.deck===G.id&&(de.courses||[]).some(Se=>J.some(je=>je.id===Se))).sort((de,Se)=>Se.opensAt-de.opensAt),ke=(G.forms||[]).filter(de=>de.items?.length),xe=[...new Set(ke.map(de=>de.group||"Forms"))],ge=new Date;ge.setMinutes(0,0,0),ge.setHours(ge.getHours()+1);let le=Math.random().toString(36).slice(2,8);H.innerHTML=`<h2>Official exams</h2>
      <p class="small muted">An official exam is taken once, timed, in full screen. Leaving full screen, switching tabs or apps, or reloading locks it until you unlock it from the monitor. Students see no score or key until you release results.</p>
      ${pe.length?`<div class="tablewrap"><table><tbody>${pe.map(de=>{let Se=y(de);return`<tr><td><b>${i(de.name)}</b> <span class="chip ${z[Se]}">${W[Se]}</span>${de.released?' <span class="chip good">Results released</span>':""}<br>
        <span class="small muted">${i(p(de.opensAt))} to ${i(p(de.closesAt))} \xB7 ${de.minutes} minutes \xB7 ${de.count} questions, ${de.total} points${de.needCode?" \xB7 access code":""}${J.length>1?" \xB7 "+de.courses.map(je=>e.courseById(je)?.period||je).join(", "):""}</span></td>
        <td class="num"><a class="btn primary small" href="#exammon-${i(de.id)}">Monitor</a> <button class="btn ghost small" data-xdel="${i(de.id)}">Delete</button></td></tr>`}).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
      <details id="examadd"><summary><b>Make an official exam</b></summary>
      <form id="examform" class="stack">
        <label class="stack"><span class="small muted">Name students see</span><input name="name" required maxlength="100" placeholder="Semester 1 Midterm" class="wide-in"></label>
        <label class="stack"><span class="small muted">Questions</span><select name="form" class="wide-in">
          ${xe.map(de=>`<optgroup label="${i(de)}">${ke.filter(Se=>(Se.group||"Forms")===de).map(Se=>`<option value="${i(Se.id)}">${i(Se.name)} (${Se.items.length} questions)</option>`).join("")}</optgroup>`).join("")}
          <option value="upload">From a private form file (.json)...</option></select></label>
        <label class="stack" id="xupload" hidden><span class="small muted">Form file made by <code>node tools/export-exam.mjs</code></span><input type="file" name="file" accept=".json,application/json"></label>
        <p class="small muted">A form on the site is public: students can practice it before the exam. For questions no one has seen, write the form in the private folder and upload its file.</p>
        <div class="row">
          <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" required value="${x(ge.getTime())}"></label>
          <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" required value="${x(ge.getTime()+90*6e4)}"></label>
          <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" required value="75" style="max-width:8em"></label>
        </div>
        <div class="row">
          <label class="stack"><span class="small muted">Access code (blank for none)</span><input name="code" maxlength="20" value="${le}" class="mono" style="max-width:10em"></label>
          <label class="small"><input type="checkbox" name="open" checked> Open on schedule (uncheck to keep it closed until you open it from the monitor)</label>
        </div>
        ${J.length>1?`<div class="row small"><span class="muted">Sections:</span>${J.map(de=>`<label><input type="checkbox" name="course" value="${de.id}" ${de===ae?"checked":""}> ${i(de.period||de.short)}</label>`).join("")}</div>`:""}
        <div class="row"><button class="btn primary" type="submit">Make the exam</button><span class="small" id="xmsg"></span></div>
      </form></details>`;let De=s("#examform",H);De.form.addEventListener("change",()=>{s("#xupload",H).hidden=De.form.value!=="upload"}),De.addEventListener("submit",async de=>{de.preventDefault();let Se=new FormData(De),je=s("#xmsg",H),en=new Date(String(Se.get("opens"))).getTime(),Ar=new Date(String(Se.get("closes"))).getTime(),Ti=Math.round(+Se.get("minutes"));if(!(Ar>en)){je.textContent="Closes must be after Opens.";return}if(!(Ti>0&&Ti<=600)){je.textContent="The time limit is 1 to 600 minutes.";return}let Cr=J.length>1?Se.getAll("course"):[ae.id];if(!Cr.length){je.textContent="Check at least one section.";return}let is,Ei=G.sets||{},js=String(Se.get("form"));if(js==="upload"){let Pt=Se.get("file");if(!Pt||!Pt.size){je.textContent="Choose the form file.";return}try{let Vn=JSON.parse(await Pt.text());is=Vn.items,Ei={...Ei,...Vn.sets||{}},js="upload:"+(Vn.id||Pt.name)}catch(Vn){je.textContent="That file is not a form file: "+Vn.message;return}if(!Array.isArray(is)||!is.length||is.some(Vn=>!Vn.id||!Vn.type)){je.textContent="The file has no questions in it.";return}}else is=G.forms.find(Pt=>Pt.id===js).items;let Mi=is.find(Pt=>!r(Pt)&&!od.has(Pt.type));if(Mi){je.textContent=`Question ${Mi.id} is a ${Mi.type} item, which an exam cannot use yet.`;return}let xa=L(G,js,is,Ei),Aa="x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Sr=String(Se.get("code")||"").trim(),Ii={courses:Cr,deck:G.id,name:String(Se.get("name")).trim().slice(0,100),form:js.slice(0,200),opensAt:en,closesAt:Ar,minutes:Ti,open:!!Se.get("open"),released:!1,needCode:!!Sr,count:xa.count,total:xa.total,by:e.displayName()||"",ts:l()};je.textContent="Saving...";try{await t.saveExam(Aa,Ii),await t.saveExamParts(Aa,{items:xa.items,key:xa.key,secret:{code:Sr}})}catch(Pt){je.textContent="Not saved: "+(Pt.code||Pt.message)+". Check that the rules in firestore.rules are published.";return}d=[...d.filter(Pt=>Pt.id!==Aa),{id:Aa,...Ii}],o(`${Ii.name} is set for ${p(en)}.`),N()}),a("[data-xdel]",H).forEach(de=>de.addEventListener("click",async()=>{if(de.dataset.armed!=="1"){de.dataset.armed="1",de.textContent="Delete it and its questions?";return}try{await t.deleteExam(de.dataset.xdel)}catch(Se){o("Not deleted: "+(Se.code||Se.message));return}d=d.filter(Se=>Se.id!==de.dataset.xdel),o("Deleted. Students' attempts stay in the database."),N()}))}function v(){if(!e.me())return"";let G=j(e.course()).filter(ae=>(ae.open||ae.released)&&ae.closesAt>l()-21*864e5&&ae.opensAt<l()+14*864e5).sort((ae,J)=>ae.opensAt-J.opensAt);return G.length?`<section class="panel exams-home"><span class="eyebrow">Official exams</span>${G.map(ae=>{let J=y(ae);return`<div class="row spread"><div><b>${i(ae.name)}</b> <span class="chip ${z[J]}">${J==="open"?"Open now":J==="scheduled"?"Opens "+i(p(ae.opensAt)):ae.released?"Results released":"Closed"}</span><br>
      <span class="small muted">${ae.minutes} minutes \xB7 ${ae.count} questions \xB7 ${i(p(ae.opensAt))} to ${i(p(ae.closesAt))}</span></div>
      <a class="btn ${J==="open"?"primary":""}" href="#exam-${i(ae.id)}">${J==="open"?"Go to the exam":ae.released?"See results":"Details"}</a></div>`}).join("")}</section>`:""}async function A(H){k(),n.className="",d.some(xe=>xe.id===H)||await X();let G=d.find(xe=>xe.id===H),ae=e.me();if(!G){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#home">Home</a></p></section>';return}if(await e.switchTo(G.courses),!ae){n.innerHTML=`<section class="panel"><h1>${i(G.name)}</h1><p>Official exams are for students on the roster. To check the exam, open Monitor on the Class tab.</p><p><a href="#teacher">Class tab</a></p></section>`;return}let J=t.attemptId(H),pe=await t.getAttempt(J).catch(()=>null);if(pe&&U(G,pe))return _(G,pe);if(pe)return $(G,pe);I(G),m.push(t.watchExam(H,xe=>{if(!xe)return;let ge=d.findIndex(le=>le.id===H);d[ge]=xe,!c&&location.hash==="#exam-"+H&&I(xe)}));let ke=setInterval(()=>{if(!c&&location.hash==="#exam-"+H){let xe=s("#xwait"),ge=d.find(le=>le.id===H);xe&&ge&&(y(ge)==="scheduled"&&ge.opensAt-l()<=0?I(ge):xe.textContent=w(ge.opensAt-l()))}},1e3);m.push(()=>clearInterval(ke))}function I(H){let G=y(H),ae=window.screen?.isExtended===!0;n.innerHTML=`<section class="panel enter">
      <span class="eyebrow">Official exam</span><h1>${i(H.name)}</h1>
      <p><b>${H.minutes} minutes</b> \xB7 ${H.count} questions \xB7 ${H.total} points \xB7 open ${i(p(H.opensAt))} to ${i(p(H.closesAt))}</p>
      ${G==="open"?`
      <div class="note"><span class="eyebrow">Before you start</span><ul>
        <li>The exam runs in full screen. Close every other tab and app first.</li>
        <li>Leaving full screen, switching tabs or apps, or reloading the page <b>locks the exam</b>. It stays locked until it is unlocked from the teacher's screen. The clock keeps running while it is locked.</li>
        <li>Copy and paste, the right-click menu, and printing are turned off.</li>
        <li>One attempt. Answers save as you go. When time runs out, what you have is handed in.</li>
        <li>Scores and keys appear here after results are released.</li></ul></div>
      ${ae?'<div class="note trap"><span class="eyebrow">Second screen</span><p>This computer has a second screen connected. Disconnect it before you start. A second screen is noted on your exam.</p></div>':""}
      <form id="xstart" class="stack">
        ${H.needCode?'<label class="stack"><span class="small muted">Access code</span><input name="code" required autocomplete="off" class="mono" style="max-width:12em"></label>':""}
        <label class="small"><input type="checkbox" name="ok" required> I am ready. I will stay in this window until I hand in.</label>
        <div class="row"><button class="btn primary big" type="submit">Start the exam</button><span class="small" id="xmsg"></span></div>
      </form>`:G==="scheduled"?`<p class="countdown">Opens in <span id="xwait">${w(H.opensAt-l())}</span></p><p class="small muted">Keep this page open. The Start button appears when the exam opens.</p>`:G==="ended"?"<p>This exam has closed.</p>":"<p>This exam is not open. It opens when the teacher opens it.</p>"}
      <div class="row"><a class="btn ghost" href="#home">Home</a></div></section>`,s("#xstart")?.addEventListener("submit",async J=>{J.preventDefault();let pe=new FormData(J.target),ke=s("#xmsg");if(!await M()){ke.textContent="Chrome did not go full screen. Press Start again, and allow full screen if Chrome asks.";return}ke.textContent="Starting...";let xe=e.me(),ge={exam:H.id,sid:xe.id,name:(xe.name||e.user()?.email||"").slice(0,100),courses:H.courses,status:"in",answers:{},exits:[],lockReason:"",screens:window.screen?.isExtended?2:1,code:H.needCode?String(pe.get("code")||"").trim():"",unlocks:0,extra:0},le=l(),De;try{De=await t.startAttempt(H.id,ge)}catch(de){await O(),ke.textContent=/permission/i.test(de.code||de.message)?H.needCode?"That access code is not right, or the exam is not open.":"The exam is not open for you. Check with the teacher.":"Could not start: "+(de.code||de.message);return}await te(H,De,De.started-le)})}async function M(){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{return!1}try{await navigator.keyboard?.lock?.()}catch{}return!!document.fullscreenElement}async function O(){try{navigator.keyboard?.unlock?.()}catch{}try{document.fullscreenElement&&await document.exitFullscreen()}catch{}}async function ee(H){let G=await t.getExamItems(H.id),ae=e.deck();return ae.sets={...ae.sets||{},...G?.sets||{}},G?.items||[]}async function te(H,G,ae=0){k();let J;try{J=await ee(H)}catch{J=null}if(!J?.length){await O(),n.innerHTML=`<section class="panel"><h1>${i(H.name)}</h1><p>The questions did not load. Check the connection and open the exam again. It opens locked, and the teacher unlocks it.</p></section>`;return}c={exam:H,items:J,attempt:G,answers:G.answers||{},i:0,skew:ae,dirty:!1,saving:!1,status:G.status,exits:G.exits||[]},document.body.classList.add("examlock"),Gt(!0),m.push(()=>Gt(!1)),m.push(t.watchAttempt(G.id,ke=>{!ke||!c||(c.attempt=ke,ke.status==="in"&&c.status==="locked"?(c.status="in",c.exits=ke.exits||c.exits,V()):ke.status==="submitted"&&c.status!=="submitted"?B(!1):(c.exits=ke.exits||c.exits,Mn()))})),m.push(t.watchExam(H.id,ke=>{ke&&c&&(c.exam=ke,Mn())}));let pe=setInterval(()=>{kt(),Mn()},1e3);if(m.push(()=>clearInterval(pe)),G.status==="locked"){c.status="locked",Y(G.lockReason||"");return}ln()}async function $(H,G){if(G.status==="in"){let ae=[...G.exits||[],{t:l(),why:"opened the exam again (the page was closed or reloaded)"}];try{await t.saveAttempt(G.id,{status:"locked",exits:ae}),G={...G,status:"locked",exits:ae}}catch{G={...G,status:"locked",exits:ae}}}n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${i(H.name)}</h1>
      <p>This exam was started and then left. It is locked. Press Continue to go back to full screen, then explain what happened. It stays locked until it is unlocked from the teacher's screen.</p>
      <div class="row"><button class="btn primary big" id="xresume">Continue</button></div></section>`,s("#xresume").addEventListener("click",async()=>{await M(),te(H,G)})}let Z=["copy","cut","paste","contextmenu","drop","dragstart","beforeprint"],ne=new Set(["c","x","v","p","s","f","g","u","o","n","t","w","r","l","h","j","d","k","e","i","m","q","y"]),Ne=H=>{c&&(H.preventDefault(),H.stopPropagation(),(H.type==="paste"||H.type==="copy"||H.type==="cut")&&o("Copy and paste are turned off during the exam."))},We=H=>{if(!c)return;let G=(H.key||"").toLowerCase(),ae=H.ctrlKey||H.metaKey;ae&&!H.shiftKey&&(G==="z"||G==="a")||(G==="f12"||G==="printscreen"||ae&&(H.shiftKey||H.altKey)||ae&&ne.has(G)||H.altKey&&(G==="arrowleft"||G==="arrowright"))&&(H.preventDefault(),H.stopPropagation())},lt=()=>{c&&!document.fullscreenElement&&Ut("left full screen")},Ke=()=>{c&&document.hidden&&Ut("switched tabs or hid the window")},bt=null,$t=()=>{clearTimeout(bt),bt=setTimeout(()=>{c&&!document.hasFocus()&&Ut("switched to another window or app")},300)},Lt=H=>{!c||c.status!=="in"||(Ut("closed or reloaded the page"),H.preventDefault(),H.returnValue="")};function Gt(H){let G=H?"addEventListener":"removeEventListener";for(let ae of Z)document[G](ae,Ne,!0);document[G]("keydown",We,!0),document[G]("fullscreenchange",lt),document[G]("visibilitychange",Ke),window[G]("blur",$t),window[G]("beforeunload",Lt),H||(clearTimeout(bt),document.body.classList.remove("examlock"))}function Ut(H){if(!c||c.status!=="in")return;c.status="locked",c.exits=[...c.exits,{t:l(),why:H}];let G={status:"locked",exits:c.exits,answers:c.answers};c.dirty=!1,t.saveAttempt(c.attempt.id,G).catch(()=>{c&&(c.pendingLock=G)}),Y("")}function ft(){c&&(c.dirty=!0,c.dirtyAt||(c.dirtyAt=l()))}async function kt(H=!1){if(!c||!c.dirty||c.saving||c.status!=="in"||!H&&l()-c.dirtyAt<1500)return;c.saving=!0,c.dirty=!1,c.dirtyAt=0;let G=s("#xsaved");try{await t.saveAttempt(c.attempt.id,{answers:c.answers}),G&&(G.textContent="Saved")}catch{c&&(c.dirty=!0,c.dirtyAt=l()),G&&(G.textContent="Not saved yet. Check the connection.")}c&&(c.saving=!1)}function as(){let H=c.exam,G=c.attempt;return P(H,G)-(l()+(c.skew||0))}function Mn(){if(!c)return;let H=as(),G=s("#xclock");G&&(G.textContent=w(H),G.classList.toggle("bad-t",H<5*6e4));let ae=s("#xclock2");ae&&(ae.textContent=w(H)),H<=0&&c.status!=="submitted"&&B(!0)}function Yn(){return`<div class="xnav" role="navigation" aria-label="Questions">${c.items.map((H,G)=>`<button class="xq ${S(H,c.answers[H.id])?"done":""} ${G===c.i?"here":""}" data-q="${G}" aria-label="Question ${G+1}${S(H,c.answers[H.id])?", answered":""}">${G+1}</button>`).join("")}</div>`}function ln(){let H=c.items[c.i];n.className=H.set||od.has(H.type)?"wide":"",n.innerHTML=`<div class="xbar"><b>${i(c.exam.name)}</b><span class="small muted">Question ${c.i+1} of ${c.items.length} \xB7 ${H.max} point${H.max===1?"":"s"}</span><span class="small muted" id="xsaved">Saved</span><span class="xclock" id="xclock" title="Time left"></span></div>
      ${Yn()}
      <section class="panel" id="card"></section>
      <div class="row spread"><button class="btn" id="prev" ${c.i===0?"disabled":""}>Back</button>
        ${c.i<c.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="handin">Hand in</button>'}</div>`;let G=c.answers[H.id]||(r(H)?{order:H.order}:{});r(H)&&!G.order&&(G.order=H.order),e.mountItem(s("#card"),H,{mode:"mock",saved:G,onAnswer:J=>{c.answers[H.id]=r(H)?{choice:J.choice,order:J.order}:{text:(J.text||"").slice(0,2e4)},ft(),s(`.xq[data-q="${c.i}"]`)?.classList.toggle("done",S(H,c.answers[H.id]))}});let ae=s("#card textarea");ae&&(ae.value=G.text||"",ae.setAttribute("autocomplete","off"),ae.spellcheck=!1),a(".xq").forEach(J=>J.addEventListener("click",()=>cn(+J.dataset.q))),s("#prev").addEventListener("click",()=>cn(c.i-1)),s("#next")?.addEventListener("click",()=>cn(c.i+1)),s("#handin")?.addEventListener("click",()=>g()),Mn()}function cn(H){!c||H<0||H>=c.items.length||(kt(!0),c.i=H,ln(),window.scrollTo(0,0))}function g(){let H=c.items.filter(G=>!S(G,c.answers[G.id])).length;n.insertAdjacentHTML("beforeend",`<div class="xover" id="xconfirm"><section class="panel"><h2>Hand in?</h2>
      <p>${H?`<b>${H} question${H===1?" is":"s are"} blank.</b> `:"Every question has an answer. "}After you hand in, the exam cannot be opened again.</p>
      <div class="row"><button class="btn primary big" id="xyes">Hand in</button><button class="btn big" id="xno">Keep working</button></div></section></div>`),s("#xno").addEventListener("click",()=>s("#xconfirm").remove()),s("#xyes").addEventListener("click",()=>B(!1))}async function B(H){if(!c||c.finishing)return;c.finishing=!0;let{exam:G,attempt:ae}=c;if(c.status!=="submitted")try{await t.saveAttempt(ae.id,{answers:c.answers,status:"submitted"})}catch{}c.status="submitted";let J={...ae,status:"submitted",submittedAt:l(),answers:c.answers};c=null,k(),await O(),_(G,J,H)}function Y(H){n.className="";let G=c.exits[c.exits.length-1];n.innerHTML=`<section class="panel enter xlocked" role="alertdialog" aria-labelledby="xlh">
      <span class="eyebrow">${i(c.exam.name)} \xB7 <span id="xclock2">${w(as())}</span> left</span>
      <h1 id="xlh">The exam is locked</h1>
      <p>${G?`At ${i(new Date(G.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))} you ${i(G.why)}. `:""}Raise your hand. The exam stays locked until it is unlocked from the teacher's screen. The clock keeps running.</p>
      <label class="stack"><span class="small muted">What happened?</span><textarea id="xwhy" rows="3" maxlength="500">${i(H)}</textarea></label>
      <div class="row"><button class="btn" id="xsend">Send</button><span class="small muted" id="xsent"></span></div></section>`,s("#xsend").addEventListener("click",async()=>{let ae=s("#xwhy").value.trim().slice(0,500);try{c.pendingLock&&(await t.saveAttempt(c.attempt.id,c.pendingLock),c.pendingLock=null),await t.saveAttempt(c.attempt.id,{lockReason:ae}),s("#xsent").textContent="Sent."}catch{s("#xsent").textContent="Not sent. Check the connection and press Send again."}})}function V(){n.className="",n.innerHTML=`<section class="panel enter"><span class="eyebrow">${i(c.exam.name)}</span><h1>Unlocked</h1>
      <p>Press Continue to go back to full screen and keep working.</p>
      <div class="row"><button class="btn primary big" id="xcont">Continue</button></div></section>`,s("#xcont").addEventListener("click",async()=>{if(!await M()){o("Chrome did not go full screen. Press Continue again.");return}ln()})}async function _(H,G,ae=!1){n.className="";let J=G.status!=="submitted";if(n.innerHTML=`<section class="panel enter"><span class="eyebrow">Official exam</span><h1>${i(H.name)}</h1>
      <p>${ae||J?"Time is up. Your saved answers were handed in.":"Handed in."}${G.submittedAt?` ${i(p(G.submittedAt))}.`:""}</p>
      <div id="xresults"><p class="muted">${H.released?"Loading your results...":"Scores and the key appear here after results are released."}</p></div>
      <div class="row"><a class="btn" href="#home">Home</a></div></section>`,!H.released)return;let pe,ke;try{[pe,ke]=await Promise.all([t.getScore(G.id),t.getExamKey(H.id)])}catch{pe=null}let xe=s("#xresults");if(!xe)return;if(!pe||!ke){xe.innerHTML='<p class="muted">Your results are not ready yet.</p>';return}let ge=e.deck();ge.sets={...ge.sets||{},...ke.sets||{}},xe.innerHTML=`<div class="row"><span class="scorebig">${pe.score} / ${pe.total}</span><span class="muted">multiple choice ${pe.mc.got} / ${pe.mc.max}${Object.keys(pe.marks||{}).length?` \xB7 written ${pe.score-pe.mc.got} / ${pe.total-pe.mc.max}`:""}</span></div>
      ${se(ke.items,G.answers||{},pe.marks||{})}`}function se(H,G,ae){return H.map((J,pe)=>{let ke=G[J.id]||{};if(r(J)){let le=ke.choice===J.answer;return`<details class="panel" ${le?"":"open"}><summary><span class="chip ${le?"good":"bad"}">${le?J.max:0} / ${J.max}</span> ${pe+1}. ${i(e.skillName(J.skill))}</summary>
          <div class="stack">${J.stem?`<p>${e.prose(J.stem)}</p>`:""}${J.classes?e.codeBlock(J.classes):""}${J.code?e.codeBlock(J.code):""}<p><b>${e.prose(J.question)}</b></p>
          ${ke.choice!==void 0&&!le?`<div class="feedback no"><span class="verdict">Your answer: ${e.choiceText(J.choices[ke.choice])}</span><p>${e.prose(J.why?.[ke.choice]||"")}</p></div>`:ke.choice===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
          <div class="feedback ok"><span class="verdict">Answer: ${e.choiceText(J.choices[J.answer])}</span><p>${e.prose(J.why?.[J.answer]||"")}</p></div></div></details>`}let xe=ae[J.id],ge=xe?xe.score*(J.type==="fr"&&J.max||1):null;return`<details class="panel" open><summary><span class="chip ${ge===null?"":ge===J.max?"good":ge>0?"warn":"bad"}">${ge===null?"not marked":`${ge} / ${J.max}`}</span> ${pe+1}. ${i(J.title||e.skillName(J.skill))}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${i(ke.text||"(blank)")}</div>
        ${xe?.comment?`<p><b>Comment:</b> ${i(xe.comment)}</p>`:""}
        ${J.type==="fr"?e.frExamplesHTML(J,xe?.score||0):J.type==="wr"?e.modelHTML(J,xe?.score||0,(xe?.levels||[]).every(le=>le===2)):J.rows?e.solutionHTML(J,xe?.score||0):""}</div></details>`}).join("")}async function he(H){k(),n.className="wide",n.innerHTML='<p class="muted">Loading the exam...</p>',await X();let G=d.find(le=>le.id===H);if(!G){n.innerHTML='<section class="panel"><h1>No such exam</h1><p><a href="#teacher">Class tab</a></p></section>';return}await e.switchTo(G.courses);let ae,J,pe=[],ke=[];try{[ae,J,ke]=await Promise.all([t.getExamKey(H),t.getExamSecret(H),t.listScores(H)]);for(let le of G.courses)pe.push(...await t.listStudents(le).catch(()=>[]))}catch(le){n.innerHTML=`<section class="panel"><h1>Could not load the exam</h1><p>${i(le.code||le.message)}</p><p class="muted">Check that the rules in firestore.rules are published.</p></section>`;return}pe=pe.filter((le,De)=>pe.findIndex(de=>de.id===le.id)===De);let xe=e.deck();xe.sets={...xe.sets||{},...ae?.sets||{}},n.innerHTML="",u={exam:G,key:ae?.items||[],code:J?.code||"",roster:pe,attempts:[],scores:Object.fromEntries(ke.map(le=>[le.id,le])),marking:null,open:new Set},m.push(t.watchExam(H,le=>{if(le&&u){u.exam=le;let De=d.findIndex(de=>de.id===H);De>=0&&(d[De]=le),et()}})),m.push(t.watchAttempts(H,(le,De)=>{if(u){if(De){o("Live updates stopped: "+(De.code||De.message));return}u.attempts=le||[],et()}}));let ge=setInterval(()=>{u&&location.hash==="#exammon-"+H&&Et()},1e3);m.push(()=>clearInterval(ge),()=>{u=null})}let fe=H=>{let G=0,ae=0;for(let J of u.key)r(J)&&(ae+=J.max,H?.answers?.[J.id]?.choice===J.answer&&(G+=J.max));return{got:G,max:ae}},be=()=>u.key.filter(H=>!r(H)),ve=H=>u.scores[H.id]?.marks||{},Xt=H=>be().reduce((G,ae)=>{let J=ve(H)[ae.id];return G+(J?J.score*(ae.type==="fr"?ae.max:1):0)},0),Tt=H=>be().filter(G=>ve(H)[G.id]).length;function Ze(){let H=Object.fromEntries(u.attempts.map(J=>[J.sid,J])),G=u.roster.map(J=>({r:J,a:H[J.id]||null}));for(let J of u.attempts)u.roster.some(pe=>pe.id===J.sid)||G.push({r:{id:J.sid,name:J.name||J.sid},a:J});let ae=({a:J})=>J?J.status==="locked"&&!R(u.exam,J)?0:U(u.exam,J)?2:1:3;return G.sort((J,pe)=>ae(J)-ae(pe)||e.byLastName(J.r,pe.r))}function ze(H){return H?H.status==="submitted"?'<span class="chip good">Handed in</span>':R(u.exam,H)?'<span class="chip">Time ran out</span>':H.status==="locked"?`<span class="chip bad">Locked</span>${H.lockReason?`<br><span class="small">"${i(H.lockReason)}"</span>`:""}`:'<span class="chip accent">Working</span>':'<span class="chip">Not started</span>'}function et(){if(!u||!location.hash.startsWith("#exammon-"))return;let H=u.exam,G=y(H),ae=Ze();s("#xmonroot")||(n.innerHTML=`<div id="xmonroot" class="stack"><section class="hero" id="xhead"></section><section class="kpis" id="xkpis"></section>
        <section class="panel"><div class="row" id="xbtns"></div>
          <p class="small muted">Close stops new starts. Students already working keep their time. End for everyone now closes the window, and every open exam is handed in within a minute. Release results lets students see their score, the key, and your marks.</p>
          <details><summary>Change the times</summary><form id="xtimes" class="row">
            <label class="stack"><span class="small muted">Opens</span><input type="datetime-local" name="opens" value="${x(H.opensAt)}"></label>
            <label class="stack"><span class="small muted">Closes</span><input type="datetime-local" name="closes" value="${x(H.closesAt)}"></label>
            <label class="stack"><span class="small muted">Time limit (minutes)</span><input type="number" name="minutes" min="1" max="600" value="${H.minutes}" style="max-width:8em"></label>
            <button class="btn" type="submit">Save</button></form></details></section>
        <section class="panel"><h2>Students</h2><div class="tablewrap" id="xtable"></div>
          <p class="small muted">Live: this table updates by itself. Reset deletes the attempt and its marks, so the student can start again while the exam is open.</p></section>
        <section class="panel" id="xmarking" hidden></section></div>`,s("#xtimes").addEventListener("submit",ge=>{ge.preventDefault();let le=new FormData(ge.target),De=new Date(String(le.get("opens"))).getTime(),de=new Date(String(le.get("closes"))).getTime(),Se=Math.round(+le.get("minutes"));if(!(de>De)||!(Se>0&&Se<=600)){o("Closes must be after Opens, and the limit 1 to 600 minutes.");return}dn({opensAt:De,closesAt:de,minutes:Se},"Times saved.")}),s("#xmonroot").addEventListener("click",uh));let J={in:0,locked:0,done:0,none:0};for(let{a:ge}of ae)ge?U(H,ge)?J.done++:ge.status==="locked"?J.locked++:J.in++:J.none++;let pe=(ge,le,De,de="btn")=>`<button class="${de}" data-act="${i(ge)}">${u.armed===ge?De:le}</button>`;s("#xhead").innerHTML=`<span class="eyebrow">Official exam \xB7 monitor</span><h1>${i(H.name)}</h1>
      <p><span class="chip ${z[G]}">${W[G]}</span> ${i(p(H.opensAt))} to ${i(p(H.closesAt))} \xB7 ${H.minutes} minutes \xB7 ${H.count} questions, ${H.total} points${H.needCode?` \xB7 access code <b class="mono" id="xcode">${i(u.code)}</b>`:""}${H.released?' \xB7 <span class="chip good">Results released</span>':""}</p>`,s("#xkpis").innerHTML=`<div class="kpi"><b>${J.in}</b><span class="small muted">working</span></div>
      <div class="kpi"><b class="${J.locked?"bad-t":""}">${J.locked}</b><span class="small muted">locked</span></div>
      <div class="kpi"><b>${J.done}</b><span class="small muted">handed in</span></div>
      <div class="kpi"><b>${J.none}</b><span class="small muted">not started</span></div>`;let ke=u.attempts.filter(ge=>U(H,ge)&&Tt(ge)<be().length).length;s("#xbtns").innerHTML=`${H.open?pe("close","Close it","Close it?"):pe("open","Open it","Open it?","btn primary")}
      ${G==="open"?pe("end","End for everyone now","End it for everyone?"):""}
      ${H.released?pe("hide","Hide results","Hide results?"):pe("release","Release results",ke?`${ke} not fully marked. Release anyway?`:"Release results?","btn primary")}
      <button class="btn" data-act="csv">Download CSV</button><a class="btn ghost" href="#teacher">Class tab</a>`;let xe=new Set(a("details.xexits[open]").map(ge=>ge.dataset.sid));s("#xtable").innerHTML=`<table class="xmon"><thead><tr><th>Student</th><th>Status</th><th class="num">Time left</th><th class="num">Answered</th><th>Exits</th><th class="num">Multiple choice</th><th class="num">Written</th><th></th></tr></thead><tbody>
        ${ae.map(({r:ge,a:le})=>{let De=le?fe(le):null,de=le?u.key.filter(en=>S(en,le.answers?.[en.id])).length:0,Se=be().length,je=le&&U(H,le);return`<tr data-sid="${i(ge.id)}" class="${le?.status==="locked"&&!je?"xrowlock":""}">
          <td><b>${i(ge.name||ge.login||ge.id)}</b>${le?.screens>1?' <span class="chip warn" title="A second screen was connected at the start">2 screens</span>':""}</td>
          <td>${ze(le)}</td>
          <td class="num mono" data-left="${le&&!je?i(le.id):""}"><span>${le&&!je?w(P(H,le)-l()):"\u2013"}</span>${le?.extra?` <span class="small muted">(+${le.extra})</span>`:""}</td>
          <td class="num">${le?`${de} / ${u.key.length}`:"\u2013"}</td>
          <td>${le?.exits?.length?`<details class="xexits" data-sid="${i(ge.id)}" ${xe.has(ge.id)?"open":""}><summary>${le.exits.length}</summary><ul class="small">${le.exits.map(en=>`<li>${i(new Date(en.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}))}: ${i(en.why)}</li>`).join("")}</ul></details>`:le?"0":"\u2013"}</td>
          <td class="num">${le?`${De.got} / ${De.max}`:"\u2013"}</td>
          <td class="num">${le&&Se&&je?`${Xt(le)} / ${H.total-De.max} <span class="small muted">(${Tt(le)} of ${Se} marked)</span>`:"\u2013"}</td>
          <td class="num" style="white-space:nowrap">${le?`${le.status==="locked"&&!je?`<button class="btn primary small" data-act="unlock:${i(le.id)}">Unlock</button> `:""}${je?"":`<button class="btn ghost small" data-act="more:${i(le.id)}">+5 min</button> ${pe("hand:"+le.id,"Hand in","Hand it in?","btn ghost small")} `}${je&&Se?`<button class="btn small" data-act="mark:${i(le.id)}">Mark</button> `:""}${pe("reset:"+le.id,"Reset","Delete the attempt?","btn ghost small")}`:""}</td></tr>`}).join("")}
      </tbody></table>`}function Et(){for(let H of a("[data-left]")){if(!H.dataset.left)continue;let G=u.attempts.find(ae=>ae.id===H.dataset.left);if(G){if(U(u.exam,G)){et();return}H.firstElementChild.textContent=w(P(u.exam,G)-l())}}}async function dn(H,G){try{await t.updateExam(u.exam.id,{...H}),o(G)}catch(ae){o("Not saved: "+(ae.code||ae.message))}}async function uh(H){let G=H.target.closest("[data-act]");if(!G||!u)return;let ae=G.dataset.act,[J,pe]=ae.split(/:(.*)/s),ke=u.exam,xe=pe?u.attempts.find(De=>De.id===pe):null;if(["close","end","hide","release","hand","reset"].includes(J)&&u.armed!==ae){u.armed=ae,et();return}u.armed=null;let le=async(De,de)=>{try{await t.teacherUpdateAttempt(xe.id,De),o(de)}catch(Se){o("Not saved: "+(Se.code||Se.message))}};if(J==="open")return dn({open:!0},"Open. Students can start inside the window.");if(J==="close")return dn({open:!1},"Closed to new starts.");if(J==="end")return dn({closesAt:Math.max(ke.opensAt+1,l())},"Ended. Open exams hand in within a minute.");if(J==="hide")return dn({released:!1},"Results hidden.");if(J==="release"){try{for(let De of u.attempts.filter(de=>U(ke,de)))await kr(De)}catch(De){o("Scores not saved: "+(De.code||De.message));return}return dn({released:!0},"Released. Students see their results on the exam's page.")}if(J==="csv")return ph();if(xe){if(J==="unlock")return le({status:"in",unlocks:(xe.unlocks||0)+1,lockReason:""},`Unlocked ${xe.name}.`);if(J==="more")return le({extra:(xe.extra||0)+5},`5 more minutes for ${xe.name}.`);if(J==="hand")return le({status:"submitted"},`Handed in ${xe.name}'s exam.`);if(J==="reset"){try{await t.deleteAttempt(xe.id),delete u.scores[xe.id],o("Reset. The student can start again while the exam is open.")}catch(De){o("Not reset: "+(De.code||De.message))}return}J==="mark"&&(u.marking=xe.id,xr(),s("#xmarking").scrollIntoView({block:"start"}))}}async function kr(H,G=ve(H)){let ae=fe(H),J={exam:u.exam.id,sid:H.sid,courses:u.exam.courses,mc:ae,marks:G,score:ae.got+be().reduce((pe,ke)=>pe+(G[ke.id]?G[ke.id].score*(ke.type==="fr"?ke.max:1):0),0),total:u.exam.total,by:e.displayName()||"",ts:l()};await t.saveScore(H.id,J),u.scores[H.id]={id:H.id,...J}}function xr(){let H=s("#xmarking");if(!H)return;let G=u.attempts.find(pe=>pe.id===u.marking);if(!G){H.hidden=!0;return}H.hidden=!1;let ae={...ve(G)},J=be();H.innerHTML=`<div class="row spread"><h2>Marking: ${i(G.name)}</h2><button class="btn ghost" id="xmclose">Close</button></div>
      <p class="small muted">Pick the level in each row and save. A saved mark can be redone. Multiple choice is scored by itself: ${fe(G).got} / ${fe(G).max}.</p>
      ${J.map(pe=>{let ke=ae[pe.id];return`<div class="panel" data-mitem="${i(pe.id)}"><div class="row"><span class="chip accent">${i(e.skillName(pe.skill))}</span>${ke?`<span class="chip good">marked ${ke.score*(pe.type==="fr"?pe.max:1)} / ${pe.max}</span>`:'<span class="chip warn">not marked</span>'}</div>
        ${e.itemHTML(pe,{mode:"mock",sourcesOpen:!1}).replace(/<label for="wr-[^"]*"[^>]*>[^<]*<\/label>\s*<textarea[^>]*><\/textarea>/,"")}
        <b>Answer</b><div class="your">${i(G.answers?.[pe.id]?.text||"(blank)")}</div><div class="xmarkarea"></div></div>`}).join("")}`,s("#xmclose").addEventListener("click",()=>{u.marking=null,H.hidden=!0});for(let pe of J){let ke=s(`[data-mitem="${CSS.escape(pe.id)}"] .xmarkarea`,H),xe=async(le,De)=>{ae[pe.id]={score:le,levels:De||[le]};try{await kr(G,ae),o("Saved."),et(),xr()}catch(de){o("Not saved: "+(de.code||de.message))}};pe.type==="fr"?e.scoreFR(ke,pe,le=>xe(le),{showExamples:!1}):pe.type==="wr"?e.scoreWR(ke,pe,G.answers?.[pe.id]?.text||"",xe,{showModel:!1}):e.scoreRubric(ke,pe,xe,{showModel:!1});let ge=ae[pe.id];ge?.levels&&ge.levels.forEach((le,De)=>{let de=s(`input[name="${pe.type==="fr"?`f-${pe.id}`:`r-${pe.id}-${De}`}"][value="${le}"]`,ke);de&&(de.checked=!0,de.dispatchEvent(new Event("change",{bubbles:!0})))}),a("button#savewr",ke).forEach(le=>{le.textContent="Save the mark",le.removeAttribute("id"),le.classList.add("xsavemark")}),a("p > b",ke).slice(0,1).forEach(le=>{le.textContent="Mark the answer."})}}function ph(){let H=u.exam,G=xe=>`"${String(xe??"").replace(/"/g,'""')}"`,J=[["Name","Email or id","Status","Started","Handed in","Exits","Unlocks","Extra minutes","Multiple choice","Written","Total",...u.key.map((xe,ge)=>`Q${ge+1} ${xe.id}`)].map(G).join(",")];for(let{r:xe,a:ge}of Ze()){let le=ge?fe(ge):null,De=ge?ge.status==="submitted"?"handed in":R(H,ge)?"time ran out":ge.status:"not started";J.push([xe.name||xe.login||xe.id,xe.email||xe.id,De,ge?new Date(ge.started).toLocaleString():"",ge?.submittedAt?new Date(ge.submittedAt).toLocaleString():"",ge?.exits?.length||0,ge?.unlocks||0,ge?.extra||0,le?le.got:"",ge?Xt(ge):"",ge?le.got+Xt(ge):"",...u.key.map(de=>{let Se=ge?.answers?.[de.id];if(!Se)return"";if(r(de))return Se.choice===void 0?"":Se.choice===de.answer?"right":"ABCD"[(de.order||Se.order||[]).indexOf(Se.choice)]||"wrong";let je=ve(ge)[de.id];return je?je.score*(de.type==="fr"?de.max:1):"unmarked"})].map(G).join(","))}let pe=new Blob([J.join(`
`)],{type:"text/csv"}),ke=document.createElement("a");ke.href=URL.createObjectURL(pe),ke.download=`${H.name.replace(/[^\w ]+/g,"")}.csv`,ke.click()}function mh(){return c?!1:(k(),!0)}return{load:X,homeHTML:v,renderExamPanel:N,renderExam:A,renderMonitor:he,leave:mh,taking:()=>!!c,all:()=>d}}var ld={id:"u1-vars",topic:"3.1",title:"Variables and assignments",minutes:25,taught:"2027-01-26",goals:["Read AP pseudocode's assignment arrow and say what each variable holds after each line","Trace a short code segment that changes the same variable more than once","Explain why a \u2190 b copies b's value and does not link the two variables"],blocks:[{type:"text",md:`On the AP exam, code is written in **AP pseudocode**, the language on the exam reference sheet. You have written all of this in C#. The ideas are the same; the symbols are different.

A **variable** is a named place that holds one value at a time. The exam assigns a value with an arrow:

- C#: \`int health = 10;\`
- AP pseudocode: \`health \u2190 10\`

Read the arrow as "gets": health gets 10. There is no type and no semicolon. The value on the right is worked out first, then stored in the variable on the left.`},{type:"pseudo",code:`health \u2190 10
attack \u2190 4
health \u2190 health - attack
DISPLAY(health)`,note:"Run it, then change attack to 7 and run it again. On a computer, type <- for the arrow."},{type:"text",md:`## One value at a time

A new assignment replaces the old value. The old value is gone, and nothing remembers it.

Trace this the way the exam expects: one line at a time, writing each variable's value after the line.

| Line | x | y |
| --- | --- | --- |
| \`x \u2190 3\` | 3 | |
| \`y \u2190 x + 2\` | 3 | 5 |
| \`x \u2190 y * 2\` | 10 | 5 |
| \`y \u2190 x - y\` | 10 | 5 |

The last line uses the values from just before it: 10 minus 5 is 5.`},{type:"note",kind:"trap",md:"`a \u2190 b` copies the value b holds **right now**. If b changes later, a does not change with it. Students who think the two variables are linked pick the wrong answer on swap questions."},{type:"pseudo",code:`a \u2190 5
b \u2190 8
temp \u2190 a
a \u2190 b
b \u2190 temp
DISPLAY(a)
DISPLAY(b)`,note:"This swaps a and b. Take out the line with temp and run it: both end as 8, because the first value of a is lost."},{type:"text",md:"## DISPLAY\n\n`DISPLAY(expression)` shows a value followed by a space. Two DISPLAY lines in a row show their values on one line, so the segment above shows `8 5`. The exam writes answers this way."},{type:"ap",md:"Variable questions ask what is displayed, or what a variable holds, after a few assignments. Make a trace table every time, even when the code is short: these questions are built so that a mental shortcut gives a wrong choice."},{type:"summary",items:["`x \u2190 expression` works out the right side, then stores it in x.","A variable holds one value; a new assignment replaces it.","`a \u2190 b` copies b's current value. Later changes to b do not change a.","Swapping two variables needs a third one to hold a value.","`DISPLAY(x)` shows x followed by a space."]}],practice:[{id:"u1v-01",type:"out",q:"What is displayed?",code:`score \u2190 7
score \u2190 score + 5
DISPLAY(score)`,answer:"12",why:"score starts at 7. The second line works out 7 + 5 and stores 12."},{id:"u1v-02",type:"mcq",q:"What is displayed?",code:`a \u2190 2
b \u2190 a * 3
a \u2190 b + a
DISPLAY(a)
DISPLAY(b)`,choices:["8 6","6 8","8 8","2 6"],answer:0,why:["b is 2 * 3, which is 6. Then a is 6 + 2, which is 8, and b is still 6.","This shows b first. The first DISPLAY shows a.","b does not change after its own line, so it stays 6.","a changes on the third line, from 2 to 8."]},{id:"u1v-03",type:"out",q:"What is displayed?",code:`x \u2190 4
y \u2190 x
x \u2190 9
DISPLAY(y)`,answer:"4",why:"y \u2190 x copied 4. Changing x to 9 later does not change y."},{id:"u1v-04",type:"mcq",q:"After this code segment runs, what are the values of p and q?",code:`p \u2190 1
q \u2190 6
p \u2190 q
q \u2190 p`,choices:["p is 6 and q is 6","p is 6 and q is 1","p is 1 and q is 6","p is 1 and q is 1"],answer:0,why:["p gets 6. Then q gets p, which is now 6. Without a third variable, the 1 is lost.","This would be a swap, which needs a third variable to keep the 1.","Both variables are changed by the last two lines.","p becomes 6 on the third line, and nothing sets it back."]},{id:"u1v-05",type:"out",q:"What is displayed?",code:`gold \u2190 20
cost \u2190 8
gold \u2190 gold - cost
gold \u2190 gold - cost
DISPLAY(gold)`,answer:"4",why:"20 minus 8 is 12, then 12 minus 8 is 4. Each line uses gold's newest value."},{id:"u1v-06",type:"mcq",q:"Which code segment swaps the values of a and b?",choices:[`temp \u2190 a
a \u2190 b
b \u2190 temp`,`a \u2190 b
b \u2190 a`,`temp \u2190 a
b \u2190 temp
a \u2190 b`,`b \u2190 a
temp \u2190 b
a \u2190 temp`],mono:!0,answer:0,why:["temp keeps a's first value, a gets b, then b gets the saved value.","After a \u2190 b, a's first value is gone, so both end with b's value.","b gets a's value before a is changed, then a gets b, which now holds a's value. Both end equal.","b gets a, temp gets that same value, and a gets it back. Both hold a's first value."]},{id:"u1v-07",type:"out",q:"What is displayed?",code:`n \u2190 3
n \u2190 n * n
n \u2190 n + 1
DISPLAY(n)`,answer:"10",why:"3 * 3 is 9, then 9 + 1 is 10."},{id:"u1v-08",type:"mcq",q:"What is displayed?",code:`m \u2190 5
k \u2190 m + 1
m \u2190 k * 2
k \u2190 m - k
DISPLAY(m)
DISPLAY(k)`,choices:["12 6","12 0","10 5","6 12"],answer:0,why:["k is 6, m is 12, then k is 12 minus 6, which is 6.","The last line subtracts the old k (6) from the new m (12), not k from itself.","m doubles k, which is 6, not m, which is 5.","This shows k first; the first DISPLAY shows m."]},{id:"u1v-09",type:"out",q:"What is displayed?",code:`lives \u2190 3
bonus \u2190 2
lives \u2190 lives + bonus
bonus \u2190 0
DISPLAY(lives)`,answer:"5",why:"lives becomes 5 before bonus changes. Setting bonus to 0 afterward does not change lives."},{id:"u1v-10",type:"mcq",q:"A program needs total to end with the value of total plus price. Which line does that?",choices:["total \u2190 total + price","total + price \u2190 total","price \u2190 total + price","total \u2190 price"],mono:!0,answer:0,why:["The right side is worked out with the old total, then stored back in total.","The left side of \u2190 must be a variable, not an expression.","This changes price and leaves total as it was.","This replaces total with price and loses the old total."]}]};var cd={id:"u1-math",topic:"3.3",title:"Mathematical expressions",minutes:25,taught:"2027-01-27",goals:["Evaluate expressions with + - * / and MOD in the right order","Use MOD to find a remainder, an even number, or the last digit","Explain what a sequence of steps does with numbers"],blocks:[{type:"text",md:"AP pseudocode has the arithmetic you know from C#: `+`, `-`, `*`, and `/`, plus **MOD** for the remainder.\n\nTwo differences from C# matter on the exam:\n\n- `/` always divides exactly. `7 / 2` is 3.5 on the exam, not 3 as with C# integers.\n- The remainder is written `a MOD b`, not `a % b`. `17 MOD 5` is 2, because 17 is 3 fives with 2 left over."},{type:"pseudo",code:`DISPLAY(7 / 2)
DISPLAY(17 MOD 5)
DISPLAY(20 MOD 4)
DISPLAY(3 MOD 8)`,note:"3 MOD 8 is 3: 8 goes into 3 zero times, with 3 left over."},{type:"text",md:"## Order of operations\n\nMOD has the same priority as `*` and `/`. They go first, left to right, then `+` and `-`. Parentheses change the order.\n\n| Expression | Work | Value |\n| --- | --- | --- |\n| `2 + 3 * 4` | 3 * 4 first | 14 |\n| `(2 + 3) * 4` | parentheses first | 20 |\n| `10 - 7 MOD 4` | 7 MOD 4 is 3 | 7 |\n| `12 / 4 * 3` | left to right | 9 |"},{type:"text",md:"## What MOD is used for\n\n- **Even or odd:** `n MOD 2` is 0 when n is even and 1 when n is odd.\n- **Divides evenly:** `a MOD b = 0` is true when b divides a.\n- **Last digit:** `n MOD 10` is the ones digit of a whole number.\n- **Wrapping around:** `(day + 1) MOD 7` cycles 0, 1, ..., 6, 0, 1, ..."},{type:"pseudo",code:`turn \u2190 5
turn \u2190 (turn + 1) MOD 6
DISPLAY(turn)
turn \u2190 (turn + 1) MOD 6
DISPLAY(turn)`,note:"After 5 comes 0: the turn counter wraps around a table of six players."},{type:"note",kind:"trap",md:"`a MOD b` is the remainder, not the quotient. `14 MOD 4` is 2, not 3. If you see 3, you divided instead."},{type:"ap",md:"Expect a few questions where an expression mixes MOD with + or *, and questions that ask which expression is true exactly when a number is even, or a multiple of something."},{type:"summary",items:["`/` divides exactly: `7 / 2` is 3.5.","`a MOD b` is the remainder when a is divided by b.","`*`, `/`, and MOD go before `+` and `-`; parentheses go first.","`n MOD 2 = 0` is true for even n.","`n MOD 10` is the last digit of a whole number n."]}],practice:[{id:"u1m-01",type:"out",q:"What is displayed?",code:"DISPLAY(23 MOD 5)",answer:"3",why:"23 is 4 fives (20) with 3 left over."},{id:"u1m-02",type:"out",q:"What is displayed?",code:"DISPLAY(4 + 6 * 2)",answer:"16",why:"6 * 2 is 12 first, then 4 + 12 is 16."},{id:"u1m-03",type:"mcq",q:"Which expression is true exactly when the whole number n is odd?",choices:["n MOD 2 = 1","n MOD 2 = 0","n / 2 = 1","n MOD 1 = 2"],mono:!0,answer:0,why:["An odd number leaves a remainder of 1 when divided by 2.","This is true when n is even.","n / 2 is 1 only when n is 2.","Any whole number MOD 1 is 0, never 2."]},{id:"u1m-04",type:"out",q:"What is displayed?",code:`x \u2190 17
y \u2190 x MOD 6
DISPLAY(x - y)`,answer:"12",why:"17 MOD 6 is 5, and 17 minus 5 is 12."},{id:"u1m-05",type:"mcq",q:"What is displayed?",code:"DISPLAY(9 / 2)",choices:["4.5","4","1","5"],answer:0,why:["On the exam, / divides exactly.","That is C# integer division. AP pseudocode keeps the .5.","1 is 9 MOD 2, the remainder.","The exam does not round."]},{id:"u1m-06",type:"out",q:"What is displayed?",code:`a \u2190 3
b \u2190 (a + 5) MOD 3
DISPLAY(b)`,answer:"2",why:"a + 5 is 8 first, because of the parentheses. 8 MOD 3 is 2."},{id:"u1m-07",type:"mcq",q:"A program stores a whole number in n. Which expression is the ones digit of n?",choices:["n MOD 10","n / 10","n MOD 1","10 MOD n"],mono:!0,answer:0,why:["Dividing by 10 leaves the ones digit as the remainder: 457 MOD 10 is 7.","457 / 10 is 45.7, not the ones digit.","Any whole number MOD 1 is 0.","10 MOD 457 is 10."]},{id:"u1m-08",type:"out",q:"What is displayed?",code:"DISPLAY(20 - 8 MOD 5 * 2)",answer:"14",why:"8 MOD 5 is 3, then 3 * 2 is 6, then 20 minus 6 is 14. MOD and * go left to right before -."},{id:"u1m-09",type:"mcq",q:"What is displayed?",code:`hour \u2190 22
hour \u2190 (hour + 5) MOD 24
DISPLAY(hour)`,choices:["3","27","1","22"],answer:0,why:["22 + 5 is 27, and 27 MOD 24 is 3: five hours after 10 PM is 3 AM.","27 is before the MOD. The MOD wraps it past 24.","27 / 24 is about 1.1; MOD keeps the remainder, 3.","The second line changes hour."]},{id:"u1m-10",type:"out",q:"What is displayed?",code:`p \u2190 10
q \u2190 4
DISPLAY(p / q)
DISPLAY(p MOD q)`,answer:"2.5 2",why:"10 / 4 is 2.5 exactly. 10 MOD 4 is 2, because 4 goes in twice with 2 left over."}]};var dd={id:"u1-strings",topic:"3.4",title:"Strings",minutes:20,taught:"2027-01-27",goals:["Join strings with a concat procedure and predict the result","Take part of a string with a substring procedure whose first position is 1","Read the definition of a string procedure the question gives you, and use it"],blocks:[{type:"text",md:'A **string** is text in double quotes: `"torch"`. The reference sheet has no symbol for joining or slicing strings, so an exam question that needs one **defines a procedure for you** in its stem. Read that definition every time.\n\nThis course uses the two the exam uses most:\n\n- `concat(a, b)` returns a and b joined. `concat("fire", "ball")` is `"fireball"`.\n- `substring(str, start, length)` returns `length` characters of str, starting at position `start`. **The first character is at position 1.** `substring("dungeon", 2, 3)` is `"ung"`.'},{type:"pseudo",code:`name \u2190 "Mote"
greeting \u2190 concat("Hi ", name)
DISPLAY(greeting)
DISPLAY(substring(name, 1, 2))`,note:'concat keeps every character, including the space inside "Hi ".'},{type:"text",md:'## Positions start at 1\n\nIn C#, the first character of a string is at index 0. On the AP exam, strings and lists both start at **1**.\n\n| Position | 1 | 2 | 3 | 4 | 5 |\n| --- | --- | --- | --- | --- | --- |\n| `"arrow"` | a | r | r | o | w |\n\nSo `substring("arrow", 3, 2)` is `"ro"`, and `substring("arrow", 5, 1)` is `"w"`.'},{type:"pseudo",code:`word \u2190 "slime"
first \u2190 substring(word, 1, 1)
rest \u2190 substring(word, 2, 4)
DISPLAY(concat(rest, first))`,note:'This moves the first letter to the end. Change word to "ogres" (five letters) and run it again.'},{type:"note",kind:"trap",md:"Counting from 0 is the most common miss. Write the positions above the letters before you answer, as in the table."},{type:"ap",md:"String questions give the procedure's definition in the stem, then ask what a call returns or what a short segment displays. Some combine concat and substring in one line: work from the innermost call outward."},{type:"summary",items:["A string is text in double quotes.","The exam defines string procedures in the question; read the definition first.","`concat(a, b)` joins a and b with nothing added between them.","`substring(str, start, length)` takes length characters starting at position start.","The first character of a string is at position 1."]}],practice:[{id:"u1s-01",type:"out",q:"What is displayed?",code:'DISPLAY(concat("rope", "walk"))',answer:"ropewalk",why:"concat joins the two strings with nothing between them."},{id:"u1s-02",type:"out",q:"What is displayed?",code:'DISPLAY(substring("potion", 3, 3))',answer:"tio",why:"Positions 3, 4, and 5 of potion are t, i, and o."},{id:"u1s-03",type:"mcq",q:'What does substring("lantern", 1, 4) return?',choices:['"lant"','"ante"','"lan"','"ntern"'],answer:0,why:["Four characters starting at position 1: l, a, n, t.","This starts at position 2, which is what counting from 0 gives.","This is three characters; the length is 4.","This starts at position 3."]},{id:"u1s-04",type:"out",q:"What is displayed?",code:`a \u2190 "Grub"
b \u2190 "Bat"
DISPLAY(concat(b, a))`,answer:"BatGrub",why:"concat(b, a) puts b first."},{id:"u1s-05",type:"mcq",q:"What is displayed?",code:`w \u2190 "wolf"
DISPLAY(concat(substring(w, 4, 1), substring(w, 1, 3)))`,choices:["fwol","wolf","lwol","fwolf"],answer:0,why:["Position 4 is f, and positions 1 to 3 are wol. Joined: fwol.","The last letter is moved to the front.","Position 4 of wolf is f. Position 3 is l.","The second substring has length 3, so it stops at o and l: wol."]},{id:"u1s-06",type:"out",q:"What is displayed?",code:`x \u2190 concat("ab", "cd")
DISPLAY(substring(x, 2, 2))`,answer:"bc",why:"x is abcd. Two characters from position 2 are b and c."},{id:"u1s-07",type:"mcq",q:'Which call returns "ash"?',choices:['substring("crash", 3, 3)','substring("crash", 2, 3)','substring("crash", 3, 2)','substring("crash", 4, 3)'],mono:!0,answer:0,why:["Positions 3, 4, 5 of crash are a, s, h.","This gives ras.","This gives as, only two characters.","Positions 4 to 6 go past the end of the five letters."]},{id:"u1s-08",type:"out",q:"What is displayed?",code:`s \u2190 "Ogre"
s \u2190 concat(s, "s")
DISPLAY(s)`,answer:"Ogres",why:'The second line joins s with "s" and stores the result back in s.'},{id:"u1s-09",type:"mcq",q:"The procedure initials(first, last) should return the first letter of each name, joined. Which line returns that?",choices:["RETURN(concat(substring(first, 1, 1), substring(last, 1, 1)))","RETURN(concat(substring(first, 0, 1), substring(last, 0, 1)))","RETURN(concat(first, last))","RETURN(substring(concat(first, last), 1, 2))"],mono:!0,answer:0,why:["Each substring takes one letter from position 1, and concat joins them.","Position 0 does not exist on the exam; strings start at 1.","This joins the whole names.","This takes the first two letters of the joined string, both from first."]},{id:"u1s-10",type:"out",q:"What is displayed?",code:`t \u2190 "torch"
DISPLAY(concat(substring(t, 1, 1), substring(t, 5, 1)))`,answer:"th",why:"Position 1 is t and position 5 is h."}]};var hd={id:"u1-bool",topic:"3.5",title:"Boolean expressions",minutes:25,taught:"2027-01-28",goals:["Evaluate comparisons with = \u2260 < > \u2264 \u2265","Evaluate NOT, AND, and OR, including combinations","Pick values that make a Boolean expression true or false"],blocks:[{type:"text",md:"A **Boolean** value is `true` or `false`. Comparisons make Boolean values:\n\n| AP pseudocode | C# | Means |\n| --- | --- | --- |\n| `a = b` | `a == b` | equal |\n| `a \u2260 b` | `a != b` | not equal |\n| `a < b`, `a > b` | same | less, greater |\n| `a \u2264 b`, `a \u2265 b` | `a <= b`, `a >= b` | at most, at least |\n\nOn the exam, a single `=` compares. It never assigns; the arrow assigns."},{type:"pseudo",code:`health \u2190 4
DISPLAY(health = 4)
DISPLAY(health \u2260 4)
DISPLAY(health \u2265 5)`,note:"Type != for \u2260 and >= for \u2265 on a keyboard."},{type:"text",md:"## NOT, AND, OR\n\n- `NOT x` is true when x is false.\n- `x AND y` is true only when both are true.\n- `x OR y` is true when at least one is true.\n\nNOT goes first, then AND, then OR, like C#'s `!`, `&&`, `||`. When in doubt, the exam adds parentheses."},{type:"pseudo",code:`hasKey \u2190 true
health \u2190 3
DISPLAY(hasKey AND health > 5)
DISPLAY(hasKey OR health > 5)
DISPLAY(NOT (health > 5))`,note:"Change health to 8 and predict all three lines before you run it."},{type:"text",md:"## Picking values\n\nMany questions ask for values that make an expression true, or false. For `x > 3 AND x < 8`, try a value inside the range (5: true), one on the edge (8: false, because 8 < 8 is false), and one outside (2: false)."},{type:"note",kind:"trap",md:"`NOT (a AND b)` is not the same as `NOT a AND NOT b`. When a is true and b is false, the first is true and the second is false. To flip an AND, flip each part **and** change AND to OR."},{type:"ap",md:"This topic shows up inside conditionals and loops all through the exam, and in the written response that asks for a Boolean expression and values that make it false (2025 Set 2, 2(a) on your Create Task)."},{type:"summary",items:["Comparisons give true or false; `=` compares and `\u2190` assigns.","`AND` is true only when both sides are true.","`OR` is true when at least one side is true.","`NOT` flips true and false.","Test values on the edges of a comparison: 8 < 8 is false."]}],practice:[{id:"u1b-01",type:"out",q:"What is displayed?",code:`x \u2190 7
DISPLAY(x > 3 AND x < 7)`,answer:"false",why:"7 > 3 is true, but 7 < 7 is false, and AND needs both."},{id:"u1b-02",type:"out",q:"What is displayed?",code:`a \u2190 2
b \u2190 9
DISPLAY(a = 3 OR b = 9)`,answer:"true",why:"a = 3 is false, but b = 9 is true, and OR needs only one."},{id:"u1b-03",type:"mcq",q:"For which value of n is (n \u2265 10) AND (n MOD 2 = 1) true?",choices:["11","10","9","12"],answer:0,why:["11 is at least 10, and 11 MOD 2 is 1.","10 is even: 10 MOD 2 is 0.","9 is less than 10.","12 is even."]},{id:"u1b-04",type:"out",q:"What is displayed?",code:`door \u2190 false
DISPLAY(NOT door)`,answer:"true",why:"NOT flips false to true."},{id:"u1b-05",type:"mcq",q:"Which expression is true exactly when health is between 1 and 10, including 1 and 10?",choices:["health \u2265 1 AND health \u2264 10","health \u2265 1 OR health \u2264 10","health > 1 AND health < 10","NOT (health \u2265 1)"],mono:!0,answer:0,why:["Both ends are included with \u2265 and \u2264, and AND requires both.","With OR, every number is at least 1 or at most 10, so this is always true.","This leaves out 1 and 10.","This is true for numbers below 1."]},{id:"u1b-06",type:"out",q:"What is displayed?",code:`p \u2190 true
q \u2190 false
DISPLAY(NOT p OR q)`,answer:"false",why:"NOT p is false, and q is false, so the OR is false."},{id:"u1b-07",type:"mcq",q:"Which expression has the same value as NOT (x > 5 AND y > 5) for every x and y?",choices:["x \u2264 5 OR y \u2264 5","x \u2264 5 AND y \u2264 5","x < 5 OR y < 5","NOT x > 5 AND y > 5"],mono:!0,answer:0,why:["Flip each comparison and change AND to OR.","When x is 9 and y is 2, the original is true and this is false.","x < 5 leaves out x = 5, where the original is true.","Here NOT applies only to the first part."]},{id:"u1b-08",type:"out",q:"What is displayed?",code:`gold \u2190 15
cost \u2190 15
DISPLAY(gold \u2265 cost)
DISPLAY(gold > cost)`,answer:"true false",why:"15 \u2265 15 is true; 15 > 15 is false."},{id:"u1b-09",type:"mcq",q:"What is displayed?",code:`a \u2190 4
b \u2190 6
DISPLAY((a + b = 10) AND NOT (a = b))`,choices:["true","false","10","an error"],answer:0,why:["a + b is 10, so the first part is true; a = b is false, so NOT makes it true.","Both parts are true.","The expression is a comparison, so it gives true or false.","Comparing numbers and using NOT on a Boolean is allowed."]},{id:"u1b-10",type:"out",q:"What is displayed?",code:`x \u2190 0
DISPLAY(x \u2260 0 OR x = 0)`,answer:"true",why:"Every value is either not 0 or 0, so this OR is always true."}]};var ud={id:"u1-cond",topic:"3.6",title:"Conditionals",minutes:25,taught:"2027-02-01",goals:["Read IF and IF ELSE in AP pseudocode, braces included","Predict which branch runs for given values","Write the condition that makes a segment behave as described"],blocks:[{type:"text",md:`A **conditional** runs a block only when its condition is true. The exam writes it with braces and parentheses, like C#, in capital letters:

\`\`\`
IF (condition)
{
  block runs when condition is true
}
ELSE
{
  block runs when condition is false
}
\`\`\`

The ELSE part is optional. Without it, nothing happens when the condition is false.`},{type:"pseudo",code:`health \u2190 3
IF (health \u2264 3)
{
  DISPLAY("Drink a potion")
}
ELSE
{
  DISPLAY("Keep going")
}`,note:"Change health to 4, then to 3 again. The boundary value is where conditionals go wrong."},{type:"text",md:`## Exactly one branch

In IF ELSE, exactly one of the two blocks runs, never both and never neither. With two separate IF statements in a row, both can run, one can, or none can: each is checked on its own.`},{type:"pseudo",code:`gold \u2190 30
IF (gold \u2265 20)
{
  gold \u2190 gold - 20
}
IF (gold \u2265 20)
{
  gold \u2190 gold - 20
}
DISPLAY(gold)`,note:"The second IF checks the new gold, 10, so it does not run."},{type:"note",kind:"trap",md:"In a segment with two IF statements, the first one can change a variable that the second one checks. Trace in order and use the newest values."},{type:"ap",md:'Expect segments that say what is displayed for given values, and questions that give a description ("display PASS when the score is at least 70") and ask which code does it. Check the boundary value in every choice.'},{type:"summary",items:["`IF (condition) { }` runs its block only when the condition is true.","In `IF ... ELSE`, exactly one block runs.","Two separate IF statements are checked one after the other, each with the newest values.","Test the boundary value, where \u2264 and < differ."]}],practice:[{id:"u1c-01",type:"out",q:"What is displayed?",code:`x \u2190 12
IF (x > 10)
{
  DISPLAY("big")
}
ELSE
{
  DISPLAY("small")
}`,answer:"big",why:"12 > 10 is true, so the first block runs."},{id:"u1c-02",type:"out",q:"What is displayed?",code:`n \u2190 5
IF (n MOD 2 = 0)
{
  n \u2190 n / 2
}
ELSE
{
  n \u2190 3 * n + 1
}
DISPLAY(n)`,answer:"16",why:"5 is odd, so the ELSE block runs: 3 * 5 + 1 is 16."},{id:"u1c-03",type:"mcq",q:"What is displayed?",code:`a \u2190 8
IF (a > 5)
{
  a \u2190 a - 5
}
IF (a > 5)
{
  a \u2190 a - 5
}
DISPLAY(a)`,choices:["3","-2","8","5"],answer:0,why:["The first IF makes a 3. The second checks 3 > 5, which is false.","This runs both blocks. The second IF checks the new a.","The first condition, 8 > 5, is true, so a changes.","a becomes 8 minus 5, which is 3."]},{id:"u1c-04",type:"mcq",q:'A game should display "Win" when score is 100 or more and "Try again" otherwise. Which condition goes in IF (?) before DISPLAY("Win")?',choices:["score \u2265 100","score > 100","score \u2264 100","score = 100"],mono:!0,answer:0,why:["100 itself wins, so \u2265 is needed.","A score of exactly 100 would show Try again.","This is true for low scores.","A score of 120 would show Try again."]},{id:"u1c-05",type:"out",q:"What is displayed?",code:`t \u2190 0
IF (t \u2260 0)
{
  DISPLAY(10 / t)
}
ELSE
{
  DISPLAY("none")
}`,answer:"none",why:"t \u2260 0 is false, so the ELSE block runs and the division never happens."},{id:"u1c-06",type:"mcq",cases:[["x \u2190 5",""],["x \u2190 3","low"],["x \u2190 7","high"],["x \u2190 0","low"]],q:"For which value of x does this segment display nothing?",code:`IF (x < 4)
{
  DISPLAY("low")
}
IF (x > 6)
{
  DISPLAY("high")
}`,choices:["5","3","7","0"],answer:0,why:["5 is neither less than 4 nor greater than 6.","3 < 4, so low is displayed.","7 > 6, so high is displayed.","0 < 4, so low is displayed."]},{id:"u1c-07",type:"out",q:"What is displayed?",code:`lives \u2190 1
damage \u2190 2
IF (damage \u2265 lives)
{
  lives \u2190 0
  DISPLAY("Game over")
}
DISPLAY(lives)`,answer:"Game over 0",why:"2 \u2265 1 is true, so lives becomes 0 and Game over is displayed. The last DISPLAY is outside the IF, so it always runs."},{id:"u1c-08",type:"mcq",q:"What is displayed?",code:`k \u2190 4
IF (k = 4 AND k > 5)
{
  DISPLAY("A")
}
ELSE
{
  DISPLAY("B")
}`,choices:["B","A","A B","nothing"],answer:0,why:["k > 5 is false, so the AND is false and the ELSE runs.","AND needs both parts true.","Only one block of an IF ELSE runs.","With ELSE, one of the blocks always runs."]},{id:"u1c-09",type:"out",q:"What is displayed?",code:`temp \u2190 30
msg \u2190 "mild"
IF (temp > 25)
{
  msg \u2190 "hot"
}
DISPLAY(msg)`,answer:"hot",why:"30 > 25, so msg is changed to hot before it is displayed."},{id:"u1c-10",type:"mcq",q:"Which segment always displays exactly one word, for every number x?",choices:[`IF (x > 0)
{
  DISPLAY("up")
}
ELSE
{
  DISPLAY("down")
}`,`IF (x > 0)
{
  DISPLAY("up")
}
IF (x < 0)
{
  DISPLAY("down")
}`,`IF (x > 0)
{
  DISPLAY("up")
}
IF (x \u2265 0)
{
  DISPLAY("down")
}`,`IF (x > 0)
{
  DISPLAY("up")
}`],mono:!0,answer:0,why:["IF ELSE runs exactly one block.","When x is 0, neither condition is true.","When x is 5, both conditions are true.","When x is -1, nothing is displayed."]}]};var pd={id:"u1-nested",topic:"3.7",title:"Nested conditionals",minutes:20,taught:"2027-02-01",goals:["Trace an IF inside another IF or inside an ELSE","Match a nested conditional to the description of what it does","Tell when a nested conditional and a single condition with AND do the same thing"],blocks:[{type:"text",md:`A **nested conditional** is an IF inside the block of another IF or ELSE. The inner IF is only reached when the outer branch runs.

The exam has no ELSE IF. To choose among three or more cases, it puts an IF inside the ELSE.`},{type:"pseudo",code:`score \u2190 82
IF (score \u2265 90)
{
  DISPLAY("A")
}
ELSE
{
  IF (score \u2265 80)
  {
    DISPLAY("B")
  }
  ELSE
  {
    DISPLAY("C")
  }
}`,note:"Try 95, 80, and 79. The inner IF only runs for scores under 90."},{type:"text",md:`## Trace from the outside in

Check the outer condition first. Only if its branch runs do you look at the inner one. A value can never reach an inner IF whose outer branch did not run.`},{type:"pseudo",code:`hasKey \u2190 true
health \u2190 2
IF (hasKey)
{
  IF (health > 3)
  {
    DISPLAY("Open the door")
  }
  ELSE
  {
    DISPLAY("Heal first")
  }
}
ELSE
{
  DISPLAY("Find the key")
}`,note:"An IF with no ELSE inside another IF does the same as one IF with AND: IF (hasKey AND health > 3)."},{type:"note",kind:"trap",md:"The order of cases matters. Checking `score \u2265 80` before `score \u2265 90` sends a 95 to the B branch, because the first true condition wins."},{type:"ap",md:"Nested-conditional questions ask what is displayed for a value, or which of four segments matches a description of three or four cases. Test one value from each case against every choice."},{type:"summary",items:["An inner IF runs only when its outer branch runs.","For three or more cases, the exam puts an IF inside the ELSE.","Check the most specific case first; the first true condition decides.","An IF inside an IF (no ELSE) works like one IF with AND."]}],practice:[{id:"u1n-01",type:"out",q:"What is displayed?",code:`x \u2190 5
IF (x > 3)
{
  IF (x > 8)
  {
    DISPLAY("huge")
  }
  ELSE
  {
    DISPLAY("medium")
  }
}
ELSE
{
  DISPLAY("tiny")
}`,answer:"medium",why:"5 > 3, so the outer IF runs. Inside, 5 > 8 is false, so the inner ELSE runs."},{id:"u1n-02",type:"out",q:"What is displayed?",code:`x \u2190 2
IF (x > 3)
{
  IF (x > 8)
  {
    DISPLAY("huge")
  }
  ELSE
  {
    DISPLAY("medium")
  }
}
ELSE
{
  DISPLAY("tiny")
}`,answer:"tiny",why:"2 > 3 is false, so the outer ELSE runs and the inner IF is never reached."},{id:"u1n-03",type:"mcq",q:"What is displayed?",code:`a \u2190 6
b \u2190 6
IF (a > b)
{
  DISPLAY("a")
}
ELSE
{
  IF (b > a)
  {
    DISPLAY("b")
  }
  ELSE
  {
    DISPLAY("tie")
  }
}`,choices:["tie","a","b","a tie"],answer:0,why:["Neither is greater, so both ELSE blocks run and tie is displayed.","6 > 6 is false.","6 > 6 is false here too.","Only one block of each IF ELSE runs."]},{id:"u1n-04",type:"mcq",q:`Which condition makes this segment do the same as the nested one?

IF (raining)
{
  IF (cold)
  {
    DISPLAY("coat")
  }
}`,choices:["IF (raining AND cold)","IF (raining OR cold)","IF (NOT raining AND cold)","IF (raining AND NOT cold)"],mono:!0,answer:0,why:["coat is displayed only when both are true.","With OR, a cold dry day would display coat.","This displays coat when it is not raining.","This displays coat when it is warm."]},{id:"u1n-05",type:"out",q:"What is displayed?",code:`gold \u2190 50
level \u2190 3
IF (level \u2265 5)
{
  DISPLAY("armor")
}
ELSE
{
  IF (gold \u2265 40)
  {
    DISPLAY("sword")
  }
  ELSE
  {
    DISPLAY("stick")
  }
}`,answer:"sword",why:"level 3 is not at least 5, so the ELSE runs. gold 50 is at least 40, so sword."},{id:"u1n-06",type:"mcq",cases:[["score \u2190 95","B"],["score \u2190 85","B"],["score \u2190 75","C"],["score \u2190 80","B"]],q:'This segment should display "A" for scores of 90 or more, "B" for 80 to 89, and "C" below 80. For which score does it display the wrong letter?',code:`IF (score \u2265 80)
{
  DISPLAY("B")
}
ELSE
{
  IF (score \u2265 90)
  {
    DISPLAY("A")
  }
  ELSE
  {
    DISPLAY("C")
  }
}`,choices:["95","85","75","80"],answer:0,why:["95 \u2265 80 is checked first, so it displays B. The A branch can never run.","85 displays B, which is right.","75 displays C, which is right.","80 displays B, which is right."]},{id:"u1n-07",type:"out",q:"What is displayed?",code:`n \u2190 15
IF (n MOD 3 = 0)
{
  IF (n MOD 5 = 0)
  {
    DISPLAY("both")
  }
  ELSE
  {
    DISPLAY("three")
  }
}
ELSE
{
  DISPLAY("neither")
}`,answer:"both",why:"15 divides by 3 and by 5."},{id:"u1n-08",type:"mcq",cases:[["n \u2190 9","three"],["n \u2190 30","both"],["n \u2190 10","neither"],["n \u2190 7","neither"]],q:'Which value of n makes this segment display "three"?',code:`IF (n MOD 3 = 0)
{
  IF (n MOD 5 = 0)
  {
    DISPLAY("both")
  }
  ELSE
  {
    DISPLAY("three")
  }
}
ELSE
{
  DISPLAY("neither")
}`,choices:["9","30","10","7"],answer:0,why:["9 divides by 3 but not by 5.","30 divides by both, so both is displayed.","10 does not divide by 3.","7 does not divide by 3."]},{id:"u1n-09",type:"out",q:"What is displayed?",code:`h \u2190 0
IF (h > 0)
{
  DISPLAY("alive")
}
ELSE
{
  IF (h = 0)
  {
    DISPLAY("down")
  }
}
DISPLAY("end")`,answer:"down end",why:"h > 0 is false, so the ELSE runs, and h = 0 is true. end is outside every IF."},{id:"u1n-10",type:"mcq",q:"What is displayed?",code:`x \u2190 4
y \u2190 9
IF (x > y)
{
  IF (x > 0)
  {
    DISPLAY("one")
  }
}
ELSE
{
  IF (y > 10)
  {
    DISPLAY("two")
  }
}`,choices:["nothing","one","two","one two"],answer:0,why:["x > y is false, so the outer ELSE runs, and 9 > 10 is false, so nothing is displayed.","The outer IF's block does not run, since 4 > 9 is false.","9 > 10 is false.","At most one branch of the outer IF runs."]}]};var md={id:"u1-iter",topic:"3.8",title:"Iteration",minutes:30,taught:"2027-02-02",goals:["Trace REPEAT n TIMES and REPEAT UNTIL loops with a table","Count how many times a loop body runs","Spot a loop that never ends, and say why"],blocks:[{type:"text",md:"The exam has two loops of its own (and FOR EACH, in the lists lessons):\n\n| AP pseudocode | Runs the block | Closest C# |\n| --- | --- | --- |\n| `REPEAT n TIMES { }` | exactly n times | `for (int i = 0; i < n; i++)` |\n| `REPEAT UNTIL (condition) { }` | until the condition is true | `while (!condition)` |\n\nREPEAT UNTIL is the opposite of a C# while: it **stops** when its condition becomes true. It checks the condition before each run, so if the condition is already true, the block runs zero times."},{type:"pseudo",code:`total \u2190 0
REPEAT 4 TIMES
{
  total \u2190 total + 5
}
DISPLAY(total)`,note:"The block runs 4 times: 5, 10, 15, 20."},{type:"pseudo",code:`health \u2190 10
turns \u2190 0
REPEAT UNTIL (health \u2264 0)
{
  health \u2190 health - 3
  turns \u2190 turns + 1
}
DISPLAY(turns)
DISPLAY(health)`,note:"Trace it: 7, 4, 1, -2. The loop stops when health \u2264 0 is true, after 4 turns."},{type:"text",md:`## Trace tables for loops

Write one row each time the block finishes. For the segment above:

| Run | health | turns |
| --- | --- | --- |
| start | 10 | 0 |
| 1 | 7 | 1 |
| 2 | 4 | 2 |
| 3 | 1 | 3 |
| 4 | -2 | 4 |

After run 4, health \u2264 0 is true, so the loop ends.`},{type:"note",kind:"trap",md:"A REPEAT UNTIL loop never ends if nothing in its block moves the condition toward true. `REPEAT UNTIL (x = 10)` with `x \u2190 x + 3` starting at 0 skips 10 (0, 3, 6, 9, 12, ...) and runs forever. The exam calls this an infinite loop."},{type:"ap",md:"Loop questions ask what is displayed, how many times a block runs, or which loop gives a result. Count carefully at the start and end: most wrong choices are off by one run."},{type:"summary",items:["`REPEAT n TIMES` runs its block exactly n times.","`REPEAT UNTIL (condition)` runs until the condition is true, checking before each run.","If the condition starts true, the block runs zero times.","Use a trace table with one row per run.","A loop whose condition can never become true is an infinite loop."]}],practice:[{id:"u1i-01",type:"out",q:"What is displayed?",code:`x \u2190 1
REPEAT 3 TIMES
{
  x \u2190 x * 2
}
DISPLAY(x)`,answer:"8",why:"1 doubles three times: 2, 4, 8."},{id:"u1i-02",type:"out",q:"What is displayed?",code:`n \u2190 0
REPEAT UNTIL (n > 10)
{
  n \u2190 n + 4
}
DISPLAY(n)`,answer:"12",why:"n goes 4, 8, 12. After 12, n > 10 is true and the loop stops."},{id:"u1i-03",type:"mcq",q:"How many times is the block of this loop run?",code:`k \u2190 20
REPEAT UNTIL (k < 5)
{
  k \u2190 k - 5
}`,choices:["4","3","5","20"],answer:0,why:["k goes 15, 10, 5, 0. Only after 0 is k < 5 true, so the block runs 4 times.","After three runs k is 5, and 5 < 5 is false, so it runs again.","After four runs k is 0, and the loop stops.","Each run subtracts 5, not 1."]},{id:"u1i-04",type:"out",q:"What is displayed?",code:`count \u2190 0
REPEAT 5 TIMES
{
  count \u2190 count + 2
}
DISPLAY(count)`,answer:"10",why:"The block adds 2 each time, five times."},{id:"u1i-05",type:"mcq",q:"Which loop never ends?",choices:[`x \u2190 1
REPEAT UNTIL (x = 10)
{
  x \u2190 x + 2
}`,`x \u2190 0
REPEAT UNTIL (x = 10)
{
  x \u2190 x + 2
}`,`x \u2190 1
REPEAT UNTIL (x > 10)
{
  x \u2190 x + 2
}`,`x \u2190 1
REPEAT 10 TIMES
{
  x \u2190 x + 2
}`],mono:!0,answer:0,why:["x takes the odd values 3, 5, 7, 9, 11, ... and is never 10.","From 0, adding 2 reaches 10.","x passes 10 and the condition becomes true.","REPEAT 10 TIMES always stops after 10 runs."]},{id:"u1i-06",type:"out",q:"What is displayed?",code:`a \u2190 5
REPEAT UNTIL (a = 5)
{
  a \u2190 a + 1
}
DISPLAY(a)`,answer:"5",why:"a = 5 is already true, so the block runs zero times."},{id:"u1i-07",type:"mcq",q:"What is displayed?",code:`sum \u2190 0
i \u2190 1
REPEAT 4 TIMES
{
  sum \u2190 sum + i
  i \u2190 i + 1
}
DISPLAY(sum)`,choices:["10","15","4","6"],answer:0,why:["sum adds 1, 2, 3, and 4.","This adds 1 to 5. The loop runs only 4 times.","4 is how many times the loop runs, not the sum.","6 is 1 + 2 + 3: one run too few."]},{id:"u1i-08",type:"out",q:"What is displayed?",code:`gold \u2190 100
REPEAT UNTIL (gold < 30)
{
  gold \u2190 gold / 2
}
DISPLAY(gold)`,answer:"25",why:"100, 50, 25. After 25, gold < 30 is true."},{id:"u1i-09",type:"mcq",q:"Which segment displays 5 4 3 2 1?",choices:[`n \u2190 5
REPEAT 5 TIMES
{
  DISPLAY(n)
  n \u2190 n - 1
}`,`n \u2190 5
REPEAT 5 TIMES
{
  n \u2190 n - 1
  DISPLAY(n)
}`,`n \u2190 5
REPEAT UNTIL (n = 1)
{
  DISPLAY(n)
  n \u2190 n - 1
}`,`n \u2190 1
REPEAT 5 TIMES
{
  DISPLAY(n)
  n \u2190 n + 1
}`],mono:!0,answer:0,why:["It displays before it subtracts: 5, 4, 3, 2, 1.","It subtracts first, so it displays 4 3 2 1 0.","It stops when n is 1, before displaying 1: 5 4 3 2.","This counts up: 1 2 3 4 5."]},{id:"u1i-10",type:"out",q:"What is displayed?",code:`x \u2190 3
y \u2190 0
REPEAT 3 TIMES
{
  y \u2190 y + x
  x \u2190 x + 1
}
DISPLAY(y)`,answer:"12",why:"y adds x each run, and x grows after each add: 3, then 4, then 5. 3 + 4 + 5 is 12."}]};var fd={id:"u1-abstraction",topic:"3.2",title:"Data abstraction",minutes:20,taught:"2027-02-03",goals:["Explain how a list is a data abstraction that manages complexity","Describe how code would change without the list","Read list literals and the 1-based index in AP pseudocode"],blocks:[{type:"text",md:'A **data abstraction** gives one name to a collection of data, so the program can treat it as one thing. A **list** is the data abstraction the exam uses most.\n\n`party \u2190 ["Rook", "Mote", "Hero"]` is one variable that holds three names. Code can work with the whole party without knowing how many members there are or what their names are.'},{type:"pseudo",code:`party \u2190 ["Rook", "Mote", "Hero"]
DISPLAY(party[1])
DISPLAY(LENGTH(party))`,note:"The first element is party[1], not party[0]. LENGTH gives the number of elements."},{type:"text",md:`## How a list manages complexity

Without the list, each name needs its own variable:

\`\`\`
name1 \u2190 "Rook"
name2 \u2190 "Mote"
name3 \u2190 "Hero"
\`\`\`

Then every action on the party repeats once per variable, and adding a fourth member means a new variable **and** a change to every line that uses the party. With the list, one loop handles any number of members, and adding a member is one APPEND.`},{type:"note",md:"This is the same idea as your Create Task's List section. The written response asks how the list manages complexity, then how the code would have to change without it. The answer above, separate variables and repeated code, is the shape of a full-credit answer."},{type:"text",md:"## Other abstractions you already use\n\nA variable is a small data abstraction: the name `health` stands for whatever number is stored. A procedure is an abstraction of steps (Unit 2). The exam asks you to recognize all three."},{type:"ap",md:"Multiple-choice questions ask which change a list makes easier, or which statement explains how a list manages complexity. The written response (2026 2(c), 2024 Set 1 2(c)) asks you to say it about your own list."},{type:"summary",items:["A data abstraction names a collection so it can be used as one thing.","A list holds any number of elements under one name.","Without the list, each element needs its own variable and repeated code.","On the exam, the first element of a list is at index 1."]}],practice:[{id:"u1a-01",type:"mcq",q:"A program stores 30 test scores in a list named scores instead of 30 separate variables. Which is the best explanation of how the list manages complexity?",choices:["One loop handles any number of scores.","The list makes each score use less memory.","The list sorts the scores as they are added.","The list keeps the scores from being changed by mistake."],answer:0,why:["This names what the abstraction does: one name, one loop, any number of scores.","Memory is not what the list simplifies.","A list keeps the order elements were added; it does not sort.","List elements can be changed."]},{id:"u1a-02",type:"out",q:"What is displayed?",code:`loot \u2190 ["rope", "torch", "arrow"]
DISPLAY(loot[2])`,answer:"torch",why:"Index 1 is rope and index 2 is torch."},{id:"u1a-03",type:"mcq",q:"A program keeps three player names in variables p1, p2, and p3, and displays each with its own line. The programmer adds a fourth player. Without a list, what has to change?",choices:["p4, plus a line wherever players are used","Nothing, because the program displays every player","Only the line that displays the last player","Only a new variable named p4, nothing else"],answer:0,why:["Each player is separate, so every place that uses the players needs a new line too.","The program only displays the variables it names.","Every place that uses the players needs the new player.","p4 is never displayed unless lines are added for it."]},{id:"u1a-04",type:"out",q:"What is displayed?",code:`monsters \u2190 ["Grub", "Bat", "Wolf", "Slime"]
DISPLAY(LENGTH(monsters))`,answer:"4",why:"LENGTH counts the elements: four."},{id:"u1a-05",type:"mcq",q:"What is displayed?",code:`h \u2190 [10, 7, 8]
DISPLAY(h[1] + h[3])`,choices:["18","17","15","an error"],answer:0,why:["h[1] is 10 and h[3] is 8.","17 is h[1] + h[2].","15 is h[2] + h[3].","Index 3 exists: the list has three elements."]},{id:"u1a-06",type:"mcq",q:"Which is a data abstraction?",choices:['inventory \u2190 ["key", "map"]','DISPLAY("key")',"REPEAT 2 TIMES","x = 5"],mono:!0,answer:0,why:["A list gives one name to a collection of data.","DISPLAY shows a value; it does not name data.","This is a loop.","This is a comparison."]},{id:"u1a-07",type:"out",q:"What is displayed?",code:`days \u2190 ["Mon", "Tue", "Wed"]
n \u2190 LENGTH(days)
DISPLAY(days[n])`,answer:"Wed",why:"n is 3, and index 3 is the last element."},{id:"u1a-08",type:"mcq",q:"Which statement about a list in AP pseudocode is true?",choices:["Its first index is 1.","Its first element is at index 0.","It must hold only numbers, never strings.","Its length is fixed when it is made."],answer:0,why:["The exam starts list indexes at 1.","That is C#; the exam starts at 1.","A list can hold strings, numbers, or Booleans.","APPEND, INSERT, and REMOVE change its length."]},{id:"u1a-09",type:"mcq",expectError:!0,q:"What happens when this segment runs?",code:`items \u2190 ["key", "map"]
DISPLAY(items[3])`,choices:["An error ends the program, because index 3 is out of range.","It displays map.","It displays nothing and keeps going.","It displays key."],answer:0,why:["The list has indexes 1 and 2 only. On the exam, an index out of range ends the program.","map is at index 2.","An index out of range is an error, not an empty value.","Indexes do not wrap around."]},{id:"u1a-10",type:"out",q:"What is displayed?",code:`scores \u2190 [70, 85, 90]
scores[2] \u2190 95
DISPLAY(scores[2])`,answer:"95",why:"scores[2] \u2190 95 replaces the element at index 2."}]};var gd={id:"u1-lists",topic:"3.10",title:"Lists: indexes and list procedures",minutes:30,taught:"2027-02-03",goals:["Use APPEND, INSERT, REMOVE, and LENGTH and predict the list after each","Read and change an element by its index, starting at 1","Recognize an index out of range before it happens"],blocks:[{type:"text",md:"The reference sheet gives four list procedures. Each one changes the list it is given, except LENGTH, which only reports:\n\n| Procedure | What it does | C# you know |\n| --- | --- | --- |\n| `APPEND(aList, value)` | adds value at the end | `aList.Add(value)` |\n| `INSERT(aList, i, value)` | puts value at index i; later elements move right | `aList.Insert(i - 1, value)` |\n| `REMOVE(aList, i)` | removes the element at index i; later elements move left | `aList.RemoveAt(i - 1)` |\n| `LENGTH(aList)` | the number of elements | `aList.Count` |\n\n`aList[i]` reads the element at index i, and `aList[i] \u2190 value` replaces it."},{type:"pseudo",code:`bag \u2190 ["rope", "torch"]
APPEND(bag, "arrow")
INSERT(bag, 1, "key")
DISPLAY(bag)
REMOVE(bag, 2)
DISPLAY(bag)
DISPLAY(LENGTH(bag))`,note:"Draw the list after each line. INSERT at 1 pushes everything right; REMOVE at 2 pulls everything after it left."},{type:"text",md:`## Indexes move

After INSERT or REMOVE, elements change index. In the segment above, torch starts at index 2, moves to 3 after the INSERT, and back to 2 after the REMOVE takes out rope. Questions that remove inside a loop are built on this.`},{type:"note",kind:"trap",md:"An index out of range ends the program. For a list of length n, the indexes are 1 to n. `INSERT(aList, i, value)` also allows i = n + 1, which puts value at the end."},{type:"pseudo",code:`nums \u2190 [4, 9, 2]
nums[2] \u2190 nums[1] + nums[3]
DISPLAY(nums)`,note:"The right side reads the list first: 4 + 2 is 6, then index 2 gets 6."},{type:"ap",md:'Expect segments with two or three list procedures in a row, then "What is displayed?" or "What does the list contain?". Write the list down after every line, with indexes above it.'},{type:"summary",items:["`APPEND` adds to the end; `INSERT` adds at an index; `REMOVE` takes out an index.","After INSERT or REMOVE, later elements change index.","`LENGTH(aList)` is the number of elements.","A list of length n has indexes 1 to n; anything else ends the program."]}],practice:[{id:"u1l-01",type:"out",q:"What is displayed?",code:`a \u2190 [3, 5]
APPEND(a, 8)
DISPLAY(a)`,answer:"[3, 5, 8]",why:"APPEND adds 8 to the end."},{id:"u1l-02",type:"out",q:"What is displayed?",code:`a \u2190 ["x", "y", "z"]
REMOVE(a, 1)
DISPLAY(a[1])`,answer:"y",why:"Removing index 1 takes out x, so y moves to index 1."},{id:"u1l-03",type:"mcq",q:"What is displayed?",code:`w \u2190 [1, 2, 3]
INSERT(w, 2, 9)
DISPLAY(w)`,choices:["[1, 9, 2, 3]","[1, 2, 9, 3]","[9, 1, 2, 3]","[1, 9, 3]"],answer:0,why:["9 goes in at index 2, and 2 and 3 move right.","This puts 9 at index 3.","This puts 9 at index 1.","INSERT adds an element; it does not replace one."]},{id:"u1l-04",type:"out",q:"What is displayed?",code:`q \u2190 [10, 20, 30, 40]
REMOVE(q, 2)
APPEND(q, 50)
DISPLAY(LENGTH(q))`,answer:"4",why:"REMOVE leaves 3 elements, and APPEND makes 4 again."},{id:"u1l-05",type:"mcq",q:"What is displayed?",code:`p \u2190 ["Grub", "Bat", "Wolf"]
p[3] \u2190 p[1]
DISPLAY(p)`,choices:['["Grub", "Bat", "Grub"]','["Wolf", "Bat", "Grub"]','["Grub", "Bat", "Wolf", "Grub"]','["Wolf", "Bat", "Wolf"]'],answer:0,why:["Index 3 is replaced with a copy of index 1. Index 1 does not change.","Assigning does not swap; index 1 keeps Grub.","Assigning to p[3] replaces Wolf; it does not add.","The copy goes from index 1 to index 3, not the other way."]},{id:"u1l-06",type:"mcq",q:"The list m has 5 elements. Which line ends the program with an error?",choices:["m[6] \u2190 0","DISPLAY(m[5])","INSERT(m, 6, 0)","REMOVE(m, LENGTH(m))"],mono:!0,answer:0,why:["Index 6 is out of range for a list of 5, so assigning to it ends the program.","Index 5 is the last element.","INSERT at LENGTH + 1 adds at the end, which is allowed.","LENGTH(m) is 5, and index 5 exists, so it can be removed."]},{id:"u1l-07",type:"out",q:"What is displayed?",code:`s \u2190 [2, 4, 6]
s[1] \u2190 s[2] * s[3]
DISPLAY(s[1])`,answer:"24",why:"4 * 6 is 24, which replaces the element at index 1."},{id:"u1l-08",type:"out",q:"What is displayed?",code:`t \u2190 []
APPEND(t, "a")
APPEND(t, "b")
INSERT(t, 1, "c")
DISPLAY(t)`,answer:'["c", "a", "b"]',why:"After two APPENDs the list is a, b. INSERT at 1 puts c first."},{id:"u1l-09",type:"mcq",q:"What is displayed?",code:`v \u2190 [5, 6, 7, 8]
REMOVE(v, 1)
REMOVE(v, 1)
DISPLAY(v)`,choices:["[7, 8]","[5, 6]","[6, 8]","[5, 7, 8]"],answer:0,why:["Each REMOVE at 1 takes out the current first element: 5, then 6.","REMOVE takes elements out; it does not keep the first two.","After the first REMOVE, 6 is at index 1, so the second REMOVE takes 6.","Both REMOVEs run."]},{id:"u1l-10",type:"out",q:"What is displayed?",code:`r \u2190 [9, 1]
APPEND(r, r[1] + r[2])
DISPLAY(r[LENGTH(r)])`,answer:"10",why:"r becomes [9, 1, 10]. LENGTH(r) is 3, and r[3] is 10."}]};var wd={id:"u1-traverse",topic:"3.10",title:"Lists: going through a list",minutes:30,taught:"2027-02-05",goals:["Trace FOR EACH over a list","Traverse a list by index with REPEAT and a counter","Write the common traversals: total, count, largest, and find"],blocks:[{type:"text",md:`**Traversing** a list means visiting its elements one at a time. The exam does it two ways.

**FOR EACH** gives you each element in order, like C#'s \`foreach\`:

\`\`\`
FOR EACH item IN aList
{
  block runs once per element, with item set to it
}
\`\`\``},{type:"pseudo",code:`health \u2190 [10, 0, 7, 3]
alive \u2190 0
FOR EACH h IN health
{
  IF (h > 0)
  {
    alive \u2190 alive + 1
  }
}
DISPLAY(alive)`,note:"This counts the elements that pass a test. It is CountAlive from Quest 12, in AP pseudocode."},{type:"text",md:`## By index

When the code needs the position, not only the value, it counts with its own variable. The first index is 1, and the last is LENGTH(aList):

\`\`\`
i \u2190 1
REPEAT LENGTH(aList) TIMES
{
  use aList[i]
  i \u2190 i + 1
}
\`\`\``},{type:"pseudo",code:`names \u2190 ["Rook", "Mote", "Hero"]
health \u2190 [10, 7, 8]
i \u2190 1
REPEAT LENGTH(names) TIMES
{
  DISPLAY(names[i])
  DISPLAY(health[i])
  i \u2190 i + 1
}`,note:"Parallel lists: the same index in both lists is one character, as in your crawler."},{type:"text",md:"## Four traversals to know by heart\n\n| Goal | Start | In the loop |\n| --- | --- | --- |\n| Total | `total \u2190 0` | `total \u2190 total + item` |\n| Count | `count \u2190 0` | `IF (test) { count \u2190 count + 1 }` |\n| Largest | `best \u2190 aList[1]` | `IF (item > best) { best \u2190 item }` |\n| Find | `found \u2190 false` | `IF (item = target) { found \u2190 true }` |"},{type:"note",kind:"trap",md:"Starting the largest at 0 fails when every element is negative. Start it at the first element. And a traversal by index that starts at 0 reads aList[0], which is out of range on the exam."},{type:"ap",md:"About a third of the exam's code questions traverse a list. Many give four nearly identical loops and ask which one totals, counts, or finds correctly; the differences are the start value and where the IF is."},{type:"summary",items:["`FOR EACH item IN aList` visits every element in order.","By index: start i at 1, repeat LENGTH(aList) times, add 1 to i each run.","Total, count, largest, and find each need the right start value.","Start the largest at the first element, not 0."]}],practice:[{id:"u1t-01",type:"out",q:"What is displayed?",code:`total \u2190 0
FOR EACH n IN [4, 1, 6]
{
  total \u2190 total + n
}
DISPLAY(total)`,answer:"11",why:"4 + 1 + 6 is 11."},{id:"u1t-02",type:"out",q:"What is displayed?",code:`words \u2190 ["bat", "ogre", "grub", "elf"]
count \u2190 0
FOR EACH w IN words
{
  IF (w \u2260 "grub")
  {
    count \u2190 count + 1
  }
}
DISPLAY(count)`,answer:"3",why:"Every word except grub is counted."},{id:"u1t-03",type:"mcq",q:"This segment should display the largest number in nums, which can hold negative numbers. Which line should replace <MISSING>?",code:`<MISSING>
FOR EACH n IN nums
{
  IF (n > best)
  {
    best \u2190 n
  }
}
DISPLAY(best)`,choices:["best \u2190 nums[1]","best \u2190 0","best \u2190 nums[0]","best \u2190 LENGTH(nums)"],mono:!0,answer:0,why:["The first element is a real value from the list, so any list works.","If every number is negative, 0 is displayed, which is not in the list.","Index 0 is out of range on the exam.","The length is a count, not an element."]},{id:"u1t-04",type:"out",q:"What is displayed?",code:`a \u2190 [3, 8, 2]
i \u2190 1
REPEAT LENGTH(a) TIMES
{
  a[i] \u2190 a[i] * 2
  i \u2190 i + 1
}
DISPLAY(a)`,answer:"[6, 16, 4]",why:"Each element is doubled in place, from index 1 to 3."},{id:"u1t-05",type:"mcq",q:"What is displayed?",code:`names \u2190 ["Rook", "Mote", "Hero"]
hp \u2190 [10, 0, 8]
i \u2190 1
REPEAT 3 TIMES
{
  IF (hp[i] = 0)
  {
    DISPLAY(names[i])
  }
  i \u2190 i + 1
}`,choices:["Mote","0","Rook","Hero"],answer:0,why:["Index 2 has 0 health, and names[2] is Mote.","The DISPLAY shows the name, not the health.","Rook has 10 health.","Hero has 8 health."]},{id:"u1t-06",type:"out",q:"What is displayed?",code:`found \u2190 false
FOR EACH item IN ["rope", "key", "torch"]
{
  IF (item = "key")
  {
    found \u2190 true
  }
}
DISPLAY(found)`,answer:"true",why:"key is in the list, so found becomes true and stays true."},{id:"u1t-07",type:"mcq",q:"What is displayed?",code:`found \u2190 false
FOR EACH item IN ["rope", "key", "torch"]
{
  IF (item = "key")
  {
    found \u2190 true
  }
  ELSE
  {
    found \u2190 false
  }
}
DISPLAY(found)`,choices:["false","true","key","torch"],answer:0,why:["The last element, torch, sets found back to false. Only the last check counts.","found is true after key, but torch changes it back.","found holds true or false.","found holds true or false."]},{id:"u1t-08",type:"out",q:"What is displayed?",code:`x \u2190 [5, 2, 9, 4]
i \u2190 LENGTH(x)
REPEAT LENGTH(x) TIMES
{
  DISPLAY(x[i])
  i \u2190 i - 1
}`,answer:"4 9 2 5",why:"i starts at the last index, 4, and counts down, so the list is displayed backward."},{id:"u1t-09",type:"mcq",q:"Which segment displays the sum of the elements of nums?",choices:[`s \u2190 0
FOR EACH n IN nums
{
  s \u2190 s + n
}
DISPLAY(s)`,`FOR EACH n IN nums
{
  s \u2190 0
  s \u2190 s + n
}
DISPLAY(s)`,`s \u2190 0
FOR EACH n IN nums
{
  s \u2190 s + n
  DISPLAY(s)
}`,`s \u2190 0
FOR EACH n IN nums
{
  s \u2190 n
}
DISPLAY(s)`],mono:!0,answer:0,why:["s starts at 0 once and adds every element.","s is reset to 0 every run, so only the last element is kept.","This displays every running total, not just the sum.","s \u2190 n replaces s instead of adding to it."]},{id:"u1t-10",type:"out",q:"What is displayed?",code:`scores \u2190 [70, 95, 88, 60]
high \u2190 0
FOR EACH s IN scores
{
  IF (s \u2265 85)
  {
    high \u2190 high + 1
  }
}
DISPLAY(high)`,answer:"2",why:"95 and 88 are at least 85."}]};var yd={id:"u1-algos",topic:"3.9",title:"Developing algorithms",minutes:30,taught:"2027-02-08",goals:["Tell whether two algorithms always give the same result","Build an algorithm from ones you know: total, count, largest, find","Find the input that makes a wrong algorithm fail"],blocks:[{type:"text",md:`An **algorithm** is a finite set of steps that solves a problem. Every algorithm is built from three parts:

- **Sequencing:** steps in order.
- **Selection:** IF, to choose a path.
- **Iteration:** a loop, to repeat steps.

Different algorithms can solve the same problem. Two algorithms are **equivalent** only if they give the same result for **every** input, not just the example in the question.`},{type:"pseudo",code:`// Two ways to display the larger of a and b
a \u2190 3
b \u2190 8
IF (a > b)
{
  DISPLAY(a)
}
ELSE
{
  DISPLAY(b)
}
big \u2190 a
IF (b > big)
{
  big \u2190 b
}
DISPLAY(big)`,note:"Both display 8. Try a \u2190 8 and b \u2190 8, then a \u2190 9: the two versions agree every time, so they are equivalent."},{type:"text",md:`## Testing a claim

To show two algorithms are **not** equivalent, one input where they differ is enough. Good inputs to try: equal values, the first or last element, an empty list, negative numbers, and the boundary of every comparison.`},{type:"pseudo",code:`nums \u2190 [-4, -2, -9]
best \u2190 0
FOR EACH n IN nums
{
  IF (n > best)
  {
    best \u2190 n
  }
}
DISPLAY(best)`,note:'This "largest" algorithm works on the examples people usually try, and displays 0 here. One input is enough to show it is wrong.'},{type:"text",md:`## Building from known pieces

Most new algorithms are known ones combined. The average is a total divided by a count. "Display the name of the strongest character" is the largest traversal, keeping the index too.`},{type:"pseudo",code:`names \u2190 ["Rook", "Mote", "Hero"]
attack \u2190 [4, 3, 5]
bestI \u2190 1
i \u2190 2
REPEAT LENGTH(attack) - 1 TIMES
{
  IF (attack[i] > attack[bestI])
  {
    bestI \u2190 i
  }
  i \u2190 i + 1
}
DISPLAY(names[bestI])`,note:"The largest traversal, keeping the index instead of the value, so the name can be found in the parallel list."},{type:"note",kind:"trap",md:'"Works for the example" is not "works." When a question asks which algorithm always gives the right answer, test each choice with an input built to break it.'},{type:"ap",md:'Expect pairs of algorithms with "Which is true?" choices about whether they always give the same result, and questions that ask which input shows a program is wrong. These questions reward trying edge cases.'},{type:"summary",items:["Every algorithm is sequencing, selection, and iteration.","Equivalent means the same result for every input.","One input where two algorithms differ proves they are not equivalent.","New algorithms are usually known ones combined: average is total divided by count."]}],practice:[{id:"u1g-01",type:"mcq",q:"Algorithm A displays x * 2. Algorithm B displays x + x. Which is true?",choices:["They always match.","They differ when x is negative.","They differ when x is 0.","They differ when x is not a whole number."],answer:0,why:["Doubling and adding a number to itself are the same for every number.","-3 * 2 and -3 + -3 are both -6.","Both are 0.","2.5 * 2 and 2.5 + 2.5 are both 5."]},{id:"u1g-02",type:"mcq",cases:[["nums \u2190 [150, 200]","100"],["nums \u2190 [5, 3]","3"],["nums \u2190 [99, 100]","99"],["nums \u2190 [-1, 0]","-1"]],q:"Which input shows that this segment does not always display the smallest element of nums?",code:`small \u2190 100
FOR EACH n IN nums
{
  IF (n < small)
  {
    small \u2190 n
  }
}
DISPLAY(small)`,choices:["[150, 200]","[5, 3]","[99, 100]","[-1, 0]"],answer:0,why:["No element is below 100, so 100 is displayed, and 100 is not in the list.","It displays 3, which is right.","It displays 99, which is right.","It displays -1, which is right."]},{id:"u1g-03",type:"out",q:"What is displayed?",code:`nums \u2190 [6, 2, 7]
total \u2190 0
FOR EACH n IN nums
{
  total \u2190 total + n
}
DISPLAY(total / LENGTH(nums))`,answer:"5",why:"The total is 15 and there are 3 elements: 15 / 3 is 5."},{id:"u1g-04",type:"mcq",q:"Which three building blocks make up every algorithm?",choices:["Sequencing, selection, and iteration","Variables, lists, strings, and procedures","Input, output, storage, and a display screen","Loops, lists, strings, and Boolean values"],answer:0,why:["Steps in order, choices with IF, and repetition with loops.","These are ways to store data and name steps, not the control parts of an algorithm.","These describe a computer, not an algorithm's structure.","Lists and strings are data."]},{id:"u1g-05",type:"mcq",q:'Segment 1 is IF (x > 5) { DISPLAY("yes") } ELSE { DISPLAY("no") }. Segment 2 is IF (x \u2264 5) { DISPLAY("no") } ELSE { DISPLAY("yes") }. Which is true?',choices:["They always match.","They differ when x is 5.","They differ when x is 6.","Segment 2 never displays yes."],answer:0,why:["x \u2264 5 is exactly the opposite of x > 5, and the branches are swapped too.","At 5, both display no.","At 6, both display yes.","Segment 2 displays yes for every x above 5."]},{id:"u1g-06",type:"out",q:"What is displayed?",code:`names \u2190 ["Grub", "Wolf", "Bat"]
hp \u2190 [3, 9, 2]
bestI \u2190 1
i \u2190 2
REPEAT 2 TIMES
{
  IF (hp[i] > hp[bestI])
  {
    bestI \u2190 i
  }
  i \u2190 i + 1
}
DISPLAY(names[bestI])`,answer:"Wolf",why:"Wolf has the most health, 9, at index 2."},{id:"u1g-07",type:"mcq",q:"A programmer wants to display how many elements of a list are even. Which known algorithms does this combine?",choices:["Counting, with MOD in the test","A swap of two elements, then a find","A total, then divided by the length","The largest, with MOD in its test"],answer:0,why:["Count the elements whose value MOD 2 is 0.","Nothing needs swapping or finding one element.","That is an average.","The largest finds one value, not a count."]},{id:"u1g-08",type:"out",q:"What is displayed?",code:`nums \u2190 [4, 7, 10, 3]
evens \u2190 0
FOR EACH n IN nums
{
  IF (n MOD 2 = 0)
  {
    evens \u2190 evens + 1
  }
}
DISPLAY(evens)`,answer:"2",why:"4 and 10 are even."},{id:"u1g-09",type:"mcq",cases:[[`list \u2190 [1, 2, 3]
target \u2190 1`,"false"],[`list \u2190 [1, 2, 3]
target \u2190 3`,"true"],[`list \u2190 [1, 2, 3]
target \u2190 7`,"false"],[`list \u2190 [5]
target \u2190 5`,"true"]],q:"Which input shows this segment does not always display whether target is in list?",code:`found \u2190 false
FOR EACH item IN list
{
  IF (item = target)
  {
    found \u2190 true
  }
  ELSE
  {
    found \u2190 false
  }
}
DISPLAY(found)`,choices:["list is [1, 2, 3] and target is 1","list is [1, 2, 3] and target is 3","list is [1, 2, 3] and target is 7","list is [5] and target is 5"],answer:0,why:["found becomes true at 1, then 2 and 3 set it back to false. It displays false though 1 is in the list.","3 is last, so found ends true, which is right.","7 is not in the list, and it displays false, which is right.","The only element matches, so it displays true, which is right."]},{id:"u1g-10",type:"out",q:"What is displayed?",code:`a \u2190 7
b \u2190 7
big \u2190 a
IF (b > big)
{
  big \u2190 b
}
DISPLAY(big)`,answer:"7",why:"b > big is false when they are equal, so big stays 7, which is still the larger value."}]};var us={"1.1":"Collaboration","1.2":"Program function and purpose","1.3":"Program design and development","1.4":"Identifying and correcting errors","2.1":"Binary numbers","2.2":"Data compression","2.3":"Extracting information from data","2.4":"Using programs with data","3.1":"Variables and assignments","3.2":"Data abstraction","3.3":"Mathematical expressions","3.4":"Strings","3.5":"Boolean expressions","3.6":"Conditionals","3.7":"Nested conditionals","3.8":"Iteration","3.9":"Developing algorithms","3.10":"Lists","3.11":"Binary search","3.12":"Calling procedures","3.13":"Developing procedures","3.14":"Libraries","3.15":"Random values","3.16":"Simulations","3.17":"Algorithmic efficiency","3.18":"Undecidable problems","4.1":"The Internet","4.2":"Fault tolerance","4.3":"Parallel and distributed computing","5.1":"Beneficial and harmful effects","5.2":"Digital divide","5.3":"Computing bias","5.4":"Crowdsourcing","5.5":"Legal and ethical concerns","5.6":"Safe computing"},sn=[{n:1,title:"Programming in AP pseudocode, part 1",bigIdea:"Big Idea 3",weight:"30 to 35% of the exam, with unit 2",topics:["3.1","3.3","3.4","3.5","3.6","3.7","3.8","3.2","3.10","3.9"],masteredBy:"2027-02-09",test:{name:"Quiz P1",date:"2027-02-11"},lessons:[ld,cd,dd,hd,ud,pd,md,fd,gd,wd,yd],quizzes:[{after:"u1-bool",topics:["3.1","3.3","3.4","3.5"]},{after:"u1-traverse",topics:["3.6","3.7","3.8","3.2","3.10"]}]},{n:2,title:"Programming in AP pseudocode, part 2",bigIdea:"Big Idea 3",weight:"30 to 35% of the exam, with unit 1",topics:["3.11","3.12","3.13","3.14","3.15","3.16","3.17","3.18"],masteredBy:"2027-02-19",test:{name:"Big Idea 3 test",date:"2027-02-22"},lessons:[],quizzes:[]},{n:3,title:"Creative development",bigIdea:"Big Idea 1",weight:"10 to 13% of the exam",topics:["1.1","1.2","1.3","1.4"],masteredBy:"2027-02-25",test:{name:"Quiz CD",date:"2027-02-25"},lessons:[],quizzes:[]},{n:4,title:"Data",bigIdea:"Big Idea 2",weight:"17 to 22% of the exam",topics:["2.1","2.2","2.3","2.4"],masteredBy:"2027-03-12",test:{name:"Big Idea 2 test",date:"2027-03-16"},lessons:[],quizzes:[]},{n:5,title:"Computer networks",bigIdea:"Big Idea 4",weight:"11 to 15% of the exam",topics:["4.1","4.2","4.3"],masteredBy:"2027-04-09",test:{name:"Big Idea 4 test",date:"2027-04-12"},lessons:[],quizzes:[]},{n:6,title:"Impact of computing",bigIdea:"Big Idea 5",weight:"21 to 26% of the exam",topics:["5.1","5.2","5.3","5.4","5.5","5.6"],masteredBy:"2027-04-21",test:{name:"Big Idea 5 test",date:"2027-04-22"},lessons:[],quizzes:[]}],Ms=sn.flatMap(e=>e.lessons.map(t=>({...t,unit:e.n}))),da=Object.fromEntries(Ms.map(e=>[e.id,e])),ca={},bd;for(let e of Ms)for(let t of e.practice)(ca[bd=e.topic]||(ca[bd]=[])).push({...t,topic:e.topic,lesson:e.id});var Re=class extends Error{constructor(t,n){super(t),this.line=n}},J0=new Set(["IF","ELSE","REPEAT","TIMES","UNTIL","FOR","EACH","IN","PROCEDURE","RETURN","NOT","AND","OR","MOD","true","false"]),ep=[["<-","\u2190"],["!=","\u2260"],[">=","\u2265"],["<=","\u2264"],["\u2190","\u2190"],["\u2260","\u2260"],["\u2265","\u2265"],["\u2264","\u2264"],["(","("],[")",")"],["[","["],["]","]"],["{","{"],["}","}"],[",",","],["+","+"],["-","-"],["*","*"],["/","/"],["=","="],["<","<"],[">",">"]];function tp(e){let t=[],n=String(e).replace(/\r\n?/g,`
`).replace(/[“”]/g,'"').replace(/[−–]/g,"-"),s=0,a=1;for(;s<n.length;){let i=n[s];if(i===`
`){t.push({t:"nl",line:a}),a++,s++;continue}if(i===" "||i==="	"){s++;continue}if(i==="/"&&n[s+1]==="/"){for(;s<n.length&&n[s]!==`
`;)s++;continue}if(/[0-9]/.test(i)||i==="."&&/[0-9]/.test(n[s+1]||"")){let r=s;for(;r<n.length&&/[0-9.]/.test(n[r]);)r++;t.push({t:"num",v:Number(n.slice(s,r)),line:a}),s=r;continue}if(/[A-Za-z_]/.test(i)){let r=s;for(;r<n.length&&/[A-Za-z0-9_]/.test(n[r]);)r++;let d=n.slice(s,r);t.push(J0.has(d)?{t:"kw",v:d,line:a}:{t:"id",v:d,line:a}),s=r;continue}if(i==='"'){let r=s+1;for(;r<n.length&&n[r]!=='"'&&n[r]!==`
`;)r++;if(n[r]!=='"')throw new Re('A string starts with " but never ends on this line.',a);t.push({t:"str",v:n.slice(s+1,r),line:a}),s=r+1;continue}let o=ep.find(([r])=>n.startsWith(r,s));if(o){t.push({t:"sym",v:o[1],line:a}),s+=o[0].length;continue}throw new Re(`The character ${i} is not part of AP pseudocode.`,a)}return t.push({t:"eof",line:a}),t}function np(e){let t=tp(e),n=0,s=(P=0)=>t[n+P],a=(P,R)=>s().t===P&&(R===void 0||s().v===R),i=()=>t[n++],o=()=>{for(;a("nl");)n++},r=(P,R,U)=>{if(!a(P,R))throw new Re(`Expected ${U||R||P} here${s().t==="eof"?", but the code ends":s().v!==void 0?`, not ${s().v}`:""}.`,s().line);return i()};function d(){o(),r("sym","{","{");let P=[];for(o();!a("sym","}");){if(a("eof"))throw new Re("A block that starts with { never ends with }.",s().line);P.push(c()),o()}return i(),P}function c(){let P=s(),R=P.line;if(P.t==="kw"&&P.v==="IF"){i(),r("sym","(","( after IF");let U=u();r("sym",")",") to close the IF condition");let S=d(),X=null,j=n;return o(),a("kw","ELSE")?(i(),a("kw","IF")?X=[c()]:X=d()):n=j,{s:"if",cond:U,then:S,els:X,line:R}}if(P.t==="kw"&&P.v==="REPEAT"){if(i(),a("kw","UNTIL")){i(),r("sym","(","( after REPEAT UNTIL");let S=u();return r("sym",")",") to close the REPEAT UNTIL condition"),{s:"until",cond:S,body:d(),line:R}}let U=u();return r("kw","TIMES","TIMES after REPEAT n"),{s:"times",n:U,body:d(),line:R}}if(P.t==="kw"&&P.v==="FOR"){i(),r("kw","EACH","EACH after FOR");let U=r("id",void 0,"a variable name after FOR EACH").v;r("kw","IN","IN after the variable");let S=u();return{s:"foreach",v:U,list:S,body:d(),line:R}}if(P.t==="kw"&&P.v==="PROCEDURE"){i();let U=r("id",void 0,"the procedure's name").v;r("sym","(","( after the procedure's name");let S=[];if(!a("sym",")"))do S.push(r("id",void 0,"a parameter name").v);while(a("sym",",")&&i());return r("sym",")",") to close the parameter list"),{s:"proc",name:U,params:S,body:d(),line:R}}if(P.t==="kw"&&P.v==="RETURN")return i(),a("nl")||a("sym","}")?{s:"return",e:null,line:R}:{s:"return",e:u(),line:R};if(P.t==="id"){let U=n,S=y(W());if(a("sym","\u2190")){if(S.e!=="var"&&S.e!=="index")throw new Re("Only a variable or a list element can be on the left of \u2190.",R);return i(),{s:"assign",target:S,e:u(),line:R}}if(S.e==="call")return{s:"expr",e:S,line:R};n=U}throw new Re(s().t==="eof"?"The code ends in the middle of a statement.":`This line does not start a statement AP pseudocode knows${s().v!==void 0?` (it starts with ${s().v})`:""}.`,R)}function u(){return m()}function m(){let P=l();for(;a("kw","OR");){let R=i().line;P={e:"bin",op:"OR",l:P,r:l(),line:R}}return P}function l(){let P=p();for(;a("kw","AND");){let R=i().line;P={e:"bin",op:"AND",l:P,r:p(),line:R}}return P}function p(){if(a("kw","NOT")){let P=i().line;return{e:"not",x:p(),line:P}}return w()}function w(){let P=x();for(;s().t==="sym"&&["=","\u2260","<",">","\u2264","\u2265"].includes(s().v);){let R=i();P={e:"bin",op:R.v,l:P,r:x(),line:R.line}}return P}function x(){let P=k();for(;a("sym","+")||a("sym","-");){let R=i();P={e:"bin",op:R.v,l:P,r:k(),line:R.line}}return P}function k(){let P=T();for(;a("sym","*")||a("sym","/")||a("kw","MOD");){let R=i();P={e:"bin",op:R.v,l:P,r:T(),line:R.line}}return P}function T(){if(a("sym","-")){let P=i().line;return{e:"neg",x:T(),line:P}}return y(W())}function y(P){for(;a("sym","[");){let R=i().line,U=u();r("sym","]","] to close the index"),P={e:"index",list:P,i:U,line:R}}return P}function W(){let P=s();if(P.t==="num")return i(),{e:"lit",v:P.v};if(P.t==="str")return i(),{e:"lit",v:P.v};if(P.t==="kw"&&(P.v==="true"||P.v==="false"))return i(),{e:"lit",v:P.v==="true"};if(P.t==="sym"&&P.v==="("){i();let R=u();return r("sym",")",")"),R}if(P.t==="sym"&&P.v==="["){i();let R=[];if(!a("sym","]"))do R.push(u());while(a("sym",",")&&i());return r("sym","]","] to close the list"),{e:"list",items:R,line:P.line}}if(P.t==="id"){if(i(),a("sym","(")){i();let R=[];if(!a("sym",")"))do R.push(u());while(a("sym",",")&&i());return r("sym",")",") to close the call"),{e:"call",name:P.v,args:R,line:P.line}}return{e:"var",name:P.v,line:P.line}}throw new Re(P.t==="eof"?"The code ends in the middle of an expression.":P.t==="nl"?"This line ends in the middle of an expression.":`${P.v} cannot start an expression.`,P.line)}let z=[];for(o();!a("eof");){if(z.push(c()),!a("eof")&&!a("nl")&&!a("sym","}"))throw new Re(`Something follows the end of this statement (${s().v??s().t}).`,s().line);o()}return z}function An(e){return Array.isArray(e)?"["+e.map(t=>typeof t=="string"?`"${t}"`:An(t)).join(", ")+"]":typeof e=="number"?Number.isInteger(e)?String(e):String(Math.round(e*1e6)/1e6):typeof e=="boolean"?e?"true":"false":e==null?"(no value)":String(e)}var ha=e=>Array.isArray(e)?"a list":typeof e=="number"?"a number":typeof e=="boolean"?"a Boolean":typeof e=="string"?"a string":"no value",Uo={"^":[-1,0],">":[0,1],v:[1,0],"<":[0,-1]},vd=["^",">","v","<"];function sp(e){if(!e)return null;let t=e.map(r=>r.split("")),n=-1,s=-1,a="^";if(t.forEach((r,d)=>r.forEach((c,u)=>{Uo[c]&&(n=d,s=u,a=c,r[u]=".")})),n<0)throw new Re("The grid has no robot (^, >, v, or <).",0);let i=(r,d)=>r>=0&&d>=0&&r<t.length&&d<t[r].length&&t[r][d]!=="#",o=(r,d)=>vd[(vd.indexOf(r)+d+4)%4];return{get state(){return{r:n,c:s,d:a}},view(){return t.map((r,d)=>r.map((c,u)=>d===n&&u===s?a:c).join(""))},atGoal(){return t[n][s]==="G"},forward(r){let[d,c]=Uo[a];if(!i(n+d,s+c))throw new Re("MOVE_FORWARD() would move the robot off the grid or into a blocked square, so the program ends.",r);n+=d,s+=c},left(){a=o(a,-1)},right(){a=o(a,1)},can(r,d){let c={forward:0,right:1,backward:2,left:-1}[r];if(c===void 0)throw new Re(`CAN_MOVE takes left, right, forward, or backward, not ${An(r)}.`,d);let[u,m]=Uo[o(a,c)];return i(n+u,s+m)}}}var ua=class{constructor(t){this.v=t}};function kd(e,t={}){let n,s=[];try{n=np(e)}catch(v){if(v instanceof Re)return{ok:!1,out:"",error:{message:v.message,line:v.line},vars:[],robot:null};throw v}let a=[...t.input||[]],i=t.random||Math.random,o=t.maxSteps||2e5,r=0,d={},c=new Map,u=null;try{u=sp(t.grid)}catch(v){return{ok:!1,out:"",error:{message:v.message,line:0},vars:[],robot:null}}(v=>v.forEach(A=>{A.s==="proc"&&(d[A.name]=A)}))(n);let l=v=>{if(++r>o)throw new Re(`Stopped after ${o.toLocaleString("en-US")} steps. A loop that never ends looks like this: check that something in the loop moves it toward its end.`,v)},p=(v,A,I)=>{if(typeof v!="number")throw new Re(`${I} needs a number, and this is ${ha(v)} (${An(v)}).`,A);return v},w=(v,A,I)=>{if(typeof v!="boolean")throw new Re(`${I} needs true or false, and this is ${ha(v)} (${An(v)}).`,A);return v},x=(v,A,I)=>{if(!Array.isArray(v))throw new Re(`${I} needs a list, and this is ${ha(v)} (${An(v)}).`,A);return v},k=(v,A,I,M=v.length)=>{if(p(A,I,"A list index"),!Number.isInteger(A)||A<1||A>M)throw new Re(`The index ${An(A)} is out of range: this list has ${v.length} element${v.length===1?"":"s"}, at indexes 1 to ${v.length}. An index out of range ends the program.`,I);return A},T=v=>Array.isArray(v)?v.map(T):v;function y(v,A,I){if(v.has(A))return v.get(A);if(v!==c&&c.has(A))return c.get(A);throw new Re(`${A} has no value yet. Assign it with ${A} \u2190 ... before this line uses it.`,I)}function W(v,A,I){v!==c&&!v.has(A)&&c.has(A)?c.set(A,I):v.set(A,I)}let z={DISPLAY:(v,A)=>{if(v.length!==1)throw new Re("DISPLAY takes one value.",A);s.push(An(v[0])+" ")},INPUT:(v,A)=>{if(v.length)throw new Re("INPUT() takes no values.",A);if(!a.length)throw new Re("INPUT() was called, and there is no input left.",A);let I=a.shift();return I!==""&&!isNaN(Number(I))?Number(I):I},RANDOM:(v,A)=>{let[I,M]=[p(v[0],A,"RANDOM"),p(v[1],A,"RANDOM")];if(!Number.isInteger(I)||!Number.isInteger(M)||I>M)throw new Re("RANDOM(a, b) needs whole numbers with a \u2264 b.",A);return I+Math.floor(i()*(M-I+1))},LENGTH:(v,A)=>x(v[0],A,"LENGTH").length,APPEND:(v,A)=>{x(v[0],A,"APPEND").push(T(v[1]))},INSERT:(v,A)=>{let I=x(v[0],A,"INSERT");k(I,v[1],A,I.length+1),I.splice(v[1]-1,0,T(v[2]))},REMOVE:(v,A)=>{let I=x(v[0],A,"REMOVE");k(I,v[1],A),I.splice(v[1]-1,1)},concat:(v,A)=>{if(v.length!==2)throw new Re("concat takes two values.",A);return An(v[0])+An(v[1])},substring:(v,A)=>{if(typeof v[0]!="string")throw new Re(`substring needs a string, and this is ${ha(v[0])}.`,A);let I=v[0],M=p(v[1],A,"substring"),O=p(v[2],A,"substring");if(M<1||M+O-1>I.length)throw new Re(`substring("${I}", ${M}, ${O}) goes past the end of the string, which has ${I.length} characters.`,A);return I.slice(M-1,M-1+O)},MOVE_FORWARD:(v,A)=>{P(A),u.forward(A)},ROTATE_LEFT:(v,A)=>{P(A),u.left()},ROTATE_RIGHT:(v,A)=>{P(A),u.right()},CAN_MOVE:(v,A)=>(P(A),u.can(v[0],A))},P=v=>{if(!u)throw new Re("This code moves a robot, and there is no grid here.",v)},R=new Set(["left","right","forward","backward"]);function U(v,A){switch(v.e){case"lit":return v.v;case"list":return v.items.map(I=>T(U(I,A)));case"var":return R.has(v.name)&&!A.has(v.name)&&!c.has(v.name)?v.name:y(A,v.name,v.line);case"index":{let I=x(U(v.list,A),v.line,"An index [ ]"),M=U(v.i,A);return k(I,M,v.line),I[M-1]}case"neg":return-p(U(v.x,A),v.line,"A minus sign");case"not":return!w(U(v.x,A),v.line,"NOT");case"call":return X(v,A);case"bin":{if(v.op==="AND")return w(U(v.l,A),v.line,"AND")?w(U(v.r,A),v.line,"AND"):!1;if(v.op==="OR")return w(U(v.l,A),v.line,"OR")?!0:w(U(v.r,A),v.line,"OR");let I=U(v.l,A),M=U(v.r,A);switch(v.op){case"+":return p(I,v.line,"+")+p(M,v.line,"+");case"-":return p(I,v.line,"-")-p(M,v.line,"-");case"*":return p(I,v.line,"*")*p(M,v.line,"*");case"/":{let O=p(M,v.line,"/");if(O===0)throw new Re("Division by zero ends the program.",v.line);return p(I,v.line,"/")/O}case"MOD":{let O=p(I,v.line,"MOD"),ee=p(M,v.line,"MOD");if(ee<=0||O<0)throw new Re("a MOD b needs a \u2265 0 and b > 0 on the exam.",v.line);return O%ee}case"=":return S(I,M);case"\u2260":return!S(I,M);case"<":return p(I,v.line,"<")<p(M,v.line,"<");case">":return p(I,v.line,">")>p(M,v.line,">");case"\u2264":return p(I,v.line,"\u2264")<=p(M,v.line,"\u2264");case"\u2265":return p(I,v.line,"\u2265")>=p(M,v.line,"\u2265")}}}throw new Re("This expression is not AP pseudocode.",v.line)}let S=(v,A)=>Array.isArray(v)&&Array.isArray(A)?v.length===A.length&&v.every((I,M)=>S(I,A[M])):v===A;function X(v,A){if(l(v.line),d[v.name]){let M=d[v.name];if(v.args.length!==M.params.length)throw new Re(`${M.name} takes ${M.params.length} value${M.params.length===1?"":"s"} (${M.params.join(", ")}), and this call gives ${v.args.length}.`,v.line);let O=v.args.map(te=>U(te,A)),ee=new Map(M.params.map((te,$)=>[te,O[$]]));try{j(M.body,ee)}catch(te){if(te instanceof ua)return te.v;throw te}return}let I=z[v.name];if(!I)throw new Re(`There is no procedure named ${v.name}.${z[v.name.toUpperCase()]?` Did you mean ${v.name.toUpperCase()}?`:""}`,v.line);return I(v.args.map(M=>U(M,A)),v.line)}function j(v,A){for(let I of v)switch(l(I.line),I.s){case"proc":if(A!==c)throw new Re("A PROCEDURE cannot be inside another block.",I.line);break;case"assign":{let M=T(U(I.e,A));if(I.target.e==="var")W(A,I.target.name,M);else{let O=x(U(I.target.list,A),I.line,"An index [ ]"),ee=U(I.target.i,A);k(O,ee,I.line),O[ee-1]=M}break}case"expr":{U(I.e,A)!==void 0&&I.e.e==="call"&&d[I.e.name];break}case"if":w(U(I.cond,A),I.line,"IF")?j(I.then,A):I.els&&j(I.els,A);break;case"times":{let M=p(U(I.n,A),I.line,"REPEAT n TIMES");for(let O=0;O<M;O++)l(I.line),j(I.body,A);break}case"until":for(;!w(U(I.cond,A),I.line,"REPEAT UNTIL");)l(I.line),j(I.body,A);break;case"foreach":{let M=x(U(I.list,A),I.line,"FOR EACH");for(let O of[...M])l(I.line),W(A,I.v,T(O)),j(I.body,A);break}case"return":throw A===c?new Re("RETURN is only inside a PROCEDURE.",I.line):new ua(I.e?U(I.e,A):void 0)}}let L=null;try{j(n,c)}catch(v){if(v instanceof Re)L={message:v.message,line:v.line};else if(v instanceof ua)L={message:"RETURN is only inside a PROCEDURE.",line:0};else if(v instanceof RangeError)L={message:"A procedure calls itself too many times.",line:0};else throw v}let N=[...c.entries()].map(([v,A])=>({name:v,value:An(A),kind:ha(A)}));return{ok:!L,out:s.join("").replace(/ $/,""),error:L,vars:N,robot:u?u.view():null,atGoal:u?u.atGoal():null}}var Yt=(e,t=document)=>t.querySelector(e),Ad=(e,t=document)=>[...t.querySelectorAll(e)],pa=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},ci=["Not started","Attempted","Familiar","Proficient","Mastered"],hi=["l0","l1","l2","l3","l4"],li=7,ap=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Cd=e=>Math.round((Date.parse(e+"T12:00:00")-Date.parse(ap()+"T12:00:00"))/864e5),qs=e=>new Date(e+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});var ma=e=>{let t=e.course();return t.m||(t.m={}),t.l||(t.l={}),t.s||(t.s=[]),t},fa=(e,t)=>e.m?.[t]||0;function Cn(e){return String(e).split(/(`[^`]*`)/g).map(t=>t.startsWith("`")&&t.endsWith("`")&&t.length>1?`<code>${ce(t.slice(1,-1))}</code>`:ce(t).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g,"$1<em>$2</em>")).join("")}function Is(e){let t=[];return String(e??"").replace(/\r\n/g,`
`).split(/```\n?([\s\S]*?)```/g).forEach((a,i)=>{if(i%2){t.push(`<pre class="code ap"><code>${ce(a.replace(/\n$/,""))}</code></pre>`);return}for(let o of a.split(/\n{2,}/).map(r=>r.trim()).filter(Boolean)){let r=o.split(`
`);if(/^###\s/.test(r[0])){t.push(`<h4>${Cn(r[0].replace(/^###\s+/,""))}</h4>`),r.length>1&&t.push(Is(r.slice(1).join(`
`)));continue}if(/^##\s/.test(r[0])){t.push(`<h3>${Cn(r[0].replace(/^##\s+/,""))}</h3>`),r.length>1&&t.push(Is(r.slice(1).join(`
`)));continue}if(r.length>=2&&r.every(d=>/^\|.*\|$/.test(d.trim()))&&/^\|[\s:|-]+\|$/.test(r[1].trim())){let d=c=>c.trim().slice(1,-1).split("|").map(u=>u.trim());t.push(`<div class="tablewrap"><table class="ctable"><thead><tr>${d(r[0]).map(c=>`<th>${Cn(c)}</th>`).join("")}</tr></thead><tbody>${r.slice(2).map(c=>`<tr>${d(c).map(u=>`<td>${Cn(u)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);continue}if(r.every(d=>/^\s*-\s/.test(d))){t.push(`<ul>${r.map(d=>`<li>${Cn(d.replace(/^\s*-\s+/,""))}</li>`).join("")}</ul>`);continue}if(r.every(d=>/^\s*\d+\.\s/.test(d))){t.push(`<ol>${r.map(d=>`<li>${Cn(d.replace(/^\s*\d+\.\s+/,""))}</li>`).join("")}</ol>`);continue}t.push(`<p>${r.map(Cn).join("<br>")}</p>`)}}),t.join("")}var ui=(e,t,n)=>`<div class="mbar" role="img" aria-label="${ce(n)}">${[4,3,2,1].map(s=>e[s]?`<i class="${hi[s]}" style="width:${100*e[s]/t}%"></i>`:"").join("")}</div>`;function pi(e,t){let n=[0,0,0,0,0];return t.forEach(s=>n[fa(e,s)]++),n}function ip(e,t){return t.length?t.reduce((n,s)=>n+(e?.m?.[s]||0),0)/(4*t.length):0}var Xo=()=>`<div class="mlegend small">${[4,3,2,1,0].map(e=>`<span><i class="${hi[e]}"></i>${ci[e]}</span>`).join("")}</div>`,Ds=(e,t)=>t.topics.every(n=>(e?.m?.[n]||0)>=2),di=e=>`<span class="lvl ${hi[e]}">${ci[e]}</span>`;function op(e,t,n){let s=[],a={};n.forEach(i=>{var o;(a[o=i.topic]||(a[o]=[])).push(i.right)});for(let[i,o]of Object.entries(a)){let r=fa(e,i),d=r;if(t==="practice"){let c=o.filter(Boolean).length,u=c/o.length;d=Math.max(r,u===1?3:u>=5/7?2:1)}else{let c=t==="test"?4:3;o.every(Boolean)?d=r>=c?r:Math.max(2,Math.min(c,r+1)):d=Math.max(1,r-1),r===0&&!o.every(Boolean)&&(d=1)}e.m[i]=d,d!==r&&s.push({t:i,old:r,next:d})}return s}function mi(){return`<section class="panel lockpanel"><span class="eyebrow">AP CSP \xB7 Course</span><h1>Opens when your Create Task is done</h1>
    <p>This course is for after the Create Task. It opens as soon as you finish the Create Task checklist and your teacher marks it done on the class list.</p>
    <p class="muted small">Until then, everything you need is in your crawler and your Create Task plan.</p></section>`}function Sd(e,t){if(e.className="",!t.unlocked()){e.innerHTML=mi();return}let n=ma(t),s=Object.keys(us),a=sn.flatMap(i=>i.lessons).find(i=>!n.l[i.id]?.done);e.innerHTML=`
  <section class="hero"><span class="eyebrow">AP Computer Science Principles</span><h1>Course</h1>
    <p class="muted">Six units, in the order class teaches them. Each lesson has a video, an article you can run code in, and practice. Your mastery of each AP topic shows here.</p></section>
  <section class="panel"><div class="row spread"><h2>Course mastery</h2><span class="small muted">${s.filter(i=>fa(n,i)>=2).length} of ${s.length} topics Familiar or better</span></div>
    ${ui(pi(n,s),s.length,"course mastery")}${Xo()}
    ${a?`<a class="btn primary big" href="#course-${a.id}">Up next: ${ce(a.topic)} ${ce(a.title)}</a>`:""}</section>
  ${sn.map(i=>rp(i,n)).join("")}`}function rp(e,t){let n=pi(t,e.topics),s=Cd(e.masteredBy),a=Ds(t,e),i=s<0&&!a;return`<a class="panel unitcard ${i?"late":""}" href="#course-u${e.n}">
    <div class="row spread"><span class="eyebrow">Unit ${e.n} \xB7 ${ce(e.bigIdea)} \xB7 ${ce(e.weight)}</span>${e.lessons.length?"":'<span class="chip">Lessons coming</span>'}</div>
    <h2>${ce(e.title)}</h2>
    ${ui(n,e.topics.length,`unit ${e.n} mastery`)}
    <div class="row spread small"><span>${e.topics.length} topics \xB7 ${e.lessons.length} lessons</span>
      <span class="${i?"bad-t":a?"good-t":"muted"}">${a?"On track":i?`Behind: was due ${qs(e.masteredBy)}`:`Familiar on every topic by ${qs(e.masteredBy)}${s>=0?` (${s===0?"today":s===1?"tomorrow":`${s} days`})`:""}`}</span></div></a>`}function $d(e,t,n){if(e.className="",!n.unlocked()){e.innerHTML=mi();return}let s=sn.find(o=>o.n===t);if(!s){e.innerHTML='<section class="panel"><h1>No such unit</h1><p><a href="#course">Back to the course</a></p></section>';return}let a=ma(n),i=[];s.lessons.forEach(o=>{i.push({kind:"lesson",l:o}),s.quizzes.forEach((r,d)=>{r.after===o.id&&i.push({kind:"quiz",q:r,k:d})})}),e.innerHTML=`
    <nav class="crumbs small"><a href="#course">Course</a> / <span>Unit ${s.n}</span></nav>
    <section class="hero"><span class="eyebrow">Unit ${s.n} \xB7 ${ce(s.bigIdea)} \xB7 ${ce(s.weight)}</span><h1>${ce(s.title)}</h1>
      <p class="muted">Familiar on every topic by <b>${qs(s.masteredBy)}</b>. In class: ${ce(s.test.name)} on ${qs(s.test.date)}.</p></section>
    <section class="panel"><h2>Unit mastery</h2>${ui(pi(a,s.topics),s.topics.length,"unit mastery")}${Xo()}
      <div class="topicgrid">${s.topics.map(o=>`<div class="topic"><span class="mono small">${ce(o)}</span><span>${ce(us[o])}</span>${di(fa(a,o))}</div>`).join("")}</div></section>
    ${s.lessons.length?`<section class="panel"><h2>Lessons</h2><ol class="steps">${i.map(o=>o.kind==="lesson"?`<li><a href="#course-${o.l.id}"><span class="mono small">${ce(o.l.topic)}</span><span>${ce(o.l.title)}<span class="small muted"> \xB7 about ${o.l.minutes} min</span></span>${a.l[o.l.id]?.done?`<span class="chip good">\u2713 ${a.l[o.l.id].best} / ${li}</span>`:a.l[o.l.id]?'<span class="chip">started</span>':""}</a></li>`:`<li class="quizstep"><a href="#course-quiz-${s.n}-${o.k+1}"><span class="eyebrow">Quiz ${o.k+1}</span><span>Topics ${o.q.topics.join(", ")} \xB7 ${o.q.topics.length*2} questions</span>${a.l[`q${s.n}-${o.k+1}`]?`<span class="chip good">\u2713 ${a.l[`q${s.n}-${o.k+1}`].best} / ${o.q.topics.length*2}</span>`:""}</a></li>`).join("")}
      <li class="quizstep"><a href="#course-test-${s.n}"><span class="eyebrow">Unit test</span><span>Every topic \xB7 ${s.topics.length*2} questions \xB7 can raise a topic to Mastered</span>${a.l[`t${s.n}`]?`<span class="chip good">\u2713 ${a.l[`t${s.n}`].best} / ${s.topics.length*2}</span>`:""}</a></li></ol>
      <p class="small muted">The quizzes and the unit test here are practice, and they move your mastery. The graded quizzes and tests are in AP Classroom.</p></section>`:`<section class="panel"><h2>Lessons coming</h2><p class="muted">This unit's lessons open before class reaches it.</p></section>`}`}function Ld(e,t,n){var l,p;if(e.className="book",!n.unlocked()){e.innerHTML=mi();return}let s=da[t];if(!s){e.innerHTML='<section class="panel"><h1>No such lesson</h1><p><a href="#course">Back to the course</a></p></section>';return}let a=ma(n),i=sn.find(w=>w.n===s.unit),o=(l=a.l)[p=s.id]||(l[p]={});o.t=Date.now(),n.saveSoon();let r=i.lessons.findIndex(w=>w.id===s.id),d=i.lessons[r-1],c=i.lessons[r+1];e.innerHTML=`
    <nav class="crumbs small"><a href="#course">Course</a> / <a href="#course-u${i.n}">Unit ${i.n}</a></nav>
    <header class="sec-head"><span class="eyebrow">Topic ${ce(s.topic)} \xB7 ${ce(us[s.topic])} \xB7 about ${s.minutes} minutes</span><h1>${ce(s.title)}</h1>
      <div class="row">${di(fa(a,s.topic))}<span class="small muted">your mastery of ${ce(s.topic)}</span></div></header>
    ${lp(s)}
    ${s.goals?.length?`<aside class="goals"><b>After this lesson you can</b><ul>${s.goals.map(w=>`<li>${Cn(w)}</li>`).join("")}</ul></aside>`:""}
    <div class="blocks"></div>
    <section class="panel practice" id="practice"><div class="row spread"><h2>Practice</h2><span class="small muted">${li} questions, a new mix each time</span></div>
      <p class="small muted">7 of 7 right makes this topic Proficient; 5 or 6 makes it Familiar. Practice never lowers your mastery.</p>
      <div class="sess"><button class="btn primary big" data-act="start">Start practice</button>${o.best!==void 0?`<span class="small muted">Your best: ${o.best} of ${li}</span>`:""}</div></section>
    <nav class="sec-nav">${d?`<a class="btn" href="#course-${d.id}">\u2190 ${ce(d.title)}</a>`:`<a class="btn" href="#course-u${i.n}">Unit ${i.n}</a>`}${c?`<a class="btn primary" href="#course-${c.id}">${ce(c.title)} \u2192</a>`:`<a class="btn primary" href="#course-u${i.n}">Back to unit ${i.n}</a>`}</nav>`;let u=Yt(".blocks",e);for(let w of s.blocks){let x=document.createElement("div");x.className="blk blk-"+w.type,u.append(x),w.type==="text"?x.innerHTML=Is(w.md):w.type==="note"?x.innerHTML=`<div class="note ${w.kind==="trap"?"trap":""}"><span class="eyebrow">${w.kind==="trap"?"Trap":"Note"}</span>${Is(w.md)}</div>`:w.type==="ap"?x.innerHTML=`<div class="note ap"><span class="eyebrow">On the AP exam</span>${Is(w.md)}</div>`:w.type==="summary"?x.innerHTML=`<div class="summary"><h3>Summary</h3><ul>${w.items.map(k=>`<li>${Cn(k)}</li>`).join("")}</ul></div>`:w.type==="pseudo"&&cp(x,w)}let m=Yt(".sess",e.querySelector("#practice"));m.addEventListener("click",w=>{if(w.target.closest("[data-act=start]")){let x=pa(s.practice).slice(0,li).map(k=>({...k,topic:s.topic}));_o(m,x,"practice",n,k=>{o.best=Math.max(o.best||0,k),k>=5&&(o.done=Date.now())})}})}function lp(e){return e.video?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(e.video)}" title="Video: ${ce(e.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`:'<div class="video soon" role="note"><span class="play" aria-hidden="true">\u25B6</span><div><b>Video coming</b><p class="small muted">The article below covers everything the video will. Read it, run the code, then practice.</p></div></div>'}var Td=e=>e.replace(/<-/g,"\u2190").replace(/!=/g,"\u2260").replace(/>=/g,"\u2265").replace(/<=/g,"\u2264");function cp(e,t){e.innerHTML=`<div class="runner tryit"><div class="row spread"><span class="eyebrow">Try it \xB7 AP pseudocode</span><span class="small muted">Type &lt;- for \u2190, != for \u2260, &gt;= and &lt;= for \u2265 and \u2264</span></div>
    <div class="ed-host"></div>
    <div class="row run-bar"><button class="btn primary" data-act="run">Run</button><button class="btn ghost" data-act="reset">Reset</button></div>
    ${t.note?`<p class="small muted">${Cn(t.note)}</p>`:""}<div class="run-out" aria-live="polite"></div></div>`;let n=ra(Yt(".ed-host",e),{code:t.code,label:"AP pseudocode"}),s=Yt(".run-out",e);e.addEventListener("click",a=>{let i=a.target.closest("[data-act]")?.dataset.act;if(i==="reset"){n.value=t.code,s.innerHTML="";return}if(i!=="run")return;let o=Td(n.value);o!==n.value&&(n.value=o);let r=kd(o,{input:t.input,grid:t.grid});s.innerHTML=(r.ok?`<div class="term"><div class="term-h">Displayed</div><pre class="out">${ce(r.out)||'<span class="muted">(nothing displayed)</span>'}</pre></div>`:`<div class="term bad"><div class="term-h">${r.out?"Displayed, then an error":"Error"}</div>${r.out?`<pre class="out">${ce(r.out)}</pre>`:""}<div class="diag err">${r.error.line?`Line ${r.error.line}: `:""}${ce(r.error.message)}</div></div>`)+(r.vars.length?`<details class="vars"><summary class="small">Variables at the end</summary><table class="st-vt"><tbody>${r.vars.map(d=>`<tr><td class="mono">${ce(d.name)}</td><td class="mono">${ce(d.value)}</td></tr>`).join("")}</tbody></table></details>`:""),n.mark(r.ok?0:r.error.line||0,"bad")})}var xd=e=>Td(String(e)).replace(/\s+/g," ").trim().replace(/^"(.*)"$/,"$1");function _o(e,t,n,s,a){let i=ma(s),o=[],r=0,d=()=>{let u=t[r],m=u.type==="mcq"?pa(u.choices.map((p,w)=>w)):[];e.innerHTML=`<div class="sessq"><div class="row spread"><span class="eyebrow">Question ${r+1} of ${t.length}</span><div class="dots">${t.map((p,w)=>`<span class="${w<o.length?o[w].right?"ok":"no":w===r?"cur":""}"></span>`).join("")}</div></div>
      <div class="q">${Is(u.q)}</div>${u.code?`<pre class="code ap"><code>${ce(u.code)}</code></pre>`:""}
      ${u.type==="mcq"?`<div class="opts">${m.map((p,w)=>`<button class="opt ${u.mono?"mono":""}" data-k="${p}"><span class="letter">${"ABCD"[w]}</span><span class="txt">${ce(u.choices[p])}</span></button>`).join("")}</div>`:'<label class="small muted" for="ans">Type exactly what is displayed</label><div class="row"><input id="ans" class="mono" autocomplete="off" spellcheck="false"><button class="btn primary" data-act="check">Check</button></div>'}
      <div class="fb" aria-live="polite"></div></div>`;let l=(p,w)=>{o.push({id:u.id,topic:u.topic,right:p}),Ad(".opt",e).forEach(k=>{k.disabled=!0,+k.dataset.k==0&&k.classList.add("right"),w!==void 0&&+k.dataset.k===w&&!p&&k.classList.add("wrong")});let x=u.type==="mcq"?p?u.why[0]:`${u.why[w]}<br><b>Right answer:</b> ${ce(u.choices[0])}. ${u.why[0]}`:`${p?"":`<b>It displays:</b> <code>${ce(u.answer)}</code>. `}${u.why}`;Yt(".fb",e).innerHTML=`<div class="feedback ${p?"ok":"no"}"><span class="verdict">${p?"Right.":"Not this time."}</span><p>${x}</p></div>
        <button class="btn primary" data-act="next">${r+1<t.length?"Next question":"See how you did"}</button>`,Yt("[data-act=next]",e).focus()};e.onclick=p=>{let w=p.target.closest(".opt");if(w&&!w.disabled){let k=+w.dataset.k;l(k===0,k);return}let x=p.target.closest("[data-act]")?.dataset.act;if(x==="check"){let k=Yt("#ans",e).value;if(!k.trim())return;Yt("#ans",e).disabled=!0,p.target.disabled=!0,l(xd(k)===xd(u.answer))}x==="next"&&(r++,r<t.length?d():c())},Yt("#ans",e)?.addEventListener("keydown",p=>{p.key==="Enter"&&Yt("[data-act=check]",e)?.click()}),(Yt("#ans",e)||Yt(".opt",e))?.focus({preventScroll:!0})},c=()=>{let u=o.filter(l=>l.right).length,m=op(i,n,o);i.s.push({k:n,t:Date.now(),right:u,n:o.length,miss:o.filter(l=>!l.right).map(l=>l.id)}),i.s.length>300&&i.s.splice(0,i.s.length-300),a?.(u),s.saveSoon(),e.innerHTML=`<div class="sessdone"><h3>${u} of ${o.length} right</h3>
      ${m.length?`<ul class="changes">${m.map(l=>`<li>${ce(l.t)} ${ce(us[l.t])}: ${di(l.old)} \u2192 ${di(l.next)}</li>`).join("")}</ul>`:'<p class="small muted">Your mastery did not change.</p>'}
      ${o.some(l=>!l.right)?`<p class="small">Missed: ${o.filter(l=>!l.right).map(l=>{let p=da[Ed(l.id)];return p?`<a href="#course-${p.id}">${ce(p.title)}</a>`:""}).filter((l,p,w)=>l&&w.indexOf(l)===p).join(" \xB7 ")}</p>`:""}
      <button class="btn" data-act="again">Another set</button></div>`,e.onclick=l=>{l.target.closest("[data-act=again]")&&(e.onclick=null,e.dispatchEvent(new CustomEvent("again",{bubbles:!1})))}};e.addEventListener("again",()=>_o(e,hp(t),n,s,a),{once:!0}),d()}var dp=Object.fromEntries(Ms.flatMap(e=>e.practice.map(t=>[t.id,e.id]))),Ed=e=>dp[e];function hp(e){let t=e.map(s=>s.topic),n=[...new Set(e.map(s=>Ed(s.id)))];return n.length===1?pa(da[n[0]].practice).slice(0,e.length).map(s=>({...s,topic:da[n[0]].topic})):Md([...new Set(t)],2)}function Md(e,t){return pa(e.flatMap(n=>pa(ca[n]||[]).slice(0,t)))}function Ko(e,t,n,s){var l;if(e.className="",!s.unlocked()){e.innerHTML=mi();return}let a=sn.find(p=>p.n===t),i=n==="test",o=i?{topics:a?.topics}:a?.quizzes[n-1];if(!a||!o||!a.lessons.length){e.innerHTML='<section class="panel"><h1>Not open yet</h1><p><a href="#course">Back to the course</a></p></section>';return}let r=i?`t${t}`:`q${t}-${n}`,c=(l=ma(s).l)[r]||(l[r]={}),u=o.topics.length*2;e.innerHTML=`<nav class="crumbs small"><a href="#course">Course</a> / <a href="#course-u${t}">Unit ${t}</a></nav>
    <section class="hero"><span class="eyebrow">Unit ${t} \xB7 practice</span><h1>${i?"Unit test":`Quiz ${n}`}</h1>
      <p class="muted">${u} questions, two on each topic: ${o.topics.map(p=>`${ce(p)} ${ce(us[p])}`).join(", ")}. All right on a topic moves it up a level${i?", up to Mastered":", up to Proficient"}; a miss moves it down one.</p></section>
    <section class="panel"><div class="sess"><button class="btn primary big" data-act="start">Start</button>${c.best!==void 0?`<span class="small muted">Your best: ${c.best} of ${u}</span>`:""}</div></section>`;let m=Yt(".sess",e);m.addEventListener("click",p=>{p.target.closest("[data-act=start]")&&_o(m,Md(o.topics,2),i?"test":"quiz",s,w=>{c.best=Math.max(c.best||0,w),c.t=Date.now()})})}function Id(e){let t=sn.filter(n=>n.lessons.length);return`<section class="panel" id="coursepanel"><h2>Course</h2>
    <p class="small muted">Tick a student when they finish the Create Task checklist: their Course tab opens right away. Unit bars show mastery of each unit's topics; "on track" means every topic is Familiar or better.</p>
    <div class="tablewrap"><table><thead><tr><th>Student</th><th>Checklist done</th>${t.map(n=>`<th>Unit ${n.n}<br><span class="small muted">by ${qs(n.masteredBy)}</span></th>`).join("")}<th class="num">Lessons done</th><th>Last practice</th></tr></thead><tbody>
    ${e.map(n=>{let s=n.user?.course||{},a=(s.s||[]).at(-1);return`<tr><td>${ce(n.name||n.login||n.email)}</td>
        <td><label class="small"><input type="checkbox" data-unlock="${ce(n.id)}" ${n.unlocks?.csp?"checked":""}> ${n.unlocks?.csp?ce(qs(n.unlocks.csp)):""}</label></td>
        ${t.map(i=>{let o=Cd(i.masteredBy)<0&&!Ds(s,i);return`<td>${ui(pi(s,i.topics),i.topics.length,`unit ${i.n}`)}<span class="small ${Ds(s,i)?"good-t":o?"bad-t":"muted"}">${Ds(s,i)?"on track":o?"behind":`${Math.round(100*ip(s,i.topics))}%`}</span></td>`}).join("")}
        <td class="num">${Ms.filter(i=>s.l?.[i.id]?.done).length} / ${Ms.length}</td>
        <td class="small">${a?`${new Date(a.t).toLocaleDateString("en-US",{month:"short",day:"numeric"})}, ${a.right} / ${a.n}`:"\u2013"}</td></tr>`}).join("")}
    </tbody></table></div>
    ${t.map(n=>`<details><summary><b>Unit ${n.n} by topic</b></summary><div class="tablewrap"><table class="mgrid"><thead><tr><th>Student</th>${n.topics.map(s=>`<th title="${ce(us[s])}">${ce(s)}</th>`).join("")}</tr></thead><tbody>
      ${e.map(s=>`<tr><td>${ce(s.name||s.login||s.email)}</td>${n.topics.map(a=>{let i=s.user?.course?.m?.[a]||0;return`<td><span class="lvl ${hi[i]}" title="${ci[i]}">${ci[i].slice(0,1)}</span></td>`}).join("")}</tr>`).join("")}
    </tbody></table></div></details>`).join("")}
    ${Xo()}</section>`}function Dd(e,t,n){Ad("[data-unlock]",e).forEach(s=>s.addEventListener("change",async()=>{let a=t.find(i=>i.id===s.dataset.unlock);s.disabled=!0;try{await n(a,s.checked)}finally{s.disabled=!1}}))}var oe=(e,t=document)=>t.querySelector(e),Ue=(e,t=document)=>[...t.querySelectorAll(e)],E=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),St=e=>Q.skills.find(t=>t.id===e)?.name||e,pp=e=>Q.skills.find(t=>t.id===e)?.from||"",mp={mcq:"Code reading",output:"Type the output",trace:"Trace table",wr:"Written response",vocab:"Vocabulary",fr:"Free response",frq:"Free response"},Pd=(e,t)=>{try{return wc.renderToString(e,{displayMode:t,output:"mathml",throwOnError:!1})}catch{return E(e)}};function ar(e){return String(e??"").replace(/\\\$/g,"\0").split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map(t=>/^\$\$[\s\S]+\$\$$/.test(t)?Pd(t.slice(2,-2),!0):/^\$[^$]+\$$/.test(t)?Pd(t.slice(1,-1),!1):E(t).replace(/\n/g,"<br>")).join("").replace(/\u0000/g,"$")}var yt=e=>Q.lang==="math"?ar(e):E(e),Bs=e=>Q.typeNames?.[e]||mp[e]||e,Tn=e=>e.type==="mcq"||e.type==="vocab",yi={dbq:["Document-based question","Write an essay that responds to the question, using at least four of the documents and evidence beyond them. On the exam this is 60 minutes, with a 15-minute reading period."],leq:["Long essay question","Write an essay that responds to the question with a thesis, context, specific evidence, and reasoning. On the exam this is 40 minutes."],scotus:["SCOTUS comparison question","Answer each part in a few sentences, comparing the case described with the required Supreme Court case. On the exam this is about 20 minutes."],argument:["Argument essay","Write an essay with a defensible claim, evidence from at least one of the listed foundational documents and one more piece of evidence, reasoning, and a response to an opposing view. On the exam this is about 25 minutes."]},ir=e=>(yi[e.kind]||yi.leq)[0],fp=e=>(yi[e.kind]||yi.leq)[1],jn=e=>Q.lang==="java"?Fs(e):Q.lang==="math"?ar(e):E(e),gp=e=>{let t=[...e];for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},Vt=e=>Math.round(e*100),Wd={csharp:/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(\d+)\b|\b(int|string|bool|void|return|if|else|for|foreach|while|new|true|false|var|double|char|in|null)\b|\b(List|Console)\b/g,java:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')|\b(\d+(?:\.\d+)?)\b|\b(int|boolean|void|return|if|else|for|while|do|new|true|false|double|char|null|public|private|static|final|class|break|continue)\b|\b(String|Math|System|Integer|Double)\b/g};function wp(e){let t=new RegExp(Wd[Q?.lang]||Wd.csharp),n="",s=0,a;for(;a=t.exec(e);){n+=E(e.slice(s,a.index));let i=a[1]?"co":a[2]?"st":a[3]?"nu":a[4]?"kw":"ty";n+=`<span class="${i}">${E(a[0])}</span>`,s=t.lastIndex}return n+E(e.slice(s))}var vt=(e,t)=>(t?`<div class="code-label">${E(t)}</div>`:"")+`<pre class="code"><code>${wp(e)}</code></pre>`;function Fs(e){let t=n=>E(n).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");return String(e??"").split(/\n{2,}/).map(n=>{let s=n.split(`
`),a=s.filter(o=>!/^\s*- /.test(o)),i=s.filter(o=>/^\s*- /.test(o));return i.length?`${a.length?t(a.join(`
`)).replace(/\n/g,"<br>"):""}</p><ul>${i.map(o=>`<li>${t(o.replace(/^\s*- /,""))}</li>`).join("")}</ul><p>`:t(n).replace(/\n/g,"<br>")}).join("</p><p>")}function rt(e){return Q.lang==="java"?Fs(e):Q.lang==="math"?ar(e):Q.lang!=="csharp"?E(e):E(e).replace(/(\b[A-Za-z_]+\[[^\]]*\]|\b[A-Za-z_]+\.(?:Count|Add|Length)\b(?: - \d)?|\b(?:i|n) (?:&lt;|&lt;=|&gt;|==|!=) [\w.]+|\bi\+\+|\breturn [-\w]+;?|\bint i = \d|\belse if\b|\bList&lt;\w+&gt;|\b[A-Z][a-zA-Z]+\([^)]*\))/g,"<code>$1</code>")}function _e(e){let t=document.createElement("div");t.className="toast",t.textContent=e,t.setAttribute("role","status"),document.body.append(t),setTimeout(()=>t.remove(),3200)}function fs(e){if(!e)return"never";let t=(Date.now()-e)/1e3;return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} d ago`}var or=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Jo=e=>{let[t,n,s]=e.split("-").map(Number);return new Date(t,n-1,s).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"})},Vd=()=>zn.filter(e=>(e.courses||[]).includes(Ce.id)&&e.date>=or()).sort((e,t)=>e.date.localeCompare(t.date)),bi=e=>{let t=new Set(e.topics||[]);return n=>t.has(n.skill)||n.topic!==void 0&&t.has(String(n.topic))};function yp(e){let t={};for(let a of e.forms||[]){let i=/^Topic (\d+\.\d+) Quiz: (.*)$/.exec(a.name);i&&(t[i[1]]=i[2])}let n=[...e.items,...(e.forms||[]).flatMap(a=>a.items)],s=(a,i)=>{let[o,r]=a.split(".").map(Number),[d,c]=i.split(".").map(Number);return o-d||r-c||a.localeCompare(i)};return e.skills.map(a=>({sk:a,topics:[...new Set(n.filter(i=>i.skill===a.id&&i.topic!==void 0).map(i=>String(i.topic)))].sort(s).map(i=>({t:i,name:t[i]||""}))})).filter(a=>n.some(i=>i.skill===a.sk.id))}var Gd=e=>(e.topics||[]).map(t=>Q.skills.find(n=>n.id===t)?.name||t).join(", ");function vi(){let e=new Date;e.setHours(0,0,0,0);let t=l=>{let[p,w,x]=l.split("-").map(Number);return new Date(p,w-1,x)},s=[...Vd().map(l=>({name:l.name,date:l.date})),...Q.dates||(Q.quizDate?[{name:Q.quizName||Q.title,date:Q.quizDate}]:[])].sort((l,p)=>l.date.localeCompare(p.date)).find(l=>t(l.date)>=e);if(!s)return"";let[a,i,o]=s.date.split("-").map(Number),r=new Date(a,i-1,o),d=new Date;d.setHours(0,0,0,0);let c=Math.round((r-d)/864e5),u=r.toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});if(c<0)return"";let m=s.name;return c===0?`${m} is today, ${u}.`:c===1?`${m} is tomorrow, ${u}.`:`${m} is ${u}, in ${c} days.`}var rr=new URLSearchParams(location.search),Ns=rr.has("demo")||!Yd,Ae,Fe=null,Ve=null,Qe=null,Ht=null,Ce=Bt[0],Q=Ce.decks[0],Hs=[...new Set(Bt.flatMap(e=>e.decks))];ji(Hs);var an=[],zn=[],Ln=null,Ai=()=>Ht?Ht.admin?Bt:Bt.filter(e=>(Ht.courses||[]).includes(e.id)):[],ws=()=>{let e=[...Ai(),...Qe?zi(Qe).map(os):[]];return e.filter((t,n)=>t&&e.indexOf(t)===n)},er=()=>!!Qe||!!Ht,ya=()=>Qe?Qe.id:"t-"+Fe.uid,ka=()=>Qe?.name||Fe?.name||(Fe?.login?"@"+Fe.login:Fe?.email||"");function ba(e,t=!0){let n=ws().find(s=>s.id===e)||ws()[0]||Bt[0];if(Ce=n,Q=n.decks[0],Qd[Q.id]=n.id,t)try{localStorage.setItem("ap-review-course",n.id)}catch{}}var Ie=document.getElementById("view"),Pe={session:null,mock:null};function rn(){var e,t;return Ve.decks||(Ve.decks={}),(e=Ve.decks)[t=Q.id]||(e[t]={cards:{},mocks:[]})}async function zs(){Ve.lastActive=Date.now();try{await Ae.saveProgress(ya(),Ve)}catch(e){_e("Not saved. Check your connection, then answer the next one."),console.error(e)}}var Nd=null;function Ud(){clearTimeout(Nd),Nd=setTimeout(zs,1500)}var bp=2*6e4,vp=10*6e4,Xd=15e3,kp=6e4,Xe={on:!1,pid:null,lastInput:0,lastTick:0,carry:0,lastFlush:0,dirty:!1},_d=()=>Xe.on&&Qe&&!Ht&&Ve&&ya()===Xe.pid,Ci=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`};function xp(e,t){var d,c;Xe.carry+=e;let n=Math.floor(Xe.carry/1e3);if(!n||!Ve)return;Xe.carry-=n*1e3;let s=Ve.time||(Ve.time={days:{},sessions:[]}),a=Ce?.id||"",i=(d=s.days)[c=Ci(t)]||(d[c]={s:0,c:{}});i.s+=n,i.c[a]=(i.c[a]||0)+n;let o=s.sessions[s.sessions.length-1];o&&t-o.end<vp&&o.c===a?(o.end=t,o.s+=n):s.sessions.push({start:t-n*1e3,end:t,s:n,c:a}),s.sessions.length>300&&s.sessions.splice(0,s.sessions.length-300);let r=Object.keys(s.days).sort();if(r.length>400)for(let u of r.slice(0,r.length-400))delete s.days[u];Xe.dirty=!0}function Rd(){let e=Date.now(),t=Math.min(e-Xe.lastTick,2*Xd);if(Xe.lastTick=e,!_d()){Xe.dirty=!1,Xe.carry=0;return}document.visibilityState==="visible"&&e-Xe.lastInput<bp&&xp(t,e),Xe.dirty&&e-Xe.lastFlush>=kp&&(Xe.lastFlush=e,Xe.dirty=!1,zs())}function Ap(){if(Xe.pid=ya(),Xe.carry=0,Xe.dirty=!1,Xe.lastInput=Xe.lastTick=Xe.lastFlush=Date.now(),Xe.on)return;Xe.on=!0;let e=()=>{Xe.lastInput=Date.now()};for(let n of["pointerdown","keydown","wheel","touchstart","scroll"])addEventListener(n,e,{passive:!0,capture:!0});setInterval(Rd,Xd);let t=()=>{Rd(),Xe.dirty&&_d()&&(Xe.dirty=!1,Xe.lastFlush=Date.now(),zs())};document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?t():Xe.lastTick=Xe.lastInput=Date.now()}),addEventListener("pagehide",t)}function Sn(e,t,n){return Object.entries(e?.time?.days||{}).filter(([s])=>s>=t).reduce((s,[,a])=>s+(n?a.c?.[n]||0:a.s||0),0)}var Rs=e=>Ci(Date.now()-e*864e5);function $n(e){if(!e)return"0 min";let t=Math.round(e/60);return t<1?"under 1 min":t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}var Od={book:()=>Ve.book||(Ve.book={}),saveSoon:Ud},Ps={course:()=>Ve.course||(Ve.course={}),saveSoon:Ud,unlocked:()=>!!Ht||!!Qe?.unlocks?.csp};function Cp(e,t,n={}){let s=rn();return s.cards[e.id]=Dn(s.cards[e.id]||bs(),t,Date.now(),n),zs()}var Ws=()=>!!Ht,Hd=e=>{let t=(e.name||e.login||e.email||"").trim().toLowerCase(),n=t.split(/\s+/);return n[n.length-1]+" "+t},lr=(e,t)=>Hd(e).localeCompare(Hd(t)),Qo=()=>!!Ht?.admin,Kd=()=>Ws()&&Ai().some(e=>e.decks.includes(Q)),Sp=e=>e.subject||e.short.replace(/ \([^)]*\)$/,""),Qd={};function $p(e){if(e.length<2)return"";let t=[...new Set(e.map(a=>a.decks[0]))].map(a=>e.filter(i=>i.decks[0]===a)),n=a=>a.includes(Ce)?Ce:a.find(i=>i.id===Qd[i.decks[0].id])||a[0],s=t.find(a=>a.includes(Ce))||[];return`${t.length>1?`<label class="coursepick"><span class="sr">Course</span><select id="coursepick">${t.map(a=>`<option value="${n(a).id}" ${a.includes(Ce)?"selected":""}>${E(Sp(a[0]))}</option>`).join("")}</select></label>`:""}
    ${s.length>1?`<label class="coursepick"><span class="sr">Section</span><select id="sectionpick">${s.map(a=>`<option value="${a.id}" ${a===Ce?"selected":""}>${E(a.period||a.short)}</option>`).join("")}</select></label>`:""}`}function gi(){let e=location.hash.slice(1)||"home",t=[["home","Home"],...Ce.course?[["course","Course"]]:[],...Ce.book?[["learn","Learn"]]:[],["review","Review"],["misses","My misses"],...Q.mock?[["mock",Q.mock.name]]:[]];Ws()&&t.push(["teacher","Class"]),Kd()&&t.push(["questions","Questions"]);let n=Fe&&er()?ws():[];oe("#bar").innerHTML=`<div class="bar-in">
    <a class="mark" href="#home"><span class="tile" aria-hidden="true"></span>AP Review</a>
    ${$p(n)}
    ${Fe&&er()?`<nav aria-label="Sections">${t.map(([s,a])=>`<a href="#${s}" ${e===s||s==="learn"&&e.startsWith("learn-")||s==="course"&&e.startsWith("course-")?'aria-current="page"':""}>${a}</a>`).join("")}</nav>`:""}
    ${Fe?`<div class="who">${Fe.photo?`<img src="${E(Fe.photo)}" alt="">`:""}<a href="#account" title="Your account">${E(ka())}</a><button class="btn ghost small" id="signout">Sign out</button></div>`:""}
  </div>`,oe("#signout")?.addEventListener("click",async()=>{await Ae.signOut(),location.hash=""}),Ue("#coursepick, #sectionpick").forEach(s=>s.addEventListener("change",a=>{ba(a.target.value),Pe.session=null,Pe.mock=null,Pe.focus=null;let i=location.hash.slice(1)||"home";i==="home"||i==="review"||i==="mock"||i==="teacher"||i==="questions"?En():location.hash="home"})),oe("#demoband").hidden=!Ns}var Bd='<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';function Fd(e){let t=e?.code||"";return t==="auth/popup-closed-by-user"||t==="auth/cancelled-popup-request"?null:t==="auth/popup-blocked"?"The sign-in window was blocked. Allow pop-ups for this site and try again.":t==="auth/invalid-credential"||t==="auth/wrong-password"||t==="auth/user-not-found"||t==="auth/invalid-email"?"That email and password do not match. Check both, or use Forgot password.":t==="auth/too-many-requests"?"Too many tries. Wait a few minutes, or use Forgot password.":t==="auth/account-exists-with-different-credential"?"GitHub sign-in is not turned on yet for an email that also has a password. For now, sign in with your school email and password, and tell your teacher.":"Sign-in did not finish: "+(t||e?.message||"unknown error")}function Lp(){Ie.className="",Ie.innerHTML=`<section class="panel signin enter">
    <span class="eyebrow">Sierra Canyon</span>
    <h1>AP Review</h1>
    <p>Spaced review and mock tests for your AP course. What you get wrong comes back sooner.</p>
    <div class="stack">
      <b>Sign in with GitHub</b>
      ${Ns?`<button class="btn primary big" data-as="student">${Bd} Try it as a student (GitHub)</button>
        <button class="btn big" data-as="teacher">Try it as the teacher</button>
        <button class="btn ghost" data-as="stranger">Try it as someone not on the class list</button>`:`<button class="btn primary big" id="signin">${Bd} Sign in with GitHub</button>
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
      ${Ns?`<p class="small muted">Demo: try <code>demo.email@scsstudent.org</code> with the password <code>${ss}</code>, or the history teacher <code>history.teacher@sierracanyonschool.org</code> with <code>teach-demo-7</code>.</p>`:""}
    </form>
    ${Ns?'<p class="small muted">Demo mode: there is no real sign-in, and progress is kept in this browser only.</p>':""}
  </section>`,Ue("[data-as]").forEach(e=>e.addEventListener("click",()=>Ae.signInGithub(e.dataset.as))),oe("#signin")?.addEventListener("click",async()=>{try{let e=await Ae.signInGithub();e?.login&&await vr(e)}catch(e){let t=Fd(e);t&&_e(t)}}),oe("#pwform").addEventListener("submit",async e=>{e.preventDefault();let t=oe("#pwmsg");t.textContent="Signing in...";try{await Ae.signInEmail(oe("#pwemail").value,oe("#pwpass").value),t.textContent=""}catch(n){t.textContent=Fd(n)||""}}),oe("#forgot").addEventListener("click",async()=>{let e=oe("#pwmsg"),t=oe("#pwemail").value.trim();if(!/@/.test(t)){e.textContent="Type your school email above, then press Forgot password again.",oe("#pwemail").focus();return}try{await Ae.sendReset(t)}catch{}e.textContent=`If ${t} has a sign-in here, a link to choose a new password is on its way. Check your school email, including the spam folder.`})}function Tp(){Ie.className="",Ie.innerHTML=Fe.provider==="github"?`<section class="panel signin enter">
    <h1>You are not on a class list yet</h1>
    <p>You signed in as <b>@${E(Fe.login||"")}</b>. Your teacher has been sent a request to add this account.</p>
    <p class="muted">If this is not the GitHub account you use for Classroom 50, sign out and sign in with that one.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`:`<section class="panel signin enter">
    <h1>You are not on a class list</h1>
    <p>You signed in as <b>${E(Fe.email)}</b>, and no course has that email on its list. Ask your teacher to add it.</p>
    <div class="row"><button class="btn" id="again">Check again</button><button class="btn ghost" id="so2">Sign out</button></div>
  </section>`,oe("#again").addEventListener("click",()=>vr(Fe)),oe("#so2").addEventListener("click",()=>Ae.signOut())}function Zd(e){return`${e?'<label class="small muted" for="pwcur">Current password</label><input type="password" id="pwcur" autocomplete="current-password" required>':""}
    <label class="small muted" for="pwnew">New password (at least 8 characters)</label><input type="password" id="pwnew" autocomplete="new-password" minlength="8" required>
    <label class="small muted" for="pwnew2">The new password again</label><input type="password" id="pwnew2" autocomplete="new-password" minlength="8" required>`}async function Jd(e,t){let n=oe(".pwmsg",e),s=oe("#pwnew",e).value;if(s.length<8)return n.textContent="Use at least 8 characters.",!1;if(s.trim().toLowerCase()===ss)return n.textContent=`Choose a password other than ${ss}: everyone starts with that one.`,!1;if(s!==oe("#pwnew2",e).value)return n.textContent="The two new passwords are different. Type them again.",!1;n.textContent="Saving...";try{await Ae.setPassword(s,t?oe("#pwcur",e).value:void 0)}catch(a){return n.textContent=a?.code==="auth/requires-recent-login"?"For safety, sign out, sign in again, and then change it.":a?.code==="auth/invalid-credential"||a?.code==="auth/wrong-password"?"The current password is not right.":"Not saved: "+(a?.code||a?.message),!1}return Ve.pwSet=!0,await zs(),!0}function Ep(){Ie.className="",Ie.innerHTML=`<section class="panel signin enter">
    <h1>Choose your own password</h1>
    <p>You signed in with the first password everyone starts with. Choose one only you know. You sign in with <b>${E(Fe.email)}</b> and this password from now on.</p>
    <form class="stack" id="firstpw">${Zd(!1)}<div class="row"><button class="btn primary" type="submit">Save my password</button></div><p class="small muted pwmsg" role="status"></p></form>
  </section>`,oe("#firstpw").addEventListener("submit",async e=>{e.preventDefault(),await Jd(e.target,!1)&&(_e("Password saved."),En())})}function Mp(){Ie.className="",Ie.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Your account</span><h1>${E(ka())}</h1>
    <div class="tablewrap"><table><tbody>
      ${Qe?.email||Fe.email?`<tr><td>School email</td><td>${E(Qe?.email||Fe.email)}</td></tr>`:""}
      ${Qe&&!Ht?`<tr><td>Time on the site</td><td>${E($n(Sn(Ve,Rs(6))))} in the last 7 days, ${E($n(Sn(Ve,"")))} in all. Your teacher sees this too. Only time while you are using the site counts.</td></tr>`:""}
      ${Qe?.ghId||Fe.ghId?`<tr><td>GitHub</td><td>${Qe?.login||Fe.login?"@"+E(Qe?.login||Fe.login):"linked"}</td></tr>`:""}
      <tr><td>Signed in with</td><td>${Fe.provider==="github"?"GitHub":"school email and password"}</td></tr>
      ${Qe?`<tr><td>Courses</td><td>${zi(Qe).map(e=>E(os(e)?.name||e)).join(", ")}</td></tr>`:""}
    </tbody></table></div>
    ${Qe?.email&&Qe?.ghId?'<p class="small muted">Either way of signing in opens this same account.</p>':""}
  </section>
  ${Fe.provider==="password"?`<section class="panel"><h2>Change your password</h2>
    <form class="stack" id="chpw">${Zd(!0)}<div class="row"><button class="btn primary" type="submit">Change password</button><button class="btn ghost" type="button" id="resetme">Forgot the current one?</button></div><p class="small muted pwmsg" role="status"></p></form></section>`:""}`,oe("#chpw")?.addEventListener("submit",async e=>{e.preventDefault(),await Jd(e.target,!0)&&(e.target.reset(),oe(".pwmsg",e.target).textContent="Password changed.")}),oe("#resetme")?.addEventListener("click",async()=>{try{await Ae.sendReset(Fe.email)}catch{}oe("#chpw .pwmsg").textContent=`A link to choose a new password is on its way to ${Fe.email}.`})}function Ip(e,t){let n=e?.time;if(!n)return'<section class="panel"><h2>Time on the site</h2><p class="small muted">No time recorded yet. Time is counted from 11/21/2026, while the site is open and in use (idle time is not counted).</p></section>';let s=Array.from({length:14},(d,c)=>{let u=Date.now()-(13-c)*864e5,m=Ci(u);return{t:u,key:m,s:n.days[m]?.c?.[t]||0}}),a=Math.max(1800,...s.map(d=>d.s)),i=(n.sessions||[]).filter(d=>d.c===t).slice(-12).reverse(),o=d=>new Date(d).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),r=d=>new Date(d).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"});return`<section class="panel"><h2>Time on the site</h2>
    <p>${$n(Sn(e,Rs(6),t))} in the last 7 days \xB7 ${$n(Sn(e,Rs(29),t))} in the last 30 days \xB7 ${$n(Sn(e,"",t))} in all</p>
    <div class="timebars" role="img" aria-label="Minutes on the site each day for the last 14 days">${s.map(d=>`<div class="tb" title="${E(r(d.t))}: ${E($n(d.s))}"><i><span style="height:${Math.round(d.s/a*100)}%"></span></i><small>${new Date(d.t).getDate()}</small></div>`).join("")}</div>
    ${i.length?`<div class="tablewrap"><table><thead><tr><th>Day</th><th>From</th><th>To</th><th class="num">Active</th></tr></thead><tbody>${i.map(d=>`<tr><td>${E(r(d.start))}</td><td>${E(o(d.start))}</td><td>${E(o(d.end))}</td><td class="num">${E($n(d.s))}</td></tr>`).join("")}</tbody></table></div>`:""}
    <p class="small muted">Active time only: the site counts time while it is open and the student has clicked, typed, or scrolled in the last 2 minutes. A session ends after 10 minutes without activity.</p></section>`}var Dp=e=>hn(Q).some(t=>(!e.types||e.types.includes(t.type))&&(!e.skills||e.skills.includes(t.skill))&&(!e.filter||e.filter(t)));function qp(){Ie.className="";let e=rn(),t=Ni(Q,e.cards),n=Wi(Q,e.cards),s=Object.values(e.cards).reduce((d,c)=>d+(c.n||0),0),a=e.mocks[e.mocks.length-1],i=e.mocks.reduce((d,c)=>Math.max(d,c.score),-1),o=t.next<1/0?Math.max(1,Math.round((t.next-Date.now())/6e4)):null,r=o===null?"":o<90?`${o} min`:o<2880?`${Math.round(o/60)} h`:`${Math.round(o/1440)} days`;Ie.innerHTML=`
  <section class="hero">
    <span class="eyebrow">${E(Q.course)}</span>
    <h1>${E(Q.title)}</h1>
    ${vi()?`<p class="countdown">${E(vi())}</p>`:""}
  </section>
  <div id="exambanner">${Ln.homeHTML()}</div>
  <section class="choices-home">
    <div class="panel mode">
      <span class="eyebrow">Review</span>
      <div class="row"><span class="num">${t.due}</span><span class="muted">due now</span><span class="num">${t.fresh}</span><span class="muted">new</span></div>
      <p class="small muted">${t.due+t.fresh?"Ten at a time. Anything you miss comes back in the same set.":`All caught up. The next card is due in ${E(r)}. Keep going to practice the ones you know least.`}</p>
      <button class="btn primary big" data-focus="">${t.due+t.fresh?"Start review":"Keep going"}</button>
      ${Q.focus?`<div class="row small"><span class="muted">Only:</span>${Q.focus.filter(Dp).map(d=>`<button class="btn ghost small" data-focus="${d.id}">${E(d.name)}</button>`).join("")}</div>`:""}
      ${Vd().slice(0,3).map(d=>`<div class="assess"><div><b>${E(d.name)}</b> <span class="small muted">\xB7 ${E(Jo(d.date))} \xB7 ${Q.items.filter(bi(d)).length} questions on ${E(Gd(d))}</span></div>
        <div class="row small"><button class="btn small" data-focus="a:${E(d.id)}">Review for it</button>${(Q.forms||[]).filter(c=>c.items.length&&c.items.every(bi(d))).map(c=>`<button class="btn ghost small" data-startform="${E(c.id)}" title="${E(c.name)}">${E(c.short||c.name)} quiz</button>`).join("")}</div></div>`).join("")}
    </div>
    ${Ce.course&&Ps.unlocked()?`<div class="panel mode">
      <span class="eyebrow">Course</span>
      <div class="row"><span class="num">${sn.filter(d=>d.lessons.length&&Ds(Ve.course,d)).length}</span><span class="muted">of ${sn.filter(d=>d.lessons.length).length} open units on track</span></div>
      <p class="small muted">Lessons with video, code you can run in AP pseudocode, and practice that tracks your mastery of every AP topic.</p>
      <a class="btn big primary" href="#course">Open the course</a>
    </div>`:""}
    ${Ce.book?`<div class="panel mode">
      <span class="eyebrow">Learn</span>
      <div class="row"><span class="num">${jt.filter(d=>{let c=Es(d),u=(Ve.book||{})[d.id];return c.length&&u&&c.every(m=>u.a&&u.a[m])}).length}</span><span class="muted">of ${jt.length} sections done</span></div>
      <p class="small muted">Variables, if statements, functions, lists, and for loops, with code you can run and step through.</p>
      <a class="btn big" href="#learn">Open the book</a>
    </div>`:""}
    ${Q.mock?`<div class="panel mode">
      <span class="eyebrow">${E(Q.mock.name)}</span>
      <div class="row"><span class="num">${Q.mock.stat?Q.mock.stat[0]:Q.mock.total}</span><span class="muted">${E(Q.mock.stat?Q.mock.stat[1]:"points")}</span></div>
      <p class="small muted">${E(Q.mock.blurb)}${a?` Last: ${a.score} / ${a.total??Q.mock.total}.`:""}</p>
      <a class="btn big" href="#mock">${E(Q.mock.cta||`Take a ${Q.mock.name.toLowerCase()}`)}</a>
    </div>`:""}
  </section>
  ${Wp(e.cards)}
  <section class="panel">
    <div class="row spread"><h2>Skills</h2><span class="small muted">${s} answered</span></div>
    <div class="skills">
      ${Q.skills.filter(d=>n[d.id].total).map(d=>`<div class="skill">
        <div><b>${E(d.name)}</b> <span class="from">${E(d.from)} \xB7 seen ${n[d.id].seen} of ${n[d.id].total}</span></div>
        <div class="meter ${n[d.id].value>=.8?"good":""}" role="img" aria-label="${Vt(n[d.id].value)} percent"><i style="width:${Vt(n[d.id].value)}%"></i></div>
        <span class="pct">${Vt(n[d.id].value)}%</span></div>`).join("")}
    </div>
    <p class="small muted">A skill is full when every item in it has been answered right three times in a row, spaced out over days.</p>
  </section>`,yr(),Ln.load().then(()=>{let d=oe("#exambanner");d&&location.hash.slice(1)in{"":1,home:1}&&(d.innerHTML=Ln.homeHTML())}),Ue("[data-startform]").forEach(d=>d.addEventListener("click",()=>{Pe.startForm=d.dataset.startform,Pe.mock=null,location.hash==="#mock"?En():location.hash="mock"})),Ue("[data-focus]").forEach(d=>d.addEventListener("click",()=>{Pe.focus=d.dataset.focus||null,Pe.session=null,location.hash==="#review"?En():location.hash="review"}))}function on(e,t=!0){let n=s=>{let a=s.lead?`<b>${E(s.lead)}</b> `:"";return s.ul?`<div class="sblock">${a?`<p>${a}</p>`:""}<ul>${s.ul.map(i=>`<li>${yt(i)}</li>`).join("")}</ul></div>`:s.svg?`<figure class="graphwrap">${s.svg}${s.caption?`<figcaption class="small muted">${yt(s.caption)}</figcaption>`:""}</figure>`:s.img?`<figure class="imgwrap"><img src="${E(s.img)}" alt="${E(s.alt||"")}" loading="lazy" decoding="async"${s.w&&s.h?` width="${s.w}" height="${s.h}"`:""}>${s.caption?`<figcaption class="small">${yt(s.caption)}</figcaption>`:""}<p class="credit small muted">${E(s.credit||"")}${s.license?` (${E(s.license)})`:""}${s.url?` <a href="${E(s.url)}" target="_blank" rel="noopener">(source)</a>`:""}</p></figure>`:s.cite!==void 0?`<p class="cite small muted">${s.kind==="practice"||s.kind==="map"?E(s.cite):`Source: ${E(s.cite)}${s.url?` <a href="${E(s.url)}" target="_blank" rel="noopener">(text)</a>`:""}`}</p>`:s.pre?`<div class="sblock">${a?`<p>${a}</p>`:""}<pre class="log">${E(s.pre)}</pre></div>`:s.table?`<div class="tablewrap"><table class="srctable"><thead><tr>${s.table.head.map(i=>`<th>${yt(i)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(i=>`<tr>${i.map(o=>`<td>${yt(o)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p>${a}${yt(s.p)}</p>`};return`<details class="sources" ${t?"open":""}><summary>${E(e.label||"Sources")}: ${E(e.name)}</summary>
    <p class="small muted">${yt(e.intro)}</p>
    ${e.sources.map(s=>`<section class="source">${s.title?`<h3>${E(s.title)}</h3>`:""}${s.blocks.map(n).join("")}</section>`).join("")}</details>`}var cr=e=>/^(SAQ|Concept|Quantitative)/.test(e.part)?`<p class="small muted">${E(e.part)}. ${yt(e.lead)}</p><div class="prompt"><b>(${E(e.sub)})</b> ${yt(e.prompt)}</div>`:`<p class="small muted">Part ${E(e.part)}. ${yt(e.lead)}</p><div class="prompt"><b>${E(e.part)} (${E(e.sub)})</b> ${yt(e.prompt)}</div>`,dr=e=>`${e.lead?`<p>${yt(e.lead)}</p>`:""}<div class="prompt">${e.part?`<b>${E(e.part)}</b> `:""}${yt(e.prompt)}</div>`,eh=e=>Q.lang==="math"&&Q.calcChips!==!1&&(Tn(e)||e.type==="frq")?`<span class="chip ${e.calc?"accent":""}">${e.calc?"Calculator":"No calculator"}</span>`:"";function th(e,t={}){let n=`<div class="row"><span class="chip accent">${E(St(e.skill))}</span><span class="chip">${E(Bs(e.type))}</span>${eh(e)}${t.tag?`<span class="chip">${E(t.tag)}</span>`:""}</div>`;return e.type==="frq"?`${n}
      ${e.set?on(Q.sets[e.set],t.sourcesOpen!==!1):""}
      ${dr(e)}
      <label for="wr-${e.id}" class="small muted">Your work and answer (or work on paper, then score yourself)</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="false"></textarea>`:e.type==="essay"?`${n}
      ${e.set?on(Q.sets[e.set],t.sourcesOpen!==!1):""}
      <div class="prompt"><b>${ir(e)}.</b> ${E(e.prompt)}</div>
      <p class="small muted">${fp(e)}</p>
      <label for="wr-${e.id}" class="small muted">Your essay</label>
      <textarea class="wr essay-in" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="code"?`${n}
      <h3 class="ctitle">${E(e.title)}</h3>
      <div class="prompt md"><p>${Fs(e.prompt)}</p></div>
      ${e.given?vt(e.given):""}
      ${e.sample?`<pre class="log">${E(e.sample)}</pre>`:""}
      <label for="wr-${e.id}" class="small muted">Your code</label>
      <textarea class="wr code-in" id="wr-${e.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>`:e.type==="fr"?`${n}
      ${e.set?on(Q.sets[e.set],t.sourcesOpen!==!1):""}
      ${cr(e)}
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:e.type==="wr"?`${n}
      <span class="src">${E(e.source)}</span>
      <p class="small muted">Answer in full sentences, about the code shown. Use the names from the code.</p>
      ${vt(e.listI,ki(e,0))}
      ${vt(e.listII,ki(e,1))}
      ${e.call?`<p class="small">It is called as <code>${E(e.call)}</code></p>`:""}
      <div class="prompt">${E(e.prompt)}</div>
      <label for="wr-${e.id}" class="small muted">Your answer</label>
      <textarea class="wr" id="wr-${e.id}" spellcheck="true"></textarea>`:`${n}
    ${e.set&&Q.sets?.[e.set]?on(Q.sets[e.set],t.sourcesOpen!==!1):""}
    ${e.stem?`<p>${rt(e.stem)}</p>`:""}
    ${e.classes?vt(e.classes):""}
    ${e.methods?vt(e.methods):""}
    ${e.code?vt(e.code):""}
    ${e.log?`<pre class="log">${E(e.log)}</pre>`:""}
    <p><b>${rt(e.question)}</b></p>`}function hr(e,t,{mode:n="review",onAnswer:s,saved:a,sourcesOpen:i=!0}={}){e.innerHTML=th(t,{mode:n,sourcesOpen:i}),e.dataset.item=t.id;let o=document.createElement("div");if(o.className="stack",e.append(o),Tn(t)){let r=a?.order||gp(t.choices.map((c,u)=>u));o.innerHTML=`<div class="opts" role="group" aria-label="Choices">${r.map((c,u)=>`
      <button class="opt ${t.mono?"mono":""}" data-k="${c}"><span class="letter">${"ABCD"[u]}</span><span class="txt">${jn(t.choices[c])}</span></button>`).join("")}</div>`;let d=Ue(".opt",o);a?.choice!==void 0&&d.find(c=>+c.dataset.k===a.choice)?.classList.add("picked"),d.forEach(c=>c.addEventListener("click",()=>{let u=+c.dataset.k;if(n==="mock"){d.forEach(p=>p.classList.toggle("picked",p===c)),s?.({choice:u,order:r,right:u===t.answer});return}d.forEach(p=>{p.disabled=!0});let m=u===t.answer;c.classList.add(m?"right":"wrong");let l=d.find(p=>+p.dataset.k===t.answer);l.classList.add("right");for(let p of new Set([c,l]))p.insertAdjacentHTML("beforeend",`<span class="why">${rt(t.why[+p.dataset.k])}</span>`);o.insertAdjacentHTML("beforeend",`<div class="feedback ${m?"ok":"no"}"><span class="verdict">${m?"Right.":"Not this time."}</span></div>`),s?.({result:m?1:0,extra:{choice:u}})}));return}if(t.type==="output"){o.innerHTML=`<label class="small muted" for="out-${t.id}">What is printed</label>
      <textarea class="out" id="out-${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`;let r=oe("textarea",o);oe("#check",o).addEventListener("click",()=>{let d=Oi(r.value),c=Oi(t.answer),u=d===c;r.readOnly=!0,oe("#check",o).remove();let m=d.split(`
`),l=c.split(`
`),p=l.findIndex((k,T)=>k!==m[T]),w=p===-1?m.length>l.length?l.length:-1:p,x=(k,T)=>k.map((y,W)=>W===T?`<mark>${E(y)||" "}</mark>`:E(y)).join(`
`);o.insertAdjacentHTML("beforeend",`<div class="feedback ${u?"ok":"no"}">
        <span class="verdict">${u?"Right.":"Not quite. The first line that differs is marked."}</span>
        ${u?"":`<div class="cmp"><div><span class="small muted">You typed</span><pre>${x(m,w)}</pre></div><div><span class="small muted">Printed</span><pre>${x(l,-1)}</pre></div></div>`}
        <p>${rt(t.why)}</p></div>`),s?.({result:u?1:0,extra:{typed:r.value}})});return}if(t.type==="trace"){let r=new Set(t.given.map(([d,c])=>d+","+c));o.innerHTML=`<div class="tablewrap"><table class="trace"><thead><tr>${t.columns.map(d=>`<th>${E(d)}</th>`).join("")}</tr></thead><tbody>
      ${t.rows.map((d,c)=>`<tr>${d.map((u,m)=>r.has(c+","+m)?`<td class="given">${E(u)}</td>`:`<td><input type="text" id="t-${t.id}-${c}-${m}" data-r="${c}" data-c="${m}" aria-label="${E(t.columns[m])}, row ${c+1}" autocapitalize="off" autocomplete="off" spellcheck="false"></td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <div class="row"><button class="btn primary" id="check">Check</button></div>`,oe("#check",o).addEventListener("click",()=>{let d=!0;Ue("input",o).forEach(c=>{let u=t.rows[+c.dataset.r][+c.dataset.c],m=Hi(c.value)===Hi(u);d&&(d=m),c.classList.add(m?"ok":"no"),c.readOnly=!0,m||(c.title="Answer: "+u)}),oe("#check",o).remove(),o.insertAdjacentHTML("beforeend",`<div class="feedback ${d?"ok":"no"}">
        <span class="verdict">${d?"Right.":"Not quite. The red cells are wrong. The right table:"}</span>
        ${d?"":`<div class="tablewrap"><table><thead><tr>${t.columns.map(c=>`<th>${E(c)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(c=>`<tr>${c.map(u=>`<td class="mono">${E(u)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
        <p>${rt(t.why)}</p></div>`),s?.({result:d?1:0})});return}if(t.type==="frq"){let r=oe("textarea",e);if(a?.text&&(r.value=a.text),n==="mock"){r.addEventListener("input",()=>s?.({text:r.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',oe("#score",o).addEventListener("click",()=>{r.readOnly=!0,oe("#score",o).remove(),wa(o,t,(d,c)=>s?.({result:wi(t,d),extra:{wr:{text:r.value.slice(0,4e3),score:d,levels:c,ts:Date.now()}}}))});return}if(t.type==="essay"){let r=oe("textarea",e);if(a?.text&&(r.value=a.text),n==="mock"){r.addEventListener("input",()=>s?.({text:r.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my essay</button></div>',oe("#score",o).addEventListener("click",()=>{r.readOnly=!0,oe("#score",o).remove(),wa(o,t,(d,c)=>s?.({result:wi(t,d),extra:{wr:{text:r.value.slice(0,8e3),score:d,levels:c,ts:Date.now()}}}))});return}if(t.type==="code"){let r=oe("textarea",e);if(r.addEventListener("keydown",d=>{if(d.key==="Tab"){d.preventDefault();let c=r.selectionStart;r.setRangeText("    ",c,r.selectionEnd,"end"),n==="mock"&&s?.({text:r.value})}}),a?.text&&(r.value=a.text),n==="mock"){r.addEventListener("input",()=>s?.({text:r.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my code</button></div>',oe("#score",o).addEventListener("click",()=>{r.readOnly=!0,oe("#score",o).remove(),wa(o,t,(d,c)=>s?.({result:wi(t,d),extra:{wr:{text:r.value.slice(0,4e3),score:d,levels:c,ts:Date.now()}}}))});return}if(t.type==="fr"){let r=oe("textarea",e);if(a?.text&&(r.value=a.text),n==="mock"){r.addEventListener("input",()=>s?.({text:r.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',oe("#score",o).addEventListener("click",()=>{r.readOnly=!0,oe("#score",o).remove(),pr(o,t,d=>s?.({result:d,extra:{wr:{text:r.value.slice(0,3e3),score:d,levels:[d],ts:Date.now()}}}))});return}if(t.type==="wr"){let r=oe("textarea",e);if(a?.text&&(r.value=a.text),n==="mock"){r.addEventListener("input",()=>s?.({text:r.value}));return}o.innerHTML='<div class="row"><button class="btn primary" id="score">Score my answer</button></div>',oe("#score",o).addEventListener("click",()=>{r.readOnly=!0,oe("#score",o).remove(),fr(o,t,r.value,(d,c)=>s?.({result:d===4?1:d>=2?.5:0,extra:{wr:{text:r.value.slice(0,3e3),score:d,levels:c,ts:Date.now()}}}))})}}function wa(e,t,n,{showModel:s=!0}={}){let a=document.createElement("div");a.className="stack";let i=t.rows.map(d=>({...d,levels:d.levels||["Not earned",d.earns]}));a.innerHTML=`<p><b>${t.type==="essay"?"Score your essay with the AP rubric, one row at a time.":t.type==="frq"?"Score your work with the scoring guidelines, one point at a time.":"Score your code, one row at a time."}</b> ${t.type==="essay"?"Pick the level your essay reaches in each row.":t.type==="frq"?"Give a point only when your work shows exactly what it says, with the supporting work.":"Each row is a point. Give the point only when your code does what the row says."}</p>
    <div class="rubric">${i.map((d,c)=>`<fieldset class="rrow"><legend>${E(d.name)}</legend>
      ${d.levels.map((u,m)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${c}" value="${m}" id="r-${t.id}-${c}-${m}"><span class="pts">${m} pt${m===1?"":"s"}</span><span>${rt(u)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    ${t.notes?`<p class="small muted">${rt(t.notes)}</p>`:""}
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let o=oe("#savewr",a),r=()=>i.map((d,c)=>{let u=oe(`input[name="r-${t.id}-${c}"]:checked`,a);return u?+u.value:null});a.addEventListener("change",()=>{o.disabled=r().some(d=>d===null)}),o.addEventListener("click",()=>{let d=r(),c=d.reduce((u,m)=>u+m,0);Ue("input",a).forEach(u=>{u.disabled=!0}),o.remove(),s&&a.insertAdjacentHTML("beforeend",ur(t,c)),n(c,d)})}function ur(e,t){let n=xt(e),s=`<div class="feedback ${t===n?"ok":t*2>=n?"part":"no"}"><span class="verdict">${t} / ${n}.</span></div>`;return e.type==="frq"?`${s}
    <div class="stack"><b>A full-credit solution</b><div class="model">${yt(e.solution)}</div></div>`:e.type==="essay"?`${s}
    <div class="stack"><b>A strong response</b><div class="model">${E(e.model)}</div></div>
    ${e.docs?.length?`<div class="stack"><b>What each document offers</b><ul class="small">${e.docs.map(a=>`<li>${E(a)}</li>`).join("")}</ul></div>`:""}
    ${e.evidence?.length?`<div class="stack"><b>Evidence a strong essay could use</b><ul class="small">${e.evidence.map(a=>`<li>${E(a)}</li>`).join("")}</ul></div>`:""}`:`${s}
    <div class="stack"><b>A full-credit solution</b>${vt(e.solution)}</div>`}function pr(e,t,n,{showExamples:s=!0}={}){let a=document.createElement("div");a.className="stack",a.innerHTML=`<p><b>Score your answer.</b> One point, all or nothing, the way the AP exam scores it.</p>
    <div class="guide"><p><b>Earns the point:</b> ${E(t.earns)}</p>
      <div class="cols2"><div><b class="small">Answers that earn the point</b><ul>${t.yes.map(o=>`<li>${E(o)}</li>`).join("")}</ul></div>
      <div><b class="small">Answers that do not</b><ul>${t.no.map(o=>`<li>${E(o)}</li>`).join("")}</ul></div></div></div>
    <fieldset class="rrow"><legend>Your answer</legend>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="1" id="f-${t.id}-1"><span class="pts">1 pt</span><span>earns the point</span></label>
      <label class="lvl"><input type="radio" name="f-${t.id}" value="0" id="f-${t.id}-0"><span class="pts">0 pts</span><span>does not earn it</span></label>
    </fieldset>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(a);let i=oe("#savewr",a);a.addEventListener("change",()=>{i.disabled=!oe(`input[name="f-${t.id}"]:checked`,a)}),i.addEventListener("click",()=>{let o=+oe(`input[name="f-${t.id}"]:checked`,a).value;Ue("input",a).forEach(r=>{r.disabled=!0}),i.remove(),s&&a.insertAdjacentHTML("beforeend",mr(t,o)),n(o)})}function mr(e,t){return`<div class="feedback ${t?"ok":"no"}"><span class="verdict">${t} / 1.</span></div>
    <div class="stack"><b>An answer that earns the point</b><div class="model">${E(e.example)}</div></div>
    <div class="stack"><b>An answer that does not</b><div class="model weak">${E(e.notExample)}</div></div>`}var ki=(e,t)=>e.labels?.[t]||["List (i)","List (ii)"][t];function fr(e,t,n,s,{showModel:a=!0}={}){let i=document.createElement("div");i.className="stack",i.innerHTML=`<p><b>Score your answer against the quiz's rubric rows.</b> Read your answer, then pick the level it reaches in each row.</p>
    <div class="rubric">${t.rows.map((d,c)=>`<fieldset class="rrow"><legend>${E(d.name)}</legend>
      ${d.levels.map((u,m)=>`<label class="lvl"><input type="radio" name="r-${t.id}-${c}" value="${m}" id="r-${t.id}-${c}-${m}"><span class="pts">${m} pt${m===1?"":"s"}</span><span>${rt(u)}</span></label>`).join("")}
    </fieldset>`).join("")}</div>
    <p class="small muted">${E(t.note)}</p>
    <div class="row"><button class="btn primary" id="savewr" disabled>Save my score</button></div>`,e.append(i);let o=oe("#savewr",i),r=()=>t.rows.map((d,c)=>{let u=oe(`input[name="r-${t.id}-${c}"]:checked`,i);return u?+u.value:null});i.addEventListener("change",()=>{o.disabled=r().some(d=>d===null)}),o.addEventListener("click",()=>{let d=r(),c=d.reduce((m,l)=>m+l,0);Ue("input",i).forEach(m=>{m.disabled=!0}),o.remove();let u=d.every(m=>m===2);a&&i.insertAdjacentHTML("beforeend",gr(t,c,u)),s(c,d)})}function gr(e,t,n){return`<div class="feedback ${t===4?"ok":t>=2?"part":"no"}">
    <span class="verdict">${t} / 4. ${n?"Both halves are there, so the exam would give the point.":"On the exam this earns no point: the exam gives its one point only when both halves are there."}</span></div>
    <div class="stack"><b>A model answer</b><div class="model">${E(e.model)}</div></div>
    ${e.facts?`<p class="small"><b>From a run of the code:</b> ${rt(e.facts)}</p>`:""}
    ${e.factsTable?`<div class="stack"><b>Changes that build and run, and what they print</b><div class="tablewrap"><table><thead><tr><th>Change</th><th>What comes out</th></tr></thead><tbody>${e.factsTable.map(([s,a])=>`<tr><td class="mono">${E(s)}</td><td>${rt(a)}</td></tr>`).join("")}</tbody></table></div></div>`:""}`}var Si=()=>[...Q.items,...(Q.forms||[]).flatMap(e=>e.items)];function Pp(e){let t=(Q.forms||[]).find(n=>n.items.includes(e));return t?t.name:"Review"}function ys(e){return Si().filter(t=>e[t.id]?.n&&e[t.id].last!==null&&e[t.id].last<1).sort((t,n)=>e[n.id].ts-e[t.id].ts)}function nh(e){var n;let t={};for(let s of Si()){let a=e[s.id];if(!a?.n)continue;let i=t[n=s.skill]||(t[n]={skill:s.skill,n:0,c:0,seen:0,missed:0});i.n+=a.n,i.c+=a.c,i.seen++,a.last!==null&&a.last<1&&i.missed++}return Object.values(t).map(s=>({...s,acc:s.c/s.n})).sort((s,a)=>a.missed/a.seen-s.missed/s.seen||s.acc-a.acc)}var wr=e=>{let t=e.type==="essay"?e.prompt:e.type==="code"?e.title:e.type==="fr"?`${e.part} (${e.sub}) ${e.prompt}`:e.type==="frq"?`${e.part||""} ${e.prompt}`:e.type==="wr"?e.prompt:e.type==="vocab"?e.stem:(e.stem&&!/^Consider the following/.test(e.stem)?e.stem+" ":"")+(e.question||""),n=String(t).replace(/`/g,"").replace(/\*\*/g,"");if(n.length<=110)return n;let s=107;if((n.slice(0,s).match(/(^|[^\\])\$/g)||[]).length%2){let a=n.indexOf("$",s);s=a<0?n.length:a+1}return n.slice(0,s)+(s<n.length?"...":"")};function Wp(e){let t=ys(e),n=nh(e).filter(s=>s.missed).slice(0,3);return t.length?`<section class="panel">
    <div class="row spread"><h2>My misses</h2><a class="btn" href="#misses">See them all</a></div>
    <p>${t.length} ${t.length===1?"question":"questions"} to answer again${n.length?`. Most missed: ${n.map(s=>`<b>${E(St(s.skill))}</b>`).join(", ")}`:""}.</p>
    <div class="row"><button class="btn primary" data-drill="misses">Practice my misses</button></div>
  </section>`:""}function $i(e,t,n){if(!e.length){_e("Nothing to practice there yet.");return}Pe.session={queue:e.slice(0,10).map(s=>({it:s,again:!1})),i:0,marks:[],extra:!1,requeued:{},focus:t,again:n},location.hash==="#review"?Li():location.hash="review"}function sh(){$i(ys(rn().cards),"My misses",sh)}function ah(e){let t=rn().cards,n=ys(t).filter(a=>a.skill===e),s=hn(Q).filter(a=>a.skill===e&&!n.includes(a)).sort((a,i)=>(t[a.id]?.n?t[a.id].b:.5)-(t[i.id]?.n?t[i.id].b:.5)||(t[a.id]?.ts||0)-(t[i.id]?.ts||0));$i([...n,...s.filter(a=>!["wr","fr","code","essay","frq"].includes(a.type)),...s.filter(a=>["wr","fr","code","essay","frq"].includes(a.type)).slice(0,1)],St(e),()=>ah(e))}function ih(e,t){let n=rn().cards,s=new Date().toISOString().slice(0,10),a=m=>!["wr","fr","code","essay","frq"].includes(m.type),i=hn(Q).filter(m=>m.topic===e&&a(m)),o=i.filter(m=>n[m.id]?.n&&n[m.id].last!==null&&n[m.id].last<1),r=(Q.forms||[]).filter(m=>m.id!==t&&(m.date||"")<s).flatMap(m=>m.items).filter(m=>m.topic===e&&a(m)),d=new Set,c=[...o,...i,...r].filter(m=>!d.has(m.id)&&d.add(m.id)),u=Q.guide[e];$i(c.slice(0,10),`Topic ${e}: ${u?u.name:""}`,()=>ih(e,t))}function Np(e,t,n,s=[]){if(!Q.guide)return"";let a=new Map;for(let l of t){if(!l.topic||!Q.guide[l.topic])continue;let p=a.get(l.topic)||{n:0,ok:0,rows:[]};p.n++,n.answers[l.id]?.choice===l.answer&&p.ok++,a.set(l.topic,p)}for(let l of s){if(!l.topic||!Q.guide[l.topic]||!l.rows)continue;let p=a.get(l.topic)||{n:0,ok:0,rows:[]},w=n.wr[l.id]?.levels||[];l.rows.forEach((x,k)=>{p.n++,w[k]?p.ok++:p.rows.push(x.name)}),a.set(l.topic,p)}if(!a.size)return"";let i=l=>l.split(".").map(Number),o=[...a.entries()].sort((l,p)=>l[1].ok/l[1].n-p[1].ok/p[1].n||i(l[0])[0]-i(p[0])[0]||i(l[0])[1]-i(p[0])[1]),r=o.filter(([,l])=>l.ok<l.n),d=o.filter(([,l])=>l.ok===l.n),c=new Date().toISOString().slice(0,10),u=l=>!["wr","fr","code","essay","frq"].includes(l.type),m=l=>hn(Q).filter(p=>p.topic===l&&u(p)).length+(Q.forms||[]).filter(p=>p.id!==e&&(p.date||"")<c).flatMap(p=>p.items).filter(p=>p.topic===l&&u(p)).length;return`<div class="stack focusreport"><b>What to focus on</b>
    ${r.length?`<p class="small muted">Topics from this quiz where points were lost, the weakest first (a free-response row is a point). Read the CSAwesome lesson, then practice the topic here until it feels easy.</p>
    <div class="tablewrap"><table><thead><tr><th>Topic</th><th class="num">Earned</th><th>CSAwesome</th><th>On this site</th></tr></thead><tbody>${r.map(([l,p])=>{let w=Q.guide[l],x=m(l);return`<tr><td><b>${E(l)}</b> ${E(w.name)}${p.rows.length?`<br><span class="small muted">Free-response rows missed: ${p.rows.map(E).join("; ")}</span>`:""}</td><td class="num">${p.ok} of ${p.n}</td><td><a href="${E(w.url)}" target="_blank" rel="noopener">Read ${E(l)}</a></td><td>${x?`<button class="btn small primary" data-drill="topic:${E(l)}|${E(e||"")}">Practice ${E(l)} (${Math.min(x,10)})</button>`:`<button class="btn small" data-drill="skill:${E(Q.items.find(k=>k.topic===l)?.skill||t.find(k=>k.topic===l).skill)}">Practice the skill</button>`}</td></tr>`}).join("")}</tbody></table></div>`:"<p>Every point on this quiz was earned.</p>"}
    ${d.length?`<p class="small"><b>Solid:</b> ${d.map(([l])=>`${E(l)} ${E(Q.guide[l].name)}`).join(" \xB7 ")}</p>`:""}
  </div>`}function yr(e=Ie){Ue("[data-drill]",e).forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.drill;if(n==="misses")sh();else if(n.startsWith("skill:"))ah(n.slice(6));else if(n.startsWith("topic:"))ih(...n.slice(6).split("|"));else if(n.startsWith("mock:")){let s=n.slice(5).split(",");$i(Si().filter(a=>s.includes(a.id)),"Missed on the mock",null)}}))}function Rp(){var a;Ie.className="";let e=rn().cards,t=ys(e),n=nh(e),s={};for(let i of t)(s[a=i.skill]||(s[a]=[])).push(i);Ie.innerHTML=`
  <section class="hero"><span class="eyebrow">${E(Q.course)}</span><h1>My misses</h1>
    <p class="muted">Everything you answered wrong the last time you saw it, in review and on mocks. Answer it right and it leaves this list.</p></section>
  ${n.length?`<section class="panel">
    <h2>Skills, weakest first</h2>
    <p class="small muted">Right is the share of all your answers in the skill. Missed now is how many of its questions you got wrong the last time.</p>
    <div class="tablewrap"><table><thead><tr><th>Skill</th><th class="num">Right</th><th class="num">Missed now</th><th></th></tr></thead><tbody>
      ${n.map(i=>`<tr><td><b>${E(St(i.skill))}</b> <span class="small muted">${E(pp(i.skill))}</span></td>
        <td class="num"><span class="heat ${i.acc<.5?"h0":i.acc<.8?"h1":"h2"}">${Vt(i.acc)}%</span></td>
        <td class="num">${i.missed} of ${i.seen}</td>
        <td class="num"><button class="btn ${i.missed?"primary":""} small" data-drill="skill:${E(i.skill)}">Practice</button></td></tr>`).join("")}
    </tbody></table></div></section>`:'<section class="panel"><p>Nothing answered yet. Start a review set or a mock, and anything you miss shows up here.</p><a class="btn primary" href="#review">Start review</a></section>'}
  ${t.length?`<section class="panel">
    <div class="row spread"><h2>To answer again (${t.length})</h2><button class="btn primary" data-drill="misses">Practice my misses</button></div>
    <p class="small muted">Ten at a time, most recent first. A skill's Practice button starts with its misses, then the questions in that skill you know least.</p>
    ${Object.entries(s).map(([i,o])=>`<h3>${E(St(i))}</h3><ul class="list-plain misses">${o.map(r=>{let d=e[r.id],c=d.n-Math.round(d.c);return`<li><span class="chip">${E(Bs(r.type))}</span> <span>${yt(wr(r))}</span>${r.code?` <code class="small">${E(r.code.split(`
`)[0].slice(0,60))}</code>`:""}<br><span class="small muted">${E(Pp(r))} \xB7 missed ${c} of ${d.n} \xB7 ${fs(d.ts)}</span></li>`}).join("")}</ul>`).join("")}
  </section>`:n.length?'<section class="panel"><p><b>No misses right now.</b> Every question you have answered, you got right the last time.</p></section>':""}`,yr()}function oh(){let e=rn(),t=Pe.focus?.startsWith("a:")?zn.find(a=>a.id===Pe.focus.slice(2)):null,n=t?{name:"Review for "+t.name,filter:bi(t)}:Q.focus?.find(a=>a.id===Pe.focus),s=Mr(Q,e.cards,n?{types:n.types,skills:n.skills,filter:n.filter,size:n.size||10,longCap:n.size||2}:{mix:Q.mix||null});Pe.session={queue:s.items.map(a=>({it:a,again:!1})),i:0,marks:[],extra:s.extra,requeued:{},focus:n?.name||""},Li()}function Li(){Ie.className="";let e=Pe.session;if(!e)return oh();if(e.i>=e.queue.length)return Op();let{it:t,again:n}=e.queue[e.i];Ie.innerHTML=`
    <div class="progress" aria-label="Item ${e.i+1} of ${e.queue.length}">${e.queue.map((s,a)=>`<span class="${a<e.i?e.marks[a]===1?"ok":e.marks[a]===0?"no":"done":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.focus?E(e.focus)+" \xB7 ":""}${e.i+1} of ${e.queue.length}${n?" \xB7 back again":""}${e.extra?" \xB7 extra practice":""}</span><a href="#home">Stop</a></div>
    <section class="panel enter" id="card"></section>
    <div class="row" id="nextrow" hidden><button class="btn primary big" id="next">Next</button></div>`,hr(oe("#card"),t,{mode:"review",onAnswer:async({result:s,extra:a})=>{if(e.marks[e.i]=s,s===0&&!e.requeued[t.id]&&(e.requeued[t.id]=1,e.queue.splice(Math.min(e.i+4,e.queue.length),0,{it:t,again:!0})),oe("#nextrow").hidden=!1,s<1&&Ce.book){let i=td(t.skill);i.length&&oe("#card").insertAdjacentHTML("beforeend",`<p class="small">Read it again: ${i.map(o=>`<a href="#learn-${o.id}">${E(o.number)} ${E(o.title)}</a>`).join(" \xB7 ")}</p>`)}oe("#next").focus({preventScroll:!0}),await Cp(t,s,a)}}),oe("#next").addEventListener("click",()=>{e.i++,Li(),window.scrollTo(0,0)})}function Op(){let e=Pe.session,t=e.queue.map((a,i)=>({q:a,m:e.marks[i]})).filter(a=>!a.q.again),n=t.filter(a=>a.m===1).length,s=Ni(Q,rn().cards);Ie.innerHTML=`<section class="panel enter">
    <span class="eyebrow">Set done</span>
    <div class="row"><span class="scorebig">${n} / ${t.length}</span><span class="muted">right the first time</span></div>
    <ul class="list-plain">${t.map(a=>`<li class="row"><span class="chip ${a.m===1?"good":a.m===.5?"warn":"bad"}">${a.m===1?"right":a.m===.5?"partly":"missed"}</span><span>${E(St(a.q.it.skill))} \xB7 ${E(Bs(a.q.it.type))}</span></li>`).join("")}</ul>
    <p class="muted">${s.due+s.fresh?`${s.due} due and ${s.fresh} new still waiting.`:"Nothing is due right now."}</p>
    <div class="row">${e.again===null?'<a class="btn primary big" href="#misses">My misses</a>':`<button class="btn primary big" id="more">Another set${e.focus?`: ${E(e.focus.toLowerCase())}`:""}</button>`}<a class="btn big" href="#home">Home</a></div>
  </section>`,oe("#more")?.addEventListener("click",()=>{Pe.session=null,e.again?e.again():oh()})}function Hp(e){let t=new Date;t.setHours(0,0,0,0);let n=[],s=m=>{if(!m)return null;let[l,p,w]=m.split("-").map(Number);return new Date(l,p-1,w)};for(let m of Q.forms){let l=n.find(p=>p.name===(m.group||e.title));l||n.push(l={name:m.group||e.title,date:m.date,past:m.past,forms:[],dates:[]}),l.forms.push(m),m.date&&l.dates.push(m.date)}for(let m of n)if(m.dates.length){let l=[...m.dates].sort();m.date=l.find(p=>s(p)>=t)||l[l.length-1]}let a=m=>s(m).toLocaleDateString("en-US",{weekday:"short",month:"numeric",day:"numeric"}),i=m=>{let l=rn().mocks.filter(x=>x.form===m.id),p=l.reduce((x,k)=>Math.max(x,k.score),-1),w=m.total??e.total;return`<div class="formrow"><div><b>${E(m.name)}</b> <span class="small muted">\xB7 ${w} points</span><br><span class="small muted">${l.length?`Taken ${l.length===1?"once":l.length+" times"} \xB7 best ${p} / ${w}`:"Not taken yet"}</span></div>
      <button class="btn ${l.length?"":"primary"}" data-form="${m.id}">${l.length?"Take it again":"Start"}</button></div>`},o=m=>`<div class="fgroup"><h3>${E(m.name)}${m.date?` <span class="small muted">\xB7 ${a(m.date)}</span>`:""}</h3><div class="forms">${m.forms.map(i).join("")}</div></div>`,r=m=>m.past||m.date&&s(m.date)<t,d=n.some(m=>m.date||m.past),c=d?[...n.filter(m=>m.date&&!r(m)).sort((m,l)=>m.date.localeCompare(l.date)),...n.filter(m=>!m.date&&!r(m))]:n,u=d?[...n.filter(m=>m.date&&r(m)).reverse(),...n.filter(m=>!m.date&&m.past)]:[];return`${c.length?`${d&&u.length?"<h2>Coming up</h2>":""}${c.map(o).join("")}`:""}
    ${u.length?`<details class="pastforms"${c.length?"":" open"}><summary><b>Earlier this year</b> <span class="small muted">(${u.length} assessments, for review before the midterm and the AP exam)</span></summary>${u.map(o).join("")}</details>`:""}
    <p class="small muted">A second try at the same form shows what you remember, not what you can do cold. Take the ones you have not taken first.</p>`}var va=()=>Q.mock.partB.kind==="fr",wt=(e,t)=>t.wr[e.id]?.score||0,xi=e=>Q.forms?.find(t=>t.id===e),Os=(e,t)=>Q.mock.sections?.[e.type+(e.calc?"-calc":"")]||Q.mock.sections?.[e.type]||(t?"Part B":"Part A"),Bp=e=>`${e} point${e===1?"":"s"}`;function rh(e,t){var r;let n=2166136261;for(let d of e)n=Math.imul(n^d.charCodeAt(0),16777619);let s=()=>(n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),n^=n>>>16,(n>>>0)/4294967296),a=d=>{for(let c=d.length-1;c>0;c--){let u=Math.floor(s()*(c+1));[d[c],d[u]]=[d[u],d[c]]}return d},i={},o={};for(let d of t)Tn(d)&&d.choices.length>1&&(o[r=d.choices.length]||(o[r]=[])).push(d);for(let[d,c]of Object.entries(o)){let u;for(let m=0;m<50;m++){for(u=[];u.length<c.length;)u.push(...a([...Array(+d).keys()]));if(u=a(u.slice(0,c.length)),!u.some((l,p)=>p>1&&l===u[p-1]&&l===u[p-2]))break}c.forEach((m,l)=>{let p=a(m.choices.map((w,x)=>x).filter(w=>w!==m.answer));p.splice(u[l],0,m.answer),i[m.id]={order:p}})}return i}function br(e){let t=Ir(Q,rn().cards,Math.random,e),n=[...t.partA,...t.partB];Pe.mock={deck:Q.id,form:e||null,items:n,partA:t.partA.length,i:0,answers:e?rh(e,n):{},start:Date.now(),phase:"take"},gs()}function gs(){Ie.className="";let e=Pe.mock,t=Q.mock;if(!e||e.deck!==Q.id){Pe.mock=null,Ie.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${E(t.name)}</span><h1>${E(t.title)}</h1>
      ${t.intro.map(([i,o])=>`<p class="${i?"":"muted"}">${i?`<b>${E(i)}</b> `:""}${E(o)}</p>`).join("")}
      ${Q.forms?`${Hp(t)}<div class="row"><a class="btn big" href="#home">Not now</a></div>`:'<div class="row"><button class="btn primary big" data-form="">Start</button><a class="btn big" href="#home">Not now</a></div>'}</section>`,Ue("[data-form]").forEach(i=>i.addEventListener("click",()=>br(i.dataset.form||null)));return}if(e.phase==="score")return lh();if(e.phase==="done")return zp();let n=e.items[e.i],s=e.i>=e.partA,a=Bp(s?va()?1:["code","essay","fr","frq"].includes(n.type)?xt(n):t.partB.points:t.partA.points);if(Ie.className=s&&(va()||n.set)?"wide":"",Ie.innerHTML=`
    <div class="progress">${e.items.map((i,o)=>`<span class="${e.answers[i.id]&&(e.answers[i.id].choice!==void 0||e.answers[i.id].text)?"done":""} ${o===e.i?"here":""}"></span>`).join("")}</div>
    <div class="row spread small muted"><span>${e.form?E(xi(e.form).name)+" \xB7 ":""}${E(Os(n,s))} \xB7 ${e.i+1} of ${e.items.length} \xB7 ${a}</span><span id="clock"></span></div>
    <section class="panel enter" id="card"></section>
    <div class="row spread"><button class="btn" id="prev" ${e.i===0?"disabled":""}>Back</button>
      ${e.i<e.items.length-1?'<button class="btn primary big" id="next">Next</button>':'<button class="btn primary big" id="finish">Finish and score</button>'}</div>`,hr(oe("#card"),n,{mode:"mock",saved:e.answers[n.id],sourcesOpen:!Pe.sourcesClosed,onAnswer:i=>{e.answers[n.id]={...e.answers[n.id],...i}}}),oe("#card details.sources")?.addEventListener("toggle",i=>{Pe.sourcesClosed=!i.target.open}),Tn(n)&&!e.answers[n.id]&&(e.answers[n.id]={}),t.clock){let i=()=>{let o=Math.floor((Date.now()-e.start)/1e3),r=oe("#clock");r&&(r.textContent=`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")} of ${t.clock}`)};i(),clearInterval(Pe.clock),Pe.clock=setInterval(i,1e3)}oe("#prev").addEventListener("click",()=>{e.i--,gs()}),oe("#next")?.addEventListener("click",()=>{e.i++,gs(),window.scrollTo(0,0)}),oe("#finish")?.addEventListener("click",()=>{let i=e.items.filter(o=>Tn(o)?e.answers[o.id]?.choice===void 0:!e.answers[o.id]?.text?.trim()).length;if(i&&!Pe.confirmBlank){Pe.confirmBlank=!0,_e(`${i} left blank. Press Finish again to score anyway.`);return}if(Pe.confirmBlank=!1,clearInterval(Pe.clock),e.minutes=Math.round((Date.now()-e.start)/6e4),e.phase="score",e.wi=0,e.wr={},e.items.length===e.partA){ch();return}gs(),window.scrollTo(0,0)})}function lh(){let e=Pe.mock,t=e.items.slice(e.partA),n=t[e.wi];Ie.className=va()||n.set?"wide":"",Ie.innerHTML=`<div class="row spread small muted"><span>Scoring ${Q.mock.sections?"your written answers":"Part B"} \xB7 ${e.wi+1} of ${t.length} \xB7 ${E(Os(n,!0))}</span></div>
    <section class="panel enter" id="card"></section>`;let s=oe("#card"),a=`<div class="stack"><b>Your answer</b><div class="your">${E(e.answers[n.id]?.text||"(blank)")}</div></div>`,i=`<div class="stack"><b>Your code</b><pre class="code"><code>${E(e.answers[n.id]?.text||"(blank)")}</code></pre></div>`;s.innerHTML=n.type==="code"?`<div class="row"><span class="chip accent">${E(St(n.skill))}</span></div><h3 class="ctitle">${E(n.title)}</h3><details class="sources"><summary>The task</summary><div class="md"><p>${Fs(n.prompt)}</p></div>${n.given?vt(n.given):""}</details>${i}`:n.type==="fr"?`<div class="row"><span class="chip accent">${E(St(n.skill))}</span></div>${n.set?on(Q.sets[n.set],!1):""}${cr(n)}${a}`:n.type==="frq"?`<div class="row"><span class="chip accent">${E(St(n.skill))}</span>${eh(n)}</div>${n.set?on(Q.sets[n.set],!1):""}${dr(n)}${a}`:n.type==="essay"?`<div class="row"><span class="chip accent">${E(St(n.skill))}</span></div>${n.set?on(Q.sets[n.set],!1):""}<div class="prompt"><b>${ir(n)}.</b> ${E(n.prompt)}</div><div class="stack"><b>Your essay</b><div class="your">${E(e.answers[n.id]?.text||"(blank)")}</div></div>`:`<div class="row"><span class="chip accent">${E(St(n.skill))}</span><span class="src">${E(n.source)}</span></div>
    ${vt(n.listII,ki(n,1))}<div class="prompt">${E(n.prompt)}</div>${a}`;let o=document.createElement("div");o.className="stack",s.append(o);let r=(d,c)=>{e.wr[n.id]={score:d,levels:c||[d]},o.insertAdjacentHTML("beforeend",`<div class="row"><button class="btn primary big" id="nextwr">${e.wi<t.length-1?"Next":"See my score"}</button></div>`),oe("#nextwr").addEventListener("click",async()=>{if(e.wi<t.length-1){e.wi++,lh(),window.scrollTo(0,0);return}await ch(),window.scrollTo(0,0)}),oe("#nextwr").focus({preventScroll:!0})};n.type==="code"||n.type==="essay"||n.type==="frq"?wa(o,n,r,{showModel:!1}):n.type==="fr"?pr(o,n,d=>r(d),{showExamples:!1}):fr(o,n,e.answers[n.id]?.text||"",r,{showModel:!1})}var wi=(e,t)=>{if(e.type==="fr")return t;let n=e.type==="wr"?4:xt(e);return t===n?1:t*2>=n?.5:0};async function ch(){let e=Pe.mock,t=e.items.slice(0,e.partA),n=e.items.slice(e.partA),s=t.reduce((c,u)=>c+(e.answers[u.id]?.choice===u.answer?Q.mock.partA.points:0),0),a=Dr(Q,n.map(c=>wt(c,e)),n);e.score=s+a,e.a=s,e.b=a;let i=rn(),o=Date.now();for(let c of t){let u=e.answers[c.id]?.choice;i.cards[c.id]=Dn(i.cards[c.id]||bs(),u===c.answer?1:0,o,{choice:u??-1})}for(let c of n){let u=wt(c,e);i.cards[c.id]=Dn(i.cards[c.id]||bs(),wi(c,u),o,{wr:{text:(e.answers[c.id]?.text||"").slice(0,3e3),score:u,levels:e.wr[c.id]?.levels,ts:o}})}let r=xi(e.form)?.total??t.length*Q.mock.partA.points+Ri(Q,n),d=Object.fromEntries(e.items.map((c,u)=>[c.id,u<e.partA?e.answers[c.id]?.choice??-1:wt(c,e)]));i.mocks.push({ts:o,score:e.score,total:r,a:s,b:a,minutes:e.minutes,form:e.form,items:e.items.map(c=>c.id),resp:d}),i.mocks.length>30&&(i.mocks=i.mocks.slice(-30)),e.phase="done",await zs(),gs()}function Fp(e,t,n){let s=[];for(let a of[...t,...n]){let i=Os(a,n.includes(a)),o=s.find(r=>r.name===i);o||s.push(o={name:i,got:0,max:0}),o.got+=t.includes(a)?e.answers[a.id]?.choice===a.answer?Q.mock.partA.points:0:wt(a,e),o.max+=t.includes(a)?Q.mock.partA.points:xt(a)}return s.map(a=>`${E(a.name)} ${a.got} / ${a.max}`).join(" \xB7 ")}function zp(){let e=Pe.mock,t=Q.mock,n=e.items.slice(0,e.partA),s=e.items.slice(e.partA),a=n.length*t.partA.points,i=Ri(Q,s),o=va()&&s[0]?.set&&s.every(m=>m.set===s[0].set)?Q.sets[s[0].set]:null,r=xi(e.form)?.total??a+i,d={},c=[];for(let m of n)e.answers[m.id]?.choice!==m.answer&&(d[m.skill]=(d[m.skill]||0)+t.partA.points,c.push(m.id));for(let m of s){let l=m.type==="wr"?4:xt(m),p=wt(m,e);p<l&&(d[m.skill]=(d[m.skill]||0)+(m.type==="fr"&&va()?m.scale??t.partB.scale:1)*(l-p),c.push(m.id))}let u=Object.entries(d).sort((m,l)=>l[1]-m[1]);Ie.className="",Ie.innerHTML=`<section class="panel enter">
      <span class="eyebrow">${e.form?E(xi(e.form).name):E(t.name)}</span>
      <div class="row"><span class="scorebig">${e.score} / ${r}</span><span class="muted">${s.length?t.sections?Fp(e,n,s):n.length?`Part A ${e.a} / ${a} \xB7 Part B ${e.b} / ${i}`:`${s.length} free response${s.length===1?"":"s"}`:`${n.length} multiple choice`}${o?` (${s.filter(m=>wt(m,e)).length} of ${s.length} subparts \xD7 ${s[0].scale??t.partB.scale})`:""}${t.clock?` \xB7 ${e.minutes} min`:""}</span></div>
      ${u.length?`<div class="stack"><b>Where you lost points</b>
        <div class="tablewrap"><table><tbody>${u.map(([m,l])=>`<tr><td>${E(St(m))}</td><td class="num">${+l.toFixed(1)} point${l===1?"":"s"}</td><td class="num"><button class="btn small" data-drill="skill:${E(m)}">Practice this skill</button></td></tr>`).join("")}</tbody></table></div>
        <div class="row"><button class="btn primary" data-drill="mock:${c.join(",")}">Practice the ${c.length} I missed</button></div></div>`:"<p><b>Every point earned.</b></p>"}
      ${Np(e.form,n,e,s)}
      <div class="row"><button class="btn primary" id="again">${Q.forms?"All mocks":`Another ${E(t.name.toLowerCase())}`}</button><a class="btn" href="#review">Review</a><a class="btn ghost" href="#home">Home</a></div>
    </section>
    ${n.length&&s.length?`<h2>${E(t.sections?.mcq||"Part A")}</h2>`:""}
    ${n.map((m,l)=>{let p=e.answers[m.id]?.choice,w=p===m.answer;return`<details class="panel" ${w?"":"open"}><summary><span class="chip ${w?"good":"bad"}">${w?t.partA.points:0} / ${t.partA.points}</span> ${l+1}. ${E(St(m.skill))}</summary>
        <div class="stack">${m.stem?`<p>${rt(m.stem)}</p>`:""}${m.classes?vt(m.classes):""}${m.methods?vt(m.methods):""}${m.code?vt(m.code):""}${m.log?`<pre class="log">${E(m.log)}</pre>`:""}<p><b>${rt(m.question)}</b></p>
        ${p!==void 0&&!w?`<div class="feedback no"><span class="verdict">You chose: ${jn(m.choices[p])}</span><p>${rt(m.why[p])}</p></div>`:p===void 0?'<div class="feedback no"><span class="verdict">Left blank.</span></div>':""}
        <div class="feedback ok"><span class="verdict">Answer: ${jn(m.choices[m.answer])}</span><p>${rt(m.why[m.answer])}</p></div></div></details>`}).join("")}
    ${s.length&&!t.sections?`<h2>${n.length?"Part B":"Free response"}${o?`: ${E(o.name)}`:""}</h2>`:""}
    ${o?on(o,!1):""}
    ${s.map((m,l)=>(t.sections&&Os(m)!==Os(s[l-1]||n[0])?`<h2>${E(Os(m,!0))}</h2>`:"")+(!o&&m.set&&m.set!==s[l-1]?.set?on(Q.sets[m.set],!1):"")+(m.type==="code"||m.type==="essay"||m.type==="frq"?`<details class="panel" open><summary><span class="chip ${wt(m,e)===xt(m)?"good":wt(m,e)*2>=xt(m)?"warn":"bad"}">${wt(m,e)} / ${xt(m)}</span> ${m.type==="essay"?ir(m):m.type==="frq"?`${E(m.part||"")} ${yt(m.prompt)}`:E(m.title)}</summary>
        <div class="stack">${m.type==="essay"?`<div class="prompt">${E(m.prompt)}</div><b>Your essay</b><div class="your">${E(e.answers[m.id]?.text||"(blank)")}</div>`:m.type==="frq"?`<b>Your work</b><div class="your">${E(e.answers[m.id]?.text||"(blank)")}</div>`:`<b>Your code</b><pre class="code"><code>${E(e.answers[m.id]?.text||"(blank)")}</code></pre>`}
        <div class="tablewrap"><table><tbody>${m.rows.map((p,w)=>{let x=(e.wr[m.id].levels||[])[w]||0,k=p.max??(p.levels?p.levels.length-1:1);return`<tr><td class="num">${k===1?x?"\u2713":"\xB7":`${x} / ${k}`}</td><td><b>${E(p.name)}</b><br><span class="small">${rt(p.levels?p.levels[x]:p.earns||"")}</span></td></tr>`}).join("")}</tbody></table></div>
        ${ur(m,wt(m,e))}</div></details>`:m.type==="fr"?`<details class="panel" ${wt(m,e)?"":"open"}><summary><span class="chip ${wt(m,e)?"good":"bad"}">${wt(m,e)} / 1</span> ${E(m.part)} (${E(m.sub)}) ${E(m.prompt)}</summary>
        <div class="stack"><b>Your answer</b><div class="your">${E(e.answers[m.id]?.text||"(blank)")}</div>${mr(m,wt(m,e))}</div></details>`:`<details class="panel" open><summary><span class="chip ${wt(m,e)===4?"good":wt(m,e)>=2?"warn":"bad"}">${wt(m,e)} / 4</span> ${E(St(m.skill))}</summary>
      <div class="stack"><div class="your">${E(e.answers[m.id]?.text||"(blank)")}</div>${gr(m,wt(m,e),e.wr[m.id].levels.every(p=>p===2))}</div></details>`)).join("")}`,oe("#again").addEventListener("click",()=>{Pe.mock=null,Q.forms?gs():br(),window.scrollTo(0,0)}),yr()}var jp=new Set(["code","classes","methods","given","solution"]),Yp=new Set(["log","sample"]),tr=e=>Q.lang!=="math"&&jp.has(e);function Vp(e,t){return Array.isArray(t)?`<ul class="small">${t.map(n=>`<li>${rt(n)}</li>`).join("")}</ul>`:tr(e)?vt(t):Yp.has(e)?`<pre class="log">${E(t)}</pre>`:e==="listII"?vt(t,"List (ii)"):`<p>${Q.lang==="java"?Fs(t):rt(t)}</p>`}function dh(e){let t=Us(e),n=Array.isArray(e.choices)&&typeof e.answer=="number";return`${e.set&&Q.sets?.[e.set]?on(Q.sets[e.set],!1):""}
    ${t.filter(([s])=>!(n&&(s==="choices"||s==="why"))).map(([s,a])=>`<div class="qfield"><span class="small muted">${E(a)}</span>${Vp(s,e[s])}</div>`).join("")}
    ${n?`<ol class="qchoices" type="A">${e.choices.map((s,a)=>`<li class="${a===e.answer?"right":""}"><b>${a===e.answer?"\u2713 ":""}${jn(s)}</b>${e.why?.[a]?`<br><span class="small muted">${rt(e.why[a])}</span>`:""}</li>`).join("")}</ol>`:""}
    ${e.rows?`<div class="qfield"><span class="small muted">Rubric</span><ul class="small">${e.rows.map(s=>`<li><b>${E(s.name)}</b>${s.earns?`: ${rt(s.earns)}`:""}</li>`).join("")}</ul></div>`:""}
    <div class="row"><button class="btn small" data-qedit="${E(e.id)}">Edit</button></div>`}function Gp(e){let t=Us(e),n=Array.isArray(e.choices)&&typeof e.answer=="number",s=(a,i,o)=>`<textarea class="wr ${tr(o)?"mono":""}" name="${a}" rows="${Math.min(14,Math.max(2,Math.ceil(String(i).length/80)+String(i).split(`
`).length-1))}" spellcheck="${tr(o)?"false":"true"}">${E(i)}</textarea>`;return`<form class="stack qedit" data-qform="${E(e.id)}">
    ${t.filter(([a])=>!(n&&(a==="choices"||a==="why"))).map(([a,i])=>`<label class="stack"><span class="small muted">${E(i)}</span>
      ${Array.isArray(e[a])?e[a].map((o,r)=>s(`${a}.${r}`,o,a)).join(""):s(a,e[a],a)}</label>`).join("")}
    ${n?`<fieldset class="stack"><legend class="small muted">Choices. Pick the right answer; each choice has its explanation under it.</legend>
      ${e.choices.map((a,i)=>`<div class="qchoice"><label class="small"><input type="radio" name="answer" value="${i}" ${i===e.answer?"checked":""}> Right answer: choice ${"ABCDEFGH"[i]}</label>
        <span class="small muted">Choice ${"ABCDEFGH"[i]}</span>${s(`choices.${i}`,a,Q.lang==="none"?"":"code")}${Array.isArray(e.why)?`<span class="small muted">Explanation of choice ${"ABCDEFGH"[i]}</span>${s(`why.${i}`,e.why[i]||"","")}`:""}</div>`).join("")}</fieldset>`:""}
    <label class="small"><input type="checkbox" name="hidden" ${e.hidden?"checked":""}> Hide this question from students (it stays here, and its points come off the total)</label>
    ${e.verify?'<p class="small muted">This question was checked by running its code. An edit is not rechecked, so run any changed code yourself.</p>':""}
    <div class="row"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-qcancel="${E(e.id)}">Cancel</button>
      ${e.edited?`<button class="btn ghost" type="button" data-qrestore="${E(e.id)}">Restore original</button>`:""}</div></form>`}function Zo(e,t,n=!1){let s=`${e.hidden?'<span class="chip bad">Hidden</span>':""}${e.edited?`<span class="chip warn" title="${E(new Date(e.edited.ts).toLocaleString())}">Edited by ${E(e.edited.by||"a teacher")} \xB7 ${fs(e.edited.ts)}</span>`:""}`;return`<details class="qitem" data-qid="${E(e.id)}" ${n?"open":""}><summary><b>${t}.</b> <span class="chip">${E(Bs(e.type))}</span>${e.topic?`<span class="chip">${E(e.topic)}</span>`:""}${s} ${yt(wr(e))}</summary>
    <div class="qbody stack">${n?dh(e):""}</div></details>`}function Up(){Ie.className="";let e=Yi(Q),t=new Map;for(let l of e){let p=l.form||null;t.has(p)||t.set(p,[]),t.get(p).push(l.it)}let n=[];for(let l of Q.forms||[]){let p=l.group||Q.mock?.title||"Mocks",w=n.find(x=>x.name===p);w||n.push(w={name:p,forms:[]}),w.forms.push(l)}let s=l=>{let p=t.get(l)||[],w=p.filter(x=>x.hidden).length;return`${E(l.name)} <span class="small muted">\xB7 ${p.length} questions${w?`, ${w} hidden`:""} \xB7 ${l.total??Q.mock?.total} points</span>`},a=l=>`<details class="qform" data-form="${E(l.id)}"><summary><h3>${s(l)}</h3></summary>${(t.get(l)||[]).map((p,w)=>Zo(p,w+1)).join("")}</details>`,i=t.get(null)||[],o=Q.skills.map(l=>({sk:l,list:i.filter(p=>p.skill===l.id)})).filter(l=>l.list.length),r=e.filter(l=>l.it.edited).length;Ie.innerHTML=`<div id="qpage"><section class="hero"><span class="eyebrow">Questions \xB7 ${E(Ce.name)}</span><h1>Every question</h1>
      <p class="muted">Open a question to read it with its sources and answer. <b>Edit</b> changes it for every student${Bt.filter(l=>l.decks.includes(Q)).length>1?" in every section":""}, from their next visit; <b>Hide</b> takes it off without deleting it; <b>Restore original</b> undoes an edit.${r?` ${r} question${r===1?" is":"s are"} edited now.`:""}</p></section>
    <div class="row"><label class="sr" for="qsearch">Search the questions</label><input id="qsearch" type="search" placeholder="Search the questions" class="wide-in"></div>
    ${n.map(l=>`<details class="panel qgroup"><summary><b>${E(l.name)}</b> <span class="small muted">\xB7 ${l.forms.length} form${l.forms.length===1?"":"s"}</span></summary>${l.forms.map(a).join("")}</details>`).join("")}
    ${o.length?`<details class="panel qgroup"><summary><b>Review</b> <span class="small muted">\xB7 ${i.length} questions</span></summary>
      ${o.map(({sk:l,list:p})=>`<details class="qform"><summary><h3>${E(l.name)} <span class="small muted">\xB7 ${p.length} questions</span></h3></summary>${p.map((w,x)=>Zo(w,x+1)).join("")}</details>`).join("")}</details>`:""}</div>`;let d=oe("#qpage"),c=l=>e.find(p=>p.it.id===l)?.it,u=l=>+l.querySelector("summary b").textContent.replace(".",""),m=(l,p=!0)=>{let w=oe(`details.qitem[data-qid="${CSS.escape(l)}"]`);w.outerHTML=Zo(c(l),u(w),p);let x=e.find(k=>k.it.id===l)?.form;x&&(oe(`.qform[data-form="${CSS.escape(x.id)}"] h3`).innerHTML=s(x))};d.addEventListener("toggle",l=>{let p=l.target;if(!p.matches?.("details.qitem")||!p.open)return;let w=oe(".qbody",p);w.innerHTML.trim()||(w.innerHTML=dh(c(p.dataset.qid)))},!0),d.addEventListener("click",async l=>{let p=l.target.closest("[data-qedit],[data-qcancel],[data-qrestore]");if(p){if(l.preventDefault(),p.dataset.qedit){let w=c(p.dataset.qedit);oe(".qbody",p.closest("details")).innerHTML=Gp(w);return}if(p.dataset.qcancel)return m(p.dataset.qcancel);if(p.dataset.qrestore){let w=c(p.dataset.qrestore),x=$a(Q,w);try{await Ae.deleteEdit(x)}catch(k){_e("Not restored: "+(k.code||k.message));return}an=an.filter(k=>k.id!==x),Xs(Hs,an),m(w.id),_e("Restored the original.")}}}),d.addEventListener("submit",async l=>{let p=l.target.closest("form[data-qform]");if(!p)return;l.preventDefault();let w=c(p.dataset.qform),x=new FormData(p),k={};for(let[z]of Us(La(Q,w))){let P=La(Q,w)[z];k[z]=Array.isArray(P)?P.map((R,U)=>String(x.get(`${z}.${U}`)??w[z][U]).replace(/\r\n/g,`
`)):String(x.get(z)??w[z]).replace(/\r\n/g,`
`)}let T=x.has("answer")?+x.get("answer"):w.answer,y=Rr(Q,w,k,T,x.has("hidden")),W=$a(Q,w);try{if(y){let z={deck:Q.id,item:w.id,...y,by:ka()||Fe.email||"",ts:Date.now()};await Ae.saveEdit(W,z),an=[...an.filter(P=>P.id!==W),{id:W,...z}]}else await Ae.deleteEdit(W).catch(()=>{}),an=an.filter(z=>z.id!==W)}catch(z){_e("Not saved: "+(z.code||z.message));return}Xs(Hs,an),m(w.id),_e(y?y.hidden?"Saved. The question is hidden from students.":"Saved. Students see the change on their next visit.":"No changes from the original, so the original stays.")}),oe("#qsearch").addEventListener("input",l=>{let p=l.target.value.trim().toLowerCase();Ue("details.qitem").forEach(w=>{let x=c(w.dataset.qid);w.hidden=!!p&&!JSON.stringify([x.id,...Us(x).map(([k])=>x[k])]).toLowerCase().includes(p)}),Ue("details.qform, details.qgroup").forEach(w=>{let x=Ue("details.qitem",w).some(k=>!k.hidden);w.hidden=!!p&&!x,p&&(w.open=x)})})}var Xp=e=>e.split("@")[0].split(/[._]/).filter(Boolean).map(t=>t[0].toUpperCase()+t.slice(1)).join(" ");function _p(e){let t=e.split(/[,\t]/).map(u=>u.trim()).filter(Boolean);if(!t.length)return null;let n=u=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(u),s=(t.find(n)||"").toLowerCase(),a=t.find(u=>/^\d+$/.test(u))||"",i=t.filter(u=>!n(u)&&u!==a),o=i.find(u=>u.startsWith("@")),r=i.filter(u=>!u.startsWith("@")),d=r[0]||(s?Xp(s):""),c=o?o.slice(1):r[1]||"";return{name:d||c,email:s,ghId:a,login:c}}var ms=e=>({name:e.name||"",email:(e.email||"").toLowerCase(),ghId:e.ghId?String(e.ghId):"",login:e.login||"",courses:e.courses||[],...e.unlocks&&Object.keys(e.unlocks).length?{unlocks:e.unlocks}:{}}),ss="goblazers",fi="maple river cedar harbor meadow canyon pebble summit willow lantern falcon orchard prairie comet island garden copper violet amber thunder".split(" "),zd=()=>`${fi[Math.floor(Math.random()*fi.length)]}-${fi[Math.floor(Math.random()*fi.length)]}-${10+Math.floor(Math.random()*90)}`;async function jd(e,t,n=()=>{}){let s=0,a=0;for(let i of e){n(`Adding ${i.name}...`);let o=await Ae.findStudent({email:i.email,ghId:i.ghId}),r=ms({name:i.name||o?.name,email:i.email||o?.email,ghId:i.ghId||o?.ghId,login:i.login||o?.login,courses:[...new Set([...o?.courses||[],t.id])],unlocks:o?.unlocks}),d=$r(r);if(await Ae.saveStudent(d,r),o&&o.id!==d){let c=(await Ae.loadProgressMany([o.id]))[o.id];c&&(await Ae.saveProgress(d,c),await Ae.deleteProgress(o.id)),await Ae.deleteStudent(o.id)}t.passwords&&r.email&&!r.ghId&&await Ae.createLogin(r.email,ss)==="created"&&a++,s++}return{added:s,logins:a}}async function Kp(){let e=await Ae.listOldRoster();if(!e.length)return;let t=await Ae.listOldUsers(),n=0;for(let s of e){if(await Ae.findStudent({ghId:s.id}))continue;let a="gh-"+s.id;await Ae.saveStudent(a,ms({name:s.name,ghId:s.id,login:s.login,courses:s.courses?.length?s.courses:["csp"]}));let i=t.find(o=>String(o.ghId)===String(s.id));i&&!await Ae.loadProgress(a)&&await Ae.saveProgress(a,{firstSeen:i.firstSeen||Date.now(),lastActive:i.lastActive||0,decks:i.decks||{},book:i.book||{}}),n++}n&&_e(`Moved ${n} students from the old roster.`)}function ga(e=null){let t=oe("#assesspanel");if(!t)return;let n=Ai().filter(u=>u.decks[0]===Q),s=zn.filter(u=>u.deck===Q.id&&(u.courses||[]).some(m=>n.some(l=>l.id===m))).sort((u,m)=>u.date.localeCompare(m.date)),a=or(),i=yp(Q),o=e?zn.find(u=>u.id===e):null,r=new Set(o?.topics||[]),d=u=>n.length>1?u.courses.map(m=>os(m)?.period||m).join(", ")+" \xB7 ":"";t.innerHTML=`<h2>Assessments</h2>
    <p class="small muted">Put a quiz or test on the calendar with the units or topics it covers. Students in the sections checked see a countdown and a <b>Review for it</b> set made of just those questions.</p>
    ${s.length?`<div class="tablewrap"><table><tbody>${s.map(u=>`<tr${u.date<a?' class="muted"':""}><td><b>${E(u.name)}</b> <span class="small muted">\xB7 ${E(Jo(u.date))}${u.date<a?" (past)":""}</span><br><span class="small muted">${E(d(u))}${E(Gd(u))} \xB7 ${Q.items.filter(bi(u)).length} review questions</span></td>
      <td class="num"><button class="btn ghost small" data-aedit="${E(u.id)}">Edit</button><button class="btn ghost small" data-adel="${E(u.id)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="small muted">None yet.</p>'}
    <details id="assessadd" ${o?"open":""}><summary><b>${o?"Edit "+E(o.name):"Add an assessment"}</b></summary>
    <form id="assessform" class="stack">
      <div class="row"><label class="stack"><span class="small muted">Name</span><input name="name" required maxlength="100" value="${E(o?.name||"")}" placeholder="Unit 3 Quiz"></label>
        <label class="stack"><span class="small muted">Date</span><input type="date" name="date" required value="${E(o?.date||"")}"></label></div>
      ${n.length>1?`<div class="row small"><span class="muted">Sections:</span>${n.map(u=>`<label><input type="checkbox" name="course" value="${u.id}" ${(o?o.courses.includes(u.id):u===Ce)?"checked":""}> ${E(u.period||u.short)}</label>`).join("")}</div>`:""}
      <div class="stack"><span class="small muted">What it covers: check a whole unit, or open a unit and check its topics.</span>
        ${i.map(({sk:u,topics:m})=>`<details class="aunit"><summary><label><input type="checkbox" name="unit" value="${E(u.id)}" ${r.has(u.id)?"checked":""}> ${E(u.name)}</label>${m.length?` <span class="small muted">\xB7 ${m.length} topics</span>`:""}</summary>
          ${m.length?`<div class="atopics">${m.map(({t:l,name:p})=>`<label class="small"><input type="checkbox" name="topic" value="${E(l)}" data-unit="${E(u.id)}" ${r.has(l)||r.has(u.id)?"checked":""}> <b>${E(l)}</b>${p?" "+E(p):""}</label>`).join("")}</div>`:""}</details>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">${o?"Save":"Add"}</button>${o?'<button class="btn" type="button" id="acancel">Cancel</button>':""}<span class="small" id="amsg"></span></div>
    </form></details>`;let c=oe("#assessform",t);c.addEventListener("change",u=>{let m=u.target;if(m.name==="unit"&&Ue(`input[name=topic][data-unit="${CSS.escape(m.value)}"]`,c).forEach(l=>{l.checked=m.checked}),m.name==="topic"){let l=Ue(`input[name=topic][data-unit="${CSS.escape(m.dataset.unit)}"]`,c);oe(`input[name=unit][value="${CSS.escape(m.dataset.unit)}"]`,c).checked=l.every(p=>p.checked)}}),oe("#acancel",t)?.addEventListener("click",()=>ga()),c.addEventListener("submit",async u=>{u.preventDefault();let m=new FormData(c),l=oe("#amsg",t),p=[];for(let{sk:T,topics:y}of i)oe(`input[name=unit][value="${CSS.escape(T.id)}"]`,c).checked?p.push(T.id):p.push(...y.map(W=>W.t).filter(W=>oe(`input[name=topic][value="${CSS.escape(W)}"]`,c).checked));let w=n.length>1?m.getAll("course"):[Ce.id];if(!p.length){l.textContent="Check at least one unit or topic.";return}if(!w.length){l.textContent="Check at least one section.";return}let x=o?.id||"a"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),k={courses:w,deck:Q.id,name:String(m.get("name")).trim().slice(0,100),date:String(m.get("date")),topics:p,by:ka()||Fe.email||"",ts:Date.now()};try{await Ae.saveAssessment(x,k)}catch(T){l.textContent="Not saved: "+(T.code||T.message);return}zn=[...zn.filter(T=>T.id!==x),{id:x,...k}],_e(`${k.name} is on the calendar for ${Jo(k.date)}. Students see it on their next visit.`),ga()}),Ue("[data-aedit]",t).forEach(u=>u.addEventListener("click",()=>{ga(u.dataset.aedit),oe("#assessadd").scrollIntoView({block:"nearest"})})),Ue("[data-adel]",t).forEach(u=>u.addEventListener("click",async()=>{if(u.dataset.armed!=="1"){u.dataset.armed="1",u.textContent="Delete it?";return}try{await Ae.deleteAssessment(u.dataset.adel)}catch(m){_e("Not deleted: "+(m.code||m.message));return}zn=zn.filter(m=>m.id!==u.dataset.adel),_e("Deleted."),ga()}))}async function nr(){let e=oe("#teacherspanel");if(!e)return;let t=await Ae.listTeachers().catch(()=>[]);e.innerHTML=`<h2>Teachers</h2>
    <p class="small muted">A teacher signs in with their school email and sees the Class tab of the courses checked here. Adding a teacher makes their sign-in and emails them a link to choose a password. You (GitHub @jd12) see every course.</p>
    <div class="tablewrap"><table><tbody>${t.map(n=>`<tr><td><b>${E(n.name)}</b><br><span class="small muted">${E(n.id)}</span></td><td class="small">${(n.courses||[]).map(s=>E(os(s)?.short||s)).join(", ")}</td>
      <td class="num"><button class="btn ghost small" data-treset="${E(n.id)}">Send reset link</button><button class="btn ghost small" data-tdel="${E(n.id)}">Remove</button></td></tr>`).join("")||'<tr><td class="muted">No other teachers yet.</td></tr>'}</tbody></table></div>
    <form class="stack" id="addteacher"><b>Add a teacher</b>
      <div class="row"><input type="text" id="tname" placeholder="Name" required><input type="email" id="temail" placeholder="school email" required></div>
      <div class="row">${Bt.map(n=>`<label class="small"><input type="checkbox" value="${n.id}"> ${E(n.short)}</label>`).join("")}</div>
      <div class="row"><button class="btn primary" type="submit">Add teacher</button><span class="small muted" id="tmsg"></span></div></form>`,Ue("[data-treset]",e).forEach(n=>n.addEventListener("click",async()=>{await Ae.sendReset(n.dataset.treset),_e(`Reset link sent to ${n.dataset.treset}.`)})),Ue("[data-tdel]",e).forEach(n=>n.addEventListener("click",async()=>{if(!n.dataset.sure){n.dataset.sure="1",n.textContent="Remove for good";return}await Ae.deleteTeacher(n.dataset.tdel),nr()})),oe("#addteacher",e).addEventListener("submit",async n=>{n.preventDefault();let s=oe("#temail",e).value.trim().toLowerCase(),a=oe("#tname",e).value.trim(),i=Ue("input[type=checkbox]:checked",e).map(o=>o.value);if(!i.length){oe("#tmsg",e).textContent="Check at least one course.";return}oe("#tmsg",e).textContent="Adding...";try{let o=await Ae.createLogin(s,zd()+zd());await Ae.saveTeacher(s,{name:a,courses:i}),await Ae.sendReset(s),_e(o==="created"?`Added. ${s} was emailed a link to choose a password.`:`Added. ${s} already had a sign-in; a reset link was emailed too.`),nr()}catch(o){oe("#tmsg",e).textContent="Not added: "+(o.code||o.message)}})}async function Qp(){Ie.className="wide",Ie.innerHTML='<p class="muted">Loading...</p>';let e=(await Ae.listStudents(Ce.id)).filter(i=>i.email||i.ghId),t=await Ae.loadProgressMany(e.filter(i=>!i.ghId).map(i=>i.id)),n=[];for(let i of e.sort(lr)){if(i.ghId){n.push({...i,github:!0});continue}t[i.id]?.pwSet||n.push({...i,password:ss})}let s=location.origin+location.pathname,a=n.filter(i=>i.github).length;Ie.innerHTML=`<div class="row noprint"><a class="btn" href="#teacher">Back to the Class tab</a><button class="btn primary" id="printcards">Print</button><span class="small muted">${n.length-a} students have not chosen their own password yet${a?`; ${a} sign in with GitHub`:""}.</span></div>
    <div class="cards">${n.map(i=>`<div class="logincard"><b>${E(i.name)}</b><span>${E(Ce.name)}</span><span>Go to <span class="mono">${E(s)}</span></span>
      ${i.github?`<span><b>Sign in with GitHub</b>${i.login?`, as <span class="mono">@${E(i.login)}</span>`:""}.</span><span class="small">Use the GitHub button, not the email form. Your progress is the same in every course.</span>`:`<span>Email: <span class="mono">${E(i.email)}</span></span><span>First password: <span class="mono">${E(i.password)}</span></span><span class="small">You choose your own password the first time you sign in.</span>`}</div>`).join("")}</div>`,oe("#printcards").addEventListener("click",()=>window.print())}async function Zp(e){Ie.className="wide",Ie.innerHTML='<p class="muted">Loading...</p>';let n=(await Ae.listStudents(Ce.id).catch(()=>[])).find(k=>k.id===e);if(!n){Ie.innerHTML=`<section class="panel"><p>That student is not on the ${E(Ce.short)} roster.</p><a class="btn" href="#teacher">Back to the class</a></section>`;return}let s=(await Ae.loadProgressMany([e]))[e],a=s?.decks?.[Q.id]||{cards:{},mocks:[]},i=a.cards||{},o=Object.fromEntries(Si().map(k=>[k.id,k])),r=k=>Q.forms?.find(T=>T.id===k)?.name||Q.mock?.name||"Mock",d=k=>new Date(k).toLocaleString("en-US",{weekday:"short",month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"}),c=Object.values(i).reduce((k,T)=>k+(T.n||0),0),u=Object.values(i).reduce((k,T)=>k+(T.c||0),0),m=k=>k.type==="fr"?1:k.type==="wr"?4:xt(k),l=(k,{choice:T,score:y,latest:W})=>{let z=i[k.id];if(Tn(k)){let U=T===k.answer;return`<div class="feedback ${U?"ok":"no"}"><span class="verdict">${T==null?"Answer not recorded.":T<0?"Left blank.":`${U?"Right":"Wrong"}: ${jn(k.choices[T])}`}</span></div>${U?"":`<p class="small"><b>Answer:</b> ${jn(k.choices[k.answer])}</p>`}`}if(k.type==="output"||k.type==="trace")return`<div class="feedback ${z?.last===1?"ok":"no"}"><span class="verdict">${z?.last===1?"Right":"Wrong"}</span></div>${z?.typed?`<pre class="log">${E(z.typed)}</pre>`:""}`;let P=W!==!1&&z?.wr?z.wr.text:null,R=y??z?.wr?.score;return`<div class="feedback ${R===m(k)?"ok":R?"part":"no"}"><span class="verdict">Self-scored ${R??"?"} / ${m(k)}</span></div>${P!==null?`<div class="your">${E(P||"(blank)")}</div>`:'<p class="small muted">The written answer kept is from their latest attempt.</p>'}`},p=(k,T,y)=>`<div class="stuq"><p><b>${T+1}.</b> <span class="chip">${E(Bs(k.type))}</span>${k.topic?`<span class="chip">${E(k.topic)}</span>`:""} ${yt(wr(k))}</p>${l(k,y)}</div>`,w=[...a.mocks||[]].sort((k,T)=>T.ts-k.ts),x=Q.skills.map(k=>({sk:k,list:Q.items.filter(T=>T.skill===k.id&&i[T.id]?.n)})).filter(k=>k.list.length);Ie.innerHTML=`<p><a href="#teacher">&larr; ${E(Ce.period||Ce.short)} class</a></p>
    <section class="hero"><span class="eyebrow">${E(Ce.name)}</span><h1>${E(n.name||n.login)}</h1>
      <p class="muted">${E(n.email||"")}${n.login?` \xB7 GitHub @${E(n.login)}`:""} \xB7 ${s?"last active "+fs(s.lastActive):"not signed in yet"} \xB7 ${c} answers${c?`, ${Vt(u/c)}% right`:""} \xB7 ${ys(i).length} to redo</p></section>
    ${Ip(s,Ce.id)}
    <section class="panel"><h2>Quizzes and tests</h2>
      ${w.length?w.map((k,T)=>`<details class="stuattempt" data-k="${T}"><summary><b>${E(r(k.form))}</b> <span class="small muted">\xB7 ${E(d(k.ts))}${k.minutes?` \xB7 ${k.minutes} min`:""}</span> <span class="chip ${k.score>=k.total*.8?"good":k.score>=k.total*.5?"warn":"bad"}">${k.score} / ${k.total}</span></summary><div class="stack"></div></details>`).join(""):'<p class="muted">None taken yet.</p>'}
    </section>
    <section class="panel"><h2>Review</h2>
      ${x.length?x.map(({sk:k,list:T})=>{let y=T.reduce((z,P)=>z+i[P.id].n,0),W=T.reduce((z,P)=>z+i[P.id].c,0);return`<details class="stuskill" data-skill="${E(k.id)}"><summary><b>${E(k.name)}</b> <span class="small muted">\xB7 ${T.length} question${T.length===1?"":"s"}, ${y} answer${y===1?"":"s"}, ${Vt(W/y)}% right</span></summary><div class="stack"></div></details>`}).join(""):'<p class="muted">No review yet.</p>'}
    </section>`,Ue("details.stuattempt").forEach(k=>k.addEventListener("toggle",()=>{let T=oe(".stack",k);if(!k.open||T.innerHTML)return;let y=w[+k.dataset.k],W=y===w.find(P=>P.form===y.form),z=y.items?.length?y.items:(Q.forms?.find(P=>P.id===y.form)?.items||[]).map(P=>P.id);T.innerHTML=z.map((P,R)=>{let U=o[P];if(!U)return"";let S=y.resp?.[P];return p(U,R,Tn(U)?{choice:S!==void 0?S:W?i[P]?.pick:void 0}:{score:S,latest:W})}).join("")||'<p class="muted">The questions of this attempt were not recorded.</p>'})),Ue("details.stuskill").forEach(k=>k.addEventListener("toggle",()=>{let T=oe(".stack",k);if(!k.open||T.innerHTML)return;let y=x.find(W=>W.sk.id===k.dataset.skill).list.sort((W,z)=>i[z.id].ts-i[W.id].ts);T.innerHTML=y.map((W,z)=>{let P=i[W.id];return`${p(W,z,Tn(W)?{choice:P.last===1?W.answer:P.pick}:{})}<p class="small muted">Seen ${P.n} time${P.n===1?"":"s"}, last ${fs(P.ts)}.</p>`}).join("")}))}async function ps(){Ie.className="wide",Ie.innerHTML='<p class="muted">Loading the class...</p>';let e,t,n,s={};try{Qo()&&await Kp(),[e,t]=await Promise.all([Ae.listStudents(Ce.id),Ae.listRequests()]),n=await Ae.loadProgressMany(e.map(y=>y.id))}catch(y){Ie.innerHTML=`<section class="panel"><h1>Could not load the class</h1><p>${E(y.message)}</p><p class="muted">Check that the rules in firestore.rules are published, and that your account is a teacher of this course.</p></section>`;return}let a=e.map(y=>({...y,user:n[y.id]})).sort(lr),i=y=>{let W=y?.decks?.[Q.id];if(!W)return null;let z=Object.values(W.cards||{}),P=z.reduce((U,S)=>U+(S.n||0),0),R=z.reduce((U,S)=>U+(S.c||0),0);return{n:P,acc:P?R/P:0,sm:Wi(Q,W.cards||{}),mocks:W.mocks||[],cards:W.cards||{}}};a.forEach(y=>{y.s=i(y.user)});let o=Q.skills.filter(y=>Q.items.some(W=>W.skill===y.id)),r=new Set(a.flatMap(y=>(y.s?.mocks||[]).map(W=>W.form))),d=y=>y.col||y.group||y.name,c=[...new Set((Q.forms||[]).map(d))],u=(Q.forms||[]).length>6?c.map(y=>{let W=Q.forms.filter(z=>d(z)===y);return{label:y.replace(/^Quiz (\d+).*/,"Q$1").replace(/^Unit (\w+) Test.*/,"U$1").replace(/^Unit (\d+): .*/,"U$1 test").replace(/^Unit (\d+) topic quizzes$/,"U$1 quiz").replace(/^Unit 4A Checkpoint/,"4A").replace(/^AP Practice Section/,"PS").replace(/^AP Practice Exam/,"AP").replace(/^Midterm/,"Mid").replace(/^Semester 1 Final practice.*/,"Final"),title:y+": best percent on any practice form",ids:W.map(z=>z.id),fmt:z=>Vt(Math.max(...z.map(P=>P.score/(P.total||1))))+"%"}}).filter(y=>y.ids.some(W=>r.has(W))):(Q.forms||[]).map(y=>({label:y.short||y.name.replace(/^Mock (Test|Quiz) /,"Mock "),title:`${y.name}: best score of ${y.total??Q.mock.total}`,ids:[y.id],fmt:W=>Math.max(...W.map(z=>z.score))})),m=a.filter(y=>y.user?.lastActive>Date.now()-7*864e5).length,l=a.reduce((y,W)=>y+(W.s?.n||0),0),p=a.reduce((y,W)=>y+(W.s?W.s.acc*W.s.n:0),0),w=a.flatMap(y=>y.s?.mocks||[]),x=(Q.forms||[]).flatMap(y=>y.items.map(W=>({...W,form:y.name}))).filter(y=>a.some(W=>W.s?.cards?.[y.id]?.n)),k=[...Q.items,...x].map(y=>{let W=0,z=0,P=0,R=0,U={},S=[];for(let j of a){let L=j.s?.cards?.[y.id];if(L?.n){R++,W+=L.n,z+=L.c,L.last===0&&P++;for(let[N,v]of Object.entries(L.wrong||{}))U[N]=(U[N]||0)+v;L.wr&&S.push({who:j.name||j.login,...L.wr})}}let X=Object.entries(U).filter(([j])=>j!=="-1").sort((j,L)=>L[1]-j[1])[0];return{it:y,n:W,c:z,acc:W?z/W:null,missedLast:P,students:R,top:X,wrs:S}}).sort((y,W)=>(y.acc??2)-(W.acc??2)),T=y=>y==null?'<span class="heat hx">no data</span>':`<span class="heat ${y<.5?"h0":y<.8?"h1":"h2"}">${Vt(y)}%</span>`;Ie.innerHTML=`
  <section class="hero"><span class="eyebrow">Class view \xB7 ${E(Ce.name)} \xB7 ${E(Q.title)}</span><h1>${E(Ce.period||Ce.name)}</h1>${vi()?`<p class="countdown">${E(vi())}</p>`:""}</section>
  <section class="kpis">
    <div class="kpi"><b>${a.filter(y=>!y.off).length}</b><span class="small muted">on the roster</span></div>
    <div class="kpi"><b>${m}</b><span class="small muted">active in the last 7 days</span></div>
    <div class="kpi"><b>${$n(a.reduce((y,W)=>y+Sn(W.user,Rs(6),Ce.id),0))}</b><span class="small muted">on the site in the last 7 days, the whole class</span></div>
    <div class="kpi"><b>${l}</b><span class="small muted">answers</span></div>
    <div class="kpi"><b>${l?Vt(p/l)+"%":"\u2013"}</b><span class="small muted">right, all answers</span></div>
    ${Q.mock?`<div class="kpi"><b>${w.length}</b><span class="small muted">${E(Q.mock.name.toLowerCase())}s taken${w.length?`, mean ${Vt(w.reduce((y,W)=>y+W.score/(W.total||Q.mock.total),0)/w.length)}%`:""}</span></div>`:""}
  </section>
  ${t.length?`<section class="panel"><h2>Waiting to be added</h2><p class="small muted">These accounts signed in and are not on any roster. <b>Add</b> puts them in ${E(Ce.short)}.</p>
    <div class="tablewrap"><table><tbody>${t.map(y=>`<tr><td><b>@${E(y.login)}</b> <span class="muted small">${E(y.name)} \xB7 GitHub ${E(y.ghId)} \xB7 ${fs(y.ts)}</span></td>
      <td class="num"><input type="text" id="nm-${E(y.ghId)}" placeholder="Name on the roster" value="${E(y.name)}" style="max-width:220px"> <button class="btn primary" data-approve="${E(y.ghId)}" data-login="${E(y.login)}">Add</button> <button class="btn ghost" data-dismiss="${E(y.ghId)}">Dismiss</button></td></tr>`).join("")}</tbody></table></div></section>`:""}
  <section class="panel">
    <div class="row spread"><h2>Students</h2><button class="btn" id="csv">Download CSV</button></div>
    <div class="tablewrap"><table>
      <thead><tr><th>Student</th><th>Last active</th><th class="num" title="Active time in this course in the last 7 days (idle time not counted)">Time, 7 days</th><th class="num">Answers</th><th class="num">Right</th><th class="num" title="Questions answered wrong the last time, review and mocks">To redo</th>${Q.forms?u.map(y=>`<th class="num" title="${E(y.title)}">${E(y.label)}</th>`).join(""):'<th class="num">Mock best</th><th class="num">Mock last</th>'}${Ce.book?'<th class="num" title="Book sections with every activity done">Book</th>':""}${o.map(y=>`<th title="${E(y.name)}">${E(y.short||y.from)}</th>`).join("")}</tr></thead>
      <tbody>${a.map(y=>`<tr>
        <td><a href="#student-${encodeURIComponent(y.id)}"><b>${E(y.name||y.login)}</b></a><br><span class="small muted">${E(y.email||(y.login?"@"+y.login:""))}</span></td>
        <td class="small">${y.user?fs(y.user.lastActive):"not signed in yet"}</td>
        <td class="num" style="white-space:nowrap" title="${y.user?`All time in this course: ${$n(Sn(y.user,"",Ce.id))}`:""}">${y.user?.time?$n(Sn(y.user,Rs(6),Ce.id)):"\u2013"}</td>
        <td class="num">${y.s?.n||0}</td>
        <td class="num">${y.s?.n?Vt(y.s.acc)+"%":"\u2013"}</td>
        <td class="num">${y.s?ys(y.s.cards).length:"\u2013"}</td>
        ${Q.forms?u.map(W=>{let z=(y.s?.mocks||[]).filter(P=>W.ids.includes(P.form));return`<td class="num" title="${z.length} taken">${z.length?W.fmt(z):"\u2013"}</td>`}).join(""):`<td class="num">${y.s?.mocks.length?Math.max(...y.s.mocks.map(W=>W.score)):"\u2013"}</td>
        <td class="num">${y.s?.mocks.length?y.s.mocks[y.s.mocks.length-1].score:"\u2013"}</td>`}
        ${Ce.book?`<td class="num">${Jp(y.user)} / ${jt.length}</td>`:""}
        ${o.map(W=>`<td>${y.s&&y.s.sm[W.id].seen?T(y.s.sm[W.id].value):'<span class="heat hx">\u2013</span>'}</td>`).join("")}
      </tr>`).join("")}</tbody></table></div>
    <p class="small muted">Skill cells are mastery: 100% means every item in the skill was answered right three times in a row, spaced over days. A dash means the student has not tried that skill.</p>
  </section>
  ${Ce.course?Id(a):""}
  ${Ce.book?`<section class="panel">
    <h2>Book</h2>
    <p class="small muted">For each section: students who opened it, and students who finished every activity in it.</p>
    <div class="tablewrap"><table><thead><tr><th>Section</th><th class="num">Opened</th><th class="num">Finished</th><th>Not finished</th></tr></thead><tbody>
      ${jt.map(y=>{let W=a.filter(R=>R.user?.book?.[y.id]),z=W.filter(R=>{let U=Es(y),S=R.user.book[y.id];return U.length&&U.every(X=>S.a&&S.a[X])}),P=W.filter(R=>!z.includes(R));return`<tr><td><a href="#learn-${y.id}">${E(y.number)} ${E(y.title)}</a></td><td class="num">${W.length}</td><td class="num">${z.length}</td><td class="small">${P.map(R=>E(R.name||R.login)).join(", ")}</td></tr>`}).join("")}</tbody></table></div>
  </section>`:""}
  <section class="panel">
    <h2>Items, hardest first</h2>
    <p class="small muted">Right is the share of all attempts. Missed last is how many students got it wrong the last time they saw it. Open a row for the item, the wrong answer picked most, and the written responses.${k.some(y=>!y.n)?` ${k.filter(y=>!y.n).length} items nobody has tried yet are not listed.`:""}</p>
    <div class="stack">${k.filter(y=>y.n).map(({it:y,n:W,acc:z,missedLast:P,students:R,top:U,wrs:S})=>`<details>
      <summary><span class="row" style="display:inline-flex">${T(z)} <span class="mono small">${E(y.id)}</span>${y.form?` <span class="chip">${E(y.form)}</span>`:""} <span>${E(St(y.skill))} \xB7 ${E(Bs(y.type))}${y.type==="fr"?` \xB7 ${E(y.set&&(Q.sets[y.set]?.short||Q.sets[y.set]?.name)||"")} ${E(y.part)} (${E(y.sub)})`:""}</span> <span class="small muted">${R} students \xB7 ${W} attempts${P?` \xB7 missed last: ${P}`:""}</span></span></summary>
      <div class="stack panel">
        ${y.type==="essay"?`<div class="prompt">${E(y.prompt)}</div>`:y.type==="code"?`<h3 class="ctitle">${E(y.title)}</h3><div class="md"><p>${Fs(y.prompt)}</p></div>`:y.type==="wr"?`${vt(y.listII,ki(y,1))}<div class="prompt">${E(y.prompt)}</div>`:y.type==="fr"?`${cr(y)}<p class="small"><b>Earns the point:</b> ${E(y.earns)}</p>`:y.type==="frq"?`${y.set?on(Q.sets[y.set],!1):""}${dr(y)}`:`${y.stem?`<p>${rt(y.stem)}</p>`:""}${y.code?vt(y.code):""}${y.log?`<pre class="log">${E(y.log)}</pre>`:""}<p><b>${rt(y.question)}</b></p>`}
        ${Tn(y)?`<p><b>Answer:</b> ${jn(y.choices[y.answer])}</p>${U?`<p><b>Wrong answer picked most</b> (${U[1]} times): ${jn(y.choices[U[0]])}<br><span class="small muted">${rt(y.why[U[0]])}</span></p>`:""}`:""}
        ${y.type==="output"?`<p><b>Answer:</b></p><pre class="code"><code>${E(y.answer)}</code></pre>`:""}
        ${S.length?`<b>Latest written responses</b>${S.sort((X,j)=>j.ts-X.ts).map(X=>`<div class="stack"><span class="small"><b>${E(X.who)}</b> \xB7 self-scored ${X.score} / ${y.type==="fr"?1:y.type==="code"||y.type==="essay"||y.type==="frq"?xt(y):4}${y.type==="fr"?"":` (${(X.levels||[]).join(" + ")})`} \xB7 ${fs(X.ts)}</span><div class="your">${E(X.text||"(blank)")}</div></div>`).join("")}`:""}
      </div></details>`).join("")}</div>
  </section>
  <section class="panel">
    <h2>Roster: ${E(Ce.name)}</h2>
    <p class="small muted">Paste one student per line: <code>Name, school email</code>, with a GitHub username after it for a course that signs in with GitHub. Name is what the student goes by in class; it is the only name the site shows. A student already on another course keeps that course and gets this one too.${Ce.passwords?" A new school email gets a sign-in with a first password you can print; the student chooses their own the first time.":""}</p>
    <label for="rosterin" class="small muted">Students to add</label>
    <textarea id="rosterin" rows="5" class="out" placeholder="Brooklyn Chen, Sicheng.Chen@scsstudent.org${Ce.passwords?"":", brooklyn-gh"}"></textarea>
    <div class="row"><button class="btn primary" id="addroster">Add to roster</button>${Ce.passwords?'<a class="btn" href="#cards">Print sign-in cards</a>':""}<span class="small muted" id="rostermsg"></span></div>
    <details ${e.length<40?"open":""}><summary>${e.length} on the roster</summary><div class="stack"><div class="tablewrap"><table class="rostertable"><thead><tr><th>Name</th><th>School email</th><th>GitHub</th>${Ce.passwords?"<th>Password</th>":""}<th></th></tr></thead><tbody>${a.map(y=>`<tr>
      <td><input type="text" value="${E(y.name)}" data-name="${E(y.id)}" aria-label="Name in class"></td>
      <td class="small">${E(y.email)||'<span class="muted">none yet</span>'}</td>
      <td class="small"><input type="text" class="mono" value="${y.login?"@"+E(y.login):y.ghId?E(y.ghId):""}" data-gh="${E(y.id)}" placeholder="@username" aria-label="GitHub username"></td>
      ${Ce.passwords?`<td class="small">${y.ghId?"GitHub":y.email?y.user?.pwSet?"chosen":`first: <span class="mono">${E(ss)}</span>`:""}</td>`:""}
      <td class="num">${y.email&&Ce.passwords?`<button class="btn ghost small" data-reset="${E(y.email)}">Send reset link</button>`:""}<button class="btn ghost small" data-remove="${E(y.id)}">Remove</button></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted">Edit a name and press Enter to save it. Type a GitHub username and press Enter, and that student signs in with GitHub from then on (their email sign-in still works).${Ce.passwords?" Send reset link emails the student a link to choose a new password.":""} Remove takes the student off ${E(Ce.short)} only.</p></div></details>
  </section>
  <section class="panel" id="exampanel"></section>
  <section class="panel" id="assesspanel"></section>
  ${Qo()?'<section class="panel" id="teacherspanel"><h2>Teachers</h2><p class="muted">Loading...</p></section>':""}`,Ce.course&&Dd(Ie,a,async(y,W)=>{let z={...y.unlocks||{}};W?z.csp=or():delete z.csp;try{await Ae.saveStudent(y.id,ms({...y,unlocks:z})),y.unlocks=z,_e(W?`${y.name||y.login}: the course is open.`:`${y.name||y.login}: the course is closed again.`)}catch(P){_e("Not saved: "+(P.code||P.message)+". Publish the latest firestore.rules first.")}}),Ue("[data-name]").forEach(y=>y.addEventListener("keydown",async W=>{if(W.key!=="Enter")return;let z=e.find(R=>R.id===y.dataset.name),P=y.value.trim();P&&(await Ae.saveStudent(z.id,ms({...z,name:P})),_e("Saved."),y.blur())})),Ue("[data-gh]").forEach(y=>y.addEventListener("keydown",async W=>{if(W.key!=="Enter")return;let z=e.find(S=>S.id===y.dataset.gh),P=y.value.trim().replace(/^@/,"");if(!P)return await Ae.saveStudent(z.id,ms({...z,ghId:"",login:""})),_e("GitHub removed."),ps();let R;try{let S=await fetch(`https://api.github.com/users/${encodeURIComponent(P)}`);if(!S.ok)throw new Error(S.status);R=await S.json()}catch{_e(`No GitHub account named @${P}.`);return}let U=await Ae.findStudent({ghId:String(R.id)});if(U&&U.id!==z.id){_e(`@${R.login} is already on file for ${U.name}.`);return}await Ae.saveStudent(z.id,ms({...z,ghId:String(R.id),login:R.login})),_e(`${z.name} signs in with GitHub as @${R.login} from now on.`),ps()})),Ue("[data-reset]").forEach(y=>y.addEventListener("click",async()=>{try{await Ae.sendReset(y.dataset.reset),_e(`Reset link sent to ${y.dataset.reset}.`)}catch(W){_e("Not sent: "+(W.code||W.message))}})),Ue("[data-approve]").forEach(y=>y.addEventListener("click",async()=>{let W=y.dataset.approve;await jd([{ghId:W,login:y.dataset.login,name:oe(`#nm-${CSS.escape(W)}`).value.trim()||y.dataset.login,email:""}],Ce),await Ae.removeRequest(W),_e("Added."),ps()})),Ue("[data-dismiss]").forEach(y=>y.addEventListener("click",async()=>{await Ae.removeRequest(y.dataset.dismiss),ps()})),Ue("[data-remove]").forEach(y=>y.addEventListener("click",async()=>{if(y.dataset.sure){let W=e.find(P=>P.id===y.dataset.remove),z=(W.courses||[]).filter(P=>P!==Ce.id);z.length?await Ae.saveStudent(W.id,ms({...W,courses:z})):await Ae.deleteStudent(W.id),_e(`Removed from ${Ce.short}.`),ps()}else y.dataset.sure="1",y.textContent="Remove for good"})),oe("#addroster").addEventListener("click",async()=>{let y=oe("#rostermsg"),W=oe("#rosterin").value.split(`
`).map(_p).filter(Boolean),z=[],P=[];for(let U of W){if(U.login&&!U.ghId){y.textContent=`Looking up @${U.login}...`;try{let S=await fetch(`https://api.github.com/users/${encodeURIComponent(U.login)}`);if(!S.ok)throw new Error(S.status);let X=await S.json();U.ghId=String(X.id),U.login=X.login}catch{z.push("@"+U.login);continue}}if(!U.email&&!U.ghId){z.push(U.name);continue}P.push(U)}y.textContent="Adding...";let R;try{R=await jd(P,Ce,U=>{y.textContent=U})}catch(U){y.textContent="",_e("Stopped: "+(U.code||U.message));return}y.textContent="",_e(`Added ${R.added}.${R.logins?` ${R.logins} new sign-ins with first passwords.`:""}${z.length?` Not added: ${z.join(", ")}.`:""}`),z.length||ps()}),Ln.renderExamPanel(),ga(),Qo()&&nr(),oe("#csv").addEventListener("click",()=>{let y=["name","login","last_active","minutes_7_days","minutes_all_time","answers","right_pct","mock_best","mock_last","to_redo",...(Q.forms||[]).map(R=>R.id+"_best"),...Q.skills.map(R=>R.id)],W=a.map(R=>[R.name||"",R.login||"",R.user?.lastActive?new Date(R.user.lastActive).toISOString():"",Math.round(Sn(R.user,Rs(6),Ce.id)/60),Math.round(Sn(R.user,"",Ce.id)/60),R.s?.n||0,R.s?.n?Vt(R.s.acc):"",R.s?.mocks.length?Math.max(...R.s.mocks.map(U=>U.score)):"",R.s?.mocks.length?R.s.mocks[R.s.mocks.length-1].score:"",R.s?ys(R.s.cards).length:"",...(Q.forms||[]).map(U=>{let S=(R.s?.mocks||[]).filter(X=>X.form===U.id);return S.length?Math.max(...S.map(X=>X.score)):""}),...Q.skills.map(U=>R.s&&R.s.sm[U.id].seen?Vt(R.s.sm[U.id].value):"")]),z=[y,...W].map(R=>R.map(U=>`"${String(U).replace(/"/g,'""')}"`).join(",")).join(`
`),P=document.createElement("a");P.href=URL.createObjectURL(new Blob([z],{type:"text/csv"})),P.download=`${Q.id}-class-${new Date().toISOString().slice(0,10)}.csv`,P.click()})}function Jp(e){return e?.book?jt.filter(t=>{let n=Es(t),s=e.book[t.id];return n.length&&s&&n.every(a=>s.a&&s.a[a])}).length:0}async function sr(e){e.lazy&&(await Pr(e),ji([e]),Xs([e],an))}async function En(){Fe&&Q.lazy&&(Ie.innerHTML=`<p class="muted">Loading ${E(Ce.short)}...</p>`,await sr(Q)),em()}function em(){if(gi(),!Fe)return Lp();if(!er())return Tp();if(Fe.provider==="password"&&Qe&&!Ht&&!Ve?.pwSet)return Ep();let e=location.hash.slice(1)||"home";if(!Ln.taking()){if(Ln.leave(),e.startsWith("exam-"))return Ln.renderExam(decodeURIComponent(e.slice(5)));if(e.startsWith("exammon-")&&Ws())return Ln.renderMonitor(decodeURIComponent(e.slice(8)));if(e==="account")return Mp();if(e==="cards"&&Ws())return Qp();if(clearInterval(Pe.clock),(e==="learn"||e.startsWith("learn-"))&&!Ce.book){let t=ws().find(n=>n.book);if(!t){location.hash="home";return}if(ba(t.id),gi(),Q.lazy)return En()}if(e==="misses")return Rp();if(e==="review")return(!Pe.session||Pe.session.i>=Pe.session.queue.length)&&(Pe.session=null),Li();if(e==="mock"&&!Q.mock){location.hash="home";return}if(e==="mock"){if(Pe.mock&&Pe.mock.phase==="done"&&(Pe.mock=null),Pe.startForm){let t=Pe.startForm;return Pe.startForm=null,br(t)}return gs()}if(e==="teacher"&&Ws())return ps();if(e.startsWith("student-")&&Ws())return Zp(decodeURIComponent(e.slice(8)));if(e==="questions"&&Kd())return Up();if((e==="course"||e.startsWith("course-"))&&!Ce.course){let t=ws().find(n=>n.course);if(!t){location.hash="home";return}if(ba(t.id),gi(),Q.lazy)return En()}if(e==="course")return Sd(Ie,Ps);if(/^course-u\d+$/.test(e))return $d(Ie,+e.slice(8),Ps);if(/^course-quiz-\d+-\d+$/.test(e)){let[,t,n]=e.match(/^course-quiz-(\d+)-(\d+)$/);return Ko(Ie,+t,+n,Ps)}return/^course-test-\d+$/.test(e)?Ko(Ie,+e.slice(12),"test",Ps):e.startsWith("course-")?Ld(Ie,e.slice(7),Ps):e==="learn"?ad(Ie,Od):e.startsWith("learn-")?id(Ie,e.slice(6),Od):qp()}}window.addEventListener("hashchange",()=>{window.scrollTo(0,0),En()});var hh=null;async function vr(e){if(Fe=e,!e)return Ve=null,Qe=null,Ht=null,En();let t=(async()=>{if(!e.login&&e.ghId)try{let a=await fetch(`https://api.github.com/user/${e.ghId}`);a.ok&&(e.login=(await a.json()).login)}catch{}if({teacher:Ht,student:Qe}=await Ae.whoIs(e).catch(()=>({teacher:null,student:null})),!Qe&&!Ht)return e.provider==="github"&&await Ae.requestAccess(e),En();if(an=await Ae.listEdits().catch(()=>[]),zn=await Ae.listAssessments().catch(()=>[]),await Ln.load(),Xs(Hs,an),Ve=await Ae.loadProgress(ya()).catch(()=>null),!Ve&&Qe&&e.provider==="github"){let a=await Ae.loadOldUser(e.uid);a&&(Ve={firstSeen:a.firstSeen||Date.now(),decks:a.decks||{},book:a.book||{}})}let n=Date.now();Ve||(Ve={firstSeen:n,decks:{}}),Ve.lastActive=n,Qe&&e.ghId&&!Qe.login&&e.login&&(Qe.login=e.login),await Ae.saveProgress(ya(),Ve).catch(a=>console.error(a)),Qe&&!Ht&&Ap();let s=null;try{s=localStorage.getItem("ap-review-course")}catch{}ba(rr.get("course")||s||ws()[0]?.id,!1),En()})();hh=t,await t}function tm(e,t){let n=7,s=()=>(n=n*16807%2147483647)/2147483647,a={index:.85,parallel:.7,byhand:.72,forloop:.65,listloop:.55,"wr-nolist":.45,"wr-logic":.6,controls:.5,risk:.55,"fr-risk":.5,"fr-control":.4,"fr-log":.55},i=0;for(let o of Bt){let r=o.decks[0];if(r.lazy)continue;let d=o.id==="cyber"?6:7;for(let c=0;c<d;c++,i++){let u=`Example ${o.short} Student ${"ABCDEFG"[c]}`,m=String(2e6+i),l="demo-ex-"+i,p=.75+(s()-.5)*.5,w=`example.${o.id}${c+1}@scsstudent.org`,x=w;if(e.students[x]={name:u,email:w,ghId:o.passwords?"":m,login:o.passwords?"":`example-${o.id}-${c+1}`,courses:[o.id]},o.passwords&&(e.accounts[w]={password:ss}),c===d-1)continue;let k={},T=Date.now()-3*864e5,y=Math.max(1,Math.ceil(r.items.length/200));for(let R of r.items.filter((U,S)=>S%y===0)){if(s()<.3)continue;let U=bs(),S=1+Math.floor(s()*3);for(let X=0;X<S;X++){T+=10*6e4;let j=s()<(a[R.skill]??.7)*p+.1;if(R.type==="wr"){let L=j?s()<.5?4:3:Math.floor(s()*3);U=Dn(U,L===4?1:L>=2?.5:0,T,{wr:{text:"(example answer)",score:L,levels:[Math.min(2,Math.ceil(L/2)),Math.floor(L/2)],ts:T}})}else if(R.type==="essay"){let L=xt(R),N=j?L-Math.floor(s()*3):Math.floor(s()*3);U=Dn(U,N===L?1:N*2>=L?.5:0,T,{wr:{text:"(example essay)",score:N,levels:R.rows.map(()=>0),ts:T}})}else if(R.type==="code"||R.type==="frq"){let L=R.rows.length,N=j?L-Math.floor(s()*2):Math.floor(s()*4);U=Dn(U,N===L?1:N*2>=L?.5:0,T,{wr:{text:"(example code)",score:N,levels:R.rows.map((v,A)=>A<N?1:0),ts:T}})}else R.type==="fr"?U=Dn(U,j?1:0,T,{wr:{text:"(example answer)",score:j?1:0,levels:[j?1:0],ts:T}}):U=Dn(U,j?1:0,T,(R.type==="mcq"||R.type==="vocab")&&!j?{choice:1+Math.floor(s()*3)}:{})}k[R.id]=U}let W=r.forms?[r.forms.find(R=>R.col&&R.date),r.forms.filter(R=>R.date&&!R.col).pop()||r.forms.filter(R=>R.group!=="Practice exams").pop()].filter(Boolean):[null],z=r.mock&&s()<.7?W.map(R=>{let U=R?.total??r.mock.total;return{ts:T,score:Math.round(U*(.45+p*.4)),total:U,a:0,b:0,minutes:21,form:R?R.id:null,items:[]}}):[];e.progress[x]={firstSeen:T-864e5,lastActive:T-Math.floor(s()*4)*864e5,pwSet:s()<.6,decks:{[r.id]:{cards:k,mocks:z}}};let P={days:{},sessions:[]};for(let R=13;R>=0;R--){if(s()<.45)continue;let U=new Date(Date.now()-R*864e5);U.setHours(15+Math.floor(s()*5),Math.floor(s()*60),0,0);let S=60*(5+Math.floor(s()*40)),X=+U;X+S*1e3>Date.now()||(P.sessions.push({start:X,end:X+S*1e3+6e4*Math.floor(s()*6),s:S,c:o.id}),P.days[Ci(X)]={s:S,c:{[o.id]:S}})}e.progress[x].time=P}}e.requests[2000099]={login:"example-new-account",name:"Example New Account",ts:Date.now()-36e5},e.students["demo.student@scsstudent.org"]={name:"Demo Student",email:"demo.student@scsstudent.org",ghId:t.student.ghId,login:t.student.login,courses:Bt.filter(o=>!o.passwords).map(o=>o.id)},e.students["demo.email@scsstudent.org"]={name:"Demo Email Student",email:"demo.email@scsstudent.org",ghId:"",login:"",courses:[...Bt.filter(o=>o.passwords).map(o=>o.id),"csp"]},e.accounts["demo.email@scsstudent.org"]={password:ss},e.teachers["history.teacher@sierracanyonschool.org"]={name:"Example History Teacher",courses:Bt.filter(o=>o.id.startsWith("whap")).map(o=>o.id)},e.accounts["history.teacher@sierracanyonschool.org"]={password:"teach-demo-7"}}(async function(){try{Ns&&await Promise.all((rr.has("lazy")?Hs.filter(t=>t.id==="csa"):Hs).map(sr)),Ae=Ns?Er({adminGithubIds:qd,seed:tm}):await Lr(Yd,up,{adminGithubIds:qd}),Ln=rd({backend:Ae,view:Ie,$:oe,$$:Ue,esc:E,toast:_e,isChoice:Tn,rowsMax:xt,keyOrders:rh,mountItem:hr,itemHTML:th,skillName:St,prose:rt,codeBlock:vt,choiceText:jn,frExamplesHTML:mr,modelHTML:gr,solutionHTML:ur,scoreFR:pr,scoreWR:fr,scoreRubric:wa,byLastName:lr,courseById:os,displayName:ka,teacherCourses:Ai,deck:()=>Q,course:()=>Ce,me:()=>Qe,user:()=>Fe,async switchTo(t){let n=ws().find(s=>t.includes(s.id));n&&n!==Ce&&(ba(n.id),gi()),await sr(Q)}})}catch(t){Ie.innerHTML=`<section class="panel"><h1>The site could not start</h1><p>${E(t.message)}</p></section>`;return}Ae.onAuth(t=>{hh&&t&&Fe&&t.uid===Fe.uid||vr(t)})})();
