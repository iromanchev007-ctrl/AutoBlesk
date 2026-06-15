/* =========================================================================
   НАСТРОЙКИ TELEGRAM — ВСТАВЬТЕ СВОИ ДАННЫЕ ЗДЕСЬ
   -------------------------------------------------------------------------
   1) TELEGRAM_BOT_TOKEN — токен бота от @BotFather
      (выглядит примерно так: 123456789:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx)
   2) TELEGRAM_CHAT_ID  — ID чата/канала/пользователя, куда придёт заявка.
      Узнать свой ID можно через бота @userinfobot.
   ========================================================================= */
const TELEGRAM_BOT_TOKEN = "ВСТАВЬТЕ_ТОКЕН_БОТА";
const TELEGRAM_CHAT_ID   = "ВСТАВЬТЕ_CHAT_ID";
/* ========================================================================= */

/* ---------- Год в подвале ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Шапка: фон при прокрутке ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.classList.toggle("active", open);
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll(".nav__link").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Анимация появления блоков ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 80);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

/* ---------- Каталог марок и моделей авто ---------- */
const CAR_DATA = {
  "Audi": ["A3", "A4", "A6", "Q3", "Q5", "Q7", "Q8"],
  "BMW": ["1 серия", "3 серия", "5 серия", "7 серия", "X1", "X3", "X5", "X6"],
  "Chevrolet": ["Aveo", "Cruze", "Lacetti", "Niva", "Captiva"],
  "Ford": ["Focus", "Fiesta", "Mondeo", "Kuga", "Explorer"],
  "Honda": ["Civic", "Accord", "CR-V", "Pilot"],
  "Hyundai": ["Solaris", "Creta", "Tucson", "Santa Fe", "Elantra", "Sonata"],
  "Kia": ["Rio", "Ceed", "Sportage", "Sorento", "Optima", "K5"],
  "Lada": ["Granta", "Vesta", "Largus", "Niva", "XRAY"],
  "Mazda": ["3", "6", "CX-5", "CX-30"],
  "Mercedes-Benz": ["A-класс", "C-класс", "E-класс", "S-класс", "GLC", "GLE"],
  "Mitsubishi": ["Lancer", "Outlander", "ASX", "Pajero"],
  "Nissan": ["Almera", "Qashqai", "X-Trail", "Juke", "Murano"],
  "Renault": ["Logan", "Sandero", "Duster", "Kaptur", "Arkana"],
  "Skoda": ["Octavia", "Rapid", "Kodiaq", "Karoq", "Superb"],
  "Toyota": ["Corolla", "Camry", "RAV4", "Land Cruiser", "Highlander"],
  "Volkswagen": ["Polo", "Golf", "Passat", "Tiguan", "Touareg"],
  "Volvo": ["XC40", "XC60", "XC90", "S60"],
};

const brandSelect = document.getElementById("brand");
const modelSelect = document.getElementById("model");
const brandCustom = document.getElementById("brandCustom");
const modelCustom = document.getElementById("modelCustom");

const OTHER = "Другое (ввести вручную)";

// Заполняем марки
Object.keys(CAR_DATA)
  .sort()
  .forEach((brand) => {
    const opt = new Option(brand, brand);
    brandSelect.add(opt);
  });
brandSelect.add(new Option(OTHER, OTHER));

// При выборе марки — обновляем модели
brandSelect.addEventListener("change", () => {
  const brand = brandSelect.value;

  // Марка вручную
  if (brand === OTHER) {
    brandCustom.hidden = false;
    brandCustom.required = true;
  } else {
    brandCustom.hidden = true;
    brandCustom.required = false;
    brandCustom.value = "";
  }

  // Перестраиваем список моделей
  modelSelect.innerHTML = "";
  modelSelect.add(new Option("Выберите модель", "", true, true));
  modelSelect.options[0].disabled = true;

  const models = CAR_DATA[brand] || [];
  models.forEach((m) => modelSelect.add(new Option(m, m)));
  modelSelect.add(new Option(OTHER, OTHER));

  // Сброс ручного ввода модели
  modelCustom.hidden = true;
  modelCustom.value = "";
});

// Модель вручную
modelSelect.addEventListener("change", () => {
  const custom = modelSelect.value === OTHER;
  modelCustom.hidden = !custom;
  if (!custom) modelCustom.value = "";
});

/* ---------- Отправка формы ---------- */
const form = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");
const formSuccess = document.getElementById("formSuccess");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Итоговые значения марки/модели (учитываем ручной ввод)
  const brand =
    brandSelect.value === OTHER ? brandCustom.value.trim() : brandSelect.value;
  const model =
    modelSelect.value === OTHER
      ? modelCustom.value.trim()
      : modelSelect.value || "—";

  const data = {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim() || "—",
    service: document.getElementById("service").value,
    brand: brand || "—",
    model: model || "—",
    comment: document.getElementById("comment").value.trim() || "—",
  };

  // Текст сообщения для Telegram
  const text =
    `🚗 *Новая заявка — АвтоБлеск64*\n\n` +
    `👤 Имя: ${data.name}\n` +
    `📞 Телефон: ${data.phone}\n` +
    `✉️ Email: ${data.email}\n` +
    `🛠 Услуга: ${data.service}\n` +
    `🚙 Авто: ${data.brand} ${data.model}\n` +
    `💬 Комментарий: ${data.comment}`;

  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Отправляем…";

  const tokenReady =
    TELEGRAM_BOT_TOKEN && !TELEGRAM_BOT_TOKEN.startsWith("ВСТАВЬТЕ");

  try {
    if (tokenReady) {
      const res = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text,
            parse_mode: "Markdown",
          }),
        }
      );
      if (!res.ok) throw new Error("Telegram API error");
    } else {
      // Токен ещё не вставлен — показываем заявку в консоли для проверки
      console.warn(
        "Telegram-токен не задан. Заявка не отправлена в бот, но вот её содержимое:"
      );
      console.log(text);
    }

    // Успех
    form
      .querySelectorAll("input, select, textarea, .btn")
      .forEach((el) => (el.style.display = "none"));
    form.querySelector(".form__note").style.display = "none";
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (err) {
    console.error(err);
    alert(
      "Не удалось отправить заявку. Пожалуйста, позвоните нам: +7 927 165-19-87"
    );
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});
