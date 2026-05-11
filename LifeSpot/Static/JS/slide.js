document.addEventListener('DOMContentLoaded', () => {
    // Находим контейнер со слайдами
    const slides = document.querySelector('.slides');

    // Определяем количество слайдов
    const slideCount = document.querySelectorAll('.slide').length;

    // Находим кнопки «Назад» и «Вперёд»
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');

    let currentIndex = 0; // Переменная для хранения текущего слайда

    // Функция смены слайдов
    function goToSlide(index) {
        if (index < 0) {
            index = slideCount - 1; // Если нажали «Назад» на первом слайде, переходим на последний
        } else if (index >= slideCount) {
            index = 0; // Если нажали «Вперёд» на последнем слайде, переходим на первый
        }

        currentIndex = index; // Запоминаем текущий слайд
        slides.style.transform = `translateX(${-index * 100}%)`; // Сдвигаем контейнер со слайдами

        // Обновляем состояние индикаторов
        const indicators = document.querySelectorAll('.controls input');
        indicators.forEach((indicator, idx) => {
            indicator.checked = idx === currentIndex;
        });
    }

    // Добавляем обработчик клика для кнопки «Назад»
    prevButton.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    // Добавляем обработчик клика для кнопки «Вперёд»
    nextButton.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });

    // Устанавливаем первый активный слайд при загрузке страницы
    goToSlide(0);

    // Добавляем радиокнопки для каждого слайда
    const controlsContainer = document.querySelector('.controls');
    for (let i = 1; i <= slideCount; i++) {
        // Создание радиокнопки
        const radioInput = document.createElement('input');
        radioInput.type = 'radio';
        radioInput.name = 'slider';
        radioInput.id = `slide${i}`;

        // Создание метки для радиокнопки
        const radioLabel = document.createElement('label');
        radioLabel.setAttribute('for', `slide${i}`);

        // Добавляем радиокнопку и метку в контейнер
        controlsContainer.appendChild(radioInput);
        controlsContainer.appendChild(radioLabel);

        // Добавляем обработчик клика для каждой радиокнопки
        radioInput.addEventListener('change', () => {
            goToSlide(i - 1); // Индекс слайдов начинается с 0
        });
    }

    // Устанавливаем первую радиокнопку выбранной по умолчанию
    document.getElementById(`slide${currentIndex + 1}`).checked = true;

    // Добавляем слушатели для отслеживания движений мыши
    let startX = 0;
    let endX = 0;

    // Начало движения мыши
    document.addEventListener('mousedown', (event) => {
        startX = event.clientX;
    });

    // Окончание движения мыши
    document.addEventListener('mouseup', (event) => {
        endX = event.clientX;
        const diff = endX - startX;

        // Если разница положительная, значит движение было вправо (следующий слайд)
        if (diff > 0 && Math.abs(diff) > 50) {
            goToSlide(currentIndex - 1);
        }
        // Если разница отрицательная, значит движение было влево (предыдущий слайд)
        else if (diff < 0 && Math.abs(diff) > 50) {
            goToSlide(currentIndex + 1);
        }
    });
});