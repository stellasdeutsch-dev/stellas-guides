/* mini-g-153 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData6 = {
    name: "message-square",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
          key: "18887p"
        }
      ]
    ]
  };
  __iconData6.node;
  var MessageSquare = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData7 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData7.node;
  var Smartphone = createLucideIcon(__iconData7);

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
  var colors = {
    bg: "bg-[#000000]",
    card: "bg-[#1c1c1e]/80",
    accent: "text-[#007AFF]",
    glow: "shadow-[0_0_15px_rgba(0,122,255,0.5)]",
    gradient: "from-[#007AFF] to-[#00C7BE]"
  };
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
              voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
            }
          }
        })
      });
      const result = await response.json();
      const audioData = result.candidates[0].content.parts[0].inlineData.data;
      const audioBlob = new Blob([Uint8Array.from(atob(audioData), (c) => c.charCodeAt(0))], { type: "audio/wav" });
      const url = URL.createObjectURL(audioBlob);
      const audio = new Audio(url);
      audio.play();
    } catch (error) {
      console.error("Audio playback failed", error);
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = "de-DE";
      window.speechSynthesis.speak(msg);
    }
  };
  var GlassCard = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `backdrop-blur-xl border border-white/10 rounded-3xl p-6 transition-all duration-500 hover:border-white/20 ${className}`, children });
  var SectionTitle = ({ children, icon: Icon2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold mb-8 flex items-center gap-3 text-white", children: [
    Icon2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "text-[#007AFF]" }),
    children
  ] });
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [exercises, setExercises] = (0, import_react4.useState)([
      {
        id: 1,
        type: "choice",
        question: "Как лучше всего усилить прилагательное в рекламе нового гаджета?",
        options: [
          { text: "sehr modern", correct: false, comment: "Это грамматически верно, но слишком нейтрально для рекламы. Рекламе нужен 'взрыв'." },
          { text: "hypermodern", correct: true, comment: "Правильно! Приставка 'hyper-' создает ощущение эксклюзивности и технологичности, что идеально для маркетинга." },
          { text: "relativ modern", correct: false, comment: "Нет, 'relativ' наоборот ослабляет значение. Вы не продадите товар, назвав его 'относительно современным'." }
        ],
        answered: false,
        feedback: ""
      },
      {
        id: 2,
        type: "fill",
        question: "Подбери частицу для разговора с друзьями (молодёжный сленг, 4 буквы, первая m): 'Das Konzert war ___ cool!'",
        correctAnswer: "mega",
        placeholder: "...",
        comment: "В молодёжном сленге 'mega', 'voll' или 'krass' – это стандарт. 'Sehr' звучало бы слишком официально в этой ситуации.",
        userAnswer: "",
        answered: false
      },
      {
        id: 3,
        type: "context",
        question: "В официальном письме (B2/C1) ты хочешь сказать, что проект прошел успешно. Какой вариант выберешь?",
        options: [
          { text: "Das Projekt war mega gut.", correct: false, comment: "Слишком разговорно. Уровни B2/C1 требуют умеренности в официальной переписке." },
          { text: "Das Projekt war übertrieben erfolgreich.", correct: false, comment: "'Übertrieben' – это сленговое усиление, не подходит для формального контекста." },
          { text: "Das Projekt war äußerst erfolgreich.", correct: true, comment: "Браво! На высоком уровне (C1) вместо простых 'sehr' мы используем более изысканные наречия, такие как 'äußerst' (крайне)." }
        ],
        answered: false
      }
    ]);
    const handleAnswer = (exId, option) => {
      setExercises((prev) => prev.map((ex) => {
        if (ex.id === exId) {
          return { ...ex, answered: true, selected: option };
        }
        return ex;
      }));
      updateProgress();
    };
    const updateProgress = () => {
      const answered = exercises.filter((ex) => ex.answered).length;
      setProgress(Math.round(answered / exercises.length * 100));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `min-h-screen ${colors.bg} text-gray-200 font-sans selection:bg-[#007AFF]/30`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 group cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-[#007AFF] to-[#00C7BE] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-bold tracking-tight text-white", children: [
            "Stellas Deutsch ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#007AFF]", children: "2026" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-8 text-sm font-medium", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setActiveTab("theory"), className: `${activeTab === "theory" ? "text-white" : "text-gray-500"} transition-colors`, children: "Теория" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setActiveTab("practice"), className: `${activeTab === "practice" ? "text-white" : "text-gray-500"} transition-colors`, children: "Практика" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-6 py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center mb-24 relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#007AFF]/20 rounded-full blur-[120px] -z-10" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 tracking-tighter", children: "Graduierung" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed", children: "От “Sehr schön” до “Einfach Hammer”. Искусство усиления смыслов в современном немецком." })
        ] }),
        activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "relative overflow-hidden group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-1 h-full bg-[#007AFF]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold mb-4 flex items-center gap-2 text-white", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-5 h-5 text-[#007AFF]" }),
                " Что это такое?"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 leading-relaxed mb-4", children: [
                "Это шкала интенсивности. Мы можем сделать прилагательное “громче” или “тише”. В грамматике это ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-mono", children: "Graduierung" }),
                "."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-2 italic text-sm border-l-2 border-white/10 pl-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "schön" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600", children: "→" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#007AFF]", children: "sehr schön" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "schön" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-600", children: "→" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-pink-500", children: "mega schön" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold mb-4 flex items-center gap-2 text-white", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-5 h-5 text-emerald-500" }),
                " Где применять?"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-3 text-gray-400", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Реклама:" }),
                    " Чтобы продать “самое-самое”."
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Разговор:" }),
                    " Для передачи живых эмоций."
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Чат:" }),
                    " Сленговые маркеры “свой-чужой”."
                  ] })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: Zap, children: "3 способа усилить смысл" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid lg:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "border-t-4 border-t-[#007AFF]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold mb-4 text-white uppercase tracking-wider text-sm", children: "1. Усилители (Partikeln)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: [
                { p: "sehr", m: "очень", ex: "Das ist sehr lecker." },
                { p: "wirklich", m: "действительно", ex: "Du bist wirklich schön." },
                { p: "total", m: "совсем", ex: "Ich bin total müde." },
                { p: "mega", m: "мега", ex: "Das war mega cool." }
              ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-[#007AFF]", children: item.p }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-gray-500 italic", children: item.m })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm text-gray-300", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.ex }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(item.ex), className: "p-1 hover:text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) })
                ] })
              ] }, i)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "border-t-4 border-t-pink-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold mb-4 text-white uppercase tracking-wider text-sm", children: "2. Приставки (Präfixe)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mb-4 italic", children: "Характерно для рекламы и сленга." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["super-", "ultra-", "hyper-", "mega-", "extra-", "fett-"].map((pref, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 rounded-full bg-pink-500/10 text-pink-500 border border-pink-500/20 text-sm font-bold", children: pref }, i)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 p-4 rounded-2xl bg-black/40 border border-white/5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-300 mb-2", children: "Примеры:" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2 text-sm", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "flex justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "supersexy" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak("supersexy"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "flex justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ultramodern" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak("ultramodern"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "flex justify-between", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "megafett" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak("megafett"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }) })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "border-t-4 border-t-amber-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold mb-4 text-white uppercase tracking-wider text-sm", children: "3. Сравнения (Vergleiche)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mb-4", children: "Безумные и яркие образы в речи." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 text-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-amber-500/5 rounded-xl border border-amber-500/10", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-500 font-bold mb-1 italic", children: "“Красивый как грех”" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Sündhaft schön." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-amber-500/5 rounded-xl border border-amber-500/10", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-500 font-bold mb-1 italic", children: "“Скучно до ужаса / глупо донельзя”" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Stinklangweilig / Saudumm." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-amber-500/5 rounded-xl border border-amber-500/10", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-500 font-bold mb-1 italic", children: "“Устал как собака / до смерти”" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Hundemüde / Totmüde." })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: BookOpen, children: "Как ослабить (Abschwächung)?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: [
              { p: "ein bisschen", m: "немного", ex: "Ich bin ein bisschen müde." },
              { p: "etwas", m: "слегка", ex: "Das ist etwas langweilig." },
              { p: "ziemlich", m: "довольно", ex: "Der Film war ziemlich gut." },
              { p: "relativ", m: "относительно", ex: "Die Wohnung ist relativ günstig." }
            ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#007AFF]/30 transition-all cursor-default group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#007AFF] font-bold mr-3", children: item.p }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-gray-500 text-sm", children: [
                  "(",
                  item.m,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(item.ex), className: "text-gray-500 group-hover:text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) })
            ] }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col justify-center items-center p-8 rounded-3xl bg-gradient-to-br from-[#1c1c1e] to-black border border-white/10 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-16 bg-[#007AFF]/10 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "text-[#007AFF] w-8 h-8" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xl font-bold mb-2", children: "Формула Эмоций" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[#007AFF] text-2xl font-mono font-bold tracking-tighter", children: "Partikel + Adjektiv" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 text-gray-500 text-sm italic", children: "Используйте это, чтобы оживить свою речь на уровнях B2-C1, добавляя нюансы, а не просто факты." })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-20 flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: "px-12 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 group shadow-[0_0_30px_rgba(255,255,255,0.2)]",
              children: [
                "Перейти к практике ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "group-hover:translate-x-1 transition-transform" })
              ]
            }
          ) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 max-w-3xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: Target, children: "Проверь себя" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-mono text-[#007AFF] bg-[#007AFF]/10 px-4 py-2 rounded-full", children: [
              "Прогресс: ",
              progress,
              "%"
            ] })
          ] }),
          exercises.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: `${ex.answered ? "opacity-100" : "opacity-90"} border-l-4 ${ex.answered ? ex.selected?.correct || ex.userAnswer === ex.correctAnswer ? "border-l-emerald-500" : "border-l-red-500" : "border-l-gray-700"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium mb-6", children: ex.question }),
            ex.type === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3", children: ex.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                disabled: ex.answered,
                onClick: () => handleAnswer(ex.id, opt),
                className: `text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${ex.answered ? opt.correct ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" : ex.selected === opt ? "bg-red-500/10 border-red-500 text-red-500" : "bg-black/20 border-white/5 opacity-50" : "bg-white/5 border-white/10 hover:border-[#007AFF] hover:bg-white/10"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
                  ex.answered && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }),
                  ex.answered && !opt.correct && ex.selected === opt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18 })
                ]
              },
              idx
            )) }),
            ex.type === "context" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3", children: ex.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                disabled: ex.answered,
                onClick: () => handleAnswer(ex.id, opt),
                className: `text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${ex.answered ? opt.correct ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" : ex.selected === opt ? "bg-red-500/10 border-red-500 text-red-500" : "bg-black/20 border-white/5 opacity-50" : "bg-white/5 border-white/10 hover:border-[#007AFF] hover:bg-white/10"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
                  ex.answered && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }),
                  ex.answered && !opt.correct && ex.selected === opt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18 })
                ]
              },
              idx
            )) }),
            ex.type === "fill" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  disabled: ex.answered,
                  placeholder: ex.placeholder,
                  className: "flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#007AFF] transition-colors font-mono",
                  onKeyDown: (e) => {
                    if (e.key === "Enter" && e.target.value.trim()) {
                      setExercises((prev) => prev.map((p) => p.id === ex.id ? { ...p, userAnswer: e.target.value.trim().toLowerCase(), answered: true } : p));
                      updateProgress();
                    }
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  disabled: ex.answered,
                  className: "px-6 rounded-2xl bg-[#007AFF] text-white font-bold disabled:opacity-50",
                  onClick: (e) => {
                    const val = e.target.previousSibling.value.trim().toLowerCase();
                    if (val) {
                      setExercises((prev) => prev.map((p) => p.id === ex.id ? { ...p, userAnswer: val, answered: true } : p));
                      updateProgress();
                    }
                  },
                  children: "Проверить"
                }
              )
            ] }),
            ex.answered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 animate-in slide-in-from-top-4 duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-400 leading-relaxed", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#007AFF] font-bold block mb-1", children: "Методический комментарий:" }),
              ex.type === "fill" ? ex.userAnswer === ex.correctAnswer ? `Великолепно! ${ex.comment}` : `Почти! Правильный ответ: ${ex.correctAnswer}. ${ex.comment}` : ex.selected.comment
            ] }) })
          ] }, ex.id)),
          progress === 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-center animate-bounce mt-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-white mb-2", children: "🎉 Модуль пройден!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-400", children: "Теперь ты мастер градуации. Твоя немецкая речь стала на 100% выразительнее!" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "border-t border-white/10 py-12 px-6 mt-24", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-gray-500 rounded-lg" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-500 font-bold", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 text-sm", children: "© 2026 Интерактивное руководство по немецкому языку. Уровень B2-C1." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 16 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 16 }) })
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
