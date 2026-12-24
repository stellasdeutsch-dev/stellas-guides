/* mini-g-156 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData = {
    name: "award",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
          key: "1yiouv"
        }
      ],
      ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
    ]
  };
  __iconData.node;
  var Award = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var BookOpen = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData3 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData3.node;
  var ChevronRight = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData4 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData4.node;
  var Info = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mouse-pointer-2.mjs
  var __iconData5 = {
    name: "mouse-pointer-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",
          key: "ptkub"
        }
      ]
    ]
  };
  __iconData5.node;
  var MousePointer2 = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Sparkles = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Volume2 = createLucideIcon(__iconData7);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var GlassCard = ({ children, className = "", delay = "0" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: `bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl p-6 md:p-8 transition-all duration-700 hover:shadow-2xl hover:translate-y-[-4px] animate-fadeIn ${className}`,
      style: { animationDelay: `${delay}ms`, animationFillMode: "both" },
      children
    }
  );
  var GlowText = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `relative inline-block ${className}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 blur-lg bg-blue-400/30 -z-10" }),
    children
  ] });
  function App() {
    const [activeStep, setActiveStep] = (0, import_react4.useState)(0);
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react4.useState)({ score: 0, total: 3 });
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const speak = (text) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const [answers, setAnswers] = (0, import_react4.useState)({ q1: null, q2: "", q3: null });
    const [feedback, setFeedback] = (0, import_react4.useState)({ q1: "", q2: "", q3: "" });
    const checkQ1 = (choice) => {
      setAnswers({ ...answers, q1: choice });
      if (choice === "als dass") {
        setFeedback({ ...feedback, q1: "Richtig! ✅ Здесь разные подлежащие: 'Der Film' и 'die Kinder'. Поэтому мы обязаны использовать 'als dass' + Konjunktiv II." });
      } else {
        setFeedback({ ...feedback, q1: "Nicht ganz... ❌ Посмотри на подлежащие: Фильм (он) и Дети (они). Они разные! В этом случае 'um... zu' использовать нельзя." });
      }
    };
    const checkQ2 = () => {
      const isCorrect = answers.q2.toLowerCase().trim().includes("könnte");
      if (isCorrect) {
        setFeedback({ ...feedback, q2: "Perfekt! ✅ Именно Konjunktiv II (könnte) передает нереальность следствия в конструкции 'als dass'." });
      } else {
        setFeedback({ ...feedback, q2: "Fast... ❌ Нам нужен Konjunktiv II глагола 'können' для подлежащего 'man'. Правильный ответ – 'könnte'." });
      }
    };
    const checkQ3 = (choice) => {
      setAnswers({ ...answers, q3: choice });
      if (choice === "um...zu") {
        setFeedback({ ...feedback, q3: "Super! ✅ Подлежащее одно и то же (ich), поэтому 'um... zu' – самый элегантный и правильный вариант здесь." });
      } else {
        setFeedback({ ...feedback, q3: "Ммм, не совсем. ❌ Хотя грамматически 'als dass' возможен, если подлежащее совпадает, немецкий язык всегда предпочитает более компактный 'um... zu'." });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 pointer-events-none -z-10 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px] animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-5%] right-[-5%] w-[50%] h-[50%] bg-purple-200/30 rounded-full blur-[120px] animate-pulse", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-white/60 backdrop-blur-md border-b border-gray-200/50 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg", children: "S" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold tracking-tight text-lg", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden sm:block h-2 w-32 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              className: "h-full bg-blue-500 transition-all duration-500",
              style: { width: `${activeStep / 4 * 100}%` }
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-gray-500", children: "Level: C1 Expert" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-6 py-12 space-y-24 pb-32", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 font-medium text-sm animate-bounce", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }),
            " Irreale Folgesätze"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-bold tracking-tight", children: [
            "“Слишком… ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowText, { className: "text-blue-600", children: "чтобы" }),
            "…” ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "по-немецки"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed", children: "Разбираем конструкции, которые делают твою речь на уровне B2-C1 по-настоящему профессиональной." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col md:flex-row gap-8 items-center", delay: "200", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-500" }),
              " Что это вообще?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg text-gray-600", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-black italic", children: "Irreale Folgesätze" }),
              " – это предложения, в которых причина делает результат невозможным. Условие просто невыполнимо."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-orange-50 rounded-2xl border border-orange-100 text-orange-800 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Важно:" }),
              " Это конструкции для выражения высокой степени качества, которая препятствует действию."
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-1/3 bg-gray-900 rounded-2xl p-6 text-white font-mono text-sm relative overflow-hidden group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute top-2 right-2 flex gap-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-red-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-yellow-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-green-500" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mt-4", children: "// Пример смысла" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-blue-300", children: '"Der Text ist zu schwer..."' }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-red-300", children: "Result: Impossible ❌" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointer2, { className: "animate-bounce text-blue-400", size: 20 }) })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-gray-200" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-400 uppercase tracking-widest", children: "Конструкция #1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-gray-200" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { delay: "400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2 text-blue-600 italic", children: "zu + Adjektiv, als dass + Konjunktiv II" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Используется при разных подлежащих или в официальном стиле." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold uppercase", children: "Formal" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 bg-white border border-gray-100 rounded-2xl shadow-sm", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-gray-400 mb-2 uppercase tracking-tighter", children: "Formula" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "text-blue-600 font-bold block", children: "zu + Adj, als dass + [Subjekt] + Konj. II" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 bg-blue-600 rounded-2xl text-white shadow-xl group cursor-pointer overflow-hidden relative", onClick: () => speak("Der Text ist zu kompliziert, als dass Anfänger ihn verstehen könnten."), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs opacity-70 uppercase tracking-widest", children: "Example" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "animate-pulse" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg font-medium", children: [
                    '"Der Text ist zu kompliziert, als dass Anfänger ihn verstehen ',
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "underline decoration-blue-300", children: "könnten" }),
                    '."'
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-80 mt-2", children: "→ Текст слишком сложный, чтобы новички могли его понять." })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-50 rounded-2xl p-6 border border-dashed border-gray-300 flex flex-col justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" }),
                  "Для формальной письменной речи (С1)."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" }),
                  "Когда в главном и придаточном разные субъекты."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: "Konjunktiv II" }),
                  " обязателен!"
                ] })
              ] }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-gray-200" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-400 uppercase tracking-widest", children: "Конструкция #2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-gray-200" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { delay: "600", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2 text-indigo-600 italic", children: "zu + Adjektiv, um … zu" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Универсальная, компактная и наиболее частотная." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold uppercase", children: "Universal" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 bg-white border border-gray-100 rounded-2xl shadow-sm", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-gray-400 mb-2 uppercase tracking-tighter", children: "Formula" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "text-indigo-600 font-bold block", children: "zu + Adj, um + [Objekt] + zu + Inf." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 bg-indigo-600 rounded-2xl text-white shadow-xl group cursor-pointer overflow-hidden relative", onClick: () => speak("Der Kaffee ist zu heiß, um ihn zu trinken."), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs opacity-70 uppercase tracking-widest", children: "Example" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "animate-pulse" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg font-medium", children: [
                    '"Der Kaffee ist zu heiß, um ihn ',
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "underline decoration-indigo-300", children: "zu trinken" }),
                    '."'
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-80 mt-2", children: "→ Кофе слишком горячий, чтобы его пить." })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-50 rounded-2xl p-6 border border-dashed border-gray-300 flex flex-col justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" }),
                  "Используется, если подлежащее ОДИНАКОВОЕ или это любой человек (man)."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" }),
                  "Разговорный и нейтральный стиль."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 text-sm text-gray-600", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" }),
                  "Konjunktiv НЕ нужен."
                ] })
              ] }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-center", children: "Сравниваем в деталях" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto rounded-3xl border border-gray-200 bg-white/50 shadow-sm backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-gray-100/80", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 font-bold border-b text-sm uppercase tracking-wider text-gray-500", children: "Конструкция" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 font-bold border-b text-sm uppercase tracking-wider text-gray-500", children: "Контекст" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 font-bold border-b text-sm uppercase tracking-wider text-gray-500", children: "Подлежащее" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-blue-50/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b font-mono text-blue-600", children: "als dass + Konj. II" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b", children: "Формально, экзамены C1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b text-red-500", children: "РАЗНЫЕ" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-indigo-50/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b font-mono text-indigo-600", children: "um ... zu" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b", children: "Разговор, нейтрально" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b text-green-500", children: "ОДИНАКОВЫЕ" })
              ] })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800", children: "Частые спутники “zu”:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-4", children: ["schwierig", "kompliziert", "teuer", "gefährlich", "laut"].map((adj, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center font-semibold text-gray-600 hover:scale-105 transition-transform hover:shadow-md cursor-default", children: adj }, idx)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-12 py-12 border-t border-gray-200", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "mx-auto text-yellow-500", size: 48 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Проверь себя" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 italic", children: "Справишься с уровнем C1?" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "space-y-6 border-l-4 border-l-blue-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-blue-600 font-bold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }),
              " Задание 1: Выбери конструкцию"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl", children: '"Der Film ist zu kompliziert, _______ die Kinder ihn verstehen könnten."' }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => checkQ1("um...zu"),
                  className: `px-6 py-3 rounded-xl border-2 transition-all ${answers.q1 === "um...zu" ? "border-red-500 bg-red-50" : "border-gray-200 hover:border-blue-300"}`,
                  children: "um ... zu"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => checkQ1("als dass"),
                  className: `px-6 py-3 rounded-xl border-2 transition-all ${answers.q1 === "als dass" ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 hover:border-blue-300"}`,
                  children: "als dass"
                }
              )
            ] }),
            feedback.q1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-xl text-sm leading-relaxed animate-fadeIn ${answers.q1 === "als dass" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: feedback.q1 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "space-y-6 border-l-4 border-l-purple-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-purple-600 font-bold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 }),
              " Задание 2: Магия Konjunktiv II"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl", children: '"Die Musik ist zu laut, als dass man sich unterhalten _________."' }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "Впиши глагол (können)",
                  className: "flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 outline-none focus:border-purple-400",
                  value: answers.q2,
                  onChange: (e) => setAnswers({ ...answers, q2: e.target.value })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: checkQ2,
                  className: "px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors shadow-lg",
                  children: "Check"
                }
              )
            ] }),
            feedback.q2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-xl text-sm leading-relaxed animate-fadeIn ${feedback.q2.includes("Perfekt") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: feedback.q2 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "space-y-6 border-l-4 border-l-indigo-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-indigo-600 font-bold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }),
              " Задание 3: Элегантность речи"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-700", children: [
              "Я слишком устал, чтобы идти гулять. ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-black font-semibold italic text-2xl", children: '"Ich bin zu müde, ________ spazieren zu gehen."' })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => checkQ3("um...zu"),
                  className: `px-6 py-3 rounded-xl border-2 transition-all ${answers.q3 === "um...zu" ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 hover:border-indigo-300"}`,
                  children: "um ... zu"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => checkQ3("als dass"),
                  className: `px-6 py-3 rounded-xl border-2 transition-all ${answers.q3 === "als dass" ? "border-yellow-500 bg-yellow-50 text-yellow-700" : "border-gray-200 hover:border-indigo-300"}`,
                  children: "als dass"
                }
              )
            ] }),
            feedback.q3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-xl text-sm leading-relaxed animate-fadeIn ${answers.q3 === "um...zu" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`, children: feedback.q3 })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "relative h-64 flex items-center justify-center overflow-hidden rounded-[3rem] bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 opacity-20", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 right-0 w-48 h-48 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative text-center z-10 space-y-4 px-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl md:text-5xl font-bold", children: "Готово! Теперь ты профи." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-100", children: '"Deine Deutschkenntnisse sind zu gut, um sie nicht zu nutzen!"' }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  speak("Deine Deutschkenntnisse sind zu gut, um sie nicht zu nutzen!");
                },
                className: "px-8 py-3 bg-white text-blue-600 rounded-full font-bold shadow-xl hover:scale-105 transition-transform",
                children: "Пройти еще раз"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 bg-white border-t border-gray-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto px-6 text-center text-gray-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas Deutsch. Все права защищены. Сделано для истинных ценителей немецкого языка." }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: #d1d1d1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
