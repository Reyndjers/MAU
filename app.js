import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBnLOlasi_IbHbofddwIh4e-RivmkvZW24",
  authDomain: "baff-5993b.firebaseapp.com",
  projectId: "baff-5993b",
  storageBucket: "baff-5993b.firebasestorage.app",
  messagingSenderId: "402331222478",
  appId: "1:402331222478:web:e8fcfcbdf124afb8f4ab9f"
  measurementId: "G-N934QJSEM0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const queueRef = collection(db, "queue");

function render(snapshot) {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let data = [];
  snapshot.forEach(doc => {
    data.push({ id: doc.id, ...doc.data() });
  });

  if (data.length > 0) {
    document.getElementById("current").innerText = data[0].name;
  } else {
    document.getElementById("current").innerText = "Никого";
  }

  data.forEach(item => {
    let li = document.createElement("li");
    li.innerText = item.name + " (" + item.reason + ")";
    list.appendChild(li);
  });
}

onSnapshot(query(queueRef, orderBy("time")), render);

window.add = async function() {
  let name = document.getElementById("name").value;
  let reason = document.getElementById("reason").value;

  await addDoc(queueRef, {
    name,
    reason,
    time: Date.now()
  });
};

window.giveBuff = async function() {
  let snapshot = await getDocs(query(queueRef, orderBy("time")));
  let first = snapshot.docs[0];

  if (first) {
    await deleteDoc(doc(db, "queue", first.id));
  }
};