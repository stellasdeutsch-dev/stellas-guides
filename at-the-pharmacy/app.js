/* at-the-pharmacy */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData3 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData3.node;
  var CircleCheckBig = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData5 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData5.node;
  var CircleQuestionMark = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/construction.mjs
  var __iconData6 = {
    name: "construction",
    size: 24,
    node: [
      ["rect", { x: "2", y: "6", width: "20", height: "8", rx: "1", key: "1estib" }],
      ["path", { d: "M17 14v7", key: "7m2elx" }],
      ["path", { d: "M7 14v7", key: "1cm7wv" }],
      ["path", { d: "M17 3v3", key: "1v4jwn" }],
      ["path", { d: "M7 3v3", key: "7o6guu" }],
      ["path", { d: "M10 14 2.3 6.3", key: "1023jk" }],
      ["path", { d: "m14 6 7.7 7.7", key: "1s8pl2" }],
      ["path", { d: "m8 6 8 8", key: "hl96qh" }]
    ]
  };
  __iconData6.node;
  var Construction = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData7 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData7.node;
  var Menu = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData8 = {
    name: "message-circle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
          key: "1sd12s"
        }
      ]
    ]
  };
  __iconData8.node;
  var MessageCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pause.mjs
  var __iconData9 = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  __iconData9.node;
  var Pause = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData10 = {
    name: "play",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1"
        }
      ]
    ]
  };
  __iconData10.node;
  var Play = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData11 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData11.node;
  var RefreshCw = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData12 = {
    name: "stethoscope",
    size: 24,
    node: [
      ["path", { d: "M11 2v2", key: "1539x4" }],
      ["path", { d: "M5 2v2", key: "1yf1q8" }],
      ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
      ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
      ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
    ]
  };
  __iconData12.node;
  var Stethoscope = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Volume2 = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData14 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData14.node;
  var X = createLucideIcon(__iconData14);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error("Too many requests");
        }
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        await new Promise((res) => setTimeout(res, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var pcmToWav = (pcmBase64, sampleRate = 24e3) => {
    const binaryString = atob(pcmBase64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const wavHeader = new ArrayBuffer(44);
    const view = new DataView(wavHeader);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + bytes.length, true);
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
    view.setUint32(40, bytes.length, true);
    const blob = new Blob([view, bytes], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var VOCABULARY_DATA = [
    { de: "Die Apotheke", tr: "ди апот-Э-кэ", ru: "Аптека" },
    { de: "Das Medikament", tr: "дас медикам-Энт", ru: "Лекарство" },
    { de: "Das Rezept", tr: "дас рец-Эпт", ru: "Рецепт (от врача)" },
    { de: "Die Kopfschmerzen", tr: "ди кОпф-шмэрцэн", ru: "Головная боль" },
    { de: "Der Husten", tr: "дэа хУ-стэн", ru: "Кашель" },
    { de: "Das Fieber", tr: "дас фИ-ба", ru: "Температура/Жар" },
    { de: "Die Tablette", tr: "ди табл-Э-тэ", ru: "Таблетка" },
    { de: "Die Salbe", tr: "ди зАль-бэ", ru: "Мазь" },
    { de: "Der Schnupfen", tr: "дэа шнУ-пфэн", ru: "Насморк" },
    { de: "Die Wirkung", tr: "ди вИр-кунг", ru: "Действие (эффект)" },
    { de: "Die Nebenwirkung", tr: "ди нЭ-бэн-вир-кунг", ru: "Побочное действие" },
    { de: "Die Versicherungskarte", tr: "ди фэа-зИ-хэ-рунгс-кАр-тэ", ru: "Страховая карта" },
    { de: "Die Einnahme", tr: "ди Айн-на-мэ", ru: "Приём (лекарства)" },
    { de: "Täglich", tr: "тЭ-глихь", ru: "Ежедневно" },
    { de: "Morgens", tr: "мОр-гэнс", ru: "По утрам" },
    { de: "Abends", tr: "А-бэндс", ru: "По вечерам" },
    { de: "Nüchtern", tr: "нЮхь-тэрн", ru: "Натощак" },
    { de: "Das Schmerzmittel", tr: "дас шмЭрц-ми-тэль", ru: "Обезболивающее" },
    { de: "Gute Besserung", tr: "гУ-тэ бЭ-сэ-рунг", ru: "Выздоравливайте!" },
    { de: "Das Pflaster", tr: "дас пфлА-ста", ru: "Пластырь" }
  ];
  var PHRASES_DATA = [
    { de: "Ich brauche etwas gegen...", tr: "Ихь брАу-хэ Эт-вас гЭ-гэн...", ru: "Мне нужно что-то от..." },
    { de: "Haben Sie ein Rezept?", tr: "хА-бэн зи айн рец-Эпт?", ru: "У Вас есть рецепт?" },
    { de: "Wie oft muss ich das nehmen?", tr: "ви офт мус ихь дас нЭ-мэн?", ru: "Как часто мне нужно это принимать?" },
    { de: "Haben Sie etwas Pflanzliches?", tr: "хА-бэн зи Эт-вас пфлАнц-ли-хэс?", ru: "У Вас есть что-то растительное?" },
    { de: "Das macht zehn Euro.", tr: "дас махт цэн Ой-ро", ru: "С Вас 10 евро." },
    { de: "Bitte unterschreiben Sie hier.", tr: "бИ-тэ унт-а-шрАй-бэн зи хИа", ru: "Пожалуйста, распишитесь здесь." },
    { de: "Vor dem Essen einnehmen.", tr: "фОа дэм Э-сэн Айн-нэ-мэн", ru: "Принимать перед едой." },
    { de: "Dreimal täglich.", tr: "дрАй-маль тЭ-глихь", ru: "Три раза в день." },
    { de: "Haben Sie Wechselgeld?", tr: "хА-бэн зи вЭ-ксэль-гэльд?", ru: "У Вас есть сдача?" },
    { de: "Sind Sie versichert?", tr: "зинд зи фэа-зИ-хэат?", ru: "Вы застрахованы?" },
    { de: "Haben Sie Allergien?", tr: "хА-бэн зи а-лэр-гИ-эн?", ru: "У Вас есть аллергии?" },
    { de: "Das Medikament ist rezeptpflichtig.", tr: "дас медикам-Энт ист рец-Эпт-пфлИхь-тихь", ru: "Это лекарство по рецепту." },
    { de: "Nehmen Sie eine Tablette mit Wasser.", tr: "нЭ-мэн зи Ай-нэ табл-Э-тэ мит вА-сэр", ru: "Примите таблетку с водой." },
    { de: "Ich habe Halsschmerzen.", tr: "Ихь хА-бэ хАльс-шмэр-цэн", ru: "У меня болит горло." },
    { de: "Können Sie mir etwas empfehlen?", tr: "кЁ-нэн зи миа Эт-вас эмп-фЭ-лэн?", ru: "Можете мне что-то посоветовать?" }
  ];
  var SPRACHMIX_STORY = [
    {
      id: 1,
      content: [
        { text: "Утром я проснулась и почувствовала, что у меня ", lang: "ru" },
        { text: "furchtbare Kopfschmerzen", lang: "de" },
        { text: " (ужасная головная боль). Я решила не ждать и сразу пойти в ", lang: "ru" },
        { text: "die Apotheke", lang: "de" },
        { text: ", которая находится за углом.", lang: "ru" }
      ]
    },
    {
      id: 2,
      content: [
        { text: "Когда я вошла, ", lang: "ru" },
        { text: "der Apotheker", lang: "de" },
        { text: ' (фармацевт) дружелюбно спросил: "', lang: "ru" },
        { text: "Kann ich Ihnen helfen?", lang: "de" },
        { text: '". Я ответила, что мне нужно ', lang: "ru" },
        { text: "ein starkes Schmerzmittel", lang: "de" },
        { text: ".", lang: "ru" }
      ]
    },
    {
      id: 3,
      content: [
        { text: "Он спросил, есть ли у меня ", lang: "ru" },
        { text: "Fieber", lang: "de" },
        { text: ' (температура). Я сказала "нет", но добавила, что у меня также ', lang: "ru" },
        { text: "leichter Husten", lang: "de" },
        { text: ". Фармацевт порекомендовал мне ", lang: "ru" },
        { text: "Hustensaft", lang: "de" },
        { text: " (сироп от кашля).", lang: "ru" }
      ]
    },
    {
      id: 4,
      content: [
        { text: 'В конце он сказал: "', lang: "ru" },
        { text: "Gute Besserung!", lang: "de" },
        { text: '". Я заплатила за лекарства и поблагодарила его. Теперь я знаю, что нужно ', lang: "ru" },
        { text: "viel Wasser trinken", lang: "de" },
        { text: " и отдыхать.", lang: "ru" }
      ]
    }
  ];
  var DIALOGS_DATA = [
    {
      level: "Basic",
      title: "Покупка пластыря и витаминов",
      lines: [
        { speaker: "A", de: "Guten Tag! Entschuldigung, arbeiten Sie hier?", ru: "Добрый день! Извините, Вы здесь работаете?" },
        { speaker: "B", de: "Ja, natürlich. Wie kann ich Ihnen helfen?", ru: "Да, конечно. Чем я могу Вам помочь?" },
        { speaker: "A", de: "Ich habe mich geschnitten. Haben Sie Pflaster?", ru: "Я порезался. У Вас есть пластыри?" },
        { speaker: "B", de: "Ja. Wollen Sie wasserfeste oder normale?", ru: "Да. Вы хотите водостойкие или обычные?" },
        { speaker: "A", de: "Wasserfeste, bitte. Und haben Sie auch Vitamin C?", ru: "Водостойкие, пожалуйста. А у вас есть витамин С?" },
        { speaker: "B", de: "Gerne. Wir haben Brausetabletten oder Kapseln.", ru: "Конечно. У нас есть шипучие таблетки или капсулы." },
        { speaker: "A", de: "Die Brausetabletten, bitte. Was kostet das alles?", ru: "Шипучие таблетки, пожалуйста. Сколько это всё стоит?" },
        { speaker: "B", de: "Das macht zusammen 8 Euro 50.", ru: "Вместе это стоит 8 евро 50." },
        { speaker: "A", de: "Hier sind 10 Euro.", ru: "Вот 10 евро." },
        { speaker: "B", de: "Und 1 Euro 50 zurück. Auf Wiedersehen!", ru: "И 1.50 сдачи. До свидания!" }
      ]
    },
    {
      level: "Medium",
      title: "Консультация: Простуда",
      lines: [
        { speaker: "A", de: "Hallo. Ich fühle mich seit gestern sehr schlapp.", ru: "Здравствуйте. Я чувствую себя очень вялым со вчерашнего дня." },
        { speaker: "B", de: "Haben Sie bestimmte Symptome?", ru: "У Вас есть конкретные симптомы?" },
        { speaker: "A", de: "Ja, mein Hals tut weh und ich habe Schnupfen.", ru: "Да, у меня болит горло и насморк." },
        { speaker: "B", de: "Verstehe. Haben Sie auch Fieber gemessen?", ru: "Понимаю. Вы мерили температуру?" },
        { speaker: "A", de: "Nein, ich glaube nicht, dass ich Fieber habe.", ru: "Нет, я не думаю, что у меня жар." },
        { speaker: "B", de: "Gut. Gegen die Halsschmerzen empfehle ich diese Lutschtabletten.", ru: "Хорошо. От боли в горле я рекомендую эти леденцы." },
        { speaker: "A", de: "Wie oft darf ich die nehmen?", ru: "Как часто мне можно их принимать?" },
        { speaker: "B", de: "Alle 4 Stunden eine. Und für den Schnupfen dieses Spray.", ru: "По одной каждые 4 часа. А для насморка – этот спрей." },
        { speaker: "A", de: "Macht das Spray müde?", ru: "Этот спрей вызывает сонливость?" },
        { speaker: "B", de: "Nein, das ist pflanzlich. Trinken Sie auch viel Tee!", ru: "Нет, он на травах. Пейте также много чая!" },
        { speaker: "A", de: "Vielen Dank für die Hilfe.", ru: "Большое спасибо за помощь." }
      ]
    },
    {
      level: "Hard",
      title: "Сложности с рецептом",
      lines: [
        { speaker: "A", de: "Guten Tag, ich möchte gerne dieses Rezept einlösen.", ru: "Добрый день, я бы хотел получить лекарства по этому рецепту." },
        { speaker: "B", de: "Zeigen Sie mal bitte... Oh, das tut mir leid.", ru: "Покажите, пожалуйста... О, мне жаль." },
        { speaker: "A", de: "Was ist los? Ist etwas nicht in Ordnung?", ru: "Что случилось? Что-то не в порядке?" },
        { speaker: "B", de: "Das Medikament von dieser Firma ist momentan nicht lieferbar.", ru: "Лекарства этой фирмы сейчас нет у поставщиков." },
        { speaker: "A", de: "Das ist aber dringend! Ich brauche es heute.", ru: "Но это срочно! Оно нужно мне сегодня." },
        { speaker: "B", de: "Ich kann Ihnen ein Generikum anbieten. Es hat den gleichen Wirkstoff.", ru: "Я могу предложить Вам дженерик (аналог). У него то же действующее вещество." },
        { speaker: "A", de: "Wirkt es denn genauso gut?", ru: "Оно действует так же хорошо?" },
        { speaker: "B", de: "Ja, absolut. Es ist sogar etwas günstiger.", ru: "Да, абсолютно. Оно даже немного дешевле." },
        { speaker: "A", de: "Gut, dann nehme ich das. Brauchen Sie meine Karte?", ru: "Хорошо, тогда я возьму его. Вам нужна моя карта?" },
        { speaker: "B", de: "Ja, bitte stecken Sie die Versicherungskarte in das Gerät.", ru: "Да, пожалуйста, вставьте страховую карту в терминал." },
        { speaker: "A", de: "Hier bitte. Muss ich etwas zuzahlen?", ru: "Вот, пожалуйста. Мне нужно что-то доплачивать?" },
        { speaker: "B", de: "Nur die gesetzliche Zuzahlung von 5 Euro. Danke schön!", ru: "Только обязательную доплату 5 евро. Спасибо большое!" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Как попросить что-то ОТ головной боли?",
      options: ["Ich brauche etwas für Kopfschmerzen", "Ich brauche etwas gegen Kopfschmerzen", "Ich brauche etwas mit Kopfschmerzen"],
      correct: 1,
      explanation: "В немецком языке, когда мы говорим о лекарстве 'от' болезни, используется предлог 'gegen' (против). 'Gegen Kopfschmerzen'."
    },
    {
      question: "Что желает фармацевт больному?",
      options: ["Guten Appetit", "Viel Erfolg", "Gute Besserung"],
      correct: 2,
      explanation: "'Gute Besserung' – это стандартное пожелание скорейшего выздоровления."
    },
    {
      question: "Выберите верный артикль: ___ Rezept",
      options: ["Der", "Die", "Das"],
      correct: 2,
      explanation: "Слово Rezept среднего рода: Das Rezept."
    },
    {
      question: "Что значит 'nüchtern'?",
      options: ["Натощак", "Вечером", "После еды"],
      correct: 0,
      explanation: "'Nüchtern' означает на голодный желудок/натощак."
    },
    {
      question: "Как переводится 'Nebenwirkung'?",
      options: ["Главное действие", "Побочное действие", "Отсутствие действия"],
      correct: 1,
      explanation: "'Neben' (рядом/побочно) + 'Wirkung' (действие). Побочный эффект."
    },
    {
      question: "Если лекарство 'rezeptpflichtig', то...",
      options: ["Его можно купить свободно", "Нужен рецепт от врача", "Оно бесплатное"],
      correct: 1,
      explanation: "'Pflichtig' означает обязательный. Требуется обязательный рецепт."
    }
  ];
  var EXERCISE_DATA = [
    {
      sentence: "Ich habe starke ______.",
      options: ["Kopfschmerzen", "Banane", "Auto"],
      correct: 0,
      translation: "У меня сильная головная боль."
    },
    {
      sentence: "Haben Sie ein ______ für mich?",
      options: ["Wetter", "Rezept", "Haus"],
      correct: 1,
      translation: "У Вас есть рецепт для меня?"
    },
    {
      sentence: "Sie müssen das Medikament ______ nehmen.",
      options: ["blau", "laut", "täglich"],
      correct: 2,
      translation: "Вы должны принимать лекарство ежедневно."
    },
    {
      sentence: "Ich wünsche Ihnen gute ______!",
      options: ["Besserung", "Nacht", "Reise"],
      correct: 0,
      translation: "Я желаю Вам скорейшего выздоровления!"
    },
    {
      sentence: "Haben Sie etwas gegen ______?",
      options: ["Hunger", "Husten", "Freude"],
      correct: 1,
      translation: "У Вас есть что-то от кашля?"
    }
  ];
  var Header = ({ activeSection, setActiveSection, isOpen, setIsOpen }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed w-full z-50 top-0 start-0 border-b border-white/20 bg-white/70 backdrop-blur-xl shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 rtl:space-x-reverse", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-red-500 text-white p-1.5 rounded-lg shadow-red-300 shadow-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 24 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "self-center text-2xl font-semibold whitespace-nowrap text-slate-800 tracking-tight", children: [
        "Stellas ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-500", children: "Deutsch" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: () => setIsOpen(!isOpen),
        className: "inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-slate-500 rounded-lg md:hidden hover:bg-slate-100 focus:outline-none",
        children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "font-medium flex flex-col p-4 md:p-0 mt-4 border border-slate-100 rounded-2xl bg-slate-50 md:flex-row md:space-x-2 md:mt-0 md:border-0 md:bg-transparent", children: [
      { id: "vocab", icon: BookOpen, label: "Словарь" },
      { id: "story", icon: MessageCircle, label: "История" },
      { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
      { id: "quiz", icon: CircleQuestionMark, label: "Тест" },
      { id: "exercise", icon: Construction, label: "Упражнение" }
    ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveSection(item.id);
          setIsOpen(false);
        },
        className: `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${activeSection === item.id ? "bg-slate-800 text-white shadow-lg shadow-slate-300 transform scale-105" : "text-slate-600 hover:bg-white hover:text-slate-900"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 16 }),
          item.label
        ]
      }
    ) }, item.id)) }) })
  ] }) });
  var Hero = ({ apiKey }) => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateImage = async () => {
        setLoading(true);
        try {
          const response = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar style surrealism, bright warm colors, inside a cozy german pharmacy, cute medicine bottles with faces, friendly robot pharmacist, soft lighting, 3d render, high quality" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setImageUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Image gen failed", err);
        } finally {
          setLoading(false);
        }
      };
      generateImage();
    }, [apiKey]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 rounded-3xl overflow-hidden shadow-2xl mb-8 mt-24 group", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-slate-100 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-400 font-medium", children: "Генерируем атмосферу Pixar..." }) }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Pharmacy Hero", className: "w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-teal-100 to-emerald-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 64, className: "text-teal-500 opacity-50" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg", children: "В Аптеке" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-200 text-lg font-light", children: "In der Apotheke: Выучи самое важное за 15 минут" })
      ] })
    ] });
  };
  var AudioPlayer = ({ text, apiKey }) => {
    const [audioUrl, setAudioUrl] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      if (audioUrl && audioRef.current) {
        audioRef.current.play();
        setIsPlaying(true);
        return;
      }
      setLoading(true);
      try {
        const response = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: "Kore" }
                  }
                }
              }
            })
          }
        );
        const data = await response.json();
        const pcmData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (pcmData) {
          const wavUrl = pcmToWav(pcmData);
          setAudioUrl(wavUrl);
          setTimeout(() => {
            if (audioRef.current) {
              audioRef.current.play();
              setIsPlaying(true);
            }
          }, 100);
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: handlePlay,
          disabled: loading,
          className: `p-2 rounded-full transition-all duration-300 ${isPlaying ? "bg-red-100 text-red-600 animate-pulse" : "bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600"}`,
          children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin", size: 18 }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
        }
      ),
      audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "audio",
        {
          ref: audioRef,
          src: audioUrl,
          onEnded: () => setIsPlaying(false),
          onPause: () => setIsPlaying(false)
        }
      )
    ] });
  };
  var VocabularySection = ({ apiKey }) => {
    const [filter, setFilter] = (0, import_react4.useState)("all");
    const filteredData = filter === "all" ? [...VOCABULARY_DATA, ...PHRASES_DATA] : filter === "words" ? VOCABULARY_DATA : PHRASES_DATA;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-2 mb-6", children: ["all", "words", "phrases"].map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setFilter(type),
          className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === type ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`,
          children: type === "all" ? "Все" : type === "words" ? "Слова" : "Фразы"
        },
        type
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: filteredData.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-50 group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold tracking-wider text-slate-400 uppercase", children: item.de.split(" ").length > 2 ? "Фраза" : "Слово" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: item.de, apiKey })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors", children: item.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-red-400 font-mono mb-3 bg-red-50 inline-block px-2 py-0.5 rounded-md", children: item.tr }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 border-t border-slate-100 pt-3", children: item.ru })
      ] }, idx)) })
    ] });
  };
  var SprachmixSection = ({ apiKey }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-lg max-w-3xl mx-auto space-y-8 animate-fade-in border border-slate-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 mb-2", children: "История: Визит в аптеку" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Нажимайте на немецкие слова, чтобы услышать их." })
      ] }),
      SPRACHMIX_STORY.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "leading-loose text-lg text-slate-700", children: paragraph.content.map((segment, idx) => segment.lang === "de" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-center align-middle mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer group flex items-center gap-2", children: [
        segment.text,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: segment.text, apiKey })
      ] }) }, idx) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: segment.text }, idx)) }, paragraph.id))
    ] });
  };
  var DialogsSection = ({ apiKey }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-1 space-y-2", children: DIALOGS_DATA.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `w-full text-left p-4 rounded-2xl transition-all duration-200 ${activeDialog === idx ? "bg-slate-800 text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-70 mb-1 uppercase tracking-wider", children: dialog.level }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold", children: dialog.title })
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lg:col-span-3 bg-white rounded-3xl p-6 shadow-lg border border-slate-100 min-h-[500px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold mb-6 flex items-center gap-2 text-slate-800", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-blue-500" }),
          DIALOGS_DATA[activeDialog].title
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS_DATA[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${line.speaker === "A" ? "flex-row" : "flex-row-reverse"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold ${line.speaker === "A" ? "bg-blue-100 text-blue-600" : "bg-emerald-100 text-emerald-600"}`, children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex-1 p-4 rounded-2xl ${line.speaker === "A" ? "bg-slate-50 rounded-tl-none" : "bg-slate-50 rounded-tr-none"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-slate-800 text-lg", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: line.de, apiKey })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm border-t border-slate-200 pt-2", children: line.ru })
          ] })
        ] }, idx)) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [isFinished, setIsFinished] = (0, import_react4.useState)(false);
    const handleAnswer = (idx) => {
      setSelectedOpt(idx);
      setShowExplanation(true);
      if (idx === QUIZ_DATA[currentQ].correct) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
        setShowExplanation(false);
        setSelectedOpt(null);
      } else {
        setIsFinished(true);
      }
    };
    const restart = () => {
      setCurrentQ(0);
      setScore(0);
      setShowExplanation(false);
      setSelectedOpt(null);
      setIsFinished(false);
    };
    if (isFinished) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-12 text-center shadow-lg animate-fade-in max-w-2xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 64, className: "mx-auto text-yellow-400 mb-6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Тест завершен!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
        "Ваш результат: ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600", children: score }),
        " из ",
        QUIZ_DATA.length
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: restart, className: "bg-slate-800 text-white px-8 py-3 rounded-full font-semibold hover:bg-slate-900 transition-colors", children: "Попробовать снова" })
    ] });
    const question = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-lg max-w-2xl mx-auto animate-fade-in border border-slate-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold text-slate-400 uppercase tracking-widest", children: [
          "Вопрос ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-600", children: [
          "Счет: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8", children: question.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mb-8", children: question.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => !showExplanation && handleAnswer(idx),
          disabled: showExplanation,
          className: `w-full p-4 rounded-xl text-left font-medium transition-all duration-300 border-2 ${showExplanation ? idx === question.correct ? "border-emerald-500 bg-emerald-50 text-emerald-800" : idx === selectedOpt ? "border-red-500 bg-red-50 text-red-800" : "border-slate-100 text-slate-400" : "border-slate-100 hover:border-blue-200 hover:bg-blue-50 text-slate-700"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
            showExplanation && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 20, className: "text-emerald-500" }),
            showExplanation && idx === selectedOpt && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20, className: "text-red-500" })
          ] })
        },
        idx
      )) }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-50 p-6 rounded-2xl mb-8 animate-fade-in border border-blue-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-blue-500 shrink-0 mt-1", size: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-blue-800 mb-1", children: "Объяснение:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-700 leading-relaxed", children: question.explanation })
        ] })
      ] }) }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: nextQuestion, className: "w-full bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-900 transition-all flex items-center justify-center gap-2", children: [
        currentQ === QUIZ_DATA.length - 1 ? "Завершить" : "Следующий вопрос",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 })
      ] })
    ] });
  };
  var GapFillSection = () => {
    const [currentIdx, setCurrentIdx] = (0, import_react4.useState)(0);
    const [selectedOption, setSelectedOption] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleOptionClick = (optionIdx) => {
      if (isCorrect === true) return;
      const correctIdx = EXERCISE_DATA[currentIdx].correct;
      setSelectedOption(optionIdx);
      if (optionIdx === correctIdx) {
        setIsCorrect(true);
      } else {
        setIsCorrect(false);
        setTimeout(() => {
          setSelectedOption(null);
          setIsCorrect(null);
        }, 800);
      }
    };
    const nextQuestion = () => {
      if (currentIdx < EXERCISE_DATA.length - 1) {
        setCurrentIdx((c) => c + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setCurrentIdx(0);
        setSelectedOption(null);
        setIsCorrect(null);
      }
    };
    const currentItem = EXERCISE_DATA[currentIdx];
    const parts = currentItem.sentence.split("______");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-lg max-w-3xl mx-auto animate-fade-in min-h-[500px] flex flex-col justify-between border border-slate-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Construction, { className: "text-blue-500" }),
            "Вставьте слово"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-slate-100 px-4 py-1.5 rounded-full text-sm font-bold text-slate-500 shadow-inner", children: [
            currentIdx + 1,
            " / ",
            EXERCISE_DATA.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-3xl md:text-4xl font-bold text-slate-800 leading-relaxed", children: [
            parts[0],
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block px-4 py-1 mx-2 rounded-xl border-b-4 transition-all duration-300 ${isCorrect === true ? "bg-emerald-100 border-emerald-500 text-emerald-800 min-w-[120px]" : isCorrect === false ? "bg-red-100 border-red-500 text-red-800 min-w-[120px] animate-pulse" : "bg-slate-100 border-slate-300 text-transparent min-w-[120px]"}`, children: isCorrect === true ? currentItem.options[currentItem.correct] : "?" }),
            parts[1]
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-6 text-slate-400 font-medium text-lg", children: currentItem.translation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: currentItem.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleOptionClick(idx),
            disabled: isCorrect === true,
            className: `p-4 rounded-2xl text-lg font-bold transition-all duration-200 shadow-sm border-2 ${selectedOption === idx ? isCorrect === true ? "bg-emerald-500 border-emerald-600 text-white transform scale-105" : isCorrect === false ? "bg-red-500 border-red-600 text-white" : "bg-blue-500 text-white" : "bg-white border-slate-100 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:-translate-y-1"}`,
            children: opt
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-20 flex items-center justify-center", children: [
        isCorrect === true && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            className: "flex items-center gap-2 bg-slate-800 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-900 transition-all shadow-lg shadow-slate-300 animate-pop-in",
            children: [
              currentIdx === EXERCISE_DATA.length - 1 ? "Начать заново" : "Далее",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 })
            ]
          }
        ),
        isCorrect === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-red-500 font-bold animate-fade-in flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 20 }),
          "Попробуйте еще раз"
        ] })
      ] })
    ] });
  };
  var App = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocab");
    const [isMenuOpen, setIsMenuOpen] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans selection:bg-blue-100 text-slate-800 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Header,
        {
          activeSection,
          setActiveSection,
          isOpen: isMenuOpen,
          setIsOpen: setIsMenuOpen
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-screen-xl mx-auto px-4 pt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { apiKey: API_KEY }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 transition-all duration-500 ease-in-out", children: [
          activeSection === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { apiKey: API_KEY }),
          activeSection === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { apiKey: API_KEY }),
          activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { apiKey: API_KEY }),
          activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeSection === "exercise" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GapFillSection, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pop-in {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        .animate-pop-in {
          animation: pop-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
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
