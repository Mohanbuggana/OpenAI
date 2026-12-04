const weekdayNumbers = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };

function getNextEventDate(day) {
  const date = new Date();
  const daysUntil = (weekdayNumbers[day] - date.getDay() + 7) % 7 || 7;
  date.setDate(date.getDate() + daysUntil);
  return {
    date: String(date.getDate()).padStart(2, "0"),
    month: new Intl.DateTimeFormat("en-US", { month: "short" }).format(date).toUpperCase(),
  };
}

const events = [
  {
    id: "sunset-sessions",
    title: "Sunset Sessions: Live on the Lawn",
    category: "Music",
    day: "SAT",
    ...getNextEventDate("SAT"),
    time: "5:00 PM – 10:00 PM",
    venue: "Prospect Park Bandshell",
    location: "Brooklyn, NY",
    price: 18,
    priceLabel: "$18",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    alt: "A crowd enjoying live music outdoors",
    description: "Golden hour, good sounds, and a blanket on the grass. Sunset Sessions brings Brooklyn's favorite new voices to the Bandshell for one very unhurried evening. Come early for a picnic, stay late for the last song.",
    host: "Goodtime Sounds",
    ticketsLeft: 24,
  },
  {
    id: "sunday-table",
    title: "The Sunday Table: Pasta Club",
    category: "Food",
    day: "SUN",
    ...getNextEventDate("SUN"),
    time: "12:30 PM – 3:00 PM",
    venue: "The Garden House",
    location: "Fort Greene, NY",
    price: 32,
    priceLabel: "$32",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85",
    alt: "A colorful dinner spread set out for friends",
    description: "A long table, handmade pasta, and the kind of conversation that makes you forget to check your phone. Learn to make a seasonal Sunday sauce with chef Livia, then settle in for a shared lunch.",
    host: "Livia & Co.",
    ticketsLeft: 8,
  },
  {
    id: "open-studios",
    title: "Open Studios After Hours",
    category: "Arts",
    day: "FRI",
    ...getNextEventDate("FRI"),
    time: "6:30 PM – 9:30 PM",
    venue: "Industry City",
    location: "Sunset Park, NY",
    price: 12,
    priceLabel: "$12",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85",
    alt: "Vibrant contemporary artwork in a gallery",
    description: "Get a peek behind the studio doors. Meet the artists, see new work before anyone else, and wander through Industry City's creative spaces with a drink in hand. Come curious; leave inspired.",
    host: "The Open Studio Project",
    ticketsLeft: 31,
  },
  {
    id: "rooftop-cinema",
    title: "Rooftop Cinema: Moonrise Kingdom",
    category: "Arts",
    day: "SAT",
    ...getNextEventDate("SAT"),
    time: "8:00 PM – 11:00 PM",
    venue: "The William Vale Rooftop",
    location: "Williamsburg, NY",
    price: 22,
    priceLabel: "$22",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85",
    alt: "An atmospheric outdoor movie screening after dark",
    description: "A cult-classic under the open sky, with the Manhattan skyline for a backdrop. Your ticket includes a comfy seat, headphones, and a little welcome popcorn. Bring a layer and your favorite movie person.",
    host: "Night Owl Pictures",
    ticketsLeft: 16,
  },
  {
    id: "morning-miles",
    title: "Morning Miles & Coffee",
    category: "Outdoors",
    day: "SUN",
    ...getNextEventDate("SUN"),
    time: "8:30 AM – 10:30 AM",
    venue: "Brooklyn Bridge Park",
    location: "Brooklyn, NY",
    price: 0,
    priceLabel: "Free",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1000&q=85",
    alt: "A runner enjoying a peaceful morning outdoors",
    description: "Easy miles, zero pace pressure. We’ll meet by the water, take a gentle loop together, and finish with coffee on us. All paces, all faces welcome. Just bring yourself and shoes you like.",
    host: "Goodtime Run Club",
    ticketsLeft: 40,
  },
  {
    id: "slow-sunday",
    title: "A Slow Sunday: Stretch & Reset",
    category: "Wellness",
    day: "SUN",
    ...getNextEventDate("SUN"),
    time: "10:00 AM – 11:30 AM",
    venue: "Sonder Studio",
    location: "Clinton Hill, NY",
    price: 16,
    priceLabel: "$16",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=85",
    alt: "A quiet yoga and meditation practice in the morning",
    description: "A little space to stretch out, breathe deeper, and ease into your Sunday. This all-levels class is followed by tea and a few minutes to hang out. Mats and good vibes are provided.",
    host: "Sonder Studio",
    ticketsLeft: 12,
  },
];

const app = document.querySelector("#app");
const mainContent = app.innerHTML;
const modalRoot = document.querySelector("#modal-root");
const toast = document.querySelector("#toast");
let selectedCategory = "All";
let ticketQuantity = 1;
let toastTimer;
const savedEvents = new Set();

function renderEvents() {
  const currentGrid = document.querySelector("#event-grid");
  const currentSearch = document.querySelector("#event-search");
  const currentResultsCount = document.querySelector("#results-count");
  const currentEmptyState = document.querySelector("#empty-state");
  if (!currentGrid || !currentSearch || !currentResultsCount || !currentEmptyState) return;
  const query = currentSearch.value.trim().toLowerCase();
  const filtered = events.filter((event) => {
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesSearch = `${event.title} ${event.category} ${event.location} ${event.venue}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  currentGrid.innerHTML = filtered.map((event) => `
    <article class="event-card" data-event="${event.id}" tabindex="0" role="link" aria-label="View ${event.title}">
      <div class="event-image-wrap">
        <img class="event-image" src="${event.image}" alt="${event.alt}" loading="lazy" />
        <div class="event-date"><strong>${event.date}</strong><span>${event.month}</span></div>
        <button class="save-event${savedEvents.has(event.id) ? " saved" : ""}" type="button" data-save="${event.id}" aria-label="Save ${event.title}" aria-pressed="${savedEvents.has(event.id)}">${savedEvents.has(event.id) ? "♥" : "♡"}</button>
      </div>
      <div class="event-card-copy">
        <div class="event-category">${event.category} &nbsp;·&nbsp; ${event.day}, ${event.month} ${event.date}</div>
        <h3 class="event-title">${event.title}</h3>
        <div class="event-meta"><span>${event.time}</span><span class="meta-dot"></span><span>${event.location}</span></div>
        <div class="event-card-bottom">
          <span class="event-price">${event.priceLabel} <small>${event.price === 0 ? "entry" : " / person"}</small></span>
          <span class="event-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  `).join("");

  currentEmptyState.hidden = filtered.length !== 0;
  currentGrid.hidden = filtered.length === 0;
  currentResultsCount.textContent = query || selectedCategory !== "All"
    ? `${filtered.length} ${filtered.length === 1 ? "good thing" : "good things"} found`
    : "Handpicked for your week";
}

function updateRoute() {
  const route = window.location.hash.slice(1);
  if (!route.startsWith("event/")) {
    app.innerHTML = mainContent;
    bindDiscovery();
    const target = document.getElementById(route) || document.querySelector("#home");
    window.setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 0);
    return;
  }
  const eventId = route.slice("event/".length);
  const event = events.find((item) => item.id === eventId);
  if (!event) {
    app.innerHTML = `<section class="not-found page-width"><div><h1>That plan wandered off.</h1><a class="button button-dark" href="#events">Back to the good stuff ↗</a></div></section>`;
    return;
  }
  ticketQuantity = 1;
  app.innerHTML = `
    <section class="detail-page page-width">
      <a href="#events" class="back-link"><span aria-hidden="true">←</span> Back to all events</a>
      <div class="detail-layout">
        <div>
          <img class="detail-image" src="${event.image}" alt="${event.alt}" />
          <div class="detail-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span> ${event.category.toUpperCase()} &nbsp;·&nbsp; ${event.day}, ${event.month} ${event.date}</div>
            <h1>${event.title}</h1>
            <p class="detail-description">${event.description}</p>
            <div class="detail-facts">
              <div class="detail-fact"><span>When</span><strong>${event.day}, ${event.month} ${event.date} · ${event.time}</strong></div>
              <div class="detail-fact"><span>Where</span><strong>${event.venue}, ${event.location}</strong></div>
              <div class="detail-fact"><span>Hosted by</span><strong>${event.host}</strong></div>
              <div class="detail-fact"><span>Good to know</span><strong>All are welcome · Come as you are</strong></div>
            </div>
            <div class="detail-extra"><h2>Come as you are.</h2><p>Bring a friend or come solo — this is a friendly crowd, and there’s always room to meet someone new. Your confirmation will have all the details you need to show up and have a good time.</p></div>
          </div>
        </div>
        <aside class="booking-card" aria-label="Ticket registration">
          <span class="booking-label">YOUR SPOT IS WAITING</span>
          <div class="booking-price">${event.priceLabel}<span> / person</span></div>
          <p class="booking-note">${event.price === 0 ? "Free to join. Just save your spot." : "No weird fees. Just a good time."}</p>
          <div class="ticket-select">
            <label for="ticket-quantity">Tickets</label>
            <div class="quantity-control">
              <button type="button" data-quantity="-1" aria-label="Remove one ticket">−</button>
              <span class="quantity-value" id="ticket-quantity" aria-live="polite">1</span>
              <button type="button" data-quantity="1" aria-label="Add one ticket">+</button>
            </div>
          </div>
          <button class="button button-dark" type="button" data-register="${event.id}">${event.price === 0 ? "Save my free spot" : "Get tickets"} <span aria-hidden="true">↗</span></button>
          <p class="booking-footnote">${event.ticketsLeft} spots left · Easy registration</p>
        </aside>
      </div>
    </section>
  `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function bindDiscovery() {
  const currentGrid = document.querySelector("#event-grid");
  const currentSearch = document.querySelector("#event-search");
  if (!currentGrid || !currentSearch) return;

  selectedCategory = "All";
  currentGrid.innerHTML = "";
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === selectedCategory);
    chip.addEventListener("click", () => {
      selectedCategory = chip.dataset.category;
      document.querySelectorAll(".category-chip").forEach((item) => item.classList.toggle("active", item === chip));
      renderEvents();
    });
  });
  currentSearch.addEventListener("input", renderEvents);
  document.querySelector("#clear-filters").addEventListener("click", () => {
    selectedCategory = "All";
    currentSearch.value = "";
    document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "All"));
    renderEvents();
  });
  renderEvents();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openRegistration(event) {
  ticketQuantity = Number(document.querySelector("#ticket-quantity")?.textContent || 1);
  const total = event.price * ticketQuantity;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-dismiss="true">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="registration-title">
        <button class="modal-close" type="button" aria-label="Close registration">×</button>
        <div class="eyebrow"><span class="eyebrow-dot"></span> YOU’RE ALMOST THERE</div>
        <h2 id="registration-title">Save your spot.</h2>
        <p class="modal-event">${event.title}<br />${event.day}, ${event.month} ${event.date} · ${event.time}</p>
        <form id="registration-form">
          <label class="form-field"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Jamie Example" /></label>
          <label class="form-field"><span>Email address</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com" /></label>
          <div class="modal-summary"><span>${ticketQuantity} ${ticketQuantity === 1 ? "ticket" : "tickets"}</span><strong>${total === 0 ? "Free" : `$${total.toFixed(2)}`}</strong></div>
          <button class="button button-dark" type="submit">Confirm my spot <span aria-hidden="true">↗</span></button>
        </form>
      </section>
    </div>
  `;
  const modal = modalRoot.querySelector(".modal");
  modalRoot.querySelector(".modal-close").addEventListener("click", closeRegistration);
  modalRoot.querySelector(".modal-backdrop").addEventListener("click", (clickEvent) => {
    if (clickEvent.target.dataset.dismiss) closeRegistration();
  });
  modalRoot.querySelector("#registration-form").addEventListener("submit", (submitEvent) => {
    submitEvent.preventDefault();
    const name = new FormData(submitEvent.currentTarget).get("name").toString().trim();
    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <section class="modal modal-success" role="dialog" aria-modal="true" aria-labelledby="success-title">
          <div class="success-mark" aria-hidden="true">✓</div>
          <h2 id="success-title">You’re on the list, ${escapeHtml(name)}!</h2>
          <p>Your spot for <strong>${escapeHtml(event.title)}</strong> is saved. We’ll send the details to your inbox.</p>
          <button class="button button-dark" type="button" id="done-registration">Sounds good <span aria-hidden="true">↗</span></button>
        </section>
      </div>
    `;
    modalRoot.querySelector("#done-registration").addEventListener("click", closeRegistration);
  });
  modal.querySelector("input").focus();
  document.addEventListener("keydown", handleModalKeydown);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function closeRegistration() {
  modalRoot.innerHTML = "";
  document.removeEventListener("keydown", handleModalKeydown);
}

function handleModalKeydown(event) {
  if (event.key === "Escape") closeRegistration();
}

document.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    event.stopPropagation();
    const isSaved = savedEvents.has(saveButton.dataset.save);
    if (isSaved) savedEvents.delete(saveButton.dataset.save);
    else savedEvents.add(saveButton.dataset.save);
    saveButton.setAttribute("aria-pressed", String(!isSaved));
    saveButton.classList.toggle("saved", !isSaved);
    saveButton.textContent = isSaved ? "♡" : "♥";
    showToast(isSaved ? "Event removed from your saved list." : "Good choice. Event saved for later.");
    return;
  }

  const card = event.target.closest(".event-card");
  if (card && !event.target.closest(".save-event")) {
    window.location.hash = `event/${card.dataset.event}`;
    return;
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const value = document.querySelector("#ticket-quantity");
    const next = Math.min(6, Math.max(1, Number(value.textContent) + Number(quantityButton.dataset.quantity)));
    value.textContent = String(next);
    document.querySelectorAll("[data-quantity='-1']").forEach((button) => { button.disabled = next === 1; });
    document.querySelectorAll("[data-quantity='1']").forEach((button) => { button.disabled = next === 6; });
    return;
  }

  const registerButton = event.target.closest("[data-register]");
  if (registerButton) {
    const eventItem = events.find((item) => item.id === registerButton.dataset.register);
    if (eventItem) openRegistration(eventItem);
  }
});

document.addEventListener("keydown", (event) => {
  const card = event.target.closest(".event-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    window.location.hash = `event/${card.dataset.event}`;
  }
});

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const toggle = event.currentTarget;
  const nav = document.querySelector("#primary-nav");
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open", !expanded);
});

document.querySelector("#primary-nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.querySelector("#primary-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    const input = document.querySelector("#event-search");
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});

window.addEventListener("hashchange", updateRoute);
document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));
bindDiscovery();
if (window.location.hash.startsWith("#event/")) updateRoute();
