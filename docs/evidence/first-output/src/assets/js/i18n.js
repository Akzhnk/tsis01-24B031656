/*
 * All visible text of the site lives here, one dictionary per language.
 * Keys must be identical in kk, ru and en (checked by tools/check.js).
 * Personal facts marked TODO must be replaced with real, verified information
 * before release — the check script fails while any TODO remains.
 */
window.I18N = {
  kk: {
    meta: {
      title: "TODO_NAME — KBTU студенті | Жеке сайт",
      description: "TODO_NAME: KBTU студенті. Білім, пәндер, жобалар, қызығушылықтар және болашақ жоспарлар."
    },
    ui: { skip: "Мазмұнға өту", menu: "Мәзір" },
    person: { name: "TODO_NAME", initials: "TODO" },
    nav: {
      education: "Білім",
      subjects: "Өткен пәндер",
      activities: "Қызығушылықтар",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    intro: {
      eyebrow: "Сәлем, мен —",
      role: "TODO_ROLE_KK",
      text: "TODO_INTRO_KK",
      tags: ["TODO"]
    },
    education: {
      items: [
        { title: "Қазақстан-Британ техникалық университеті (KBTU)", meta: "TODO_YEARS", text: "TODO_MAJOR_KK" },
        { title: "TODO_SCHOOL_KK", meta: "TODO_YEARS", text: "TODO_SCHOOL_TEXT_KK" }
      ]
    },
    subjects: {
      note: "KBTU-да өткен пәндердің бір бөлігі.",
      items: [ { title: "TODO", text: "TODO" } ]
    },
    activities: {
      hobbiesTitle: "Хоббилер",
      achievementsTitle: "Жетістіктер",
      extraTitle: "Сабақтан тыс іс-шаралар",
      hobbies: ["TODO"],
      achievements: ["TODO"],
      extra: ["TODO"]
    },
    projects: { items: [ { title: "TODO", text: "TODO" } ] },
    plans: { text: "TODO_PLANS_KK", items: ["TODO"] },
    contact: {
      text: "Маған төмендегі сілтемелер арқылы немесе форма арқылы жаза аласыз.",
      email: "Email",
      github: "GitHub"
    },
    form: {
      name: "Атыңыз",
      message: "Хабарлама",
      submit: "Пошта арқылы жіберу",
      hint: "Батырма сіздің пошта бағдарламаңызды ашады. Сайт ешқандай деректі сақтамайды.",
      errName: "Атыңызды енгізіңіз (кемінде 2 таңба).",
      errMessage: "Хабарлама жазыңыз (кемінде 10 таңба).",
      ok: "Пошта бағдарламасы ашылуда…"
    },
    privacy: {
      title: "Құпиялылық",
      text: "Бұл сайт cookie файлдарын, аналитиканы немесе трекерлерді қолданбайды. Форма деректері серверге жіберілмейді — олар тек сіздің пошта бағдарламаңызда ашылады. Таңдалған тіл тек браузеріңізде (localStorage) сақталады. Телефон нөмірі, мекенжай және бағалар әдейі жарияланбаған."
    },
    footer: { text: "© 2026 TODO_NAME. Қолмен және AI көмегімен жасалған.", top: "Жоғарыға" }
  },

  ru: {
    meta: {
      title: "TODO_NAME — студент KBTU | Личный сайт",
      description: "TODO_NAME: студент KBTU. Образование, предметы, проекты, интересы и планы на будущее."
    },
    ui: { skip: "Перейти к содержанию", menu: "Меню" },
    person: { name: "TODO_NAME", initials: "TODO" },
    nav: {
      education: "Образование",
      subjects: "Пройденные предметы",
      activities: "Интересы",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты"
    },
    intro: {
      eyebrow: "Привет, я —",
      role: "TODO_ROLE_RU",
      text: "TODO_INTRO_RU",
      tags: ["TODO"]
    },
    education: {
      items: [
        { title: "Казахстанско-Британский технический университет (KBTU)", meta: "TODO_YEARS", text: "TODO_MAJOR_RU" },
        { title: "TODO_SCHOOL_RU", meta: "TODO_YEARS", text: "TODO_SCHOOL_TEXT_RU" }
      ]
    },
    subjects: {
      note: "Часть предметов, пройденных в KBTU.",
      items: [ { title: "TODO", text: "TODO" } ]
    },
    activities: {
      hobbiesTitle: "Хобби",
      achievementsTitle: "Достижения",
      extraTitle: "Внеучебная деятельность",
      hobbies: ["TODO"],
      achievements: ["TODO"],
      extra: ["TODO"]
    },
    projects: { items: [ { title: "TODO", text: "TODO" } ] },
    plans: { text: "TODO_PLANS_RU", items: ["TODO"] },
    contact: {
      text: "Мне можно написать по ссылкам ниже или через форму.",
      email: "Email",
      github: "GitHub"
    },
    form: {
      name: "Ваше имя",
      message: "Сообщение",
      submit: "Отправить через почту",
      hint: "Кнопка откроет ваше почтовое приложение. Сайт не хранит никаких данных.",
      errName: "Введите имя (не менее 2 символов).",
      errMessage: "Напишите сообщение (не менее 10 символов).",
      ok: "Открываем почтовое приложение…"
    },
    privacy: {
      title: "Конфиденциальность",
      text: "Сайт не использует cookie, аналитику или трекеры. Данные формы не отправляются на сервер — они только открываются в вашем почтовом приложении. Выбранный язык хранится только в вашем браузере (localStorage). Номер телефона, адрес и оценки намеренно не публикуются."
    },
    footer: { text: "© 2026 TODO_NAME. Сделано вручную и с помощью ИИ.", top: "Наверх" }
  },

  en: {
    meta: {
      title: "TODO_NAME — KBTU student | Personal website",
      description: "TODO_NAME: KBTU student. Education, subjects, projects, interests and future plans."
    },
    ui: { skip: "Skip to content", menu: "Menu" },
    person: { name: "TODO_NAME", initials: "TODO" },
    nav: {
      education: "Education",
      subjects: "Completed subjects",
      activities: "Interests",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact"
    },
    intro: {
      eyebrow: "Hi, I am",
      role: "TODO_ROLE_EN",
      text: "TODO_INTRO_EN",
      tags: ["TODO"]
    },
    education: {
      items: [
        { title: "Kazakh-British Technical University (KBTU)", meta: "TODO_YEARS", text: "TODO_MAJOR_EN" },
        { title: "TODO_SCHOOL_EN", meta: "TODO_YEARS", text: "TODO_SCHOOL_TEXT_EN" }
      ]
    },
    subjects: {
      note: "A selection of subjects I have completed at KBTU.",
      items: [ { title: "TODO", text: "TODO" } ]
    },
    activities: {
      hobbiesTitle: "Hobbies",
      achievementsTitle: "Achievements",
      extraTitle: "Extracurricular",
      hobbies: ["TODO"],
      achievements: ["TODO"],
      extra: ["TODO"]
    },
    projects: { items: [ { title: "TODO", text: "TODO" } ] },
    plans: { text: "TODO_PLANS_EN", items: ["TODO"] },
    contact: {
      text: "You can reach me through the links below or with the form.",
      email: "Email",
      github: "GitHub"
    },
    form: {
      name: "Your name",
      message: "Message",
      submit: "Send via email",
      hint: "The button opens your email app. This site stores no data.",
      errName: "Please enter your name (at least 2 characters).",
      errMessage: "Please write a message (at least 10 characters).",
      ok: "Opening your email app…"
    },
    privacy: {
      title: "Privacy",
      text: "This site uses no cookies, analytics or trackers. Form data is never sent to a server — it only opens in your own email app. Your chosen language is stored only in your browser (localStorage). Phone number, address and grades are intentionally not published."
    },
    footer: { text: "© 2026 TODO_NAME. Built by hand with AI assistance.", top: "Back to top" }
  }
};

/* Non-translated contact links. Only public, safe-to-share addresses. */
window.CONTACT_LINKS = {
  email: "TODO_EMAIL",
  github: "https://github.com/Akzhnk"
};
