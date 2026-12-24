/* mini-g-161 */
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
  var { useState, useEffect } = import_react.default;
  var IconVolume = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 5L6 9H2v6h4l5 4V5z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" })
  ] });
  var IconCheck = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "22 4 12 14.01 9 11.01" })
  ] });
  var IconAlert = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })
  ] });
  var IconZap = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className, xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" }) });
  var IconTarget = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className, xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "6" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "2" })
  ] });
  var IconSparkles = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className, xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 3v4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 17v4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 5h4" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17 19h4" })
  ] });
  var speak = (text) => {
    const synth = window.speechSynthesis;
    if (synth.speaking) synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.85;
    synth.speak(utterance);
  };
  var TheoryBlock = ({ title, description, examples, icon: Icon, colorClass }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `glass p-6 rounded-3xl glow-card mb-6 animate-fade-in`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl bg-opacity-20 ${colorClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "text-white" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-white", children: title })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-4 text-sm leading-relaxed", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/5 p-3 rounded-xl flex justify-between items-center group hover:bg-white/10 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-white font-medium flex items-center gap-2", children: [
        ex.de,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => speak(ex.de),
            className: "p-1 rounded-full hover:bg-white/20 text-blue-400 opacity-60 group-hover:opacity-100 transition-all",
            title: "Hören",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconVolume, {})
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-xs italic", children: ex.ru })
    ] }) }, idx)) })
  ] });
  var Quiz = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [selected, setSelected] = useState(null);
    const [inputValue, setInputValue] = useState("");
    const [feedback, setFeedback] = useState(null);
    const [score, setScore] = useState(0);
    const questions = [
      {
        type: "choice",
        text: "Which conjunction is best for describing the MANNER of an action in formal German (C1)?",
        options: [
          { text: "weil", correct: false, explanation: "Weil points to the reason, not the manner." },
          { text: "indem", correct: true, explanation: 'Correct! "Indem" is the classic C1 tool for describing how something is done.' },
          { text: "dass", correct: false, explanation: "Dass introduces a subordinate clause but says nothing about manner." }
        ]
      },
      {
        type: "input",
        text: 'Rephrase: "Er löste das Problem mit einer neuen Strategie". Use the construction "durch + Akk".',
        correctAnswer: "Er löste das Problem durch eine neue Strategie",
        explanation: 'The construction "durch + Akkusativ" replaces "mit + Dativ" to show the means of reaching a goal in a more formal style.'
      },
      {
        type: "choice",
        text: 'What\'s the grammatically correct translation of "He walked into the room smiling"?',
        options: [
          { text: "Er betrat den Raum gelächelt.", correct: false, explanation: "That's Partizip II (the past participle). It doesn't work for an action in progress." },
          { text: "Er betrat den Raum lächelnd.", correct: true, explanation: "Correct! Partizip I (Infinitiv + d) is perfect for an accompanying action, just like English -ing (smiling)." }
        ]
      }
    ];
    const handleAnswer = (isCorrect) => {
      if (feedback) return;
      if (isCorrect) setScore((s) => s + 1);
      setFeedback(isCorrect ? "correct" : "wrong");
    };
    const nextStep = () => {
      if (currentStep < questions.length - 1) {
        setCurrentStep((s) => s + 1);
        setFeedback(null);
        setSelected(null);
        setInputValue("");
      } else {
        onComplete(score + (feedback === "correct" ? 0 : 0));
      }
    };
    const q = questions[currentStep];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "glass p-8 rounded-3xl border-blue-500/30 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between mb-6 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs uppercase tracking-widest text-blue-400 font-bold", children: [
          "Level ",
          currentStep + 1,
          " / ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: questions.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 w-8 rounded-full ${i <= currentStep ? "bg-blue-500 shadow-[0_0_8px_rgba(0,122,255,0.8)]" : "bg-white/10"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-6 text-white leading-tight", children: q.text }),
      q.type === "choice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          disabled: feedback,
          onClick: () => {
            setSelected(i);
            handleAnswer(opt.correct);
          },
          className: `w-full p-4 rounded-2xl text-left transition-all border choice-btn ${selected === i ? opt.correct ? "bg-green-500/20 border-green-500/50 text-green-200" : "bg-red-500/20 border-red-500/50 text-red-200" : "bg-white/5 border-white/10 hover:bg-white/10"}`,
          children: opt.text
        },
        i
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: inputValue,
            disabled: feedback,
            onChange: (e) => setInputValue(e.target.value),
            onKeyPress: (e) => e.key === "Enter" && handleAnswer(inputValue.trim().toLowerCase() === q.correctAnswer.toLowerCase()),
            placeholder: "Type your answer in German...",
            className: "w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-blue-500 transition-all placeholder:text-gray-600"
          }
        ),
        !feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleAnswer(inputValue.trim().toLowerCase() === q.correctAnswer.toLowerCase()),
            className: "w-full bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95",
            children: "Check the solution"
          }
        )
      ] }),
      feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 p-5 rounded-2xl border ${feedback === "correct" ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-400"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: feedback === "correct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheck, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconAlert, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-lg mb-1", children: feedback === "correct" ? "Exzellent!" : "Needs some review..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90 leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextStep,
              className: "mt-5 flex items-center gap-2 text-white font-bold bg-white/10 px-6 py-2.5 rounded-xl hover:bg-white/20 transition-all",
              children: "Next"
            }
          )
        ] })
      ] }) })
    ] });
  };
  var App = () => {
    const [progress, setProgress] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [finalScore, setFinalScore] = useState(0);
    useEffect(() => {
      const handleScroll = () => {
        const scrolled = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrolled / height * 100);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen pb-20 selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,122,255,0.4)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconSparkles, { className: "text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold tracking-tight text-lg md:text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400", children: "STELLAS DEUTSCH 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden lg:flex gap-10 text-sm font-medium text-gray-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#theory", className: "hover:text-white transition-colors", children: "Grammar" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#practice", className: "hover:text-white transition-colors", children: "Practice" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 md:w-40 h-1.5 bg-white/10 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "h-full bg-blue-500 shadow-[0_0_10px_rgba(0,122,255,0.8)] progress-bar",
            style: { width: `${progress}%` }
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "pt-48 pb-20 px-6 container mx-auto text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-5 py-2 rounded-full glass border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase mb-8 inline-block shadow-[0_0_15px_rgba(0,122,255,0.1)]", children: "Advanced Mastery B2–C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-8xl font-bold mb-10 apple-gradient leading-[1.1]", children: [
            "Modale ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            " Zusammenhänge"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "max-w-3xl mx-auto text-gray-400 text-lg md:text-2xl leading-relaxed font-light", children: [
            "The art of answering the question ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-medium italic", children: "“Wie?”" }),
            ". ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            " We go from basic adverbs to a professional style."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-20 flex flex-wrap justify-center gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "floating p-8 glass rounded-[2.5rem] border border-white/10 w-48 shadow-xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconZap, { className: "text-yellow-400 mx-auto mb-3" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-[10px] text-gray-500 uppercase font-bold tracking-tighter", children: "Difficulty" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl font-bold apple-gradient", children: "Expert" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "floating p-8 glass rounded-[2.5rem] border border-white/10 w-48 shadow-xl", style: { animationDelay: "0.5s" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconTarget, { className: "text-blue-400 mx-auto mb-3" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-[10px] text-gray-500 uppercase font-bold tracking-tighter", children: "Goal" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl font-bold apple-gradient", children: "Goethe C1" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "theory", className: "px-6 container mx-auto max-w-4xl py-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6 mb-16", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold whitespace-nowrap", children: "Knowledge base" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-gradient-to-r from-white/20 to-transparent" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          TheoryBlock,
          {
            title: "1. Adverbs (Adverbien)",
            description: "The classic foundation. Words that never change and make a sentence clear right away. No -ly needed: the adjective works as is.",
            colorClass: "bg-blue-500",
            icon: IconZap,
            examples: [
              { de: "Er arbeitet schnell.", ru: "He works fast." },
              { de: "Sie lächelt freundlich.", ru: "She has a friendly smile." }
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          TheoryBlock,
          {
            title: "2. Prepositional phrases",
            description: "Manner expressed through nouns. Adds weight and precision to your German.",
            colorClass: "bg-purple-500",
            icon: IconTarget,
            examples: [
              { de: "Mit großer Sorgfalt schrieb er.", ru: "He wrote with great care." },
              { de: "Ohne Eile fuhr sie durch die Stadt.", ru: "She drove through the city without any hurry." }
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "glass p-8 rounded-3xl border-l-4 border-yellow-500/50 hover:bg-white/5 transition-all", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-3 flex items-center gap-3 text-yellow-400 text-lg", children: "Comparisons (als/wie)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm leading-relaxed italic", children: '"Er arbeitete wie ein Profi": for when you compare the way something is done to a standard.' })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "glass p-8 rounded-3xl border-l-4 border-green-500/50 hover:bg-white/5 transition-all", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-3 flex items-center gap-3 text-green-400 text-lg", children: "Indem (C1-Level)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm leading-relaxed italic", children: 'The main tool for describing a complex process. "By doing X, he got Y" is "Indem er X machte, bekam er Y".' })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          TheoryBlock,
          {
            title: "3. Partizipialkonstruktionen",
            description: "The peak of style. Compact, elegant, and very German.",
            colorClass: "bg-pink-500",
            icon: IconSparkles,
            examples: [
              { de: "Lächelnd betrat sie den Raum.", ru: "Smiling, she entered the room." },
              { de: "Mit dem Kopf nickend, stimmte er zu.", ru: "Nodding his head, he agreed." }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "practice", className: "px-6 container mx-auto max-w-3xl py-24 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full -z-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 right-0 w-48 h-48 bg-purple-600/10 blur-[80px] rounded-full -z-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-5xl font-bold mb-4 apple-gradient", children: "The challenge" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-lg", children: "Check how well you've learned modal connections." })
        ] }),
        showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "glass p-12 rounded-[3rem] text-center border-2 border-blue-500/30 animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheck, { className: "text-white scale-150" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-bold mb-4 apple-gradient", children: "Level complete!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-lg mb-10 leading-relaxed", children: [
            "Your score: ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-white font-bold", children: [
              finalScore,
              " of 3"
            ] }),
            ". ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            'Now you\'re ready to use "indem" and "Partizip I" like a true native speaker!'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setShowResults(false);
                setFinalScore(0);
              },
              className: "bg-white text-black px-12 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all shadow-xl active:scale-95",
              children: "Try again"
            }
          )
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, { onComplete: (score) => {
          setFinalScore(score);
          setShowResults(true);
        } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-20 border-t border-white/5 mt-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 text-sm tracking-widest font-medium uppercase", children: "© 2026 Stellas Deutsch • Designed for your success" }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
