/* mini-g-159-2 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData4 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData4.node;
  var CircleExclamationPoint = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Layers = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Sparkles = createLucideIcon(__iconData7);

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
  var apiKey = "local";
  function pcmToWav(pcmData, sampleRate) {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 32 + pcmData.length * 2, true);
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
    view.setUint32(40, pcmData.length * 2, true);
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(44 + i * 2, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  }
  var SpeakButton = ({ text, voice = "Kore" }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const speak = async () => {
      if (loading) return;
      setLoading(true);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Say in natural German: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
            }
          })
        });
        const result = await response.json();
        const audioBase64 = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioBase64) {
          const binaryString = atob(audioBase64);
          const pcmData = new Int16Array(binaryString.length / 2);
          for (let i = 0; i < pcmData.length; i++) {
            pcmData[i] = binaryString.charCodeAt(i * 2) | binaryString.charCodeAt(i * 2 + 1) << 8;
          }
          const wavBlob = pcmToWav(pcmData, 24e3);
          const audio = new Audio(URL.createObjectURL(wavBlob));
          audio.play();
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: speak,
        className: `p-2 rounded-full transition-all flex items-center gap-2 ${loading ? "opacity-50" : "hover:bg-blue-500/20 text-blue-400"}`,
        title: "Послушать произношение",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18, className: loading ? "animate-pulse" : "" })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [progress, setProgress] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [ex1Answer, setEx1Answer] = (0, import_react4.useState)(null);
    const [ex2Answer, setEx2Answer] = (0, import_react4.useState)("");
    const [ex2Submitted, setEx2Submitted] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000000] text-gray-100 font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 backdrop-blur-md border-b border-white/10 bg-black/50 p-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white", size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-xl font-bold tracking-tight", children: "Stellas Deutsch" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-1 bg-white/5 p-1 rounded-full border border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("theory"),
              className: `px-6 py-2 rounded-full transition-all text-sm font-medium ${activeTab === "theory" ? "bg-white/15 text-white shadow-inner" : "text-gray-400 hover:text-white"}`,
              children: "Theorie"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveTab("practice"),
              className: `px-6 py-2 rounded-full transition-all text-sm font-medium ${activeTab === "practice" ? "bg-white/15 text-white shadow-inner" : "text-gray-400 hover:text-white"}`,
              children: "Übungen"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex items-center gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[10px] uppercase tracking-widest text-gray-500", children: "Progress" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-1 bg-white/10 rounded-full mt-1 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-blue-500 transition-all duration-700", style: { width: `${progress}%` } }) })
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-5xl mx-auto p-6 pt-12", children: activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "text-center space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400", children: "Konditionale Zusammenhänge" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed", children: "Если бы да кабы, да по-немецки. Учимся строить условия на уровнях B2-C1." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 16 }),
            "Отвечают на вопрос: Unter welcher Bedingung?"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-3 gap-6", children: [
          {
            title: "Реальное",
            status: "Возможно",
            time: "Präsens",
            example: "Wenn ich Zeit habe, helfe ich dir.",
            color: "blue",
            desc: "Ситуация, которая может произойти на самом деле."
          },
          {
            title: "Малореальное",
            status: "Маловероятно",
            time: "Konjunktiv II",
            example: "Wenn ich Zeit hätte, würde ich dir helfen.",
            color: "purple",
            desc: "Гипотетическое желание или маловероятный сценарий."
          },
          {
            title: "Нереальное",
            status: "Прошлое",
            time: "Konjunktiv II Verg.",
            example: "Wenn ich Zeit gehabt hätte, hätte ich dir geholfen.",
            color: "pink",
            desc: "Сожаление о том, что уже НЕ случилось в прошлом."
          }
        ].map((lvl, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-${lvl.color}-400 font-bold mb-2 uppercase tracking-tighter text-sm`, children: lvl.status }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4", children: lvl.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-3 bg-black/40 rounded-xl border border-white/5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-500 mb-1", children: "Формула:" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "text-blue-300", children: lvl.time })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-black/40 rounded-xl border border-white/5 group-hover:border-blue-500/30 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm italic text-gray-300", children: [
                '"',
                lvl.example,
                '"'
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: lvl.example })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 leading-relaxed", children: lvl.desc })
          ] })
        ] }, idx)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "text-blue-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold", children: "Варианты выражения условия" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            { tag: "wenn", label: "Если / Когда", desc: "Универсальный союз.", ex: "Wenn es regnet, bleiben wir zu Hause." },
            { tag: "falls", label: "В случае если", desc: "Более формально и гипотетично.", ex: "Falls du Fragen hast, sag Bescheid." },
            { tag: "sofern", label: "При условии, что", desc: "Официально (контракты).", ex: "Sie bekommen das Geld zurück, sofern Sie den Beleg vorzeigen." },
            { tag: "nur wenn", label: "Только если", desc: "Строгое ограничение.", ex: "Du darfst mitkommen, aber nur wenn du leise bist." },
            { tag: "es sei denn", label: "Если только не", desc: "Вводит исключение (главное предл.).", ex: "Ich gehe joggen, es sei denn, es regnet." },
            { tag: "außer wenn", label: "Кроме как", desc: "Разговорный синоним исключения.", ex: "Ich mache das nicht, außer wenn du mitkommst." }
          ].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 font-mono font-bold text-lg", children: item.tag }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-gray-500 px-2 py-0.5 bg-white/5 rounded-md", children: [
                "– ",
                item.label
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-400 mb-3", children: item.desc }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-2 bg-black/30 rounded-lg", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm italic text-blue-200/80", children: item.ex }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: item.ex })
            ] })
          ] }) }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-blue-900/20 to-transparent p-8 rounded-3xl border border-blue-500/10 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "text-2xl font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-400" }),
            "Бизнес-регистр"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/10 text-gray-500 text-sm uppercase tracking-wider", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "pb-4 font-medium", children: "Конструкция" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "pb-4 font-medium", children: "Контекст" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "pb-4 font-medium", children: "Пример" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { className: "text-gray-300", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/5 group hover:bg-white/5 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 font-mono text-blue-400", children: "unter der Voraussetzung, dass" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4", children: "Договоры, наука" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 italic text-sm", children: "Unter der Voraussetzung, dass Sie pünktlich zahlen..." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "group hover:bg-white/5 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 font-mono text-blue-400", children: "im Falle, dass" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4", children: "Официальные уведомления" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 italic text-sm", children: "Im Falle, dass die Lieferung nicht ankommt..." })
              ] })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 text-center text-gray-500 border-t border-white/5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActiveTab("practice");
              setProgress(50);
              window.scrollTo(0, 0);
            },
            className: "group inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105",
            children: [
              "К упражнениям ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20, className: "group-hover:translate-x-1 transition-transform" })
            ]
          }
        ) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-12 animate-in fade-in slide-in-from-right-4 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold", children: "Interaktive Übungen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400", children: "Проверь свои знания уровней B2-C1 прямо сейчас." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold", children: "1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold italic", children: "Выберите правильный союз:" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-300", children: "Ich werde den Vertrag unterschreiben, _______ alle Bedingungen erfüllt sind. (Официальный контекст)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: ["wenn", "sofern", "außer wenn"].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setEx1Answer(opt),
              className: `p-4 rounded-2xl border transition-all text-center ${ex1Answer === opt ? opt === "sofern" ? "bg-green-500/20 border-green-500 text-green-400" : "bg-red-500/20 border-red-500 text-red-400" : "bg-black/40 border-white/10 hover:border-white/30"}`,
              children: opt
            },
            opt
          )) }),
          ex1Answer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-6 rounded-2xl border animate-in zoom-in-95 duration-300 ${ex1Answer === "sofern" ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
            ex1Answer === "sofern" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-red-500 shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-2", children: ex1Answer === "sofern" ? "Правильно!" : "Не совсем..." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-400 leading-relaxed", children: ex1Answer === "sofern" ? 'Именно так! "Sofern" – это официальный синоним "wenn", который подчеркивает строгое условие и идеально подходит для юридического контекста (подписание контракта).' : 'Хотя "wenn" грамматически возможно, в контексте контракта (B2/C1 уровень) предпочтительнее использовать "sofern" для выражения строгого официального условия.' })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold", children: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold italic", children: "Заполните пропуск (Konjunktiv II):" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-300", children: "Wenn er gestern früher ________ (kommen), ________ (sein) er beim Meeting dabei gewesen." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-500 uppercase tracking-widest italic", children: "Подсказка: Это ситуация в прошлом!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: ex2Answer,
                onChange: (e) => setEx2Answer(e.target.value),
                placeholder: "Ваш ответ (напр: gegangen wäre, hätte)",
                className: "flex-1 bg-black/40 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-blue-500 transition-all text-blue-300"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  setEx2Submitted(true);
                  setProgress(100);
                },
                className: "bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20",
                children: "Проверить"
              }
            )
          ] }),
          ex2Submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-6 rounded-2xl border animate-in zoom-in-95 duration-300 ${ex2Answer.toLowerCase().includes("gekommen wäre") ? "bg-green-500/10 border-green-500/30" : "bg-blue-500/10 border-blue-500/30"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-400 shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-2", children: "Объяснение структуры:" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-400 mb-4", children: [
                "Правильный ответ: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-green-400 font-mono", children: "gekommen wäre, wäre" }),
                "."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3 p-4 bg-black/20 rounded-xl border border-white/5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm italic", children: "Почему так?" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "text-xs text-gray-400 list-disc list-inside space-y-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                    "Это ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "Irreale Bedingung Vergangenheit" }),
                    " (условие, которое уже невозможно изменить)."
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                    "Используем ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "Konjunktiv II Vergangenheit" }),
                    ": Partizip II + wäre/hätte."
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                    'Глагол "kommen" – глагол движения, поэтому вспомогательный глагол – ',
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "sein" }),
                    " (в форме wäre)."
                  ] })
                ] })
              ] })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center p-12 bg-gradient-to-t from-blue-500/10 to-transparent rounded-3xl border border-white/5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-3xl font-bold mb-4 flex items-center justify-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-yellow-400" }),
            " Glückwunsch!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-8", children: "Вы прошли гайд по кондициональным предложениям уровня B2-C1." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setActiveTab("theory");
                setProgress(0);
                setEx1Answer(null);
                setEx2Answer("");
                setEx2Submitted(false);
                window.scrollTo(0, 0);
              },
              className: "text-sm text-blue-400 hover:underline",
              children: "Вернуться в начало и повторить"
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-8 right-8 z-40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
          className: "w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-2xl",
          children: "↑"
        }
      ) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
