/* mini-g-140 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData2 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData2.node;
  var ChevronRight = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData3 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData3.node;
  var CircleCheck = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData4 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData4.node;
  var CircleExclamationPoint = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData7 = {
    name: "trophy",
    size: 24,
    node: [
      ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
      ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
      ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
      ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
    ]
  };
  __iconData7.node;
  var Trophy = createLucideIcon(__iconData7);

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
  var App = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("theory");
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showFeedback, setShowFeedback] = (0, import_react4.useState)(null);
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const speak = (text) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const adjectivesWithPreps = [
      { adj: "abhängig", prep: "von", case: "Dativ", example: "Ich bin vom Wetter abhängig." },
      { adj: "stolz", prep: "auf", case: "Akkusativ", example: "Wir sind stolz auf dich." },
      { adj: "interessiert", prep: "an", case: "Dativ", example: "Er ist an Sprachen interessiert." },
      { adj: "bereit", prep: "zu", case: "Dativ", example: "Sie ist zu allem bereit." },
      { adj: "bekannt", prep: "für", case: "Akkusativ", example: "Berlin ist bekannt für Currywurst." },
      { adj: "zufrieden", prep: "mit", case: "Dativ", example: "Ich bin mit dem Ergebnis zufrieden." }
    ];
    const exercises = [
      {
        id: 1,
        type: "select",
        question: 'Wähle die richtige Präposition: "Ich bin sehr stolz ___ meine Fortschritte."',
        options: ["auf", "von", "über", "an"],
        correct: "auf",
        explanation: 'The adjective "stolz" always takes the preposition "auf" with Akkusativ. English is proud “of”, German is proud “on”. Remember: "stolz auf jemanden/etwas (Akk) sein".'
      },
      {
        id: 2,
        type: "input",
        question: 'Ergänze das Partizip II: "Die in Deutschland ________ (geboren) Schriftstellerin lebt jetzt in Paris."',
        correct: "geborene",
        explanation: 'Here a participle describes a noun and stands in front of it. "Schriftstellerin" is feminine, singular, nominative case (Nominativ), with the definite article "die", so the participle ends in "-e".'
      },
      {
        id: 3,
        type: "select",
        question: "Welcher Satz ist richtig?",
        options: [
          "Der an einer Lösung arbeitende Mann hat Erfahrung.",
          "Der an eine Lösung arbeitende Mann hat Erfahrung.",
          "Der an einen Lösung arbeitende Mann hat Erfahrung."
        ],
        correct: "Der an einer Lösung arbeitende Mann hat Erfahrung.",
        explanation: 'The verb "arbeiten" takes "an + Dativ". The word "Lösung" is feminine, so in Dativ the article changes to "einer". "Arbeitende" is Partizip I and describes a process.'
      }
    ];
    const handleAnswer = (exId, answer) => {
      const ex = exercises.find((e) => e.id === exId);
      const isCorrect = answer.toLowerCase().trim() === ex.correct.toLowerCase();
      if (isCorrect) {
        setScore((prev) => prev + 1);
        setProgress((prev) => Math.min(prev + 100 / exercises.length, 100));
      }
      setShowFeedback({
        id: exId,
        isCorrect,
        explanation: ex.explanation
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000000] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] animate-pulse delay-700" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 group cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gradient-to-tr from-blue-500 to-purple-500 p-2 rounded-xl group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(59,130,246,0.5)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20, className: "text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl tracking-tight", children: [
            "Stellas Deutsch ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "2026" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-6 text-sm font-medium", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveSection("theory"),
              className: `${activeSection === "theory" ? "text-blue-400" : "text-gray-400"} hover:text-white transition-colors`,
              children: "Theorie"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveSection("practice"),
              className: `${activeSection === "practice" ? "text-blue-400" : "text-gray-400"} hover:text-white transition-colors`,
              children: "Praxis"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "relative z-10 max-w-5xl mx-auto px-6 py-12", children: activeSection === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500", children: "Adjektive & Präpositionen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed", children: "Dive into native German: from simple pairs to complex C1 participle constructions." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4", children: "Why does it matter?" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 leading-relaxed", children: [
              "In conversation these pairs make your meaning clear. Instead of the boring “Ich bin interessiert”, say: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "span",
                {
                  onClick: () => speak("Ich bin an neuen Technologien interessiert."),
                  className: "text-blue-300 italic cursor-pointer hover:underline flex items-center gap-2 mt-2",
                  children: [
                    "„Ich bin an neuen Technologien interessiert.“ ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4", children: "The “twins” of the language" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 leading-relaxed", children: "Adjectives with fixed prepositions are inseparable companions. Forget the preposition and the phrase falls apart." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-400" }),
            " Guide to the pairs"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white/10 text-gray-300 text-sm uppercase tracking-wider", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-6 py-4 font-semibold", children: "Adjektiv + Präp." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-6 py-4 font-semibold", children: "Kasus" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-6 py-4 font-semibold", children: "Beispiel" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-6 py-4 font-semibold" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { className: "divide-y divide-white/5", children: adjectivesWithPreps.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-white/5 transition-colors group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "px-6 py-4 font-medium text-blue-300", children: [
                item.adj,
                " ",
                item.prep
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-6 py-4 text-gray-400", children: item.case }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "px-6 py-4 text-sm text-gray-300 italic", children: [
                '"',
                item.example,
                '"'
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => speak(item.example),
                  className: "p-2 rounded-full hover:bg-blue-500/20 text-gray-500 hover:text-blue-400 transition-all",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                }
              ) })
            ] }, idx)) })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-12 py-12 border-t border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto text-center space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-500/20 text-blue-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest", children: "Advanced" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Participles (Partizipien)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "These are verbs turned into adjectives. They make your German academic and precise." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 bg-gradient-to-b from-blue-900/10 to-transparent p-8 rounded-3xl border border-blue-500/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-blue-400 flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-blue-400 animate-ping" }),
                "Partizip I (process)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm italic", children: "The action is happening right now." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-black/40 rounded-2xl border border-white/5 font-mono text-sm leading-relaxed", children: [
                "Der ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-300", children: "lachende" }),
                " Mann trinkt Kaffee. ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                "(The laughing man)"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 bg-gradient-to-b from-purple-900/10 to-transparent p-8 rounded-3xl border border-purple-500/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-purple-400 flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-purple-400" }),
                "Partizip II (result)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm italic", children: "A finished state." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-black/40 rounded-2xl border border-white/5 font-mono text-sm leading-relaxed", children: [
                "Die ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-300", children: "geschlossene" }),
                " Tür blockiert den Weg. ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                "(The closed door)"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-10 rounded-[40px] border border-white/10 relative overflow-hidden group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 120 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-6 flex items-center gap-2", children: "Partizipialkonstruktionen: “smart” German" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300 mb-6 leading-relaxed", children: "German loves to pack whole sentences into a “compact parcel” in front of the noun. The longer the construction, the more native it sounds in formal language." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-blue-400 mb-1 uppercase tracking-widest font-bold", children: "Standard" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 italic font-serif text-lg", children: '"Der Laden, der vor einem Jahr eröffnet wurde..."' })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "text-gray-600" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-green-400 mb-1 uppercase tracking-widest font-bold", children: "Native C1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white font-bold text-lg", children: '"Der vor einem Jahr eröffnete Laden..."' })
              ] })
            ] }) })
          ] })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row justify-between items-center gap-6 mb-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Interaktive Übungen" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Put the theory into practice." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-3xl font-bold text-blue-400", children: [
                score,
                "/",
                exercises.length
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[10px] uppercase tracking-widest text-gray-500 font-bold", children: "Ergebnis" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-3 bg-white/10 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000",
                style: { width: `${progress}%` }
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-12 max-w-3xl mx-auto", children: [
          exercises.map((ex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-8 rounded-[32px] border ${showFeedback?.id === ex.id ? showFeedback.isCorrect ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5" : "border-white/10 bg-white/5 shadow-xl"} transition-all duration-500`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-gray-400", children: [
                "0",
                index + 1
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-medium", children: ex.question })
            ] }),
            ex.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid sm:grid-cols-2 gap-4", children: ex.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: showFeedback?.id === ex.id,
                onClick: () => handleAnswer(ex.id, opt),
                className: `p-4 rounded-2xl text-left transition-all border ${showFeedback?.id === ex.id ? opt === ex.correct ? "bg-green-500/20 border-green-500/50 text-white" : "bg-white/5 border-white/5 text-gray-500" : "bg-white/5 border-white/10 hover:border-blue-500/50 hover:bg-white/10"}`,
                children: opt
              },
              opt
            )) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  disabled: showFeedback?.id === ex.id,
                  onKeyDown: (e) => e.key === "Enter" && handleAnswer(ex.id, e.target.value),
                  placeholder: "Your answer...",
                  className: "flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-colors"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  disabled: showFeedback?.id === ex.id,
                  className: "bg-blue-600 hover:bg-blue-500 px-6 rounded-2xl font-bold transition-colors",
                  onClick: (e) => {
                    const val = e.target.previousSibling.value;
                    handleAnswer(ex.id, val);
                  },
                  children: "Prüfen"
                }
              )
            ] }),
            showFeedback?.id === ex.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-8 p-6 rounded-2xl animate-in zoom-in duration-300 ${showFeedback.isCorrect ? "bg-green-500/10 text-green-200" : "bg-red-500/10 text-red-200"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              showFeedback.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold", children: showFeedback.isCorrect ? "Richtig!" : "Leider falsch..." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90 leading-relaxed", children: showFeedback.explanation })
              ] })
            ] }) })
          ] }, ex.id)),
          progress === 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center p-12 bg-gradient-to-tr from-yellow-500/20 to-orange-500/20 rounded-[40px] border border-yellow-500/30 animate-bounce mt-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 64, className: "mx-auto text-yellow-500 mb-6" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-2", children: "Ausgezeichnet!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300", children: "You've mastered C1 constructions." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  setProgress(0);
                  setScore(0);
                  setShowFeedback(null);
                },
                className: "mt-6 text-blue-400 hover:underline font-bold",
                children: "Noch einmal versuchen?"
              }
            )
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "border-t border-white/10 py-12 mt-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm", children: "© 2026 Stellas Deutsch. All rights reserved." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-8 text-xs uppercase tracking-widest font-bold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Level B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Interactive Learning" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grammar Engine" })
        ] })
      ] }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
