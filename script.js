// 1-5 topshiriqlar
function boshla() {
  // 1) ismni saqlash
  localStorage.setItem("name", "Muhammad Siddiq");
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
  console.log(localStorage.length);

  document.getElementById("log").textContent = "1-5 bajarildi";
}

// 6-7) input orqali ism saqlash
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

document.getElementById("fruits").textContent = data.join(", ");

// 9) student objecti
let student = {
  name: "Muhammad Siddiq",
  age: 16,
  course: "Frontend"
};
localStorage.setItem("student", JSON.stringify(student));

data = JSON.parse(localStorage.getItem("student"));
console.log(data);

document.getElementById("student").innerHTML =
  "Name: " + data.name + "<br>" +
  "Age: " + data.age + "<br>" +
  "Course: " + data.course;

// 10) dark mode
let darkBtn = document.getElementById("darkBtn");

if (localStorage.getItem("theme") == "dark") {
  document.body.classList.add("dark");
  darkBtn.textContent = "Light mode";
}

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    darkBtn.textContent = "Light mode";
  } else {
    localStorage.setItem("theme", "light");
    darkBtn.textContent = "Dark mode";
  }
});
