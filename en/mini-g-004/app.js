/* mini-g-004 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData3 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData3.node;
  var CircleCheckBig = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/crown.mjs
  var __iconData5 = {
    name: "crown",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
          key: "1vdc57"
        }
      ],
      ["path", { d: "M5 21h14", key: "11awu3" }]
    ]
  };
  __iconData5.node;
  var Crown = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData7 = {
    name: "pen-tool",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18",
          key: "xomle8"
        }
      ],
      [
        "path",
        {
          d: "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z",
          key: "1l2y8y"
        }
      ],
      ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
      ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
    ]
  };
  __iconData7.node;
  var PenTool = createLucideIcon(__iconData7);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var App = () => {
    const [activeCard, setActiveCard] = (0, import_react4.useState)(null);
    const [exerciseState, setExerciseState] = (0, import_react4.useState)({
      selected: [],
      completed: false,
      error: false
    });
    const speakGerman = (text, e) => {
      if (e) e.stopPropagation();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    const exerciseSentence = [
      { word: "Der", isNoun: false },
      { word: "Lehrer", isNoun: true },
      { word: "trinkt", isNoun: false },
      { word: "morgens", isNoun: false },
      { word: "Kaffee", isNoun: true },
      { word: "im", isNoun: false },
      { word: "Büro", isNoun: true }
    ];
    const handleWordClick = (index, isNoun) => {
      if (exerciseState.completed) return;
      speakGerman(exerciseSentence[index].word);
      const isSelected = exerciseState.selected.includes(index);
      let newSelected;
      if (isSelected) {
        newSelected = exerciseState.selected.filter((i) => i !== index);
      } else {
        newSelected = [...exerciseState.selected, index];
      }
      setExerciseState({ ...exerciseState, selected: newSelected, error: false });
    };
    const checkExercise = () => {
      const nounIndices = exerciseSentence.map((w, i) => w.isNoun ? i : -1).filter((i) => i !== -1);
      const selectedSorted = [...exerciseState.selected].sort();
      const correctSorted = [...nounIndices].sort();
      const isCorrect = JSON.stringify(selectedSorted) === JSON.stringify(correctSorted);
      if (isCorrect) {
        setExerciseState((prev) => ({ ...prev, completed: true, error: false }));
        speakGerman("Das ist fantastisch!");
      } else {
        setExerciseState((prev) => ({ ...prev, error: true }));
        speakGerman("Nein");
      }
    };
    const Background = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen w-full bg-[#f0f0f5] relative overflow-hidden font-sans text-slate-800 selection:bg-pink-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-yellow-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-2000" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-pink-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-4000" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-20 flex flex-col gap-16", children })
    ] });
    const GlassCard = ({ children, className = "", hoverEffect = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `
      backdrop-blur-2xl bg-white/40 border border-white/50 
      shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] 
      rounded-3xl p-8 transition-all duration-300 ease-out
      ${hoverEffect ? "hover:scale-[1.02] hover:bg-white/60 hover:shadow-[0_16px_48px_0_rgba(31,38,135,0.1)] cursor-default" : ""}
      ${className}
    `, children });
    const AudioBadge = ({ word }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: (e) => speakGerman(word, e),
        className: "inline-flex items-center gap-1.5 px-3 py-1 bg-white/50 hover:bg-white rounded-full border border-white/40 text-sm font-medium text-slate-700 transition-all active:scale-95 mx-1 shadow-sm group",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "text-blue-500 group-hover:scale-110 transition-transform" }),
          word
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Background, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "text-center space-y-6 animate-fade-in-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 rounded-full bg-black/5 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide uppercase text-slate-600 mb-2", children: "Stellas: German online" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600", children: [
          "A capital",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
          "idea"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed", children: [
          "Learning German? Then you've noticed: it's not just names, every single noun starts with a capital letter. That's not a Caps Lock glitch, it's ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-slate-800", children: "history and logic" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "grid md:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { hoverEffect: true, className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-blue-100/80 flex items-center justify-center text-blue-600 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: "Martin Luther (16th c.)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-600 text-sm leading-relaxed", children: [
            "In his Bible, the important words were capitalized. Little by little the names of social classes, like ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBadge, { word: "Bauern" }),
            " (farmers) or ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBadge, { word: "Kaufleute" }),
            " (merchants), got a capital letter too, just like the name of God."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { hoverEffect: true, className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-purple-100/80 flex items-center justify-center text-purple-600 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: "Johann Gottsched (18th c.)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-600 text-sm leading-relaxed", children: [
            "This scholar went further. He suggested capitalizing ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "all" }),
            " nouns. Why? For structure. Texts became faster to read, and the key words became easier to spot."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { hoverEffect: true, className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-pink-100/80 flex items-center justify-center text-pink-600 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: "Konrad Duden (20th c.)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm leading-relaxed", children: "The man behind the famous dictionary settled the argument. In 1901, with his help, the rule became official. Now it's as normal as the period at the end of a sentence." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold px-4", children: "Why is this handy?" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col md:flex-row items-center justify-between gap-8 !bg-white/60", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-red-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-yellow-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-green-400" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-3xl md:text-4xl font-semibold leading-tight cursor-pointer group", onClick: () => speakGerman("Wir gehen morgen Nachmittag ins Kino"), children: [
              "Wir gehen morgen ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 bg-blue-50/50 px-1 rounded-lg border border-blue-100/50", children: "Nachmittag" }),
              " ins Kino.",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "inline ml-3 text-slate-400 group-hover:text-blue-500 transition-colors", size: 24 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500", children: [
              "“Tomorrow ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "text-slate-800", children: "afternoon" }),
              " we're going to the movies.”"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/40 p-6 rounded-2xl border border-white/60 max-w-xs w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-500 shrink-0 mt-1", size: 20 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-slate-600", children: [
              "Look: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono bg-white/80 px-1 rounded text-slate-800", children: "Nachmittag" }),
              ' is capitalized. Your eye gets it right away: “Hey, I\'m a key word here (a noun)!”'
            ] })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "pb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between px-4 mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Practice" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-slate-500 bg-white/30 px-3 py-1 rounded-full border border-white/20", children: "Task 1/1" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, { className: `transition-colors duration-500 border-2 ${exerciseState.completed ? "border-green-400/50 bg-green-50/40" : exerciseState.error ? "border-red-400/50 bg-red-50/40" : "border-white/50"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg text-slate-600", children: [
            "Tap all the ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-slate-800", children: "nouns" }),
            " in the sentence:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3", children: exerciseSentence.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleWordClick(idx, item.isNoun),
              className: `
                    text-2xl md:text-4xl font-medium px-4 py-2 rounded-2xl transition-all duration-200
                    ${exerciseState.selected.includes(idx) ? "bg-slate-800 text-white shadow-lg scale-105" : "bg-white/40 hover:bg-white/80 text-slate-700 hover:scale-105"}
                    ${exerciseState.completed && item.isNoun ? "!bg-green-500 !text-white" : ""}
                  `,
              children: item.word
            },
            idx
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-12 flex items-center justify-center", children: [
            !exerciseState.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: checkExercise,
                className: `
                    flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white shadow-lg transition-all
                    ${exerciseState.selected.length > 0 ? "bg-blue-600 hover:bg-blue-700 hover:scale-105" : "bg-slate-300 cursor-not-allowed"}
                  `,
                disabled: exerciseState.selected.length === 0,
                children: [
                  "Check ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })
                ]
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-green-600 text-xl font-bold animate-pulse", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {}),
              " Excellent! Das ist richtig!"
            ] }),
            exerciseState.error && !exerciseState.completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute mt-16 text-red-500 flex items-center gap-2 font-medium bg-white/80 px-4 py-2 rounded-full shadow-sm animate-bounce", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18 }),
              " Try again"
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center text-slate-400 text-sm py-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Stellas Online Deutsch • Made with love for grammar" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      ` })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
