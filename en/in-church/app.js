/* in-church */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/church.mjs
  var __iconData3 = {
    name: "church",
    size: 24,
    node: [
      ["path", { d: "M10 9h4", key: "u4k05v" }],
      ["path", { d: "M12 7v5", key: "ma6bk" }],
      ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
      [
        "path",
        {
          d: "m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9",
          key: "flvdwo"
        }
      ],
      [
        "path",
        {
          d: "M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14",
          key: "a5i0n2"
        }
      ]
    ]
  };
  __iconData3.node;
  var Church = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData6 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData6.node;
  var CircleX = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData7 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData7.node;
  var Info = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData8 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData8.node;
  var LoaderCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var MessageCircle = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Sparkles = createLucideIcon(__iconData12);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.length;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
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
    const dataView = new Uint8Array(buffer, 44);
    dataView.set(pcmBytes);
    return buffer;
  };
  var VOCABULARY = [
    { de: "der Dom", tr: "dair dohm", ru: "cathedral", type: "word" },
    { de: "die Kerze", tr: "dee KAIR-tsuh", ru: "candle", type: "word" },
    { de: "beten", tr: "BAY-ten", ru: "to pray", type: "word" },
    { de: "die Stille", tr: "dee SHTIL-uh", ru: "silence", type: "word" },
    { de: "der Gottesdienst", tr: "dair GOT-es-deenst", ru: "church service", type: "word" },
    { de: "die Orgel", tr: "dee OR-gel", ru: "organ", type: "word" },
    { de: "das Weihwasser", tr: "dahs VEYE-vahs-ah", ru: "holy water", type: "word" },
    { de: "anzünden", tr: "AHN-tsün-den", ru: "to light", type: "word" },
    { de: "der Altar", tr: "dair ahl-TAR", ru: "altar", type: "word" },
    { de: "heilig", tr: "HEYE-likh", ru: "holy", type: "word" },
    { de: "die Spende", tr: "dee SHPEN-duh", ru: "donation", type: "word" },
    { de: "der Glaube", tr: "dair GLOW-buh", ru: "faith", type: "word" },
    { de: "der Pfarrer", tr: "dair PFAR-ah", ru: "priest (pastor)", type: "word" },
    { de: "die Sünde", tr: "dee ZÜN-duh", ru: "sin", type: "word" },
    { de: "der Turm", tr: "dair toorm", ru: "tower", type: "word" },
    { de: "beichten", tr: "BEYEKH-ten", ru: "to go to confession", type: "word" },
    { de: "das Fenster", tr: "dahs FEN-stah", ru: "window (stained glass)", type: "word" },
    { de: "der Eingang", tr: "dair EYEN-gahng", ru: "entrance", type: "word" },
    { de: "die Bank", tr: "dee bahngk", ru: "pew", type: "word" },
    { de: "Amen", tr: "AH-men", ru: "amen", type: "word" },
    { de: "Darf ich hier fotografieren?", tr: "darf ikh heer foh-toh-grah-FEE-ren", ru: "May I take photos here?", type: "phrase" },
    { de: "Wann beginnt die Messe?", tr: "vahn buh-GINT dee MES-uh", ru: "When does Mass begin?", type: "phrase" },
    { de: "Ich möchte eine Kerze anzünden.", tr: "ikh MÖKH-tuh EYE-nuh KAIR-tsuh AHN-tsün-den", ru: "I'd like to light a candle.", type: "phrase" },
    { de: "Bitte seien Sie leise.", tr: "BIT-uh ZEYE-en zee LEYE-zuh", ru: "Please be quiet.", type: "phrase" },
    { de: "Ist der Eintritt frei?", tr: "ist dair EYEN-trit freye", ru: "Is admission free?", type: "phrase" },
    { de: "Gott segne dich.", tr: "got ZAYG-nuh dikh", ru: "God bless you.", type: "phrase" }
  ];
  var STORY_SEGMENTS = [
    {
      id: 1,
      text: [
        { t: "When I first saw ", l: "ru" },
        { t: "diesen alten Dom", l: "de", audio: "diesen alten Dom" },
        { t: " (this old cathedral), it took my breath away. It looked like a huge ship made of stone, sailing through the clouds. ", l: "ru" },
        { t: "Der Himmel", l: "de", audio: "Der Himmel" },
        { t: " (the sky) was gray, but the golden cross on the spire was shining.", l: "ru" }
      ]
    },
    {
      id: 2,
      text: [
        { t: "I slowly opened ", l: "ru" },
        { t: "die schwere Tür", l: "de", audio: "die schwere Tür" },
        { t: " (the heavy door). Inside there was absolute ", l: "ru" },
        { t: "Stille", l: "de", audio: "Stille" },
        { t: " (silence) that rang in my ears. It smelled of incense and old wood. I felt small but ", l: "ru" },
        { t: "geborgen", l: "de", audio: "geborgen" },
        { t: " (safe and protected).", l: "ru" }
      ]
    },
    {
      id: 3,
      text: [
        { t: "On the left I noticed ", l: "ru" },
        { t: "viele brennende Kerzen", l: "de", audio: "viele brennende Kerzen" },
        { t: " (many burning candles). People walked up, dropped in coins, and whispered ", l: "ru" },
        { t: "ein kurzes Gebet", l: "de", audio: "ein kurzes Gebet" },
        { t: " (a short prayer). I also decided to ", l: "ru" },
        { t: "teilnehmen", l: "de", audio: "teilnehmen" },
        { t: " (take part).", l: "ru" }
      ]
    },
    {
      id: 4,
      text: [
        { t: "Suddenly I heard ", l: "ru" },
        { t: "die Orgel", l: "de", audio: "die Orgel" },
        { t: ". The music filled the whole space, from the cold floor to the high vaults. It was ", l: "ru" },
        { t: "ein magischer Moment", l: "de", audio: "ein magischer Moment" },
        { t: " (a magical moment) that I will never forget.", l: "ru" }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Die Kerze (the candle)",
      lines: [
        { speaker: "Ich", de: "Entschuldigung, wo kann ich Kerzen finden?", ru: "Excuse me, where can I find candles?" },
        { speaker: "Frau", de: "Dort drüben, links neben dem Altar.", ru: "Over there, on the left next to the altar." },
        { speaker: "Ich", de: "Was kostet eine Kerze?", ru: "How much is a candle?" },
        { speaker: "Frau", de: "50 Cent. Bitte werfen Sie das Geld in den Opferstock.", ru: "50 cents. Please put the money in the offering box." }
      ]
    },
    {
      level: "Medium",
      title: "Vor der Messe (before Mass)",
      lines: [
        { speaker: "Tourist", de: "Guten Tag. Ist die Kirche jetzt für Besichtigungen geöffnet?", ru: "Good morning. Is the church open to visitors right now?" },
        { speaker: "Küster", de: "Nein, leider nicht. In zehn Minuten beginnt der Gottesdienst.", ru: "No, I'm afraid not. The service starts in ten minutes." },
        { speaker: "Tourist", de: "Oh, das wusste ich nicht. Darf ich trotzdem kurz reinschauen?", ru: "Oh, I didn't know that. May I still take a quick look inside?" },
        { speaker: "Küster", de: "Wenn Sie beten möchten, ja. Aber bitte keine Fotos.", ru: "If you'd like to pray, yes. But no photos, please." }
      ]
    },
    {
      level: "Advanced",
      title: "Die Geschichte (the history)",
      lines: [
        { speaker: "Guide", de: "Dieser Dom wurde im 13. Jahrhundert erbaut. Achten Sie auf die gotischen Fenster.", ru: "This cathedral was built in the 13th century. Take a look at the Gothic windows." },
        { speaker: "Gast", de: "Es ist unglaublich hell hier. Wurden die Fenster im Krieg zerstört?", ru: "It's incredibly bright in here. Were the windows destroyed in the war?" },
        { speaker: "Guide", de: "Teilweise. Einige sind Originale, aber das große Fenster im Chor ist modern.", ru: "Some of them. A few are originals, but the large window in the choir is modern." },
        { speaker: "Gast", de: "Verstehe. Das symbolisiert wohl die Hoffnung nach der Zerstörung.", ru: "I see. I suppose it symbolizes hope after the destruction." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "You walk into a church and see a bowl of water by the entrance. What is it?",
      options: ["Trinkwasser (drinking water)", "Weihwasser (holy water)", "Regenwasser (rainwater)"],
      correct: 1,
      explanation: "It's **das Weihwasser**. Catholics dip their fingers in it and cross themselves as they enter, as a sign of purification."
    },
    {
      question: "What is a “church service” called in German?",
      options: ["Der Gottesdienst", "Die Gottesarbeit", "Das Gottesspiel"],
      correct: 0,
      explanation: "**Der Gottesdienst** is made up of the words *Gott* (God) and *Dienst* (service)."
    },
    {
      question: "You want to take a picture of the beautiful altar during the service. What do you do?",
      options: ["I take a photo with flash", "I take a photo without flash", "I don't take any photos"],
      correct: 2,
      explanation: "Taking photos during a **Gottesdienst** is forbidden (verboten). It's considered disrespectful to the people praying."
    },
    {
      question: "The word “Beichte” means...",
      options: ["A sermon", "Confession", "A donation"],
      correct: 1,
      explanation: "**Die Beichte** is confession, when a believer admits his or her sins (Sünden) to a priest."
    },
    {
      question: "How do you politely ask “May I sit down here?”",
      options: ["Kann ich sitzen?", "Darf ich mich hier hinsetzen?", "Sitz hier!"],
      correct: 1,
      explanation: "**Darf ich...** (May I...) is the most polite way to ask for permission."
    },
    {
      question: "What is “der Opferstock”?",
      options: ["An offering box", "A priest's staff", "A church candle"],
      correct: 0,
      explanation: "**Opferstock** is an old name for the box where people put donations (Spenden)."
    }
  ];
  var Header = ({ activeTab, setActiveTab }) => {
    const tabs = [
      { id: "vocab", label: "Wortschatz", icon: BookOpen },
      { id: "story", label: "Sprachmix", icon: Sparkles },
      { id: "dialogs", label: "Dialoge", icon: MessageCircle },
      { id: "quiz", label: "Quiz", icon: CircleQuestionMark },
      { id: "feature", label: "Vitrage", icon: Church }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-4 z-50 mx-auto max-w-4xl px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "backdrop-blur-xl bg-white/80 border border-white/20 shadow-2xl shadow-black/5 rounded-[24px] p-2 flex items-center justify-between overflow-x-auto no-scrollbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mr-4 pl-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold font-serif italic", children: "S" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-stone-800 tracking-tight hidden sm:block", children: "Stellas Deutsch" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: tabs.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `relative flex items-center gap-2 px-4 py-3 rounded-[20px] transition-all duration-500 ease-out outline-none
                  ${isActive ? "bg-stone-900 text-white shadow-lg shadow-stone-900/20 scale-100" : "text-stone-500 hover:bg-stone-100 hover:text-stone-900 hover:scale-105"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18, strokeWidth: isActive ? 2.5 : 2 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-sm font-medium ${isActive ? "opacity-100" : "hidden md:block opacity-70"}`, children: tab.label })
            ]
          },
          tab.id
        );
      }) })
    ] }) });
  };
  var Hero = ({ apiKey }) => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const generateImage = async () => {
      if (loading || imageUrl) return;
      setLoading(true);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "Cinematic wide shot inside a majestic gothic cathedral in Germany, sunbeams streaming through stained glass windows, dust particles dancing in the light, peaceful, holy atmosphere, Pixar surrealism style, highly detailed, 8k" }],
              parameters: { sampleCount: 1 }
            })
          }
        );
        const data = await response.json();
        if (data.predictions?.[0]?.bytesBase64Encoded) {
          setImageUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
        }
      } catch (e) {
        console.error("Image Gen Error", e);
      } finally {
        setLoading(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      if (apiKey) generateImage();
    }, [apiKey]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full max-w-5xl mx-auto mt-6 mb-12 px-4 relative group", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative aspect-[21/9] rounded-[32px] overflow-hidden shadow-2xl shadow-amber-900/20 bg-stone-200", children: [
      imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "German Church", className: "w-full h-full object-cover animate-fade-in duration-1000 scale-105 group-hover:scale-100 transition-transform" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-200 to-stone-300", children: [
        loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-stone-400 w-10 h-10 mb-4" }),
        !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-stone-400 font-serif italic", children: "Im Dom" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-8 left-8 right-8 text-white z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium uppercase tracking-wider mb-3 border border-white/10", children: "Thema des Tages" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-serif font-bold tracking-tight mb-2 drop-shadow-lg", children: "In der Kirche" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-white/90 font-light max-w-xl leading-relaxed", children: "Step into the atmosphere of German cathedrals, from the silence of prayer to the grandeur of the organ." })
      ] })
    ] }) });
  };
  var AudioPlayer = ({ text, apiKey, voice = "Kore", label }) => {
    const [playing, setPlaying] = (0, import_react4.useState)(false);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const playAudio = async (e) => {
      e.stopPropagation();
      if (playing) return;
      setLoading(true);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
              }
            })
          }
        );
        const data = await response.json();
        const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inlineData) {
          const binaryString = atob(inlineData.data);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes, 24e3);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          setPlaying(true);
          audio.onended = () => {
            setPlaying(false);
            URL.revokeObjectURL(url);
          };
          await audio.play();
        }
      } catch (err) {
        console.error("TTS Error", err);
        setPlaying(false);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: playAudio,
        disabled: loading || playing,
        className: `group flex items-center gap-2 transition-all ${loading ? "opacity-50" : "opacity-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `
        w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
        ${playing ? "bg-amber-500 text-white scale-110 shadow-amber-500/50 shadow-lg" : "bg-stone-100 text-stone-600 group-hover:bg-amber-100 group-hover:text-amber-700"}
      `, children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 14, className: "animate-spin" }) : playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, fill: "currentColor" }) }),
          label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-medium text-stone-400 group-hover:text-stone-600 transition-colors", children: label })
        ]
      }
    );
  };
  var VocabularyView = ({ apiKey }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pb-20 max-w-6xl mx-auto", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group relative bg-white rounded-[24px] p-6 shadow-sm border border-stone-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: item.de, apiKey }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${item.type === "phrase" ? "bg-indigo-50 text-indigo-700" : "bg-stone-100 text-stone-500"}`, children: item.type === "phrase" ? "Phrase" : "Word" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-stone-800 mb-1 group-hover:text-amber-700 transition-colors", children: item.de }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-serif italic text-stone-400 mb-4 border-b border-stone-100 pb-2", children: item.tr }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-600 font-medium", children: item.ru })
    ] }, idx)) });
  };
  var SprachmixView = ({ apiKey }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto px-6 pb-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-stone-200/50 border border-stone-50 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-300" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-amber-500" }),
        "My visit to the cathedral"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 font-serif text-lg md:text-xl leading-relaxed text-stone-700", children: STORY_SEGMENTS.map((seg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "first-letter:text-5xl first-letter:font-bold first-letter:text-amber-600 first-letter:float-left first-letter:mr-3", children: seg.text.map((part, i) => part.l === "de" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-center align-baseline mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-amber-50 text-amber-900 px-2 py-0.5 rounded-lg border-b-2 border-amber-200 font-sans font-medium hover:bg-amber-100 transition-colors cursor-pointer group flex items-center gap-1.5", onClick: (e) => e.stopPropagation(), children: [
        part.t,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "opacity-50 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: part.audio, apiKey }) })
      ] }) }, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.t }, i)) }, seg.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 flex items-center justify-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-stone-200 w-24" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-4 text-stone-300 font-serif italic", children: "Ende der Geschichte" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-stone-200 w-24" })
      ] })
    ] }) });
  };
  var DialogsView = ({ apiKey }) => {
    const [activeLevel, setActiveLevel] = (0, import_react4.useState)(0);
    const currentDialog = DIALOGS[activeLevel];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto px-4 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4 mb-10", children: DIALOGS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveLevel(i),
          className: `px-6 py-3 rounded-full text-sm font-bold transition-all ${activeLevel === i ? "bg-stone-900 text-white shadow-lg" : "bg-white text-stone-500 hover:bg-stone-50"}`,
          children: d.level
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden shadow-2xl shadow-stone-200/50 border border-stone-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-50 p-6 border-b border-stone-100 flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-stone-800", children: currentDialog.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-stone-500 text-sm", children: [
              "Level: ",
              currentDialog.level
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: currentDialog.lines.map((l) => `${l.speaker} sagt: ${l.de}`).join(". "), apiKey, voice: "Fenrir", label: "Whole dialog" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 md:p-10 space-y-8", children: currentDialog.lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast" ? "flex-row-reverse" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold shadow-inner ${line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast" ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700"}`, children: line.speaker.substring(0, 2) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col max-w-[80%] ${line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast" ? "items-end" : "items-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-5 rounded-2xl relative group transition-all ${line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast" ? "bg-indigo-50 rounded-tr-none text-right hover:bg-indigo-100" : "bg-stone-50 rounded-tl-none text-left hover:bg-stone-100"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-medium text-stone-900 text-lg mb-1 flex items-center gap-2 justify-between", children: [
              line.speaker !== "Ich" && line.speaker !== "Tourist" && line.speaker !== "Gast" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: line.de, apiKey }),
              line.de,
              (line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: line.de, apiKey })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-stone-400 text-sm italic ${line.speaker === "Ich" || line.speaker === "Tourist" || line.speaker === "Gast" ? "text-right" : "text-left"}`, children: line.ru })
          ] }) })
        ] }, idx)) })
      ] })
    ] });
  };
  var QuizView = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)({});
    const handleAnswer = (qIndex, optionIndex) => {
      if (answers[qIndex] !== void 0) return;
      setAnswers({ ...answers, [qIndex]: optionIndex });
      setShowExplanation({ ...showExplanation, [qIndex]: true });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto px-4 pb-20 space-y-8", children: QUIZ_DATA.map((q, idx) => {
      const isAnswered = answers[idx] !== void 0;
      const isCorrect = answers[idx] === q.correct;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[24px] p-8 shadow-lg shadow-stone-200/40 border border-stone-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-stone-800 mb-6 flex gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-amber-500 font-serif italic", children: [
            "0",
            idx + 1,
            "."
          ] }),
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
          let stateClass = "bg-stone-50 border-stone-100 text-stone-600 hover:bg-stone-100";
          if (isAnswered) {
            if (optIdx === q.correct) stateClass = "bg-green-50 border-green-200 text-green-800";
            else if (optIdx === answers[idx]) stateClass = "bg-red-50 border-red-200 text-red-800";
            else stateClass = "opacity-50 grayscale";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleAnswer(idx, optIdx),
              disabled: isAnswered,
              className: `w-full text-left p-4 rounded-xl border-2 transition-all duration-300 flex justify-between items-center ${stateClass}`,
              children: [
                opt,
                isAnswered && optIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 20, className: "text-green-600" }),
                isAnswered && optIdx === answers[idx] && optIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 20, className: "text-red-600" })
              ]
            },
            optIdx
          );
        }) }),
        showExplanation[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-amber-600 mt-1 flex-shrink-0", size: 18 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-900 text-sm leading-relaxed", children: q.explanation })
        ] }) })
      ] }, idx);
    }) });
  };
  var FeatureView = ({ apiKey }) => {
    const sentences = [
      {
        id: 1,
        target: ["Im", "Dom", "brennen", "viele", "Kerzen"],
        translation: "In the cathedral, many candles are burning",
        scramble: ["viele", "Kerzen", "Dom", "Im", "brennen"]
      },
      {
        id: 2,
        target: ["Die", "alten", "Fenster", "sind", "bunt"],
        translation: "The old windows are colorful",
        scramble: ["Fenster", "bunt", "sind", "Die", "alten"]
      }
    ];
    const [level, setLevel] = (0, import_react4.useState)(0);
    const [currentPool, setCurrentPool] = (0, import_react4.useState)([]);
    const [builtSentence, setBuiltSentence] = (0, import_react4.useState)([]);
    const [success, setSuccess] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      setCurrentPool(sentences[level].scramble.map((word, i) => ({ id: i, text: word })));
      setBuiltSentence([]);
      setSuccess(false);
    }, [level]);
    const handleWordClick = (word) => {
      setBuiltSentence([...builtSentence, word]);
      setCurrentPool(currentPool.filter((w) => w.id !== word.id));
    };
    const handleBuiltClick = (word) => {
      setCurrentPool([...currentPool, word]);
      setBuiltSentence(builtSentence.filter((w) => w.id !== word.id));
    };
    const checkResult = () => {
      const currentString = builtSentence.map((w) => w.text).join(" ");
      const targetString = sentences[level].target.join(" ");
      if (currentString === targetString) {
        setSuccess(true);
      } else {
        alert("Try again! Word order matters.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto px-6 pb-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-900 rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden text-center min-h-[500px] flex flex-col items-center justify-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_#d97706_0%,_transparent_50%)]" }) }),
      !success ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-amber-100 font-serif text-2xl mb-2 relative z-10", children: "Restaurierung (restoration)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-400 mb-8 relative z-10", children: "Put the stained glass back together by placing the word fragments in the right order." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-stone-500 mb-8 text-sm italic relative z-10", children: [
          '"',
          sentences[level].translation,
          '"'
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full min-h-[80px] bg-stone-800/50 rounded-2xl border-2 border-dashed border-stone-700 flex flex-wrap items-center justify-center gap-2 p-4 mb-8 relative z-10 transition-all", children: [
          builtSentence.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-stone-600 text-sm", children: "Tap the words below..." }),
          builtSentence.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handleBuiltClick(word), className: "bg-amber-500/20 text-amber-200 border border-amber-500/50 px-4 py-2 rounded-lg backdrop-blur-md animate-fade-in hover:bg-red-500/20 hover:border-red-500 transition-colors", children: word.text }, word.id))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3 relative z-10 mb-8", children: currentPool.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleWordClick(word),
            className: "bg-white/10 text-white border border-white/20 px-4 py-3 rounded-lg hover:bg-white/20 hover:scale-105 transition-all shadow-lg backdrop-blur-sm",
            children: word.text
          },
          word.id
        )) }),
        builtSentence.length === sentences[level].scramble.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: checkResult, className: "relative z-10 bg-amber-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:scale-105 transition-all", children: "Check the window" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 animate-fade-in flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(245,158,11,0.5)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-white w-12 h-12" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-serif font-bold text-white mb-4", children: "Wunderbar!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-300 mb-8", children: "Light is shining through the window again." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: sentences[level].target.join(" "), apiKey, label: "Listen" }) }),
        level < sentences.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => setLevel(level + 1), className: "flex items-center gap-2 text-amber-400 hover:text-amber-300 font-bold uppercase tracking-wider", children: [
          "Next window ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => setLevel(0), className: "flex items-center gap-2 text-stone-500 hover:text-white font-bold uppercase tracking-wider", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
          " Start over"
        ] })
      ] })
    ] }) });
  };
  var Footer = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "py-12 text-center text-stone-400 border-t border-stone-200 bg-stone-50 mt-auto", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-stone-300 rounded-full flex items-center justify-center text-white font-serif text-xs italic", children: "S" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-serif italic text-stone-500", children: "Stellas Deutsch" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs uppercase tracking-widest opacity-60", children: "Made in 2025" })
  ] });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const apiKey = API_KEY;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-amber-200 selection:text-amber-900 flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "flex-grow pt-6 animate-fade-in", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { apiKey }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularyView, { apiKey })
        ] }),
        activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixView, { apiKey }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsView, { apiKey }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizView, {}),
        activeTab === "feature" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureView, { apiKey })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @import url('../app-kit/fonts/3450de8d27.css');
        
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, .font-serif { font-family: 'Playfair Display', serif; }
        
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
