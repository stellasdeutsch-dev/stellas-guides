/* mini-g-150 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var Award = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BookOpen = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData4 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData4.node;
  var ChevronRight = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData5 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData5.node;
  var CircleCheck = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData6 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData6.node;
  var Clock = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData7 = {
    name: "map-pin",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
          key: "1r0f0z"
        }
      ],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
    ]
  };
  __iconData7.node;
  var MapPin = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData9 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData9.node;
  var Target = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Zap = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var speak = (text) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };
  var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 ${className}`, children });
  var GlowingText = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold ${className}`, children });
  var App = () => {
    const [score, setScore] = (0, import_react4.useState)(0);
    const [completedExercises, setCompletedExercises] = (0, import_react4.useState)([]);
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [ex1Input, setEx1Input] = (0, import_react4.useState)("");
    const [ex1Feedback, setEx1Feedback] = (0, import_react4.useState)(null);
    const [ex2Answer, setEx2Answer] = (0, import_react4.useState)(null);
    const [ex2Feedback, setEx2Feedback] = (0, import_react4.useState)(null);
    const checkEx1 = () => {
      const correct = "vorsichtig";
      if (ex1Input.toLowerCase().trim() === correct) {
        setEx1Feedback({ status: "success", text: 'Richtig! "Mit Vorsicht" превращается в одно слово. Это делает речь лаконичной и естественной для C1.' });
        if (!completedExercises.includes("ex1")) {
          setScore((s) => s + 10);
          setCompletedExercises([...completedExercises, "ex1"]);
        }
      } else {
        setEx1Feedback({ status: "error", text: 'Почти! Попробуй корень "Vorsicht" + суффикс "-ig".' });
      }
    };
    const checkEx2 = (val) => {
      if (val === "regelmäßig") {
        setEx2Answer(val);
        setEx2Feedback({ status: "success", text: 'Genau! "Regelmäßig" подчеркивает системность действия. Мы уходим от описательной конструкции "immer zur selben Zeit".' });
        if (!completedExercises.includes("ex2")) {
          setScore((s) => s + 10);
          setCompletedExercises([...completedExercises, "ex2"]);
        }
      } else {
        setEx2Feedback({ status: "error", text: 'Не совсем. Выбери вариант, означающий "регулярно".' });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse delay-700" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/5 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold tracking-tight", children: "Stellas Deutsch" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex bg-white/5 rounded-full p-1 border border-white/10", children: ["theory", "practice"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab(tab),
              className: `px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === tab ? "bg-blue-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`,
              children: tab === "theory" ? "Теория" : "Практика"
            },
            tab
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-blue-400" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-400 font-mono font-bold", children: [
              score,
              " XP"
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-5xl mx-auto px-6 py-12", children: activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6 py-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight", children: [
            "-ig + Adverb = ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlowingText, { children: "Немецкий на C1-стероидах" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-400 max-w-2xl mx-auto", children: "Немецкий – язык конструкций. Прокачай свой стиль, превращая обычные наречия в точные инструменты описания." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "grid md:grid-cols-3 gap-6", children: [
          { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "text-blue-400" }), title: "Трансформация", desc: "Превращает наречие или существительное в прилагательное." },
          { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "text-purple-400" }), title: "Точность", desc: "Добавляет оттенок модальности и конкретики." },
          { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "text-yellow-400" }), title: "Стиль", desc: "Заменяет длинные фразы короткими и емкими формами." }
        ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "flex flex-col items-center text-center space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white/5 rounded-2xl", children: item.icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold", children: item.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-400 leading-relaxed", children: item.desc })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-500" }),
            " Ключевые типы"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "text-blue-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Temporale Adverbien" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: [
                { adv: "oft", form: "häufig", trans: "часто" },
                { adv: "Regel", form: "regelmäßig", trans: "регулярно" },
                { adv: "Gelegenheit", form: "gelegentlich", trans: "время от времени" }
              ].map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-3 bg-white/5 rounded-xl group hover:bg-white/10 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500 text-xs uppercase block", children: "Форма" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono font-bold text-blue-300", children: row.form })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right flex items-center gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-gray-300 italic", children: row.trans }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(row.form), className: "p-2 text-gray-400 hover:text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }) })
                ] })
              ] }, i)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "text-purple-400" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Lokale Adverbien" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: [
                { adv: "nahe", form: "nahegelegen", trans: "поблизости" },
                { adv: "oben", form: "obig", trans: "указанный выше" },
                { adv: "innen", form: "innerlich", trans: "внутренне" }
              ].map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-3 bg-white/5 rounded-xl group hover:bg-white/10 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500 text-xs uppercase block", children: "Форма" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono font-bold text-purple-300", children: row.form })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right flex items-center gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-gray-300 italic", children: row.trans }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(row.form), className: "p-2 text-gray-400 hover:text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }) })
                ] })
              ] }, i)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-[40px] p-10 border border-white/10 text-center relative overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Формула C1-мастера" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-center gap-4 text-3xl font-mono", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white/10 px-6 py-3 rounded-2xl border border-white/20", children: "Основа" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "+" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-500 px-6 py-3 rounded-2xl shadow-lg shadow-blue-500/40", children: "-ig" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400", children: "=" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white/10 px-6 py-3 rounded-2xl border border-white/20 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300", children: "Style" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mt-4 italic", children: "Пример: Geduld + ig = geduldig (терпеливый)" })
        ] }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-center mb-12", children: "Интерактивная практика" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "max-w-2xl mx-auto space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold", children: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Перефразирование как носитель" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "space-y-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg", children: [
              "Как сказать ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 font-semibold italic", children: '"mit Vorsicht"' }),
              " одним словом?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: ex1Input,
                  onChange: (e) => setEx1Input(e.target.value),
                  placeholder: "Впишите слово...",
                  className: "flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-xl"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: checkEx1,
                  className: "bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2",
                  children: [
                    "Проверить ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
                  ]
                }
              )
            ] }),
            ex1Feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl flex items-start gap-3 border ${ex1Feedback.status === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ex1Feedback.text })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "max-w-2xl mx-auto space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold", children: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Выберите правильный вариант" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "space-y-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "Sie arbeitet immer zur selben Zeit. → Sie arbeitet ..." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-3", children: ["gelegentlich", "häufig", "regelmäßig"].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => checkEx2(opt),
                className: `p-4 rounded-2xl text-left font-medium border transition-all ${ex2Answer === opt ? "bg-blue-600 border-blue-400 scale-[1.02]" : "bg-white/5 border-white/10 hover:bg-white/10"}`,
                children: opt
              },
              opt
            )) }),
            ex2Feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl flex items-start gap-3 border ${ex2Feedback.status === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ex2Feedback.text })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto pt-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-500/30 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xl font-bold mb-1", children: "Твой прогресс" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400", children: [
              "Выполнено упражнений: ",
              completedExercises.length,
              " / 2"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-4xl font-black text-blue-400 italic", children: [
            Math.round(completedExercises.length / 2 * 100),
            "%"
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "max-w-5xl mx-auto px-6 py-12 border-t border-white/5 mt-12 text-center text-gray-500 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas Deutsch. Crafted with ❤️ for Language Ninjas." }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
