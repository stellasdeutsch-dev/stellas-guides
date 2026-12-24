/* at-the-checkout */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData3 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData3.node;
  var CircleQuestionMark = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/languages.mjs
  var __iconData5 = {
    name: "languages",
    size: 24,
    node: [
      ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
      ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
      ["path", { d: "M2 5h12", key: "or177f" }],
      ["path", { d: "M7 2h1", key: "1t2jsx" }],
      ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
      ["path", { d: "M14 18h6", key: "1m8k6r" }]
    ]
  };
  __iconData5.node;
  var Languages = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData6 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData6.node;
  var Menu = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var MessageCircle = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Play = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData9 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData9.node;
  var RefreshCw = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData10 = {
    name: "shopping-bag",
    size: 24,
    node: [
      ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
      ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
      [
        "path",
        {
          d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
          key: "o988cm"
        }
      ]
    ]
  };
  __iconData10.node;
  var ShoppingBag = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Sparkles = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Volume2 = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData13 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData13.node;
  var X = createLucideIcon(__iconData13);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (value, sampleRate = 24e3) => {
    const recordData = value;
    const wavLen = 44 + recordData.length * 2;
    const buffer = new ArrayBuffer(wavLen);
    const view = new DataView(buffer);
    const writeString = (view2, offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset2 + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + recordData.length * 2, true);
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
    view.setUint32(40, recordData.length * 2, true);
    let offset = 44;
    for (let i = 0; i < recordData.length; i++) {
      const s = Math.max(-1, Math.min(1, recordData[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      offset += 2;
    }
    return buffer;
  };
  var base64ToFloat32Array = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const int16Array = new Int16Array(bytes.buffer);
    const float32Array = new Float32Array(int16Array.length);
    for (let i = 0; i < int16Array.length; i++) {
      float32Array[i] = int16Array[i] / 32768;
    }
    return float32Array;
  };
  var VOCABULARY = [
    { de: "die Kasse", ru: "checkout", tr: "dee KAHS-uh" },
    { de: "der Kassenzettel", ru: "receipt", tr: "dair KAHS-en-tset-el" },
    { de: "bar bezahlen", ru: "to pay cash", tr: "bar buh-TSAH-len" },
    { de: "mit Karte zahlen", ru: "to pay by card", tr: "mit KAR-tuh TSAH-len" },
    { de: "die Tüte", ru: "bag", tr: "dee TÜ-tuh" },
    { de: "der Einkaufswagen", ru: "shopping cart", tr: "dair INE-kowfs-vah-gen" },
    { de: "das Angebot", ru: "special offer / deal", tr: "dahs AHN-guh-boht" },
    { de: "die Kundennummer", ru: "customer number", tr: "dee KOON-den-noo-mah" },
    { de: "sich anstellen", ru: "to get in line", tr: "zikh AHN-shtel-en" },
    { de: "der Pfandbon", ru: "bottle deposit slip", tr: "dair PFAHNT-bong" },
    { de: "das Wechselgeld", ru: "change (money)", tr: "dahs VEK-sel-gelt" },
    { de: "die Schlange", ru: "line", tr: "dee SHLAHNG-uh" },
    { de: "unterschreiben", ru: "to sign", tr: "oon-tah-SHRY-ben" },
    { de: "scannen", ru: "to scan", tr: "SKEN-en" },
    { de: "die Ware", ru: "item", tr: "dee VAH-ruh" },
    { de: "teuer", ru: "expensive", tr: "TOY-ah" },
    { de: "günstig", ru: "good value / cheap", tr: "GÜN-stikh" },
    { de: "die PIN eingeben", ru: "to enter the PIN", tr: "dee pin INE-gay-ben" },
    { de: "der Kassierer", ru: "cashier (man)", tr: "dair kah-SEE-rah" },
    { de: "die Kassiererin", ru: "cashier (woman)", tr: "dee kah-SEE-ruh-rin" }
  ];
  var PHRASES = [
    { de: "Brauchen Sie den Beleg?", ru: "Do you need the receipt?", tr: "BROW-khen zee dayn buh-LAYK?" },
    { de: "Möchten Sie eine Tüte?", ru: "Would you like a bag?", tr: "MÖKH-ten zee INE-uh TÜ-tuh?" },
    { de: "Mit Karte, bitte.", ru: "By card, please.", tr: "mit KAR-tuh, BIT-uh" },
    { de: "Stimmt so.", ru: "Keep the change.", tr: "shtimt zoh" },
    { de: "Ich habe kein Kleingeld.", ru: "I don't have any small change.", tr: "ikh HAH-buh kine KLINE-gelt" },
    { de: "Können Sie das stornieren?", ru: "Can you cancel that?", tr: "KÖN-en zee dahs shtor-NEE-ren?" },
    { de: "Das macht 15 Euro.", ru: "That's 15 euros.", tr: "dahs mahkht FÜNF-tsayn OY-roh" },
    { de: "Haben Sie eine Payback-Karte?", ru: "Do you have a rewards card?", tr: "HAH-ben zee INE-uh PAY-bek-kar-tuh?" },
    { de: "Die Karte wurde abgelehnt.", ru: "The card was declined.", tr: "dee KAR-tuh VOOR-duh AHP-guh-laynt" },
    { de: "Bitte geben Sie Ihre PIN ein.", ru: "Please enter your PIN.", tr: "BIT-uh GAY-ben zee EE-ruh pin ine" },
    { de: "Ich bezahle bar.", ru: "I'm paying cash.", tr: "ikh buh-TSAH-luh bar" },
    { de: "Entschuldigung, der Preis ist falsch.", ru: "Excuse me, the price is wrong.", tr: "ent-SHOOL-di-goong, dair prys ist fahlsh" },
    { de: "Zahlen Sie zusammen oder getrennt?", ru: "Are you paying together or separately?", tr: "TSAH-len zee tsoo-ZAHM-en OH-dah guh-TRENT?" },
    { de: "Einen schönen Tag noch!", ru: "Have a nice day!", tr: "INE-en SHÖ-nen tahk nokh" },
    { de: "Danke, gleichfalls!", ru: "Thanks, you too!", tr: "DAHN-kuh, GLYKH-fahls" }
  ];
  var SPRACHMIX_STORY = [
    {
      text: "Today I decided to go to the supermarket. I took {W0} and started collecting my groceries. It was crowded, and at {W1} there was a long {W2}.",
      words: {
        "{W0}": { de: "einen Einkaufswagen", audio: "einen Einkaufswagen" },
        "{W1}": { de: "der Kasse", audio: "der Kasse" },
        "{W2}": { de: "Schlange", audio: "Schlange" }
      }
    },
    {
      text: "When it was my turn, {W0} said hello and quickly started to {W1} my shopping. “Do you have {W2}?” she asked.",
      words: {
        "{W0}": { de: "die Kassiererin", audio: "die Kassiererin" },
        "{W1}": { de: "scannen", audio: "scannen" },
        "{W2}": { de: "eine Kundenkarte", audio: "eine Kundenkarte" }
      }
    },
    {
      text: "I said no. Then she asked how I wanted to pay: {W0} or {W1}. I chose the card, but the terminal showed an error. I had to get out my {W2}.",
      words: {
        "{W0}": { de: "bar", audio: "bar" },
        "{W1}": { de: "mit Karte", audio: "mit Karte" },
        "{W2}": { de: "Bargeld", audio: "Bargeld" }
      }
    },
    {
      text: "At the end I got my {W0} and started packing the groceries into {W1}. “Have a nice day!” the woman said. “{W2}!” I answered.",
      words: {
        "{W0}": { de: "Kassenzettel", audio: "Kassenzettel" },
        "{W1}": { de: "die Tüte", audio: "die Tüte" },
        "{W2}": { de: "Danke, gleichfalls", audio: "Danke, gleichfalls" }
      }
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "A quick purchase",
      lines: [
        { speaker: "Kassierer", de: "Hallo! Brauchen Sie eine Tüte?", ru: "Hello! Do you need a bag?" },
        { speaker: "Kunde", de: "Nein, danke. Ich habe eine Tasche.", ru: "No, thank you. I have my own." },
        { speaker: "Kassierer", de: "Das macht 12 Euro 50.", ru: "That's 12 euros 50." },
        { speaker: "Kunde", de: "Bitte schön. (gibt Bargeld)", ru: "Here you go. (hands over cash)" },
        { speaker: "Kassierer", de: "Und Ihr Wechselgeld. Schönen Tag!", ru: "And your change. Have a nice day!" }
      ]
    },
    {
      level: "Medium",
      title: "Paying by card",
      lines: [
        { speaker: "Kassiererin", de: "Haben Sie eine Payback-Karte?", ru: "Do you have a Payback card?" },
        { speaker: "Kunde", de: "Ja, hier bitte.", ru: "Yes, here you go." },
        { speaker: "Kassiererin", de: "Danke. Zahlen Sie bar oder mit Karte?", ru: "Thank you. Are you paying cash or by card?" },
        { speaker: "Kunde", de: "Mit Karte, bitte.", ru: "By card, please." },
        { speaker: "Kassiererin", de: "Bitte die Karte einstecken und PIN eingeben.", ru: "Please insert the card and enter your PIN." },
        { speaker: "Kunde", de: "Brauchen Sie meine Unterschrift?", ru: "Do you need my signature?" },
        { speaker: "Kassiererin", de: "Nein, das reicht so. Danke!", ru: "No, that's all. Thank you!" }
      ]
    },
    {
      level: "Advanced",
      title: "A problem with the price",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung, da stimmt etwas nicht.", ru: "Excuse me, something's not right here." },
        { speaker: "Kassierer", de: "Was ist das Problem?", ru: "What's the problem?" },
        { speaker: "Kunde", de: "Der Kaffee kostet 4 Euro, nicht 6 Euro. Da war ein rotes Schild.", ru: "The coffee costs 4 euros, not 6 euros. There was a red sign." },
        { speaker: "Kassierer", de: "Moment, ich rufe meine Kollegin an... (ruft an). Ah ja, das Angebot ist neu.", ru: "One moment, I'll call my colleague... (calls). Oh yes, the offer is new." },
        { speaker: "Kunde", de: "Können Sie das korrigieren?", ru: "Can you correct that?" },
        { speaker: "Kassierer", de: "Ja, natürlich. Ich storniere das. Jetzt stimmt es.", ru: "Yes, of course. I'll cancel it. Now it's right." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      q: "How do you ask for a bag?",
      options: ["Ich will Tasche.", "Eine Tüte, bitte.", "Geben mir Tüte.", "Tasche haben."],
      correct: 1,
      explanation: "The shortest polite way is “Eine Tüte, bitte” (A bag, please). A “Tasche” is more of a handbag or tote, not a plastic bag."
    },
    {
      q: "A customer says “Stimmt so”. What does it mean?",
      options: ["That's the right answer.", "Keep the change.", "You have a nice voice.", "Please count it again."],
      correct: 1,
      explanation: "The customer says “Stimmt so” when handing over a little more than the price and leaving the rest as a tip."
    },
    {
      q: "What gender is the word “Kassenzettel”?",
      options: ["Der (masculine)", "Die (feminine)", "Das (neuter)", "Plural"],
      correct: 0,
      explanation: "The word ends in -el (often masculine) and comes from “der Zettel” (slip of paper). So: der Kassenzettel."
    },
    {
      q: "You want to pay by card. What do you say?",
      options: ["Ich zahle Geld.", "Mit Karte, bitte.", "Karte zahlen.", "Ich habe Karte."],
      correct: 1,
      explanation: "The standard phrase is “Mit Karte, bitte”. The verb “zahlen” is often dropped to keep it short."
    },
    {
      q: "What is a “Pfandbon”?",
      options: ["A discount coupon", "A slip for returned bottles", "A fine", "A rewards card"],
      correct: 1,
      explanation: "In Germany you put empty bottles into a machine and get a “Pfandbon”, which you can use to pay at the checkout."
    },
    {
      q: "The cashier asks: “Haben Sie es passend?” What do they want to know?",
      options: ["Do you have your passport?", "Does the item suit you?", "Do you have the exact change?", "Could you move along?"],
      correct: 2,
      explanation: "“Passend” means exact, the right amount. The cashier is asking if you have the exact sum so they don't have to look for change."
    }
  ];
  var EXERCISE_SENTENCES = [
    {
      ru: "I would like to pay by card.",
      de: ["Ich", "möchte", "mit", "Karte", "bezahlen."],
      mixed: ["Karte", "Ich", "bezahlen", "mit", "möchte"]
    },
    {
      ru: "I don't need a receipt.",
      de: ["Ich", "brauche", "keinen", "Kassenzettel."],
      mixed: ["Kassenzettel", "brauche", "Ich", "keinen"]
    },
    {
      ru: "Excuse me, where is the milk?",
      de: ["Entschuldigung,", "wo", "ist", "die", "Milch?"],
      mixed: ["wo", "Entschuldigung,", "Milch?", "ist", "die"]
    },
    {
      ru: "The bag costs 20 cents.",
      de: ["Die", "Tüte", "kostet", "20", "Cent."],
      mixed: ["20", "kostet", "Cent.", "Die", "Tüte"]
    }
  ];
  function GermanLearningApp() {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocabulary");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [audioCache, setAudioCache] = (0, import_react4.useState)({});
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [exIndex, setExIndex] = (0, import_react4.useState)(0);
    const [exSelected, setExSelected] = (0, import_react4.useState)([]);
    const [exStatus, setExStatus] = (0, import_react4.useState)("idle");
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      generateHeroImage();
    }, []);
    const generateHeroImage = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "Pixar style 3d render, a friendly human cashier at a German supermarket checkout, warm lighting, cute character design, colorful groceries, detailed background, masterpiece, 8k resolution" }],
              parameters: { sampleCount: 1 }
            })
          }
        );
        const data = await response.json();
        if (data.predictions && data.predictions[0]) {
          setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
        }
      } catch (error) {
        console.error("Image Gen Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    const playAudio = async (text) => {
      if (audioCache[text]) {
        const audio = new Audio(audioCache[text]);
        audio.play();
        return;
      }
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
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
        if (!response.ok) throw new Error("TTS API Failed");
        const data = await response.json();
        const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
        const float32 = base64ToFloat32Array(base64Audio);
        const wavBuffer = pcmToWav(float32);
        const blob = new Blob([wavBuffer], { type: "audio/wav" });
        const url = URL.createObjectURL(blob);
        setAudioCache((prev) => ({ ...prev, [text]: url }));
        const audio = new Audio(url);
        audio.play();
      } catch (error) {
        console.error("TTS Error:", error);
      }
    };
    const NavItem = ({ section, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveSection(section);
          setIsMobileMenuOpen(false);
        },
        className: `flex items-center space-x-2 px-4 py-3 rounded-full transition-all duration-300 ${activeSection === section ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105" : "text-slate-500 hover:bg-slate-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium tracking-wide", children: label })
        ]
      }
    );
    const SectionVocabulary = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl p-8 rounded-[32px] shadow-sm border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "mr-3 text-blue-500" }),
          " Vocabulary"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: VOCABULARY.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playAudio(word.de),
            className: "group flex items-center justify-between p-4 bg-white rounded-2xl hover:shadow-md transition-all cursor-pointer border border-slate-100 hover:border-blue-200",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors", children: word.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-400", children: word.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-right", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs font-mono text-blue-400 bg-blue-50 px-2 py-1 rounded-lg mb-1", children: [
                  "[",
                  word.tr,
                  "]"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-300 ml-auto group-hover:text-blue-500" })
              ] })
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl p-8 rounded-[32px] shadow-sm border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mr-3 text-purple-500" }),
          " Useful phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: PHRASES.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playAudio(phrase.de),
            className: "group p-4 bg-gradient-to-r from-purple-50 to-white rounded-2xl hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-purple-200",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-slate-800 leading-snug", children: phrase.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-purple-300 group-hover:text-purple-600 flex-shrink-0 ml-2" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 text-sm mb-1", children: phrase.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-purple-400 font-mono", children: [
                "[",
                phrase.tr,
                "]"
              ] })
            ]
          },
          idx
        )) })
      ] })
    ] }) });
    const SectionSprachmix = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[32px] shadow-sm border border-white animate-fade-in max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 flex items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-3 text-amber-500" }),
        " Sprachmix story"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 text-lg leading-relaxed text-slate-600", children: SPRACHMIX_STORY.map((paragraph, idx) => {
        const parts = paragraph.text.split(/(\{W\d+\})/g);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bg-slate-50/50 p-6 rounded-2xl border border-slate-100", children: parts.map((part, pIdx) => {
          if (part.match(/\{W\d+\}/)) {
            const wordData = paragraph.words[part];
            if (!wordData) return null;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playAudio(wordData.audio),
                className: "inline-flex items-center mx-1 px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-lg font-bold transition-all transform hover:-translate-y-0.5 shadow-sm border border-amber-200",
                children: [
                  wordData.de,
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "ml-2 opacity-50" })
                ]
              },
              pIdx
            );
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, pIdx);
        }) }, idx);
      }) })
    ] });
    const SectionDialogs = () => {
      const [openDialog, setOpenDialog] = (0, import_react4.useState)(0);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto animate-fade-in space-y-6", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md rounded-[32px] overflow-hidden shadow-sm border border-white transition-all duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setOpenDialog(openDialog === idx ? -1 : idx),
            className: "w-full flex items-center justify-between p-8 bg-white/50 hover:bg-white transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `
                  w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shadow-md
                  ${dialog.level === "Basic" ? "bg-green-400" : dialog.level === "Medium" ? "bg-blue-400" : "bg-red-400"}
                `, children: dialog.level[0] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xl font-bold text-slate-800", children: dialog.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-slate-400", children: [
                    dialog.level,
                    " Level"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transform transition-transform duration-300 ${openDialog === idx ? "rotate-180" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "text-slate-300 rotate-90" }) })
            ]
          }
        ),
        openDialog === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 bg-slate-50/50 space-y-6 border-t border-slate-100", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex space-x-4 group cursor-pointer", onClick: () => playAudio(line.de), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 flex-shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400 mt-1", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium group-hover:text-blue-600 transition-colors", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm italic", children: line.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" })
        ] }, lIdx)) })
      ] }, idx)) });
    };
    const SectionQuiz = () => {
      const [answers, setAnswers] = (0, import_react4.useState)({});
      const handleAnswer = (qIdx, optIdx) => {
        setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
      };
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in", children: QUIZ_DATA.map((item, idx) => {
        const userAnswer = answers[idx];
        const isCorrect = userAnswer === item.correct;
        const isAnswered = userAnswer !== void 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl p-8 rounded-[32px] shadow-sm border border-white flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "text-lg font-bold text-slate-800 mb-6 flex items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-md mr-3 mt-1", children: [
                "#",
                idx + 1
              ] }),
              item.q
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: item.options.map((opt, optIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: isAnswered,
                onClick: () => handleAnswer(idx, optIdx),
                className: `w-full text-left p-4 rounded-xl text-sm font-medium transition-all duration-300 border
                        ${isAnswered && optIdx === item.correct ? "bg-green-100 border-green-200 text-green-800" : isAnswered && optIdx === userAnswer && !isCorrect ? "bg-red-100 border-red-200 text-red-800" : "bg-white border-slate-100 hover:border-blue-200 text-slate-600 hover:bg-slate-50"}
                      `,
                children: opt
              },
              optIdx
            )) })
          ] }),
          isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-2xl text-sm leading-relaxed animate-fade-in ${isCorrect ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "block mb-1", children: isCorrect ? "Correct!" : "Wrong." }),
            item.explanation
          ] })
        ] }, idx);
      }) });
    };
    const SectionExercise = () => {
      const currentEx = EXERCISE_SENTENCES[exIndex];
      const handleWordClick = (word) => {
        if (exStatus !== "idle") return;
        setExSelected((prev) => [...prev, word]);
      };
      const handleRemoveWord = (wordIdx) => {
        if (exStatus !== "idle") return;
        setExSelected((prev) => prev.filter((_, i) => i !== wordIdx));
      };
      const checkAnswer = () => {
        const currentSentence = exSelected.join(" ");
        const correctSentence = currentEx.de.join(" ");
        if (currentSentence === correctSentence) {
          setExStatus("correct");
          playAudio(correctSentence);
        } else {
          setExStatus("wrong");
        }
      };
      const nextExercise = () => {
        if (exIndex < EXERCISE_SENTENCES.length - 1) {
          setExIndex((prev) => prev + 1);
          setExSelected([]);
          setExStatus("idle");
        }
      };
      const resetCurrent = () => {
        setExSelected([]);
        setExStatus("idle");
      };
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[32px] shadow-lg shadow-indigo-100 border border-white text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold tracking-widest text-indigo-300 uppercase", children: [
            "Exercise ",
            exIndex + 1,
            "/",
            EXERCISE_SENTENCES.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 20, className: "text-indigo-200" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Konstruktor" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-10", children: "Build the phrase in German" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-50/50 p-6 rounded-2xl mb-8 border border-indigo-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl font-medium text-indigo-900", children: [
          '"',
          currentEx.ru,
          '"'
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "min-h-[80px] bg-white rounded-2xl border-2 border-dashed border-slate-200 mb-8 flex flex-wrap gap-2 p-4 justify-center items-center relative overflow-hidden transition-colors duration-300",
            style: {
              borderColor: exStatus === "correct" ? "#86efac" : exStatus === "wrong" ? "#fca5a5" : "#e2e8f0"
            },
            children: [
              exSelected.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-300 text-sm absolute", children: "Tap the words below" }),
              exSelected.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handleRemoveWord(idx),
                  className: "bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:scale-95 transition-transform animate-pop-in",
                  children: word
                },
                idx
              ))
            ]
          }
        ),
        exStatus !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mb-6 p-3 rounded-xl inline-flex items-center gap-2 ${exStatus === "correct" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`, children: [
          exStatus === "correct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: exStatus === "correct" ? "Richtig! (Correct)" : "Falsch (Wrong)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-10", children: currentEx.mixed.map((word, idx) => {
          const usedCount = exSelected.filter((w) => w === word).length;
          const totalCount = currentEx.mixed.filter((w) => w === word).length;
          const isDisabled = usedCount >= totalCount;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              disabled: isDisabled,
              onClick: () => handleWordClick(word),
              className: `px-4 py-2 rounded-xl font-semibold border-2 transition-all duration-200
                        ${isDisabled ? "bg-slate-100 text-slate-300 border-transparent cursor-default scale-95" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 hover:-translate-y-1 shadow-sm"}
                    `,
              children: word
            },
            idx
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center space-x-4", children: exStatus === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetCurrent, className: "p-4 rounded-full text-slate-400 hover:bg-slate-100 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: checkAnswer,
              disabled: exSelected.length === 0,
              className: "bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed",
              children: "Check"
            }
          )
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextExercise,
            disabled: exIndex === EXERCISE_SENTENCES.length - 1 && exStatus === "correct",
            className: "bg-slate-800 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all flex items-center",
            children: [
              exIndex === EXERCISE_SENTENCES.length - 1 ? "Finish" : "Next",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, className: "ml-2" })
            ]
          }
        ) })
      ] }) });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-white/20 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between h-20 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 text-white p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-bold tracking-tight text-slate-800", children: [
              "Stellas ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "Deutsch" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden md:flex space-x-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "sprachmix", icon: Sparkles, label: "Sprachmix" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "dialogs", icon: MessageCircle, label: "Dialogues" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "exercise", icon: CircleCheck, label: "Practice" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              className: "text-slate-600 hover:text-blue-600 transition-colors",
              children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 28 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 28 })
            }
          ) })
        ] }) }),
        isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-4 pt-2 pb-6 space-y-1 flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "sprachmix", icon: Sparkles, label: "Sprachmix" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "dialogs", icon: MessageCircle, label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { section: "exercise", icon: CircleCheck, label: "Practice" })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-32 pb-12 px-4 max-w-6xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative rounded-[40px] overflow-hidden shadow-2xl shadow-blue-900/10 bg-blue-600 h-[300px] md:h-[400px] transition-all duration-1000 group", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: heroImage,
            alt: "German Supermarket Surrealism",
            className: "w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[2s]"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-pulse flex flex-col items-center text-white/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48, className: "mb-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading…" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-300 font-bold uppercase tracking-widest mb-2 flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { size: 16, className: "mr-2" }),
            " Deutsch lernen"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-bold text-white mb-2 tracking-tight", children: "An der Kasse" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 text-lg md:text-xl font-medium max-w-lg", children: "Learn to buy groceries, talk to the cashier and pay without stress." })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-4 pb-20", children: [
        activeSection === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionVocabulary, {}),
        activeSection === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionSprachmix, {}),
        activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionDialogs, {}),
        activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionQuiz, {}),
        activeSection === "exercise" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionExercise, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-8 text-center text-slate-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2025 Stellas Deutsch" }) }),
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
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = GermanLearningApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
