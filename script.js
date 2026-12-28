/* ===== ЗВЁЗДНЫЙ ФОН ===== */
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    if (!starsContainer) return;

    const starCount = window.innerWidth < 768 ? 40 : 80;
    starsContainer.innerHTML = '';

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = window.innerWidth < 768
            ? Math.random() * 1 + 0.5
            : Math.random() * 1.5 + 0.5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.opacity = Math.random() * 0.15 + 0.05;
        star.style.animationDelay = `${Math.random() * 3}s`;

        starsContainer.appendChild(star);
    }
}

/* ===== ПЛАВНАЯ НАВИГАЦИЯ ===== */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        const navHeight = document.querySelector('nav').offsetHeight;

        window.scrollTo({
            top: targetSection.offsetTop - navHeight - 10,
            behavior: 'smooth'
        });
    });
});

/* ===== ПОЯВЛЕНИЕ СЕКЦИЙ ===== */
function revealSections() {
    const sections = document.querySelectorAll('.section');
    const windowHeight = window.innerHeight;
    const revealPoint = windowHeight < 768 ? 50 : 100;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < windowHeight - revealPoint) {
            section.classList.add('visible');
            section.classList.remove('hidden');
        }
    });
}

/* ===== КНОПКА НАВЕРХ ===== */
const scrollTopBtn = document.getElementById('scrollTopBtn');

function toggleScrollButton() {
    if (!scrollTopBtn) return;
    scrollTopBtn.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
}

let scrollTimeout;
window.addEventListener('scroll', function () {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(function () {
            toggleScrollButton();
            revealSections();

            const sections = document.querySelectorAll('.section');
            const navLinks = document.querySelectorAll('.nav-link');
            const navHeight = document.querySelector('nav').offsetHeight;

            let currentSectionId = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - navHeight - 20;
                const sectionHeight = section.clientHeight;

                if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                    currentSectionId = `#${section.id}`;
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === currentSectionId) link.classList.add('active');
            });

            scrollTimeout = null;
        }, 100);
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===== ТАЧ-УСТРОЙСТВА ===== */
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.minHeight = '44px';
    });
}

/* ===== ПОВОРОТ / РЕСАЙЗ ===== */
window.addEventListener('orientationchange', function () {
    setTimeout(createStars, 300);
});

let resizeTimeout;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
        createStars();
        toggleScrollButton();
    }, 250);
});

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */
document.addEventListener('DOMContentLoaded', function () {
    createStars();
    revealSections();

    const firstSection = document.querySelector('.section');
    if (firstSection) {
        firstSection.classList.add('visible');
        firstSection.classList.remove('hidden');
    }

    toggleScrollButton();
});

if ('connection' in navigator && navigator.connection.saveData === true) {
    console.log('Режим экономии данных активирован');
}

/* ===== ДАННЫЕ КЕЙСОВ И ДОКУМЕНТОВ ===== */
const CASES = {
    'htu-brand': {
        title: 'Визуальная система ХТУ',
        meta: '2023 · Брендинг',
        images: [
            'images/case-htu-brand.jpg',
            'images/case-htu-brand-2.jpg',
            'images/case-htu-brand-3.jpg',
            'images/case-htu-brand-4.jpg',
            'images/case-htu-brand-5.jpg',
            'images/case-htu-brand-6.jpg',
            'images/case-htu-brand-7.jpg',
            'images/case-htu-brand-8.jpg',
            'images/case-htu-brand-9.jpg'
        ],
        text: `<p><strong>Задача:</strong> логотип и фирменный стиль университета — минималистичный, адаптивный, в цветах, близких к российскому флагу.</p>
               <p><strong>Решение:</strong> в знаке зашифрованы «%» и две точки на одной прямой — метафора помощи студенту в выборе направления. Дополнительный слой — буквица «Херъ». Шрифт — Golos Text.</p>
               <p><strong>Результат:</strong> внедрённая адаптивная система: основная, упрощённая и вертикальная версии, охранное поле, инверсия. После введения единого стиля увеличилось количество абитуриентов.</p>`,
        tags: ['Логотип', 'Айдентика', 'Носители']
    },
    'htu-site': {
        title: 'Сайт ХТУ',
        meta: '2023 · Веб-дизайн',
        images: [
            'images/case-htu-site.jpg',
            'images/case-htu-site-2.jpg',
            'images/case-htu-site-3.jpg',
            'images/case-htu-site-4.jpg'
        ],
        text: `<p><strong>Задача:</strong> макет десктопа и мобильной версии; минимализм, адаптив, версия для слабовидящих, нормы для образовательных сайтов.</p>
               <p><strong>Роль:</strong> UX-структура, UI-макет, адаптив, подготовка к вёрстке.</p>
               <p><strong>Результат:</strong> сайт оптимизировал процесс поступления — география абитуриентов расширилась за пределы Херсонской области.</p>`,
        tags: ['Веб-дизайн', 'Адаптив', 'UX']
    },
    'druk': {
        title: 'DRUK на RemaDays Warsaw',
        meta: '2023 · Графика, UI',
        images: [
            'images/case-druk.jpg',
            'images/case-druk-2.jpg',
            'images/case-druk-3.jpg',
            'images/case-druk-4.jpg',
            'images/case-druk-5.jpg',
            'images/case-druk-6.jpg'
        ],
        text: `<p><strong>Клиент:</strong> Денис Бояркин, DRUK Engine — цифровой инструмент для автоматизации типографий.</p>
               <p><strong>Задача:</strong> визуальное сопровождение стенда на выставке RemaDays Warsaw в стиле DRUK с логотипом, стилем и маскотом.</p>
               <p><strong>Результат:</strong> комплект материалов для стенда: плакаты, листовка, раскадровка анимационного ролика, визуалы для соцсетей. Особое внимание привлёк дизайн буклета из-за нестандартной конструкции.</p>`,
        tags: ['Графика', 'Выставка', 'Маскот']
    },
    'landing': {
        title: 'Лендинг «Копирайтер»',
        meta: '2023 · Веб, UI',
        images: [
            'images/case-landing.jpg',
            'images/case-landing-2.jpg'
        ],
        text: `<p><strong>Клиент:</strong> АртМастерс «Развивайся в профессии».</p>
               <p><strong>Решение:</strong> образ копирайтера — через В. Маяковского; стилистика русского конструктивизма; заголовки — Rodchenko, текст — PT Root.</p>
               <p><strong>Итог:</strong> лендинг демонстрировался на торжественном концерте вместе с другими работами участников образовательного проекта.</p>`,
        tags: ['Лендинг', 'Конструктивизм', 'UI']
    },
    'souvenirs': {
        title: 'Сувенирная продукция «В гостях у Науки»',
        meta: '2026 · Иллюстрация, графика',
        images: [
            'images/case-souvenirs.jpg',
            'images/case-souvenirs-2.jpg',
            'images/case-souvenirs-3.jpg',
            'images/case-souvenirs-4.jpg',
            'images/case-souvenirs-5.jpg',
            'images/case-souvenirs-6.jpg'
        ],
        text: `<p><strong>Клиент:</strong> ФГБОУ ВО «Херсонский технический университет».</p>
               <p><strong>Решение:</strong> иллюстрации сочетают космическую тематику и русские народные сказки. Рисунки выполнены в Krita на графическом планшете, стилизованы под графику советской научной фантастики: чёрно-белые с единственным ярким малиновым акцентом.</p>
               <p><strong>Итог:</strong> 12 макетов книжных закладок и кардхолдеры для мобильного телефона. Продукция распространялась среди абитуриентов.</p>`,
        tags: ['Иллюстрация', 'Сувениры', 'Krita']
    },
    'modernism': {
        title: 'Урбанистический мерч «Херсонский модернизм»',
        meta: '2019 · Коллажи, графика',
        images: [
            'images/case-modernism.jpg',
            'images/case-modernism-2.jpg',
            'images/case-modernism-3.jpg',
            'images/case-modernism-4.jpg',
            'images/case-modernism-5.jpg',
            'images/case-modernism-6.jpg',
            'images/case-modernism-7.jpg',
            'images/case-modernism-8.jpg',
            'images/case-modernism-9.jpg'
        ],
        text: `<p><strong>Клиент:</strong> проект «Херсонский модернизм назад в будущее».</p>
               <p><strong>Роль:</strong> редактирование и ретушь фотографий, разработка коллажей, подготовка макетов для печати.</p>
               <p><strong>Итог:</strong> 7 коллажей с разными зданиями. На итоговой выставке представлен мерч с авторскими принтами: магниты, футболки, экосумки.</p>`,
        tags: ['Коллаж', 'Мерч', 'Фотография']
    },
    'mentality': {
        title: 'Kherson Mentality',
        meta: '2026 · Брендинг',
        images: [
            'images/case-mentality.jpg',
            'images/case-mentality-2.jpg'
        ],
        text: `<p>Логотип и форма киберспортивной команды ХТУ. В знаке — шестерня и глаз дракона: технический университет + Dota 2.</p>`,
        tags: ['Логотип', 'Киберспорт']
    },
    'women-union': {
        title: 'Союз женщин России',
        meta: '2024 · Брендинг',
        images: [
            'images/case-women-union.jpg',
            'images/case-women-union-2.jpg',
            'images/case-women-union-3.jpg'
        ],
        text: `<p>Дополнительный логотип, стилистически подобный основному. Образ — полотно «У камина» И. Н. Крамского. Применяется на сайте регионального филиала, в соцсетях и полиграфии.</p>`,
        tags: ['Логотип', 'Брендинг']
    },
    'mood': {
        title: 'Веб-сервис «Заказ настроения»',
        meta: '2023 · UI/UX',
        images: [
            'images/case-mood.jpg',
            'images/case-mood-2.jpg',
            'images/case-mood-3.jpg',
            'images/case-mood-4.jpg',
            'images/case-mood-5.jpg',
            'images/case-mood-6.jpg',
            'images/case-mood-7.jpg',
            'images/case-mood-8.jpg',
            'images/case-mood-9.jpg',
            'images/case-mood-10.jpg',
            'images/case-mood-11.jpg',
            'images/case-mood-12.jpg',
            'images/case-mood-13.jpg',
            'images/case-mood-14.jpg'
        ],
        text: `<p>Практическое задание квалификационного этапа ArtMasters (компетенция «веб-дизайнер»), срок — 5 дней. Каталог «пакетов настроения», ручная настройка, десктоп/мобайл, светлая и тёмная темы.</p>`,
        tags: ['UI/UX', 'ArtMasters', 'Веб-сервис']
    },

    /* ===== ДОКУМЕНТЫ И НАГРАДЫ ===== */
    'doc-letter': {
        title: 'Благодарственное письмо министра культуры',
        meta: 'Награда',
        images: [
            'images/doc-letter.jpg',
            'images/doc-letter-2.jpg'
        ],
        text: `<p>Благодарственное письмо от министра культуры Херсонской области за вклад в развитие художественной культуры региона.</p>`,
        tags: ['Награда', 'Благодарность']
    },
    'doc-artmasters': {
        title: 'Проекты ArtMasters',
        meta: 'Награда',
        images: [
            'images/doc-artmasters.jpg',
            'images/doc-artmasters-2.jpg',
            'images/doc-artmasters-3.jpg'
        ],
        text: `<p>Образовательные проекты от Академии «АртМастерс».</p>`,
        tags: ['Награда', 'Благодарность']
    },
    'doc-conference': {
        title: 'Грамота научной конференции',
        meta: 'Награда',
        images: [
            'images/doc-conference.jpg',
            'images/doc-conference-2.jpg'
        ],
        text: `<p>Грамота об участии в научной конференции.</p>`,
        tags: ['Грамота', 'Наука']
    },
    'doc-tavrida': {
        title: 'Сертификат «Таврида Арт»',
        meta: '2025 · Курсы',
        images: [
            'images/doc-tavrida.jpg',
            'images/doc-tavrida-2.jpg',
            'images/doc-tavrida-3.jpg'
        ],
        text: `<p>Сертификаты об успешном прохождении образовательных программ арт-кластера «Таврида Арт».</p>`,
        tags: ['Сертификат', 'Таврида']
    },
    'doc-golden-flea': {
        title: 'Конкурс «Золотая Блоха», 2026',
        meta: '2026 · Конкурс',
        images: [
            'images/doc-golden-flea.jpg',
            'images/doc-golden-flea-2.jpg',
        ],
        text: `<p>Участие во Всероссийской выставке-конкурсе товарных знаков «Золотая Блоха», 2026.</p>`,
        tags: ['Конкурс', 'Товарный знак']
    }
};

const CASE_ORDER = Object.keys(CASES);

/* ===== ЭЛЕМЕНТЫ МОДАЛКИ ===== */
const modal = document.getElementById('caseModal');
const modalStory = document.getElementById('caseModalStory');
const modalClose = document.getElementById('caseModalClose');

let currentCaseKey = null;
let currentCaseIndex = 0;

/* ===== РЕНДЕР КЕЙСА ===== */
function renderCase(caseKey) {
    const data = CASES[caseKey];
    if (!data) return;

    currentCaseKey = caseKey;
    currentCaseIndex = CASE_ORDER.indexOf(caseKey);

    const cover = data.images && data.images.length ? data.images[0] : '';
    const restPhotos = data.images && data.images.length > 1 ? data.images.slice(1) : [];

    const isDoc = caseKey.startsWith('doc-');

const photosHtml = restPhotos
    .map(src => `<img src="${src}" alt="${data.title}" class="case-modal__photo${isDoc ? ' case-modal__photo--doc' : ''}" loading="lazy">`)
    .join('');

    const nextIndex = (currentCaseIndex + 1) % CASE_ORDER.length;
    const nextKey = CASE_ORDER[nextIndex];
    const nextData = CASES[nextKey];
    const nextCover = nextData && nextData.images && nextData.images.length ? nextData.images[0] : '';

    modalStory.innerHTML = `
        ${cover ? `<div class="case-modal__cover${isDoc ? ' case-modal__cover--doc' : ''}"><img src="${cover}" alt="${data.title}"></div>` : ''}

        <div class="case-modal__story-text">
            <div class="case-modal__meta">${data.meta}</div>
            <h2 class="case-modal__title">${data.title}</h2>
            <div class="case-modal__text">${data.text}</div>
            <div class="case-modal__tags">${data.tags.map(t => `<span>${t}</span>`).join('')}</div>
        </div>

        ${photosHtml ? `<div class="case-modal__photos">${photosHtml}</div>` : ''}

        <div class="case-modal__next">
            <div class="case-modal__next-label">Следующий проект</div>

            ${nextCover ? `
                <button class="case-modal__next-preview" id="caseModalNextPreview" type="button" aria-label="Открыть следующий проект">
                    <img src="${nextCover}" alt="${nextData.title}">
                </button>
            ` : ''}

            <div class="case-modal__next-meta">${nextData ? nextData.meta : ''}</div>
            <div class="case-modal__next-title">${nextData ? nextData.title : ''}</div>

            <div class="case-modal__nav">
                <button id="caseModalPrev" class="case-modal__nav-btn" type="button" aria-label="Предыдущий проект">
                    <i class="fas fa-arrow-left"></i>
                </button>
                <span class="case-modal__counter">${currentCaseIndex + 1} / ${CASE_ORDER.length}</span>
                <button id="caseModalNext" class="case-modal__nav-btn" type="button" aria-label="Следующий проект">
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;

    const nextPreview = document.getElementById('caseModalNextPreview');
    const prevBtn = document.getElementById('caseModalPrev');
    const nextBtn = document.getElementById('caseModalNext');

    if (nextPreview) nextPreview.addEventListener('click', showNextCase);
    if (prevBtn) prevBtn.addEventListener('click', showPrevCase);
    if (nextBtn) nextBtn.addEventListener('click', showNextCase);

    const content = modal.querySelector('.case-modal__content');
    if (content) content.scrollTop = 0;
}

/* ===== ОТКРЫТИЕ / ЗАКРЫТИЕ ===== */
function openCaseModal(caseKey) {
    renderCase(caseKey);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeCaseModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

/* ===== ПЕРЕКЛЮЧЕНИЕ ===== */
function showPrevCase() {
    currentCaseIndex = (currentCaseIndex - 1 + CASE_ORDER.length) % CASE_ORDER.length;
    renderCase(CASE_ORDER[currentCaseIndex]);
}

function showNextCase() {
    currentCaseIndex = (currentCaseIndex + 1) % CASE_ORDER.length;
    renderCase(CASE_ORDER[currentCaseIndex]);
}

/* ===== КАРТОЧКИ КЕЙСОВ И ДОКУМЕНТОВ ===== */
document.querySelectorAll('[data-case]').forEach(card => {
    card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        openCaseModal(this.getAttribute('data-case'));
    });
    card.style.cursor = 'pointer';
});

/* ===== БЕЙДЖ → СКРОЛЛ + ОТКРЫТИЕ ПИСЬМА ===== */
document.querySelectorAll('.badge-link[data-case]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const key = this.getAttribute('data-case');
        const target = document.getElementById('docs');

        if (target) {
            const navHeight = document.querySelector('nav')?.offsetHeight || 0;
            window.scrollTo({
                top: target.offsetTop - navHeight - 10,
                behavior: 'smooth'
            });
        }

        setTimeout(() => openCaseModal(key), 350);
    });
});

/* ===== ЗАКРЫТИЕ ===== */
if (modalClose) modalClose.addEventListener('click', closeCaseModal);

const modalOverlay = document.querySelector('.case-modal__overlay');
if (modalOverlay) modalOverlay.addEventListener('click', closeCaseModal);

/* ===== КЛАВИАТУРА ===== */
document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
        closeCaseModal();
    } else if (e.key === 'ArrowLeft') {
        showPrevCase();
    } else if (e.key === 'ArrowRight') {
        showNextCase();
    }
});