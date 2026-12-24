/* mini-g-131 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData5 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData5.node;
  var CircleExclamationPoint = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
  var __iconData6 = {
    name: "settings",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
          key: "1i5ecw"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
    ]
  };
  __iconData6.node;
  var Settings = createLucideIcon(__iconData6);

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
  function pcmToWav(pcmData, sampleRate = 24e3) {
    const buffer = new ArrayBuffer(44 + pcmData.length);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + pcmData.length, true);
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
    view.setUint32(40, pcmData.length, true);
    const pcmView = new Uint8Array(pcmData);
    for (let i = 0; i < pcmData.length; i++) {
      view.setUint8(44 + i, pcmView[i]);
    }
    return new Blob([buffer], { type: "audio/wav" });
  }
  var AudioPlayer = ({ text }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const playAudio = async () => {
      if (!text) return;
      setLoading(true);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Say naturally: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Kore" }
                }
              }
            }
          })
        });
        const result = await response.json();
        const base64Audio = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
          const wavBlob = pcmToWav(bytes, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.play();
        }
      } catch (error) {
        console.error("Audio playback error:", error);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: playAudio,
        disabled: loading,
        className: "p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center justify-center group",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: `w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform ${loading ? "animate-pulse" : ""}` })
      }
    );
  };
  var Header = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto flex justify-between items-center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-white" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-semibold tracking-tight text-white", children: [
        "Stellas Deutsch ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400", children: "2026" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "hidden md:flex gap-8 text-sm font-medium text-white/60", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#theory", className: "hover:text-white transition-colors", children: "Теория" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#examples", className: "hover:text-white transition-colors", children: "Примеры" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#practice", className: "hover:text-white transition-colors", children: "Практика" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold shadow-lg shadow-blue-600/30", children: "LEVEL B2-C1" })
  ] }) });
  var TheoryCard = ({ title, content, icon: Icon2, delay }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: "group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/[0.08] transition-all duration-500 overflow-hidden shadow-2xl",
      style: { animationDelay: `${delay}ms` },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 p-3 w-fit rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6 text-blue-400" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4 text-white group-hover:translate-x-1 transition-transform", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white/70 leading-relaxed text-lg whitespace-pre-line", children: content })
      ]
    }
  );
  var QuizSection = () => {
    const questions = [
      {
        type: "choice",
        id: 1,
        question: 'Как правильно перевести в пассив: "Der Programmierer will die App entwickeln"?',
        options: [
          { text: "Die App will entwickelt werden.", correct: false },
          { text: "Die App soll entwickelt werden.", correct: true },
          { text: "Die App wird entwickelt werden.", correct: false }
        ],
        explanation: 'В немецком языке при переходе из актива в пассив модальный глагол "wollen" (желание субъекта) заменяется на "sollen" (объективная необходимость или требование), так как у неодушевленного предмета (App) не может быть собственной воли.'
      },
      {
        type: "fill",
        id: 2,
        question: 'Дополните форму пассива с sollen: "Das Problem ____ gelöst ____."',
        correctAnswer: ["soll", "werden"],
        placeholders: ["глагол", "вспом. глагол"],
        explanation: 'Для единственного числа (Das Problem) мы используем форму "soll". В структуре пассива с модальным глаголом инфинитив "werden" всегда ставится в самый конец предложения.'
      },
      {
        type: "choice",
        id: 3,
        question: 'Почему фраза "Der Kuchen will gegessen werden" звучит странно?',
        options: [
          { text: "Это грамматически невозможно.", correct: false },
          { text: "Это звучит так, будто пирог сам “хочет” этого (олицетворение).", correct: true },
          { text: "В пассиве вообще нельзя использовать модальные глаголы.", correct: false }
        ],
        explanation: 'Использование "wollen" в пассиве наделяет объект волей. Это допустимо в сказках или шутках ("Пирог прямо-таки просится, чтобы его съели"), но в стандартной речи B2-C1 это считается ошибкой аспекта.'
      }
    ];
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [submitted, setSubmitted] = (0, import_react4.useState)({});
    const handleChoice = (qId, optionIdx) => {
      if (submitted[qId]) return;
      setAnswers({ ...answers, [qId]: optionIdx });
    };
    const handleFill = (qId, idx, val) => {
      const current = answers[qId] || [];
      current[idx] = val.toLowerCase().trim();
      setAnswers({ ...answers, [qId]: current });
    };
    const checkAnswer = (qId) => {
      setSubmitted({ ...submitted, [qId]: true });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { id: "practice", className: "py-24 px-6 max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl md:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50", children: "Проверь себя" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/40 text-lg italic", children: "Закрепи мастерство аспекта Wollen → Sollen" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: questions.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/[0.03] border border-white/10 rounded-3xl p-8 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-1 h-full bg-blue-500" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4 mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold", children: idx + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-white font-medium pt-1", children: q.question })
        ] }),
        q.type === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3 mb-6", children: q.options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleChoice(q.id, i),
            className: `text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group
                      ${answers[q.id] === i ? "bg-blue-600/20 border-blue-500 text-white" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"}
                      ${submitted[q.id] && opt.correct ? "border-green-500 bg-green-500/10" : ""}
                      ${submitted[q.id] && answers[q.id] === i && !opt.correct ? "border-red-500 bg-red-500/10" : ""}
                    `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
              submitted[q.id] && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-green-500" }),
              submitted[q.id] && answers[q.id] === i && !opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "w-5 h-5 text-red-500" })
            ]
          },
          i
        )) }),
        q.type === "fill" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-4 mb-6 text-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/60", children: "Das Problem" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              placeholder: q.placeholders[0],
              onChange: (e) => handleFill(q.id, 0, e.target.value),
              className: "bg-white/5 border-b-2 border-white/20 focus:border-blue-500 outline-none px-2 py-1 text-blue-400 w-24 text-center transition-all"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/60", children: "gelöst" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              placeholder: q.placeholders[1],
              onChange: (e) => handleFill(q.id, 1, e.target.value),
              className: "bg-white/5 border-b-2 border-white/20 focus:border-blue-500 outline-none px-2 py-1 text-blue-400 w-28 text-center transition-all"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/60", children: "." })
        ] }),
        !submitted[q.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => checkAnswer(q.id),
            className: "mt-4 px-8 py-3 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-white/10",
            children: "Проверить"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 animate-in fade-in slide-in-from-top-4 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-3 text-blue-400 font-bold uppercase text-xs tracking-widest", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4" }),
            " Разбор полетов"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 leading-relaxed italic", children: q.explanation })
        ] })
      ] }, q.id)) })
    ] });
  };
  var App = () => {
    const [scrollPos, setScrollPos] = (0, import_react4.useState)(0);
    (0, import_react4.useEffect)(() => {
      const handleScroll = () => setScrollPos(window.scrollY);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "relative pt-40 pb-20 px-6 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[500px] bg-gradient-to-b from-blue-600/20 to-transparent blur-[120px] rounded-full opacity-50 pointer-events-none" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto text-center relative z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium mb-8 animate-bounce", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }),
            " Секрет носителей языка"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]", children: [
            "Wollen ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500", children: "→" }),
            " Sollen"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12", children: "Как немцы меняют аспект при переходе в пассив и почему это критически важно для уровней B2-C1." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: "#theory", className: "px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 group", children: [
              "Начать обучение ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md", children: "Примеры аспекта" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-6 space-y-32", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "theory", className: "grid md:grid-cols-2 gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            TheoryCard,
            {
              delay: 100,
              icon: ArrowRight,
              title: "Что за “смещение аспекта”?",
              content: `Актив: Подлежащее само хочет что-то сделать → wollen.

Пассив: Кто-то ожидает, чтобы действие было выполнено → sollen.

💡 Логика: В пассиве “хотение” субъекта теряется, остаётся требование или обязанность.`
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            TheoryCard,
            {
              delay: 200,
              icon: Settings,
              title: "Схема преобразования",
              content: `Актив:
Subjekt + wollen + Infinitiv
(хочет сделать самостоятельно)

Пассив:
Subjekt + sollen + Partizip II + werden
(должно быть кем-то сделано)`
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "examples", className: "bg-white/[0.02] border border-white/10 rounded-[40px] p-8 md:p-12 overflow-hidden relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-24 -right-24 w-64 h-64 bg-purple-500/10 blur-[100px]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold mb-12 text-center", children: "Трансформация в действии" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6 group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-blue-400 mb-2 uppercase tracking-widest", children: "Aktiv (Wollen)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-medium mb-4 flex items-center gap-3", children: [
                  "Der Chef will den Bericht lesen.",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: "Der Chef will den Bericht lesen." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white/40", children: "Шеф хочет прочитать отчёт." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-purple-400 mb-2 uppercase tracking-widest", children: "Passiv (Sollen)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-medium mb-4 flex items-center gap-3", children: [
                  "Der Bericht soll gelesen werden.",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: "Der Bericht soll gelesen werden." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white/40", children: "Отчёт должен быть прочитан." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6 group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-blue-400 mb-2 uppercase tracking-widest", children: "Aktiv (Wollen)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-medium mb-4 flex items-center gap-3", children: [
                  "Die Schüler wollen den Test schreiben.",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: "Die Schüler wollen den Test schreiben." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white/40", children: "Ученики хотят написать тест." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-purple-400 mb-2 uppercase tracking-widest", children: "Passiv (Sollen)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-2xl font-medium mb-4 flex items-center gap-3", children: [
                  "Der Test soll geschrieben werden.",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: "Der Test soll geschrieben werden." })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white/40", children: "Тест должен быть написан." })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "relative group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-red-500/5 blur-3xl group-hover:bg-red-500/10 transition-all" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-red-500/10 to-transparent border-l-4 border-red-500 p-12 rounded-r-3xl relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "w-10 h-10 text-red-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: 'Почему нельзя "wollen" в пассиве?' })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-white/70 leading-relaxed italic", children: [
              '"Der Bericht ',
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "will" }),
              ' gelesen werden" ❌ – звучит так, будто отчёт сам обладает душой и желанием. Немцы так не говорят, если только это не детская сказка, где вещи оживают. Для корректной речи используйте ',
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "sollen" }),
              "."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-32 py-12 border-t border-white/10 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/20 text-sm", children: "© 2026 Stellas Deutsch. Crafted for Perfectionists." }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[150px] rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[150px] rounded-full animate-pulse", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @import url('../app-kit/fonts/4f052ee6d9.css');
        
        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', sans-serif;
          background-color: #050505;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-in {
          animation: fadeIn 0.8s ease forwards;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #050505;
        }

        ::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #333;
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
