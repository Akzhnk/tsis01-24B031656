/*
 * All visible text of the site lives here, one dictionary per language.
 * Keys must be identical in kk, ru and en (checked by tools/check.js).
 * Personal facts marked TODO must be replaced with real, verified information
 * before release — the check script fails while any TODO remains.
 */
window.I18N = {
  kk: {
    meta: {
      title: "Askarbekkyzy Akzhainak — KBTU студенті | Жеке сайт",
      description: "Askarbekkyzy Akzhainak: KBTU студенті. Білім, пәндер, жобалар, қызығушылықтар және болашақ жоспарлар."
    },
    ui: { skip: "Мазмұнға өту", menu: "Мәзір", home: "Askarbekkyzy Akzhainak — басты бет", mainNav: "Негізгі мәзір", language: "Тіл" },
    person: { name: "Askarbekkyzy Akzhainak", initials: "AA" },
    nav: {
      education: "Білім",
      subjects: "Өткен пәндер",
      activities: "Қызығушылықтар",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    intro: {
      photoAlt: "Askarbekkyzy Akzhainak — портрет фотосы",
      eyebrow: "Сәлем, мен —",
      role: "KBTU, Ақпараттық жүйелер, 3-курс студенті",
      text: "Мен Қазақстан-Британ техникалық университетінде (SITE мектебі) Ақпараттық жүйелер бағытында оқимын. Сурет салғанды ұнатамын, Student Excellence ұйымын басқарамын және бірінші курс студенттеріне тәлімгер боламын.",
      tags: ["Ақпараттық жүйелер", "Сурет салу", "Тәлімгерлік"]
    },
    education: {
      items: [
        { title: "Қазақстан-Британ техникалық университеті (KBTU)", meta: "3-курс", text: "Ақпараттық технологиялар және инженерия мектебі (SITE), «Ақпараттық жүйелер» бағыты, 3-курс." },
        { title: "Joo high school, Алматы", text: "KBTU-ға түскенге дейін оқыған мектебім." }
      ]
    },
    subjects: {
      note: "KBTU-да өткен пәндердің бір бөлігі.",
      items: [ { title: "Programming Principles 1", text: "Бағдарламалаудың негіздері: айнымалылар, шарттар, циклдар және функциялар." }, { title: "Programming Principles 2", text: "Бағдарламалауды жалғастыру: күрделірек есептер және кодты құрылымдау." } ]
    },
    activities: {
      hobbiesTitle: "Хоббилер",
      achievementsTitle: "Жетістіктер",
      extraTitle: "Сабақтан тыс іс-шаралар",
      hobbies: ["Сурет салу"],
      achievements: ["Student Excellence ұйымының президенті"],
      extra: ["Бірінші курс студенттеріне тәлімгерлік"]
    },
    projects: { items: [ { title: "Осы жеке сайт", text: "Үш тілді (қазақ, орыс, ағылшын) жеке сайт: HTML, CSS, JavaScript. талаптар, UML, тестілеу және InfinityFree-ге жариялау.", link: "https://github.com/Akzhnk/tsis01-24B031656", linkLabel: "GitHub репозиторийі" } ] },
    plans: { text: "Бакалавриатты аяқтағаннан кейін магистратурада оқуды жоспарлап отырмын.", items: ["Магистратураға түсу", "Ақпараттық жүйелер саласында тәжірибе жинау"] },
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
    footer: { text: "© 2026 Askarbekkyzy Akzhainak. Қолмен және AI көмегімен жасалған.", top: "Жоғарыға" }
  },

  ru: {
    meta: {
      title: "Askarbekkyzy Akzhainak — студентка KBTU | Личный сайт",
      description: "Askarbekkyzy Akzhainak: студентка KBTU. Образование, предметы, проекты, интересы и планы на будущее."
    },
    ui: { skip: "Перейти к содержанию", menu: "Меню", home: "Askarbekkyzy Akzhainak — главная", mainNav: "Основное меню", language: "Язык" },
    person: { name: "Askarbekkyzy Akzhainak", initials: "AA" },
    nav: {
      education: "Образование",
      subjects: "Пройденные предметы",
      activities: "Интересы",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты"
    },
    intro: {
      photoAlt: "Фотография: Askarbekkyzy Akzhainak",
      eyebrow: "Привет, я —",
      role: "Студентка 3 курса KBTU, Информационные системы",
      text: "Я учусь в Казахстанско-Британском техническом университете (школа SITE) по направлению «Информационные системы». Люблю рисовать, руковожу организацией Student Excellence и помогаю первокурсникам как ментор.",
      tags: ["Информационные системы", "Рисование", "Менторство"]
    },
    education: {
      items: [
        { title: "Казахстанско-Британский технический университет (KBTU)", meta: "3 курс", text: "Школа информационных технологий и инженерии (SITE), направление «Информационные системы», 3 курс." },
        { title: "Joo high school, Алматы", text: "Школа, в которой я училась до поступления в KBTU." }
      ]
    },
    subjects: {
      note: "Часть предметов, пройденных в KBTU.",
      items: [ { title: "Programming Principles 1", text: "Основы программирования: переменные, условия, циклы и функции." }, { title: "Programming Principles 2", text: "Продолжение курса программирования: более сложные задачи и структурирование кода." } ]
    },
    activities: {
      hobbiesTitle: "Хобби",
      achievementsTitle: "Достижения",
      extraTitle: "Внеучебная деятельность",
      hobbies: ["Рисование"],
      achievements: ["Президент организации Student Excellence"],
      extra: ["Менторство для первокурсников"]
    },
    projects: { items: [ { title: "Этот личный сайт", text: "Трёхъязычный (казахский, русский, английский) личный сайт на HTML, CSS и JavaScript: требования, UML, тестирование и публикация на InfinityFree.", link: "https://github.com/Akzhnk/tsis01-24B031656", linkLabel: "Репозиторий на GitHub" } ] },
    plans: { text: "После бакалавриата я планирую поступить в магистратуру.", items: ["Поступить в магистратуру", "Получить практический опыт в сфере информационных систем"] },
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
    footer: { text: "© 2026 Askarbekkyzy Akzhainak. Сделано вручную и с помощью ИИ.", top: "Наверх" }
  },

  en: {
    meta: {
      title: "Askarbekkyzy Akzhainak — KBTU student | Personal website",
      description: "Askarbekkyzy Akzhainak: KBTU student. Education, subjects, projects, interests and future plans."
    },
    ui: { skip: "Skip to content", menu: "Menu", home: "Askarbekkyzy Akzhainak — home", mainNav: "Main menu", language: "Language" },
    person: { name: "Askarbekkyzy Akzhainak", initials: "AA" },
    nav: {
      education: "Education",
      subjects: "Completed subjects",
      activities: "Interests",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact"
    },
    intro: {
      photoAlt: "Portrait of Askarbekkyzy Akzhainak",
      eyebrow: "Hi, I am",
      role: "3rd-year Information Systems student at KBTU",
      text: "I study Information Systems at the Kazakh-British Technical University (School of IT and Engineering, SITE). I love drawing, I lead the Student Excellence organization, and I mentor first-year students.",
      tags: ["Information Systems", "Drawing", "Mentoring"]
    },
    education: {
      items: [
        { title: "Kazakh-British Technical University (KBTU)", meta: "3rd year", text: "School of Information Technology and Engineering (SITE), Information Systems, 3rd year." },
        { title: "Joo high school, Almaty", text: "The school I attended before entering KBTU." }
      ]
    },
    subjects: {
      note: "A selection of subjects I have completed at KBTU.",
      items: [ { title: "Programming Principles 1", text: "Programming fundamentals: variables, conditions, loops and functions." }, { title: "Programming Principles 2", text: "Continuation of programming: harder problems and structuring code." } ]
    },
    activities: {
      hobbiesTitle: "Hobbies",
      achievementsTitle: "Achievements",
      extraTitle: "Extracurricular",
      hobbies: ["Drawing"],
      achievements: ["President of Student Excellence"],
      extra: ["Mentor for first-year students"]
    },
    projects: { items: [ { title: "This personal website", text: "A trilingual (Kazakh, Russian, English) personal site in HTML, CSS and JavaScript: requirements, UML, testing and deployment on InfinityFree.", link: "https://github.com/Akzhnk/tsis01-24B031656", linkLabel: "GitHub repository" } ] },
    plans: { text: "After my bachelor's degree I plan to continue with a master's degree.", items: ["Enter a master's programme", "Gain practical experience in information systems"] },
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
    footer: { text: "© 2026 Askarbekkyzy Akzhainak. Built by hand with AI assistance.", top: "Back to top" }
  }
};

/* Non-translated contact links. Only public, safe-to-share addresses. */
window.CONTACT_LINKS = {
  email: "Ak_Askarbekkyzy@kbtu.kz",
  github: "https://github.com/Akzhnk"
};
