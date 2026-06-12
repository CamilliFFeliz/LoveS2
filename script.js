const startDate = new Date(2018, 11, 17);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentPhoto = 0;
let galleryAutoplay = null;
let secretTimer = null;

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
  if (!img) return;

  const candidates = photoCandidates(number);
  const photo = PHOTOS.find(item => item.number === Number(number));
  let candidateIndex = 0;

  img.alt = photo ? photo.title : `Foto ${number}`;
  img.loading = img.closest(".hero__polaroid") ? "eager" : "lazy";
  img.decoding = "async";
  img.classList.remove("is-missing");
  img.parentElement?.classList.remove("photo-placeholder");
  img.parentElement?.removeAttribute("data-missing");

  img.onload = () => {
    img.classList.remove("is-missing");
    img.parentElement?.classList.remove("photo-placeholder");
  };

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
  if (!typedText) return;

  if (prefersReducedMotion) {
    typedText.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  setInterval(() => {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      typedText.textContent = phrase.slice(0, charIndex++);
      if (charIndex > phrase.length + 12) deleting = true;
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
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hours = Math.floor((now - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 3600000);
  const boxes = document.querySelectorAll("#loveCounter strong");
  [years, months, days, hours].forEach((value, index) => {
    if (boxes[index]) boxes[index].textContent = value;
  });

  updateAnniversaryProgress(now);
}

function updateAnniversaryProgress(now) {
  const meter = document.querySelector("#anniversaryMeter");
  const text = document.querySelector("#anniversaryText");
  if (!meter || !text) return;

  const isAnniversaryDay = now.getMonth() === 11 && now.getDate() === 17;
  let next = new Date(now.getFullYear(), 11, 17);
  if (next < now) next = new Date(now.getFullYear() + 1, 11, 17);

  const previous = new Date(next.getFullYear() - 1, 11, 17);
  const progress = isAnniversaryDay ? 100 : Math.max(0, Math.min(100, ((now - previous) / (next - previous)) * 100));
  const daysLeft = isAnniversaryDay ? 0 : Math.max(0, Math.ceil((next - now) / 86400000));

  meter.style.width = `${progress}%`;
  text.textContent = daysLeft === 0
    ? "Hoje é dia de celebrar mais um capítulo inteiro de nós."
    : `Faltam ${daysLeft} dias para o próximo 17 de dezembro. O coração já está contando.`;
}

function renderStaticPhotos() {
  document.querySelectorAll("img[data-photo]").forEach(img => setSmartPhoto(img, img.dataset.photo));

  const memoryStrip = document.querySelector("#memoryStrip");
  if (memoryStrip) {
    memoryStrip.innerHTML = "";
    PHOTOS.slice(1, 6).forEach((photo, index) => {
      memoryStrip.appendChild(createPhotoFigure(photo, index % 2 ? "tilt-right" : "tilt-left"));
    });
  }

  const chapterGrid = document.querySelector("#chapterGrid");
  if (chapterGrid) {
    chapterGrid.innerHTML = "";
    [6, 8, 10, 12, 14].forEach((number, index) => {
      const photo = PHOTOS.find(item => item.number === number);
      if (!photo) return;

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
  }

  const polaroidWall = document.querySelector("#polaroidWall");
  if (polaroidWall) {
    polaroidWall.innerHTML = "";
    PHOTOS.slice(10, 15).forEach((photo, index) => {
      polaroidWall.appendChild(createPhotoFigure(photo, index % 2 ? "tilt-left" : "tilt-right"));
    });
  }
}

function renderGallery() {
  const galleryPhoto = document.querySelector("#galleryPhoto");
  const photoTitle = document.querySelector("#photoTitle");
  const photoCaption = document.querySelector("#photoCaption");
  const thumbs = document.querySelector("#thumbs");
  const photoStoryGrid = document.querySelector("#photoStoryGrid");
  const galleryIndex = document.querySelector("#galleryIndex");
  const autoplayButton = document.querySelector("#toggleAutoplay");

  if (!galleryPhoto || !photoTitle || !photoCaption || !thumbs) return;

  function showPhoto(index) {
    currentPhoto = (index + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[currentPhoto];

    galleryPhoto.style.opacity = 0;
    galleryPhoto.style.transform = "scale(0.99)";

    setTimeout(() => {
      setSmartPhoto(galleryPhoto, photo.number);
      photoTitle.textContent = photo.title;
      photoCaption.textContent = photo.caption;
      if (galleryIndex) galleryIndex.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${PHOTOS.length}`;
      galleryPhoto.style.opacity = 1;
      galleryPhoto.style.transform = "scale(1)";
    }, 120);

    document.querySelectorAll(".thumbs button").forEach((btn, i) => {
      btn.classList.toggle("active", i === currentPhoto);
      btn.setAttribute("aria-current", i === currentPhoto ? "true" : "false");
    });
  }

  function stopAutoplay() {
    clearInterval(galleryAutoplay);
    galleryAutoplay = null;
    autoplayButton?.classList.remove("is-active");
    autoplayButton?.setAttribute("aria-pressed", "false");
    if (autoplayButton) autoplayButton.textContent = "Slideshow";
  }

  function toggleAutoplay() {
    if (galleryAutoplay) {
      stopAutoplay();
      return;
    }

    showPhoto(currentPhoto + 1);
    galleryAutoplay = setInterval(() => showPhoto(currentPhoto + 1), 3600);
    autoplayButton?.classList.add("is-active");
    autoplayButton?.setAttribute("aria-pressed", "true");
    if (autoplayButton) autoplayButton.textContent = "Pausar";
  }

  thumbs.innerHTML = "";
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
    button.addEventListener("click", () => {
      stopAutoplay();
      showPhoto(index);
    });
    thumbs.appendChild(button);
  });

  if (photoStoryGrid) {
    photoStoryGrid.innerHTML = "";
    PHOTOS.forEach((photo, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "photo-story-card";
      card.setAttribute("aria-label", `Abrir ${photo.title} na galeria`);
      card.innerHTML = `
        <span>${String(photo.number).padStart(2, "0")}</span>
        <img alt="${photo.title}" />
        <strong>${photo.label}</strong>
        <small>${photo.title}</small>
      `;

      setSmartPhoto(card.querySelector("img"), photo.number);
      card.addEventListener("click", event => {
        stopAutoplay();
        showPhoto(index);
        document.querySelector("#fotos")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
      });
      photoStoryGrid.appendChild(card);
    });
  }

  document.querySelector("#prevPhoto")?.addEventListener("click", () => {
    stopAutoplay();
    showPhoto(currentPhoto - 1);
  });

  document.querySelector("#nextPhoto")?.addEventListener("click", () => {
    stopAutoplay();
    showPhoto(currentPhoto + 1);
  });

  document.querySelector("#shufflePhoto")?.addEventListener("click", () => {
    stopAutoplay();
    let nextPhoto = currentPhoto;
    while (nextPhoto === currentPhoto && PHOTOS.length > 1) {
      nextPhoto = Math.floor(Math.random() * PHOTOS.length);
    }
    showPhoto(nextPhoto);
    burstHearts(10);
  });

  autoplayButton?.addEventListener("click", toggleAutoplay);
  document.querySelector("#openPhotoModal")?.addEventListener("click", openPhotoModal);

  let touchStart = 0;
  galleryPhoto.addEventListener("touchstart", event => {
    touchStart = event.changedTouches[0].clientX;
  }, { passive: true });

  galleryPhoto.addEventListener("touchend", event => {
    const diff = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(diff) > 44) {
      stopAutoplay();
      showPhoto(currentPhoto + (diff < 0 ? 1 : -1));
    }
  }, { passive: true });

  document.addEventListener("keydown", event => {
    const photoModal = document.querySelector("#photoModal");
    const isPhotoOpen = photoModal?.classList.contains("show");
    if (event.key === "ArrowLeft" && !isPhotoOpen) showPhoto(currentPhoto - 1);
    if (event.key === "ArrowRight" && !isPhotoOpen) showPhoto(currentPhoto + 1);
  });

  showPhoto(0);
}

function openPhotoModal() {
  const modal = document.querySelector("#photoModal");
  const modalPhoto = document.querySelector("#modalPhoto");
  const modalTitle = document.querySelector("#modalPhotoTitle");
  const modalCaption = document.querySelector("#modalPhotoCaption");
  const photo = PHOTOS[currentPhoto];

  if (!modal || !modalPhoto || !photo) return;

  setSmartPhoto(modalPhoto, photo.number);
  if (modalTitle) modalTitle.textContent = photo.title;
  if (modalCaption) modalCaption.textContent = photo.caption;
  openModal(modal);
}

function openModal(modal) {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

function createHeart() {
  if (prefersReducedMotion) return;

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["💖", "💘", "💕", "💗", "💓", "✨"][Math.floor(Math.random() * 6)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${Math.random() * 18 + 16}px`;
  heart.style.animationDuration = `${Math.random() * 3 + 4}s`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7200);
}

function burstHearts(amount = 28) {
  if (prefersReducedMotion) return;

  for (let i = 0; i < amount; i++) {
    setTimeout(createHeart, i * 55);
  }
}

function sparkAt(x, y) {
  if (prefersReducedMotion) return;

  for (let i = 0; i < 12; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = ["✨", "💗", "⭐", "💕"][Math.floor(Math.random() * 4)];
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--x", `${(Math.random() - 0.5) * 180}px`);
    spark.style.setProperty("--y", `${(Math.random() - 0.5) * 180}px`);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function setupFloatingHearts() {
  const holder = document.querySelector(".floating-hearts");
  if (!holder || prefersReducedMotion) return;

  holder.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const heart = document.createElement("span");
    heart.textContent = i % 4 === 0 ? "✨" : "♡";
    heart.style.setProperty("--left", `${Math.random() * 100}%`);
    heart.style.setProperty("--size", `${Math.random() * 18 + 14}px`);
    heart.style.setProperty("--duration", `${Math.random() * 9 + 12}s`);
    heart.style.setProperty("--delay", `${Math.random() * -16}s`);
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    holder.appendChild(heart);
  }
}

function setupNotes() {
  const noteMessage = document.querySelector("#noteMessage");
  const noteCards = document.querySelectorAll(".note-card");
  if (!noteMessage || !noteCards.length) return;

  noteCards.forEach(card => {
    card.addEventListener("click", event => {
      noteCards.forEach(item => item.classList.remove("is-open"));
      card.classList.add("is-open");
      noteMessage.innerHTML = `<strong>${card.dataset.title}</strong><span>${card.dataset.note}</span>`;
      sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
      burstHearts(8);
    });
  });
}

function setupGift() {
  const giftBox = document.querySelector("#giftBox");
  const giftContent = document.querySelector("#giftContent");
  const birthdaySecret = document.querySelector("#birthdaySecret");
  if (!giftBox || !giftContent || !birthdaySecret) return;

  giftBox.addEventListener("click", event => {
    giftBox.classList.add("is-open");
    giftBox.setAttribute("aria-expanded", "true");
    giftContent.classList.add("is-open");
    giftContent.setAttribute("aria-hidden", "false");
    sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
    burstHearts(26);

    clearTimeout(secretTimer);
    secretTimer = setTimeout(() => {
      birthdaySecret.classList.add("is-open");
      birthdaySecret.setAttribute("aria-hidden", "false");
      burstHearts(18);
    }, prefersReducedMotion ? 0 : 1100);
  });
}

function setupInteractions() {
  document.querySelector("#surpriseBtn")?.addEventListener("click", () => burstHearts(36));

  document.querySelectorAll(".quest button").forEach(button => {
    button.addEventListener("click", event => {
      document.querySelectorAll(".quest button").forEach(item => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
      document.querySelector("#questResult").textContent = button.dataset.message;
      sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
      burstHearts(12);
    });
  });

  const loveModal = document.querySelector("#loveModal");
  document.querySelector("#finalBtn")?.addEventListener("click", event => {
    if (loveModal) openModal(loveModal);
    sparkAt(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);
    burstHearts(24);
  });

  document.querySelector("#closeModal")?.addEventListener("click", () => closeModal(loveModal));
  document.querySelector("#closePhotoModal")?.addEventListener("click", () => {
    const photoModal = document.querySelector("#photoModal");
    if (photoModal) closeModal(photoModal);
  });

  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".modal.show").forEach(closeModal);
  });

  document.addEventListener("click", event => {
    if (event.target.closest("button, a, .modal")) return;
    if (Math.random() > 0.72) sparkAt(event.clientX, event.clientY);
  });
}

function setupScrollProgress() {
  const progress = document.querySelector("#scrollProgress");
  const links = [...document.querySelectorAll(".story-nav a")];
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function update() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (progress) progress.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;

    let active = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= 150) active = section;
    });

    links.forEach(link => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${active.id}`);
    });
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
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
  setupFloatingHearts();
  setupNotes();
  setupGift();
  setupInteractions();
  setupScrollProgress();
  revealOnScroll();

  setInterval(updateCounter, 60000);
  if (!prefersReducedMotion) {
    setInterval(createHeart, 2300);
    setTimeout(() => burstHearts(12), 900);
  }
});
