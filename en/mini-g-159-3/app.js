/* mini-g-159-3 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData.node;
  var ChevronRight = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData2 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData2.node;
  var CircleCheck = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData3 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData3.node;
  var CircleX = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cpu.mjs
  var __iconData4 = {
    name: "cpu",
    size: 24,
    node: [
      ["path", { d: "M12 20v2", key: "1lh1kg" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "M17 20v2", key: "1rnc9c" }],
      ["path", { d: "M17 2v2", key: "11trls" }],
      ["path", { d: "M2 12h2", key: "1t8f8n" }],
      ["path", { d: "M2 17h2", key: "7oei6x" }],
      ["path", { d: "M2 7h2", key: "asdhe0" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "M20 17h2", key: "1fpfkl" }],
      ["path", { d: "M20 7h2", key: "1o8tra" }],
      ["path", { d: "M7 20v2", key: "4gnj0m" }],
      ["path", { d: "M7 2v2", key: "1i4yhu" }],
      ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
      ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
    ]
  };
  __iconData4.node;
  var Cpu = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Zap = createLucideIcon(__iconData9);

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
  var SpeakButton = ({ text }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const speak = async () => {
      setLoading(true);
      let delay = 1e3;
      for (let i = 0; i < 5; i++) {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Say clearly in German: ${text}` }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
              }
            })
          });
          if (!response.ok) throw new Error("TTS Failed");
          const result = await response.json();
          const audioData = result.candidates[0].content.parts[0].inlineData;
          const binaryString = atob(audioData.data);
          const pcmData = new Int16Array(binaryString.length / 2);
          for (let j = 0; j < pcmData.length; j++) {
            pcmData[j] = binaryString.charCodeAt(j * 2) | binaryString.charCodeAt(j * 2 + 1) << 8;
          }
          const wavBlob = pcmToWav(pcmData, 24e3);
          const url = URL.createObjectURL(wavBlob);
          const audio = new Audio(url);
          audio.play();
          break;
        } catch (err) {
          if (i === 4) console.error("Final TTS error", err);
          await new Promise((res) => setTimeout(res, delay));
          delay *= 2;
        }
      }
      setLoading(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: speak,
        disabled: loading,
        className: "p-2 rounded-full bg-white/10 hover:bg-blue-500/20 transition-all duration-300 active:scale-90 group",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: `w-4 h-4 ${loading ? "animate-pulse text-blue-400" : "text-gray-300 group-hover:text-blue-400"}` })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    const [exercises, setExercises] = (0, import_react4.useState)({
      ex1: { selected: null, correct: null },
      ex2: { words: ["trotzdem", "bleiben", "wir", "hier"], current: [], correct: ["trotzdem", "bleiben", "wir", "hier"], status: null },
      ex3: { value: "", status: null }
    });
    const checkEx1 = (val) => {
      const isCorrect = val === "obwohl";
      setExercises((prev) => ({ ...prev, ex1: { selected: val, correct: isCorrect } }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#000] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 group cursor-default", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold tracking-tight", children: "Stellas Deutsch" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1 bg-white/5 p-1 rounded-full border border-white/5", children: ["theory", "practice"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab(tab),
            className: `px-6 py-2 rounded-full text-sm font-medium transition-all duration-500 ${activeTab === tab ? "bg-white text-black shadow-lg shadow-white/10" : "text-gray-400 hover:text-white"}`,
            children: tab === "theory" ? "Theory" : "Trainer"
          },
          tab
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-4xl mx-auto px-6 py-12 relative z-10", children: activeTab === "theory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6 py-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-extrabold tracking-tighter", children: [
            "Concession in ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 animate-gradient", children: "German" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: [
            "The idea: something happens in spite of a condition or a fact. ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "We take apart levels ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-semibold", children: "B2 and C1" }),
            " with surgical precision."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 transition-all group overflow-hidden relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-24 h-24" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "text-blue-500" }),
              " Verbal"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-4", children: "Using subordinating conjunctions, plus adverbs and pairs in main clauses." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-2 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 text-blue-300", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-blue-500" }),
                " obwohl, wenn, wenngleich"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 text-blue-300", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-blue-500" }),
                " trotzdem, dennoch, zwar...aber"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all group overflow-hidden relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "w-24 h-24" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "text-purple-500" }),
              " Nominal"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 mb-4", children: "Prepositions that need a specific case (Genitiv/Dativ)." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-2 text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 text-purple-300", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-purple-500" }),
                " trotz + Gen"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 text-purple-300", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-purple-500" }),
                " ungeachtet, zum Trotz"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-white/10" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-sm uppercase tracking-widest text-gray-500 font-bold", children: "Quick formulas" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] flex-1 bg-white/10" })
          ] }),
          [
            {
              title: "obwohl / obgleich",
              desc: "“Although” (fact)",
              formula: "NS [Verb am Ende], HS [Inversion]",
              ex: "Obwohl der Bericht fertig ist, fragt der Chef nach Änderungen.",
              color: "blue"
            },
            {
              title: "auch / selbst wenn",
              desc: "“Even if” (hypothesis)",
              formula: "NS [Verb am Ende], HS [Inversion]",
              ex: "Selbst wenn du Recht hast, ändere ich die Strategie nicht.",
              color: "cyan"
            },
            {
              title: "trotzdem / dennoch",
              desc: "“Nevertheless” (adverb)",
              formula: "..., trotzdem + V + S",
              ex: "Die Kritik war hart, trotzdem blieb das Team ruhig.",
              color: "indigo"
            },
            {
              title: "wie/so/noch … auch",
              desc: "Elegant concession (C1)",
              formula: "Wie/So + Adj + ... + auch + Verb, HS",
              ex: "Wie überzeugend die Zahlen auch wirken, wir bleiben vorsichtig.",
              color: "purple"
            }
          ].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "group p-1 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent hover:from-blue-500/20 transition-all duration-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0a0a0a] rounded-[1.9rem] p-6 md:p-8 space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-2xl font-bold text-white group-hover:text-blue-400 transition-colors", children: item.title }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 italic", children: item.desc })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `px-3 py-1 rounded-full bg-${item.color}-500/10 text-${item.color}-400 text-xs border border-${item.color}-500/20`, children: item.formula })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 rounded-2xl p-4 flex items-center justify-between group/row hover:bg-white/10 transition-all", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-200 font-medium italic", children: [
                '"',
                item.ex,
                '"'
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: item.ex })
            ] })
          ] }) }, idx))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "Shades of meaning" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-4 px-4 text-blue-400 font-semibold uppercase text-xs tracking-wider", children: "Category" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-4 px-4 text-gray-500 font-semibold uppercase text-xs tracking-wider", children: "Description" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { className: "text-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/5 hover:bg-white/[0.02] transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 px-4 font-bold", children: "Fact vs hypothesis" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-4 px-4 text-gray-400", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-medium", children: "obwohl" }),
                  " = a real fact. ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-medium", children: "(selbst/auch) wenn" }),
                  " = an assumption/condition."
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-white/5 hover:bg-white/[0.02] transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 px-4 font-bold", children: "Strength of the concession" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-4 px-4 text-gray-400", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "selbst wenn" }),
                  " sounds stronger and tougher than ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "auch wenn" }),
                  "."
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-white/[0.02] transition-colors", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "py-4 px-4 font-bold", children: "Style" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-4 px-4 text-gray-400", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "dennoch/ungeachtet" }),
                  " is official. ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "zwar…aber" }),
                  " is neutral. ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white", children: "mag … auch" }),
                  " is bookish/literary."
                ] })
              ] })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "grid md:grid-cols-2 gap-8 items-center bg-blue-600/5 rounded-3xl p-8 border border-blue-500/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-500" }),
              " Common mistakes"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500 shrink-0 mt-1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-red-200", children: "✗ trotzdem des Regens" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-red-300 opacity-70", children: "Trotzdem is an adverb, not a preposition!" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3 p-3 bg-green-500/10 rounded-xl border border-green-500/20", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500 shrink-0 mt-1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-green-200", children: "✓ trotz des Regens" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-green-300 opacity-70", children: "Trotz takes the Genitiv in standard German." })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-blue-400 font-bold mb-2 text-sm uppercase", children: "Remember this forever:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-300 text-sm leading-relaxed", children: [
              "After ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-mono bg-white/10 px-1 rounded", children: "trotzdem / dennoch" }),
              " at the start of a sentence there is ALWAYS inversion (the verb in second position).",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "italic text-blue-300", children: '"Es regnete, trotzdem gingen wir spazieren."' })
            ] })
          ] })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in zoom-in-95 duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "text-center space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold tracking-tight", children: "Interactive trainer" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 italic", children: "Lock it in with practice" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-blue-400 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-5 h-5" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase tracking-widest", children: "Exercise 1: Choose the conjunction" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "________ es stark schneite, fuhr er mit dem Fahrrad zur Arbeit." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 gap-4", children: ["obwohl", "auch wenn"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => checkEx1(option),
              className: `p-4 rounded-2xl border transition-all text-lg font-medium ${exercises.ex1.selected === option ? exercises.ex1.correct ? "bg-green-500/20 border-green-500/50 text-green-400" : "bg-red-500/20 border-red-500/50 text-red-400" : "bg-white/5 border-white/10 hover:border-blue-500/50"}`,
              children: option
            },
            option
          )) }),
          exercises.ex1.correct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl animate-in slide-in-from-top-2 duration-300 ${exercises.ex1.correct ? "bg-green-500/10 text-green-200" : "bg-red-500/10 text-red-200"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: exercises.ex1.correct ? "Correct! We're talking about a real fact (it was snowing), so we use 'obwohl'." : "Not quite. 'Auch wenn' is mainly used for hypothetical situations. Here it's a done deal, so we need 'obwohl'." }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-purple-400 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-5 h-5" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase tracking-widest", children: "Exercise 2: Word order" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Build a sentence with inversion:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm italic", children: '"It\'s noisy; nevertheless, we\'re staying here."' }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 p-4 bg-black/40 rounded-2xl min-h-[60px] border border-white/5", children: exercises.ex2.current.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg border border-purple-500/30 animate-in zoom-in-75", children: word }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
            ["trotzdem", "bleiben", "hier", "wir"].map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: exercises.ex2.current.includes(word),
                onClick: () => setExercises((prev) => ({ ...prev, ex2: { ...prev.ex2, current: [...prev.ex2.current, word] } })),
                className: "px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 disabled:opacity-30 transition-all",
                children: word
              },
              idx
            )),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => setExercises((prev) => ({ ...prev, ex2: { ...prev.ex2, current: [] } })),
                className: "px-4 py-2 text-xs text-gray-500 hover:text-white uppercase font-bold",
                children: "Reset"
              }
            )
          ] }),
          exercises.ex2.current.length === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-blue-500/10 rounded-2xl text-blue-200 text-sm border border-blue-500/20 animate-in fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Explanation:" }),
            " In German, linking adverbs such as ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: "trotzdem" }),
            ", take first position, so the verb (",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: "bleiben" }),
            ") has to come right after them. English keeps the subject first (we're staying), German flips it. That's inversion."
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-cyan-400 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-5 h-5" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase tracking-widest", children: "Exercise 3: Case (Genitiv)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold", children: "Trotz _______ (der Regen) gingen wir wandern." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                placeholder: "Type the correct form...",
                className: "flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-all text-white",
                onChange: (e) => setExercises((prev) => ({ ...prev, ex3: { value: e.target.value.toLowerCase(), status: null } }))
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => {
                  const isCorrect = exercises.ex3.value.trim() === "des regens";
                  setExercises((prev) => ({ ...prev, ex3: { ...prev.ex3, status: isCorrect } }));
                },
                className: "bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 rounded-2xl transition-all active:scale-95",
                children: "Check"
              }
            )
          ] }),
          exercises.ex3.status !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl ${exercises.ex3.status ? "bg-green-500/10 text-green-200" : "bg-red-500/10 text-red-200"}`, children: exercises.ex3.status ? "Perfect! 'Trotz' takes the Genitiv. The masculine 'Regen' becomes 'des Regens'." : "Try again. Remember the Genitiv ending for masculine nouns (-s) and the article." })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "max-w-4xl mx-auto px-6 py-20 text-center space-y-4 text-gray-600 border-t border-white/5 mt-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium tracking-widest uppercase", children: "Designed for Excellence" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs", children: "Stella's Deutsch 2026 • Premium Language Learning Experience" })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
