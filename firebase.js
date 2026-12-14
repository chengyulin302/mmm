import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, onSnapshot, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAP2tyFDXJYIX-KrceNsuHFTECP7XOO3dM',
  authDomain: 'student-athlete-manager-44b6b.firebaseapp.com',
  projectId: 'student-athlete-manager-44b6b',
  storageBucket: 'student-athlete-manager-44b6b.firebasestorage.app',
  messagingSenderId: '863192767191',
  appId: '1:863192767191:web:ec88618cfcb3f074372e92',
  measurementId: 'G-W0ELX2LWNF'
};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),ownerEmail='chengyu.lin.3050@gmail.com';
const collections=['athletes','prescriptions','logs','jumps','assessments'];
let syncCache=Object.fromEntries(collections.map(k=>[k,new Map()])), activeUser=null, isOwner=false, ready=false;
document.querySelector('.app-shell').hidden=true;
document.querySelector('#authGate').hidden=false;

const reportError=error=>{console.error('Firestore',error);window.FS_SET_STATUS?.('雲端同步錯誤');document.querySelector('#authMessage').textContent=error.message||'連線失敗，請稍後重試。'};
const itemMap=list=>new Map((list||[]).filter(x=>x?.id!=null).map(x=>[String(x.id),x]));

async function canAccess(user){if(user.email?.toLowerCase()===ownerEmail)return true;const membership=await getDoc(doc(db,'team_members',user.email.toLowerCase()));return membership.exists()&&membership.data().active===true;}
function applyCache(){window.FS_APPLY_STATE?.(Object.fromEntries(collections.map(k=>[k,[...syncCache[k].values()]])))}
async function connectSharedData(){
  ready=false;syncCache=Object.fromEntries(collections.map(k=>[k,new Map()]));
  await Promise.all(collections.map(async name=>{const snap=await getDocs(collection(db,name));snap.forEach(d=>syncCache[name].set(d.id,{id:d.id,...d.data()}))}));
  ready=true;applyCache();window.FS_SET_STATUS?.('Firestore 即時共用');
  collections.forEach(name=>onSnapshot(collection(db,name),snap=>{syncCache[name]=new Map(snap.docs.map(d=>[d.id,{id:d.id,...d.data()}]));applyCache()},reportError));
}
window.FS_SAVE_STATE=state=>{
  if(!activeUser||!ready)return;
  for(const name of collections){const next=itemMap(state[name]),previous=syncCache[name];
    for(const [id,item] of next){if(JSON.stringify(item)!==JSON.stringify(previous.get(id))){previous.set(id,item);setDoc(doc(db,name,id),item).catch(reportError)}}
    for(const id of previous.keys())if(!next.has(id)){previous.delete(id);deleteDoc(doc(db,name,id)).catch(reportError)}
  }
};
window.FS_LIST_MEMBERS=async()=>{if(!isOwner)throw new Error('僅管理員可管理共用帳號');const snap=await getDocs(collection(db,'team_members'));return [{email:ownerEmail,owner:true},...snap.docs.map(d=>({email:d.id,...d.data()}))]};
window.FS_ADD_MEMBER=async email=>{if(!isOwner)throw new Error('僅管理員可授權帳號');await setDoc(doc(db,'team_members',email),{email,active:true,createdAt:new Date().toISOString()})};
window.FS_REMOVE_MEMBER=async email=>{if(!isOwner)throw new Error('僅管理員可移除授權');await deleteDoc(doc(db,'team_members',email))};
window.FS_SIGN_IN=()=>signInWithPopup(auth,new GoogleAuthProvider());
window.FS_SIGN_OUT=()=>signOut(auth);
onAuthStateChanged(auth,async user=>{
  activeUser=user;ready=false;
  if(!user){window.FS_SET_SESSION?.({user:null});return}
  try{isOwner=await canAccess(user);if(!isOwner){window.FS_SET_SESSION?.({user:null});await signOut(auth);document.querySelector('#authMessage').textContent='此 Google 帳號尚未獲管理員授權，請聯絡管理員。';return}
    await connectSharedData();window.FS_SET_SESSION?.({user,owner:isOwner});
  }catch(error){reportError(error);window.FS_SET_SESSION?.({user:null});await signOut(auth)}
});
