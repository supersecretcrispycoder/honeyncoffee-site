(() => {
  const PRODUCTS = {
    wildflower: { price: 14, unit: "350 g" },
    acacia: { price: 16, unit: "350 g" },
    buckwheat: { price: 15, unit: "350 g" },
    comb: { price: 18, unit: "250 g" },
    house: { price: 16, unit: "250 g" },
    morning: { price: 16, unit: "250 g" },
    process: { price: 18, unit: "250 g" },
    espresso: { price: 17, unit: "250 g" },
    morningbox: { price: 32, unit: "" },
    hive: { price: 46, unit: "" }
  };

  const I18N = {
    en: {
      skip: "Skip to content",
      nav_shop: "The pantry",
      nav_gifts: "Gifts",
      nav_cup: "The cup",
      nav_story: "Our story",
      nav_faq: "FAQ",
      nav_order: "Order",
      menu: "Open menu",
      close_menu: "Close menu",
      cart_label: "Your order",
      hero_kicker: "Honey and coffee",
      hero_title: "A jar of honey. A bag of coffee. A slow morning.",
      hero_lead: "We jar honey in season and roast coffee in small lots — for your table, and for someone you love.",
      cta_shop: "See the pantry",
      b1_t: "Small-batch",
      b1_d: "Honey jarred as it comes in, coffee roasted in modest lots — never more than we can watch over.",
      b2_t: "In season",
      b2_d: "Wildflower, acacia or buckwheat — the jar reflects the meadow, not a formula.",
      b3_t: "Ready to give",
      b3_d: "Boxes packed with care, for a birthday, a thank-you, or a quiet morning together.",
      shop_kicker: "To take home",
      shop_title: "The pantry",
      shop_lede: "Add what you would like to a list, then send it to us on Instagram. We will write back with what we have, and how to collect it.",
      p_wildflower: "Wildflower honey",
      p_wildflower_d: "A changing floral jar, gathered in season. Bright at the start, with a long, soft finish.",
      p_acacia: "Acacia honey",
      p_acacia_d: "Pale, mild, and slow to crystallize. The one we reach for in a cup of tea, or over fruit.",
      p_buckwheat: "Buckwheat honey",
      p_buckwheat_d: "Dark, mineral, and a little malty. For toast, for baking, or for anyone who likes a deeper jar.",
      p_comb: "Comb honey",
      p_comb_d: "A piece of the hive itself, set in the jar. Tear, spread, or eat as it is.",
      p_house: "House blend",
      p_house_d: "Our everyday roast: chocolate, a little dried fruit, and a clean finish. Whole bean or ground.",
      p_morning: "Morning roast",
      p_morning_d: "Lighter in the cup, with honeyed citrus and a gentle acidity. Made for a quiet first pour.",
      p_process: "Honey process",
      p_process_d: "A coffee dried with some of the fruit still on the bean — not honey in the bag, but a related sweetness.",
      p_espresso: "Evening espresso",
      p_espresso_d: "A deeper roast for milk and for the end of the day. Cocoa, brown sugar, a low hum.",
      gifts_kicker: "To give",
      gifts_title: "Gift boxes",
      gifts_lede: "Two boxes we pack by hand. Tell us if it is a gift — we will wrap it so it feels like one.",
      p_morningbox: "The Morning Box",
      p_morningbox_d: "One jar of wildflower honey and a 250 g bag of the morning roast, packed together.",
      p_hive: "Hive & Roast",
      p_hive_d: "Two honeys — one light, one dark — and a bag of the house blend. A gift that needs no explanation.",
      use_kicker: "At the table",
      use_title: "On bread, in a cup, over fruit.",
      use_body: "A spoon of wildflower honey on warm toast. A darker jar stirred into evening coffee. Comb, torn and eaten as it is. There is no single right way — only a slow one.",
      cup_kicker: "To drink",
      cup_title: "The cup",
      cup_lede: "A short list we pour when the counter is open. Ask on Instagram for a time to come by — we do not keep a public street listing here.",
      d_latte: "Honey latte",
      d_latte_d: "Espresso, steamed milk, and a spoon of wildflower honey.",
      d_cap: "Salted honey cappuccino",
      d_cap_d: "A firmer foam, a darker honey, and a pinch of salt.",
      d_cold: "Honey cold brew",
      d_cold_d: "Long-steeped coffee, stirred with honey and poured over ice.",
      d_comb: "Espresso and comb",
      d_comb_d: "A short espresso with a small piece of comb honey on the side.",
      d_pour: "The house pour",
      d_pour_d: "The blend of the day, as a simple filter coffee.",
      story_kicker: "Our story",
      story_title: "Made slowly, given warmly.",
      story_p1: "We started Honey n Coffee for a simple reason: a morning often wants both. Something gold on a slice of bread, and a cup that warms your hands.",
      story_p2: "The honey comes in as the meadows allow — wildflower when it is bright, acacia when it is pale and clear, buckwheat when we want a darker jar. We taste it with a spoon, slowly, and we date the jars by the season.",
      story_p3: "The coffee is roasted in small lots and bagged for the week. One house blend you can rely on, a lighter morning roast, and an espresso for milk. When we have a honey-processed lot, we keep it for people who like a little fruit in the cup.",
      story_p4: "If you already know what you want, write to us. If you would rather decide with a cup in your hand, ask for a time to come by. Either way, you should feel looked after.",
      faq_kicker: "Questions",
      faq_title: "A few things people ask.",
      faq1_q: "How do I order?",
      faq1_a: "Add what you would like to the list on this page, then send it to us on Instagram — or simply write to @honeyncoffee and tell us. We will reply with what we have, how to pay, and how to collect.",
      faq2_q: "Can I come in for a cup?",
      faq2_a: "Yes. Ask us for a time. We do not publish a street address here, so that a visit can stay unhurried and by arrangement.",
      faq3_q: "Do you deliver?",
      faq3_a: "Tell us where you are, and we will say what we can do. Sometimes we can send a box; sometimes it is easier to collect. We would rather be honest than promise a service we cannot keep.",
      faq4_q: "What is in the gift boxes?",
      faq4_a: "The Morning Box holds a jar of wildflower honey and a 250 g bag of the morning roast. Hive & Roast holds two honeys — one light, one dark — and a bag of the house blend. If you would like a note slipped in, just say so.",
      order_kicker: "How to order",
      order_title: "Send us a message.",
      order_lede: "Build a list from the pantry, or just write. Tell us what you would like — a jar, a bag, a gift box, or a time to come in for a cup. We will write back. There is no form on this page, and no phone number to keep you waiting on.",
      ig: "Message @honeyncoffee",
      footer_tag: "Honey, coffee, and a short list of cups.",
      credits: "Photographs from Pexels, including work by Adonyi Gábor, Roman Odintsov, Ekaterina Belinskaya, Mykhailo Kaparchuk, Oleh Korzh, Antoni Shkraba and Ebru Doğan.",
      add: "Add to order",
      added: "Added",
      cart_title: "Your order",
      cart_close: "Close",
      cart_empty: "Your list is empty. Add a jar, a bag, or a box from the pantry.",
      cart_total: "Total",
      cart_hint: "Copy the message, then send it to us on Instagram. We will confirm what we have.",
      cart_copy: "Copy message",
      cart_copied: "Copied",
      cart_ig: "Open Instagram",
      remove: "Remove",
      msg_hello: "Hello! I would like to order from Honey n Coffee:",
      msg_thanks: "Thank you!"
    },
    uk: {
      skip: "Перейти до змісту",
      nav_shop: "Комора",
      nav_gifts: "Подарунки",
      nav_cup: "Чашка",
      nav_story: "Історія",
      nav_faq: "Запитання",
      nav_order: "Замовити",
      menu: "Відкрити меню",
      close_menu: "Закрити меню",
      cart_label: "Ваше замовлення",
      hero_kicker: "Мед і кава",
      hero_title: "Банка меду. Пакет кави. Неквапливий ранок.",
      hero_lead: "Ми наливаємо мед у банки, коли він є в сезоні, і обсмажуємо каву невеликими партіями — для вашого столу і для тих, кого хочеться потішити.",
      cta_shop: "До комори",
      b1_t: "Невеликі партії",
      b1_d: "Мед — як тільки він з’являється, кава — скромними обсмаженнями. Ніколи більше, ніж можемо простежити самі.",
      b2_t: "З сезону",
      b2_d: "Різнотрав’я, акація чи гречка — банка відображає луку, а не формулу.",
      b3_t: "Готово дарувати",
      b3_d: "Скриньки, зібрані вручну: на день народження, як подяка, або для тихого спільного ранку.",
      shop_kicker: "З собою",
      shop_title: "Комора",
      shop_lede: "Додайте, що хочете, до списку, а тоді надішліть його нам в Instagram. Ми відповімо, що є і як забрати.",
      p_wildflower: "Мед різнотрав’я",
      p_wildflower_d: "Квіткова банка, яка змінюється з сезоном. На початку ясна, з м’яким довгим фінішем.",
      p_acacia: "Акацієвий мед",
      p_acacia_d: "Світлий, ніжний і повільно кристалізується. Той, по який тягнемося до чаю чи до фруктів.",
      p_buckwheat: "Гречаний мед",
      p_buckwheat_d: "Темний, мінеральний, трохи солодовий. На тост, у випічку, або якщо любите глибшу банку.",
      p_comb: "Мед у стільниках",
      p_comb_d: "Шматочок самого вулика в банці. Розірвіть, намастіть або їжте так.",
      p_house: "Домашня суміш",
      p_house_d: "Наше щоденне обсмаження: шоколад, трохи сухофруктів і чистий фініш. У зернах або мелена.",
      p_morning: "Ранкове обсмаження",
      p_morning_d: "Світліше в чашці, з медовим цитрусом і м’якою кислотністю. Для тихої першої порції.",
      p_process: "Хані-процес",
      p_process_d: "Кава, висушена з частиною м’якоті на зерні — не мед у пакеті, але споріднена солодкість.",
      p_espresso: "Вечірній еспресо",
      p_espresso_d: "Глибше обсмаження до молока і до кінця дня. Какао, коричневий цукор, тихий гул.",
      gifts_kicker: "На подарунок",
      gifts_title: "Подарункові скриньки",
      gifts_lede: "Дві скриньки, які збираємо руками. Скажіть, якщо це подарунок — упакуємо так, щоб це було видно.",
      p_morningbox: "Ранкова скринька",
      p_morningbox_d: "Банка меду різнотрав’я і 250 г ранкового обсмаження, зібрані разом.",
      p_hive: "Вулик і обсмаження",
      p_hive_d: "Два меди — світлий і темний — і пакет домашньої суміші. Подарунок, який не треба пояснювати.",
      use_kicker: "За столом",
      use_title: "На хліб, у чашку, на фрукти.",
      use_body: "Ложка меду різнотрав’я на теплий тост. Темніша банка, розмішана у вечірню каву. Стільники, розірвані й з’їдені так. Правильного способу немає — є лише неквапливий.",
      cup_kicker: "Випити",
      cup_title: "Чашка",
      cup_lede: "Короткий список, який наливаємо, коли стійка відчинена. Напишіть в Instagram, щоб узгодити час — тут немає відкритої адреси.",
      d_latte: "Медове лате",
      d_latte_d: "Еспресо, підігріте молоко і ложка меду різнотрав’я.",
      d_cap: "Солоний медовий капучино",
      d_cap_d: "Щільніша пінка, темніший мед і дрібка солі.",
      d_cold: "Медовий колд брю",
      d_cold_d: "Довго настояна кава, розмішана з медом і налита на лід.",
      d_comb: "Еспресо і стільники",
      d_comb_d: "Короткий еспресо з невеликим шматочком стільників поруч.",
      d_pour: "Домашня порція",
      d_pour_d: "Суміш дня — проста фільтр-кава.",
      story_kicker: "Наша історія",
      story_title: "Повільно зроблене, щиро подароване.",
      story_p1: "Honey n Coffee з’явилася з простої думки: ранку часто хочеться і того, і того. Трохи золота на скибці хліба — і чашка, яка гріє руки.",
      story_p2: "Мед приходить так, як дозволяє сезон — різнотрав’я, коли він ясний, акація, коли світла й прозора, гречка, коли хочеться темнішої банки. Пробуємо ложкою, не кваплячись, і підписуємо банки за сезоном.",
      story_p3: "Каву обсмажуємо невеликими партіями й фасуємо на тиждень. Одна домашня суміш, на яку можна спертися, світліше ранкове обсмаження і еспресо до молока. Коли є лот, оброблений «хані-процес», залишаємо його для тих, хто любить трохи фруктовості в чашці.",
      story_p4: "Якщо вже знаєте, що хочете, просто напишіть. Якщо краще вирішити з чашкою в руці — узгодьте час візиту. І так, і так має бути відчуття, що про вас подбали.",
      faq_kicker: "Запитання",
      faq_title: "Те, про що нас часто питають.",
      faq1_q: "Як замовити?",
      faq1_a: "Додайте, що хочете, до списку на цій сторінці й надішліть його нам в Instagram — або просто напишіть @honeyncoffee. Ми відповімо, що є, як оплатити і як забрати.",
      faq2_q: "Чи можна завітати на каву?",
      faq2_a: "Так. Напишіть, щоб узгодити час. Тут немає відкритої адреси — щоб візит залишався неквапливим і за домовленістю.",
      faq3_q: "Чи доставляєте?",
      faq3_a: "Скажіть, де ви, і ми чесно скажемо, що можемо. Іноді надішлемо скриньку, іноді зручніше забрати самим. Краще так, ніж обіцяти те, чого не втримаємо.",
      faq4_q: "Що в подарункових скриньках?",
      faq4_a: "У «Ранковій скриньці» — банка меду різнотрав’я і 250 г ранкового обсмаження. У «Вулику і обсмаженні» — два меди, світлий і темний, і пакет домашньої суміші. Якщо потрібна записка всередині — просто скажіть.",
      order_kicker: "Як замовити",
      order_title: "Напишіть нам.",
      order_lede: "Зберіть список із комори або просто напишіть. Скажіть, що хочете — банку, пакет, подарункову скриньку чи час завітати на каву. Ми відповімо. На цій сторінці немає анкети й немає телефона, біля якого доводиться чекати.",
      ig: "Написати @honeyncoffee",
      footer_tag: "Мед, кава і короткий список чашок.",
      credits: "Фотографії з Pexels, зокрема роботи Адоньї Габора, Романа Одинцова, Катерини Белінської, Михайла Капарчука, Олега Коржа, Антоні Шкраби та Ебру Доган.",
      add: "Додати",
      added: "Додано",
      cart_title: "Ваше замовлення",
      cart_close: "Закрити",
      cart_empty: "Список порожній. Додайте банку, пакет або скриньку з комори.",
      cart_total: "Разом",
      cart_hint: "Скопіюйте повідомлення і надішліть його нам в Instagram. Ми підтвердимо, що є.",
      cart_copy: "Скопіювати текст",
      cart_copied: "Скопійовано",
      cart_ig: "Відкрити Instagram",
      remove: "Прибрати",
      msg_hello: "Доброго дня! Хочу замовити в Honey n Coffee:",
      msg_thanks: "Дякую!"
    }
  };

  const html = document.documentElement;
  const stored = localStorage.getItem("hnc-lang");
  let lang = stored === "uk" || stored === "en" ? stored : ((navigator.language || "").toLowerCase().startsWith("uk") ? "uk" : "en");

  function dict() { return I18N[lang]; }

  function applyLang(next) {
    lang = next;
    localStorage.setItem("hnc-lang", lang);
    html.lang = lang === "uk" ? "uk" : "en";
    const d = dict();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (d[key] != null) el.textContent = d[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (d[key] != null) el.setAttribute("aria-label", d[key]);
    });
    document.title = lang === "uk" ? "Honey n Coffee — мед і кава" : "Honey n Coffee";
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    renderCart();
    syncAddButtons();
  }

  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
  });

  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) {
    header.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    const d = dict();
    menuBtn.setAttribute("aria-label", open ? d.close_menu : d.menu);
    document.body.style.overflow = open || cartEl.classList.contains("is-open") ? "hidden" : "";
  }
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
  header.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const cartEl = document.getElementById("cart");
  const cartBtn = document.querySelector(".cart-btn");
  const cartClose = document.querySelector(".cart-close");
  function setCart(open) {
    cartEl.classList.toggle("is-open", open);
    cartEl.setAttribute("aria-hidden", open ? "false" : "true");
    cartBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open || header.classList.contains("is-open") ? "hidden" : "";
  }
  cartBtn.addEventListener("click", () => setCart(!cartEl.classList.contains("is-open")));
  cartClose.addEventListener("click", () => setCart(false));
  cartEl.addEventListener("click", (e) => { if (e.target === cartEl) setCart(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setMenu(false); setCart(false); }
  });

  let cart = {};
  try {
    const raw = JSON.parse(localStorage.getItem("hnc-cart") || "{}");
    if (raw && typeof raw === "object") cart = raw;
  } catch (e) { cart = {}; }

  function saveCart() { localStorage.setItem("hnc-cart", JSON.stringify(cart)); }

  function productName(sku) {
    const key = "p_" + sku;
    return dict()[key] || sku;
  }

  function cartCount() {
    return Object.values(cart).reduce((n, q) => n + q, 0);
  }

  function cartTotal() {
    return Object.entries(cart).reduce((sum, [sku, q]) => sum + (PRODUCTS[sku] ? PRODUCTS[sku].price * q : 0), 0);
  }

  function money(n) {
    return "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  }

  function renderCart() {
    const d = dict();
    const list = cartEl.querySelector(".cart-items");
    const countEl = document.querySelector(".cart-count");
    const n = cartCount();
    countEl.textContent = n;
    countEl.hidden = n === 0;
    cartEl.classList.toggle("is-filled", n > 0);
    list.innerHTML = "";
    Object.entries(cart).forEach(([sku, qty]) => {
      if (!PRODUCTS[sku] || qty < 1) return;
      const p = PRODUCTS[sku];
      const li = document.createElement("li");
      const unit = p.unit ? " · " + p.unit : "";
      li.innerHTML =
        "<div><h3></h3><div class=\"meta\"></div><div class=\"qty\">" +
        "<button type=\"button\" class=\"minus\" aria-label=\"-\">−</button>" +
        "<span class=\"q\"></span>" +
        "<button type=\"button\" class=\"plus\" aria-label=\"+\">+</button>" +
        "</div></div><div class=\"line\"></div>";
      li.querySelector("h3").textContent = productName(sku);
      li.querySelector(".meta").textContent = money(p.price) + unit;
      li.querySelector(".q").textContent = qty;
      li.querySelector(".line").textContent = money(p.price * qty);
      li.querySelector(".minus").addEventListener("click", () => setQty(sku, qty - 1));
      li.querySelector(".plus").addEventListener("click", () => setQty(sku, qty + 1));
      list.appendChild(li);
    });
    cartEl.querySelector(".cart-sum").textContent = money(cartTotal());
  }

  function setQty(sku, qty) {
    if (!PRODUCTS[sku]) return;
    if (qty < 1) delete cart[sku];
    else cart[sku] = qty;
    saveCart();
    renderCart();
    syncAddButtons();
  }

  function addSku(sku) {
    setQty(sku, (cart[sku] || 0) + 1);
  }

  function syncAddButtons() {
    const d = dict();
    document.querySelectorAll(".add-btn").forEach((btn) => {
      const sku = btn.getAttribute("data-sku");
      const on = !!(cart[sku] && cart[sku] > 0);
      btn.classList.toggle("is-on", on);
      btn.textContent = on ? d.added + " · " + cart[sku] : d.add;
    });
  }

  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addSku(btn.getAttribute("data-sku"));
    });
  });

  function orderMessage() {
    const d = dict();
    const lines = [d.msg_hello, ""];
    Object.entries(cart).forEach(([sku, qty]) => {
      if (!PRODUCTS[sku] || qty < 1) return;
      const unit = PRODUCTS[sku].unit ? " (" + PRODUCTS[sku].unit + ")" : "";
      lines.push("• " + qty + " × " + productName(sku) + unit);
    });
    lines.push("", d.msg_thanks);
    return lines.join("\n");
  }

  const copyBtn = document.getElementById("copy-order");
  copyBtn.addEventListener("click", async () => {
    const text = orderMessage();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const d = dict();
    copyBtn.textContent = d.cart_copied;
    setTimeout(() => { copyBtn.textContent = d.cart_copy; }, 1600);
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          en.target.classList.remove("is-waiting");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { el.classList.add("is-waiting"); io.observe(el); });
    setTimeout(() => {
      els.forEach((el) => {
        if (!el.classList.contains("is-in")) {
          el.classList.add("is-in");
          el.classList.remove("is-waiting");
        }
      });
    }, 1800);
  } else {
    els.forEach((el) => el.classList.add("is-in"));
  }

  applyLang(lang);
})();
