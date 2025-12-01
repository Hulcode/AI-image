const translations = {
  en: {
    // Header
    title: "AI Image Generator",

    // Prompt Area
    promptPlaceholder: "Describe your imagination in detail",

    // Dropdowns
    selectModel: "Select Model",
    imageCount: "Image Count",
    aspectRatio: "Aspect Ratio",

    // Models
    model_sd15: "Stable Diffusion 1.5 (Free)",
    model_sdxl: "Stable Diffusion XL (Free)",
    model_flux: "FLUX Free Version",
    model_anime: "Anime Model (Free)",
    model_realistic: "Realistic Model (Free)",

    // Image Count
    count_1: "1 Image",
    count_2: "2 Images",
    count_3: "3 Images",
    count_4: "4 Images",

    // Aspect Ratios
    ratio_square: "Square (1:1)",
    ratio_landscape: "Landscape (16:9)",
    ratio_portrait: "Portrait (9:16)",

    // Buttons
    generate: "Generate",

    // Status Messages
    generating: "Generating...",
    failed: "Generation failed",
    enterPrompt: "Please enter a prompt!",

    // Random Prompts
    prompts: [
      "A futuristic cyberpunk city at night with neon lights and flying cars",
      "A peaceful Japanese garden with cherry blossoms and a wooden bridge",
      "A powerful warrior standing on a mountain with a glowing sword",
      "A magical forest with glowing mushrooms and floating spirits",
      "A hyper-realistic portrait of an ancient Egyptian queen",
      "A cozy cabin in the snow with smoke drifting from the chimney",
      "A giant dragon sleeping inside a volcanic cave",
      "A sci-fi robot repairing itself in a workshop",
      "A fantasy castle floating above the clouds",
      "A space marine battling aliens on a destroyed planet",
    ],
  },

  ar: {
    // Header
    title: "مولد الصور بالذكاء الاصطناعي",

    // Prompt Area
    promptPlaceholder: "اوصف خيالك بالتفصيل",

    // Dropdowns
    selectModel: "اختر النموذج",
    imageCount: "عدد الصور",
    aspectRatio: "نسبة العرض إلى الارتفاع",

    // Models
    model_sd15: "ستيبل ديفيوجن 1.5 (مجاني)",
    model_sdxl: "ستيبل ديفيوجن XL (مجاني)",
    model_flux: "فلوكس النسخة المجانية",
    model_anime: "نموذج الأنمي (مجاني)",
    model_realistic: "نموذج واقعي (مجاني)",

    // Image Count
    count_1: "صورة واحدة",
    count_2: "صورتان",
    count_3: "3 صور",
    count_4: "4 صور",

    // Aspect Ratios
    ratio_square: "مربع (1:1)",
    ratio_landscape: "أفقي (16:9)",
    ratio_portrait: "عمودي (9:16)",

    // Buttons
    generate: "توليد",

    // Status Messages
    generating: "جاري التوليد...",
    failed: "فشل التوليد",
    enterPrompt: "الرجاء إدخال وصف!",

    // Random Prompts
    prompts: [
      "مدينة سايبربانك مستقبلية في الليل مع أضواء نيون وسيارات طائرة",
      "حديقة يابانية هادئة مع أزهار الكرز وجسر خشبي",
      "محارب قوي يقف على جبل مع سيف متوهج",
      "غابة سحرية مع فطر متوهج وأرواح عائمة",
      "صورة واقعية للغاية لملكة مصرية قديمة",
      "كوخ مريح في الثلج مع دخان يتصاعد من المدخنة",
      "تنين عملاق نائم داخل كهف بركاني",
      "روبوت خيال علمي يصلح نفسه في ورشة عمل",
      "قلعة خيالية تطفو فوق السحاب",
      "مشاة فضاء يقاتلون الكائنات الفضائية على كوكب مدمر",
    ],
  },
};

// Export for use in main.js
window.translations = translations;
