/* returning-goods */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData3 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData3.node;
  var Check = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData4 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData4.node;
  var ChevronRight = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData5 = {
    name: "headphones",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
          key: "1xhozi"
        }
      ]
    ]
  };
  __iconData5.node;
  var Headphones = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
  var __iconData9 = {
    name: "rotate-ccw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
    ]
  };
  __iconData9.node;
  var RotateCcw = createLucideIcon(__iconData9);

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
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataSize, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var VOCABULARY_DATA = [
    { de: "Die Quittung", ru: "Receipt", tr: "dee KVIT-oong" },
    { de: "Der Umtausch", ru: "Exchange", tr: "dair OOM-towsh" },
    { de: "Zurückgeben", ru: "To return", tr: "tsoo-RÜK-gay-ben" },
    { de: "Beschädigt", ru: "Damaged", tr: "buh-SHEH-dikht" },
    { de: "Das Bargeld", ru: "Cash", tr: "dahs BAR-gelt" },
    { de: "Die Erstattung", ru: "Refund", tr: "dee air-SHTAHT-oong" },
    { de: "Der Kassenbon", ru: "Cash register receipt", tr: "dair KAHS-en-bong" },
    { de: "Die Größe", ru: "Size", tr: "dee GRÖ-suh" },
    { de: "Funktionieren", ru: "To work (about devices)", tr: "foonk-tsee-oh-NEE-ren" },
    { de: "Die Garantie", ru: "Warranty", tr: "dee gah-rahn-TEE" },
    { de: "Der Mangel", ru: "Defect", tr: "dair MAHNG-el" },
    { de: "Reklamieren", ru: "To make a complaint", tr: "ray-klah-MEE-ren" },
    { de: "Ungetragen", ru: "Unworn", tr: "OON-guh-trah-gen" },
    { de: "Das Etikett", ru: "Tag", tr: "dahs ay-tee-KET" },
    { de: "Der Gutschein", ru: "Voucher", tr: "dair GOOT-shine" },
    { de: "Die Frist", ru: "Deadline", tr: "dee frist" },
    { de: "Defekt", ru: "Broken", tr: "day-FEKT" },
    { de: "Der Kundenservice", ru: "Customer service", tr: "dair KOON-den-ser-vis" },
    { de: "Ausverkauft", ru: "Sold out", tr: "OWS-fair-kowft" },
    { de: "Die Rücksendung", ru: "Return shipment", tr: "dee RÜK-zen-doong" },
    // Phrases
    { de: "Geld zurück", ru: "Money back", tr: "gelt tsoo-RÜK" },
    { de: "Falsche Größe", ru: "Wrong size", tr: "FAHL-shuh GRÖ-suh" },
    { de: "Es passt nicht", ru: "It doesn't fit", tr: "es pahst nikht" },
    { de: "Ich bin unzufrieden", ru: "I'm not satisfied", tr: "ikh bin OON-tsoo-free-den" },
    { de: "Kann ich das umtauschen?", ru: "Can I exchange this?", tr: "kahn ikh dahs OOM-tow-shen" }
  ];
  var SPRACHMIX_TEXT = [
    { type: "ru", text: "Last Saturday I decided to stop by " },
    { type: "de", text: "das Einkaufszentrum", trans: "the shopping center" },
    { type: "ru", text: ", because I had to return " },
    { type: "de", text: "ein Hemd", trans: "a shirt" },
    { type: "ru", text: ". I went up to the checkout and said: “Excuse me, " },
    { type: "de", text: "ich habe ein Problem", trans: "I have a problem" },
    { type: "ru", text: ".” The shop assistant politely asked if I had " },
    { type: "de", text: "der Kassenbon", trans: "the receipt" },
    { type: "ru", text: ". Luckily, it was in my wallet." },
    { type: "ru", text: "\n\nI explained that the shirt was " },
    { type: "de", text: "zu klein", trans: "too small" },
    { type: "ru", text: ". The shop assistant checked the item. He saw that the tag still " },
    { type: "de", text: "dran ist", trans: "is on it" },
    { type: "ru", text: ", and said that " },
    { type: "de", text: "der Umtausch", trans: "the exchange" },
    { type: "ru", text: "would be no problem. He suggested I pick a different color." },
    { type: "ru", text: "\n\nI chose a blue one. But when I tried it on, I realized that it also " },
    { type: "de", text: "nicht passt", trans: "doesn't fit" },
    { type: "ru", text: ". So I decided to just take back " },
    { type: "de", text: "das Geld", trans: "the money" },
    { type: "ru", text: ". The shop assistant nodded and processed " },
    { type: "de", text: "die Rückerstattung", trans: "the refund" },
    { type: "ru", text: "." },
    { type: "ru", text: "\n\nIn the end I left the store without a shirt, but with a sense of relief. " },
    { type: "de", text: "Der Kundenservice", trans: "the customer service" },
    { type: "ru", text: "was excellent, and I'll definitely go back there to buy something else." }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "A simple return",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich möchte diesen Pullover zurückgeben.", ru: "Hello. I'd like to return this sweater." },
        { speaker: "Verkäufer", de: "Gerne. Haben Sie den Kassenbon dabei?", ru: "Of course. Do you have the receipt with you?" },
        { speaker: "Kunde", de: "Ja, hier bitte.", ru: "Yes, here you go." },
        { speaker: "Verkäufer", de: "Alles klar. Möchten Sie das Geld bar oder auf die Karte?", ru: "All right. Would you like the money in cash or on your card?" }
      ]
    },
    {
      level: "Intermediate",
      title: "Exchanging a size",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung, ich habe diese Hose gestern gekauft, aber sie passt mir nicht.", ru: "Excuse me, I bought these pants yesterday, but they don't fit me." },
        { speaker: "Verkäufer", de: "Ist sie zu groß oder zu klein?", ru: "Are they too big or too small?" },
        { speaker: "Kunde", de: "Sie ist leider zu eng. Haben Sie eine Nummer größer?", ru: "Unfortunately they're too tight. Do you have one size up?" },
        { speaker: "Verkäufer", de: "Moment, ich schaue im System nach... Ja, wir haben Größe 40 noch da.", ru: "One moment, I'll check the system... Yes, we still have a size 40." },
        { speaker: "Kunde", de: "Super, dann tausche ich sie um.", ru: "Great, then I'll exchange them." }
      ]
    },
    {
      level: "Advanced",
      title: "A defect and no receipt",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich habe eine Reklamation. Diese Kaffeemaschine funktioniert nicht mehr.", ru: "Hello. I have a complaint. This coffee machine doesn't work anymore." },
        { speaker: "Verkäufer", de: "Das tut mir leid. Wann haben Sie das Gerät gekauft?", ru: "I'm sorry about that. When did you buy it?" },
        { speaker: "Kunde", de: "Vor zwei Wochen. Aber ich finde den Kassenbon nicht mehr.", ru: "Two weeks ago. But I can't find the receipt anymore." },
        { speaker: "Verkäufer", de: "Ohne Bon ist eine Rückgabe schwierig. Haben Sie mit Karte bezahlt?", ru: "Without a receipt, a return is difficult. Did you pay by card?" },
        { speaker: "Kunde", de: "Ja, ich habe den Kontoauszug auf meinem Handy.", ru: "Yes, I have the bank statement on my phone." },
        { speaker: "Verkäufer", de: "Das reicht als Kaufbeleg. Wir schicken das Gerät zur Reparatur ein.", ru: "That's enough as proof of purchase. We'll send the machine in for repair." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      q: "How do you say “I'd like to return this”?",
      options: ["Ich möchte das kaufen", "Ich möchte das zurückgeben", "Ich möchte das anprobieren"],
      correct: 1,
      explanation: "“Zurückgeben” means to return. “Kaufen” is to buy, “anprobieren” is to try on."
    },
    {
      q: "What will the shop assistant ask for to confirm the purchase?",
      options: ["Die Telefonnummer", "Den Kassenbon", "Die Adresse"],
      correct: 1,
      explanation: "Der Kassenbon (the receipt) is the main document you need to return an item."
    },
    {
      q: "If clothes are the wrong size, you say: it...",
      options: ["passt nicht", "schmeckt nicht", "läuft nicht"],
      correct: 0,
      explanation: "The verb “passen” (to fit) is used for clothes. “Schmeckt” is about food, “läuft” is about running."
    },
    {
      q: "What is “Der Umtausch”?",
      options: ["Getting your money back", "Swapping one item for another", "A discount"],
      correct: 1,
      explanation: "Umtausch means swapping one item for another (a different size, for example), not getting your money back."
    },
    {
      q: "What's a more formal synonym for “kaputt” (broken)?",
      options: ["defekt", "müde", "teuer"],
      correct: 0,
      explanation: "“Defekt” or “beschädigt” sounds more formal than “kaputt” when you describe an item."
    },
    {
      q: "Which phrase do you use if you're not happy with an item?",
      options: ["Ich bin glücklich", "Ich bin unzufrieden", "Ich bin müde"],
      correct: 1,
      explanation: "“Zufrieden” means satisfied, and the prefix “un-” makes it negative, just like in English."
    }
  ];
  var Header = ({ activeTab, setActiveTab }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50 transition-all duration-300", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 cursor-pointer group", onClick: () => setActiveTab("hero"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg group-hover:scale-105 transition-transform", children: "S" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl tracking-tight text-gray-900", children: [
          "Stellas",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-light text-gray-500", children: "Deutsch" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex space-x-1", children: [
        { id: "vocab", label: "Wörterbuch", icon: BookOpen },
        { id: "story", label: "Sprachmix", icon: Sparkles },
        { id: "dialogs", label: "Dialoge", icon: MessageCircle },
        { id: "quiz", label: "Quiz", icon: Check },
        { id: "sim", label: "Simulator", icon: RotateCcw }
      ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(item.id),
          className: `flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === item.id ? "bg-black text-white shadow-lg shadow-gray-200 scale-105" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-4 h-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })
          ]
        },
        item.id
      )) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden overflow-x-auto flex space-x-4 px-4 pb-4 scrollbar-hide", children: [
      { id: "vocab", label: "Wörter", icon: BookOpen },
      { id: "story", label: "Story", icon: Sparkles },
      { id: "dialogs", label: "Dialoge", icon: MessageCircle },
      { id: "quiz", label: "Quiz", icon: Check },
      { id: "sim", label: "Sim", icon: RotateCcw }
    ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => setActiveTab(item.id),
        className: `flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${activeTab === item.id ? "bg-black text-white shadow-md" : "bg-gray-50 text-gray-500"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-3 h-3" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })
        ]
      },
      item.id
    )) })
  ] });
  var Hero = ({ onStart }) => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        if (!API_KEY) return;
        setLoading(true);
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "A cinematic, pixar-surrealism style wide shot of a bright, modern, minimalist German clothing store interior. Warm sunlight streaming through large glass windows, pastel colors, very clean, highly detailed, soft shadows, 8k render." }],
              parameters: { sampleCount: 1 }
            })
          });
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setImageUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setLoading(false);
        }
      };
      generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-24 pb-12 min-h-screen flex flex-col items-center justify-center relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 -left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 -right-20 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-32 left-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto px-6 text-center z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wider mb-6 uppercase", children: "Lektion 04: Einkaufen & Rückgabe" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight leading-tight", children: [
          "Returning an item ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600", children: "in German" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed", children: "Learn to return purchases with confidence, talk to shop assistants and stand up for your rights in German stores. A premium course with audio." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full max-w-5xl h-64 md:h-96 rounded-[32px] overflow-hidden shadow-2xl mb-12 relative bg-gray-100 group", children: [
          imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "German Store", className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gray-50 text-gray-400", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" }) : "Store Ambiance Loading..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: onStart,
            className: "group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-gray-900 rounded-full hover:bg-gray-800 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900",
            children: [
              "Start learning",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ]
          }
        )
      ] })
    ] });
  };
  var useTTS = () => {
    const [playing, setPlaying] = (0, import_react4.useState)(null);
    const audioCache = (0, import_react4.useRef)({});
    const play = async (text, id) => {
      if (playing) return;
      if (audioCache.current[text]) {
        const audio = new Audio(URL.createObjectURL(audioCache.current[text]));
        setPlaying(id || text);
        audio.onended = () => setPlaying(null);
        audio.play();
        return;
      }
      if (!API_KEY) {
        console.warn("No API Key");
        return;
      }
      setPlaying(id || text);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            }
          })
        });
        const data = await response.json();
        if (data.candidates && data.candidates[0].content.parts[0].inlineData) {
          const pcmData = Uint8Array.from(atob(data.candidates[0].content.parts[0].inlineData.data), (c) => c.charCodeAt(0)).buffer;
          const wavBuffer = pcmToWav(pcmData);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          audioCache.current[text] = blob;
          const audio = new Audio(URL.createObjectURL(blob));
          audio.onended = () => setPlaying(null);
          audio.play();
        } else {
          setPlaying(null);
        }
      } catch (e) {
        console.error(e);
        setPlaying(null);
      }
    };
    return { play, playing };
  };
  var Vocabulary = () => {
    const { play, playing } = useTTS();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Wortschatz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 max-w-2xl mx-auto", children: "Key words and phrases for talking in a store. Tap a card to hear how it's pronounced." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: VOCABULARY_DATA.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => play(item.de, `vocab-${idx}`),
          className: "group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:-translate-y-2 overflow-hidden",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity", children: playing === `vocab-${idx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5 text-blue-500 animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 text-gray-300" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-400 font-mono", children: item.tr })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-4 border-t border-gray-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 font-medium", children: item.ru }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" })
          ]
        },
        idx
      )) })
    ] });
  };
  var Sprachmix = () => {
    const { play, playing } = useTTS();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-24 pb-20 px-4 md:px-8 max-w-4xl mx-auto min-h-screen", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Sprachmix Story" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Read the story in English. The German words are built into the text. Tap them to hear and remember them." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] p-8 md:p-16 shadow-2xl leading-loose text-lg md:text-xl text-gray-700 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" }),
        SPRACHMIX_TEXT.map((part, idx) => part.type === "de" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => play(part.text, `story-${idx}`),
            className: `px-3 py-1 rounded-lg font-semibold transition-all duration-200 border-b-2 ${playing === `story-${idx}` ? "bg-blue-600 text-white border-blue-800 scale-105" : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"}`,
            children: [
              part.text,
              playing === `story-${idx}` && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "absolute -top-1 -right-1 flex h-3 w-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-blue-400" })
              ] })
            ]
          }
        ) }, idx) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.text }, idx)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-12 flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center space-x-2 text-sm text-gray-400 bg-gray-50 px-4 py-2 rounded-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap the highlighted words to hear them" })
        ] }) })
      ] })
    ] });
  };
  var Dialogs = () => {
    const { play, playing } = useTTS();
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-24 pb-20 px-4 md:px-8 max-w-6xl mx-auto min-h-screen", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col lg:flex-row gap-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lg:w-1/3 space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-8", children: "Situations" }),
        DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveDialog(idx),
            className: `w-full text-left p-6 rounded-2xl transition-all duration-300 border ${activeDialog === idx ? "bg-gray-900 text-white shadow-xl scale-105 border-transparent" : "bg-white text-gray-600 hover:bg-gray-50 border-gray-100"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold tracking-wider uppercase opacity-70", children: dialog.level }),
                activeDialog === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: dialog.title })
            ]
          },
          idx
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:w-2/3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 min-h-[600px] flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 border-b border-gray-100 bg-gray-50/50 backdrop-blur", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-gray-800", children: DIALOGS[activeDialog].title }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 p-6 space-y-6 overflow-y-auto", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${line.speaker === "Kunde" ? "items-end" : "items-start"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center space-x-2 mb-1 opacity-50 text-xs px-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line.speaker }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              onClick: () => play(line.de, `dlg-${activeDialog}-${idx}`),
              className: `max-w-[80%] p-5 rounded-2xl cursor-pointer transition-transform active:scale-95 group relative ${line.speaker === "Kunde" ? "bg-blue-600 text-white rounded-tr-sm" : "bg-gray-100 text-gray-800 rounded-tl-sm"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium leading-snug", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm mt-2 pt-2 border-t ${line.speaker === "Kunde" ? "border-blue-500/30 text-blue-100" : "border-gray-300/30 text-gray-500"}`, children: line.ru }),
                playing === `dlg-${activeDialog}-${idx}` && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-2 -right-2 bg-green-400 w-4 h-4 rounded-full border-2 border-white animate-pulse" })
              ]
            }
          )
        ] }, idx)) })
      ] }) })
    ] }) });
  };
  var Quiz = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [finished, setFinished] = (0, import_react4.useState)(false);
    const handleAnswer = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      const correct = idx === QUIZ_DATA[currentQ].correct;
      setIsCorrect(correct);
      if (correct) setScore(score + 1);
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setFinished(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelected(null);
      setIsCorrect(null);
      setScore(0);
      setFinished(false);
    };
    if (finished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen flex items-center justify-center pt-20 pb-12 px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] shadow-2xl p-12 text-center max-w-lg w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg shadow-green-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-10 h-10 text-white" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-gray-900 mb-2", children: "Great!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-500 mb-8", children: [
          "Your score: ",
          score,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetQuiz, className: "w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-gray-800 transition-colors", children: "Try again" })
      ] }) });
    }
    const qData = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen flex items-center justify-center pt-24 pb-12 px-4 bg-gray-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full max-w-2xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end mb-6 px-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-gray-400 font-medium", children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-2xl font-bold text-gray-900", children: [
          score * 10,
          " XP"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-gray-200 h-2 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "bg-gray-900 h-full transition-all duration-500 ease-out",
          style: { width: `${(currentQ + 1) / QUIZ_DATA.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] shadow-xl p-8 md:p-10 border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-8 leading-relaxed", children: qData.q }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: qData.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleAnswer(idx),
            disabled: selected !== null,
            className: `w-full p-5 rounded-2xl text-left font-medium text-lg transition-all duration-200 border-2 ${selected === null ? "border-gray-100 bg-gray-50 text-gray-700 hover:border-blue-200 hover:bg-blue-50" : selected === idx ? idx === qData.correct ? "border-green-500 bg-green-50 text-green-700" : "border-red-500 bg-red-50 text-red-700" : idx === qData.correct ? "border-green-500 bg-green-50 text-green-700" : "border-gray-100 bg-gray-50 text-gray-400 opacity-50"}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              selected === idx && (idx === qData.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-6 h-6" }))
            ] })
          },
          idx
        )) }),
        selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-6 rounded-2xl ${isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-6 h-6 flex-shrink-0 mt-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold block mb-1", children: isCorrect ? "Correct!" : "Wrong." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "opacity-90 leading-relaxed", children: qData.explanation })
            ] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQuestion,
              className: "mt-6 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2",
              children: [
                currentQ < QUIZ_DATA.length - 1 ? "Next question" : "Finish",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
              ]
            }
          )
        ] })
      ] })
    ] }) });
  };
  var Simulator = () => {
    const { play } = useTTS();
    const products = [
      { id: "shirt", name: "Das Hemd", acc: "das Hemd", nom: "es", obj: "es", img: ShoppingBag },
      { id: "shoes", name: "Die Schuhe", acc: "die Schuhe", nom: "sie", obj: "sie", many: true, img: ShoppingBag },
      { id: "toaster", name: "Der Toaster", acc: "den Toaster", nom: "er", obj: "ihn", img: ShoppingBag }
    ];
    const problems = [
      { id: "small", text: "ist zu klein", de: "ist zu klein", pl: "sind zu klein", end: ["zu klein ist", "zu klein sind"] },
      { id: "broken", text: "ist kaputt", de: "ist defekt", pl: "sind defekt", end: ["defekt ist", "defekt sind"] },
      { id: "ugly", text: "gefällt mir nicht", de: "gefällt mir nicht", pl: "gefallen mir nicht", end: ["mir nicht gefällt", "mir nicht gefallen"] }
    ];
    const solutions = [
      { id: "money", text: "money back", de: "mein Geld zurück" },
      { id: "exchange", text: "exchange", de: "es umtauschen" }
    ];
    const [step, setStep] = (0, import_react4.useState)(0);
    const [selection, setSelection] = (0, import_react4.useState)({ product: null, problem: null, solution: null });
    const [result, setResult] = (0, import_react4.useState)(null);
    const handleSelect = (category, item) => {
      const newSel = { ...selection, [category]: item };
      setSelection(newSel);
      if (category === "product") setStep(1);
      if (category === "problem") setStep(2);
      if (category === "solution") {
        const sentence = `Ich möchte ${newSel.product.acc} zurückgeben, weil ${newSel.product.nom} ${newSel.problem.end[newSel.product.many ? 1 : 0]}. Ich möchte ${newSel.solution.id === "exchange" ? newSel.product.obj + " umtauschen" : newSel.solution.de}.`;
        setResult(sentence);
      }
    };
    const reset = () => {
      setStep(0);
      setSelection({ product: null, problem: null, solution: null });
      setResult(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-24 pb-20 px-4 max-w-5xl mx-auto min-h-screen flex flex-col items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-gray-900 mb-2", children: "Rückgabe-Konstruktor" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Build the right phrase for returning an item, step by step." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-white rounded-[32px] shadow-2xl p-8 md:p-12 min-h-[400px] flex flex-col items-center justify-center relative border border-gray-100", children: !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-2 mb-12", children: [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 w-16 rounded-full transition-colors ${i <= step ? "bg-blue-600" : "bg-gray-200"}` }, i)) }),
        step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full animate-in fade-in slide-in-from-right-8 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-8 text-center", children: "What are you returning?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-6", children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => handleSelect("product", p), className: "flex flex-col items-center p-6 bg-gray-50 rounded-2xl hover:bg-blue-50 hover:border-blue-200 border-2 border-transparent transition-all w-32 md:w-40", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.img, { className: "w-10 h-10 text-gray-700 mb-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold", children: p.name })
          ] }, p.id)) })
        ] }),
        step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full animate-in fade-in slide-in-from-right-8 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-8 text-center", children: "What's the problem?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-4", children: problems.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handleSelect("problem", p), className: "px-8 py-4 bg-gray-50 rounded-xl text-lg font-medium hover:bg-blue-600 hover:text-white transition-all", children: selection.product?.many ? p.pl : p.de }, p.id)) })
        ] }),
        step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full animate-in fade-in slide-in-from-right-8 duration-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-8 text-center", children: "What would you like?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-4", children: solutions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => handleSelect("solution", s), className: "px-8 py-4 bg-gray-50 rounded-xl text-lg font-medium hover:bg-green-600 hover:text-white transition-all", children: [
            s.text,
            " (",
            s.id === "exchange" ? selection.product?.obj + " umtauschen" : s.de,
            ")"
          ] }, s.id)) })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-10 h-10 text-blue-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl text-gray-500 mb-4", children: "Your phrase is ready:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl mb-8 transform transition-transform hover:scale-105 cursor-pointer", onClick: () => play(result), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl md:text-3xl font-medium leading-relaxed", children: [
            '"',
            result,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mt-4 opacity-70", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-6 h-6" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "text-gray-400 hover:text-gray-900 underline", children: "Build another one" })
      ] }) })
    ] });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("hero");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#FAFAFA] min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900", children: [
      activeTab !== "hero" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "transition-opacity duration-500", children: [
        activeTab === "hero" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { onStart: () => setActiveTab("vocab") }),
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, {}),
        activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprachmix, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialogs, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {}),
        activeTab === "sim" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Simulator, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 text-center text-gray-300 border-t border-gray-100 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-light tracking-widest text-sm uppercase", children: "Made in 2025 • Stellas Deutsch" }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
