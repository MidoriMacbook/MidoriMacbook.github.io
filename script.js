// Ждем, когда загрузится страница
document.addEventListener('DOMContentLoaded', function() {

    // ========== 1. ИНИЦИАЛИЗАЦИЯ КАРТЫ ==========
    // Центрируем карту на Липецкой области
    var map = L.map('leaflet-map').setView([52.6, 39.6], 9); // Координаты центра области, зум 9

    // Добавляем слой карты (используем бесплатные тайлы OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // ========== 2. БАЗА ДАННЫХ ДОСТОПРИМЕЧАТЕЛЬНОСТЕЙ ==========
    const sites = [
        {
            name: 'Галичья Гора',
            coords: [52.6012, 38.9285],
            description: 'Уникальный заповедник, один из самых маленьких в мире. Здесь растут реликтовые растения, которых нет больше нигде в Центральной России. На скалах гнездятся редкие птицы.',
            image: 'https://example.com/galichya.jpg', // Замените на реальные фото позже
            type: 'заповедник'
        },
        {
            name: 'Воргольские скалы',
            coords: [52.5667, 38.3167],
            description: 'Живописный комплекс скал в долине реки Воргол. Известняковые обнажения, карстовые пещеры, редкие растения. Популярное место среди скалолазов и туристов.',
            image: '',
            type: 'памятник природы'
        },
        {
            name: 'Лес на Ворскле',
            coords: [50.6167, 35.9833], // Немец
            description: 'Старинный широколиственный лес, бывшая охотничья вотчина графов Шереметевых. Уникальные дубравы, возраст некоторых деревьев достигает 300 лет.',
            image: '',
            type: 'заповедник'
        },
        {
            name: 'Кудыкина гора',
            coords: [52.5153, 39.1025],
            description: 'Природный парк с сафари-парком, древнерусской крепостью и живописными ландшафтами. Отличное место для семейного отдыха.',
            image: '',
            type: 'природный парк'
        },
        {
            name: 'Задонский Рождество-Богородицкий монастырь',
            coords: [52.3903, 38.9208],
            description: 'Древний монастырь, духовный центр Черноземья. Красивая архитектура, святые источники, живописные виды на Дон.',
            image: '',
            type: 'духовный центр'
        }
    ];

    // ========== 3. СОЗДАЕМ МАРКЕРЫ И ПОПАПЫ ==========

    // Функция, которая определяет цвет маркера в зависимости от типа
    function getMarkerIcon(type) {
        let color = 'green';
        if (type === 'памятник природы') color = 'blue';
        if (type === 'природный парк') color = 'orange';
        if (type === 'духовный центр') color = 'purple';

        // Создаем красивый маркер с иконкой
        return L.divIcon({
            className: 'custom-marker',
            html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
            iconSize: [20, 20],
            popupAnchor: [0, -10]
        });
    }

    // Перебираем все достопримечательности и создаем маркеры
    sites.forEach(site => {
        const marker = L.marker(site.coords, {
            icon: getMarkerIcon(site.type),
            riseOnHover: true // Маркер поднимается при наведении
        }).addTo(map);

        // Привязываем всплывающее окно с краткой информацией
        marker.bindPopup(`
            <b>${site.name}</b><br>
            <i>${site.type}</i><br>
            <button onclick="showDetails('${site.name}')" style="margin-top: 10px; padding: 5px; background: #4caf50; color: white; border: none; border-radius: 3px; cursor: pointer;">
                Подробнее
            </button>
        `);

        // Добавляем обработчик клика на маркер
        marker.on('click', function() {
            updateInfoPanel(site);
        });
    });

    // ========== 4. ФУНКЦИЯ ДЛЯ ОБНОВЛЕНИЯ ПАНЕЛИ ИНФОРМАЦИИ ==========
    function updateInfoPanel(site) {
        const panel = document.getElementById('site-info');
        panel.innerHTML = `
            <h3>${site.name}</h3>
            <p><strong>Тип:</strong> ${site.type}</p>
            <p>${site.description}</p>
            ${site.image ? `<img src="${site.image}" alt="${site.name}" style="max-width: 100%; border-radius: 5px; margin-top: 10px;">` : ''}
            <p><small>Координаты: ${site.coords[0].toFixed(4)}, ${site.coords[1].toFixed(4)}</small></p>
        `;

        // Анимация
        panel.style.transform = 'scale(1.02)';
        setTimeout(() => panel.style.transform = 'scale(1)', 200);
    }

    // Глобальная функция для кнопки "Подробнее" в попапе
    window.showDetails = function(siteName) {
        const site = sites.find(s => s.name === siteName);
        if (site) updateInfoPanel(site);
    };

    // ========== 5. АНИМАЦИЯ ПРИ ПРОКРУТКЕ (из предыдущего урока) ==========
    const sections = document.querySelectorAll('section');

    function checkVisibility() {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100 && rect.bottom > 0) {
                section.classList.add('visible');
            }
        });
    }

    checkVisibility();
    window.addEventListener('scroll', checkVisibility);

    // ========== 6. ДОПОЛНИТЕЛЬНО: ДОБАВИМ ГРУППИРОВКУ МАРКЕРОВ ==========
    // Это пригодится, когда маркеров станет много
    setTimeout(() => {
        // Через 1 секунду после загрузки карты покажем подсказку
        const firstSite = sites[0];
        if (firstSite) {
            map.flyTo(firstSite.coords, 10, {
                animate: true,
                duration: 1.5
            });
        }
    }, 1000);
});