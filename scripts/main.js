// === 1. Зміна зображення ===
let myImage = document.querySelector("#main-image");

myImage.onclick = function () {
  let mySrc = myImage.getAttribute("src");
  if (mySrc === "images/firefox-icon.png") {
    myImage.setAttribute("src", "images/google-icon.png");
  } else {
    myImage.setAttribute("src", "images/firefox-icon.png");
  }
};

// === 2. Зміна фону самого контейнера (за текстом і картинкою) ===
let myBody = document.querySelector("body");

myBody.onclick = function (event) {
  // Перевіряємо, чи клік був саме по тегу <body> (пустому місцю), а не по вкладених елементах
  if (event.target.tagName.toLowerCase() === "body") {
    myBody.classList.toggle("alt-background");
  }
};

// === 3. Зміна тексту на Lorem Ipsum ===
let magicText = document.querySelector("#magic-text");

magicText.onclick = function () {
  let currentText = magicText.innerHTML;

  // Шукаємо ключове слово з оригінального тексту
  if (currentText.includes("Клікни на цей абзац")) {
    magicText.innerHTML = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Тепер тут зовсім інший текст, який змінився завдяки JS!";
    magicText.style.color = "white"; // Додатково міняємо колір тексту
  } else {
    // Повертаємо оригінал
    magicText.innerHTML = "Клікни на цей абзац! Він має змінитися на щось абсолютно інше.";
    magicText.style.color = "black";
  }
};

// === 4. Логіка для імені користувача ===
let myButton = document.querySelector("#user-button");
let myHeading = document.querySelector("#main-title");

function updateHeading(name) {
  myHeading.innerHTML = "JavaScript is amazing, " + name;
}

function setUserName() {
  let myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    updateHeading(myName);
  }
}

// Запуск при завантаженні
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  let storedName = localStorage.getItem("name");
  updateHeading(storedName);
}

// Запуск при кліку на кнопку
myButton.onclick = function () {
  setUserName();
};