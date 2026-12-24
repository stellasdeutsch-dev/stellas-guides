/* on-public-transport */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData3 = {
    name: "coffee",
    size: 24,
    node: [
      ["path", { d: "M10 2v2", key: "7u0qdc" }],
      ["path", { d: "M14 2v2", key: "6buw04" }],
      [
        "path",
        {
          d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
          key: "pwadti"
        }
      ],
      ["path", { d: "M6 2v2", key: "colzsn" }]
    ]
  };
  __iconData3.node;
  var Coffee = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
  var __iconData4 = {
    name: "eighth-notes",
    size: 24,
    node: [
      ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
      ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
      ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
    ],
    aliases: ["music"]
  };
  __iconData4.node;
  var EighthNotes = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData5 = {
    name: "heart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ]
    ]
  };
  __iconData5.node;
  var Heart = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData6 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData6.node;
  var Info = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData8 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData8.node;
  var RefreshCw = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData11 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData11.node;
  var X = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length * 2, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, pcmData.length * 2, true);
    const float32Array = new Float32Array(pcmData.buffer);
    let offset = 44;
    for (let i = 0; i < float32Array.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      offset += 2;
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((r) => setTimeout(r, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var generateImage = async (prompt) => {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const payload = {
      instances: [{ prompt }],
      parameters: { sampleCount: 1 }
    };
    try {
      const result = await fetchWithBackoff(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return result.predictions?.[0]?.bytesBase64Encoded ? `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}` : null;
    } catch (e) {
      console.error("Image gen failed", e);
      return null;
    }
  };
  var speakText = async (text, setAudioState) => {
    if (!API_KEY) return;
    setAudioState(true);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" }
          }
        }
      }
    };
    try {
      const result = await fetchWithBackoff(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const audioData = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (audioData) {
        const binaryString = atob(audioData);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBlob = pcmToWav(bytes);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        audio.onended = () => setAudioState(false);
        audio.play();
      } else {
        setAudioState(false);
      }
    } catch (e) {
      console.error("TTS failed", e);
      setAudioState(false);
    }
  };
  var vocabulary = [
    { de: "Die Haltestelle", ru: "Stop", tr: "HAHL-tuh-shtel-uh" },
    { de: "Der Fahrschein", ru: "Ticket", tr: "FAR-sheyen" },
    { de: "Einsteigen", ru: "To get on", tr: "EYEN-shteye-gen" },
    { de: "Aussteigen", ru: "To get off", tr: "OWS-shteye-gen" },
    { de: "Der Platz", ru: "Seat", tr: "plahts" },
    { de: "Besetzt", ru: "Taken", tr: "buh-ZETST" },
    { de: "Frei", ru: "Free", tr: "freye" },
    { de: "Die Verspätung", ru: "Delay", tr: "fair-SHPAY-toong" },
    { de: "Der Zug", ru: "Train", tr: "tsook" },
    { de: "Die U-Bahn", ru: "Subway", tr: "OO-bahn" },
    { de: "Die Straßenbahn", ru: "Streetcar", tr: "SHTRAH-sen-bahn" },
    { de: "Schwarzfahren", ru: "To ride without a ticket", tr: "SHVARTS-fah-ren" },
    { de: "Entschuldigung", ru: "Excuse me", tr: "ent-SHOOL-di-goong" },
    { de: "Nächste Station", ru: "Next station", tr: "NEKH-stuh shtah-tsee-OHN" },
    { de: "Die Richtung", ru: "Direction", tr: "RIKH-toong" },
    { de: "Der Fahrplan", ru: "Schedule", tr: "FAR-plahn" },
    { de: "Umsteigen", ru: "To change trains", tr: "OOM-shteye-gen" },
    { de: "Das Gleis", ru: "Track (platform)", tr: "gleyes" },
    { de: "Achtung", ru: "Attention", tr: "AHKH-toong" },
    { de: "Gültig", ru: "Valid", tr: "GÜL-tikh" }
  ];
  var phrases = [
    { de: "Ist hier noch frei?", ru: "Is this seat free?", tr: "ist heer nokh FREYE?" },
    { de: "Ich muss hier aussteigen.", ru: "I have to get off here.", tr: "ikh moos heer OWS-shteye-gen." },
    { de: "Eine Fahrkarte, bitte.", ru: "One ticket, please.", tr: "EYE-nuh FAR-kar-tuh, BIT-uh." },
    { de: "Fährt dieser Bus zum Zentrum?", ru: "Does this bus go downtown?", tr: "fairt DEE-zah boos tsoom TSEN-troom?" },
    { de: "Darf ich mal vorbei?", ru: "May I get past?", tr: "darf ikh mahl for-BEYE?" },
    { de: "Können Sie mir helfen?", ru: "Can you help me?", tr: "KÖN-en zee meer HEL-fen?" },
    { de: "Ich habe mich verfahren.", ru: "I went the wrong way (and got lost).", tr: "ikh HAH-buh mikh fair-FAH-ren." },
    { de: "Wie komme ich zum Bahnhof?", ru: "How do I get to the train station?", tr: "vee KOM-uh ikh tsoom BAHN-hohf?" },
    { de: "Hält der Bus hier?", ru: "Does the bus stop here?", tr: "helt dair boos HEER?" },
    { de: "Die Tür klemmt.", ru: "The door is stuck.", tr: "dee TÜR klemt." },
    { de: "Ich habe keine Fahrkarte.", ru: "I don't have a ticket.", tr: "ikh HAH-buh KEYE-nuh FAR-kar-tuh." },
    { de: "Ist das der richtige Zug?", ru: "Is this the right train?", tr: "ist dahs dair RIKH-ti-guh tsook?" },
    { de: "Einen schönen Tag noch!", ru: "Have a nice day!", tr: "EYE-nen SHÖ-nen tahk nokh!" },
    { de: "Bitte entwerten.", ru: "Please validate your ticket.", tr: "BIT-uh ent-VAIR-ten." },
    { de: "Kein Problem.", ru: "No problem.", tr: "keyen proh-BLAYM." }
  ];
  var storySegments = [
    { text: "Today, ", type: "ru" },
    { text: "der Morgen", type: "de", read: "der Morgen" },
    { text: " began with soft sunlight. I left the house and headed for ", type: "ru" },
    { text: "der Haltestelle", type: "de", read: "der Haltestelle" },
    { text: ", breathing in the fresh air.", type: "ru" },
    { text: "Then ", type: "ru" },
    { text: "der Bus", type: "de", read: "der Bus" },
    { text: " came right on time, exactly according to ", type: "ru" },
    { text: "dem Fahrplan", type: "de", read: "dem Fahrplan" },
    { text: ". Inside it was warm and smelled of coffee. I found a cozy spot by the window.", type: "ru" },
    { text: "I took out a book but got lost in the view outside. The city was waking up. A young woman stopped next to me and asked politely: '", type: "ru" },
    { text: "Ist hier noch frei?", type: "de", read: "Ist hier noch frei?" },
    { text: "'. I smiled and answered: '", type: "ru" },
    { text: "Ja, natürlich", type: "de", read: "Ja, natürlich" },
    { text: "'.", type: "ru" },
    { text: "I really enjoyed ", type: "ru" },
    { text: "die Fahrt", type: "de", read: "die Fahrt" },
    { text: ". Sometimes public transportation isn't just a way to get somewhere, but a little journey to yourself.", type: "ru" }
  ];
  var dialogs = [
    {
      title: "Short: The seat next to you",
      level: "Easy",
      lines: [
        { speaker: "Lea", textDe: "Entschuldigung, ist hier noch frei?", textRu: "Excuse me, is this seat free?" },
        { speaker: "Anna", textDe: "Ja, bitte! Der Platz ist frei.", textRu: "Yes, please! The seat is free." },
        { speaker: "Lea", textDe: "Danke schön.", textRu: "Thank you very much." }
      ]
    },
    {
      title: "Medium: Buying a ticket",
      level: "Intermediate",
      lines: [
        { speaker: "Max", textDe: "Guten Morgen. Eine Fahrkarte zum Zentrum, bitte.", textRu: "Good morning. One ticket to downtown, please." },
        { speaker: "Fahrer", textDe: "Gerne. Das macht 3 Euro 50.", textRu: "Sure. That's 3 euros 50." },
        { speaker: "Max", textDe: "Kann ich mit Karte bezahlen?", textRu: "Can I pay by card?" },
        { speaker: "Fahrer", textDe: "Natürlich. Bitte hier dranhalten.", textRu: "Of course. Please tap it here." },
        { speaker: "Max", textDe: "Danke, schönen Tag noch!", textRu: "Thanks, have a nice day!" }
      ]
    },
    {
      title: "Long: The forgotten bag",
      level: "Drama (light)",
      lines: [
        { speaker: "Sophie", textDe: "Oh nein! Wo ist meine Tasche?", textRu: "Oh no! Where is my bag?" },
        { speaker: "Lukas", textDe: "Hast du sie im Bus vergessen?", textRu: "Did you leave it on the bus?" },
        { speaker: "Sophie", textDe: "Ich glaube schon... Mein Gott, mein Pass ist drin!", textRu: "I think so... My God, my passport is in it!" },
        { speaker: "Lukas", textDe: "Keine Panik. Wir rufen sofort dort an.", textRu: "Don't panic. We'll call them right away." },
        { speaker: "Sophie", textDe: "Hoffentlich hat sie jemand gefunden.", textRu: "I hope somebody found it." },
        { speaker: "Lukas", textDe: "Alles wird gut. Atme tief durch.", textRu: "Everything will be fine. Take a deep breath." }
      ]
    }
  ];
  var quizData = [
    {
      question: "How do you politely ask if a seat is free?",
      options: ["Platz da!", "Ist hier noch frei?", "Ich will sitzen."],
      correct: 1,
      explanation: "“Ist hier noch frei?” is the polite standard. “Platz da!” sounds rude (like “Out of the way!”)."
    },
    {
      question: "What do you have to do with your ticket when you get on?",
      options: ["Essen (eat it)", "Entwerten (validate it)", "Wegwerfen (throw it away)"],
      correct: 1,
      explanation: "You have to validate the ticket (entwerten). Otherwise it isn't valid, and you can get a fine."
    },
    {
      question: "What does “Die Haltestelle” mean?",
      options: ["Train station", "Stop", "Airport"],
      correct: 1,
      explanation: "A Haltestelle is a stop for local transportation (bus, streetcar). A train station is a Bahnhof."
    },
    {
      question: "You want to get off, but someone is blocking the way. You say:",
      options: ["Darf ich mal vorbei?", "Gehen Sie weg!", "Stop!"],
      correct: 0,
      explanation: "“Darf ich mal vorbei?” is a very gentle and polite way to ask people to let you through."
    },
    {
      question: "Schwarzfahren means...",
      options: ["Riding at night", "Riding in black clothes", "Riding without a ticket"],
      correct: 2,
      explanation: "It's an idiom. Literally it means “riding black,” but the real meaning is riding without a ticket."
    },
    {
      question: "Which verb do you use when you get on a bus or train?",
      options: ["Einsteigen", "Aufstehen", "Laufen"],
      correct: 0,
      explanation: "Einsteigen means getting on. Aussteigen means getting off."
    }
  ];
  var Header = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "p-6 flex justify-between items-center backdrop-blur-md bg-white/40 sticky top-0 z-50 border-b border-white/50 shadow-sm", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-gradient-to-tr from-rose-300 to-indigo-300 rounded-full flex items-center justify-center text-white font-bold shadow-lg", children: "S" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-xl font-semibold text-slate-700 tracking-tight", children: "Stellas Deutsch" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-medium text-rose-500 uppercase tracking-widest bg-rose-100/50 px-3 py-1 rounded-full border border-rose-200", children: "Unterwegs" })
  ] });
  var Footer = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 py-8 text-center text-slate-400 text-sm backdrop-blur-sm bg-white/20 border-t border-white/40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 by Stellas Deutsch ✨" }) });
  var TabButton = ({ active, onClick, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 ${active ? "bg-white shadow-lg text-rose-500 translate-y-[-2px]" : "bg-white/40 text-slate-500 hover:bg-white/70 hover:text-rose-400"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm", children: label })
      ]
    }
  );
  var TTSButton = ({ text, size = 18, className = "" }) => {
    const [playing, setPlaying] = (0, import_react4.useState)(false);
    const handlePlay = (e) => {
      e.stopPropagation();
      if (playing) return;
      speakText(text, setPlaying);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        className: `p-2 rounded-full bg-white/80 hover:bg-rose-100 text-rose-400 hover:text-rose-600 transition-colors shadow-sm ${className}`,
        disabled: playing,
        children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size })
      }
    );
  };
  var VocabularySection = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in", children: vocabulary.concat(phrases).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: "group relative bg-white/60 backdrop-blur-sm p-5 rounded-[24px] border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-default",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-700 mb-1 group-hover:text-rose-600 transition-colors", children: item.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-medium mb-2", children: item.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-indigo-400 bg-indigo-50 inline-block px-2 py-1 rounded-lg border border-indigo-100", children: [
            "[",
            item.tr,
            "]"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: item.de })
      ] })
    },
    idx
  )) });
  var StorySection = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white/50 backdrop-blur-lg rounded-[32px] p-8 shadow-xl border border-white/60 animate-fade-in", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 text-slate-400 uppercase text-xs tracking-widest font-bold", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 16 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Story" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-light text-slate-800 mb-6 font-serif leading-tight", children: "Morning in the city" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 leading-relaxed text-lg text-slate-600 font-light", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: storySegments.map(
      (seg, idx) => seg.type === "ru" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: seg.text }, idx) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => speakText(seg.read, () => {
          }),
          className: "inline-block mx-1 px-3 py-0.5 rounded-full bg-rose-100/60 text-rose-700 hover:bg-rose-200 hover:scale-105 transition-all cursor-pointer font-medium border border-rose-200/50 shadow-sm",
          children: seg.text
        },
        idx
      )
    ) }) })
  ] });
  var DialogSection = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-fade-in", children: dialogs.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md rounded-[32px] p-6 border border-white/50 shadow-sm", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-slate-700", children: dialog.title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase bg-white/50 px-3 py-1 rounded-full", children: dialog.level })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-b from-indigo-100 to-white flex-shrink-0 flex items-center justify-center text-xs font-bold text-indigo-400 shadow-sm border border-white", children: line.speaker }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/80 rounded-2xl rounded-tl-none p-4 shadow-sm border border-white/60 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium text-lg mb-1", children: line.textDe }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: line.textRu }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: line.textDe, size: 14, className: "!p-1.5" }) })
      ] })
    ] }, lIdx)) })
  ] }, idx)) });
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const handleSelect = (qIndex, optIndex) => {
      setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in", children: quizData.map((q, idx) => {
      const isAnswered = answers[idx] !== void 0;
      const isCorrect = answers[idx] === q.correct;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-sm rounded-[32px] p-6 border border-white/60 shadow-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold text-rose-400 uppercase mb-2 block", children: [
            "Question ",
            idx + 1
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-medium text-slate-700", children: q.question })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: q.options.map((opt, oIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelect(idx, oIdx),
            disabled: isAnswered,
            className: `w-full text-left px-5 py-3 rounded-xl transition-all duration-300 border ${isAnswered ? oIdx === q.correct ? "bg-green-100 border-green-200 text-green-700 shadow-inner" : answers[idx] === oIdx ? "bg-rose-100 border-rose-200 text-rose-700" : "bg-white/30 border-transparent text-slate-400" : "bg-white border-white/50 hover:bg-indigo-50 hover:border-indigo-100 text-slate-600"}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              isAnswered && oIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 }),
              isAnswered && answers[idx] === oIdx && oIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
            ] })
          },
          oIdx
        )) }),
        isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-4 p-4 rounded-xl text-sm ${isCorrect ? "bg-indigo-50/50 text-indigo-600" : "bg-rose-50/50 text-rose-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 16, className: "mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explanation })
        ] }) })
      ] }, idx);
    }) });
  };
  var MoodSection = () => {
    const [selected, setSelected] = (0, import_react4.useState)({ mood: null, action: null, place: null });
    const [generated, setGenerated] = (0, import_react4.useState)(false);
    const [playing, setPlaying] = (0, import_react4.useState)(false);
    const options = {
      mood: [
        { id: "ruhig", label: "Calm", de: "Ruhig", icon: Heart },
        { id: "sonnig", label: "Sunny", de: "Sonnig", icon: Sparkles }
      ],
      action: [
        { id: "lesen", label: "Reading", de: "lese ich ein Buch", icon: BookOpen },
        { id: "musik", label: "Listening to music", de: "höre ich Musik", icon: EighthNotes },
        { id: "kaffee", label: "Drinking coffee", de: "trinke ich Kaffee", icon: Coffee }
      ],
      place: [
        { id: "fenster", label: "By the window", de: "am Fenster", icon: MapPin },
        { id: "cafe", label: "At a café", de: "im Café", icon: MapPin }
      ]
    };
    const getSentence = () => {
      if (!selected.mood || !selected.action || !selected.place) return null;
      const moodMap = { ruhig: "Es ist ruhig", sonnig: "Es ist sonnig" };
      const actionMap = { lesen: "ich lese ein Buch", musik: "ich höre Musik", kaffee: "ich trinke Kaffee" };
      const placeMap = { fenster: "am Fenster", cafe: "im Café" };
      return `${moodMap[selected.mood.id]}, und ${actionMap[selected.action.id]} ${placeMap[selected.place.id]}.`;
    };
    const handleCreate = () => {
      setGenerated(true);
      const sentence = getSentence();
      if (sentence) {
        speakText(sentence, setPlaying);
      }
    };
    const reset = () => {
      setGenerated(false);
      setSelected({ mood: null, action: null, place: null });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: !generated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl rounded-[40px] p-10 shadow-2xl border border-white/60 text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl text-slate-700 font-light mb-2", children: "Create your own mood" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-10", children: "Pick the details of a perfect moment" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-10", children: ["mood", "action", "place"].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "uppercase text-xs font-bold text-rose-400 tracking-widest", children: cat }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-3", children: options[cat].map((opt) => {
          const Icon2 = opt.icon;
          const isSelected = selected[cat]?.id === opt.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setSelected({ ...selected, [cat]: opt }),
              className: `p-4 rounded-2xl flex items-center gap-3 transition-all duration-300 ${isSelected ? "bg-white shadow-lg text-rose-500 scale-105 ring-2 ring-rose-100" : "bg-white/30 text-slate-500 hover:bg-white/60"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: opt.label })
              ]
            },
            opt.id
          );
        }) })
      ] }, cat)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          disabled: !selected.mood || !selected.action || !selected.place,
          onClick: handleCreate,
          className: "w-full py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-indigo-400 text-white font-bold text-lg shadow-xl shadow-rose-200 hover:shadow-rose-300 hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed",
          children: "Bring the moment to life ✨"
        }
      )
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-white/80 to-indigo-50/80 backdrop-blur-xl rounded-[40px] p-12 shadow-2xl border border-white text-center relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-full bg-gradient-to-t from-rose-100/30 to-transparent pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg mb-6 text-rose-400 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 32, fill: "currentColor" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-4xl text-slate-700 font-serif italic mb-8 leading-snug", children: [
          '"',
          getSentence(),
          '"'
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => speakText(getSentence(), setPlaying),
              className: "flex items-center gap-2 px-8 py-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-colors shadow-lg",
              children: [
                playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: reset,
              className: "px-8 py-3 bg-white text-slate-600 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors",
              children: "Create a new one"
            }
          )
        ] })
      ] })
    ] }) });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImg, setLoadingImg] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchHero = async () => {
        const prompt = "A cozy, pastel-toned study corner on a train with a notebook, a cup of coffee, soft sunlight passing through the window, and floating gentle German words in Pixar surrealism style, feminine and dreamy";
        const img = await generateImage(prompt);
        setHeroImage(img);
        setLoadingImg(false);
      };
      fetchHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-rose-50 text-slate-600 font-sans selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/30 rounded-full blur-[120px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[10%] right-[-5%] w-[40%] h-[60%] bg-rose-200/30 rounded-full blur-[100px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-indigo-200/20 rounded-full blur-[80px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-6 pt-8 pb-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12 relative rounded-[40px] overflow-hidden h-64 md:h-80 shadow-2xl bg-slate-200", children: [
            loadingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full flex flex-col items-center justify-center text-slate-400 bg-white/50 animate-pulse", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 32, className: "mb-2 text-rose-300" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm tracking-widest uppercase", children: "Making some magic..." })
            ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Cozy Atmosphere", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-rose-200 to-indigo-200 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white font-serif text-2xl opacity-80", children: "Reise beginnt im Kopf" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white backdrop-blur-md bg-white/10 p-6 rounded-[24px] border border-white/20", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-1", children: "German on the go" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "opacity-90 font-light", children: "Turn every ride into a lesson" })
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap justify-center gap-3 mb-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "vocab", onClick: () => setActiveTab("vocab"), icon: BookOpen, label: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "story", onClick: () => setActiveTab("story"), icon: Coffee, label: "Story" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "dialog", onClick: () => setActiveTab("dialog"), icon: Volume2, label: "Dialogs" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: Check, label: "Quiz" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "mood", onClick: () => setActiveTab("mood"), icon: Sparkles, label: "Mood" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[400px]", children: [
            activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
            activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, {}),
            activeTab === "dialog" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSection, {}),
            activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
            activeTab === "mood" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoodSection, {})
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { jsx: true, global: true, children: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      ` })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
