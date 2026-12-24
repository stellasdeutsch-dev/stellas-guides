/* mini-g-161-2 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData = {
    name: "book-open",
    size: 24,
    node: [
      ["path", { d: "M12 5v16", key: "1f6ucr" }],
      [
        "path",
        {
          d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
          key: "1hjely"
        }
      ]
    ]
  };
  __iconData.node;
  var BookOpen = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData2 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData2.node;
  var CircleCheck = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData3 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData3.node;
  var CircleX = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData4 = {
    name: "graduation-cap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
          key: "j76jl0"
        }
      ],
      ["path", { d: "M22 10v6", key: "1lu8f3" }],
      ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
    ]
  };
  __iconData4.node;
  var GraduationCap = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData5 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData5.node;
  var Info = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData6 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData6.node;
  var PanelsTopLeft = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData7 = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr"
        }
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
    ],
    aliases: ["stars"]
  };
  __iconData7.node;
  var Sparkles = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Volume2 = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData9 = {
    name: "zap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
          key: "1ozidm"
        }
      ]
    ]
  };
  __iconData9.node;
  var Zap = createLucideIcon(__iconData9);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var THEORY_DATA = [
    {
      id: "base",
      title: "База: Равенство vs Неравенство",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelsTopLeft, { className: "w-6 h-6 text-blue-400" }),
      content: [
        { type: "rule", text: "⚖️ Равенство: so + Adj/Adv + wie", example: "Das Ergebnis ist so klar wie erwartet." },
        { type: "rule", text: "🚫 Неравенство: nicht so … wie", example: "Die Lösung ist nicht so elegant wie gedacht." },
        { type: "rule", text: "📈 Сравнение: Komparativ + als", example: "Die neue Methode ist effizienter als die alte." }
      ]
    },
    {
      id: "forms",
      title: "Степени сравнения (Формы)",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6 text-purple-400" }),
      content: [
        { type: "text", text: "Komparativ: Adj + -er (schneller, tiefer)" },
        { type: "text", text: "Superlativ: am + -sten (предикативно) или der/die/das + -st- (атрибутивно)" },
        { type: "note", text: "💡 После -d/-t/-s/-ß/-z добавляем -esten: am lautesten." }
      ]
    },
    {
      id: "je-desto",
      title: "Коррелятив: Je … desto/umso",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-6 h-6 text-yellow-400" }),
      content: [
        { type: "formula", text: "Je + Komparativ, desto/umso + Komparativ" },
        { type: "example", text: "Je klarer die Daten, desto sicherer die Entscheidung." }
      ]
    }
  ];
  var IRREGULAR_FORMS = [
    { p: "gut", k: "besser", s: "am besten" },
    { p: "viel", k: "mehr", s: "am meisten" },
    { p: "hoch", k: "höher", s: "am höchsten" },
    { p: "nah", k: "näher", s: "am nächsten" },
    { p: "groß", k: "größer", s: "am größten" }
  ];
  var EXERCISES = [
    {
      id: 1,
      type: "choice",
      question: "Выберите правильную конструкцию для равенства:",
      options: ["so mehr als", "so schön wie", "schöner als", "genauso schön als"],
      correct: 1,
      explanation: 'В немецком языке для равенства используется связка "so + прилагательное + wie". Союз "als" используется только при неравенстве (Komparativ).'
    },
    {
      id: 2,
      type: "input",
      question: 'Дополните предложение (уровень C1): "Je komplexer das Problem ist, ___ schwieriger ist die Lösung."',
      placeholder: "Введите слово...",
      correct: ["desto", "umso"],
      explanation: 'В парном союзе "je... desto/umso" вторая часть всегда начинается с "desto" или "umso", после которых сразу идет прилагательное в сравнительной степени.'
    },
    {
      id: 3,
      type: "transform",
      question: 'Поставьте "teuer" в правильную форму Komparativ:',
      options: ["teuerer", "teurer", "am teuersten"],
      correct: 1,
      explanation: 'Прилагательные на -el, -auer и -euer (как dunkel, sauer, teuer) теряют букву "e" в основе при образовании сравнительной степени (Komparativ).'
    }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [quizState, setQuizState] = (0, import_react4.useState)({});
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const speak = (text) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const handleQuizSubmit = (id, value) => {
      setQuizState((prev) => ({ ...prev, [id]: value }));
      const answeredCount = Object.keys({ ...quizState, [id]: value }).length;
      setProgress(answeredCount / EXERCISES.length * 100);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse delay-700" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed top-0 w-full z-50 border-b border-white/10 backdrop-blur-xl bg-black/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-6 h-16 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 group cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg tracking-tight", children: "STELLA 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `text-sm font-medium transition-colors ${activeTab === "theory" ? "text-blue-400" : "text-gray-400 hover:text-white"}`,
              children: "Теория"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: `text-sm font-medium transition-colors ${activeTab === "practice" ? "text-blue-400" : "text-gray-400 hover:text-white"}`,
              children: "Практика"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "relative pt-32 pb-20 px-6 max-w-5xl mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-blue-400 mb-6 animate-bounce", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Уровень B2 – C1" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent", children: [
            "Сравнения ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            " по-немецки"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: [
            "Освой искусство сравнения на профессиональном уровне. ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            " Быстро. Четко. Интерактивно."
          ] })
        ] }),
        activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-2 gap-6", children: THEORY_DATA.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform", children: block.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: block.title })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: block.content.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group/item", children: [
              item.type === "rule" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-xl bg-white/5 border border-white/5 group-hover/item:bg-white/10 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium mb-2 text-blue-300", children: item.text }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { className: "text-gray-300 italic", children: [
                    '"',
                    item.example,
                    '"'
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(item.example), className: "p-2 text-gray-500 hover:text-white transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
                ] })
              ] }),
              item.type === "formula" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center py-4 px-2 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-mono text-blue-400 text-lg font-bold", children: item.text }) }),
              item.type === "note" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-yellow-400/80 bg-yellow-400/5 p-3 rounded-lg border border-yellow-400/10 italic", children: item.text })
            ] }, idx)) })
          ] }, block.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-purple-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Нерегулярные формы" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-3 gap-4 text-center text-sm font-medium text-gray-400 mb-4 border-b border-white/5 pb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Positiv" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Komparativ" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Superlativ" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: IRREGULAR_FORMS.map((form, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-3 gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group cursor-default", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: form.p }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 font-bold", children: form.k }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400 font-bold", children: form.s })
            ] }, i)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-2", children: "Усилители" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-400 leading-relaxed", children: [
                "Используйте ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "viel, deutlich, weit, erheblich" }),
                " перед Komparativ, чтобы подчеркнуть разницу."
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 rounded-3xl bg-gradient-to-br from-purple-600/20 to-transparent border border-white/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-2", children: "Нарастание" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-400 leading-relaxed", children: [
                "Конструкция ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400", children: "immer + Komparativ" }),
                ' показывает динамику: "Es wird immer wärmer".'
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 rounded-3xl bg-gradient-to-br from-yellow-600/20 to-transparent border border-white/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-2", children: "Абсолютный лидер" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-400 leading-relaxed", children: [
                "Слова ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-yellow-400", children: "mit Abstand" }),
                " делают Superlativ еще сильнее."
              ] })
            ] })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-in zoom-in-95 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Тренажёр навыков" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-mono text-blue-400", children: [
                Math.round(progress),
                "% завершено"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-full bg-white/5 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]",
                style: { width: `${progress}%` }
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            EXERCISES.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-start justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm", children: idx + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-medium leading-relaxed", children: ex.question })
              ] }) }),
              ex.type === "choice" || ex.type === "transform" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3", children: ex.options.map((opt, i) => {
                const isSelected = quizState[ex.id] === i;
                const isCorrect = ex.correct === i;
                const showResult = quizState[ex.id] !== void 0;
                let classes = "p-4 rounded-2xl border transition-all duration-300 text-left flex justify-between items-center ";
                if (!showResult) {
                  classes += "bg-white/5 border-white/10 hover:bg-white/10 hover:border-blue-500/50";
                } else {
                  if (isCorrect) classes += "bg-green-500/10 border-green-500/50 text-green-400";
                  else if (isSelected) classes += "bg-red-500/10 border-red-500/50 text-red-400";
                  else classes += "bg-white/5 border-white/10 opacity-50";
                }
                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    disabled: showResult,
                    onClick: () => handleQuizSubmit(ex.id, i),
                    className: classes,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                      showResult && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }),
                      showResult && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18 })
                    ]
                  },
                  i
                );
              }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "input",
                    {
                      type: "text",
                      disabled: quizState[ex.id] !== void 0,
                      placeholder: ex.placeholder,
                      onKeyDown: (e) => {
                        if (e.key === "Enter") handleQuizSubmit(ex.id, e.target.value.trim().toLowerCase());
                      },
                      className: "w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-colors"
                    }
                  ),
                  quizState[ex.id] === void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 uppercase tracking-widest font-bold", children: "Нажми Enter" })
                ] }),
                quizState[ex.id] !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl border ${ex.correct.includes(quizState[ex.id]) ? "bg-green-500/10 border-green-500/50 text-green-400" : "bg-red-500/10 border-red-500/50 text-red-400"}`, children: ex.correct.includes(quizState[ex.id]) ? "Правильно!" : `Не совсем. Правильный ответ: ${ex.correct[0]}` })
              ] }),
              quizState[ex.id] !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10 animate-in slide-in-from-top-2 duration-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-400 flex-shrink-0", size: 20 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold text-blue-300 mb-1", children: "Почему это так?" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-400 leading-relaxed italic", children: ex.explanation })
                ] })
              ] }) })
            ] }, ex.id)),
            progress === 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-10 rounded-3xl bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-green-500/30 text-center animate-in zoom-in duration-700", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 32 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-2", children: "Отличная работа!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300 mb-8", children: "Вы освоили тему сравнений на уровне эксперта." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => {
                    setQuizState({});
                    setProgress(0);
                  },
                  className: "px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform",
                  children: "Пройти еще раз"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 border-t border-white/10 text-center text-gray-500 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas Deutsch – Твой путь к идеальному немецкому" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-from-bottom-4 { from { transform: translateY(1rem); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes zoom-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-in { animation: fade-in 0.5s ease-out; }
        .slide-in-from-bottom-4 { animation: slide-in-from-bottom-4 0.6s ease-out; }
        .zoom-in-95 { animation: zoom-in 0.5s ease-out; }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
