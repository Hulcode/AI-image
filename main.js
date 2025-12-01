// ------------------ UI CLASS ------------------

class Ui {
  constructor() {
    this.themeToggle = document.querySelector(".toggle-theme");
    this.langToggle = document.querySelector(".toggle-lang");
    this.body = document.querySelector("body");
    this.html = document.querySelector("html");
    this.promptBtn = document.querySelector(".prompt-btn");
    this.promptArea = document.querySelector(".prompt-area");
    this.promptForm = document.querySelector(".prompt-form");
    this.modelSelect = document.getElementById("model-select");
    this.countSelect = document.getElementById("count-select");
    this.ratioSelect = document.getElementById("ratio-select");
    this.gridGallery = document.querySelector(".gallery-grid");
  }
}

// ------------------ THEME LOADING ------------------

function localStoragThing() {
  const savedTheme = localStorage.getItem("theme");
  const systemPrefDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  const isDarkTheme = savedTheme === "dark" || (!savedTheme && systemPrefDark);

  const ui = new Ui();
  ui.body.classList.toggle("dark-theme", isDarkTheme);
  ui.themeToggle.querySelector("i").className = isDarkTheme
    ? "fa-solid fa-sun"
    : "fa-solid fa-moon";
}

// ------------------ LANGUAGE LOADING ------------------

function loadLanguage() {
  const savedLang = localStorage.getItem("language") || "en";
  const ui = new Ui();
  ui.html.setAttribute("lang", savedLang);
  ui.html.setAttribute("dir", savedLang === "ar" ? "rtl" : "ltr");
  updateTranslations(savedLang);
}

function updateTranslations(lang) {
  const t = window.translations[lang];

  // Update all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (t[key]) {
      element.textContent = t[key];
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (t[key]) {
      element.placeholder = t[key];
    }
  });
}

// ------------------ MAIN CLASS ------------------

class AiImage {
  constructor() {
    this.ui = new Ui();
    this.currentLang = localStorage.getItem("language") || "en";
    this.eventsSetter();
  }

  eventsSetter() {
    this.ui.themeToggle.onclick = () => this.bodyTheme();
    this.ui.langToggle.onclick = () => this.toggleLanguage();
    this.ui.promptBtn.onclick = () => this.randomPrompt();
    this.ui.promptForm.onsubmit = (e) => this.handleFormSubmit(e);
  }

  // ------------------ THEME ------------------

  bodyTheme() {
    const isDarkTheme = this.ui.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
    this.ui.themeToggle.querySelector("i").className = isDarkTheme
      ? "fa-solid fa-sun"
      : "fa-solid fa-moon";
  }

  // ------------------ LANGUAGE TOGGLE ------------------

  toggleLanguage() {
    this.currentLang = this.currentLang === "en" ? "ar" : "en";
    localStorage.setItem("language", this.currentLang);
    this.ui.html.setAttribute("lang", this.currentLang);
    this.ui.html.setAttribute("dir", this.currentLang === "ar" ? "rtl" : "ltr");
    updateTranslations(this.currentLang);
  }

  // ------------------ GET TRANSLATION ------------------

  t(key) {
    return window.translations[this.currentLang][key] || key;
  }

  // ------------------ RANDOM PROMPT ------------------

  randomPrompt() {
    const prompts = this.t("prompts");
    this.ui.promptArea.value =
      prompts[Math.floor(Math.random() * prompts.length)];
    this.ui.promptArea.focus();
  }

  // ------------------ FORM SUBMIT ------------------

  handleFormSubmit(e) {
    e.preventDefault();

    const selectedModel = this.ui.modelSelect.value;
    const imageCount = Number(this.ui.countSelect.value || 1);
    const aspectRatio = this.ui.ratioSelect.value || "1/1";
    const promptText = this.ui.promptArea.value.trim();

    if (!promptText) {
      alert(this.t("enterPrompt"));
      return;
    }

    this.createImageCards(imageCount, aspectRatio);
    this.generateImage(selectedModel, imageCount, aspectRatio, promptText);
  }

  // ------------------ IMAGE CARDS ------------------

  createImageCards(imageCount, aspectRatio) {
    this.ui.gridGallery.innerHTML = "";
    for (let i = 0; i < imageCount; i++) {
      this.ui.gridGallery.innerHTML += `
        <div class="img-card loading" id="img-card-${i}" style="aspect-ratio:${aspectRatio}">
          <div class="status-container">
            <div class="spinner"></div>
            <i class="fa-solid fa-triangle-exclamation"></i>
            <p class="status-text">${this.t("generating")}</p>
          </div>
        </div>
      `;
    }
  }

  // ------------------ DIMENSIONS ------------------

  getImageDimensions(aspectRatio) {
    const ratioMap = {
      "1/1": { width: 1024, height: 1024 },
      "16/9": { width: 1024, height: 576 },
      "9/16": { width: 576, height: 1024 },
    };
    return ratioMap[aspectRatio] || { width: 1024, height: 1024 };
  }

  // ------------------ MODEL MAPPING ------------------

  getPollinationsModel(modelKey) {
    const modelMap = {
      sd15: "flux",
      sdxl: "flux",
      flux: "flux",
      anime: "flux-anime",
      realistic: "flux-realism",
    };
    return modelMap[modelKey] || "flux";
  }

  // ------------------ UPDATE IMAGE ------------------

  updateImageCard(imgIndex, url, isError = false) {
    const imgCard = document.getElementById(`img-card-${imgIndex}`);
    if (!imgCard) return;

    imgCard.classList.remove("loading");

    if (isError) {
      imgCard.classList.add("error");
      imgCard.querySelector(".status-text").textContent = this.t("failed");
      return;
    }

    imgCard.innerHTML = `
      <img src="${url}" alt="Generated Image" loading="lazy">
      <div class="img-overlay">
        <a href="${url}" class="img-download-btn" download="ai-image-${Date.now()}.png" target="_blank">
          <i class="fa-solid fa-download"></i>
        </a>
      </div>
    `;
  }

  // ------------------ GENERATE IMAGES ------------------

  async generateImage(selectedModel, imageCount, aspectRatio, promptText) {
    const { width, height } = this.getImageDimensions(aspectRatio);
    const model = this.getPollinationsModel(selectedModel);

    for (let i = 0; i < imageCount; i++) {
      const seed = Math.floor(Math.random() * 1000000);
      const encodedPrompt = encodeURIComponent(promptText);

      const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=${model}&nologo=true&enhance=true`;

      this.updateImageCard(i, imageUrl);
    }
  }
}

// ------------------ INIT ------------------

window.onload = () => {
  localStoragThing();
  loadLanguage();
  new AiImage();
};
