/* mini-g-160 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData3 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData3.node;
  var Clock = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData5 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData5.node;
  var PanelsTopLeft = createLucideIcon(__iconData5);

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
  var apiKey = "local";
  var speak = async (text) => {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Kore" }
                // A clean, professional German-sounding voice
              }
            }
          }
        })
      });
      const result = await response.json();
      const audioData = result.candidates[0].content.parts[0].inlineData.data;
      const audioBlob = new Blob([Uint8Array.from(atob(audioData), (c) => c.charCodeAt(0))], { type: "audio/wav" });
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (error) {
      console.error("TTS Error:", error);
    }
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [exerciseState, setExerciseState] = (0, import_react4.useState)({
      ex1: { answers: {}, submitted: false, score: 0 },
      ex2: { answers: {}, submitted: false, score: 0 }
    });
    const conjunctions = [
      { word: "als", trans: "when (one time)", usage: "A single action in the past", example: "Als ich 2010 in Berlin war, habe ich viele Museen besucht." },
      { word: "wenn", trans: "when / if", usage: "Repeated in the past, or present/future", example: "Wenn es regnet, bleiben wir zu Hause." },
      { word: "nachdem", trans: "after", usage: "One thing after another (Plusquamperfekt)", example: "Nachdem er gegessen hatte, ging er spazieren." },
      { word: "während", trans: "while", usage: "Two things at the same time", example: "Während er kochte, las sie ein Buch." },
      { word: "sobald", trans: "as soon as", usage: "The action starts right away", example: "Ruf mich an, sobald du zu Hause bist." }
    ];
    const prepositions = [
      { prep: "vor + Dativ", trans: "... ago", example: "Ich war vor einem Jahr in Wien." },
      { prep: "in + Dativ", trans: "in", example: "Wir sehen uns in zwei Wochen." },
      { prep: "seit + Dativ", trans: "since (a point in time)", example: "Er lebt seit 2015 in München." },
      { prep: "ab + Dativ", trans: "starting from", example: "Ab morgen gilt der neue Fahrplan." }
    ];
    const checkEx1 = () => {
      let score = 0;
      const correct = { q1: "als", q2: "nachdem", q3: "während" };
      Object.keys(correct).forEach((key) => {
        if (exerciseState.ex1.answers[key] === correct[key]) score++;
      });
      setExerciseState((prev) => ({ ...prev, ex1: { ...prev.ex1, submitted: true, score } }));
    };
    const checkEx2 = () => {
      let score = 0;
      const correct = { q1: "vor", q2: "in" };
      Object.keys(correct).forEach((key) => {
        if (exerciseState.ex2.answers[key]?.toLowerCase().trim() === correct[key]) score++;
      });
      setExerciseState((prev) => ({ ...prev, ex2: { ...prev.ex2, submitted: true, score } }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] animate-pulse transition-all duration-1000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10 px-6 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18, className: "text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `transition-all ${activeTab === "theory" ? "text-blue-400 font-medium" : "text-gray-400 hover:text-white"}`,
              children: "Theorie"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: `transition-all ${activeTab === "practice" ? "text-blue-400 font-medium" : "text-gray-400 hover:text-white"}`,
              children: "Interaktiv"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-4xl mx-auto px-6 py-12", children: activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-6xl font-extrabold tracking-tighter leading-tight", children: "Temporale Zusammenhänge" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light", children: "Connecting events in time correctly: from B2 basics to C1 nuances." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: ["Wann?", "Seit wann?", "Wie lange?", "Bis wann?"].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-2xl p-4 text-center hover:bg-white/10 transition-all cursor-default group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 font-mono block mb-1 group-hover:scale-110 transition-transform", children: "?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium uppercase tracking-widest text-gray-300", children: q })
        ] }, q)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelsTopLeft, { className: "text-blue-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "1. Time conjunctions" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4", children: conjunctions.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/[0.08] transition-all overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-blue-400 lowercase", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-2 py-0.5 rounded-full bg-white/10 text-[10px] uppercase tracking-tighter text-gray-400", children: "Nebensatz" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-300 text-sm font-medium", children: [
                  item.trans,
                  " – ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500 italic", children: item.usage })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black/40 rounded-2xl p-4 flex items-center justify-between gap-4 border border-white/5 flex-1 max-w-md", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300 italic", children: [
                  '"',
                  item.example,
                  '"'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => speak(item.example),
                    className: "p-2 bg-blue-500/10 hover:bg-blue-500/20 rounded-full text-blue-400 transition-colors",
                    title: "Listen to the pronunciation",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                  }
                )
              ] })
            ] })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "text-purple-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "2. Time prepositions" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-3xl p-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-2 gap-8", children: prepositions.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold", children: idx + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-lg text-purple-300", children: item.prep }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-2", children: item.trans }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm text-gray-500 bg-black/30 px-3 py-1.5 rounded-lg border border-white/5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.example }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "cursor-pointer hover:text-white", onClick: () => speak(item.example) })
                ] })
              ] })
            ] }, idx)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex gap-4 items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-yellow-500 shrink-0 mt-1", size: 20 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-yellow-200/80 italic", children: "Remember: English “after” and “before” work with a noun or a whole clause. German prepositions always need a noun (Nomen), never a clause with the verb at the end!" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-emerald-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "3. Compact constructions" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-3 gap-6", children: [
            { title: "Beim + Infinitiv", desc: "While doing something", example: "Beim Essen hörte er Musik." },
            { title: "Nach + Infinitiv", desc: "After something", example: "Nach dem Essen ging er spazieren." },
            { title: "Vor + Infinitiv", desc: "Before something", example: "Vor dem Schlafengehen liest er." }
          ].map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-6 hover:-translate-y-1 transition-all", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-emerald-400 font-bold mb-2", children: card.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-500 uppercase tracking-widest mb-4", children: card.desc }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-300 mb-4", children: [
              '"',
              card.example,
              '"'
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => speak(card.example), className: "flex items-center gap-2 text-[10px] text-emerald-500/70 hover:text-emerald-400", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }),
              " LISTEN AUDIO"
            ] })
          ] }, i)) })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-center mb-12", children: "Interaktive Missionen" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-8 rounded-[40px] border transition-all ${exerciseState.ex1.submitted ? "bg-blue-900/10 border-blue-500/30" : "bg-white/5 border-white/10"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Mission 1: Conjunction master" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Choose the correct time conjunction to build the sentence." })
            ] }),
            exerciseState.ex1.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-500 text-white px-4 py-2 rounded-2xl font-bold shadow-lg shadow-blue-500/20", children: [
              "Result: ",
              exerciseState.ex1.score,
              "/3"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "1. _______ ich gestern in die Stadt fuhr, sah ich meinen alten Lehrer." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3", children: ["als", "wenn", "wann"].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => !exerciseState.ex1.submitted && setExerciseState((s) => ({ ...s, ex1: { ...s.ex1, answers: { ...s.ex1.answers, q1: opt } } })),
                  className: `px-6 py-2 rounded-xl border transition-all ${exerciseState.ex1.answers.q1 === opt ? "bg-blue-500 border-blue-400 text-white" : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"}`,
                  children: opt
                },
                opt
              )) }),
              exerciseState.ex1.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl text-sm ${exerciseState.ex1.answers.q1 === "als" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`, children: exerciseState.ex1.answers.q1 === "als" ? "Correct! We use 'als' for single actions in the past." : "Wrong. 'Als' is the only option for a specific event in the past." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "2. Ich gehe erst schlafen, _______ ich das Projekt beendet habe." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3", children: ["after (nachdem)", "while (während)", "before (bevor)"].map((opt, i) => {
                const val = ["nachdem", "während", "bevor"][i];
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => !exerciseState.ex1.submitted && setExerciseState((s) => ({ ...s, ex1: { ...s.ex1, answers: { ...s.ex1.answers, q2: val } } })),
                    className: `px-6 py-2 rounded-xl border transition-all ${exerciseState.ex1.answers.q2 === val ? "bg-blue-500 border-blue-400 text-white" : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"}`,
                    children: opt
                  },
                  val
                );
              }) }),
              exerciseState.ex1.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl text-sm ${exerciseState.ex1.answers.q2 === "nachdem" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`, children: exerciseState.ex1.answers.q2 === "nachdem" ? "Correct! Nachdem needs Plusquamperfekt/Perfekt to show that something is finished." : "Not quite. The order matters here: first I finish, then I sleep. That's 'nachdem'." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "3. _______ ich am Computer arbeite, höre ich oft klassische Musik." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3", children: ["während", "nachdem", "bevor"].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => !exerciseState.ex1.submitted && setExerciseState((s) => ({ ...s, ex1: { ...s.ex1, answers: { ...s.ex1.answers, q3: opt } } })),
                  className: `px-6 py-2 rounded-xl border transition-all ${exerciseState.ex1.answers.q3 === opt ? "bg-blue-500 border-blue-400 text-white" : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"}`,
                  children: opt
                },
                opt
              )) }),
              exerciseState.ex1.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl text-sm ${exerciseState.ex1.answers.q3 === "während" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`, children: exerciseState.ex1.answers.q3 === "während" ? "Exactly! 'Während' stresses that two things happen at the same time." : "No, 'während' works best here because the music plays WHILE I work." })
            ] }),
            !exerciseState.ex1.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: checkEx1,
                className: "w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all flex items-center justify-center gap-2",
                children: [
                  "Check Mission 1 ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-8 rounded-[40px] border transition-all ${exerciseState.ex2.submitted ? "bg-purple-900/10 border-purple-500/30" : "bg-white/5 border-white/10"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-between items-start mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2 text-purple-400", children: "Mission 2: Prepositions (type them in)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Type the right prepositions (vor, in, seit, ab)." })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "block text-gray-300", children: "1. Ich war _____ drei Jahren in Italien. (3 years ago)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "Type the preposition...",
                  className: "w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:border-purple-500 outline-none transition-all",
                  onChange: (e) => setExerciseState((s) => ({ ...s, ex2: { ...s.ex2, answers: { ...s.ex2.answers, q1: e.target.value } } }))
                }
              ),
              exerciseState.ex2.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${exerciseState.ex2.answers.q1?.toLowerCase().trim() === "vor" ? "text-emerald-400" : "text-red-400"}`, children: exerciseState.ex2.answers.q1?.toLowerCase().trim() === "vor" ? "Bravo! Vor + Dativ is used for a time in the past (ago)." : "Wrong. The correct answer is 'vor': it's used for events that happened in the past." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "block text-gray-300", children: "2. Wir treffen uns _____ einer Stunde. (an hour from now)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  placeholder: "Type the preposition...",
                  className: "w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:border-purple-500 outline-none transition-all",
                  onChange: (e) => setExerciseState((s) => ({ ...s, ex2: { ...s.ex2, answers: { ...s.ex2.answers, q2: e.target.value } } }))
                }
              ),
              exerciseState.ex2.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${exerciseState.ex2.answers.q2?.toLowerCase().trim() === "in" ? "text-emerald-400" : "text-red-400"}`, children: exerciseState.ex2.answers.q2?.toLowerCase().trim() === "in" ? "Correct! In + Dativ means a stretch of time in the future, same as English “in”." : "Nope. The correct answer is 'in'. Remember: 'in' = 'from now'." })
            ] }),
            !exerciseState.ex2.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: checkEx2,
                className: "w-full py-4 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center gap-2",
                children: [
                  "Check Mission 2 ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
                ]
              }
            )
          ] })
        ] }),
        exerciseState.ex1.submitted && exerciseState.ex2.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gradient-to-tr from-blue-500 to-purple-600 p-[2px] rounded-[40px] animate-bounce shadow-[0_0_40px_rgba(59,130,246,0.3)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#050505] rounded-[38px] p-10 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400", children: "KURS ABGESCHLOSSEN! 🎉" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-6", children: "You've mastered time connections in German. Your progress is saved!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 px-6 py-3 rounded-2xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-gray-500 uppercase", children: "Total score" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-2xl font-bold text-blue-400", children: [
              exerciseState.ex1.score + exerciseState.ex2.score,
              " / 5"
            ] })
          ] }) })
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "border-t border-white/10 py-12 mt-12 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center gap-8 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600 hover:text-gray-400 transition-colors cursor-pointer", children: "Handcrafted for B2/C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600", children: "•" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600 hover:text-gray-400 transition-colors cursor-pointer", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-700 text-xs tracking-widest uppercase", children: "© 2026 Interactive German Experience" })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
