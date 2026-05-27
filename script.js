function checkPassword() {
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (password === "28.05.2025") { // пример правильного пароля
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";
    error.textContent = "";
  } else {
    error.textContent = "Неверный пароль!";
  }
}

function goBack() {
  document.getElementById("page2").style.display = "none";
  document.getElementById("page1").style.display = "block";
}

function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function checkPassword2() {
  const password2 = document.getElementById("password2").value.trim().toLowerCase();
  const error2 = document.getElementById("error2");

  if (password2 === "меня") { // пример правильного пароля
    document.getElementById("modal").style.display = "none";
    document.getElementById("page2").style.display = "none";
    document.getElementById("page3").style.display = "block";
    error2.textContent = "";
  } else {
    error2.textContent = "Неверный пароль!";
  }
}

function goBackTo2() {
  document.getElementById("page3").style.display = "none";
  document.getElementById("page2").style.display = "block";
}

function nextPage4() {
  document.getElementById("page3").style.display = "none";
  document.getElementById("page4").style.display = "block";
}

function goBackTo3() {
  document.getElementById("page4").style.display = "none";
  document.getElementById("page3").style.display = "block";
}
function startTimer() {
  const startDate = new Date("2026-04-04T20:00:00"); // дата начала отношений
  const timerElement = document.getElementById("relationship-timer");

  setInterval(() => {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    timerElement.textContent = 
      `Мы вместе уже ${days} дней, ${hours} часов, ${minutes} минут и ${seconds} секунд ❤️`;
  }, 1000);
}
function nextPage4() {
  document.getElementById("page3").style.display = "none";
  document.getElementById("page4").style.display = "block";
  startTimer(); // запускаем таймер
}

