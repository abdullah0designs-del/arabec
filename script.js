import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUhP9_A_vgqjEqGprKO6LfhvS6RMkMu1c",
  authDomain: "ashraf-7abed.firebaseapp.com",
  projectId: "ashraf-7abed",
  storageBucket: "ashraf-7abed.firebasestorage.app",
  messagingSenderId: "164764780600",
  appId: "1:164764780600:web:b5cb2a24402e7993c5becd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let currentUser = null;

// تنقل
window.showRegister = () => toggle("register");
window.showLogin = () => toggle("login");

function toggle(id) {
  document.querySelectorAll("div").forEach(d => d.classList.add("hide"));
  document.getElementById(id).classList.remove("hide");
}

// تسجيل
window.register = () => {
  const user = {
    name: name.value,
    grade: grade.value,
    phone: phone.value,
    password: password.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  currentUser = user;
  showStudent();
};

// دخول
window.login = () => {
  const saved = JSON.parse(localStorage.getItem("user"));
  if (
    loginPhone.value === saved.phone &&
    loginPass.value === saved.password
  ) {
    currentUser = saved;
    showStudent();
  } else if (loginPass.value === "Abdullah@555#") {
    toggle("admin");
    loadAdminLessons();
  } else {
    alert("بيانات غلط");
  }
};

// صفحة الطالب
function showStudent() {
  toggle("student");
  studentName.innerText = `أهلاً ${currentUser.name}`;
}

// دروس الطالب
window.showLessons = async () => {
  lessons.innerHTML = "";
  const snap = await getDocs(collection(db, "lessons"));
  snap.forEach(d => {
    const data = d.data();
    if (data.grade === currentUser.grade) {
      lessons.innerHTML += `<p>📘 ${data.title}</p>`;
    }
  });
};

// إضافة درس
window.addLesson = async () => {
  await addDoc(collection(db, "lessons"), {
    title: adminTitle.value,
    grade: adminGrade.value
  });
  adminTitle.value = "";
  loadAdminLessons();
};

// دروس المدير
async function loadAdminLessons() {
  adminLessons.innerHTML = "";
  const snap = await getDocs(collection(db, "lessons"));
  snap.forEach(d => {
    adminLessons.innerHTML += `
      <p>${d.data().title}
      <button onclick="deleteLesson('${d.id}')">❌</button></p>
    `;
  });
}

window.deleteLesson = async (id) => {
  await deleteDoc(doc(db, "lessons", id));
  loadAdminLessons();
};
