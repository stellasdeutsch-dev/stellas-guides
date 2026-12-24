/* mini-g-047 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Sparkles = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData6 = {
    name: "trophy",
    size: 24,
    node: [
      ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
      ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
      ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
      ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
    ]
  };
  __iconData6.node;
  var Trophy = createLucideIcon(__iconData6);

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
  var apiKey = "local";
  var App = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("welcome");
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [stellaMood, setStellaMood] = (0, import_react4.useState)("happy");
    const [isSpeaking, setIsSpeaking] = (0, import_react4.useState)(false);
    const [ex1Answers, setEx1Answers] = (0, import_react4.useState)({});
    const [ex2Input, setEx2Input] = (0, import_react4.useState)("");
    const [ex3Selection, setEx3Selection] = (0, import_react4.useState)(null);
    const [feedback, setFeedback] = (0, import_react4.useState)({ show: false, text: "", isCorrect: false });
    const speak = async (text) => {
      if (isSpeaking) return;
      setIsSpeaking(true);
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
        const data = await response.json();
        const pcmData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (pcmData) {
          const audioBlob = pcmToWav(pcmData, 24e3);
          const url = URL.createObjectURL(audioBlob);
          const audio = new Audio(url);
          audio.onended = () => setIsSpeaking(false);
          audio.play();
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setIsSpeaking(false);
      }
    };
    const pcmToWav = (base64Pcm, sampleRate) => {
      const pcm = Uint8Array.from(atob(base64Pcm), (c) => c.charCodeAt(0)).buffer;
      const header = new ArrayBuffer(44);
      const view = new DataView(header);
      const writeString = (offset, string) => {
        for (let i = 0; i < string.length; i++) {
          view.setUint8(offset + i, string.charCodeAt(i));
        }
      };
      writeString(0, "RIFF");
      view.setUint32(4, 36 + pcm.byteLength, true);
      writeString(8, "WAVE");
      writeString(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeString(36, "data");
      view.setUint32(40, pcm.byteLength, true);
      const blob = new Blob([header, pcm], { type: "audio/wav" });
      return blob;
    };
    const checkEx1 = (id, choice, correct) => {
      const isCorrect = choice === correct;
      setEx1Answers((prev) => ({ ...prev, [id]: { choice, isCorrect } }));
      if (isCorrect) {
        setStellaMood("proud");
        showFeedback(true, "Верно! Приставки ab-, an-, auf- всегда отделяются и забирают на себя ударение.");
      } else {
        setStellaMood("thinking");
        showFeedback(false, "Не совсем. Запомни: приставки be-, ge-, er-, ver- никогда не отделяются.");
      }
    };
    const checkEx2 = () => {
      const correct = "Ich stehe um 7 Uhr auf";
      const userVal = ex2Input.trim().toLowerCase().replace(".", "");
      const isCorrect = userVal === correct.toLowerCase();
      if (isCorrect) {
        setStellaMood("happy");
        showFeedback(true, "Отлично! Глагол 'aufstehen' отделяемый, поэтому 'auf' улетает в самый конец предложения.");
      } else {
        setStellaMood("sad");
        showFeedback(false, `Почти! Правильный порядок: 'Ich stehe ... auf'. В немецком отделяемая приставка – это 'хвост' предложения.`);
      }
    };
    const showFeedback = (isCorrect, text) => {
      setFeedback({ show: true, text, isCorrect });
      setTimeout(() => setFeedback((f) => ({ ...f, show: false })), 5e3);
    };
    const Stella = () => {
      const moods = {
        happy: "😊",
        proud: "🤩",
        thinking: "🤔",
        sad: "😟",
        wink: "😉"
      };
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center transition-all duration-500 transform hover:scale-110", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-gradient-to-br from-white to-zinc-200 rounded-full shadow-2xl border-4 border-white flex items-center justify-center text-5xl mb-4 animate-bounce-slow", children: moods[stellaMood] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/20 text-sm font-medium text-zinc-800", children: "Стелла" })
      ] });
    };
    const SectionNav = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4 bg-white/20 backdrop-blur-xl p-2 rounded-3xl border border-white/30 shadow-2xl z-50", children: ["welcome", "theory", "lab", "practice"].map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: () => setActiveSection(sec),
        className: `px-6 py-2 rounded-2xl transition-all duration-300 font-medium ${activeSection === sec ? "bg-white text-zinc-900 shadow-xl" : "text-white hover:bg-white/10"}`,
        children: sec.charAt(0).toUpperCase() + sec.slice(1)
      },
      sec
    )) });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-zinc-900 font-sans selection:bg-blue-100 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/30 blur-[120px] rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/30 blur-[120px] rounded-full" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionNav, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-6 pt-12 pb-32", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "flex items-center justify-between mb-16", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-6 h-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-2xl font-bold tracking-tight", children: "Stellas Deutsch 2026" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden md:flex items-center gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-48 h-2 bg-zinc-200 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "h-full bg-blue-600 transition-all duration-1000 ease-out",
                style: { width: `${activeSection === "practice" ? 100 : activeSection === "lab" ? 66 : activeSection === "theory" ? 33 : 0}%` }
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-zinc-400 uppercase tracking-widest", children: "A1-A2 Level" })
          ] })
        ] }),
        feedback.show && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 rounded-3xl shadow-2xl border transition-all duration-500 animate-in fade-in slide-in-from-top-4 ${feedback.isCorrect ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          feedback.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: feedback.text })
        ] }) }),
        activeSection === "welcome" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-center py-20 animate-in fade-in slide-in-from-bottom-8 duration-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stella, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-5xl md:text-7xl font-bold mt-12 mb-6 tracking-tight bg-gradient-to-b from-zinc-800 to-zinc-500 bg-clip-text text-transparent", children: "Мир немецких приставок" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-zinc-500 max-w-2xl leading-relaxed mb-12", children: 'Приставки в немецком языке – это как специи. Один глагол с разными приставками может значить "вставать", "понимать" или "признаваться". Давай разберемся вместе!' }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveSection("theory"),
              className: "px-10 py-5 bg-zinc-900 text-white rounded-full font-bold text-lg shadow-2xl hover:bg-zinc-800 hover:scale-105 transition-all flex items-center gap-3 group",
              children: [
                "Начать обучение ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "group-hover:translate-x-2 transition-transform" })
              ]
            }
          )
        ] }),
        activeSection === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group bg-white p-10 rounded-[40px] shadow-sm border border-zinc-100 hover:shadow-2xl transition-all duration-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "text-blue-600 w-8 h-8" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-4", children: "Отделяемые" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-zinc-500 leading-relaxed mb-6", children: [
                "Всегда ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 font-bold", children: "ударные" }),
                '. В предложении они "убегают" в самый конец.'
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["ab-", "an-", "auf-", "aus-", "ein-", "mit-"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-4 py-2 bg-blue-50 text-blue-700 rounded-xl font-mono font-bold text-sm", children: p }, p)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => speak("Ich fahre morgen ab."),
                  className: "mt-8 flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-blue-600 transition-colors",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }),
                    " Слушать пример"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group bg-white p-10 rounded-[40px] shadow-sm border border-zinc-100 hover:shadow-2xl transition-all duration-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-purple-600 w-8 h-8" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-4", children: "Неотделяемые" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-zinc-500 leading-relaxed mb-6", children: [
                "Никогда ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-600 font-bold", children: "не отделяются" }),
                ". Ударение всегда падает на корень."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["be-", "ge-", "er-", "ver-", "zer-", "ent-"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-4 py-2 bg-purple-50 text-purple-700 rounded-xl font-mono font-bold text-sm", children: p }, p)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => speak("Ich verstehe dich."),
                  className: "mt-8 flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-purple-600 transition-colors",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }),
                    " Слушать пример"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] overflow-hidden shadow-sm border border-zinc-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-10 border-b border-zinc-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-2xl font-bold", children: "Сравнительная таблица" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { className: "bg-zinc-50 text-zinc-400 text-xs uppercase tracking-widest", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-10 py-5", children: "Приставка" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-10 py-5", children: "Пример" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-10 py-5", children: "Перевод" })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { className: "divide-y divide-zinc-50", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-zinc-50/50 transition-colors", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 font-mono font-bold text-blue-600", children: "auf-" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6", children: "aufstehen" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 text-zinc-500", children: "вставать" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-zinc-50/50 transition-colors", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 font-mono font-bold text-purple-600", children: "ver-" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6", children: "verkaufen" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 text-zinc-500", children: "продавать" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-zinc-50/50 transition-colors", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 font-mono font-bold text-blue-600", children: "an-" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6", children: "ankommen" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "px-10 py-6 text-zinc-500", children: "прибывать" })
                ] })
              ] })
            ] }) })
          ] })
        ] }),
        activeSection === "lab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Лаборатория глаголов 🧪" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-zinc-500", children: "Посмотри, как приставка ведет себя в предложении" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-12 rounded-[50px] shadow-2xl border border-white flex flex-col items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-baseline gap-4 text-3xl md:text-5xl font-mono font-bold text-zinc-800 mb-12 flex-wrap justify-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ich" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 bg-blue-50 px-2 rounded-lg", children: "auf" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-zinc-800", children: "stehe" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "um 7 Uhr." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full max-w-lg h-1 bg-zinc-100 relative mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-600 animate-pulse-fast shadow-[0_0_20px_rgba(37,99,235,0.4)]" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center p-8 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200 w-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium text-zinc-600 mb-4 italic", children: "Финальное предложение:" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl md:text-4xl font-bold flex flex-wrap justify-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ich" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-zinc-800 border-b-4 border-blue-600", children: "stehe" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "um 7 Uhr" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 animate-bounce-horizontal bg-blue-50 px-3 py-1 rounded-xl", children: "auf." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 w-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 rounded-3xl bg-amber-50 border border-amber-100 flex gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm", children: "💡" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-amber-900 leading-relaxed", children: [
                  'В обычном предложении приставка уходит в самый конец. Даже если предложение очень длинное: "Ich ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "stehe" }),
                  " heute wegen der Arbeit schon sehr früh ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "auf" }),
                  '."'
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 rounded-3xl bg-blue-50 border border-blue-100 flex gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 shrink-0 bg-white rounded-full flex items-center justify-center shadow-sm", children: "⚙️" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-blue-900 leading-relaxed", children: [
                  "Если есть модальный глагол (können, wollen), глагол идет в инфинитиве в конец и ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "приставка не отделяется" }),
                  ': "Ich will früh ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "aufstehen" }),
                  '."'
                ] })
              ] })
            ] })
          ] })
        ] }),
        activeSection === "practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-10 rounded-[40px] shadow-sm border border-zinc-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Упражнение 1: Тип приставки" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-zinc-100 rounded-full text-xs font-bold text-zinc-500 uppercase", children: "Sort It" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-zinc-500 mb-8", children: "Определи, отделяемая приставка или нет:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: [
              { id: "q1", verb: "erzählen", pref: "er-", type: "un" },
              { id: "q2", verb: "anrufen", pref: "an-", type: "tr" },
              { id: "q3", verb: "vorbereiten", pref: "vor-", type: "tr" }
            ].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center justify-between p-6 bg-zinc-50 rounded-3xl gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(q.verb), className: "w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold font-mono", children: q.verb })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => checkEx1(q.id, "tr", q.type === "tr" ? "tr" : "un"),
                    className: `px-6 py-3 rounded-2xl font-bold transition-all ${ex1Answers[q.id]?.choice === "tr" ? ex1Answers[q.id].isCorrect ? "bg-emerald-500 text-white" : "bg-red-500 text-white" : "bg-white border border-zinc-200 hover:border-blue-500"}`,
                    children: "Отделяемая"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => checkEx1(q.id, "un", q.type === "un" ? "un" : "tr"),
                    className: `px-6 py-3 rounded-2xl font-bold transition-all ${ex1Answers[q.id]?.choice === "un" ? ex1Answers[q.id].isCorrect ? "bg-emerald-500 text-white" : "bg-red-500 text-white" : "bg-white border border-zinc-200 hover:border-purple-500"}`,
                    children: "Неотделяемая"
                  }
                )
              ] })
            ] }, q.id)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-zinc-900 p-10 md:p-16 rounded-[50px] text-white shadow-2xl relative overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 120 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-4", children: "Упражнение 2: Конструктор" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-zinc-400 mb-10 max-w-md", children: [
              "Составь предложение в Präsens. Используй слова: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Ich / um 7 Uhr / aufstehen" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative group max-w-xl", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: ex2Input,
                  onChange: (e) => setEx2Input(e.target.value),
                  placeholder: "Напиши предложение здесь...",
                  className: "w-full bg-white/10 border border-white/20 rounded-3xl px-8 py-6 text-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all placeholder:text-zinc-600"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: checkEx2,
                  className: "absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-zinc-900 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-6 text-sm text-zinc-500 font-mono", children: "Подсказка: Стелла встает рано..." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block p-4 bg-white rounded-3xl shadow-xl mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stella, {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-2xl font-bold", children: "Ты отлично справляешься!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-zinc-500 mt-2", children: "Продолжай практиковаться и немецкие глаголы станут твоими друзьями." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes bounce-horizontal {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .animate-bounce-slow { animation: bounce-slow 4s infinite ease-in-out; }
        .animate-bounce-horizontal { animation: bounce-horizontal 2s infinite ease-in-out; }
        .animate-pulse-fast { animation: pulse-fast 1.5s infinite ease-in-out; }
        
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Apple-style smooth scroll */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: #d1d1d6;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #a1a1a6;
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
