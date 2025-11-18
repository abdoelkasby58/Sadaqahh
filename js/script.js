// ===== Dark Mode =====
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "إيقاف الوضع الداكن";
  } else {
    darkModeBtn.textContent = "تفعيل الوضع الداكن";
  }
});

// ===== عداد التسبيح =====
let counter = 0;
const counterEl = document.getElementById("counter");
const tasbeehSound = document.getElementById("tasbeehSound");

document.getElementById("tasbeehBtn").addEventListener("click", () => {
  counter++;
  counterEl.textContent = counter;

  // تأثير تكبير العداد
  counterEl.style.transform = "scale(1.3)";
  setTimeout(() => {
    counterEl.style.transform = "scale(1)";
  }, 150);

  // تشغيل الصوت
  tasbeehSound.currentTime = 0;
  tasbeehSound.play();

  // رسالة خاصة
  console.log("اللهم اجعل هذا التسبيح صدقة جارية على روح صديقي، رحمه الله");
});

document.getElementById("resetBtn").addEventListener("click", () => {
  counter = 0;
  counterEl.textContent = counter;
});

// ===== قائمة الأدعية =====
const duas = [
  "اللهم آمنه من فزع يوم القيامة، واجعل نفسه آمنة مطمئنة",
  "اللهم أفسح له في قبره مد بصره، وافرش قبره من فراش الجنة",
  "اللهم إنه في ذمتك وحبل جوارك فقه فتنه القبر وعذاب النار",
  "اللهم أسكنه فسيح جناتك وارزق أهله الصبر والسلوان",
  "اللهم اغفر ذنوبنا وتقبل منا صالح الأعمال",
  "اللهم اجعل فقيدي وجمع موتى المسلمين في جنات الخلد منعمين مترفين",
  "اللهم آمنه من فزع يوم القيامة، واجعل نفسه آمنة مطمئنة ",
  "اللهم اجعل عن يمينه نورًا، وعن يساره نورًا، ومن أمامه نورًا، ومن فوقه نورًا، ومن تحته نورًا",
  "اللهم أفسح له في قبره مد بصره، وافرش قبره من فراش الجنة",
  "اللهمّ انظر إليه نظرة رضا، فإنّ من تنظُر إليه نظرة رضاً لا تعذّبه أبداً  ",
];

// const duaListEl = document.getElementById("duaList");
// duas.forEach(dua => {
//   const p = document.createElement("p");
//   p.textContent = dua;
//   duaListEl.appendChild(p);
// });

// ===== تسبيح عشوائي =====
const randomDuaEl = document.getElementById("randomDua");
document.getElementById("randomBtn").addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * duas.length);
  randomDuaEl.textContent = duas[randomIndex];
});
