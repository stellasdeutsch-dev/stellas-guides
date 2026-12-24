/* mini-g-148 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData4 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData4.node;
  var Briefcase = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData5 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData5.node;
  var ChevronRight = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData6 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData6.node;
  var CircleCheck = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData7 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData7.node;
  var CircleX = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData8 = {
    name: "layers",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo"
        }
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc"
        }
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6"
        }
      ]
    ],
    aliases: ["layers-3"]
  };
  __iconData8.node;
  var Layers = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Sparkles = createLucideIcon(__iconData9);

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
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const speak = (text) => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "de-DE";
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    };
    const theoryData = [
      {
        id: "ismus",
        suffix: "-ismus / -asmus",
        gender: "der",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "w-6 h-6 text-blue-400" }),
        description: "Обозначает системы, идеологии, направления или явления.",
        examples: [
          { de: "der Kapitalismus", ru: "капитализм" },
          { de: "der Realismus", ru: "реализм" },
          { de: "der Rassismus", ru: "расизм" },
          { de: "der Egoismus", ru: "эгоизм" },
          { de: "der Alkoholismus", ru: "алкоголизм" }
        ],
        usage: "Идеально для эссе и анализов. Сочетается с глаголами: existieren, kritisieren, analysieren."
      },
      {
        id: "ment",
        suffix: "-ment",
        gender: "das",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-6 h-6 text-emerald-400" }),
        description: "Результат действия, процесс, состояние или инструмент.",
        examples: [
          { de: "das Dokument", ru: "документ" },
          { de: "das Instrument", ru: "инструмент" },
          { de: "das Argument", ru: "аргумент" },
          { de: "das Management", ru: "управление" },
          { de: "das Engagement", ru: "вовлечённость" }
        ],
        usage: "Для формального и делового языка. Экономика, право, культура."
      },
      {
        id: "anz",
        suffix: "-anz",
        gender: "die",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6 text-purple-400" }),
        description: "Абстрактное качество или состояние. Обычно от прилагательных.",
        examples: [
          { de: "die Toleranz", ru: "терпимость" },
          { de: "die Distanz", ru: "дистанция" },
          { de: "die Arroganz", ru: "высокомерие" },
          { de: "die Eleganz", ru: "элегантность" },
          { de: "die Relevanz", ru: "значимость" }
        ],
        usage: "Академическая и психологическая лексика. tolerant → Toleranz."
      },
      {
        id: "enz",
        suffix: "-enz",
        gender: "die",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-6 h-6 text-yellow-400" }),
        description: "Абстрактное понятие, свойство, качество в науке и философии.",
        examples: [
          { de: "die Intelligenz", ru: "интеллект" },
          { de: "die Effizienz", ru: "эффективность" },
          { de: "die Existenz", ru: "существование" },
          { de: "die Frequenz", ru: "частота" },
          { de: "die Differenz", ru: "различие" }
        ],
        usage: "Технические и философские тексты. Описание абстрактных состояний."
      },
      {
        id: "ar",
        suffix: "-är / -or",
        gender: "der",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-6 h-6 text-orange-400" }),
        description: "Профессии, роли, звания. Часто юридическая или медицинская сфера.",
        examples: [
          { de: "der Sekretär", ru: "секретарь" },
          { de: "der Millionär", ru: "миллионер" },
          { de: "der Kommentator", ru: "комментатор" },
          { de: "der Doktor", ru: "доктор" },
          { de: "der Aktionär", ru: "акционер" }
        ],
        usage: "Деловой и политический контекст. Образует имена от глаголов: kommentieren → Kommentator."
      }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] animate-pulse delay-1000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-6 h-20 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-xl italic", children: "S" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "font-bold text-lg tracking-tight", children: "Stellas Deutsch" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[10px] uppercase tracking-widest text-white/40", children: "Advanced Noun Suffixes" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex bg-white/5 p-1 rounded-full border border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "theory" ? "bg-white text-black shadow-lg" : "hover:bg-white/5 text-white/60"}`,
              children: "Theorie"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: `px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "practice" ? "bg-white text-black shadow-lg" : "hover:bg-white/5 text-white/60"}`,
              children: "Praxis"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "relative z-10 max-w-5xl mx-auto px-6 py-12", children: activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryView, { data: theoryData, onSpeak: speak }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticeView, { onSpeak: speak, setScore, score }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "relative z-10 border-t border-white/10 py-12 text-center text-white/30 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas Deutsch. Уровень B2-C1. Сделано с любовью к немецкому." }) })
    ] });
  }
  function TheoryView({ data, onSpeak }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "text-center max-w-2xl mx-auto space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent", children: "Nachsilben bei Nomen" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-white/60", children: "Как по-немецки выразить сложные абстрактные понятия? Магия суффиксов превращает качества и действия в полноценные концепты." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:border-white/20 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-20 -top-20 w-40 h-40 bg-blue-500/10 blur-[60px] group-hover:bg-blue-500/20 transition-all" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-start justify-between mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-black/40 rounded-2xl border border-white/10 shadow-inner", children: item.icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold tracking-tight", children: item.suffix }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold uppercase px-2 py-0.5 rounded ${item.gender === "der" ? "bg-blue-500/20 text-blue-400" : item.gender === "die" ? "bg-purple-500/20 text-purple-400" : "bg-emerald-500/20 text-emerald-400"}`, children: item.gender })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/70 mb-8 leading-relaxed", children: item.description }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mb-8", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between group/line p-2 rounded-xl hover:bg-white/5 transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => onSpeak(ex.de),
                className: "w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/20 text-white/40 hover:text-white transition-all",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-white/90", children: ex.de })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/40 text-sm italic", children: ex.ru })
        ] }, idx)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-black/40 border border-white/5 p-4 rounded-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-white/40" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-semibold text-white/40 uppercase tracking-widest", children: "Контекст" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-white/60 leading-relaxed italic", children: item.usage })
        ] })
      ] }, item.id)) })
    ] });
  }
  function PracticeView({ onSpeak, score, setScore }) {
    const [currentStep, setCurrentStep] = (0, import_react4.useState)(0);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react4.useState)(null);
    const [isAnswered, setIsAnswered] = (0, import_react4.useState)(false);
    const [inputVal, setInputVal] = (0, import_react4.useState)("");
    const questions = [
      {
        type: "suffix-match",
        word: "intelligent",
        options: ["-ismus", "-anz", "-enz", "-ment"],
        correct: "-enz",
        explanation: "Большинство слов, заканчивающихся на -ent (intelligent, effizient, präsent), образуют существительные женского рода с суффиксом -enz. Это латинская модель словообразования."
      },
      {
        type: "gender-guess",
        word: "Aktionär",
        options: ["der", "die", "das"],
        correct: "der",
        explanation: "Суффиксы -är и -or у названий людей всегда указывают на мужской род (der): это профессия или роль человека (Sekretär, Millionär, Aktionär)."
      },
      {
        type: "input",
        root: "engagieren",
        correct: "Engagement",
        explanation: 'Глагол "engagieren" заимствован из французского языка. Существительные от таких глаголов часто образуются с помощью суффикса -ment и имеют средний род (das Engagement).'
      }
    ];
    const handleAnswer = (option) => {
      if (isAnswered) return;
      setSelectedAnswer(option);
      setIsAnswered(true);
      if (option === questions[currentStep].correct) {
        setScore((s) => s + 1);
        onSpeak("Richtig!");
      } else {
        onSpeak("Leider falsch.");
      }
    };
    const handleInputSubmit = () => {
      if (isAnswered) return;
      setIsAnswered(true);
      if (inputVal.trim().toLowerCase() === questions[currentStep].correct.toLowerCase()) {
        setScore((s) => s + 1);
        onSpeak("Hervorragend!");
      } else {
        onSpeak("Schade.");
      }
    };
    const nextQuestion = () => {
      setIsAnswered(false);
      setSelectedAnswer(null);
      setInputVal("");
      if (currentStep < questions.length - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        setCurrentStep("result");
      }
    };
    if (currentStep === "result") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-xl mx-auto text-center space-y-8 py-12 animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative inline-block", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-500 blur-[80px] opacity-20" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-24 h-24 mx-auto text-yellow-400 relative z-10 animate-bounce" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Тест завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-6xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent", children: [
          score,
          " / ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/60 text-lg", children: score === questions.length ? "Вы настоящий магистр суффиксов! Стелла вами гордится." : "Отличная попытка! Повторите теорию и попробуйте снова." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrentStep(0);
              setScore(0);
              setIsAnswered(false);
            },
            className: "px-10 py-4 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform shadow-xl",
            children: "Начать заново"
          }
        )
      ] });
    }
    const q = questions[currentStep];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs uppercase tracking-[0.2em] text-white/40 font-bold", children: [
          "Упражнение ",
          currentStep + 1,
          " из ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-1", children: questions.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 w-8 rounded-full transition-all duration-500 ${i <= currentStep ? "bg-blue-500" : "bg-white/10"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-sm relative overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
        q.type === "suffix-match" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-medium text-center", children: [
            "Какую ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 font-bold italic underline decoration-blue-500/30", children: "Nachsilbe" }),
            " нужно добавить?"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-5xl font-bold text-center py-6 bg-white/5 rounded-2xl border border-white/5", children: [
            q.word,
            " → ???"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 gap-4", children: q.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAnswer(opt),
              className: `p-6 rounded-2xl text-xl font-bold border transition-all ${isAnswered ? opt === q.correct ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : selectedAnswer === opt ? "bg-red-500/20 border-red-500/50 text-red-400 opacity-50" : "bg-white/5 border-white/5 opacity-30" : "bg-white/5 border-white/10 hover:border-white/40 hover:bg-white/10 hover:scale-[1.02]"}`,
              children: opt
            },
            opt
          )) })
        ] }),
        q.type === "gender-guess" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-medium text-center", children: "Определите род существительного:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-5xl font-bold text-center py-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/20", children: "___" }),
            " ",
            q.word
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-3 gap-4", children: q.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAnswer(opt),
              className: `p-6 rounded-2xl text-xl font-bold border transition-all ${isAnswered ? opt === q.correct ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-lg shadow-emerald-500/10" : selectedAnswer === opt ? "bg-red-500/20 border-red-500/50 text-red-400" : "bg-white/5 border-white/5 opacity-30" : "bg-white/5 border-white/10 hover:border-white/40 hover:bg-white/10"}`,
              children: opt
            },
            opt
          )) })
        ] }),
        q.type === "input" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-medium text-center", children: "Образуйте существительное от глагола:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl font-light text-white/50", children: q.root }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  value: inputVal,
                  onChange: (e) => setInputVal(e.target.value),
                  disabled: isAnswered,
                  placeholder: "Введите слово...",
                  className: "w-full max-w-md bg-white/5 border border-white/20 rounded-2xl p-6 text-center text-3xl font-bold focus:outline-none focus:border-blue-500 transition-colors"
                }
              ),
              !isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: handleInputSubmit,
                  className: "mt-6 px-12 py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition-colors",
                  children: "Проверить"
                }
              )
            ] })
          ] })
        ] }),
        isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl animate-in fade-in zoom-in duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start space-x-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: selectedAnswer === q.correct || q.type === "input" && inputVal.trim().toLowerCase() === q.correct.toLowerCase() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-6 h-6 text-red-400" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-lg mb-2", children: selectedAnswer === q.correct || q.type === "input" && inputVal.trim().toLowerCase() === q.correct.toLowerCase() ? "Великолепно!" : "Почти!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/70 leading-relaxed text-sm", children: q.explanation }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: nextQuestion,
                className: "mt-6 flex items-center space-x-2 text-blue-400 font-bold hover:text-blue-300 transition-colors group",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Далее" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
                ]
              }
            )
          ] })
        ] }) })
      ] }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
