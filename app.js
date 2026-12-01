(function () {
  const $menu = document.getElementById("menu");
  const $tabs = document.getElementById("tabs");
  let lang = "pt";
  try { lang = localStorage.getItem("bd-lang") || "pt"; } catch (e) {}
  if (!UI[lang]) lang = "pt";

  const t = (v) => (v && typeof v === "object" ? v[lang] || v.pt : v);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const priceTag = (p) =>
    p == null
      ? `<span class="tag tag--ask">${esc(UI[lang].consult)}</span>`
      : `<span class="tag"><small>R$</small>${p}</span>`;

  const badges = (tags = []) =>
    tags.length
      ? `<div class="badges">${tags
          .map((k) => `<span class="badge badge--${k}" title="${esc(UI[lang][k])}" aria-label="${esc(UI[lang][k])}">${{ lactose: "L", gluten: "G", veg: "V" }[k]}</span>`)
          .join("")}</div>`
      : "";

  function card(it, i) {
    return `
      <article class="card ${it.featured ? "card--featured" : ""}" style="--tilt:${i % 2 ? 0.8 : -0.8}deg">
        ${it.img ? `<div class="card__photo"><img src="${it.img}.jpg" alt="${esc(t(it.name))}" loading="lazy">${priceTag(it.price)}</div>` : ""}
        <div class="card__body">
          <h3 class="card__name">${esc(t(it.name))}</h3>
          ${it.sub ? `<p class="card__sub">(${esc(it.sub)})</p>` : ""}
          <p class="card__desc">${esc(t(it.desc))}</p>
          ${badges(it.tags)}
        </div>
      </article>`;
  }

  function listRow(it) {
    return `
      <div class="row">
        <div class="row__text">
          <h3 class="row__name">${esc(t(it.name))}</h3>
          <p class="row__desc">${esc(t(it.desc))}</p>
        </div>
        ${priceTag(it.price)}
      </div>`;
  }

  function dotRow(it) {
    return `<li class="dot"><span>${esc(t(it.name))}</span><i></i><b>${it.price}</b></li>`;
  }

  function render() {
    document.documentElement.lang = { pt: "pt-BR", en: "en", es: "es" }[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = UI[lang][el.dataset.i18n]));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));

    $tabs.innerHTML = MENU.map((s) => `<a href="#${s.id}" data-id="${s.id}">${esc(t(s.title))}</a>`).join("");

    $menu.innerHTML = MENU.map((s) => {
      let inner;
      if (s.layout === "list") {
        const photos = (s.photos || []).map((p) => `<img src="${p}.jpg" alt="" loading="lazy">`).join("");
        inner = `<div class="strip">${photos}</div><div class="rows">${s.items.map(listRow).join("")}</div>`;
      } else if (s.layout === "dots") {
        inner = `<ul class="dots">${s.items.map(dotRow).join("")}</ul>`;
      } else {
        inner = `<div class="grid">${s.items.map(card).join("")}</div>`;
      }
      const sub = ["pt", "en", "es"].filter((l) => l !== lang).map((l) => s.title[l]).filter((x) => x !== t(s.title)).join(" / ");
      return `
        <section class="section section--${s.theme}" id="${s.id}">
          ${s.theme === "green" ? `<div class="veg-seal" aria-hidden="true">V</div>` : ""}
          <header class="section__head">
            <h2 class="section__title grunge">${esc(t(s.title))}</h2>
            ${sub ? `<p class="section__script">${esc(sub.toLowerCase())}</p>` : ""}
          </header>
          ${inner}
        </section>`;
    }).join("");
    spy();
  }

  // Highlight the active tab while scrolling
  let obs;
  function spy() {
    if (obs) obs.disconnect();
    obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          $tabs.querySelectorAll("a").forEach((a) => {
            const on = a.dataset.id === e.target.id;
            a.classList.toggle("active", on);
            if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll(".section").forEach((s) => obs.observe(s));
  }

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try { localStorage.setItem("bd-lang", lang); } catch (e) {}
      render();
    })
  );

  render();
})();
