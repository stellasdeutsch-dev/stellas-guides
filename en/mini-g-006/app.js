/* mini-g-006 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/skull.mjs
  var __iconData2 = {
    name: "skull",
    size: 24,
    node: [
      ["path", { d: "m12.5 17-.5-1-.5 1z", key: "1sevzv" }],
      [
        "path",
        {
          d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",
          key: "1o5pge"
        }
      ],
      ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
      ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]
    ]
  };
  __iconData2.node;
  var Skull = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var Star = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Zap = createLucideIcon(__iconData5);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var NeoButton = ({ children, onClick, color = "bg-yellow-400", className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick,
      className: `
      ${color} border-4 border-black px-6 py-3 font-bold text-black 
      shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] 
      transition-all duration-200 active:bg-white flex items-center justify-center gap-2 ${className}
    `,
      children
    }
  );
  var NeoCard = ({ title, children, color = "bg-white", className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `border-4 border-black ${color} p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${className}`, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-b-4 border-black pb-2 mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black uppercase tracking-tighter", children: title }) }),
    children
  ] });
  var AudioBtn = ({ text }) => {
    const speak = (e) => {
      e.stopPropagation();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: speak,
        className: "ml-2 inline-flex items-center justify-center w-8 h-8 bg-black text-white rounded-none hover:bg-pink-500 transition-colors",
        title: "Listen",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
      }
    );
  };
  function App() {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("intro");
    const [quizAnswers, setQuizAnswers] = (0, import_react4.useState)({});
    const [quizScore, setQuizScore] = (0, import_react4.useState)(null);
    const handleQuizChange = (qId, val) => {
      setQuizAnswers((prev) => ({ ...prev, [qId]: val }));
    };
    const checkQuiz = () => {
      let score = 0;
      if (quizAnswers.q1?.toLowerCase() === "mich") score++;
      if (quizAnswers.q2?.toLowerCase() === "ihre") score++;
      if (quizAnswers.q3?.toLowerCase() === "uns") score++;
      setQuizScore(score);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-100 text-black font-mono selection:bg-pink-500 selection:text-white pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 border-b-4 border-black bg-yellow-400 flex justify-between items-center px-4 py-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-black text-3xl tracking-tighter flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "fill-black" }),
          " STELLAS"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex gap-4", children: ["Intro", "Cases", "Pronouns", "Quiz"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveSection(item.toLowerCase()),
            className: "font-bold hover:underline decoration-4 decoration-pink-500 uppercase",
            children: item
          },
          item
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white overflow-hidden py-2 border-b-4 border-black whitespace-nowrap", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-marquee inline-block", children: "DEUTSCH MACHT SPAß +++ GERMAN IS EASY +++ DAS IST FANTASTISCH +++ LERNE SCHNELL +++ DEUTSCH MACHT SPAß +++ GERMAN IS EASY +++ DAS IST FANTASTISCH +++ LERNE SCHNELL +++" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "container mx-auto px-4 mt-12 max-w-6xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col justify-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-6xl md:text-8xl font-black leading-none mb-6", children: [
              "DIE ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-pink-500 underline decoration-8 decoration-black", children: "PRONOMEN" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl font-bold mb-6 border-l-8 border-yellow-400 pl-4", children: "German pronouns can turn into a real nightmare. But we'll make it a stylish one." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoButton, { color: "bg-pink-400", onClick: () => document.getElementById("cases").scrollIntoView({ behavior: "smooth" }), children: [
              "Start ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeoCard, { className: "bg-blue-300 rotate-1 flex items-center justify-center min-h-[300px]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skull, { size: 80, className: "mx-auto mb-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black", children: "7 types" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mt-2", children: "Personal, possessive, reflexive..." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 bg-white border-2 border-black p-2 inline-block font-bold transform -rotate-2", children: "Everything agrees in gender and case!" })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: "cases", className: "mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "01" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black uppercase", children: "The 4 cases of the Apocalypse" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", children: [
            { name: "Nominativ", color: "bg-yellow-300", role: "Subject", q: "Wer? Was?", ex: "Ich lese.", ru: "I'm reading." },
            { name: "Akkusativ", color: "bg-green-300", role: "Direct object", q: "Wen? Was?", ex: "Ich lese ein Buch.", ru: "I'm reading a book." },
            { name: "Dativ", color: "bg-pink-300", role: "Indirect object", q: "Wem?", ex: "Ich helfe dem Kind.", ru: "I'm helping the child." },
            { name: "Genitiv", color: "bg-purple-300", role: "Possession", q: "Wessen?", ex: "Das Buch des Nachbarn.", ru: "The neighbor's book." }
          ].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `border-4 border-black ${c.color} p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-4px] transition-transform`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black mb-2 border-b-4 border-black pb-1", children: c.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-sm mb-4", children: c.role }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border-2 border-black p-2 mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-gray-500 block", children: "Question:" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold flex items-center justify-between", children: [
                c.q,
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: c.q })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black text-white p-2 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                "Example ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: c.ex })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 italic text-gray-300", children: c.ex }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-gray-400 mt-1", children: [
                "(",
                c.ru,
                ")"
              ] })
            ] })
          ] }, c.name)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "02" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black uppercase", children: "Personal pronouns" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { className: "overflow-x-auto bg-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mb-6 font-bold text-lg", children: [
              '"Jimmy liebt Bücher. ',
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-yellow-300 px-1 border border-black", children: "Er" }),
              ' liest gerade ein Buch."',
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Jimmy liebt Bücher. Er liest gerade ein Buch." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse border-4 border-black min-w-[600px]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "bg-black text-white", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3 border-r-2 border-white", children: "Person" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3 border-r-2 border-white", children: "Nom" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3 border-r-2 border-white", children: "Akk" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3 border-r-2 border-white", children: "Dat" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "p-3", children: "Gen" })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { className: "font-bold", children: [
                ["I", "ich", "mich", "mir", "meiner"],
                ["You (informal)", "du", "dich", "dir", "deiner"],
                ["He", "er", "ihn", "ihm", "seiner"],
                ["She", "sie", "sie", "ihr", "ihrer"],
                ["It", "es", "es", "ihm", "seiner"],
                ["We", "wir", "uns", "uns", "unser"],
                ["You all", "ihr", "euch", "euch", "euer"],
                ["They / you (formal)", "sie/Sie", "sie/Sie", "ihnen/Ihnen", "ihrer/Ihrer"]
              ].map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b-2 border-black hover:bg-yellow-100 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-3 border-r-2 border-black bg-gray-100", children: row[0] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-3 border-r-2 border-black group cursor-pointer", onClick: () => window.speechSynthesis.speak(new SpeechSynthesisUtterance(row[1])), children: row[1] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-3 border-r-2 border-black group cursor-pointer", children: row[2] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-3 border-r-2 border-black group cursor-pointer", children: row[3] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "p-3 group cursor-pointer", children: row[4] })
              ] }, idx)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm text-gray-500 font-bold", children: "* Click a word in the Nom column to hear it (or use the play button above for the sentences)." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "03" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black uppercase", children: "Possessives" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { color: "bg-pink-200", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold mb-4", children: [
                "They stand in for a noun and show who it belongs to.",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "italic", children: [
                  "Wem gehört die Uhr? Das ist ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "underline decoration-wavy decoration-black", children: "seine" }),
                  "."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Wem gehört die Uhr? Das ist seine." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: [
                { p: "ich (mine)", v: "meiner / meine / meines" },
                { p: "du (yours)", v: "deiner / deine / deines" },
                { p: "er/es (his, its)", v: "seiner / seine / seines" },
                { p: "sie (hers)", v: "ihrer / ihre / ihres" },
                { p: "wir (ours)", v: "unserer / unsere / unseres" }
              ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between bg-white border-2 border-black p-2 hover:bg-black hover:text-white transition-colors cursor-default", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.p }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: item.v })
              ] }, i)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 p-4 bg-yellow-300 border-2 border-black text-sm font-bold", children: "⚠️ Heads up: the form depends on both the case and the gender of the noun!" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "04" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black uppercase", children: "Reflexives" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { color: "bg-blue-200", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-4", children: "The action comes back to the doer. Akk and Dat only." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4 bg-white border-2 border-black p-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                    "Ich wasche ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "mich" }),
                    " (Akk)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Ich wasche mich" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                    "Ich wasche ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "mir" }),
                    " die Haare (Dat)"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Ich wasche mir die Haare" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-3 gap-2 text-center font-bold text-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white py-1", children: "Person" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white py-1", children: "Akk" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white py-1", children: "Dat" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "ich" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black", children: "mich" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black", children: "mir" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "du" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black", children: "dich" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black", children: "dir" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "er/sie/es" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black col-span-2", children: "sich" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "wir" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border-2 border-black col-span-2", children: "uns" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "05" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black uppercase", children: "Demonstratives and the rest" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { title: "Demonstrativ", color: "bg-orange-300", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold mb-2", children: "They point right at the thing." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "list-disc list-inside font-bold space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "der, die, das (stressed)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "dieser (this)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "jener (that)" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 p-2 bg-white border-2 border-black text-sm", children: [
                '"Diese Katze war sehr zutraulich." ',
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Diese Katze war sehr zutraulich" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { title: "Relativ", color: "bg-teal-300", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold mb-2", children: "For relative clauses (who, which, that)." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white p-2 font-mono text-xs mb-2", children: "der, die, das / welcher" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs", children: [
                "Der Mann, ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white px-1 text-black border border-black", children: "der" }),
                " gestern kam...",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Der Mann, der gestern in den Laden kam" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoCard, { title: "Interrogativ", color: "bg-red-300", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold mb-2", children: "For questions." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-2 font-bold text-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border border-black bg-white p-1", children: "wer? (who)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border border-black bg-white p-1", children: "was? (what)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border border-black bg-white p-1", children: "wem? (to whom)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border border-black bg-white p-1", children: "wen? (whom)" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "quiz", className: "mb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-black text-white px-4 py-2 text-2xl font-black", children: "06" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black uppercase", children: "Killer workout" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeoCard, { color: "bg-white", className: "max-w-3xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-xl mb-2", children: "1. Personal pronoun (Akk)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2", children: "Er liebt _____ (me)." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  className: "w-full border-4 border-black p-3 font-bold bg-gray-100 focus:bg-yellow-200 outline-none transition-colors",
                  placeholder: "Type your answer...",
                  onChange: (e) => handleQuizChange("q1", e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-xl mb-2", children: "2. Possessive pronoun (f, Nom)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2", children: "Ist das ihre Katze? Ja, das ist _____ (hers)." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  className: "w-full border-4 border-black p-3 font-bold bg-gray-100 focus:bg-pink-200 outline-none transition-colors",
                  placeholder: "Type your answer...",
                  onChange: (e) => handleQuizChange("q2", e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-xl mb-2", children: "3. Reflexive pronoun (Akk)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2", children: "Wir freuen _____ (we're glad / ourselves)." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "select",
                {
                  className: "w-full border-4 border-black p-3 font-bold bg-gray-100 focus:bg-blue-200 outline-none",
                  onChange: (e) => handleQuizChange("q3", e.target.value),
                  defaultValue: "",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", disabled: true, children: "Choose..." }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "euch", children: "euch" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "uns", children: "uns" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "sich", children: "sich" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NeoButton, { onClick: checkQuiz, className: "w-full text-xl uppercase", children: [
              "Check ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {})
            ] }),
            quizScore !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-6 border-4 border-black text-center ${quizScore === 3 ? "bg-green-400" : "bg-red-400"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-black mb-2", children: quizScore === 3 ? "PERFEKT!" : `NEIN! ${quizScore}/3` }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold", children: quizScore === 3 ? "You're a god of German." : "Try again, or grammar will eat you alive." })
            ] })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "bg-black text-white border-t-4 border-black p-8 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black mb-4 tracking-tighter", children: "STELLAS" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-mono text-gray-400", children: "Made in the Brutalism style for the suffering and the studying." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 flex justify-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border border-white px-2 py-1 hover:bg-white hover:text-black cursor-pointer transition-colors", children: "Instagram" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "border border-white px-2 py-1 hover:bg-white hover:text-black cursor-pointer transition-colors", children: "Telegram" })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
