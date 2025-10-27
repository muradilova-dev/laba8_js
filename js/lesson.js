// Проверка номера телефона
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

// Регулярное выражение для российского номера телефона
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

// Проверка ИНН
const innInput = document.querySelector('#innInput');
const innButton = document.querySelector('#inn_button');
const innSpan = document.querySelector('#inn_result');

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

// TAB SLIDER
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems = document.querySelectorAll('.tab_content_item');
const tabsItemsParents = document.querySelector('.tab_content_items');

const hightTabsContentCards = () => {
    tabsContentCards.forEach((tabsContentCard) => {
        tabsContentCard.style.display = 'none';
    });
    tabsItems.forEach((tabItem) => {
        tabItem.classList.remove('tab_content_item_active');
    });
};

const showTabsContentCards = (indexElement = 0) => {
    tabsContentCards[indexElement].style.display = 'block';
    tabsItems[indexElement].classList.add('tab_content_item_active');
};

hightTabsContentCards();
showTabsContentCards();

let curretIndex = 0; // Первая вкладка
let intervalId; // Переменная для хранения интервала

// Функция для автоматического переключения
const startAuthoSlider = () => {
    intervalId = setInterval(() => {
        hightTabsContentCards();
        showTabsContentCards(curretIndex);
        curretIndex = (curretIndex + 1) % tabsItems.length;
    }, 2000); // 2 секунды
};

// Запуск автослайдера
startAuthoSlider();

// Остановка и переключение слайдера при клике на вкладку
tabsItemsParents.onclick = (event) => {
    clearInterval(intervalId); // Остановка слайдера
    if (event.target.classList.contains('tab_content_item')) {
        tabsItems.forEach((tabItem, tabItemIndex) => {
            if (event.target === tabItem) {
                hightTabsContentCards();
                showTabsContentCards(tabItemIndex);
                curretIndex = tabItemIndex;
                startAuthoSlider(); // Запуск слайдера заново
            }
        });
    }
};