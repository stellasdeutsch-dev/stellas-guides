/* mini-g-110 */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // g:react-dom/client
  var require_client = __commonJS({
    "g:react-dom/client"(exports, module) {
      module.exports = window.__R["react-dom/client"];
    }
  });

  // g:react
  var require_react = __commonJS({
    "g:react"(exports, module) {
      module.exports = window.__R["react"];
    }
  });

  // g:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "g:react/jsx-runtime"(exports, module) {
      module.exports = window.__R["react/jsx-runtime"];
    }
  });

  // <stdin>
  var import_client = __toESM(require_client());

  // a:app
  var import_react = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var Volume2 = ({ size = 24, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" })
  ] });
  var BookOpen = ({ size = 24, strokeWidth = 2, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })
  ] });
  var Activity = ({ size = 24, strokeWidth = 2, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", className, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "22 12 18 12 15 21 9 3 6 12 2 12" }) });
  var Star = ({ size = 24, strokeWidth = 2, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", className, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }) });
  var Check = ({ size = 24, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "20 6 9 17 4 12" }) });
  var X = ({ size = 24, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ] });
  var GermanText = ({ text, className = "", label = "" }) => {
    const speak = (e) => {
      e.stopPropagation();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: speak,
        className: `group flex items-center gap-2 hover:opacity-80 transition-all active:translate-y-1 ${className}`,
        "aria-label": `Listen to ${text}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-lg", children: text }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-black text-white p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) }),
          label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm text-gray-600 ml-2 font-sans", children: [
            "(",
            label,
            ")"
          ] })
        ]
      }
    );
  };
  var SectionHeader = ({ title, icon: Icon, color = "bg-yellow-300" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex items-center gap-3 border-b-4 border-black p-4 ${color}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 24, strokeWidth: 3 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-black uppercase tracking-tighter", children: title })
  ] });
  var BrutalCard = ({ children, className = "", color = "bg-white" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${color} ${className}`, children });
  var PRONOUNS_DATA = [
    { word: "man", trans: "не переводится (безлично)", example: "Man sollte immer höflich sein." },
    { word: "jemand", trans: "кто-то, кто-либо", example: "Hat jemand meinen Schlüssel gesehen?" },
    { word: "jeder", trans: "каждый", example: "Jeder Tag bringt neue Möglichkeiten." },
    { word: "einer", trans: "один из, кто-то", example: "Einer von uns muss es tun." },
    { word: "alle", trans: "все", example: "Alle haben die Prüfung bestanden." },
    { word: "beide", trans: "оба, обе", example: "Beide Kinder gehen in die Schule." },
    { word: "einige", trans: "некоторые", example: "Einige Studenten haben die Aufgabe nicht verstanden." },
    { word: "viele", trans: "многие", example: "Viele Menschen reisen gern." },
    { word: "mehrere", trans: "несколько", example: "Ich habe mehrere Bücher gelesen." },
    { word: "wenige", trans: "немногие", example: "Wenige wissen die Antwort." }
  ];
  var DECLENSION_TABS = [
    {
      id: "man",
      title: "man",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold", children: "Не склоняется в Nominativ, но меняется в других падежах:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex justify-between border-b-2 border-black border-dotted pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nominativ" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono bg-yellow-300 px-1", children: "man" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex justify-between border-b-2 border-black border-dotted pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dativ" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono bg-blue-300 px-1", children: "einem" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Akkusativ" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono bg-red-300 px-1", children: "einen" })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: "Ein Laptop hilft einem bei der Arbeit.", className: "block p-2 bg-gray-100 border border-black hover:bg-yellow-100 cursor-pointer transition-colors" }) })
      ] })
    },
    {
      id: "jemand",
      title: "jemand",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Склоняется только в единственном числе. Окончания в скобках можно опускать в разговорной речи." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-2 font-mono text-sm", children: "Nom: jemand" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-2 font-mono text-sm", children: "Gen: jemands" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-2 font-mono text-sm", children: "Dat: jemand(em)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black p-2 font-mono text-sm", children: "Akk: jemand(en)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: "Ich habe jemandem geholfen.", className: "mt-2 block w-full text-left font-bold" })
      ] })
    },
    {
      id: "plural",
      title: "Множественные",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm", children: [
          "Местоимения ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono bg-purple-300 px-1", children: "einige, viele, mehrere, wenige" }),
          " склоняются как сильные прилагательные."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto border-2 border-black", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left text-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { className: "bg-black text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-2", children: "Падеж" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-2", children: "Пример (viele)" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { className: "divide-y-2 divide-black", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold", children: "Nom" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-mono", children: "viele" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-gray-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold", children: "Gen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-2 font-mono", children: [
                "viele",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-600", children: "r" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold", children: "Dat" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-2 font-mono", children: [
                "viele",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-600", children: "n" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-gray-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold", children: "Akk" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-mono", children: "viele" })
            ] })
          ] })
        ] }) })
      ] })
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Как сказать: 'Кто-то постучал в дверь'?",
      options: [
        { text: "Jemand hat an die Tür geklopft.", correct: true },
        { text: "Man hat an die Tür geklopft.", correct: false },
        { text: "Jeder hat an die Tür geklopft.", correct: false }
      ]
    },
    {
      question: "Вставьте пропущенное: '___ von uns muss es tun.' (Один из нас)",
      options: [
        { text: "Eine", correct: false },
        { text: "Einer", correct: true },
        { text: "Eines", correct: false }
      ]
    },
    {
      question: "Переведите: 'Многие люди любят путешествовать.'",
      options: [
        { text: "Einige Menschen reisen gern.", correct: false },
        { text: "Wenige Menschen reisen gern.", correct: false },
        { text: "Viele Menschen reisen gern.", correct: true }
      ]
    }
  ];
  function GermanBrutalismApp() {
    const [activeTab, setActiveTab] = (0, import_react.useState)("dictionary");
    const [quizIndex, setQuizIndex] = (0, import_react.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react.useState)(0);
    const [quizFinished, setQuizFinished] = (0, import_react.useState)(false);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react.useState)(null);
    const handleAnswer = (isCorrect) => {
      setSelectedAnswer(isCorrect ? "correct" : "wrong");
      if (isCorrect) {
        setTimeout(() => {
          if (quizIndex < QUIZ_DATA.length - 1) {
            setQuizScore((s) => s + 1);
            setQuizIndex((i) => i + 1);
            setSelectedAnswer(null);
          } else {
            setQuizScore((s) => s + 1);
            setQuizFinished(true);
          }
        }, 1e3);
      } else {
        setTimeout(() => {
          setSelectedAnswer(null);
        }, 800);
      }
    };
    const resetQuiz = () => {
      setQuizIndex(0);
      setQuizScore(0);
      setQuizFinished(false);
      setSelectedAnswer(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F0F0F0] font-sans text-black selection:bg-pink-500 selection:text-white pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "bg-white border-b-4 border-black sticky top-0 z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto flex justify-between items-center p-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white p-2 font-black text-xl rotate-3", children: "STELLAS" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold hidden sm:block text-sm bg-yellow-300 px-2 py-1 border-2 border-black -rotate-2", children: "DEUTSCH KURS" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex gap-2", children: ["dictionary", "rules", "quiz"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab),
            className: `
                  px-4 py-2 font-bold border-2 border-black transition-all
                  ${activeTab === tab ? "bg-[#9FDDFF] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -translate-y-1" : "bg-white hover:bg-gray-100"}
                `,
            children: [
              tab === "dictionary" && "Словарь",
              tab === "rules" && "Грамматика",
              tab === "quiz" && "Тест"
            ]
          },
          tab
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto p-4 md:p-8 space-y-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-[#B8FF9F] p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-10 -top-10 text-9xl font-black opacity-10 rotate-12 pointer-events-none", children: "DE" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-5xl font-black mb-4 uppercase leading-none", children: [
            "Неопределённые",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "Местоимения"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-bold max-w-xl border-l-4 border-black pl-4 mb-4", children: "Indefinitpronomen: Когда мы говорим о людях или вещах в общем, не указывая пальцем." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 bg-white border-2 border-black px-3 py-1 text-sm font-mono", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Нажми на немецкий текст, чтобы услышать его!" })
          ] })
        ] }),
        activeTab === "dictionary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Основные Местоимения", icon: BookOpen, color: "bg-[#FF9F9F]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: PRONOUNS_DATA.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BrutalCard, { className: "group hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-200", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black text-white p-2 flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: item.word, className: "text-xl font-bold text-yellow-300" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-mono uppercase bg-white text-black px-1", children: "Pro" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 space-y-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold border-b-2 border-black pb-2", children: item.trans }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-100 p-2 border border-black border-dashed", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: item.example, className: "text-sm" }) })
            ] })
          ] }, idx)) })
        ] }),
        activeTab === "rules" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Склонение и Правила", icon: Activity, color: "bg-[#9FDDFF]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BrutalCard, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex border-b-4 border-black bg-gray-100 overflow-x-auto", children: DECLENSION_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  const el = document.getElementById(tab.id);
                  if (el) {
                    document.querySelectorAll(".declension-content").forEach((d) => d.style.display = "none");
                    el.style.display = "block";
                  }
                },
                className: "flex-1 min-w-[100px] p-3 font-bold border-r-2 border-black last:border-r-0 hover:bg-white focus:bg-[#B8FF9F] transition-colors uppercase text-sm",
                children: tab.title
              },
              tab.id
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 bg-white min-h-[300px]", children: DECLENSION_TABS.map((tab, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: `content-${tab.id}`, className: `declension-content ${idx !== 0 ? "hidden" : ""}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black mb-4 uppercase decoration-4 underline decoration-yellow-400", children: tab.title }),
              tab.content
            ] }, tab.id)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-black bg-black text-white inline-block px-4 py-2 -rotate-1 w-max", children: "Особенности (Merkmale)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#E0E7FF] border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-black text-2xl mb-2", children: "01." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2 font-bold", children: "man" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: "Используется для общих утверждений. Глагол всегда в 3-м лице ед.ч." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-xs bg-white p-1 border border-black inline-block", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: "Man sagt, dass..." }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#FFE4E6] border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-black text-2xl mb-2", children: "02." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2 font-bold", children: "jemand vs einer" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm", children: [
                  'Оба значат "кто-то". ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono", children: "Jemand" }),
                  " – обобщенно, ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono", children: "Einer" }),
                  " – один из группы."
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#FEF3C7] border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-black text-2xl mb-2", children: "03." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2 font-bold", children: "alle & beide" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: "Обозначают всю группу или пару объектов соответственно." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#D1FAE5] border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-black text-2xl mb-2", children: "04." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2 font-bold", children: "Количество" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono", children: "einige, viele, mehrere" }),
                  " указывают на неопределенное количество (несколько, многие)."
                ] })
              ] })
            ] })
          ] })
        ] }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Проверь себя", icon: Star, color: "bg-[#C4B5FD]" }),
          !quizFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BrutalCard, { className: "mt-8 relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute -top-4 -right-4 bg-black text-white font-mono p-2 border-2 border-white shadow-md", children: [
              quizIndex + 1,
              "/",
              QUIZ_DATA.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-8", children: QUIZ_DATA[quizIndex].question }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: QUIZ_DATA[quizIndex].options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => handleAnswer(opt.correct),
                  disabled: selectedAnswer !== null,
                  className: `
                          w-full p-4 text-left border-2 border-black font-mono font-bold flex justify-between items-center transition-all
                          ${selectedAnswer === null ? "hover:bg-yellow-200 hover:translate-x-2" : ""}
                          ${selectedAnswer === "correct" && opt.correct ? "bg-[#B8FF9F]" : ""}
                          ${selectedAnswer === "wrong" && !opt.correct ? "opacity-50" : ""}
                          ${selectedAnswer === "wrong" && opt === QUIZ_DATA[quizIndex].options.find((o) => o.text === opt.text && selectedAnswer === "wrong") ? "bg-red-400 shake" : ""}
                        `,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GermanText, { text: opt.text }),
                    selectedAnswer === "correct" && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
                    selectedAnswer === "wrong" && !opt.correct && selectedAnswer === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "text-red-600" })
                  ]
                },
                i
              )) })
            ] }),
            selectedAnswer === "correct" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-[#B8FF9F] border-4 border-black p-4 text-2xl font-black rotate-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-bounce", children: "Richtig!" }) }),
            selectedAnswer === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-[#FF9F9F] border-4 border-black p-4 text-2xl font-black -rotate-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]", children: "Falsch!" }) })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BrutalCard, { color: "bg-yellow-300", className: "p-8 inline-block", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-black mb-4", children: "ERGEBNIS" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-6xl font-mono mb-6", children: [
              quizScore,
              "/",
              QUIZ_DATA.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 font-bold text-lg", children: quizScore === QUIZ_DATA.length ? "Perfekt! Ты настоящий немец!" : "Gut gemacht! Попробуй еще раз." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: resetQuiz,
                className: "bg-black text-white px-8 py-3 font-bold border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-colors shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
                children: "Заново"
              }
            )
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bg-black text-white p-8 mt-12 border-t-4 border-yellow-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-mono text-sm", children: [
          "© 2026 Stellas Deutsch. ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white text-black px-2 py-1 font-bold text-xs rotate-3", children: "MAN LERNT NIE AUS" }) })
      ] }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = GermanBrutalismApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
