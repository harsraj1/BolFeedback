(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const copy = {
    en: {
      greeting: (s) =>
        `Hi! How was your order from ${s}? Tap the mic and tell us.`,
      listen: "Listening… speak naturally.",
      confirm: "Here's what we heard:",
      right: "Looks right",
      again: "Say again",
      edit: "Edit",
      rating: "How many stars out of 5? Tap a star.",
      thanks: (s) => `Thank you! Your feedback reached ${s}.`,
      noise:
        "It's noisy around you. Hold the phone closer to your mouth, or type instead.",
      silence: "We didn't hear anything. Tap the mic and try again.",
      short:
        "Could you say a little more? For example, what was good or what went wrong.",
      uncertain: "We weren't sure we got that right. Please check:",
      typing: "No problem, you can type your feedback.",
      blocked: "Microphone is blocked. You can type your feedback instead.",
      langUnknown: (o) =>
        `We couldn't tell the language. Please say it again, we'll try ${o}.`,
      detected: (l) => `Detected: ${l}`,
      suggest: (l) => `This sounds like ${l}. Switch?`,
      privacy: "Your feedback stays on this device.",
      customer: "Customer",
      seller: "Seller",
      shopLabel: "Your order",
      order: "Order #1042",
      type: "Type your feedback",
      submit: "Continue",
      retry: "Try voice again",
      change: "Change",
      switch: "Switch to",
      stars: "Choose a rating",
      send: "Send feedback",
      saved: "Your feedback has been saved on this device.",
      changeTitle: "Change detected language",
      noFeedback: "No feedback matches these filters.",
      theme: "Theme",
      sentiment: "Sentiment",
      language: "Language",
      all: "All",
      review: "Needs review",
      dashboard: "Your dashboard",
      title: "Customer feedback",
      demo: "Demo data",
      themes: "Themes and sentiment",
      recent: "Recent feedback",
      orders: "Orders sent",
      received: "Feedback received",
      response: "Response rate",
      mix: "Language mix",
      positive: "positive",
      negative: "negative",
      neutral: "neutral",
      general: "General",
      ratingError: "Please choose a star rating.",
      noSpeech:
        "Speech recognition is unavailable. You can type your feedback instead.",
      start: "Start speaking",
      tapMic: "Tap the mic to speak",
      changePrompt: "Choose another language",
      paused: "Recording paused. Resume voice or type your feedback.",
      done: "Done",
      newFeedback: "Give feedback",
    },
    hi: {
      greeting: (s) => `नमस्ते! ${s} से आपका ऑर्डर कैसा रहा? माइक दबाकर बताइए।`,
      listen: "सुन रहे हैं… आराम से बोलिए।",
      confirm: "हमने यह सुना:",
      right: "सही है",
      again: "दोबारा बोलिए",
      edit: "बदलें",
      rating: "5 में से कितने स्टार? टैप कीजिए।",
      thanks: (s) => `धन्यवाद! आपकी राय ${s} तक पहुँच गई।`,
      noise: "आसपास शोर है। फ़ोन को मुँह के पास रखिए या टाइप कीजिए।",
      silence: "कुछ सुनाई नहीं दिया। माइक दबाकर फिर कोशिश कीजिए।",
      short: "थोड़ा और बताइए? जैसे क्या अच्छा लगा या क्या गलत हुआ।",
      uncertain: "हमें पक्का नहीं है कि सही सुना। कृपया देख लीजिए:",
      typing: "कोई बात नहीं, आप टाइप करके बता सकते हैं।",
      blocked: "माइक बंद है। आप टाइप करके भी बता सकते हैं।",
      langUnknown: (o) =>
        `भाषा समझ नहीं आई। दोबारा बोलिए, हम ${o} में सुनेंगे।`,
      detected: (l) => `पहचानी गई भाषा: ${l}`,
      suggest: (l) => `यह ${l} जैसा लग रहा है। बदलें?`,
      privacy: "आपकी राय इसी डिवाइस पर सुरक्षित रहती है।",
      customer: "ग्राहक",
      seller: "दुकानदार",
      shopLabel: "आपका ऑर्डर",
      order: "ऑर्डर #1042",
      type: "अपनी राय लिखिए",
      submit: "आगे बढ़ें",
      retry: "आवाज़ से फिर बताइए",
      change: "बदलें",
      switch: "बदलें:",
      stars: "रेटिंग चुनें",
      send: "राय भेजें",
      saved: "आपकी राय इस डिवाइस पर सुरक्षित हो गई है।",
      changeTitle: "पहचानी गई भाषा बदलें",
      noFeedback: "इन फ़िल्टर में कोई राय नहीं मिली।",
      theme: "थीम",
      sentiment: "भावना",
      language: "भाषा",
      all: "सभी",
      review: "जाँच ज़रूरी",
      dashboard: "आपका डैशबोर्ड",
      title: "ग्राहक की राय",
      demo: "डेमो डेटा",
      themes: "थीम और भावना",
      recent: "हाल की राय",
      orders: "भेजे गए ऑर्डर",
      received: "मिली राय",
      response: "जवाब दर",
      mix: "भाषा का अनुपात",
      positive: "सकारात्मक",
      negative: "नकारात्मक",
      neutral: "तटस्थ",
      general: "सामान्य",
      ratingError: "कृपया स्टार रेटिंग चुनें।",
      noSpeech: "आवाज़ पहचान उपलब्ध नहीं है। आप अपनी राय लिख सकते हैं।",
      start: "बोलना शुरू करें",
      tapMic: "बोलने के लिए माइक दबाएँ",
      changePrompt: "दूसरी भाषा चुनें",
      paused: "रिकॉर्डिंग रुक गई है। आवाज़ से फिर बताइए या अपनी राय लिखिए।",
      done: "हो गया",
      newFeedback: "राय दें",
    },
  };
  const langs = {
    Hindi: ["Hindi", "हिन्दी"],
    English: ["English", "अंग्रेज़ी"],
    Hinglish: ["Hinglish", "हिंग्लिश"],
  };
  const romanHi = new Set(
    "hai hain tha thi the nahi bahut badiya accha achha aur lekin par magar mithai kharab der bhaiya ji kya mast saman paise jaldi ganda tuta".split(
      " ",
    ),
  );
  const devaEnglish = new Set(
    "डिलीवरी क्वालिटी सर्विस प्रोडक्ट पैकिंग ऑर्डर फ्रेश लेट".split(" "),
  );
  const themeTerms = {
    Delivery: [
      "delivery",
      "deliver",
      "late",
      "time",
      "der",
      "देर",
      "डिलीवरी",
      "jaldi",
      "जल्दी",
    ],
    Quality: [
      "quality",
      "kharab",
      "खराब",
      "tuta",
      "टूटा",
      "broken",
      "damaged",
      "fresh",
      "ताज़ा",
    ],
    "Taste/Product": [
      "taste",
      "swad",
      "स्वाद",
      "mithai",
      "मिठाई",
      "khana",
      "खाना",
      "product",
      "saman",
      "सामान",
    ],
    Price: [
      "price",
      "rate",
      "mehenga",
      "महँगा",
      "sasta",
      "सस्ता",
      "paise",
      "पैसे",
      "costly",
    ],
    "Staff/Support": [
      "staff",
      "service",
      "behaviour",
      "rude",
      "helpful",
      "bhaiya",
      "भैया",
      "support",
    ],
    Packaging: ["packing", "packaging", "dabba", "डिब्बा"],
  };
  const positiveWords = [
    "good",
    "great",
    "best",
    "badiya",
    "बढ़िया",
    "accha",
    "अच्छा",
    "mast",
    "perfect",
    "tasty",
    "fast",
  ];
  const negativeWords = [
    "bad",
    "late",
    "der",
    "deri",
    "\u0926\u0947\u0930",
    "\u0926\u0947\u0930\u0940",
    "slow",
    "kharab",
    "खराब",
    "ganda",
    "गंदा",
    "mehenga",
    "महँगा",
    "rude",
    "broken",
    "tuta",
    "टूटा",
  ];
  const seed = [
    ["डिलीवरी देर से आई लेकिन मिठाई बहुत बढ़िया थी", 4, "Hindi"],
    ["मिठाई का स्वाद अच्छा था और पैकिंग भी अच्छी थी", 5, "Hindi"],
    ["दुकान का सामान बहुत ताज़ा था", 5, "Hindi"],
    ["कीमत थोड़ी महँगी थी लेकिन सेवा अच्छी थी", 3, "Hindi"],
    ["भैया का व्यवहार अच्छा था, सामान भी बढ़िया", 5, "Hindi"],
    ["Delivery late thi but mithai bahut badiya thi", 4, "Hinglish"],
    ["Taste mast tha lekin packing kharab thi", 3, "Hinglish"],
    ["Bhaiya helpful the aur delivery fast thi", 5, "Hinglish"],
    ["Price mehenga tha par product fresh tha", 2, "Hinglish"],
    ["The delivery was late but the sweets were great", 4, "English"],
    ["Great taste and helpful staff", 5, "English"],
    ["The packaging was bad and the price was costly", 2, "English"],
  ];
  const safeStore = {
    memory: null,
    read() {
      try {
        return JSON.parse(localStorage.getItem("bolfeedback-data")) || null;
      } catch (_) {
        return this.memory;
      }
    },
    write(v) {
      this.memory = v;
      try {
        localStorage.setItem("bolfeedback-data", JSON.stringify(v));
      } catch (_) {}
    },
  };
  const app = {
    view: "customer",
    ui: "hi",
    uiOverride: false,
    chosen: "auto",
    detected: "Hindi",
    script: "Devanagari",
    confidence: 1,
    recognitionConfidence: 1,
    transcript: "",
    alternatives: [],
    rating: 0,
    needsReview: false,
    attempt: 0,
    failures: 0,
    stage: "welcome",
    muted: false,
    records: [],
    filter: { theme: "all", sentiment: "all", language: "all", review: false },
    changed: false,
  };
  function detected(text) {
    const words = text.match(/[\p{L}]+/gu) || [];
    if (!words.length)
      return { label: "Hindi", share: 1, script: "Devanagari" };
    let hi = 0;
    for (const w0 of words) {
      const w = w0.toLowerCase();
      if (/[\u0900-\u097f]/u.test(w)) {
        if (!devaEnglish.has(w)) hi++;
      } else if (romanHi.has(w)) hi++;
    }
    const share = hi / words.length;
    const label =
      share >= 0.8 ? "Hindi" : share <= 0.2 ? "English" : "Hinglish";
    const hasD = /[\u0900-\u097f]/u.test(text),
      hasR = /[A-Za-z]/.test(text);
    return {
      label,
      share,
      script: hasD && hasR ? "Mixed" : hasD ? "Devanagari" : "Roman",
    };
  }
  function clauseLang(text) {
    return detected(text).label;
  }
  function analyze(text, rating) {
    const clauses = text
      .split(/\b(?:but|lekin|par|magar|and|aur)\b|लेकिन|पर|मगर|और|[,،]/giu)
      .map((x) => x.trim())
      .filter(Boolean);
    const tags = [];
    for (const clause of clauses) {
      const low = clause.toLowerCase();
      let theme =
        Object.entries(themeTerms).find(([, terms]) =>
          terms.some((t) => low.includes(t)),
        )?.[0] || "General";
      let pos = positiveWords.some((w) => low.includes(w)),
        neg = negativeWords.some((w) => low.includes(w));
      const toks = low.split(/[^\p{L}]+/u).filter(Boolean);
      for (let i = 1; i < toks.length; i++)
        if (["nahi", "नहीं", "not", "no", "na"].includes(toks[i - 1])) {
          if (positiveWords.includes(toks[i])) ((pos = false), (neg = true));
          else if (negativeWords.includes(toks[i]))
            ((neg = false), (pos = true));
        }
      let sentiment =
        pos && neg
          ? "neutral"
          : pos
            ? "positive"
            : neg
              ? "negative"
              : theme === "General"
                ? rating >= 4
                  ? "positive"
                  : rating <= 2
                    ? "negative"
                    : "neutral"
                : "neutral";
      tags.push({ theme, sentiment, language: clauseLang(clause), clause });
    }
    return tags.length
      ? tags
      : [
          {
            theme: "General",
            sentiment:
              rating >= 4 ? "positive" : rating <= 2 ? "negative" : "neutral",
            language: clauseLang(text),
            clause: text,
          },
        ];
  }
  function words(text) {
    return text.match(/[\p{L}\p{N}]+/gu) || [];
  }
  function seedRecord([text, rating, language], i) {
    const d = detected(text);
    return {
      id: `demo-${i}`,
      shop: "Sharma Sweets",
      timestamp: Date.now() - (i + 1) * 3600000,
      language_chosen: "auto",
      detected_language: language,
      script: d.script,
      language_confidence: Math.max(d.share, 1 - d.share),
      transcript: text,
      rating,
      themes: analyze(text, rating),
      needs_review: false,
      demo: true,
    };
  }
  const stored = safeStore.read();
  app.records = Array.isArray(stored?.records)
    ? stored.records.map((record) => {
        const transcript = String(record.transcript || "");
        const rating = Math.max(1, Math.min(5, Number(record.rating) || 3));
        const language = detected(transcript);
        return {
          ...record,
          transcript,
          rating,
          detected_language: ["Hindi", "English", "Hinglish"].includes(
            record.detected_language,
          )
            ? record.detected_language
            : language.label,
          script: language.script,
          language_confidence: Math.max(language.share, 1 - language.share),
          themes: analyze(transcript, rating),
          needs_review: Boolean(record.needs_review),
        };
      })
    : seed.map(seedRecord);
  function save() {
    safeStore.write({ records: app.records });
  }
  const t = (key, ...args) => {
    const v = copy[app.ui][key] ?? copy.en[key] ?? key;
    return typeof v === "function" ? v(...args) : v;
  };
  let speakerPromise = Promise.resolve(),
    retryPromptToken = 0,
    pendingLanguageAttempt = 0;
  async function speak(text, lang) {
    let micStopped = Promise.resolve();
    if (recognitionActive) {
      app.stage = "speaking";
      micStopped = new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(stopFallback);
          recognitionStopWaiter = null;
          resolve();
        };
        recognitionStopWaiter = finish;
        const stopFallback = setTimeout(finish, 700);
      });
      try {
        recognition?.abort();
      } catch (_) {}
      cleanupAudio();
    }
    await micStopped;
    if (app.muted || !window.speechSynthesis) {
      speakerPromise = Promise.resolve();
      return speakerPromise;
    }
    speakerPromise = new Promise((resolve) => {
      let settled = false;
      let fallback;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(fallback);
        resolve();
      };
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang || (app.ui === "hi" ? "hi-IN" : "en-IN");
        u.rate = 0.94;
        u.onend = finish;
        u.onerror = finish;
        fallback = setTimeout(
          finish,
          Math.max(2500, Math.min(8000, text.length * 100)),
        );
        speechSynthesis.speak(u);
      } catch (_) {
        resolve();
      }
    });
    return speakerPromise;
  }
  function prompt(text, voice = true, lang) {
    $("#prompt").textContent = text;
    return voice ? speak(text, lang) : Promise.resolve();
  }
  function retryInOtherLanguage(nextAttempt) {
    pendingLanguageAttempt = nextAttempt;
    const token = ++retryPromptToken;
    const other = recognition.lang === "hi-IN" ? "English" : "Hindi";
    const otherText =
      app.ui === "hi" ? (other === "English" ? "अंग्रेज़ी" : "हिन्दी") : other;
    app.stage = "language-prompt";
    cleanupAudio();
    prompt(
      t("langUnknown", otherText),
      true,
      app.ui === "hi" ? "hi-IN" : "en-IN",
    ).then(() => {
      if (token === retryPromptToken && app.stage === "language-prompt")
        startRecognition(nextAttempt);
    });
  }
  function progress(step) {
    const p = $("#progress");
    p.innerHTML = Array.from(
      { length: 4 },
      (_, i) =>
        `<span class="${i < step ? "done" : ""} ${i === step ? "current" : ""}"></span>`,
    ).join("");
    p.setAttribute("aria-label", `Step ${step + 1} of 4`);
  }
  function renderPausedCustomer() {
    app.stage = "paused-listening";
    progress(0);
    prompt(t("paused"), false);
    $("#flow-content").innerHTML =
      '<div class="notice">' +
      escapeHtml(t("paused")) +
      '</div><textarea class="transcript" id="paused-draft" aria-label="' +
      escapeHtml(t("type")) +
      '">' +
      escapeHtml(app.pausedDraft || "") +
      '</textarea><div class="button-row"><button class="secondary" id="resume-voice">' +
      t("retry") +
      '</button><button class="primary" id="submit-paused">' +
      t("submit") +
      "</button></div>";
    $("#resume-voice").onclick = () => {
      app.transcript = $("#paused-draft").value.trim();
      startRecognition(app.pausedAttempt || 0);
    };
    $("#submit-paused").onclick = () => {
      const text = $("#paused-draft").value.trim();
      if (words(text).length < 3) {
        app.stage = "typing";
        fail("short", text);
        return;
      }
      app.transcript = text;
      app.recognitionConfidence = 1;
      app.confidence = 1;
      derive();
      renderConfirm();
    };
  }
  function setView(v) {
    const previous = app.view;
    if (previous === v) return;
    if (previous === "customer" && v === "seller") {
      const wasCapturing =
        app.stage === "listening" ||
        app.stage === "language-prompt" ||
        (app.stage === "speaking" && $("#interim"));
      if (wasCapturing) {
        app.pausedDraft =
          $("#interim")?.textContent?.trim() || app.transcript || "";
        app.pausedAttempt = app.attempt;
        app.stage = "paused-listening";
        retryPromptToken++;
        clearTimeout(stopTimer);
        clearTimeout(silenceTimer);
        clearTimeout(maxTimer);
        recognitionActive = false;
        try {
          recognition?.abort();
        } catch (_) {}
        cleanupAudio();
      }
      if (window.speechSynthesis) speechSynthesis.cancel();
    }
    app.view = v;
    $("#customer-view").classList.toggle("hidden", v !== "customer");
    $("#seller-view").classList.toggle("hidden", v !== "seller");
    $$(".view-tab").forEach((x) => {
      const active = x.dataset.view === v;
      x.classList.toggle("active", active);
      x.setAttribute("aria-pressed", String(active));
    });
    $("#customer-tab").textContent = t("customer");
    $("#seller-tab").textContent = t("seller");
    if (v === "seller") renderSeller();
    else translateApp();
  }
  function renderWelcome() {
    app.stage = "welcome";
    progress(0);
    $("#shop-label").textContent = t("shopLabel");
    $("#order-kicker").textContent = t("order");
    $("#privacy-note").textContent = t("privacy");
    prompt(t("greeting", $("#shop-name").value || "Sharma Sweets"));
    $("#flow-content").innerHTML =
      `<div class="language-chips" role="group" aria-label="Recognition language"><button class="chip-button ${app.chosen === "auto" ? "selected" : ""}" data-lang="auto">Auto</button><button class="chip-button ${app.chosen === "hindi" ? "selected" : ""}" data-lang="hindi">हिन्दी / Hinglish</button><button class="chip-button ${app.chosen === "english" ? "selected" : ""}" data-lang="english">English</button></div><button class="mic-button" id="start-mic" aria-label="${t("start")}">🎙</button><p class="mic-hint">${t("tapMic")}</p>`;
    $$("[data-lang]").forEach(
      (b) =>
        (b.onclick = () => {
          app.chosen = b.dataset.lang;
          app.attempt = 0;
          $$("[data-lang]").forEach((c) =>
            c.classList.toggle("selected", c === b),
          );
        }),
    );
    $("#start-mic").onclick = () => startRecognition(0);
  }
  function showTyped(msg, initial = "") {
    app.typingMessageKey =
      Object.keys(copy[app.ui]).find(
        (k) => typeof copy[app.ui][k] === "string" && copy[app.ui][k] === msg,
      ) || "typing";
    app.stage = "typing";
    progress(0);
    prompt(msg || t("typing"), true);
    $("#flow-content").innerHTML =
      `<textarea class="transcript" id="typed-input" placeholder="${t("type")}" aria-label="${t("type")}">${escapeHtml(initial)}</textarea><div class="button-row"><button class="primary full" id="typed-next">${t("submit")}</button></div>`;
    $("#typed-next").onclick = () => {
      const text = $("#typed-input").value.trim();
      if (words(text).length < 3) return fail("short", text);
      app.transcript = text;
      app.confidence = 1;
      app.recognitionConfidence = 1;
      derive();
      renderConfirm();
    };
  }
  function escapeHtml(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  let recognition = null,
    recognitionActive = false,
    recognitionStopWaiter = null,
    stream = null,
    audioGeneration = 0,
    audioCtx = null,
    raf = null,
    highSince = 0,
    lastSpeech = 0,
    stopTimer = null,
    silenceTimer = null,
    maxTimer = null,
    attemptConf = 0,
    preferredAuto = "hi-IN",
    bestAutoConfidence = -1;
  async function startRecognition(which) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showTyped(t("blocked"));
      return;
    }
    app.attempt = which;
    app.stage = "listening";
    if (window.speechSynthesis) {
      const wasSpeaking = speechSynthesis.speaking || speechSynthesis.pending;
      speechSynthesis.cancel();
      if (wasSpeaking) {
        await Promise.race([
          speakerPromise,
          new Promise((resolve) => setTimeout(resolve, 800)),
        ]);
        await new Promise((resolve) => setTimeout(resolve, 120));
      }
    }
    if (app.stage !== "listening" || app.view !== "customer") return;
    clearTimeout(stopTimer);
    clearTimeout(silenceTimer);
    clearTimeout(maxTimer);
    progress(0);
    app.transcript = "";
    app.alternatives = [];
    lastSpeech = Date.now();
    highSince = 0;
    attemptConf = 0;
    $("#flow-content").innerHTML =
      `<button class="mic-button listening" aria-label="Listening">🎙</button><div class="waveform" id="waveform">${"<i></i>".repeat(21)}</div><p class="interim" id="interim"></p><p class="live-label">${t("listen")}</p><button class="inline-link" id="stop-listening">${app.ui === "hi" ? "रोकें" : "Stop"}</button>`;
    try {
      recognition = new SR();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 3;
      recognition.lang =
        app.chosen === "english"
          ? "en-IN"
          : app.chosen === "hindi"
            ? "hi-IN"
            : which === 1
              ? preferredAuto === "hi-IN"
                ? "en-IN"
                : "hi-IN"
              : preferredAuto;
      recognition.onresult = (e) => {
        let final = "";
        let inter = "";
        const al = [];
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (i === e.resultIndex) {
            attemptConf = r[0]?.confidence || 0;
            for (let j = 1; j < Math.min(3, r.length); j++)
              if (r[j]?.transcript) al.push(r[j].transcript);
          }
          if (r.isFinal) final += r[0].transcript;
          else inter += r[0].transcript;
        }
        if (final || inter) {
          lastSpeech = Date.now();
          clearTimeout(silenceTimer);
          silenceTimer = setTimeout(() => {
            if (app.stage === "listening" && Date.now() - lastSpeech >= 5000)
              safeStop();
          }, 5000);
        }
        $("#interim").textContent = final || inter;
        if (final) {
          app.transcript = final.trim();
          app.recognitionConfidence = attemptConf;
          app.alternatives = al;
          clearTimeout(stopTimer);
          stopTimer = setTimeout(() => safeStop(), 2000);
        }
      };
      recognition.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          safeStop();
          showTyped(t("blocked"));
        } else if (e.error === "network") {
          safeStop();
          showTyped(t("noSpeech"));
        }
      };
      recognition.onend = () => {
        recognitionActive = false;
        recognitionStopWaiter?.();
        recognitionStopWaiter = null;
        if (app.stage !== "listening") return;
        clearTimeout(stopTimer);
        clearTimeout(silenceTimer);
        clearTimeout(maxTimer);
        cleanupAudio();
        const tx = app.transcript.trim();
        if (!tx) {
          const noisy = highSince && Date.now() - highSince > 3000;
          if (noisy) {
            fail("noise");
            return;
          }
          if (app.chosen === "auto" && app.attempt < 2) {
            retryInOtherLanguage(app.attempt + 1);
            return;
          }
          fail(app.chosen === "auto" ? "unknown" : "silence");
          return;
        }
        const d = detected(tx);
        app.detected = d.label;
        app.script = d.script;
        app.languageConfidence = Math.max(d.share, 1 - d.share);
        app.confidence = app.recognitionConfidence;
        if (app.chosen === "auto" && app.confidence > bestAutoConfidence) {
          bestAutoConfidence = app.confidence;
          preferredAuto = recognition.lang;
        }
        if (words(tx).length < 3) {
          fail("short", tx);
          return;
        }
        derive();
        renderConfirm();
      };
      prompt(t("listen"), false);
      lastSpeech = Date.now();
      recognition.start();
      recognitionActive = true;
      $("#stop-listening").onclick = () => safeStop();
      startAudio();
      silenceTimer = setTimeout(() => {
        if (app.stage === "listening" && Date.now() - lastSpeech >= 5000)
          safeStop();
      }, 5000);
      maxTimer = setTimeout(() => {
        if (app.stage === "listening") safeStop();
      }, 15000);
    } catch (e) {
      showTyped(t("blocked"));
    }
  }
  function safeStop() {
    try {
      recognition?.stop();
    } catch (_) {
      cleanupAudio();
    }
  }
  async function startAudio() {
    const request = ++audioGeneration;
    let acquired;
    try {
      acquired = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (request !== audioGeneration || app.stage !== "listening") {
        acquired.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = acquired;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(stream),
        an = audioCtx.createAnalyser();
      an.fftSize = 256;
      src.connect(an);
      const data = new Uint8Array(an.frequencyBinCount);
      const tick = () => {
        if (!audioCtx || request !== audioGeneration) return;
        an.getByteTimeDomainData(data);
        let sum = 0;
        for (const x of data) {
          const z = (x - 128) / 128;
          sum += z * z;
        }
        const level = Math.min(1, Math.sqrt(sum / data.length) * 3);
        if (level > 0.6) {
          if (!highSince) highSince = Date.now();
          if (Date.now() - highSince > 3000 && app.stage === "listening") {
            safeStop();
            return;
          }
        } else highSince = 0;
        const bars = $$("#waveform i");
        bars.forEach(
          (b, i) =>
            (b.style.height = `${8 + Math.abs(Math.sin(Date.now() / 120 + i * 0.8)) * level * 39}px`),
        );
        raf = requestAnimationFrame(tick);
      };
      tick();
    } catch (_) {
      if (acquired) acquired.getTracks().forEach((track) => track.stop());
      if (request === audioGeneration) cleanupAudio();
    }
  }
  function cleanupAudio() {
    audioGeneration++;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (stream) {
      stream.getTracks().forEach((x) => x.stop());
      stream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }
  function fail(kind, text = "") {
    const fromVoice = app.stage === "listening";
    app.failures++;
    app.failureKind = kind;
    const msg = t(kind);
    if (kind === "short" && !fromVoice) {
      prompt(msg);
      showTyped(msg, text);
      return;
    }
    if (
      kind === "noise" ||
      kind === "silence" ||
      kind === "unknown" ||
      kind === "short"
    ) {
      if (app.failures >= 2) {
        showTyped(t("typing"));
        return;
      }
      app.stage = "failure";
      prompt(msg);
      $("#flow-content").innerHTML =
        `<div class="notice error">${escapeHtml(msg)}</div>${kind === "noise" || kind === "short" ? `<button class="secondary full" id="type-now">${t("type")}</button>` : ""}<button class="primary full" id="retry-now">${t("retry")}</button>`;
      $("#retry-now").onclick = () => startRecognition(0);
      $("#type-now")?.addEventListener("click", () => showTyped(msg, text));
      return;
    }
    showTyped(msg);
  }
  function derive() {
    const d = detected(app.transcript);
    app.detected = d.label;
    app.script = d.script;
    app.languageShare = d.share;
    app.languageConfidence = Math.max(d.share, 1 - d.share);
    if (!app.uiOverride) app.ui = d.label === "English" ? "en" : "hi";
    syncLanguageToggle();
    app.clauseTags = analyze(app.transcript, app.rating);
    app.needsReview = app.recognitionConfidence < 0.6;
  }
  function renderConfirm() {
    app.stage = "confirm";
    progress(1);
    prompt(t("confirm"));
    const d = langs[app.detected];
    let mismatch = "";
    if (
      app.chosen === "english" &&
      app.detected !== "English" &&
      Math.max(app.languageShare, 1 - app.languageShare) >= 0.7
    )
      mismatch = `<div class="notice">${escapeHtml(t("suggest", app.ui === "hi" ? d[1] : d[0]))}<button class="inline-link" id="switch-lang">${t("switch")} ${app.ui === "hi" ? "हिन्दी" : "Hindi"}</button></div>`;
    if (
      app.chosen === "hindi" &&
      app.detected === "English" &&
      Math.max(app.languageShare, 1 - app.languageShare) >= 0.7
    )
      mismatch = `<div class="notice">${escapeHtml(t("suggest", app.ui === "hi" ? "अंग्रेज़ी" : "English"))}<button class="inline-link" id="switch-lang">${t("switch")} ${app.ui === "hi" ? "अंग्रेज़ी" : "English"}</button></div>`;
    $("#flow-content").innerHTML =
      `${app.confidence < 0.6 ? `<div class="notice">${t("uncertain")}</div>` : ""}${mismatch}<textarea class="transcript" id="confirm-text" aria-label="${t("confirm")}">${escapeHtml(app.transcript)}</textarea><div class="detected">${t("detected", app.ui === "hi" ? d[1] : d[0])} <button class="inline-link" id="change-detected">${t("change")}</button></div>${
        app.alternatives.length
          ? `<div class="alt-chips">${app.alternatives
              .slice(0, 2)
              .map(
                (a, i) =>
                  `<button class="alt-chip" data-alt="${i}">${escapeHtml(a)}</button>`,
              )
              .join("")}</div>`
          : ""
      }<div class="button-row"><button class="primary" id="looks-right">${t("right")}</button><button class="secondary" id="say-again">${t("again")}</button><button class="secondary" id="edit-text">${t("edit")}</button></div>`;
    $("#confirm-text").oninput = () => {
      app.changed = true;
      app.needsReview = false;
    };
    $("#edit-text").onclick = () => $("#confirm-text").focus();
    $("#looks-right").onclick = () => {
      app.transcript = $("#confirm-text").value.trim();
      if (words(app.transcript).length < 3) {
        fail("short", app.transcript);
        return;
      }
      derive();
      renderRating();
    };
    $("#say-again").onclick = () => startRecognition(0);
    $("#change-detected").onclick = chooseDetected;
    $("#switch-lang")?.addEventListener("click", () => {
      app.chosen = app.detected === "English" ? "english" : "hindi";
      if (!app.uiOverride) app.ui = app.chosen === "english" ? "en" : "hi";
      startRecognition(0);
    });
    $$("[data-alt]").forEach(
      (b) =>
        (b.onclick = () => {
          $("#confirm-text").value = app.alternatives[Number(b.dataset.alt)];
          app.changed = true;
          app.needsReview = false;
        }),
    );
  }
  function chooseDetected() {
    const labels = ["Hindi", "English", "Hinglish"];
    const vals = labels
      .map(
        (l) =>
          `<button class="chip-button" data-pick="${l}">${app.ui === "hi" ? langs[l][1] : langs[l][0]}</button>`,
      )
      .join("");
    $("#flow-content").insertAdjacentHTML(
      "afterbegin",
      `<div class="notice">${t("changeTitle")}</div><div class="language-chips">${vals}</div>`,
    );
    $$("[data-pick]").forEach(
      (b) =>
        (b.onclick = () => {
          app.chosen = b.dataset.pick === "English" ? "english" : "hindi";
          if (!app.uiOverride)
            app.ui = b.dataset.pick === "English" ? "en" : "hi";
          startRecognition(0);
        }),
    );
  }
  function renderRating() {
    app.stage = "rating";
    progress(2);
    const speech =
      t("thanks", $("#shop-name").value || "Sharma Sweets") + " " + t("rating");
    prompt(speech);
    $("#flow-content").innerHTML =
      `<div class="stars" role="group" aria-label="${t("stars")}">${[1, 2, 3, 4, 5].map((n) => `<button class="star ${n <= app.rating ? "selected" : ""}" data-star="${n}" aria-label="${n} stars">★</button>`).join("")}</div><p class="subtle" id="rating-hint">${t("stars")}</p><button class="primary full" id="save-feedback">${t("send")}</button>`;
    $$("[data-star]").forEach(
      (b) =>
        (b.onclick = () => {
          app.rating = Number(b.dataset.star);
          $$("[data-star]").forEach((s) =>
            s.classList.toggle(
              "selected",
              Number(s.dataset.star) <= app.rating,
            ),
          );
        }),
    );
    $("#save-feedback").onclick = () => {
      if (!app.rating) {
        $("#rating-hint").textContent = t("ratingError");
        return;
      }
      saveRecord();
    };
  }
  function saveRecord() {
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      shop: $("#shop-name").value || "Sharma Sweets",
      timestamp: Date.now(),
      language_chosen: app.chosen,
      detected_language: app.detected,
      script: app.script,
      language_confidence: app.languageConfidence ?? 1,
      transcript: app.transcript,
      rating: app.rating,
      themes: analyze(app.transcript, app.rating),
      needs_review: app.needsReview,
    };
    app.records.unshift(item);
    save();
    app.stage = "done";
    progress(3);
    prompt(t("thanks", item.shop), false);
    $("#flow-content").innerHTML =
      `<div class="summary"><p><strong>${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}</strong></p><p>${t("detected", app.ui === "hi" ? langs[item.detected_language][1] : langs[item.detected_language][0])}</p><div class="theme-chips">${item.themes.map((tag) => `<span class="theme-chip ${tag.sentiment === "negative" ? "neg" : tag.sentiment === "neutral" ? "neu" : ""}">${tag.theme}: ${tag.sentiment}</span>`).join("")}</div></div><div class="notice">${t("saved")}</div><button class="primary full" id="new-feedback">${t("newFeedback")}</button>`;
    $("#new-feedback").onclick = () => {
      app.failures = 0;
      app.rating = 0;
      app.changed = false;
      renderWelcome();
    };
  }
  function renderSeller() {
    const records = [...app.records].sort((a, b) => b.timestamp - a.timestamp),
      langsCount = { Hindi: 0, English: 0, Hinglish: 0 };
    records.forEach(
      (r) =>
        (langsCount[r.detected_language] =
          (langsCount[r.detected_language] || 0) + 1),
    );
    const total = records.length;
    const pct = (x) => (total ? Math.round((x / total) * 100) : 0);
    const ordersSent = 100;
    const feedbackReceived = records.length;
    $("#seller-eyebrow").textContent = t("dashboard");
    $("#seller-title").textContent = t("title");
    $("#demo-label").textContent = t("demo");
    $("#themes-title").textContent = t("themes");
    $("#feedback-title").textContent = t("recent");
    $("#stats-grid").innerHTML = [
      [t("orders"), String(ordersSent), t("demo")],
      [t("received"), String(feedbackReceived), t("demo")],
      [
        t("response"),
        `${Math.round((feedbackReceived / ordersSent) * 100)}%`,
        t("orders"),
      ],
      [
        t("mix"),
        `${pct(langsCount.Hindi)}% / ${pct(langsCount.English)}% / ${pct(langsCount.Hinglish)}%`,
        "Hindi / English / Hinglish",
      ],
    ]
      .map(
        ([a, b, c]) =>
          `<div class="stat-card"><div class="stat-label">${a}</div><div class="stat-value">${b}</div><div class="stat-detail">${c}</div></div>`,
      )
      .join("");
    const counts = {};
    records.forEach((r) =>
      r.themes.forEach((x) => {
        counts[x.theme] ??= { positive: 0, negative: 0, neutral: 0 };
        counts[x.theme][x.sentiment]++;
      }),
    );
    $("#theme-bars").innerHTML =
      Object.entries(counts)
        .map(
          ([name, c]) =>
            `<div class="theme-row"><span class="theme-name">${name}</span><span class="theme-counts"><span class="positive">+${c.positive}</span><span class="negative">−${c.negative}</span><span class="neutral">~${c.neutral}</span></span></div>`,
        )
        .join("") || `<p class="subtle">—</p>`;
    const themes = ["all", ...Object.keys(themeTerms), "General"];
    const option = (a, label) =>
      `<option value="${a}" ${app.filter[label] === a ? "selected" : ""}>${a === "all" ? t("all") : a}</option>`;
    $("#filters").innerHTML =
      `<select id="filter-theme" aria-label="${t("theme")}">${themes.map((a) => option(a, "theme")).join("")}</select><select id="filter-sentiment" aria-label="${t("sentiment")}">${["all", "positive", "negative", "neutral"].map((a) => `<option value="${a}" ${app.filter.sentiment === a ? "selected" : ""}>${a === "all" ? t("all") : t(a)}</option>`).join("")}</select><select id="filter-language" aria-label="${t("language")}">${["all", "Hindi", "English", "Hinglish"].map((a) => `<option value="${a}" ${app.filter.language === a ? "selected" : ""}>${a === "all" ? t("all") : app.ui === "hi" && langs[a] ? langs[a][1] : a}</option>`).join("")}</select><label class="review-filter"><input type="checkbox" id="filter-review" ${app.filter.review ? "checked" : ""}>${t("review")}</label>`;
    ["theme", "sentiment", "language"].forEach(
      (k) =>
        ($("#filter-" + k).onchange = (e) => {
          app.filter[k] = e.target.value;
          renderSeller();
        }),
    );
    $("#filter-review").onchange = (e) => {
      app.filter.review = e.target.checked;
      renderSeller();
    };
    const filtered = records.filter(
      (r) =>
        (app.filter.language === "all" ||
          r.detected_language === app.filter.language) &&
        (!app.filter.review || r.needs_review) &&
        r.themes.some(
          (x) =>
            (app.filter.theme === "all" || x.theme === app.filter.theme) &&
            (app.filter.sentiment === "all" ||
              x.sentiment === app.filter.sentiment),
        ),
    );
    $("#feedback-count").textContent = filtered.length;
    $("#feedback-list").innerHTML = filtered.length
      ? filtered
          .map(
            (r) =>
              `<article class="feedback-card"><div class="feedback-meta"><span class="language-badge">${app.ui === "hi" ? langs[r.detected_language]?.[1] || r.detected_language : r.detected_language}</span><span class="rating">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span></div><p class="feedback-text">${escapeHtml(r.transcript)}</p><div class="theme-chips">${r.themes.map((x) => `<span class="theme-chip ${x.sentiment === "negative" ? "neg" : x.sentiment === "neutral" ? "neu" : ""}">${x.theme}: ${t(x.sentiment)}</span>`).join("")}${r.needs_review ? `<span class="review-badge">${t("review")}</span>` : ""}</div></article>`,
          )
          .join("")
      : `<div class="empty-state">${t("noFeedback")}</div>`;
  }
  function syncLanguageToggle() {
    const isHi = app.ui === "hi";
    document.documentElement.lang = isHi ? "hi" : "en";
    $("#ui-toggle").setAttribute(
      "aria-label",
      isHi ? "Change interface language" : "भाषा बदलें",
    );
    $("#ui-toggle").setAttribute("aria-pressed", String(!isHi));
    $("#ui-toggle").title = isHi
      ? "Switch interface to English"
      : "इंटरफ़ेस हिन्दी में बदलें";
    $("#ui-toggle").innerHTML = isHi
      ? "<strong>हिन्दी</strong> <span>|</span> EN"
      : "हिन्दी <span>|</span> <strong>EN</strong>";
  }
  function translateApp() {
    const isHi = app.ui === "hi";
    document.documentElement.lang = isHi ? "hi" : "en";
    $("#ui-toggle").setAttribute(
      "aria-label",
      isHi ? "Change interface language" : "भाषा बदलें",
    );
    $("#ui-toggle").setAttribute("aria-pressed", String(!isHi));
    $("#ui-toggle").title = isHi
      ? "Switch interface to English"
      : "इंटरफ़ेस हिन्दी में बदलें";
    $("#ui-toggle").innerHTML = isHi
      ? "<strong>हिन्दी</strong> <span>|</span> EN"
      : "हिन्दी <span>|</span> <strong>EN</strong>";
    $("#customer-tab").textContent = t("customer");
    $("#seller-tab").textContent = t("seller");
    if (app.view === "seller") {
      renderSeller();
      return;
    }
    if (app.stage === "welcome") {
      renderWelcome();
      return;
    }
    if (app.stage === "paused-listening") {
      renderPausedCustomer();
      return;
    }
    if (app.stage === "listening" || app.stage === "speaking") {
      prompt(t("listen"), false);
      const live = $(".live-label"),
        stop = $("#stop-listening");
      if (live) live.textContent = t("listen");
      if (stop) stop.textContent = isHi ? "रोकें" : "Stop";
      return;
    }
    if (app.stage === "language-prompt") {
      retryInOtherLanguage(pendingLanguageAttempt);
      return;
    }
    if (app.stage === "confirm") {
      const input = $("#confirm-text");
      if (input) app.transcript = input.value;
      renderConfirm();
      return;
    }
    if (app.stage === "rating") {
      renderRating();
      return;
    }
    if (app.stage === "done") {
      const item = app.records[0];
      if (!item) return;
      prompt(t("thanks", item.shop), false);
      const paragraphs = $$(".summary p"),
        detectedNode = paragraphs[1],
        notice = $(".summary")?.nextElementSibling,
        newButton = $("#new-feedback");
      if (detectedNode)
        detectedNode.textContent = t(
          "detected",
          isHi
            ? langs[item.detected_language][1]
            : langs[item.detected_language][0],
        );
      $$(".summary .theme-chip").forEach((chip, i) => {
        const tag = item.themes[i];
        if (tag) chip.textContent = tag.theme + ": " + t(tag.sentiment);
      });
      if (notice) notice.textContent = t("saved");
      if (newButton) newButton.textContent = t("newFeedback");
      return;
    }
    if (app.stage === "typing") {
      const input = $("#typed-input"),
        value = input?.value || "";
      showTyped(t(app.typingMessageKey || "typing"), value);
      return;
    }
    if (app.stage === "failure") {
      const kind = app.failureKind || "unknown";
      prompt(t(kind));
      const notice = $(".notice.error"),
        retry = $("#retry-now"),
        type = $("#type-now");
      if (notice) notice.textContent = t(kind);
      if (retry) retry.textContent = t("retry");
      if (type) type.textContent = t("type");
    }
  }
  $$(".view-tab").forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  $("#ui-toggle").onclick = () => {
    app.ui = app.ui === "hi" ? "en" : "hi";
    app.uiOverride = true;
    translateApp();
  };
  $("#mute-toggle").onclick = () => {
    app.muted = !app.muted;
    $("#mute-toggle").textContent = app.muted ? "🔇" : "🔊";
    $("#mute-toggle").setAttribute(
      "aria-label",
      app.muted ? "Unmute voice prompts" : "Mute voice prompts",
    );
    if (app.muted && window.speechSynthesis) speechSynthesis.cancel();
  };
  $("#shop-name").addEventListener("change", () => {
    if (app.stage === "welcome") renderWelcome();
  });
  syncLanguageToggle();
  renderWelcome();
})();
