/* mini-g-007 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData3 = {
    name: "brain",
    size: 24,
    node: [
      ["path", { d: "M12 18V5", key: "adv99a" }],
      ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
      ["path", { d: "M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294", key: "8yzyd4" }],
      ["path", { d: "M17.996 5.125a4 4 0 0 1 2.526 5.77", key: "s06k2q" }],
      ["path", { d: "M18 18a4 4 0 0 0 2-7.465", key: "152b8r" }],
      ["path", { d: "M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517", key: "1nnhda" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }]
    ]
  };
  __iconData3.node;
  var Brain = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData4 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData4.node;
  var Check = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData5 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData5.node;
  var ChevronRight = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-ccw.mjs
  var __iconData6 = {
    name: "refresh-ccw",
    size: 24,
    node: [
      ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
      ["path", { d: "M16 16h5v5", key: "ccwih5" }]
    ]
  };
  __iconData6.node;
  var RefreshCcw = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData7 = {
    name: "star",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
          key: "1ijqcx"
        }
      ]
    ]
  };
  __iconData7.node;
  var Star = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData9 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData9.node;
  var X = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Zap = createLucideIcon(__iconData10);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var speak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };
  var Card = ({ children, className = "", color = "bg-white" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 ${color} ${className} transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]`, children });
  var AudioBtn = ({ text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick: (e) => {
        e.stopPropagation();
        speak(text);
      },
      className: "inline-flex items-center justify-center w-8 h-8 ml-2 bg-black text-white rounded-none hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black",
      title: "Listen",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
    }
  );
  var SectionTitle = ({ number, title, icon: Icon2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white w-12 h-12 flex items-center justify-center text-xl font-bold border-4 border-black shadow-[4px_4px_0px_0px_rgba(120,120,120,1)]", children: number }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-black uppercase tracking-tighter flex items-center gap-2", children: [
      title,
      Icon2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-8 h-8" })
    ] })
  ] });
  var mappingData = [
    { p: "ich", t: "I", pos: "mein", tr: "my" },
    { p: "du", t: "you, informal", pos: "dein", tr: "your, informal" },
    { p: "er", t: "he", pos: "sein", tr: "his" },
    { p: "sie", t: "she", pos: "ihr", tr: "her" },
    { p: "es", t: "it", pos: "sein", tr: "its" },
    { p: "wir", t: "we", pos: "unser", tr: "our" },
    { p: "ihr", t: "you all", pos: "euer", tr: "your, plural" },
    { p: "Sie", t: "you, formal", pos: "Ihr", tr: "your, formal" },
    { p: "sie", t: "they", pos: "ihr", tr: "their" }
  ];
  var declensionData = [
    { case: "Nominativ", q: "Wer? Was?", m: "mein", n: "mein", f: "meine", pl: "meine" },
    { case: "Genitiv", q: "Wessen?", m: "meines", n: "meines", f: "meiner", pl: "meiner" },
    { case: "Dativ", q: "Wem?", m: "meinem", n: "meinem", f: "meiner", pl: "meinen" },
    { case: "Akkusativ", q: "Wen? Was?", m: "meinen", n: "mein", f: "meine", pl: "meine" }
  ];
  var quizQuestions = [
    {
      id: 1,
      question: "Das ist ___ Buch. (I - Nominativ)",
      options: ["meine", "mein", "meinen"],
      correct: "mein",
      explanation: "Buch (book) is neuter (das). Nominativ. Ich -> mein."
    },
    {
      id: 2,
      question: "Ich sehe ___ Freund. (You, informal - Akkusativ)",
      options: ["dein", "deinen", "deinem"],
      correct: "deinen",
      explanation: "Freund (friend) is masculine (der). Akkusativ (I see whom?). Du -> dein -> deinen."
    },
    {
      id: 3,
      question: "Wir sprechen mit ___ Mutter. (We - Dativ)",
      options: ["unserer", "unsere", "unserem"],
      correct: "unserer",
      explanation: "Mutter (mother) is feminine (die). Dativ (with whom?). Wir -> unser -> unserer."
    },
    {
      id: 4,
      question: "Wo ist ___ Auto? (You all, 'ihr' - Nominativ)",
      options: ["euer", "eures", "eure"],
      correct: "euer",
      explanation: "Auto (car) is neuter (das). Nominativ. Ihr -> euer."
    },
    {
      id: 5,
      question: "Ich suche ___ Katze. (She - Akkusativ)",
      options: ["ihr", "ihre", "ihren"],
      correct: "ihre",
      explanation: "Katze (cat) is feminine (die). Akkusativ. Sie -> ihr -> ihre."
    }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f0f0] font-mono text-black p-4 md:p-8 selection:bg-purple-500 selection:text-white pb-32", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "max-w-5xl mx-auto mb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "border-4 border-black bg-[#ff5252] p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center transform -rotate-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-black tracking-tighter uppercase italic", children: "Stellas" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-1 font-bold text-sm md:text-xl transform rotate-2", children: "DEUTSCH KURS" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 flex flex-col md:flex-row gap-4 items-start md:items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border-4 border-black px-6 py-2 font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "fill-yellow-400 text-black" }),
            "POSSESSIVPRONOMEN"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold text-lg leading-tight max-w-2xl", children: [
            "Pronouns that answer the question ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-black text-white px-1", children: "„Wessen?“" }),
            " (Whose?) and show who a thing belongs to."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto space-y-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { number: "01", title: "The basics: who? -> whose?", icon: BookOpen }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: mappingData.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { color: idx % 2 === 0 ? "bg-white" : "bg-[#fff59d]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start border-b-4 border-black pb-2 mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-bold text-gray-500", children: [
                item.p,
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-normal", children: [
                  "(",
                  item.t,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-3xl font-black block", children: item.pos }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-bold uppercase tracking-widest bg-black text-white px-1 mt-1 inline-block", children: item.tr })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: item.pos })
            ] })
          ] }, idx)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { number: "02", title: "Declension (the table of pain)", icon: Brain }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-black text-white text-lg", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-4 border-white uppercase font-black", children: "Case" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-4 border-white bg-[#a78bfa] text-black", children: "Der (masc.)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-4 border-white bg-[#4ade80] text-black", children: "Das (neut.)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 border-r-4 border-white bg-[#fb7185] text-black", children: "Die (fem.)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-4 bg-[#facc15] text-black", children: "Die (pl.)" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { className: "text-lg font-bold", children: declensionData.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b-4 border-black hover:bg-gray-50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-4 border-r-4 border-black", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-black", children: row.case }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-normal text-gray-600 italic", children: row.q })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-4 border-r-4 border-black relative group", children: [
                row.m,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: row.m }),
                row.m.endsWith("es") || row.m.endsWith("en") || row.m.endsWith("em") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-1 right-1 text-[10px] bg-black text-white px-1", children: "Endung" }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-4 border-r-4 border-black relative", children: [
                row.n,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: row.n })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-4 border-r-4 border-black relative", children: [
                row.f,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: row.f })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "p-4 relative", children: [
                row.pl,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: row.pl })
              ] })
            ] }, i)) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { color: "bg-[#e0f2f1]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-black text-xl mb-2 border-b-4 border-black pb-1 inline-block", children: "Example 1 (Nominativ)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-bold flex items-center flex-wrap gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Das ist" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-purple-300 px-2 border-2 border-black", children: "mein" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Buch." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Das ist mein Buch" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-gray-600", children: "This is my book." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { color: "bg-[#ffebee]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-black text-xl mb-2 border-b-4 border-black pb-1 inline-block", children: "Example 2 (Genitiv)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-bold flex items-center flex-wrap gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Das Auto" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-300 px-2 border-2 border-black", children: "meines" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vaters." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Das Auto meines Vaters" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-gray-600", children: "My father's car." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { number: "03", title: "The algorithm: how not to blow it", icon: Zap }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-3 gap-0 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 border-b-4 md:border-b-0 md:border-r-4 border-black relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 bg-black text-white w-8 h-8 flex items-center justify-center font-bold", children: "1" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-black mt-4 mb-2 uppercase", children: "Owner" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: "Whose is it? Find the owner." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-200 p-2 border-2 border-black font-bold text-center", children: [
                "I (ich) → ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-600", children: "mein" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 border-b-4 md:border-b-0 md:border-r-4 border-black relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 bg-black text-white w-8 h-8 flex items-center justify-center font-bold", children: "2" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-black mt-4 mb-2 uppercase", children: "Noun gender" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: "What is the thing itself? (der/die/das)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-200 p-2 border-2 border-black font-bold text-center", children: [
                "Freund → ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "Der (M)" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 bg-black text-white w-8 h-8 flex items-center justify-center font-bold", children: "3" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-black mt-4 mb-2 uppercase", children: "Case" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: "What role does it play in the sentence?" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-200 p-2 border-2 border-black font-bold text-center", children: [
                "I see (wen?) → ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-600", children: "Akk" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-block bg-black text-white p-4 text-2xl font-bold transform rotate-1 border-4 border-transparent hover:border-yellow-400 transition-all", children: [
            "RESULTAT: Ich sehe ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-yellow-400 underline decoration-4", children: "meinen" }),
            " Freund.",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Ich sehe meinen Freund" })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#ff9100] border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-10 -top-10 text-9xl text-black opacity-10 font-black rotate-12", children: "EUER" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black mb-6 uppercase border-b-4 border-black inline-block", children: "Careful: EUER" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl font-bold mb-6", children: [
            "When we decline ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-black text-white px-2", children: "euer" }),
            " (your, plural), the letter",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white text-black px-2 mx-1 border-2 border-black", children: "e" }),
            " in the middle drops out!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border-4 border-black p-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-500 text-sm font-bold uppercase mb-1", children: "Nominativ (all good)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl font-black", children: "euer Vater" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "euer Vater" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black text-white border-4 border-white p-4 relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-3 -right-3 bg-red-500 text-white font-bold px-2 py-1 border-2 border-black transform rotate-12", children: "ACHTUNG!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-400 text-sm font-bold uppercase mb-1", children: "Akkusativ (a letter is gone!)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-3xl font-black", children: [
                "eur",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-500 line-through decoration-4", children: "e" }),
                "en Vater"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-xl text-green-400 font-bold", children: "→ euren Vater" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "euren Vater" })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { number: "05", title: "Workout", icon: RefreshCcw }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizComponent, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-24 border-t-8 border-black pt-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-black mb-6 uppercase", children: "Summary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-4 text-xl font-bold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-8 h-8 bg-green-400 border-2 border-black p-1 flex-shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The pronoun depends on the owner." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-8 h-8 bg-green-400 border-2 border-black p-1 flex-shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The ending depends on the gender and case of the thing." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-8 h-8 bg-green-400 border-2 border-black p-1 flex-shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: '“Euer” loses an “e” when it takes an ending.' })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black text-white p-8 flex flex-col justify-between border-4 border-transparent hover:border-yellow-400 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-bold leading-relaxed", children: '“German is like LEGO. Just find the right brick and put it in its place.”' }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 text-right font-mono text-yellow-400", children: "– Stellas" })
          ] })
        ] }) })
      ] })
    ] });
  }
  function QuizComponent() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [finished, setFinished] = (0, import_react4.useState)(false);
    const handleAnswer = (option) => {
      if (selected) return;
      setSelected(option);
      const correct = option === quizQuestions[currentQ].correct;
      setIsCorrect(correct);
      if (correct) {
        setScore((s) => s + 1);
        speak("Richtig!");
      } else {
        speak("Falsch!");
      }
    };
    const nextQuestion = () => {
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setFinished(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelected(null);
      setIsCorrect(null);
      setScore(0);
      setFinished(false);
    };
    if (finished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "text-center py-16", color: "bg-[#d1fae5]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-black mb-4", children: "Result" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-8xl font-black mb-8 stroke-text", children: [
          score,
          " / ",
          quizQuestions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl font-bold mb-8", children: score === quizQuestions.length ? "Perfekt! You're a machine! 🤖" : "Not bad, but you can do better!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: resetQuiz,
            className: "bg-black text-white text-2xl font-bold py-4 px-12 border-4 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] active:translate-y-1 active:shadow-none",
            children: "Again"
          }
        )
      ] });
    }
    const q = quizQuestions[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute -top-4 -left-4 bg-black text-white px-4 py-2 text-xl font-black z-10 border-4 border-white rotate-[-2deg]", children: [
        "Question ",
        currentQ + 1,
        "/",
        quizQuestions.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "pt-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-black mb-8 leading-snug", children: q.question.split("___").map((part, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react4.default.Fragment, { children: [
          part,
          i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border-b-4 border-black px-4 min-w-[100px] inline-block text-center text-purple-600", children: selected || "?" })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: q.options.map((opt) => {
          let btnClass = "bg-white hover:bg-gray-100";
          if (selected) {
            if (opt === q.correct) btnClass = "bg-[#4ade80] text-black border-black";
            else if (opt === selected && opt !== q.correct) btnClass = "bg-[#ef4444] text-white";
            else btnClass = "bg-gray-200 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAnswer(opt),
              disabled: !!selected,
              className: `py-4 px-6 text-xl font-bold border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-1 active:shadow-none ${btnClass}`,
              children: opt
            },
            opt
          );
        }) }),
        selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 border-4 border-black mb-6 ${isCorrect ? "bg-[#4ade80]" : "bg-[#ef4444] text-white"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-bold text-lg flex items-center gap-2", children: [
            isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}),
            isCorrect ? "RICHTIG!" : "FALSCH!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 font-mono text-sm md:text-base opacity-90", children: q.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            disabled: !selected,
            className: "flex items-center gap-2 bg-black text-white text-xl font-bold py-3 px-8 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-yellow-400 hover:text-black transition-colors",
            children: [
              currentQ === quizQuestions.length - 1 ? "Finish" : "Next",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
            ]
          }
        ) })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
