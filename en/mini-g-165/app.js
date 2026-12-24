/* mini-g-165 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs
  var __iconData = {
    name: "arrow-right-left",
    size: 24,
    node: [
      ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
      ["path", { d: "M20 7H4", key: "zbl0bi" }],
      ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
      ["path", { d: "M4 17h16", key: "g4d7ey" }]
    ]
  };
  __iconData.node;
  var ArrowRightLeft = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData5 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData5.node;
  var CircleExclamationPoint = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData6 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData6.node;
  var CircleX = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData7 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData7.node;
  var Target = createLucideIcon(__iconData7);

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
  var speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };
  var App = () => {
    const [activeStep, setActiveStep] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [exerciseStates, setExerciseStates] = (0, import_react4.useState)({});
    const exercises = [
      {
        id: 1,
        type: "choice",
        question: 'How do you correctly replace the sentence "Weil er krank war, blieb er zu Hause"?',
        options: [
          { id: "a", text: "Trotz seiner Krankheit blieb er zu Hause.", correct: false, explanation: '"Trotz" is used for concessions (although), but here we have a cause (weil). You need the preposition "Wegen".' },
          { id: "b", text: "Wegen seiner Krankheit blieb er zu Hause.", correct: true, explanation: 'Correct! The preposition "Wegen" takes the Genitiv. The verb "krank sein" becomes the noun "die Krankheit".' },
          { id: "c", text: "Aufgrund er ist krank blieb er zu Hause.", correct: false, explanation: 'That\'s a grammar mistake. "Aufgrund" (Genitiv) has to be followed by a noun, not a subordinate clause.' }
        ],
        germanPhrase: "Wegen seiner Krankheit blieb er zu Hause."
      },
      {
        id: 2,
        type: "input",
        question: 'Turn the sentence into Nominalstil: "Er hat entschieden, im Ausland zu studieren."',
        template: "Seine __________ zum Studium im Ausland.",
        correctAnswer: "Entscheidung",
        explanation: 'The verb "entscheiden" becomes the noun "die Entscheidung" (suffix -ung). It\'s a classic example of nominalizing an infinitive phrase.',
        germanPhrase: "Seine Entscheidung zum Studium im Ausland."
      },
      {
        id: 3,
        type: "matching",
        question: "Choose the right preposition to nominalize a concession (Obwohl):",
        options: [
          { id: "a", text: "Bei", correct: false, explanation: '"Bei" is used for conditions or things happening at the same time (Wenn/Als).' },
          { id: "b", text: "Trotz", correct: true, explanation: 'Correct! "Trotz + Genitiv" is the equivalent of the conjunction "obwohl".' },
          { id: "c", text: "Wegen", correct: false, explanation: '"Wegen" expresses a cause (Weil).' }
        ],
        germanPhrase: "Trotz des Regens gingen wir spazieren."
      }
    ];
    const handleAnswer = (exId, optionId, isCorrect) => {
      if (exerciseStates[exId]) return;
      setExerciseStates((prev) => ({
        ...prev,
        [exId]: { selected: optionId, isCorrect }
      }));
      if (isCorrect) setScore((s) => s + 1);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10 px-6 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg animate-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium", children: [
          "Score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: score })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-6 py-12 space-y-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6 pt-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight", children: [
            "Nominalisierung: ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient", children: "Smart words instead of long phrases" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed", children: "The secret of compact academic writing at C1. We turn actions into concepts." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4 pt-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => document.getElementById("theory").scrollIntoView({ behavior: "smooth" }),
              className: "px-8 py-3 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform",
              children: "Start learning"
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 hover:border-blue-500/50 transition-colors group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-blue-400" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4", children: "Advantages" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Your text gets shorter, and your style becomes more professional and serious. Perfect for the TestDaF and Goethe C1/C2 exams." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 hover:border-pink-500/50 transition-colors group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-pink-400" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4", children: "Good to know" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Hardly ever used in everyday conversation. It sounds too formal (like a legal document)." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "theory", className: "space-y-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-white/10" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "Knowledge base" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-white/10" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative p-1 rounded-[2rem] overflow-hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative bg-[#111] p-8 rounded-[1.9rem] border border-white/10", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-6", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-mono text-blue-400 uppercase tracking-widest", children: "Case 01" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-white/20" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-6", children: "Infinitivsätze (infinitive + zu)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-2xl bg-white/5 space-y-2 border border-white/5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-500 uppercase", children: "Verbalstil" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium italic text-gray-300", children: "Deutsch zu lernen ist schwer." }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak("Deutsch zu lernen ist schwer."), className: "p-2 hover:bg-white/10 rounded-full transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-2xl bg-blue-500/10 space-y-2 border border-blue-500/20", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-blue-400 uppercase", children: "Nominalstil" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-blue-100", children: "Das Lernen der deutschen Sprache ist schwer." }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak("Das Lernen der deutschen Sprache ist schwer."), className: "p-2 hover:bg-blue-500/20 rounded-full transition-colors text-blue-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
                    ] })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative p-1 rounded-[2rem] overflow-hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative bg-[#111] p-8 rounded-[1.9rem] border border-white/10", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-6", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-mono text-purple-400 uppercase tracking-widest", children: "Case 02" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "text-white/20" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-6", children: "Hauptsätze (main clauses)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 text-gray-400", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-24 text-xs font-bold uppercase tracking-tighter", children: "Verbal" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "p-3 bg-white/5 rounded-xl w-full", children: "Die Schüler halfen einander." })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 text-purple-400", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-24 text-xs font-bold uppercase tracking-tighter", children: "Nominal" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "p-3 bg-purple-500/10 rounded-xl w-full border border-purple-500/20 font-bold", children: "Die gegenseitige Hilfe der Schüler..." })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-3xl border border-white/10 overflow-hidden bg-white/5 backdrop-blur-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/5 p-6 border-b border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold flex items-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "text-yellow-400 fill-yellow-400", size: 20 }),
                "Practice table (Verbal → Nominal)"
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-black/20 text-xs uppercase tracking-wider text-gray-500", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-b border-white/10", children: "Verbalstil" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-b border-white/10", children: "Nominalstil" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { className: "text-sm", children: [
                  ["Ich habe entschieden, im Ausland zu studieren.", "Meine Entscheidung zum Studium..."],
                  ["Wir müssen die Regeln einhalten.", "Die Einhaltung der Regeln..."],
                  ["Wenn jemand zu spät kommt, stört das.", "Das Zuspätkommen stört..."],
                  ["Er hat das Auto repariert.", "Seine Reparatur des Autos..."]
                ].map(([v, n], idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-white/5 transition-colors group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b border-white/5 text-gray-400 group-hover:text-white", children: v }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-4 border-b border-white/5 font-bold text-blue-400", children: n })
                ] }, idx)) })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "relative p-12 rounded-[3rem] bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-white/10 text-center space-y-8 overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-500/30 blur-[100px] rounded-full" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-pink-500/30 blur-[100px] rounded-full" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black", children: "Ready to Level Up?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300", children: "Time to check how well you've learned the magic of turning verbs into nouns." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-6 py-2 bg-black/40 rounded-full border border-white/20 text-sm animate-bounce", children: [
            "Scroll down for exercises ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "Interactive Drill" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm text-gray-500 font-mono", children: [
              "STEP ",
              activeStep + 1,
              " OF ",
              exercises.length
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-16", children: exercises.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `space-y-8 transition-all duration-700 ${activeStep >= idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] transition-shadow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400 font-bold border border-blue-500/30", children: ex.id }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xl font-bold", children: ex.question }),
                ex.template && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 font-mono italic", children: ex.template })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3", children: ex.type === "choice" || ex.type === "matching" ? ex.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                disabled: !!exerciseStates[ex.id],
                onClick: () => handleAnswer(ex.id, opt.id, opt.correct),
                className: `
                            text-left p-5 rounded-2xl border transition-all flex justify-between items-center group
                            ${exerciseStates[ex.id]?.selected === opt.id ? opt.correct ? "bg-green-500/20 border-green-500/50" : "bg-red-500/20 border-red-500/50" : "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"}
                            ${exerciseStates[ex.id] && !opt.correct && exerciseStates[ex.id].selected !== opt.id ? "opacity-50" : ""}
                          `,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
                  exerciseStates[ex.id]?.selected === opt.id && (opt.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-400" }))
                ]
              },
              opt.id
            )) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "Type word here...",
                  disabled: !!exerciseStates[ex.id],
                  className: "w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-blue-500 transition-colors uppercase tracking-widest font-bold",
                  onKeyDown: (e) => {
                    if (e.key === "Enter") {
                      const val = e.target.value.trim().toLowerCase();
                      handleAnswer(ex.id, "input", val === ex.correctAnswer.toLowerCase());
                    }
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-3 text-xs text-gray-500", children: "Press Enter to check" })
            ] }) }),
            exerciseStates[ex.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-8 p-6 rounded-2xl border animate-in slide-in-from-top-4 duration-500 ${exerciseStates[ex.id].isCorrect ? "bg-green-500/10 border-green-500/20 text-green-100" : "bg-orange-500/10 border-orange-500/20 text-orange-100"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { size: 20, className: exerciseStates[ex.id].isCorrect ? "text-green-400" : "text-orange-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold uppercase tracking-wider text-sm", children: "How it works" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm leading-relaxed mb-6", children: ex.type === "input" ? exerciseStates[ex.id].isCorrect ? `Excellent! ${ex.explanation}` : `Not quite. The correct answer: ${ex.correctAnswer}. ${ex.explanation}` : ex.options.find((o) => o.id === exerciseStates[ex.id].selected)?.explanation }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => speak(ex.germanPhrase),
                  className: "flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-xs font-bold",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }),
                    " Listen to the phrase (DE)"
                  ]
                }
              )
            ] })
          ] }) }, ex.id)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center py-24 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative inline-block", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-500 blur-[60px] opacity-20" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative w-32 h-32 rounded-full border-4 border-white/10 flex items-center justify-center mx-auto bg-black shadow-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-4xl font-black", children: [
              Math.round(score / exercises.length * 100),
              "%"
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "You've completed the module!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400", children: [
            "Your score: ",
            score,
            " of ",
            exercises.length,
            " correct answers."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => window.location.reload(),
              className: "px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors",
              children: "Take it again"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 border-t border-white/10 text-center text-gray-600 text-sm", children: "© 2026 Stellas Deutsch. Made with Love & Logic." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 5s ease infinite;
        }
        ::selection {
          background: rgba(59, 130, 246, 0.4);
          color: white;
        }
      ` } })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
