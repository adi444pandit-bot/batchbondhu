import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD45kidWKGzadRK5mn4VmihDdthbftO8DQ",
  authDomain: "batchbondhu.firebaseapp.com",
  projectId: "batchbondhu",
  storageBucket: "batchbondhu.firebasestorage.app",
  messagingSenderId: "1092897005335",
  appId: "1:1092897005335:web:d790fa5277c7e2a9dae152",
  measurementId: "G-FGS75LMZHE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const box = document.createElement('div');
box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#f4f6f8;padding:24px;overflow:auto;display:flex;flex-direction:column;justify-content:center;align-items:center;font-family:sans-serif;';
box.innerHTML = `
  <div style="background:#ffffff;padding:24px;border-radius:16px;box-shadow:0 4px 15px rgba(0,0,0,0.1);width:100%;max-width:380px;">
    <h2 style="text-align:center;color:#2e7d32;margin-top:0;">ব্যাচবন্ধু লগইন</h2>
    <input id="cn" placeholder="কোচিংয়ের নাম (শুধু রেজিস্টারে)" style="width:100%;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;">
    <input id="em" type="email" placeholder="ইমেইল অ্যাড্রেস" style="width:100%;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;">
    <input id="pw" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" style="width:100%;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;">
    <button id="in" style="width:100%;padding:12px;margin-top:10px;background:#2e7d32;color:#fff;border:none;border-radius:8px;font-size:16px;font-weight:bold;cursor:pointer;">লগইন করুন</button>
    <button id="up" style="width:100%;padding:12px;margin-top:8px;background:#6a1b9a;color:#fff;border:none;border-radius:8px;font-size:16px;font-weight:bold;cursor:pointer;">নতুন রেজিস্টার</button>
    <button id="rs" style="width:100%;padding:8px;margin-top:8px;background:transparent;color:#555;border:none;font-size:13px;cursor:pointer;text-decoration:underline;">পাসওয়ার্ড ভুলে গেছি</button>
    <p id="er" style="color:#d32f2f;text-align:center;font-size:14px;margin-top:10px;"></p>
  </div>
`;
document.body.append(box);

const out = document.createElement('button');
out.textContent = 'লগআউট';
out.style.cssText = 'position:fixed;top:12px;right:12px;z-index:999;padding:8px 14px;background:#d32f2f;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;';
document.body.append(out);

const v = id => box.querySelector('#' + id).value.trim();
const say = t => box.querySelector('#er').textContent = t;

box.querySelector('#in').onclick = () => {
  say('অপেক্ষা করুন...');
  signInWithEmailAndPassword(auth, v('em'), v('pw')).catch(e => say('হয়নি: ' + e.message));
};

box.querySelector('#up').onclick = async () => {
  if (!v('cn') || v('pw').length < 8) return say('কোচিংয়ের নাম এবং কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন');
  say('অ্যাকাউন্ট তৈরি হচ্ছে...');
  try {
    const c = await createUserWithEmailAndPassword(auth, v('em'), v('pw'));
    await updateProfile(c.user, { displayName: v('cn') });
    location.reload();
  } catch (e) {
    say('সমস্যা হয়েছে: ' + e.message);
  }
};

box.querySelector('#rs').onclick = () => {
  if (!v('em')) return say('আগে ইমেইল লিখুন');
  sendPasswordResetEmail(auth, v('em')).then(() => say('পাসওয়ার্ড রিসেট লিংক ইমেইলে পাঠানো হয়েছে'), e => say('সমস্যা: ' + e.message));
};

out.onclick = () => signOut(auth);

onAuthStateChanged(auth, u => {
  box.style.display = u ? 'none' : 'flex';
  out.style.display = u ? 'block' : 'none';
  if (u && u.displayName) {
    const title = document.querySelector('h1');
    if (title) title.textContent = u.displayName;
  }
});
