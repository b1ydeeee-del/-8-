// Массив комплиментов
let compliments = [
    "Ты самая добрая 💖",
    "Ты невероятная 💕",
    "Ты вдохновляешь 💞",
    "Ты делаешь каждый день лучше 💝",
    "Ты прекрасна как весна 🌷",
    "Ты лучше всех на свете ✨",
    "Ты словно солнышко ☀️",
    "Ты чудо 🌺"
];

// Функция для создания поздравления
function generate() {
    console.log("Функция generate вызвана!"); // Для проверки в консоли
    
    // Получаем значения из полей ввода
    let nameInput = document.getElementById("name");
    let roleSelect = document.getElementById("role");
    
    if (!nameInput || !roleSelect) {
        console.error("Элементы не найдены!");
        return;
    }
    
    let name = nameInput.value.trim();
    let role = roleSelect.value;
    
    // Если имя не введено, используем обращение по умолчанию
    if (name === "") {
        name = "родная";
    }
    
    // Выбираем случайный комплимент
    let randomIndex = Math.floor(Math.random() * compliments.length);
    let randomText = compliments[randomIndex];
    
    // Формируем сообщение
    let message = `С 8 марта, ${role} ${name}! 🎉🌹 ${randomText}`;
    
    console.log("Сообщение:", message); // Проверяем сообщение
    
    // Выводим сообщение на страницу
    let outputDiv = document.getElementById("output");
    if (outputDiv) {
        outputDiv.innerHTML = message;
        outputDiv.classList.add("show");
    } else {
        console.error("output div не найден!");
    }
    
    // Запускаем конфетти
    createConfetti();
}

// Функция для создания конфетти
function createConfetti() {
    console.log("Создаем конфетти!"); // Проверка
    
    // Удаляем старое конфетти
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(c => c.remove());
    
    // Создаем 50 частиц конфетти
    for (let i = 0; i < 50; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Случайное положение по горизонтали
        conf.style.left = Math.random() * 100 + "%";
        
        // Случайная длительность анимации
        conf.style.animationDuration = (Math.random() * 2 + 2) + "s";
        
        // Случайная задержка начала анимации
        conf.style.animationDelay = Math.random() * 2 + "s";
        
        // Случайный цвет
        conf.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
        
        // Случайный размер
        let size = Math.random() * 10 + 5;
        conf.style.width = size + "px";
        conf.style.height = size + "px";
        
        // Добавляем на страницу
        document.body.appendChild(conf);
    }
    
    // Удаляем конфетти через 5 секунд
    setTimeout(() => {
        let confetti = document.querySelectorAll('.confetti');
        confetti.forEach(c => c.remove());
    }, 5000);
}

// Проверяем, загрузился ли скрипт
console.log("Скрипт загружен!");