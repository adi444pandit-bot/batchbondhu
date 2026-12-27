const CDN = www.https://gstatic.com' + '/firebasejs/10.12.2/';
const { initializeApp } = await import(CDN + 'firebase-app.js');
const { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail, signOut } = await import(CDN + 'firebase-auth.js');
const { getFirestore, doc, getDoc, setDoc } = await import(CDN + 'firebase-firestore.js');

const firebaseConfig = {
  apiKey: "AIzaSyD45kidWKGzadRK5mn4VmihDdthbftO8DQ",
  authDomain: "firebaseapp.com",
  projectId: "batchbondhu",
  storageBucket: "batchbondhu.firebasestorage.app",
  messagingSenderId: "1092897005335",
  appId: "1:1092897005335:web:d790fa5277c7e2a9dae152",
  measurementId: "G-FGS75LMZHE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const box = document.createElement('div');
box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:linear-gradient(135deg,#eef2ff 0%,#f0fdfa 100%);padding:20px;overflow:auto;display:flex;flex-direction:column;justify-content:center;align-items:center;font-family:"Hind Siliguri",sans-serif;';
box.innerHTML = `
  <div style="background:#ffffff;padding:28px 24px;border-radius:24px;box-shadow:0 20px 40px -10px rgba(15,23,42,0.12);width:100%;max-width:380px;border:1px solid #e2e8f0;">
    <div style="text-align:center;margin-bottom:18px;">
      <span style="background:rgba(79,70,229,0.1);color:#4f46e5;padding:6px 14px;border-radius:99px;font-size:13px;font-weight:700;">কোচিং ম্যানেজমেন্ট</span>
      <h2 style="color:#0f172a;margin:10px 0 4px;font-size:26px;">ব্যাচবন্ধু</h2>
      <p style="color:#64748b;font-size:14px;margin:0;">আপনার কোচিং সেন্টারের অ্যাকাউন্টে প্রবেশ করুন</p>
    </div>
    <input id="cn" placeholder="কোচিংয়ের নাম (শুধু রেজিস্টারে)" style="width:100%;padding:12px 14px;margin:6px 0;border:1.5px solid #e2e8f0;border-radius:14px;box-sizing:border-box;font-family:inherit;font-size:15px;">
    <input id="em" type="email" placeholder="ইমেইল অ্যাড্রেস" style="width:100%;padding:12px 14px;margin:6px 0;border:1.5px solid #e2e8f0;border-radius:14px;box-sizing:border-box;font-family:inherit;font-size:15px;">
    <input id="pw" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" style="width:100%;padding:12px 14px;margin:6px 0;border:1.5px solid #e2e8f0;border-radius:14px;box-sizing:border-box;font-family:inherit;font-size:15px;">
    <button id="in" style="width:100%;padding:13px;margin-top:14px;background:linear-gradient(135deg,#4f46e5,#0d9488);color:#fff;border:none;border-radius:14px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;">লগইন করুন</button>
    <button id="up" style="width:100%;padding:12px;margin-top:10px;background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:14px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit;">নতুন কোচিং রেজিস্টার</button>
    <button id="rs" style="width:100%;padding:8px;margin-top:8px;background:transparent;color:#64748b;border:none;font-size:13px;cursor:pointer;font-family:inherit;">পাসওয়ার্ড ভুলে গেছি?</button>
    <p id="er" style="color:#e11d48;text-align:center;font-size:14px;margin:8px 0 0;font-weight:600;"></p>
  </div>
`;
document.body.append(box);

const out = document.createElement('button');
out.textContent = 'লগআউট';
out.style.cssText = 'position:fixed;top:22px;right:22px;z-index:99;padding:6px 14px;width:auto;margin:0;background:rgba(255,255,255,0.2);backdrop-filter:blur(6px);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:99px;font-size:12px;font-weight:700;cursor:pointer;font-family:"Hind Siliguri",sans-serif;';
document.body.append(out);

const v = id => box.querySelector('#' + id).value.trim();
const sayErr = t => box.querySelector('#er').textContent = t;

box.querySelector('#in').onclick = () => {
  sayErr('লগইন হচ্ছে...');
  signInWithEmailAndPassword(auth, v('em'), v('pw')).catch(() => sayErr('ইমেইল বা পাসওয়ার্ড ভুল হয়েছে!'));
};

box.querySelector('#up').onclick = async () => {
  if (!v('cn') || v('pw').length < 8) return sayErr('কোচিংয়ের নাম এবং কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন');
  sayErr('নতুন অ্যাকাউন্ট তৈরি হচ্ছে...');
  try {
    const c = await createUserWithEmailAndPassword(auth, v('em'), v('pw'));
    await updateProfile(c.user, { displayName: v('cn') });
    await setDoc(doc(db, 'coachings', c.user.uid), {
      coachingName: v('cn'),
      students: [],
      teachers: window.TEACHERS || []
    });
    location.reload();
  } catch (e) {
    sayErr('সমস্যা হয়েছে: ' + e.message);
  }
};

box.querySelector('#rs').onclick = () => {
  if (!v('em')) return sayErr('আগে ইমেইল লিখুন');
  sendPasswordResetEmail(auth, v('em')).then(() => sayErr('পাসওয়ার্ড রিসেট লিংক ইমেইলে পাঠানো হয়েছে'), e => sayErr('সমস্যা: ' + e.message));
};

out.onclick = () => signOut(auth);

window.syncToCloud = async () => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, 'coachings', user.uid), {
      coachingName: user.displayName || 'ব্যাচবন্ধু',
      students: window.S || [],
      teachers: window.TEACHERS || []
    }, { merge: true });
  } catch (e) {
    console.error('Cloud save error:', e);
  }
};

onAuthStateChanged(auth, async (u) => {
  box.style.display = u ? 'none' : 'flex';
  out.style.display = u ? 'block' : 'none';
  if (u) {
    if (u.displayName) {
      const title = document.querySelector('h1');
      if (title) title.textContent = u.displayName;
    }
    try {
      const snap = await getDoc(doc(db, 'coachings', u.uid));
      if (snap.exists()) {
        const data = snap.data();
        window.S = data.students || [];
        if (data.teachers) window.TEACHERS = data.teachers;
      } else {
        window.S = [];
        await window.syncToCloud();
      }
      if (typeof window.draw === 'function') window.draw();
      if (typeof window.att === 'function') window.att();
      if (typeof window.pub === 'function') window.pub();
      if (typeof window.list2 === 'function') window.list2();
    } catch (e) {
      console.error('Data load error:', e);
    }
  }
});
