// // LocalStorage & Sessionstorage
// // Browser xotirasi 5mb
// // text => 1.2 bit
// // LocalStorage => doimiy xotira
// // Sessionstorage => vaqtinchalik xotira
// // setItem(), getItem(), removeItem(), clear()

// // setItem() => ma'lumot saqlash
// localStorage.setItem("name", "Diyora");
// localStorage.setItem("city", "Namangan");
// localStorage.setItem("key", "value"); => umumiy sintaksis
// let username = "Muhammadali";
// localStorage.setItem("user", username);
// // localStorage.setItem("age"); // X

// // getItem() => xotiradan malumot olish
// console.log(localStorage.getItem("city"));
// console.log(localStorage.getItem("name"));
// console.log(localStorage.getItem("user"));
// console.log(localStorage.getItem("age")); //null

// // removeItem() => ma'lumotni o'chirish
// localStorage.removeItem("user");

// // clear() => umumiy xotirani tozalash
// localStorage.clear();

// // Array va Object
// //Array saqlash
// let students = ["MuhammadSiddiq", "MuhammadAli", "Mirzamuhammad"];
// localStorage.setItem("students", JSON.stringify(students));
// let data = JSON.parse(localStorage.getItem("students"));
// console.log(data);

// // Uyga vazifa
// 1-5 topshiriqlar
if (localStorage.length == 0) {
  // 1) ismni saqlash
  localStorage.setItem("name", "MuhammadSiddiq");
  console.log(localStorage.getItem("name"));

  // 2) yoshni saqlash va console ga chiqarish
  localStorage.setItem("age", 16);
  console.log(localStorage.getItem("age"));

  // 3) city => Namangan
  localStorage.setItem("city", "Namangan");
  console.log(localStorage.getItem("city"));

  // 4) city ni o'chirish
  localStorage.removeItem("city");
  console.log(localStorage.getItem("city")); // null

  // 5) hammasini o'chirish
  localStorage.clear();
}

// // Amaliyot
let input = document.getElementById("username");
let btn = document.getElementById("save");
let result = document.getElementById("result");
console.log(input, btn, result);

btn.addEventListener("click", () => {
  localStorage.setItem("name", input.value);
  result.textContent = input.value;
});

let savedName = localStorage.getItem("name");
if (savedName) {
  result.textContent = savedName;
}

// 8) mevalarni saqlash
let mevalar = ["Olma", "Banan", "Uzum", "Nok", "Shaftoli"];
localStorage.setItem("mevalar", JSON.stringify(mevalar));

let data = JSON.parse(localStorage.getItem("mevalar"));
console.log(data);

document.getElementById("fruits").textContent = data;

// 9) student objecti
let student = {
  name: "MuhammadSiddiq",
  age: 16,
  course: "Frontend"
};
localStorage.setItem("student", JSON.stringify(student));

data = JSON.parse(localStorage.getItem("student"));
console.log(data);

document.getElementById("student").innerHTML =
  "Ism: " + data.name + "<br>" +
  "Yosh: " + data.age + "<br>" +
  "Kurs: " + data.course;

// 10) dark mode
let darkBtn = document.getElementById("darkBtn");

if (localStorage.getItem("theme") == "dark") {
  document.body.classList.add("dark");
}

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
