import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,sendPasswordResetEmail,signOut} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

// Firebase থেকে পাওয়া নিজের মানগুলো বসান
const firebaseConfig={
  apiKey:'...',
  authDomain:'...',
  projectId:'...',
  appId:'...'
};
const auth=getAuth(initializeApp(firebaseConfig));

const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:99;background:var(--bg);padding:24px;overflow:auto';
box.innerHTML='<h2>ব্যাচবন্ধু</h2><input id="cn" placeholder="কোচিংয়ের নাম (শুধু রেজিস্টারে)"><input id="em" type="email" placeholder="ইমেইল"><input id="pw" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)"><button id="in">লগইন</button><button id="up">রেজিস্টার</button><button id="rs">পাসওয়ার্ড ভুলে গেছি</button><p id="er"></p>';
document.body.append(box);
const out=document.createElement('button');
out.textContent='লগআউট';
document.querySelector('main').append(out);

const v=id=>box.querySelector('#'+id).value.trim();
const say=t=>box.querySelector('#er').textContent=t;
const fail=()=>say('হয়নি। ইমেইল আর পাসওয়ার্ড ঠিক আছে কিনা দেখুন।');

box.querySelector('#in').onclick=()=>signInWithEmailAndPassword(auth,v('em'),v('pw')).catch(fail);
box.querySelector('#up').onclick=async()=>{
  if(!v('cn')||v('pw').length<8)return say('কোচিংয়ের নাম আর ৮ অক্ষরের পাসওয়ার্ড দিন');
  try{
    const c=await createUserWithEmailAndPassword(auth,v('em'),v('pw'));
    await updateProfile(c.user,{displayName:v('cn')});
    location.reload();
  }catch(e){fail()}
};
box.querySelector('#rs').onclick=()=>sendPasswordResetEmail(auth,v('em')).then(()=>say('ইমেইল চেক করুন'),fail);
out.onclick=()=>signOut(auth);

onAuthStateChanged(auth,u=>{
  box.style.display=u?'none':'block';
  if(u&&u.displayName)document.querySelector('h1').textContent=u.displayName;
});
