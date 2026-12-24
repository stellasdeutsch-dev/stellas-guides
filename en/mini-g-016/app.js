/* mini-g-016 */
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
  var import_react4 = __toESM(require_react());

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var import_react3 = __toESM(require_react(), 1);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var toKebabCase = (value) => {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return value;
    return (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function toLucideIconData(iconName, iconNode, aliases = []) {
    if (iconNode == null) {
      throw new Error("[lucide]: iconNode is required when icon name is used");
    }
    return {
      name: toKebabCase(iconName),
      size: 24,
      node: iconNode,
      ...aliases.length > 0 ? { aliases } : {}
    };
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var toCamelCase = (string) => {
    let out = "";
    let upperNext = false;
    for (const ch of string) {
      if (ch === "-" || ch === "_" || ch <= " ") {
        upperNext = out.length > 0;
        continue;
      }
      if (out.length === 0) {
        out += ch.toLowerCase();
      } else {
        out += upperNext ? ch.toUpperCase() : ch;
      }
      upperNext = false;
    }
    return out;
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
  var import_react2 = __toESM(require_react(), 1);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var mergeClasses = (...classes) => {
    const tokens = /* @__PURE__ */ new Set();
    for (const cls of classes) {
      if (typeof cls !== "string") continue;
      for (const token of cls.split(/\s+/)) {
        if (token) tokens.add(token);
      }
    }
    return [...tokens].join(" ");
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
  function isDefined(value) {
    return value !== null && value !== void 0;
  }
  function buildLucideIconNode(icon, params = {}) {
    const attributeNames = params.attributeNames ?? {};
    const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
    const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
    const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
    const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
    const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
    const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
    const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
    let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
    if (params.absoluteStrokeWidth) {
      const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
      if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
    }
    const attributes = {
      ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
        attrs[getAttributeName(attrName)] = value;
        return attrs;
      }, {}),
      ..."color" in params && params.color && {
        [getAttributeName("stroke")]: params.color
      },
      ..."size" in params && isDefined(params.size) && {
        [getAttributeName("width")]: params.size,
        [getAttributeName("height")]: params.size
      },
      ..."width" in params && isDefined(params.width) && {
        [getAttributeName("width")]: params.width
      },
      ..."height" in params && isDefined(params.height) && {
        [getAttributeName("height")]: params.height
      },
      [getAttributeName("stroke-width")]: calculatedStrokeWidth,
      ...className && {
        [getAttributeName("class")]: className
      },
      [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
      ...params.hasA11yProp === false ? {
        [getAttributeName("aria-hidden")]: "true"
      } : {},
      ..."attributes" in params && params.attributes
    };
    return [
      "svg",
      attributes,
      icon.node.map((child) => {
        const [name, attrs, children] = child;
        const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
        return children ? [name, nextAttrs, children] : [name, nextAttrs];
      })
    ];
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function buildLucideIconForReact(icon, params = {}) {
    return buildLucideIconNode(icon, {
      ...params,
      attributeNames: {
        ...params.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect"
      }
    });
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
  var hasA11yProp = (props) => {
    if (props == null || typeof props !== "object") {
      return false;
    }
    for (const prop in props) {
      if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
        return true;
      }
    }
    return false;
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/context.mjs
  var import_react = __toESM(require_react(), 1);
  var LucideContext = (0, import_react.createContext)({});
  var useLucideContext = () => (0, import_react.useContext)(LucideContext);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
  var Icon = (0, import_react2.forwardRef)(
    ({
      color,
      size,
      width,
      height,
      strokeWidth,
      absoluteStrokeWidth,
      nonScalingStroke,
      className = "",
      children,
      iconNode = [],
      icon = {
        node: iconNode,
        aliases: [],
        size: 24
      },
      ...rest
    }, ref) => {
      const {
        size: contextSize = 24,
        strokeWidth: contextStrokeWidth = 2,
        absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
        nonScalingStroke: contextNonScalingStroke = false,
        color: contextColor = "currentColor",
        className: contextClass = ""
      } = useLucideContext() ?? {};
      const hasAccessibleProp = hasA11yProp(rest);
      const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
        color: color ?? contextColor,
        width: width ?? size ?? contextSize,
        height: height ?? size ?? contextSize,
        strokeWidth: strokeWidth ?? contextStrokeWidth,
        absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
        nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
        className: mergeClasses(contextClass, className),
        hasA11yProp: hasAccessibleProp,
        attributes: rest
      });
      return (0, import_react2.createElement)(
        name,
        {
          ref,
          ...svgAttributes
        },
        [
          ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
    const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
    const Component = (0, import_react3.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
        ref,
        icon: iconData,
        className,
        ...props
      })
    );
    if (iconData.name) {
      Component.displayName = toPascalCase(iconData.name);
    }
    return Component;
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
  var __iconData = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  __iconData.node;
  var ArrowRight = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-ccw.mjs
  var __iconData3 = {
    name: "refresh-ccw",
    size: 24,
    node: [
      ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
      ["path", { d: "M16 16h5v5", key: "ccwih5" }]
    ]
  };
  __iconData3.node;
  var RefreshCcw = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData4 = {
    name: "volume-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw"
        }
      ],
      ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
    ]
  };
  __iconData4.node;
  var Volume2 = createLucideIcon(__iconData4);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var SpeakBtn = ({ text, className = "" }) => {
    const speak = (e) => {
      e.stopPropagation();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "de-DE";
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: speak,
        className: `inline-flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors group ${className}`,
        title: "Listen",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold border-b-2 border-black group-hover:border-blue-600 border-dashed", children: text }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-black group-hover:scale-110 transition-transform" })
        ]
      }
    );
  };
  var Card = ({ title, children, color = "bg-white", className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none mb-8 ${color} ${className}`, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black mb-4 uppercase border-b-4 border-black inline-block", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-mono", children })
  ] });
  var SectionHeader = ({ number, title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8 mt-16", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white w-12 h-12 flex items-center justify-center font-black text-xl border-2 border-white shadow-[4px_4px_0px_0px_#a3e635]", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl md:text-4xl font-black uppercase tracking-tighter", children: title })
  ] });
  var Quiz = () => {
    const questions = [
      { word: "der Hund", correct: "die Hunde", options: ["die Hunden", "die Hunde", "die Hunds"] },
      { word: "die Frau", correct: "die Frauen", options: ["die Fraue", "die Frauen", "die Fraus"] },
      { word: "das Kind", correct: "die Kinder", options: ["die Kinder", "die Kinde", "die Kindert"] },
      { word: "das Auto", correct: "die Autos", options: ["die Autoen", "die Auto", "die Autos"] },
      { word: "die Lehrerin", correct: "die Lehrerinnen", options: ["die Lehrerin", "die Lehrerinnen", "die Lehrerine"] },
      { word: "der Apfel", correct: "die Äpfel", options: ["die Äpfel", "die Apfels", "die Apfeln"] }
    ];
    const [current, setCurrent] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleAnswer = (option) => {
      if (selected) return;
      setSelected(option);
      const correct = option === questions[current].correct;
      setIsCorrect(correct);
      if (correct) setScore(score + 1);
      setTimeout(() => {
        if (current < questions.length - 1) {
          setCurrent(current + 1);
          setSelected(null);
          setIsCorrect(null);
        } else {
          setShowResult(true);
        }
      }, 1500);
    };
    const restart = () => {
      setCurrent(0);
      setScore(0);
      setShowResult(false);
      setSelected(null);
      setIsCorrect(null);
    };
    if (showResult) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { color: "bg-[#a3e635]", title: "Workout results", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "text-4xl font-black mb-4", children: [
          "Your score: ",
          score,
          " / ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 font-bold text-xl", children: score === questions.length ? "Wunderbar! You're a master of the plural!" : "Gut! But you can do better." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: restart,
            className: "bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black border-4 border-black transition-colors flex items-center gap-2 mx-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, {}),
              " Try again"
            ]
          }
        )
      ] }) });
    }
    const q = questions[current];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute -top-4 -right-4 bg-black text-white px-3 py-1 font-mono transform rotate-3 border-2 border-white", children: [
        "Question ",
        current + 1,
        "/",
        questions.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { color: "bg-[#e0e7ff]", title: "Blitz-Übung: pick the plural", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-600 mb-2 uppercase font-bold tracking-widest", children: "Singular" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl font-black mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: q.word }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: q.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleAnswer(opt),
            disabled: !!selected,
            className: `
                  p-4 border-4 border-black font-bold text-lg transition-all
                  ${selected === opt ? isCorrect ? "bg-[#a3e635] shadow-none translate-y-1" : "bg-red-500 text-white shadow-none translate-y-1" : "bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"}
                  ${selected && opt === q.correct && !isCorrect ? "bg-[#a3e635] animate-pulse" : ""}
                `,
            children: opt
          },
          idx
        )) }),
        selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 font-black text-xl animate-bounce ${isCorrect ? "text-green-700" : "text-red-600"}`, children: isCorrect ? "RICHTIG! Awesome!" : "FALSCH! Try to remember it." })
      ] }) })
    ] });
  };
  var TabbedTable = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("fem");
    const tabs = [
      { id: "fem", label: "Feminine (Die)", color: "bg-[#fbcfe8]" },
      { id: "masc", label: "Masculine (Der)", color: "bg-[#bae6fd]" },
      { id: "neu", label: "Neuter (Das)", color: "bg-[#fde047]" }
    ];
    const content = {
      fem: [
        { suffix: "One syllable", ending: "-e (+Umlaut)", ex: { s: "die Gans", p: "die Gänse" } },
        { suffix: "-schaft, -tät, -ung", ending: "-(e)n", ex: { s: "die Freundschaft", p: "die Freundschaften" } },
        { suffix: "-in, -ion, -ik", ending: "-(e)n", ex: { s: "die Religion", p: "die Religionen" } },
        { suffix: "-a, -i, -o", ending: "-s", ex: { s: "die Mama", p: "die Mamas" } },
        { suffix: "Important!", ending: "Never -(e)r", ex: null }
      ],
      masc: [
        { suffix: "-eur, -ich, -ier, -ig", ending: "-e", ex: { s: "der Teppich", p: "die Teppiche" } },
        { suffix: "One syllable", ending: "-e (+Umlaut)", ex: { s: "der Brand", p: "die Brände" } },
        { suffix: "-ent, -ant, -ist", ending: "-(e)n", ex: { s: "der Student", p: "die Studenten" } },
        { suffix: "-el, -en, -er", ending: "No change", ex: { s: "der Rechen", p: "die Rechen" } }
      ],
      neu: [
        { suffix: "One syllable", ending: "-(e)r (+Umlaut)", ex: { s: "das Kind", p: "die Kinder" } },
        { suffix: "-a, -i, -o", ending: "-s", ex: { s: "das Kino", p: "die Kinos" } },
        { suffix: "-chen, -lein", ending: "No change", ex: { s: "das Hündchen", p: "die Hündchen" } },
        { suffix: "-tum", ending: "-er (+Umlaut)", ex: { s: "das Altertum", p: "die Altertümer" } }
      ]
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 mb-4", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `
              px-6 py-3 font-black border-4 border-black text-lg transition-all uppercase
              ${activeTab === tab.id ? `${tab.color} shadow-none translate-y-2` : "bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"}
            `,
          children: tab.label
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `border-4 border-black bg-white p-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-black text-white uppercase text-sm md:text-base", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-2 border-white w-1/3", children: "Suffix / type" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-2 border-white w-1/4", children: "Ending" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4", children: "Example" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: content[activeTab].map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b-2 border-black last:border-0 hover:bg-gray-50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 font-bold border-r-2 border-black", children: row.suffix }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-r-2 border-black font-mono bg-gray-100", children: row.ending }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4", children: row.ex ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-2 md:items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: row.ex.s, className: "text-sm text-gray-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: row.ex.p, className: "text-base text-black font-bold" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 italic", children: "Exception" }) })
        ] }, idx)) })
      ] }) })
    ] });
  };
  function GermanPluralsApp() {
    const [scrolled, setScrolled] = (0, import_react4.useState)(0);
    (0, import_react4.useEffect)(() => {
      const handleScroll = () => setScrolled(window.scrollY);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f0f0] text-black font-sans selection:bg-[#a3e635] selection:text-black overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-[#a3e635] border-b-4 border-black py-3 overflow-hidden whitespace-nowrap sticky top-0 z-50 shadow-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-marquee inline-block font-black text-xl uppercase tracking-widest", children: "Stellas Deutsch ⭐ Pluralformen ⭐ Keine Panik ⭐ Grammatik ist Macht ⭐ Stellas Deutsch ⭐ Pluralformen ⭐" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto px-4 py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "mb-20 text-center relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block bg-black text-white px-4 py-1 font-mono text-sm mb-4 border-2 border-[#a3e635] transform -rotate-2", children: "Guide #93" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-black mb-6 leading-tight uppercase relative z-10", children: [
            "Plurals",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white px-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black text-[#2563eb]", children: "in German" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl md:text-2xl font-bold max-w-2xl mx-auto leading-relaxed border-l-8 border-[#a3e635] pl-6 text-left bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black", children: [
            "There's no single rule. There's chaos, logic, and exceptions. But we'll sort it out.",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-normal font-mono mt-2 block text-gray-500", children: "Tap the words to hear how they sound." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "01", title: "The heart of the problem" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { title: "English vs German", color: "bg-[#fbcfe8]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mb-4", children: [
              "In English: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-black text-white px-2", children: "cat + s = cats" }),
              ". Simple, boring."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: "In German it's a construction kit: think child → children, only everywhere. The endings can be:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "list-none space-y-2 font-black text-lg", children: ["-(e)n", "-e", "-s", "-er", "∅ (no suffix)"].map((end) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { strokeWidth: 4, className: "text-[#2563eb]" }),
              " ",
              end
            ] }, end)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { title: "What it depends on", color: "bg-[#bae6fd]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Everything affects the ending:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 mt-4", children: ["Gender", "Ending", "Syllables", "Origin"].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border-2 border-black px-3 py-1 bg-white font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]", children: tag }, tag)) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "02", title: "The gender rule" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8 items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative bg-white border-4 border-black p-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black mb-2 text-blue-600 uppercase", children: "Masculine (Der) & neuter (Das)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold mb-4", children: [
                "Most often they get ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-yellow-300 px-1 border border-black", children: "-e" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center border-b-2 border-dashed border-gray-300 pb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "der Hund" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Hunde", className: "font-black" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center border-b-2 border-dashed border-gray-300 pb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "das Spiel" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Spiele", className: "font-black" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative group mt-8 md:mt-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[#fbcfe8] translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform border-4 border-black" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative bg-white border-4 border-black p-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black mb-2 text-pink-600 uppercase", children: "Feminine (Die)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold mb-4", children: [
                "Almost always ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-yellow-300 px-1 border border-black", children: "-(e)n" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center border-b-2 border-dashed border-gray-300 pb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Frau" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Frauen", className: "font-black" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center border-b-2 border-dashed border-gray-300 pb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Katze" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Katzen", className: "font-black" })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "03", title: "The magic of suffixes" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black text-white p-6 md:p-10 border-4 border-black shadow-[8px_8px_0px_0px_#fde047]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg mb-6 font-mono", children: "Suffix > gender. If you spot one of these tails, gender hardly matters anymore." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-black", children: [
            { s: "-nis", e: "-se", ex: "Geheimnisse" },
            { s: "-ling", e: "-e", ex: "Schwächlinge" },
            { s: "-tum", e: "-er + ¨", ex: "Altertümer" },
            { s: "-chen", e: "–", ex: "Kindchen" },
            { s: "-lein", e: "–", ex: "Kindlein" },
            { s: "-er", e: "–", ex: "Fahrer" }
          ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-4 border-4 border-white hover:border-[#a3e635] hover:bg-black hover:text-white transition-colors cursor-default group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 text-xs uppercase font-bold block mb-1", children: "Suffix" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-3xl font-black", children: item.s })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mb-2 group-hover:text-[#a3e635]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 text-xs uppercase font-bold block mb-1", children: "Plural" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl font-bold bg-[#a3e635] text-black px-2", children: item.e })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 pt-2 border-t-2 border-gray-200 group-hover:border-gray-700 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: `die ${item.ex}`, className: "text-sm" }) })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "04", title: "Summary table" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { title: "Gender navigator", className: "bg-[#f0f9ff]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: "Click the tabs to switch between the rules for each gender." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabbedTable, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "05", title: "The “S” rule" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-full bg-[#fde047] border-4 border-black p-6 flex flex-col items-center justify-center text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-9xl font-black", children: "S" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold mt-4 uppercase", children: "For loanwords and abbreviations" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-white p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs uppercase font-bold text-gray-500 mb-2", children: "Foreign words" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "das Kino" }),
              " → ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Kinos", className: "font-black" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-white p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs uppercase font-bold text-gray-500 mb-2", children: "Names" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "Julia" }),
              " → ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "Julias", className: "font-black" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-white p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs uppercase font-bold text-gray-500 mb-2", children: "Abbreviations" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die CD" }),
              " → ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die CDs", className: "font-black" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-white p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs uppercase font-bold text-gray-500 mb-2", children: "French/English" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "das Restaurant" }),
              " → ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakBtn, { text: "die Restaurants", className: "font-black" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { number: "06", title: "Test yourself" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-20 border-t-4 border-black pt-8 pb-12 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-block border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform hover:-rotate-1 transition-transform cursor-pointer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-black text-xl mb-2", children: "Stellas Deutsch" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-mono text-sm mb-4", children: "92 guides are already waiting for you" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "bg-black text-white w-full py-2 font-bold uppercase hover:bg-[#a3e635] hover:text-black transition-colors", children: "Get access" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-8 font-mono text-xs text-gray-500", children: "Design: Neobrutalism • Dev: React & Tailwind • Audio: WebSpeech API" })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = GermanPluralsApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
