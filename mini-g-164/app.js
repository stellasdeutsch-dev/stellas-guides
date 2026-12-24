/* mini-g-164 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData4 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData4.node;
  var CircleX = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData6 = {
    name: "message-circle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
          key: "1sd12s"
        }
      ]
    ]
  };
  __iconData6.node;
  var MessageCircle = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData7 = {
    name: "shield-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "M12 8v4", key: "1got3b" }],
      ["path", { d: "M12 16h.01", key: "1drbdi" }]
    ],
    aliases: ["shield-alert"]
  };
  __iconData7.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData7);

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
    const [activeExercise, setActiveExercise] = (0, import_react4.useState)(0);
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [score, setScore] = (0, import_react4.useState)(0);
    const [voice, setVoice] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const synth = window.speechSynthesis;
      const loadVoices = () => {
        const voices = synth.getVoices();
        const germanVoice = voices.find((v) => v.lang.startsWith("de"));
        setVoice(germanVoice || voices[0]);
      };
      loadVoices();
      if (synth.onvoiceschanged !== void 0) {
        synth.onvoiceschanged = loadVoices;
      }
    }, []);
    const speak = (text) => {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const checkAnswer = (id, selected, correct, explanation) => {
      const isCorrect = selected === correct;
      setAnswers({ ...answers, [id]: selected });
      setFeedback({ id, isCorrect, explanation });
      if (isCorrect && !answers[id]) setScore((s) => s + 1);
    };
    const TheoryCard = ({ title, icon: Icon2, children, color }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:bg-white/10 hover:shadow-2xl hover:shadow-${color}-500/20`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute -right-8 -top-8 h-24 w-24 rounded-full bg-${color}-500/10 blur-2xl group-hover:bg-${color}-500/20` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-xl bg-${color}-500/20 text-${color}-400`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-white", children: title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-300 space-y-3", children })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000] text-gray-100 font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "fixed top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold", children: "S" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-medium tracking-tight", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden md:flex gap-4 text-sm font-medium text-gray-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#theory", className: "hover:text-white transition-colors", children: "Теория" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#exercises", className: "hover:text-white transition-colors", children: "Практика" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 16, className: "text-yellow-400" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-mono", children: [
              score * 100,
              " XP"
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "mx-auto max-w-5xl px-6 pt-32 pb-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center mb-24", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest animate-pulse", children: "Grammatik Masterclass" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent", children: [
            "Как сказать ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "“Сделай это!”"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed", children: "Aufforderungssätze: от мягкого совета до жёсткого приказа. Освой искусство побуждения в немецком языке." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "theory", className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-24", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TheoryCard, { title: "Imperativ – Классика", icon: Zap, color: "blue", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", { className: "w-full text-sm border-separate border-spacing-y-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white/5 rounded-lg", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold text-blue-400", children: "du" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 italic", children: "Stamm + !" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-2 flex items-center gap-2", children: [
                  "Komm! ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "cursor-pointer hover:text-white", onClick: () => speak("Komm!") })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white/5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold text-blue-400", children: "ihr" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 italic", children: "Stamm + t" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-2 flex items-center gap-2", children: [
                  "Kommt! ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "cursor-pointer hover:text-white", onClick: () => speak("Kommt!") })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-white/5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 font-bold text-blue-400", children: "Sie" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-2 italic", children: "Inf. + Sie" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-2 flex items-center gap-2", children: [
                  "Kommen Sie! ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "cursor-pointer hover:text-white", onClick: () => speak("Kommen Sie bitte!") })
                ] })
              ] })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-500 mt-2 italic", children: '💡 Добавьте "bitte", чтобы звучать вежливее.' })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryCard, { title: "Lassen – Предложение", icon: MessageCircle, color: "purple", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-purple-500/5 border border-purple-500/20 rounded-xl", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-purple-300", children: "Lass uns gehen!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-400", children: "Давай пойдем!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => speak("Lass uns gehen!"), className: "mt-2 text-purple-400 hover:text-white flex items-center gap-1 text-xs", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }),
                " Слушать"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-white/5 rounded-xl border border-white/5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: "Lasst uns anfangen!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-500 italic", children: "Для группы друзей" })
            ] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryCard, { title: "Sollen & Müssen", icon: ShieldExclamationPoint, color: "orange", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-[60px] text-xs font-bold uppercase py-1 text-center rounded bg-orange-500/20 text-orange-400", children: "Sollen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300", children: [
                "Мягкий приказ: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white italic", children: "Du sollst pünktlich sein." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-[60px] text-xs font-bold uppercase py-1 text-center rounded bg-red-500/20 text-red-400", children: "Müssen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300", children: [
                "Жёсткое требование: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white italic", children: "Du musst unterschreiben!" })
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryCard, { title: "Infinitivsatz (Официально)", icon: BookOpen, color: "emerald", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex flex-col items-center justify-center text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-mono text-emerald-400 mb-2 uppercase tracking-tighter", children: "Nicht rauchen!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-400", children: "Инструкции и объявления" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 grid grid-cols-2 gap-2 w-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white/5 rounded-lg text-[10px] text-gray-400", children: "Vor Gebrauch schütteln!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white/5 rounded-lg text-[10px] text-gray-400", children: "Abstand halten!" })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-24 p-8 rounded-3xl bg-gradient-to-r from-blue-900/20 to-red-900/20 border border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-8 text-center", children: "Градус побуждения: От мягкого к жёсткому" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-2 bg-gray-800 rounded-full flex justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 -translate-y-1/2 left-0 h-4 w-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 -translate-y-1/2 right-0 h-4 w-4 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)]" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center -mt-12 group cursor-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase font-bold text-blue-400", children: "Lass uns" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-1 bg-white/20 mt-2" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center -mt-12 group cursor-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase font-bold text-cyan-400", children: "Imperativ + Bitte" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-1 bg-white/20 mt-2" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center -mt-12 group cursor-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase font-bold text-yellow-400", children: "Imperativ" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-1 bg-white/20 mt-2" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center -mt-12 group cursor-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase font-bold text-orange-400", children: "Sollen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-1 bg-white/20 mt-2" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center -mt-12 group cursor-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase font-bold text-red-400", children: "Müssen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-1 bg-white/20 mt-2" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "exercises", className: "space-y-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-4 italic", children: "Время практики!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Выбери правильную форму, исходя из контекста ситуации." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm", children: "1" }),
                "Бизнес-встреча"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-mono text-gray-500", children: "LEVEL: B2" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300 mb-6 italic", children: "Ваш начальник просит вас подписать контракт. Это вежливое, но официальное требование." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
              { label: "Unterschreib mal!", value: "a" },
              { label: "Unterschreiben Sie bitte hier.", value: "b" },
              { label: "Du musst unterschreiben.", value: "c" },
              { label: "Lass uns unterschreiben!", value: "d" }
            ].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => checkAnswer("ex1", opt.value, "b", 'В официальной обстановке с начальником мы используем Imperativ формы "Sie" + вежливое слово "bitte". Вариант "Du musst" слишком агрессивен, а "Unterschreib mal" – слишком фамильярен.'),
                className: `p-4 rounded-2xl border transition-all text-left ${answers.ex1 === opt.value ? opt.value === "b" ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10" : "border-white/10 bg-white/5 hover:border-white/30"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label }),
                  answers.ex1 === opt.value && (opt.value === "b" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18, className: "text-green-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18, className: "text-red-500" }))
                ] })
              },
              opt.value
            )) }),
            feedback?.id === "ex1" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-2xl flex items-start gap-3 animate-in slide-in-from-top-2 duration-500 ${feedback.isCorrect ? "bg-green-500/10 text-green-200 border border-green-500/20" : "bg-red-500/10 text-red-200 border border-red-500/20"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 20, className: "mt-1 flex-shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm leading-relaxed", children: feedback.explanation })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm", children: "2" }),
                "Дружеский совет"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-mono text-gray-500", children: "LEVEL: C1" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-300 mb-6 italic text-center", children: "Как превратить фразу “Мы сейчас пойдем домой” в дружеское предложение (“Давай...”)?" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-4", children: [
              { label: "Geh nach Hause!", val: "1" },
              { label: "Lass uns nach Hause gehen!", val: "2" },
              { label: "Wir sollen gehen.", val: "3" }
            ].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => checkAnswer("ex2", opt.val, "2", '"Lass uns + Infinitiv" – это идеальная формула для предложения совместного действия в кругу друзей. Вариант "Gehen wir" тоже возможен, но "Lass uns" звучит более естественно для значения "Давай".'),
                className: `px-6 py-3 rounded-full border transition-all ${answers.ex2 === opt.val ? opt.val === "2" ? "border-green-500 bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]" : "border-red-500 bg-red-500/20" : "border-white/10 bg-white/5 hover:bg-white/10"}`,
                children: opt.label
              },
              opt.val
            )) }),
            feedback?.id === "ex2" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 p-6 rounded-2xl bg-white/5 border border-white/10 animate-in zoom-in-95 duration-300 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-2 font-bold uppercase tracking-wider text-[10px] text-purple-400", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 14 }),
                " Объяснение от Стеллы"
              ] }),
              feedback.explanation
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-8 overflow-hidden relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldExclamationPoint, { size: 120 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm", children: "3" }),
              "Лабораторный протокол"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-300 mb-6 italic", children: [
              "На дверях лаборатории висит знак: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-mono bg-white/10 px-2 py-1 rounded", children: "„Türen geschlossen halten!“" }),
              " Что это за форма?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: [
              { t: "Категорический приказ (Müssen)", v: "x" },
              { t: "Официальное объявление (Infinitivsatz)", v: "y" },
              { t: "Вежливая просьба (Imperativ + Bitte)", v: "z" }
            ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => checkAnswer("ex3", item.v, "y", "Использование только инфинитива в конце предложения (Türen geschlossen halten) – это классический стиль инструкций, плакатов и публичных уведомлений в Германии. Он обезличен и формален."),
                className: `p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4 ${answers.ex3 === item.v ? item.v === "y" ? "border-emerald-500 bg-emerald-500/10" : "border-red-500 bg-red-500/10" : "border-white/5 bg-white/5 hover:bg-white/10"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full border-2 flex items-center justify-center ${answers.ex3 === item.v ? "border-white" : "border-white/20"}`, children: answers.ex3 === item.v && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2.5 h-2.5 rounded-full bg-white" }) }),
                  item.t
                ]
              },
              item.v
            )) }),
            feedback?.id === "ex3" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 p-4 rounded-xl bg-emerald-500/5 text-emerald-100 text-xs border border-emerald-500/20", children: feedback.explanation })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "border-t border-white/10 py-12 bg-black", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto max-w-5xl px-6 flex flex-col md:flex-row justify-between items-center gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-500 text-sm", children: "© 2026 Stellas Deutsch. Учись современно." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 18 }) })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pointer-events-none fixed inset-0 z-[-1] overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-[10%] -top-[10%] h-[40%] w-[40%] rounded-full bg-blue-600/10 blur-[120px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-[10%] -bottom-[10%] h-[40%] w-[40%] rounded-full bg-purple-600/10 blur-[120px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        body {
          scrollbar-width: thin;
          scrollbar-color: #333 #000;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #000;
        }
        ::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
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
