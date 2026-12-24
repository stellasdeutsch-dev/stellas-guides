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
      title: "Nouns (Nomen)",
      items: [
        { de: "der Notruf", ru: "emergency call", tr: "dair NOHT-roof" },
        { de: "der Krankenwagen", ru: "ambulance", tr: "dair KRAHN-ken-vah-gen" },
        { de: "der Unfall", ru: "accident", tr: "dair OON-fahl" },
        { de: "der Herzinfarkt", ru: "heart attack", tr: "dair HAIRTS-in-farkt" },
        { de: "die Vergiftung", ru: "poisoning", tr: "dee fair-GIF-toong" },
        { de: "der Notarzt", ru: "emergency doctor", tr: "dair NOHT-artst" },
        { de: "die Adresse", ru: "address", tr: "dee ah-DRESS-uh" },
        { de: "die Wunde", ru: "wound", tr: "dee VOON-duh" },
        { de: "der Schlaganfall", ru: "stroke", tr: "dair SHLAHK-ahn-fahl" },
        { de: "die Notaufnahme", ru: "emergency room", tr: "dee NOHT-owf-nah-muh" },
        { de: "die Verbrennung", ru: "burn", tr: "dee fair-BREN-oong" },
        { de: "der Schock", ru: "shock", tr: "dair shok" }
      ]
    },
    {
      title: "Verbs and conditions (Verben & Zustände)",
      items: [
        { de: "verletzt", ru: "injured", tr: "fair-LETST" },
        { de: "bewusstlos", ru: "unconscious", tr: "buh-VOOST-lohs" },
        { de: "atmen", ru: "to breathe", tr: "AHT-men" },
        { de: "bluten", ru: "to bleed", tr: "BLOO-ten" },
        { de: "starke Schmerzen", ru: "severe pain", tr: "SHTAR-kuh SHMAIR-tsen" },
        { de: "Hilfe leisten", ru: "to give help", tr: "HIL-fuh LY-sten" },
        { de: "stürzen", ru: "to fall", tr: "SHTÜR-tsen" },
        { de: "ersticken", ru: "to choke", tr: "air-SHTIK-en" }
      ]
    },
    {
      title: "Useful phrases (Nützliche Sätze)",
      items: [
        { de: "Rufen Sie einen Krankenwagen!", ru: "Call an ambulance!", tr: "ROO-fen zee INE-en KRAHN-ken-vah-gen" },
        { de: "Er atmet nicht.", ru: "He's not breathing.", tr: "air AHT-met nikht" },
        { de: "Es ist ein Notfall.", ru: "It's an emergency.", tr: "es ist ine NOHT-fahl" },
        { de: "Kommen Sie schnell!", ru: "Come quickly!", tr: "KOM-en zee shnel" },
        { de: "Wo ist der Unfall passiert?", ru: "Where did the accident happen?", tr: "voh ist dair OON-fahl pah-SEERT" },
        { de: "Bleiben Sie ruhig.", ru: "Stay calm.", tr: "BLY-ben zee ROO-ikh" },
        { de: "Ich brauche Hilfe.", ru: "I need help.", tr: "ikh BROW-khuh HIL-fuh" },
        { de: "Sind Sie verletzt?", ru: "Are you injured?", tr: "zint zee fair-LETST" },
        { de: "Er hat das Bewusstsein verloren.", ru: "He has lost consciousness.", tr: "air haht dahs buh-VOOST-zine fair-LOH-ren" },
        { de: "Legen Sie nicht auf.", ru: "Don't hang up.", tr: "LAY-gen zee nikht owf" },
        { de: "Mein Herz tut weh.", ru: "My heart hurts.", tr: "mine hairts toot vay" },
        { de: "Gibt es Verletzte?", ru: "Is anyone injured?", tr: "gipt es fair-LETS-tuh" },
        { de: "Wir kommen sofort.", ru: "We're on our way.", tr: "vee-ah KOM-en zoh-FORT" },
        { de: "Er blutet stark.", ru: "He's bleeding heavily.", tr: "air BLOO-tet shtark" },
        { de: "Ich kenne die Adresse nicht.", ru: "I don't know the address.", tr: "ikh KEN-uh dee ah-DRESS-uh nikht" }
      ]
    }
  ];
  var SPRACHMIX_STORY = [
    {
      text: "Last night I was at home when I suddenly heard a loud noise. I ran outside and saw",
      insert: "der Unfall",
      after: ". Two cars had collided at the intersection."
    },
    {
      text: "One of the drivers was",
      insert: "bewusstlos",
      after: ", and there was blood on his head."
    },
    {
      text: "I knew right away that it was serious and that I had to",
      insert: "Hilfe leisten",
      after: "."
    },
    {
      text: "I took out my phone, dialed 112 and said: 'Hier ist ein Unfall, bitte schicken Sie",
      insert: "einen Krankenwagen",
      after: "!'"
    },
    {
      text: "The operator asked me if there were any",
      insert: "Verletzte",
      after: " and if the injured man was breathing."
    },
    {
      text: "Luckily, five minutes later came",
      insert: "der Notarzt",
      after: "."
    },
    {
      text: "The team quickly examined the patient and said that his life wasn't in danger, but that he had to go to",
      insert: "die Notaufnahme",
      after: "."
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Calling an ambulance (basic)",
      lines: [
        { speaker: "Operator", de: "Notruf 112. Wo ist der Notfall?", ru: "Emergency services, 112. Where is the emergency?" },
        { speaker: "Caller", de: "Hallo. Ich bin in der Berliner Straße 10.", ru: "Hello. I'm at Berliner Strasse 10." },
        { speaker: "Operator", de: "Wie heißen Sie?", ru: "What's your name?" },
        { speaker: "Caller", de: "Ich heiße Max Müller.", ru: "My name is Max Müller." },
        { speaker: "Operator", de: "Was ist genau passiert?", ru: "What exactly happened?" },
        { speaker: "Caller", de: "Mein Vater ist im Bad gestürzt. Er blutet am Kopf.", ru: "My father fell in the bathroom. His head is bleeding." },
        { speaker: "Operator", de: "Ist er ansprechbar?", ru: "Does he respond when you talk to him?" },
        { speaker: "Caller", de: "Ja, aber er ist sehr verwirrt.", ru: "Yes, but he's very confused." },
        { speaker: "Operator", de: "Okay, der Krankenwagen kommt sofort. Bleiben Sie bei ihm.", ru: "Okay, the ambulance is on its way. Stay with him." }
      ]
    },
    {
      level: "Intermediate",
      title: "Chest pain (intermediate)",
      lines: [
        { speaker: "Operator", de: "Rettungsleitstelle. Was ist passiert?", ru: "Emergency dispatch. What happened?" },
        { speaker: "Caller", de: "Hilfe! Mein Mann hat plötzlich starke Schmerzen in der Brust.", ru: "Help! My husband suddenly has severe chest pain." },
        { speaker: "Operator", de: "Ganz ruhig. Atmet er noch?", ru: "Stay calm. Is he still breathing?" },
        { speaker: "Caller", de: "Ja, aber er atmet sehr schwer und schwitzt stark.", ru: "Yes, but he's breathing with difficulty and sweating a lot." },
        { speaker: "Operator", de: "Hat er Vorerkrankungen? Nimmt er Herzmedikamente?", ru: "Does he have any pre-existing conditions? Does he take heart medication?" },
        { speaker: "Caller", de: "Ja, er hat Bluthochdruck. Aber er hat seine Tabletten heute genommen.", ru: "Yes, he has high blood pressure. But he took his pills today." },
        { speaker: "Operator", de: "Ist er bei Bewusstsein?", ru: "Is he conscious?" },
        { speaker: "Caller", de: "Gerade so. Er sagt, ihm ist übel.", ru: "Barely. He says he feels sick." },
        { speaker: "Operator", de: "Legen Sie ihn hin und lagern Sie den Oberkörper hoch. Der Notarzt ist unterwegs.", ru: "Lay him down and prop up his upper body. The emergency doctor is on the way." },
        { speaker: "Caller", de: "Bitte beeilen Sie sich!", ru: "Please hurry!" }
      ]
    },
    {
      level: "Advanced",
      title: "Car accident (advanced)",
      lines: [
        { speaker: "Caller", de: "Hier ist ein schwerer Verkehrsunfall passiert!", ru: "There's been a serious car accident here!" },
        { speaker: "Operator", de: "Geben Sie mir bitte Ihren genauen Standort und Ihren Namen.", ru: "Please give me your exact location and your name." },
        { speaker: "Caller", de: "Mein Name ist Schmidt. Ich bin auf der A5, Fahrtrichtung Frankfurt, Kilometer 120.", ru: "My name is Schmidt. I'm on the A5, heading toward Frankfurt, at kilometer 120." },
        { speaker: "Operator", de: "Wie viele Fahrzeuge sind beteiligt?", ru: "How many vehicles are involved?" },
        { speaker: "Caller", de: "Ein LKW und zwei PKW. Ein Auto hat sich überschlagen.", ru: "One truck and two cars. One car rolled over." },
        { speaker: "Operator", de: "Gibt es Verletzte oder eingeklemmte Personen?", ru: "Is anyone injured or trapped?" },
        { speaker: "Caller", de: "Ja, im blauen Auto ist eine Frau bewusstlos. Die Tür klemmt.", ru: "Yes, a woman in the blue car is unconscious. The door is stuck." },
        { speaker: "Operator", de: "Rauchen die Fahrzeuge oder läuft Benzin aus?", ru: "Are the vehicles smoking, or is gas leaking?" },
        { speaker: "Caller", de: "Ich rieche Benzin, aber ich sehe kein Feuer.", ru: "I smell gas, but I don't see a fire." },
        { speaker: "Operator", de: "Okay, Herr Schmidt. Warnen Sie den nachfolgenden Verkehr, aber bringen Sie sich nicht in Gefahr.", ru: "Okay, Mr. Schmidt. Warn the traffic behind you, but don't put yourself in danger." },
        { speaker: "Operator", de: "Feuerwehr, Polizei und zwei Notarztwagen sind alarmiert. Bleiben Sie am Telefon.", ru: "The fire department, the police and two emergency doctors have been alerted. Stay on the line." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you tell the operator “He's not breathing”?",
      options: ["Er atmet nicht", "Er nicht atmet", "Er atmet kein"],
      correct: 0,
      explanation: "In a simple statement the verb (atmet) is in 2nd place, and “nicht” comes after it or at the end."
    },
    {
      question: "Pick the right form: “Ich ___ einen Krankenwagen.” (I'm calling)",
      options: ["rufe", "ruft", "rufen"],
      correct: 0,
      explanation: "With “ich” (I), the verb “rufen” takes the ending -e (ich rufe)."
    },
    {
      question: "What does “Er ist bewusstlos” mean?",
      options: ["He's drunk", "He's unconscious", "He's injured"],
      correct: 1,
      explanation: "“Bewusstsein” is consciousness. The suffix “-los” means without, like the English “-less”."
    },
    {
      question: "Where does the verb go in the imperative “Rufen Sie...”?",
      options: ["In second place", "In first place", "At the end"],
      correct: 1,
      explanation: "In the formal imperative (Sie), the verb always comes FIRST: Rufen Sie!"
    },
    {
      question: "Which preposition fits: “Ich habe Schmerzen ___ der Brust”?",
      options: ["an", "in", "auf"],
      correct: 1,
      explanation: "Pain INSIDE a part of the body takes “in” + Dativ (where?). Brust (fem.) -> in der Brust."
    },
    {
      question: "Pick the right article: “___ Unfall” (masculine, Nominativ)",
      options: ["Die", "Das", "Der"],
      correct: 2,
      explanation: "Unfall is masculine (der). It's built on der Fall, and compounds take the gender of their last part."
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: Layers, label: "Story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "flashcards", icon: Repeat, label: "Flashcards" })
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: Layers, label: "Story" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "flashcards", icon: Repeat, label: "Flashcards" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "pt-24 pb-20 px-4 max-w-5xl mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-12 relative overflow-hidden rounded-[32px] bg-white shadow-xl shadow-slate-200/50 border border-white/50 aspect-[2/1] md:aspect-[3/1] flex items-center justify-center group", children: isLoading && !heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 font-medium", children: "Loading…" }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-4xl font-bold mb-2", children: "Emergency help" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 max-w-lg", children: "Learn the words that save lives in German-speaking countries." })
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
              "Story: the accident"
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-bold", children: "Playing..." })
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Quiz" }),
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-blue-800 mb-1", children: isCorrect ? "Correct!" : "Wrong!" }),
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
            currentQ === QUIZ_DATA.length - 1 ? "Finish" : "Next",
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
    if (shuffledCards.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Loading flashcards..." });
    const currentCard = shuffledCards[currentIndex];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto perspective-1000 h-[500px] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Flashcards" }),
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
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "absolute bottom-8 text-slate-400 text-sm animate-pulse", children: "Tap to flip" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 rounded-[32px] shadow-xl shadow-slate-800/50 border border-slate-700 flex flex-col items-center justify-center p-8 text-center text-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-500 text-sm font-bold uppercase tracking-wider mb-4", children: "English" }),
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
                      " Still learning"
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
                      " Got it"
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
