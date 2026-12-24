/* mini-g-144 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData2 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData2.node;
  var ChevronRight = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Zap = createLucideIcon(__iconData8);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var THEORY_CATEGORIES = [
    {
      id: "kontrast",
      title: "Kontrast (contrast)",
      description: "When you need to show a contradiction or an unexpected result.",
      adverbs: [
        { word: "jedoch", translation: "however" },
        { word: "trotzdem", translation: "nevertheless" },
        { word: "dennoch", translation: "even so" },
        { word: "allerdings", translation: "though" }
      ],
      example: "Ich war müde. Dennoch ging ich ins Fitnessstudio.",
      exampleTr: "I was tired. Even so, I went to the gym."
    },
    {
      id: "folge",
      title: "Folge (result)",
      description: "The logical result of what came before.",
      adverbs: [
        { word: "deshalb", translation: "that's why" },
        { word: "darum", translation: "for that reason" },
        { word: "deswegen", translation: "because of that" },
        { word: "infolgedessen", translation: "as a result" }
      ],
      example: "Er ist krank. Deshalb bleibt er zu Hause.",
      exampleTr: "He's sick. That's why he's staying home."
    },
    {
      id: "ergaenzung",
      title: "Ergänzung (addition)",
      description: "We build on the idea with new details.",
      adverbs: [
        { word: "außerdem", translation: "besides that" },
        { word: "ferner", translation: "furthermore" },
        { word: "zudem", translation: "in addition" }
      ],
      example: "Sie ist intelligent. Außerdem spricht sie drei Sprachen.",
      exampleTr: "She's smart. Besides that, she speaks three languages."
    }
  ];
  var EXERCISES = [
    {
      id: 1,
      type: "syntax",
      question: "Put the sentence together with the correct word order (V2):",
      segments: ["Er hat viel gelernt.", "hat", "die Prüfung", "bestanden.", "Trotzdem"],
      correctOrder: ["Er hat viel gelernt.", "Trotzdem", "hat", "er", "die Prüfung", "bestanden."],
      fullSentence: "Er hat viel gelernt. Trotzdem hat er die Prüfung bestanden.",
      explanation: "In German, Verbindungsadverbien take first place in the sentence and the verb is strictly second (V2 rule). English says “Nevertheless, he passed,” but in German the verb hat comes right after Trotzdem."
    },
    {
      id: 2,
      type: "choice",
      question: "Choose the adverb that fits the meaning best:",
      context: "Wir wollten pünktlich ankommen. ___ hatte unser Zug zwei Stunden Verspätung.",
      options: ["Deshalb", "Jedoch", "Danach"],
      correct: "Jedoch",
      explanation: 'This calls for a contrast: we wanted to arrive on time, BUT (however) the train was late. "Deshalb" (that\'s why) would make no logical sense here.'
    },
    {
      id: 3,
      type: "fill",
      question: "Fill in the adverb that gives the reason (Begründung):",
      sentence: "Ich kann heute nicht kommen. Ich bin ___ krank.",
      correct: "nämlich",
      explanation: '"Nämlich" often sits in the middle of the sentence and explains the reason ("you see", "because"). It makes your German sound more natural at B2-C1.'
    }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [currentStep, setCurrentStep] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const [userInput, setUserInput] = (0, import_react4.useState)("");
    const [speaking, setSpeaking] = (0, import_react4.useState)(false);
    const speakText = async (text) => {
      if (speaking) return;
      setSpeaking(true);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Say in German: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            }
          })
        });
        const data = await response.json();
        const audioData = data.candidates[0].content.parts[0].inlineData.data;
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const audioBuffer = await audioContext.decodeAudioData(base64ToBuffer(audioData));
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.onended = () => setSpeaking(false);
        source.start();
      } catch (error) {
        console.error("Audio error:", error);
        setSpeaking(false);
      }
    };
    const base64ToBuffer = (base64) => {
      const binaryString = window.atob(base64);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
      return bytes.buffer;
    };
    const handleCheckAnswer = (answer) => {
      const currentEx = EXERCISES[currentStep];
      let isCorrect = false;
      if (currentEx.type === "choice") {
        isCorrect = answer === currentEx.correct;
      } else if (currentEx.type === "fill") {
        isCorrect = answer.toLowerCase().trim() === currentEx.correct.toLowerCase();
      }
      if (isCorrect) {
        setScore((s) => s + 1);
        setFeedback({ type: "success", msg: "Richtig! " + currentEx.explanation });
      } else {
        setFeedback({ type: "error", msg: "Falsch. " + currentEx.explanation });
      }
    };
    const nextStep = () => {
      setFeedback(null);
      setUserInput("");
      if (currentStep < EXERCISES.length - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        setActiveTab("finish");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-blue-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-6 h-16 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 font-bold text-xl tracking-tight", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Stellas Deutsch ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "2026" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-8 text-sm font-medium", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `${activeTab === "theory" ? "text-blue-600" : "text-gray-500"} hover:text-black transition-colors`,
              children: "Theorie"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setActiveTab("practice");
                setCurrentStep(0);
                setScore(0);
              },
              className: `${activeTab === "practice" ? "text-blue-600" : "text-gray-500"} hover:text-black transition-colors`,
              children: "Praxis"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-6 py-12", children: [
        activeTab === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "mb-16 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-6xl font-bold tracking-tight mb-6", children: "Verbindungsadverbien" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed", children: "The magic that ties your text together. Move from B2 to a confident C1 with advanced connectors." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 mb-12 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center group hover:shadow-xl transition-all duration-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-50 w-20 h-20 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelsTopLeft, { size: 40 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "The golden V2 rule" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-600 leading-relaxed", children: [
                "Unlike conjunctions (weil, dass), conjunctive adverbs are full members of the sentence. They stand in ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-black underline decoration-blue-500", children: "1st position" }),
                ", and the verb is always in ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-black underline decoration-blue-500", children: "2nd position" }),
                "."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-mono", children: "[Adverb] + [Verb] + [Subject] ..." })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-8", children: THEORY_CATEGORIES.map((cat, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 border border-gray-100 hover:border-blue-200 transition-all shadow-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600 font-bold text-sm tracking-widest uppercase mb-2 block", children: [
                  "Category ",
                  idx + 1
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: cat.title })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-100 p-3 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "text-gray-400" }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-6", children: cat.description }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8", children: cat.adverbs.map((adv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 p-4 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg mb-1 group-hover:text-blue-600", children: adv.word }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-400 uppercase tracking-tighter", children: adv.translation })
            ] }, adv.word)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 p-6 rounded-2xl border border-blue-100 relative overflow-hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-blue-600 font-medium mb-1", children: "Beispiel (example):" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-lg font-medium text-gray-800 italic", children: [
                    '"',
                    cat.example,
                    '"'
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-gray-500 mt-1", children: cat.exampleTr })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => speakText(cat.example),
                    className: "w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-blue-600 hover:scale-110 active:scale-95 transition-all",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-4 -bottom-4 text-blue-100/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 120 }) })
            ] })
          ] }, cat.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-16 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => {
                setActiveTab("practice");
                setCurrentStep(0);
                setScore(0);
              },
              className: "bg-black text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto",
              children: [
                "Go to practice ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 20, className: "fill-yellow-400 text-yellow-400" })
              ]
            }
          ) })
        ] }),
        activeTab === "practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "max-w-2xl mx-auto animate-in zoom-in-95 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-medium text-gray-400 uppercase tracking-widest", children: [
              "Exercise ",
              currentStep + 1,
              " of ",
              EXERCISES.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white px-4 py-1 rounded-full border border-gray-200 text-sm font-bold", children: [
              "Score: ",
              score
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] p-10 shadow-2xl border border-gray-100 relative overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-8 leading-tight", children: EXERCISES[currentStep].question }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10", children: [
              EXERCISES[currentStep].type === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 bg-gray-50 rounded-2xl mb-4 font-medium text-lg border border-dashed border-gray-300", children: EXERCISES[currentStep].context }),
                EXERCISES[currentStep].options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    disabled: !!feedback,
                    onClick: () => handleCheckAnswer(opt),
                    className: "w-full text-left p-5 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all font-medium flex items-center justify-between group",
                    children: [
                      opt,
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18, className: "text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" })
                    ]
                  },
                  opt
                ))
              ] }),
              EXERCISES[currentStep].type === "fill" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 bg-gray-50 rounded-3xl mb-6 font-medium text-xl text-center leading-loose border-2 border-gray-100", children: EXERCISES[currentStep].sentence.split("___").map((part, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react4.default.Fragment, { children: [
                  part,
                  i === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "input",
                    {
                      type: "text",
                      value: userInput,
                      onChange: (e) => setUserInput(e.target.value),
                      disabled: !!feedback,
                      placeholder: "...",
                      className: "mx-2 w-32 border-b-2 border-blue-500 bg-transparent text-center focus:outline-none focus:border-blue-700 text-blue-600 placeholder:text-blue-200"
                    }
                  )
                ] }, i)) }),
                !feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => handleCheckAnswer(userInput),
                    className: "w-full bg-blue-600 text-white p-5 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all",
                    children: "Überprüfen"
                  }
                )
              ] }),
              EXERCISES[currentStep].type === "syntax" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-6 italic", children: "Hint: adverb first, then the verb!" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-900 text-white p-8 rounded-3xl font-mono text-lg mb-8 shadow-inner ring-4 ring-gray-100", children: EXERCISES[currentStep].fullSentence }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => handleCheckAnswer(true),
                    className: "w-full bg-black text-white p-5 rounded-2xl font-bold transition-all",
                    children: "Ich habe es verstanden!"
                  }
                )
              ] })
            ] }),
            feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-8 rounded-3xl animate-in slide-in-from-top-4 duration-300 ${feedback.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
              feedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "shrink-0 mt-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "shrink-0 mt-1" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg mb-2", children: feedback.type === "success" ? "Great!" : "Almost there!" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90 leading-relaxed mb-4", children: feedback.msg }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: nextStep,
                    className: `px-6 py-2 rounded-full font-bold text-sm transition-all ${feedback.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"}`,
                    children: "Continue"
                  }
                )
              ] })
            ] }) })
          ] })
        ] }),
        activeTab === "finish" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center py-20 animate-in fade-in duration-1000", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-32 bg-yellow-400 rounded-[40px] flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-yellow-200 rotate-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 64 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl font-bold mb-4", children: "Herzlichen Glückwunsch!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-500 mb-12", children: "You've got the basics of Verbindungsadverbien down. Now your writing will sound like a native speaker's." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-3xl border border-gray-100 inline-block px-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm uppercase tracking-widest text-gray-400 mb-2", children: "Final score" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-6xl font-black", children: [
              Math.round(score / EXERCISES.length * 100),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setActiveTab("theory");
                setCurrentStep(0);
              },
              className: "text-blue-600 font-bold hover:underline",
              children: "Back to theory"
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "max-w-4xl mx-auto px-6 py-20 text-center border-t border-gray-200 mt-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-gray-300 uppercase tracking-widest mb-4", children: "Powered by Stellas Deutsch Engine" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-gray-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-gray-200" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-gray-200" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full -z-10 pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400/10 blur-[120px] rounded-full -z-10 pointer-events-none" })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
