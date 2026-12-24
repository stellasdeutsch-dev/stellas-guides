/* mini-g-160-3 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData4 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData4.node;
  var CircleCheck = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData5 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData5.node;
  var CircleX = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData6 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData6.node;
  var Info = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData7 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData7.node;
  var PanelsTopLeft = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Sparkles = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Trophy = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Volume2 = createLucideIcon(__iconData10);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var App = () => {
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [feedback, setFeedback] = (0, import_react4.useState)({});
    const [xp, setXp] = (0, import_react4.useState)(0);
    const speak = (text) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const connectors = [
      { word: "deshalb", translation: "поэтому", pos: "место 1 (инверсия)", example: "Er war krank, deshalb blieb er zu Hause.", level: "Neutral" },
      { word: "darum", translation: "поэтому, из-за этого", pos: "место 1 (инверсия)", example: "Ich habe Hunger, darum esse ich jetzt.", level: "Informal" },
      { word: "daher", translation: "оттого", pos: "место 1 (инверсия)", example: "Es regnete, daher fiel das Spiel aus.", level: "Neutral" },
      { word: "folglich", translation: "следовательно", pos: "место 1 (инверсия)", example: "Die Firma hat schlecht gewirtschaftet, folglich musste sie schließen.", level: "Formal (C1)" },
      { word: "also", translation: "значит, итак", pos: "место 1", example: "Es ist spät, also gehen wir.", level: "Colloquial" }
    ];
    const exercises = [
      {
        id: 1,
        type: "choice",
        question: 'Выберите наиболее подходящий союз для официального отчета (C1): "Die Absatzzahlen sind gesunken, _______ müssen wir die Strategie ändern."',
        options: ["also", "folglich", "und so"],
        correct: "folglich",
        explanation: 'Folglich – это коннектор высокого регистра (C1). Он идеально подходит для деловой переписки и отчетов, указывая на логическое следствие. Также помним про инверсию: глагол "müssen" идет сразу за союзом.'
      },
      {
        id: 2,
        type: "input",
        question: 'Дополните конструкцию усиления (8 букв, первая d): "Die Prüfung war _______ schwer, dass fast alle durchgefallen sind."',
        correct: "dermaßen",
        explanation: 'Здесь требуется усилитель (Intensivierer). "Dermaßen" или "derart" показывают крайнюю степень признака, которая привела к такому результату. "So" тоже грамматически возможно, но "dermaßen" звучит гораздо эмоциональнее и сильнее.'
      },
      {
        id: 3,
        type: "choice",
        question: 'Где стоит глагол после "dass"? "Ich war so müde, dass ich sofort einschlief."',
        options: ["На втором месте", "В самом конце", "На первом месте"],
        correct: "В самом конце",
        explanation: 'Конструкция "dass" всегда создает придаточное предложение (Nebensatz), а это значит, что изменяемая часть глагола отправляется в самый конец предложения.'
      }
    ];
    const handleAnswer = (id, val) => {
      const ex = exercises.find((e) => e.id === id);
      const isCorrect = val.toLowerCase().trim() === ex.correct.toLowerCase();
      setAnswers({ ...answers, [id]: val });
      setFeedback({ ...feedback, [id]: isCorrect ? "correct" : "wrong" });
      if (isCorrect && !answers[id]) {
        setXp((prev) => prev + 50);
        const totalSolved = Object.keys(answers).length + 1;
        setProgress(Math.round(totalSolved / exercises.length * 100));
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000000] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] animate-pulse", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-6 h-20 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-xl font-bold tracking-tight", children: [
            "Stellas Deutsch ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "2026" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden md:flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-4 h-4 text-yellow-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-medium", children: [
              xp,
              " XP"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-2 bg-white/10 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              className: "h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700",
              style: { width: `${progress}%` }
            }
          ) })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "relative z-10 max-w-5xl mx-auto px-6 py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-20 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50", children: "Konsekutive Sätze" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed", children: "Научитесь выражать следствие и результат на уровне B2-C1 с помощью современных конструкций." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center gap-4 mb-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `px-8 py-3 rounded-full transition-all ${activeTab === "theory" ? "bg-white text-black font-bold" : "bg-white/5 text-gray-400 hover:bg-white/10"}`,
              children: "Теория"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: `px-8 py-3 rounded-full transition-all ${activeTab === "practice" ? "bg-white text-black font-bold" : "bg-white/5 text-gray-400 hover:bg-white/10"}`,
              children: "Практика"
            }
          )
        ] }),
        activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in duration-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-blue-500/50 transition-colors group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelsTopLeft, { className: "text-blue-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Основные связки" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: connectors.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-2xl bg-black/40 border border-white/5 hover:bg-white/5 transition-all", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-bold text-blue-400 uppercase", children: c.word }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-400", children: c.level })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(c.example), className: "p-2 rounded-full hover:bg-blue-500/20 text-blue-400 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300 mb-2 italic", children: [
                  '"',
                  c.example,
                  '"'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 text-[11px] text-gray-500 uppercase tracking-widest", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.translation }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.pos })
                ] })
              ] }, i)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-purple-400" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Конструкция so...dass" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl mb-6", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "text-blue-300 text-lg", children: "so + Adj/Adv + dass" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-2 text-gray-300", children: [
                    '"Es war ',
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "so" }),
                    " kalt, ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "dass" }),
                    ' das Wasser gefror."'
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-sm leading-relaxed", children: [
                  "Помните: ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "dass" }),
                  " уводит глагол в самый конец предложения. Это классический Nebensatz. Если вы хотите усилить эффект, используйте слова-интенсификаторы."
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-white/10 backdrop-blur-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold mb-4 flex items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "text-yellow-500" }),
                  " Усилители (C1)"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 rounded-xl bg-white/5 border border-white/5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400 font-bold block", children: "dermaßen" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500", children: "настолько" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 rounded-xl bg-white/5 border border-white/5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400 font-bold block", children: "derart" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500", children: "до такой степени" })
                  ] })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden rounded-3xl border border-white/10 bg-white/5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white/10 text-xs uppercase tracking-widest text-gray-400", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-6", children: "Стиль речи" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-6", children: "Что использовать" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { className: "text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/5 hover:bg-white/5 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 font-medium text-blue-400", children: "Разговорный" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 text-gray-300", children: "also, und so, darum" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/5 hover:bg-white/5 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 font-medium text-purple-400", children: "Нейтральный" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 text-gray-300", children: "deshalb, daher, so...dass" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-white/5 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 font-medium text-yellow-500", children: "Формальный (C1+)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-6 text-gray-300", children: "folglich, dermaßen...dass" })
              ] })
            ] })
          ] }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-in slide-in-from-bottom-10 duration-700", children: exercises.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/5 border border-white/10 shadow-2xl relative overflow-hidden group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold shrink-0", children: idx + 1 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg mb-6 leading-relaxed text-gray-200", children: ex.question }),
              ex.type === "choice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3", children: ex.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handleAnswer(ex.id, opt),
                  className: `px-6 py-2 rounded-xl border transition-all ${answers[ex.id] === opt ? opt === ex.correct ? "bg-green-500/20 border-green-500 text-green-400" : "bg-red-500/20 border-red-500 text-red-400" : "bg-white/5 border-white/10 hover:border-white/30"}`,
                  children: opt
                },
                opt
              )) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "input",
                  {
                    type: "text",
                    placeholder: "Ваш ответ...",
                    className: "bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex-1 focus:outline-none focus:border-blue-500 transition-colors",
                    onKeyDown: (e) => e.key === "Enter" && handleAnswer(ex.id, e.target.value)
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => handleAnswer(ex.id, e.target.previousSibling.value),
                    className: "px-6 py-2 bg-white text-black font-bold rounded-xl hover:bg-blue-400 transition-colors",
                    children: "Проверить"
                  }
                )
              ] }),
              feedback[ex.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-6 rounded-2xl animate-in zoom-in duration-300 ${feedback[ex.id] === "correct" ? "bg-green-500/10 border border-green-500/20" : "bg-red-500/10 border border-red-500/20"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
                  feedback[ex.id] === "correct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-bold ${feedback[ex.id] === "correct" ? "text-green-500" : "text-red-500"}`, children: feedback[ex.id] === "correct" ? "Richtig!" : "Leider falsch..." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300 leading-relaxed", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "inline-block w-4 h-4 mr-2 text-blue-400" }),
                  ex.explanation
                ] })
              ] })
            ] })
          ] })
        ] }, ex.id)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "fixed bottom-8 left-1/2 -translate-x-1/2 z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black/60 backdrop-blur-2xl border border-white/10 px-6 py-3 rounded-full flex items-center gap-6 shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex -space-x-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-full border-2 border-black bg-gradient-to-tr ${i % 2 === 0 ? "from-blue-500 to-cyan-400" : "from-purple-500 to-pink-500"}` }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-gray-400 uppercase tracking-tighter", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-bold mr-1", children: xp }),
          "Punkte gesammelt"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-[1px] bg-white/20" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "text-blue-400 text-xs font-bold hover:text-white transition-colors flex items-center gap-1", children: [
          "WEITER ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })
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
