const startDate = new Date("2018-12-17T00:00:00");
let currentPhoto = 0;

const typedText = document.querySelector("#typedText");
const phrases = [
  "Camilli para Yago: meu mozão, meu Xiro, meu amor.",
  "Sete Dias dos Namorados depois, eu ainda escolheria você.",
  "Desde 17.12.2018, meu coração sabe exatamente onde quer ficar.",
  "Você é meu tesouro, minha party favorita e meu universo particular."
];

function photoCandidates(number) {
  return PHOTO_EXTENSIONS.map(extension => `${PHOTO_FOLDER}/${number}.${extension}`);
}

function setSmartPhoto(img, number) {
  const candidates = photoCandidates(number);
  let candidateIndex = 0;
  const photo = PHOTOS.find(item => item.number === Number(number));

  img.alt = photo ? photo.title : `Foto ${number}`;
  img.loading = img.closest(".hero__polaroid") ? "eager" : "lazy";
  img.decoding = "async";

  img.onerror = () => {
    candidateIndex += 1;
    if (candidateIndex < candidates.length) {
      img.src = candidates[candidateIndex];
      return;
    }

    img.onerror = null;
    img.removeAttribute("src");
    img.classList.add("is-missing");
    img.parentElement?.classList.add("photo-placeholder");
    img.parentElement?.setAttribute("data-missing", `Adicione ${number}.jpg em assets/fotos`);
  };

  img.src = candidates[candidateIndex];
}

function createPhotoFigure(photo, className = "") {
  const figure = document.createElement("figure");
  figure.className = `photo-card ${className}`.trim();

  const img = document.createElement("img");
  setSmartPhoto(img, photo.number);

  const figcaption = document.createElement("figcaption");
  figcaption.innerHTML = `<strong>${photo.label}</strong><span>${photo.caption}</span>`;

  figure.appendChild(img);
  figure.appendChild(figcaption);
  return figure;
}

function typeLoop() {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  setInterval(() => {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      typedText.textContent = phrase.slice(0, charIndex++);
      if (charIndex > phrase.length + 10) deleting = true;
    } else {
      typedText.textContent = phrase.slice(0, charIndex--);
      if (charIndex < 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
  }, 70);
}

function updateCounter() {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months -= 1;
    const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += lastMonth;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hours = Math.floor((now - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 3600000);
  const boxes = document.querySelectorAll("#loveCounter strong");
  [years, months, days, hours].forEach((value, index) => boxes[index].textContent = value);
}

function renderStaticPhotos() {
  document.querySelectorAll("img[data-photo]").forEach(img => setSmartPhoto(img, img.dataset.photo));

  const memoryStrip = document.querySelector("#memoryStrip");
  PHOTOS.slice(1, 6).forEach((photo, index) => {
    const figure = createPhotoFigure(photo, index % 2 ? "tilt-right" : "tilt-left");
    memoryStrip.appendChild(figure);
  });

  const chapterGrid = document.querySelector("#chapterGrid");
  [6, 8, 10, 12, 14].forEach((number, index) => {
    const photo = PHOTOS.find(item => item.number === number);
    const article = document.createElement("article");
    article.className = "chapter-card card";
    article.innerHTML = `
      <div class="chapter-card__image"></div>
      <div class="chapter-card__text">
        <p class="section-kicker">${photo.label}</p>
        <h3>${photo.title}</h3>
        <p>${photo.caption}</p>
      </div>
    `;
    const img = document.createElement("img");
    setSmartPhoto(img, photo.number);
    article.querySelector(".chapter-card__image").appendChild(img);
    if (index % 2) article.classList.add("chapter-card--reverse");
    chapterGrid.appendChild(article);
  });

  const polaroidWall = document.querySelector("#polaroidWall");
  PHOTOS.slice(10, 15).forEach((photo, index) => {
    const figure = createPhotoFigure(photo, index % 2 ? "tilt-left" : "tilt-right");
    polaroidWall.appendChild(figure);
  });
}

function renderGallery() {
  const galleryPhoto = document.querySelector("#galleryPhoto");
  const photoTitle = document.querySelector("#photoTitle");
  const photoCaption = document.querySelector("#photoCaption");
  const thumbs = document.querySelector("#thumbs");

  function showPhoto(index) {
    currentPhoto = (index + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[currentPhoto];

    galleryPhoto.style.opacity = 0;
    setTimeout(() => {
      setSmartPhoto(galleryPhoto, photo.number);
      photoTitle.textContent = photo.title;
      photoCaption.textContent = photo.caption;
      galleryPhoto.style.opacity = 1;
    }, 120);

    document.querySelectorAll(".thumbs button").forEach((btn, i) => {
      btn.classList.toggle("active", i === currentPhoto);
    });
  }

  PHOTOS.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Abrir ${photo.title}`);

    const img = document.createElement("img");
    setSmartPhoto(img, photo.number);

    const span = document.createElement("span");
    span.textContent = String(photo.number).padStart(2, "0");

    button.appendChild(img);
    button.appendChild(span);
    button.addEventListener("click", () => showPhoto(index));
    thumbs.appendChild(button);
  });

  document.querySelector("#prevPhoto").addEventListener("click", () => showPhoto(currentPhoto - 1));
  document.querySelector("#nextPhoto").addEventListener("click", () => showPhoto(currentPhoto + 1));

  let touchStart = 0;
  galleryPhoto.addEventListener("touchstart", event => touchStart = event.changedTouches[0].clientX, { passive: true });
  galleryPhoto.addEventListener("touchend", event => {
    const diff = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(diff) > 44) showPhoto(currentPhoto + (diff < 0 ? 1 : -1));
  }, { passive: true });

  showPhoto(0);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["💖", "💘", "💕", "💗", "💓", "✨"][Math.floor(Math.random() * 6)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 18 + 16 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7200);
}

function burstHearts(amount = 28) {
  for (let i = 0; i < amount; i++) {
    setTimeout(createHeart, i * 55);
  }
}

function sparkAt(x, y) {
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = ["✨", "💗", "⭐", "💕"][Math.floor(Math.random() * 4)];
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    spark.style.setProperty("--x", `${(Math.random() - .5) * 180}px`);
    spark.style.setProperty("--y", `${(Math.random() - .5) * 180}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function setupInteractions() {
  document.querySelector("#surpriseBtn").addEventListener("click", () => burstHearts(36));

  document.querySelectorAll(".quest button").forEach(button => {
    button.addEventListener("click", event => {
      document.querySelector("#questResult").textContent = button.dataset.message;
      sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
      burstHearts(12);
    });
  });

  const modal = document.querySelector("#loveModal");
  document.querySelector("#finalBtn").addEventListener("click", event => {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
    burstHearts(24);
  });

  document.querySelector("#closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  document.addEventListener("click", event => {
    if (event.target.closest("button, a")) return;
    if (Math.random() > .72) sparkAt(event.clientX, event.clientY);
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  typeLoop();
  updateCounter();
  renderStaticPhotos();
  renderGallery();
  setupInteractions();
  revealOnScroll();

  setInterval(updateCounter, 60000);
  setInterval(createHeart, 1900);
  setTimeout(() => burstHearts(12), 900);
});
