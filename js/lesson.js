/* ==============================
   1. PHONE CHECKER
   ============================== */
const phoneInput  = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan   = document.querySelector('#phone_result');

const phoneRegExp = /^\+7\s*\(?\d{3}\)?\s*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/;

phoneButton.addEventListener('click', () => {
    if (phoneRegExp.test(phoneInput.value)) {
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = 'green';
    } else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = 'red';
    }
});

/* ==============================
   2. INN CHECKER
   ============================== */
const innInput  = document.querySelector('#innInput');
const innButton = document.querySelector('#inn_button');
const innSpan   = document.querySelector('#inn_result');

const innRegExp = /^(\d{10}|\d{12})$/;

innButton.addEventListener('click', () => {
    if (innRegExp.test(innInput.value)) {
        innSpan.innerHTML = 'ИНН валиден';
        innSpan.style.color = 'green';
    } else {
        innSpan.innerHTML = 'ИНН невалиден';
        innSpan.style.color = 'red';
    }
});

/* ==============================
   3. TAB SLIDER (фото + автослайдер)
   ============================== */
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems        = document.querySelectorAll('.tab_content_item');
const tabsItemsParents = document.querySelector('.tab_content_items');

let currentIndex = 0;
let sliderInterval;

const hideTabContent = () => {
    tabsContentCards.forEach(card => card.style.display = 'none');
    tabsItems.forEach(item => item.classList.remove('tab_content_item_active'));
};

const showTabContent = (index = 0) => {
    tabsContentCards[index].style.display = 'block';
    tabsItems[index].classList.add('tab_content_item_active');
};

hideTabContent();
showTabContent(currentIndex);

const startSlider = () => {
    sliderInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % tabsContentCards.length;
        hideTabContent();
        showTabContent(currentIndex);
    }, 3000);
};
startSlider();

tabsItemsParents.addEventListener('click', e => {
    if (!e.target.classList.contains('tab_content_item')) return;
    clearInterval(sliderInterval);
    tabsItems.forEach((item, i) => {
        if (e.target === item) {
            currentIndex = i;
            hideTabContent();
            showTabContent(i);
        }
    });
    startSlider();
});

/* ==============================
   4. КОНВЕРТЕР
   ============================== */
const usd = document.querySelector('#usd');
const som = document.querySelector('#som');
const eur = document.querySelector('#eur');

const rates = { USD: 1, EUR: 0.92, SOM: 88.5 };

const convert = (value, from, to) => (value * rates[from] / rates[to]).toFixed(2);

[usd, som, eur].forEach(input => {
    input.addEventListener('input', () => {
        const val = input.value || 0;
        const from = input.id.toUpperCase();
        usd.value = from === 'USD' ? val : convert(val, from, 'USD');
        eur.value = from === 'EUR' ? val : convert(val, from, 'EUR');
        som.value = from === 'SOM' ? val : convert(val, from, 'SOM');
    });
});

/* ==============================
   5. CARD SWITCHER
   ============================== */
const prevBtn = document.querySelector('#btn-prev');
const nextBtn = document.querySelector('#btn-next');
const card    = document.querySelector('.card');

const data = [
    { id: 1, name: 'Алексей', age: 28 },
    { id: 2, name: 'Мария', age: 34 },
    { id: 3, name: 'Иван', age: 22 },
    { id: 4, name: 'Ольга', age: 31 },
    { id: 5, name: 'Пётр', age: 27 }
];

let idx = 0;

const render = () => {
    const { id, name, age } = data[idx];
    card.innerHTML = `
        <p>ID: <span>${id}</span></p>
        <p>Имя: <span>${name}</span></p>
        <p>Возраст: <span>${age}</span></p>
    `;
};
render();

prevBtn.addEventListener('click', () => {
    idx = (idx - 1 + data.length) % data.length;
    render();
});
nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % data.length;
    render();
});

/* ==============================
   6. ПОГОДА
   ============================== */
const cityInput = document.querySelector('.cityName');
const cityName  = document.querySelector('.city');
const temp      = document.querySelector('.temp');

const API_KEY = 'd2e7e8a1c5e8c7e8f9a1b2c3d4e5f6g7'; // Замени на свой!

cityInput.addEventListener('change', () => {
    const city = cityInput.value.trim();
    if (!city) return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`)
        .then(r => r.json())
        .then(d => {
            if (d.cod !== 200) throw new Error(d.message);
            cityName.textContent = d.name;
            temp.textContent = `${Math.round(d.main.temp)} °C`;
        })
        .catch(err => {
            cityName.textContent = 'Ошибка';
            temp.textContent = err.message;
        });
});