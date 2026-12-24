/* emergency-call */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData4 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData4.node;
  var CircleQuestionMark = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Layers = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/repeat.mjs
  var __iconData8 = {
    name: "repeat",
    size: 24,
    node: [
      ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
      ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
      ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
      ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
    ]
  };
  __iconData8.node;
  var Repeat = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Stethoscope = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/thumbs-down.mjs
  var __iconData11 = {
    name: "thumbs-down",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88",
          key: "nqahsp"
        }
      ],
      ["path", { d: "M17 14V2", key: "8ymqnk" }]
    ]
  };
  __iconData11.node;
  var ThumbsDown = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/thumbs-up.mjs
  var __iconData12 = {
    name: "thumbs-up",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88",
          key: "txridt"
        }
      ],
      ["path", { d: "M7 10v12", key: "1qc93n" }]
    ]
  };
  __iconData12.node;
  var ThumbsUp = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData13 = {
    name: "triangle-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
          key: "wmoenq"
        }
      ],
      ["path", { d: "M12 9v4", key: "juzpu7" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["alert-triangle", "triangle-alert"]
  };
  __iconData13.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Volume2 = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData15 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData15.node;
  var X = createLucideIcon(__iconData15);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var FALLBACK_IMAGE = "img/d268454c6a.webp";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.byteLength);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.byteLength, true);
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
    view.setUint32(40, pcmData.byteLength, true);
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
  var VOCABULARY_GROUPS = [
    {
      title: "Существительные (Nomen)",
      items: [
        { de: "der Notruf", ru: "экстренный вызов", tr: "дЭр нОт-руф" },
        { de: "der Krankenwagen", ru: "машина скорой помощи", tr: "дЭр крАнкэн-вАгэн" },
        { de: "der Unfall", ru: "несчастный случай/ДТП", tr: "дЭр Ун-фаль" },
        { de: "der Herzinfarkt", ru: "инфаркт", tr: "дЭр хЭрц-ин-фАркт" },
        { de: "die Vergiftung", ru: "отравление", tr: "ди фэр-гИф-тунг" },
        { de: "der Notarzt", ru: "врач скорой помощи", tr: "дЭр нОт-арцт" },
        { de: "die Adresse", ru: "адрес", tr: "ди ад-рЭ-сэ" },
        { de: "die Wunde", ru: "рана", tr: "ди вУн-дэ" },
        { de: "der Schlaganfall", ru: "инсульт", tr: "дЭр шлАг-ан-фаль" },
        { de: "die Notaufnahme", ru: "приемный покой", tr: "ди нОт-ауф-нА-мэ" },
        { de: "die Verbrennung", ru: "ожог", tr: "ди фэр-брЭн-унг" },
        { de: "der Schock", ru: "шок", tr: "дЭр шОк" }
      ]
    },
    {
      title: "Глаголы и Состояния (Verben & Zustände)",
      items: [
        { de: "verletzt", ru: "раненый/пострадавший", tr: "фэр-лЭцт" },
        { de: "bewusstlos", ru: "без сознания", tr: "бэ-вУст-лёс" },
        { de: "atmen", ru: "дышать", tr: "Ат-мэн" },
        { de: "bluten", ru: "кровоточить", tr: "блЮ-тэн" },
        { de: "starke Schmerzen", ru: "сильные боли", tr: "штАр-кэ шмЭр-цэн" },
        { de: "Hilfe leisten", ru: "оказывать помощь", tr: "хИль-фэ лЯйс-тэн" },
        { de: "stürzen", ru: "падать", tr: "штЮр-цэн" },
        { de: "ersticken", ru: "задыхаться", tr: "эр-штИ-кэн" }
      ]
    },
    {
      title: "Полезные фразы (Nützliche Sätze)",
      items: [
        { de: "Rufen Sie einen Krankenwagen!", ru: "Вызовите скорую!", tr: "рУ-фэн зи Ай-нэн крАнкэн-вАгэн" },
        { de: "Er atmet nicht.", ru: "Он не дышит.", tr: "Эр Ат-мэт нИхьт" },
        { de: "Es ist ein Notfall.", ru: "Это чрезвычайный случай.", tr: "эс ист айн нОт-фаль" },
        { de: "Kommen Sie schnell!", ru: "Приезжайте быстро!", tr: "кО-мэн зи шнЭль" },
        { de: "Wo ist der Unfall passiert?", ru: "Где произошла авария?", tr: "вО ист дЭр Ун-фаль па-сИрт" },
        { de: "Bleiben Sie ruhig.", ru: "Сохраняйте спокойствие.", tr: "блЯй-бэн зи рУ-ихь" },
        { de: "Ich brauche Hilfe.", ru: "Мне нужна помощь.", tr: "Ихь брАу-хэ хИль-фэ" },
        { de: "Sind Sie verletzt?", ru: "Вы ранены?", tr: "зинд зи фэр-лЭцт" },
        { de: "Er hat das Bewusstsein verloren.", ru: "Он потерял сознание.", tr: "Эр хат дас бэ-вУст-зайн фэр-лО-рэн" },
        { de: "Legen Sie nicht auf.", ru: "Не вешайте трубку.", tr: "лЕ-гэн зи нИхьт Ауф" },
        { de: "Mein Herz tut weh.", ru: "У меня болит сердце.", tr: "мАйн хЭрц тут вЭ" },
        { de: "Gibt es Verletzte?", ru: "Есть пострадавшие?", tr: "гИбт эс фэр-лЭц-тэ" },
        { de: "Wir kommen sofort.", ru: "Мы сейчас приедем.", tr: "вИр кО-мэн зо-фОрт" },
        { de: "Er blutet stark.", ru: "У него сильное кровотечение.", tr: "Эр блЮ-тэт штАрк" },
        { de: "Ich kenne die Adresse nicht.", ru: "Я не знаю адрес.", tr: "Ихь кЭ-нэ ди ад-рЭ-сэ нИхьт" }
      ]
    }
  ];
  var SPRACHMIX_STORY = [
    {
      text: "Вчера вечером я сидела дома, когда внезапно услышала громкий звук. Я выбежала на улицу и увидела, что произошел",
      insert: "der Unfall",
      after: ". На перекрестке столкнулись две машины."
    },
    {
      text: "Один из водителей был",
      insert: "bewusstlos",
      after: ", и у него на голове была видна кровь."
    },
    {
      text: "Я сразу поняла, что ситуация серьезная, и мне нужно",
      insert: "Hilfe leisten",
      after: "."
    },
    {
      text: "Я достала телефон, набрала 112 и сказала: 'Hier ist ein Unfall, bitte schicken Sie",
      insert: "einen Krankenwagen",
      after: "!'"
    },
    {
      text: "Оператор спросил меня, есть ли",
      insert: "Verletzte",
      after: " и дышит ли пострадавший."
    },
    {
      text: "К счастью, через 5 минут прибыл",
      insert: "der Notarzt",
      after: "."
    },
    {
      text: "Они быстро осмотрели пациента и сказали, что его жизни ничего не угрожает, но ему нужно в",
      insert: "die Notaufnahme",
      after: "."
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Вызов скорой (Базовый)",
      lines: [
        { speaker: "Operator", de: "Notruf 112. Wo ist der Notfall?", ru: "Служба 112. Где происходит ЧС?" },
        { speaker: "Caller", de: "Hallo. Ich bin in der Berliner Straße 10.", ru: "Здравствуйте. Я на Берлинер штрассе 10." },
        { speaker: "Operator", de: "Wie heißen Sie?", ru: "Как вас зовут?" },
        { speaker: "Caller", de: "Ich heiße Max Müller.", ru: "Меня зовут Макс Мюллер." },
        { speaker: "Operator", de: "Was ist genau passiert?", ru: "Что именно случилось?" },
        { speaker: "Caller", de: "Mein Vater ist im Bad gestürzt. Er blutet am Kopf.", ru: "Мой отец упал в ванной. У него кровь на голове." },
        { speaker: "Operator", de: "Ist er ansprechbar?", ru: "Он реагирует на речь?" },
        { speaker: "Caller", de: "Ja, aber er ist sehr verwirrt.", ru: "Да, но он очень растерян." },
        { speaker: "Operator", de: "Okay, der Krankenwagen kommt sofort. Bleiben Sie bei ihm.", ru: "Хорошо, скорая выезжает немедленно. Оставайтесь с ним." }
      ]
    },
    {
      level: "Intermediate",
      title: "Боль в груди (Средний)",
      lines: [
        { speaker: "Operator", de: "Rettungsleitstelle. Was ist passiert?", ru: "Диспетчерская спасательной службы. Что случилось?" },
        { speaker: "Caller", de: "Hilfe! Mein Mann hat plötzlich starke Schmerzen in der Brust.", ru: "Помогите! У моего мужа внезапно появились сильные боли в груди." },
        { speaker: "Operator", de: "Ganz ruhig. Atmet er noch?", ru: "Спокойно. Он еще дышит?" },
        { speaker: "Caller", de: "Ja, aber er atmet sehr schwer und schwitzt stark.", ru: "Да, но он очень тяжело дышит и сильно потеет." },
        { speaker: "Operator", de: "Hat er Vorerkrankungen? Nimmt er Herzmedikamente?", ru: "У него есть хронические заболевания? Он принимает сердечные лекарства?" },
        { speaker: "Caller", de: "Ja, er hat Bluthochdruck. Aber er hat seine Tabletten heute genommen.", ru: "Да, у него высокое давление. Но он сегодня принял свои таблетки." },
        { speaker: "Operator", de: "Ist er bei Bewusstsein?", ru: "Он в сознании?" },
        { speaker: "Caller", de: "Gerade so. Er sagt, ihm ist übel.", ru: "С трудом. Он говорит, что его тошнит." },
        { speaker: "Operator", de: "Legen Sie ihn hin und lagern Sie den Oberkörper hoch. Der Notarzt ist unterwegs.", ru: "Положите его, приподняв верхнюю часть тела. Врач уже в пути." },
        { speaker: "Caller", de: "Bitte beeilen Sie sich!", ru: "Пожалуйста, поторопитесь!" }
      ]
    },
    {
      level: "Advanced",
      title: "Авария на дороге (Сложный)",
      lines: [
        { speaker: "Caller", de: "Hier ist ein schwerer Verkehrsunfall passiert!", ru: "Здесь произошло серьезное ДТП!" },
        { speaker: "Operator", de: "Geben Sie mir bitte Ihren genauen Standort und Ihren Namen.", ru: "Назовите, пожалуйста, ваше точное местоположение и имя." },
        { speaker: "Caller", de: "Mein Name ist Schmidt. Ich bin auf der A5, Fahrtrichtung Frankfurt, Kilometer 120.", ru: "Моя фамилия Шмидт. Я на А5, направление Франкфурт, 120-й километр." },
        { speaker: "Operator", de: "Wie viele Fahrzeuge sind beteiligt?", ru: "Сколько транспортных средств участвует?" },
        { speaker: "Caller", de: "Ein LKW und zwei PKW. Ein Auto hat sich überschlagen.", ru: "Один грузовик и два легковых автомобиля. Одна машина перевернулась." },
        { speaker: "Operator", de: "Gibt es Verletzte oder eingeklemmte Personen?", ru: "Есть ли раненые или зажатые люди?" },
        { speaker: "Caller", de: "Ja, im blauen Auto ist eine Frau bewusstlos. Die Tür klemmt.", ru: "Да, в синей машине женщина без сознания. Дверь заклинило." },
        { speaker: "Operator", de: "Rauchen die Fahrzeuge oder läuft Benzin aus?", ru: "Идет ли дым от машин или вытекает бензин?" },
        { speaker: "Caller", de: "Ich rieche Benzin, aber ich sehe kein Feuer.", ru: "Я чувствую запах бензина, но огня не вижу." },
        { speaker: "Operator", de: "Okay, Herr Schmidt. Warnen Sie den nachfolgenden Verkehr, aber bringen Sie sich nicht in Gefahr.", ru: "Хорошо, господин Шмидт. Предупредите машины, которые едут следом, но не подвергайте себя опасности." },
        { speaker: "Operator", de: "Feuerwehr, Polizei und zwei Notarztwagen sind alarmiert. Bleiben Sie am Telefon.", ru: "Пожарные, полиция и две машины скорой помощи оповещены. Оставайтесь на линии." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Как сказать оператору 'Он не дышит'?",
      options: ["Er atmet nicht", "Er nicht atmet", "Er atmet kein"],
      correct: 0,
      explanation: "В простом повествовательном предложении глагол (atmet) стоит на 2-м месте, а отрицание 'nicht' идет после или в конце."
    },
    {
      question: "Выберите правильную форму: 'Ich ___ einen Krankenwagen.' (Я вызываю)",
      options: ["rufe", "ruft", "rufen"],
      correct: 0,
      explanation: "Спряжение глагола 'rufen' для 'Ich' (я) – окончание -e (ich rufe)."
    },
    {
      question: "Что означает 'Er ist bewusstlos'?",
      options: ["Он пьян", "Он без сознания", "Он ранен"],
      correct: 1,
      explanation: "'Bewusstsein' – это сознание. Суффикс '-los' означает отсутствие чего-либо."
    },
    {
      question: "Где стоит глагол в повелительном наклонении 'Rufen Sie...'?",
      options: ["На втором месте", "На первом месте", "В конце"],
      correct: 1,
      explanation: "В вежливой форме Императива (Sie) глагол всегда стоит на ПЕРВОМ месте: Rufen Sie!"
    },
    {
      question: "Какой предлог используется: 'Ich habe Schmerzen ___ der Brust'?",
      options: ["an", "in", "auf"],
      correct: 1,
      explanation: "Боль ВНУТРИ части тела – предлог 'in' + Dativ (где?). Brust (ж.р.) -> in der Brust."
    },
    {
      question: "Выберите верный артикль: '___ Unfall' (мужской род, Nominativ)",
      options: ["Die", "Das", "Der"],
      correct: 2,
      explanation: "Unfall – мужского рода (der). Это слово с основой der Fall, а род у сложных слов берётся от последней части."
    }
  ];
  var ALL_FLASHCARDS = VOCABULARY_GROUPS.flatMap((group) => group.items);
  var App = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocabulary");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react4.useState)(false);
    const audioCache = (0, import_react4.useRef)(/* @__PURE__ */ new Map());
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          setIsLoading(true);
          const prompt = "Pixar style 3d render, cute ambulance car in a german city street, soft warm lighting, rounded shapes, friendly atmosphere, highly detailed, 8k resolution, surrealism touch";
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (!response.ok) throw new Error("Image gen failed");
          const data = await response.json();
          const b64 = data.predictions?.[0]?.bytesBase64Encoded;
          if (b64) setHeroImage(`data:image/png;base64,${b64}`);
        } catch (e) {
          console.error("Hero generation failed, using fallback", e);
          setHeroImage(FALLBACK_IMAGE);
        } finally {
          setIsLoading(false);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text) => {
      if (isPlaying) return;
      if (audioCache.current.has(text)) {
        const audio = new Audio(audioCache.current.get(text));
        setIsPlaying(true);
        audio.onended = () => setIsPlaying(false);
        audio.play();
        return;
      }
      try {
        setIsPlaying(true);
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
        if (!response.ok) throw new Error("TTS failed");
        const data = await response.json();
        const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes.buffer);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          audioCache.current.set(text, url);
          const audio = new Audio(url);
          audio.onended = () => setIsPlaying(false);
          audio.play();
        } else {
          setIsPlaying(false);
        }
      } catch (e) {
        console.error(e);
        setIsPlaying(false);
      }
    };
    const NavItem = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveSection(id);
          setMobileMenuOpen(false);
        },
        className: `flex items-center space-x-2 px-4 py-3 rounded-2xl transition-all duration-300 w-full md:w-auto
        ${activeSection === id ? "bg-red-500 text-white shadow-lg shadow-red-200 scale-105" : "text-slate-500 hover:bg-slate-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-red-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl font-bold tracking-tight text-slate-900", children: [
            "Stellas",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-500", children: "Deutsch" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "hidden md:flex space-x-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Словарь" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: Layers, label: "История" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Диалоги" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: CircleQuestionMark, label: "Тест" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "flashcards", icon: Repeat, label: "Карточки" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setMobileMenuOpen(!mobileMenuOpen),
            className: "md:hidden p-2 text-slate-600 rounded-lg hover:bg-slate-100",
            children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
          }
        )
      ] }) }),
      mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 z-40 bg-white pt-20 px-4 space-y-2 md:hidden animate-fade-in-down", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Словарь" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: Layers, label: "История" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: CircleQuestionMark, label: "Тест" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "flashcards", icon: Repeat, label: "Карточки" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "pt-24 pb-20 px-4 max-w-5xl mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-12 relative overflow-hidden rounded-[32px] bg-white shadow-xl shadow-slate-200/50 border border-white/50 aspect-[2/1] md:aspect-[3/1] flex items-center justify-center group", children: isLoading && !heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 font-medium", children: "Генерация Pixar-style обложки..." }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-4xl font-bold mb-2", children: "Экстренная помощь" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 max-w-lg", children: "Изучи лексику, необходимую для спасения жизни в немецкоязычных странах." })
          ] }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
          activeSection === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: VOCABULARY_GROUPS.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 flex items-center pl-2 border-l-4 border-red-500", children: group.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => playTTS(item.de),
                className: "bg-white p-6 rounded-[24px] shadow-sm hover:shadow-md border border-slate-100 transition-all cursor-pointer hover:scale-[1.02] group",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold px-2 py-1 rounded-full bg-slate-100 text-slate-500", children: "DE" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-300 group-hover:text-red-500 transition-colors" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-1", children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-sm font-mono mb-2", children: item.tr }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 border-t border-slate-50 pt-2 mt-2", children: item.ru })
                ]
              },
              idx
            )) })
          ] }, gIdx)) }),
          activeSection === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-lg shadow-slate-200/50 border border-slate-100 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 flex items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "mr-3 text-red-500" }),
              "История: Несчастный случай"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-600", children: SPRACHMIX_STORY.map((para, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "bg-slate-50 p-6 rounded-2xl border border-slate-100", children: [
              para.text,
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => playTTS(para.insert),
                  className: "mx-1.5 inline-flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-full font-bold hover:bg-red-200 transition-colors shadow-sm",
                  children: [
                    para.insert,
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "ml-1 opacity-50" })
                  ]
                }
              ),
              para.after
            ] }, idx)) })
          ] }),
          activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 max-w-3xl mx-auto", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden shadow-lg shadow-slate-200/50 border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-700", children: dialog.title }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-3 py-1 rounded-full text-xs font-bold 
                      ${dialog.level === "Basic" ? "bg-green-100 text-green-600" : dialog.level === "Intermediate" ? "bg-yellow-100 text-yellow-600" : "bg-red-100 text-red-600"}`, children: dialog.level })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${line.speaker === "Caller" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `max-w-[85%] p-4 rounded-2xl cursor-pointer transition-transform hover:scale-[1.01]
                            ${line.speaker === "Caller" ? "bg-blue-500 text-white rounded-br-none shadow-md shadow-blue-200" : "bg-slate-100 text-slate-800 rounded-bl-none"}`,
                onClick: () => playTTS(line.de),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold mb-1 text-lg leading-snug", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${line.speaker === "Caller" ? "text-blue-100" : "text-slate-500"}`, children: line.ru })
                ]
              }
            ) }, lIdx)) })
          ] }, idx)) }),
          activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizComponent, {}),
          activeSection === "flashcards" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardsComponent, { playTTS })
        ] })
      ] }),
      isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg shadow-red-200 flex items-center space-x-2 animate-bounce z-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18, className: "animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-bold", children: "Воспроизведение..." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-fade-in-down { animation: fadeIn 0.3s ease-out forwards; }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      ` })
    ] });
  };
  var QuizComponent = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      setShowExplanation(true);
      if (idx === QUIZ_DATA[currentQ].correct) setScore((s) => s + 1);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setShowExplanation(false);
      }
    };
    const question = QUIZ_DATA[currentQ];
    const isCorrect = selected === question.correct;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white rounded-[32px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Тест на знание" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-slate-400 font-mono", children: [
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-slate-800 mb-6", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: selected !== null,
            className: `w-full text-left p-4 rounded-xl transition-all font-medium flex justify-between items-center
                ${selected === null ? "bg-slate-50 hover:bg-slate-100 text-slate-700" : idx === question.correct ? "bg-green-100 text-green-800 ring-2 ring-green-500" : selected === idx ? "bg-red-50 text-red-800 ring-2 ring-red-500" : "bg-slate-50 text-slate-400 opacity-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              selected !== null && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 20 }),
              selected === idx && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 })
            ]
          },
          idx
        )) })
      ] }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-50 p-6 rounded-2xl mb-6 animate-fade-in border border-blue-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start space-x-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "text-blue-500 shrink-0 mt-1", size: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-blue-800 mb-1", children: isCorrect ? "Верно!" : "Ошибка!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-700", children: question.explanation })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: nextQ,
          disabled: !showExplanation || currentQ === QUIZ_DATA.length - 1,
          className: "bg-slate-900 text-white px-6 py-3 rounded-full font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-all flex items-center",
          children: [
            currentQ === QUIZ_DATA.length - 1 ? "Финиш" : "Далее",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18, className: "ml-2" })
          ]
        }
      ) })
    ] });
  };
  var FlashcardsComponent = ({ playTTS }) => {
    const [currentIndex, setCurrentIndex] = (0, import_react4.useState)(0);
    const [isFlipped, setIsFlipped] = (0, import_react4.useState)(false);
    const [shuffledCards, setShuffledCards] = (0, import_react4.useState)([]);
    (0, import_react4.useEffect)(() => {
      setShuffledCards([...ALL_FLASHCARDS].sort(() => Math.random() - 0.5));
    }, []);
    const handleFlip = () => {
      setIsFlipped(!isFlipped);
      if (!isFlipped) {
      }
    };
    const handleNext = () => {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
      }, 200);
    };
    const handlePrev = () => {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => prev === 0 ? shuffledCards.length - 1 : prev - 1);
      }, 200);
    };
    if (shuffledCards.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Загрузка карточек..." });
    const currentCard = shuffledCards[currentIndex];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto perspective-1000 h-[500px] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Карточки" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-slate-400 font-mono", children: [
          currentIndex + 1,
          " / ",
          shuffledCards.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "relative flex-1 cursor-pointer group",
          onClick: handleFlip,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative w-full h-full duration-500 transform-style-3d transition-all ${isFlipped ? "rotate-y-180" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 backface-hidden bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center p-8 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 text-sm font-bold uppercase tracking-wider mb-4", children: "Deutsch" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold text-slate-800 mb-6", children: currentCard.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(currentCard.de);
                  },
                  className: "p-4 bg-slate-100 rounded-full text-slate-600 hover:bg-red-500 hover:text-white transition-all shadow-sm",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 24 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "absolute bottom-8 text-slate-400 text-sm animate-pulse", children: "Нажмите, чтобы перевернуть" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 rounded-[32px] shadow-xl shadow-slate-800/50 border border-slate-700 flex flex-col items-center justify-center p-8 text-center text-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-500 text-sm font-bold uppercase tracking-wider mb-4", children: "Русский" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: currentCard.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 font-mono mb-6 text-lg", children: currentCard.tr }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex space-x-4 mt-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      handleNext();
                    },
                    className: "px-6 py-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500 hover:text-white border border-red-500/50 transition-all font-bold flex items-center",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { size: 18, className: "mr-2" }),
                      " Учить"
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      handleNext();
                    },
                    className: "px-6 py-2 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500 hover:text-white border border-green-500/50 transition-all font-bold flex items-center",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { size: 18, className: "mr-2" }),
                      " Знаю"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center mt-8 space-x-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handlePrev, className: "p-3 rounded-full bg-white shadow-md text-slate-400 hover:text-slate-800 transition-all", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handleNext, className: "p-3 rounded-full bg-white shadow-md text-slate-400 hover:text-slate-800 transition-all", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 }) })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
