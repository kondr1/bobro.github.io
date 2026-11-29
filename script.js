// Supabase

const SUPABASE_URL = "https://odkhouddhfdyssxccsra.supabase.co";
const SUPABASE_KEY = "sb_publishable_FN2xpc6awEkkeeRxzkeXBg_tlEhbN53";

let supabaseClient = null;

try {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} catch (error) {
    // библиотека не загрузилась (VPN, блокировщик): номинации всё равно покажем
    console.error("Supabase недоступен:", error);
}

// Таймер (по МСК). Дата берётся из config.js

const votingEnd = VOTING_END;
const countdownEl = document.getElementById("countdown");

const votingIsOver = () => new Date() >= votingEnd;

function updateCountdown() {
    if (!countdownEl) return;

    const diff = votingEnd - new Date();

    if (diff <= 0) {
        countdownEl.textContent = "Голосование завершено";
        window.location.replace("counting.html");
        return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff / 3600000) % 24;
    const m = Math.floor(diff / 60000) % 60;
    const s = Math.floor(diff / 1000) % 60;

    countdownEl.textContent = `${d}д ${h}ч ${m}м ${s}с`;
}


// Dom

const $ = id => document.getElementById(id);

const categoriesGrid   = $("categories-grid");
const modal            = $("modal");
const modalContent     = modal.querySelector(".modal-content");
const loginModal       = $("login-modal");
const modalImage       = $("modal-image");
const modalNumber      = $("modal-number");
const modalTitle       = $("modal-title");
const modalDescription = $("modal-description");
const nomineesList     = $("nominees-list");
const voteMessage      = $("vote-message");
const loginButton      = $("login-button");
const accountMenu      = $("account-menu");
const accountMenuName  = $("account-menu-name");
const prevButton       = $("prev-category");
const nextButton       = $("next-category");
const navCounter       = $("nav-counter");
const navStrip         = $("nom-strip");

if (!supabaseClient) loginButton.textContent = "Вход недоступен";


// Состояние

let currentCategory = null;
let currentUser = null;
let userVotes = {};
let voteBusy = false;

const pad = n => String(n).padStart(2, "0");

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// Карточки номинаций

function createCategoryCards() {
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = CATEGORIES.map((category, index) => `
        <div class="category-card" data-index="${index}" role="button" tabindex="0">
            <div class="category-name">${escapeHTML(category.name)}</div>

            <div class="category-bottom">
                <div class="card-num">
                    <span class="num">${pad(index + 1)}</span>
                </div>
                <span class="card-status"></span>
            </div>
        </div>
    `).join("");

    categoriesGrid.addEventListener("click", event => {
        const card = event.target.closest(".category-card");
        if (card) openCategory(CATEGORIES[Number(card.dataset.index)]);
    });

    // карточки открываются с клавиатуры (Enter / пробел)
    categoriesGrid.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;

        const card = event.target.closest(".category-card");
        if (!card) return;

        event.preventDefault();
        openCategory(CATEGORIES[Number(card.dataset.index)]);
    });
}


// Модалка номинации

// Счётчик между кнопками: "Номинация 3 из 23" + полоска прогресса
function counterHTML(i, total) {
    const percent = ((i + 1) / total * 100).toFixed(1);

    return `<span class="cnt-label">Номинация</span>
        <span class="cnt-value"><b>${i + 1}</b> из ${total}</span>
        <span class="cnt-bar"><i style="width:${percent}%"></i></span>`;
}

// Строка с номерами номинаций (переход по нажатию)
function buildStrip() {
    navStrip.innerHTML = CATEGORIES.map((category, i) => `
        <button class="strip-item" type="button" data-i="${i}" title="${escapeHTML(category.name)}">${i + 1}</button>
    `).join("");

    navStrip.addEventListener("click", event => {
        const item = event.target.closest(".strip-item");
        if (item) openCategory(CATEGORIES[Number(item.dataset.i)]);
    });
}

function showCurrentInStrip(i) {
    navStrip.querySelectorAll(".strip-item").forEach((item, n) => item.classList.toggle("current", n === i));

    const current = navStrip.children[i];
    if (current) navStrip.scrollLeft = current.offsetLeft - (navStrip.clientWidth - current.offsetWidth) / 2;
}

const hasVoted = category => (userVotes[category.id] || []).length > 0;

// Отмечаем номинации, в которых уже проголосовали (карточки и строка с номерами)
function refreshVoteMarks(animateStars = false) {
    categoriesGrid.querySelectorAll(".category-card").forEach((card, i) => card.classList.toggle("voted", hasVoted(CATEGORIES[i])));
    navStrip.querySelectorAll(".strip-item").forEach((item, i) => item.classList.toggle("voted", hasVoted(CATEGORIES[i])));

    updateStars(animateStars);
}

// Звёзды в шапке (слева направо): левая за первый голос, правая за половину номинаций,
// средняя (самая большая) за все номинации - её получаешь последней
const starsEl = $("stars");
const STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 15.1,8.6 22.3,9.5 17,14.5 18.4,21.7 12,18.2 5.6,21.7 7,14.5 1.7,9.5 8.9,8.6"/></svg>';

function starThresholds() {
    const total = CATEGORIES.length;
    return [1, total, Math.ceil(total / 2)]; // по порядку звёзд слева направо
}

function buildStars() {
    const need = starThresholds();
    const titles = ["Первый голос", "Проголосовано во всех номинациях", `Проголосовано в ${need[2]} номинациях`];

    starsEl.innerHTML = need.map((n, i) => `<span class="star" title="${titles[i]}">${STAR_SVG}</span>`).join("");
}

let holdStars = false; // на время финальной последовательности звёзды ждут

function updateStars(animate) {
    const voted = CATEGORIES.filter(hasVoted).length;
    const need = starThresholds();

    starsEl.setAttribute("aria-label", `Проголосовано: ${voted} из ${CATEGORIES.length}`);

    // окно номинации открыто: звёзды за окном не видно, заполним их после закрытия
    if (animate && modal.classList.contains("active")) return;

    starsEl.querySelectorAll(".star").forEach((star, i) => {
        const on = voted >= need[i];
        const isNew = on && !star.classList.contains("on");

        star.classList.toggle("on", on);
        star.classList.remove("pop");

        if (isNew && animate) {
            void star.offsetWidth; // перезапуск анимации
            star.classList.add("pop");
        }
    });

}

function updateCategoryNavigation() {
    const i = CATEGORIES.indexOf(currentCategory);
    if (i === -1) return;

    navCounter.innerHTML = counterHTML(i, CATEGORIES.length);
    showCurrentInStrip(i);

    const atStart = i === 0;
    const atEnd = i === CATEGORIES.length - 1;

    prevButton.disabled = atStart;
    prevButton.style.visibility = atStart ? "hidden" : "visible";

    nextButton.disabled = atEnd;
    nextButton.style.visibility = atEnd ? "hidden" : "visible";
}


// Поиск картинки кандидата
// регистр, пробелы и вид тире не важны

const normKey = v => String(v).toLowerCase().replace(/[\u2010-\u2015\u2212]/g, "-").replace(/\s+/g, " ").trim();

function findImage(category, nominee) {
    if (!category.images) return undefined;

    if (!category._imgMap) {
        category._imgMap = {};
        Object.entries(category.images).forEach(([key, path]) => { category._imgMap[normKey(key)] = path; });
    }

    return category._imgMap[normKey(nominee)];
}

// предупреждения в консоли, если categories.js заполнен с ошибками
CATEGORIES.forEach(category => {
    if (!category.images) return;

    if (!category.cards) {
        console.warn(`[images] В номинации «${category.name}» задан images, но нет cards: true`);
    }

    const known = new Set(category.nominees.map(normKey));

    Object.keys(category.images).forEach(key => {
        if (!known.has(normKey(key))) {
            console.warn(`[images] Ключ «${key}» в номинации «${category.name}» не совпадает ни с одним кандидатом`);
        }
    });
});


// Карточка кандидата 

function nomineeCardHTML(category, nominee, i, isSelected) {
    const [title, ...rest] = nominee.split(" - ");
    const game = rest.join(" - ");
    const own = findImage(category, nominee);
    const hasOwnImages = category.images && Object.keys(category.images).length > 0;

    // нет картинки: плитка с буквой, а если картинок нет ни у кого - главный баннер
    const tile = !own && hasOwnImages;
    const pos = category.nominees.length > 1 ? Math.round(i * 100 / (category.nominees.length - 1)) : 50;
    const style = own ? "" : ` style="object-position:${pos}% 50%"`;
    const letter = escapeHTML(([...title.trim()][0] || "?").toUpperCase());

    return `
        <button class="nominee nominee-card${isSelected ? " selected" : ""}" data-i="${i}" type="button" aria-pressed="${isSelected}">
            <span class="card-photo${tile ? " no-img" : ""}">
                ${tile ? "" : `<img src="${escapeHTML(own || MAIN_BANNER)}" alt="" loading="lazy" decoding="async"${style}>`}
                <span class="card-ph" aria-hidden="true">${letter}</span>
                <span class="nominee-check"><span>✓</span></span>
            </span>
            <span class="card-text">
                <span class="card-name">${escapeHTML(title)}</span>
                ${game ? `<span class="card-game">${escapeHTML(game)}</span>` : ""}
            </span>
        </button>`;
}

// Предзагрузка картинок: к моменту открытия номинации они уже в кэше браузера
const preloaded = new Set();

function preload(src) {
    if (!src || preloaded.has(src)) return;
    preloaded.add(src);

    const img = new Image();
    img.decoding = "async";
    img.src = src;
}

function preloadCategory(category) {
    if (!category) return;

    preload(category.banner || MAIN_BANNER);
    if (category.images) Object.values(category.images).forEach(preload);
}

// соседей грузим только в простое и только следующую номинацию целиком
const whenIdle = window.requestIdleCallback ? cb => requestIdleCallback(cb, { timeout: 3000 }) : cb => setTimeout(cb, 800);

function openCategory(category) {
    const changed = currentCategory !== category;
    currentCategory = category;

    const selected = userVotes[category.id] || [];

    modalNumber.textContent = `НОМИНАЦИЯ ${pad(CATEGORIES.indexOf(category) + 1)}`;
    modalTitle.textContent = category.name;

    modalDescription.textContent = "Выберите одного кандидата.";

    setBanner(modalImage, category); // свой баннер номинации или главный

    voteMessage.classList.remove("visible", "error");
    voteMessage.textContent = "";

    const useCards = Boolean(category.cards);
    const total = category.nominees.length;

    // 5+ кандидатов: два ряда, верхний больше или равен нижнему, неполный ряд по центру.
    // Ширина сетки не меньше 4 карточек, поэтому при 5-6 карточки такие же большие, как при 7-8.
    const twoRows = useCards && total > 4;
    const topCount = Math.ceil(total / 2);
    const cols = twoRows ? Math.max(4, topCount) * 2 : Math.max(total, 3);
    const startOf = count => (cols - count * 2) / 2 + 1;

    nomineesList.className = "nominees-list"
        + (useCards ? " cards" : "")
        + (twoRows ? " two-rows" : "")
        + (useCards && total === 1 ? " single" : "")
        + (useCards && selected.length ? " has-selected" : "");
    nomineesList.style.setProperty("--cols", cols);
    nomineesList.style.setProperty("--ratio", category.ratio || "3 / 4"); // пропорция карточек: "2 / 3" для постеров игр

    nomineesList.innerHTML = category.nominees.map((nominee, i) => {
        const isSelected = selected.includes(nominee);

        if (useCards) return nomineeCardHTML(category, nominee, i, isSelected);

        return `
            <button class="nominee${isSelected ? " selected" : ""}" data-i="${i}" type="button" aria-pressed="${isSelected}">
                <span class="nominee-name">${escapeHTML(nominee)}</span>
                <div class="nominee-check"><span>✓</span></div>
            </button>`;
    }).join("");

    // первая карточка каждого ряда сдвигается так, чтобы ряд оказался по центру
    if (twoRows) {
        [[0, topCount], [topCount, total - topCount]].forEach(([index, count]) => {
            const card = nomineesList.children[index];
            if (!card) return;

            card.classList.add("row-start");
            card.style.setProperty("--start", startOf(count));
        });
    }

    modal.classList.add("active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    if (changed) modalContent.scrollTop = 0;

    updateCategoryNavigation();

    const idx = CATEGORIES.indexOf(category);
    whenIdle(() => {
        preloadCategory(CATEGORIES[idx + 1]);
        const prev = CATEGORIES[idx - 1];
        if (prev) preload(prev.banner || MAIN_BANNER);
    });
}

function closeModal() {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";

    // после закрытия окна заполняем звёзды, которые заработали, пока оно было открыто
    setTimeout(() => { if (!holdStars) updateStars(true); }, 250);
}

function stepCategory(step) {
    if (!currentCategory) return;

    const next = CATEGORIES[CATEGORIES.indexOf(currentCategory) + step];
    if (next) openCategory(next);
}

// Один обработчик на весь список кандидатов
nomineesList.addEventListener("click", event => {
    const button = event.target.closest(".nominee");
    if (!button || !currentCategory) return;

    if (!currentUser) {
        showLoginModal();
        return;
    }

    voteForNominee(currentCategory, currentCategory.nominees[Number(button.dataset.i)], button);
});


// Модалка входа

function showLoginModal() {
    loginModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLoginModal() {
    loginModal.classList.remove("active");

    if (!modal.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

async function loginWith(provider, title) {
    if (!supabaseClient) {
        alert("Вход сейчас недоступен: не удалось связаться с сервером. Попробуй отключить VPN или блокировщик рекламы и обновить страницу.");
        return;
    }

    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider,
        options: { redirectTo: window.location.origin + window.location.pathname }
    });

    if (error) {
        console.error(`Ошибка входа через ${title}:`, error);
        alert(`Ошибка входа через ${title}:\n${error.message}`);
    }
}

async function logout() {
    if (!supabaseClient) return;

    const { error } = await supabaseClient.auth.signOut({ scope: "local" });

    if (error) {
        console.error("Ошибка выхода:", error);
        alert("Не удалось выйти из аккаунта:\n" + error.message);
        return;
    }

    accountMenu.classList.remove("active");
    currentUser = null;
    userVotes = {};
    refreshVoteMarks();
    updateLoginButton();

    if (modal.classList.contains("active") && currentCategory) openCategory(currentCategory);
}

function updateLoginButton() {
    if (!currentUser) {
        loginButton.textContent = "Авторизация";
        loginButton.classList.remove("logged-in");
        accountMenu.classList.remove("active");
        return;
    }

    const name =
        currentUser.user_metadata?.full_name ||
        currentUser.user_metadata?.name ||
        currentUser.email ||
        "Вы вошли";

    loginButton.textContent = name;
    loginButton.classList.add("logged-in");
    accountMenuName.textContent = name;
}

async function loadUserVotes() {
    userVotes = {};

    if (!currentUser || !supabaseClient) {
        refreshVoteMarks();
        return;
    }

    const userId = currentUser.id;

    const { data, error } = await supabaseClient
        .from("votes")
        .select("category_id, nominee_id")
        .eq("user_id", userId);

    if (!currentUser || currentUser.id !== userId) return;

    if (error) {
        console.error("Ошибка при получении голосов:", error);
        return;
    }

    (data || []).forEach(item => {
        userVotes[item.category_id] = [item.nominee_id];
    });

    refreshVoteMarks();

    if (modal.classList.contains("active") && currentCategory) {
        openCategory(currentCategory);
    }
}

// срабатывает и при загрузке страницы, поэтому отдельный getUser() не нужен
supabaseClient?.auth.onAuthStateChange((event, session) => {
    const prevId = currentUser?.id;
    currentUser = session?.user || null;
    updateLoginButton();

    if (currentUser) {
        closeLoginModal();
        if (currentUser.id !== prevId) setTimeout(loadUserVotes, 0);
    } else {
        userVotes = {};
        refreshVoteMarks();
    }
});


// Голосование

async function voteForNominee(category, nominee, button) {
    if (voteBusy) return; // защита от двойных кликов

    if (!supabaseClient) return;

    if (button.classList.contains("selected")) return;

    // голосование закончилось, а страница ещё открыта
    if (votingIsOver()) {
        voteMessage.textContent = "Голосование завершено.";
        voteMessage.classList.add("visible", "error");
        updateCountdown();
        return;
    }

    voteBusy = true;

    const wasComplete = allVoted();

    // Мгновенная визуальная реакция
    nomineesList.querySelectorAll(".nominee.selected").forEach(el => el.classList.remove("selected"));
    button.classList.add("selected");

    nomineesList.classList.add("has-selected");

    voteMessage.classList.remove("error");
    voteMessage.textContent = "Сохраняем голос...";
    voteMessage.classList.add("visible");

    let error = null;

    try {
        ({ error } = await supabaseClient.rpc("cast_vote", {
            p_category_id: category.id,
            p_nominee_id: nominee
        }));
    } catch (e) {
        error = e; 
    }

    voteBusy = false;

    if (error) {
        console.error("Ошибка голосования:", error);

        const text = "Не удалось сохранить голос: " + (error.message || "проверьте соединение");

        if (currentCategory === category) openCategory(category);

        voteMessage.textContent = text;
        voteMessage.classList.add("visible", "error");
        return;
    }

    userVotes[category.id] = [nominee];

    const finishing = !wasComplete && allVoted(); // этот голос был последним
    if (finishing) holdStars = true;

    voteMessage.textContent = "✓ Голос сохранён!";
    burst(button);

    nomineesList.querySelectorAll(".nominee").forEach(el => el.setAttribute("aria-pressed", String(el.classList.contains("selected"))));

    refreshVoteMarks(true);

    // последний недостающий голос: закрываем окно, наверх, звёзды, потом "спасибо"
    // (один раз, смена голоса после этого последовательность не повторяет)
    if (finishing) setTimeout(finishSequence, 700);
}


// Окно "спасибо" и конфетти

const thanksModal = $("thanks-modal");

const allVoted = () => CATEGORIES.every(hasVoted);

function showThanks() {
    const end = VOTING_END.toLocaleDateString("ru-RU", { timeZone: "Europe/Moscow", day: "numeric", month: "long" });

    $("thanks-text").textContent = `Вы проголосовали во всех ${CATEGORIES.length} номинациях. `
        + `Голосование идёт до ${end}, и до этого момента вы можете изменить свой выбор.`;

    thanksModal.classList.add("active");
    document.body.style.overflow = "hidden";
    celebrate();
}

function closeThanks() {
    thanksModal.classList.remove("active");
    document.body.style.overflow = "";
}

// ждём, пока страница доедет до верха (но не дольше 2 секунд)
function whenAtTop(callback) {
    const start = Date.now();

    (function check() {
        if (window.scrollY < 3 || Date.now() - start > 2000) callback();
        else setTimeout(check, 100);
    })();
}

// закрыть окно номинации -> наверх главной -> звёзды заполняются -> "спасибо"
function finishSequence() {
    closeModal();
    window.scrollTo({ top: 0, behavior: "smooth" });

    whenAtTop(() => {
        setTimeout(() => {
            holdStars = false;
            updateStars(true);

            setTimeout(showThanks, 1400); // даём звёздам доиграть
        }, 250);
    });
}

// конфетти сыплется сверху экрана
function celebrate() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#fbbf24", "#ffe08a", "#e12cff", "#c084fc", "#8b3dff", "#4f7cff"];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = w < 650 ? 45 : 80;

    for (let i = 0; i < count; i++) {
        const p = document.createElement("i");
        p.className = "confetti";
        p.style.cssText = `left:${Math.random() * w}px;top:-12px;background:${colors[i % colors.length]}`;
        document.body.appendChild(p);

        const drift = (Math.random() - 0.5) * 220;

        p.animate([
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${drift}px, ${h + 40}px) rotate(${360 + Math.random() * 540}deg)`, opacity: 0.9 }
        ], { duration: 1800 + Math.random() * 1800, delay: Math.random() * 500, easing: "cubic-bezier(0.3, 0.1, 0.6, 1)", fill: "backwards" }).onfinish = () => p.remove();
    }
}

$("thanks-close").addEventListener("click", closeThanks);
document.querySelector("#thanks-modal .modal-overlay").addEventListener("click", closeThanks);


// События

$("close-modal").addEventListener("click", closeModal);
document.querySelector("#modal .modal-overlay").addEventListener("click", closeModal);

$("close-login-modal").addEventListener("click", closeLoginModal);
document.querySelector("#login-modal .modal-overlay").addEventListener("click", closeLoginModal);

loginButton.addEventListener("click", () => {
    if (!currentUser) {
        showLoginModal();
    } else {
        accountMenu.classList.toggle("active");
    }
});

$("logout-button").addEventListener("click", logout);
$("google-login-modal").addEventListener("click", () => loginWith("google", "Google"));
$("discord-login-modal").addEventListener("click", () => loginWith("discord", "Discord"));

prevButton.addEventListener("click", () => stepCategory(-1));
nextButton.addEventListener("click", () => stepCategory(1));

document.addEventListener("click", event => {
    if (!accountMenu.contains(event.target) && !loginButton.contains(event.target)) {
        accountMenu.classList.remove("active");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        accountMenu.classList.remove("active");

        if (thanksModal.classList.contains("active")) { closeThanks(); return; }

        if (loginModal.classList.contains("active")) closeLoginModal();
        else if (modal.classList.contains("active")) closeModal();

        return;
    }

    if (!modal.classList.contains("active") || loginModal.classList.contains("active") || thanksModal.classList.contains("active")) return;

    if (event.key === "ArrowLeft") stepCategory(-1);
    if (event.key === "ArrowRight") stepCategory(1);
});


// Старт

createCategoryCards();
buildStrip();
buildStars();
updateStars(false);
revealCards(categoriesGrid);
updateCountdown();

// при наведении грузим только баннер, при нажатии - баннер и картинки кандидатов
const cardOf = event => event.target.closest?.(".category-card");

categoriesGrid.addEventListener("pointerover", event => {
    const card = cardOf(event);
    if (card) preload(CATEGORIES[Number(card.dataset.index)].banner || MAIN_BANNER);
});
categoriesGrid.addEventListener("pointerdown", event => {
    const card = cardOf(event);
    if (card) preloadCategory(CATEGORIES[Number(card.dataset.index)]);
});

setInterval(() => { if (!document.hidden) updateCountdown(); }, 1000);

document.addEventListener("visibilitychange", () => {
    updateCountdown();

    document.body.classList.toggle("paused", document.hidden);
});

function revealCards(container) {
    if (!container || !("IntersectionObserver" in window) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = container.querySelectorAll(".category-card");
    document.documentElement.classList.add("reveal-on");

    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
            }
        });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });

    cards.forEach(card => io.observe(card));

    setTimeout(() => cards.forEach(card => card.classList.add("in")), 2500);
}

function burst(el) {
    if (!el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const colors = ["#fbbf24", "#ffe08a", "#e12cff", "#c084fc", "#8b3dff"];

    for (let i = 0; i < 14; i++) {
        const p = document.createElement("i");
        p.className = "confetti";
        p.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]}`;
        document.body.appendChild(p);

        const a = Math.random() * Math.PI * 2;
        const d = 45 + Math.random() * 70;

        p.animate([
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 35}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
        ], { duration: 700 + Math.random() * 300, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }).onfinish = () => p.remove();
    }
}

nomineesList.addEventListener("error", event => {
    if (event.target.tagName === "IMG") {
        console.warn("[images] Файл не загрузился (проверь путь и регистр):", event.target.src);
        event.target.closest(".card-photo")?.classList.add("no-img");
    }
}, true);
