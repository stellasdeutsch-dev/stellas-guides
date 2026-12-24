/* in-the-beauty-salon */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData.node;
  var Calendar = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData3 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData3.node;
  var ChevronRight = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData5 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData5.node;
  var CreditCard = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Headphones = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/palette.mjs
  var __iconData7 = {
    name: "palette",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
          key: "e79jfc"
        }
      ],
      ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
      ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
      ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
      ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
    ]
  };
  __iconData7.node;
  var Palette = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs
  var __iconData8 = {
    name: "phone",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
          key: "9njp5v"
        }
      ]
    ]
  };
  __iconData8.node;
  var Phone = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Play = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData10 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData10.node;
  var RefreshCw = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scissors.mjs
  var __iconData11 = {
    name: "scissors",
    size: 24,
    node: [
      ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
      ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
      ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
      ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
      ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
    ]
  };
  __iconData11.node;
  var Scissors = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData12 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData12.node;
  var Smartphone = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Sparkles = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData14 = {
    name: "star",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
          key: "1ijqcx"
        }
      ]
    ]
  };
  __iconData14.node;
  var Star = createLucideIcon(__iconData14);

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
  var apiKey = "local";
  var pcmToWav = (base64PCM, sampleRate = 24e3) => {
    const binaryString = window.atob(base64PCM);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const wavHeader = new ArrayBuffer(44);
    const view = new DataView(wavHeader);
    view.setUint32(0, 1380533830, false);
    view.setUint32(4, 36 + len, true);
    view.setUint32(8, 1463899717, false);
    view.setUint32(12, 1718449184, false);
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    view.setUint32(36, 1684108385, false);
    view.setUint32(40, len, true);
    const wavBlob = new Blob([view, bytes], { type: "audio/wav" });
    return URL.createObjectURL(wavBlob);
  };
  var VOCABULARY = [
    {
      category: "Booking and time",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 20 }),
      items: [
        { de: "der Termin", ru: "appointment", tr: "dair tair-MEEN" },
        { de: "vereinbaren", ru: "to schedule (an appointment)", tr: "fair-EYEN-bah-ren" },
        { de: "absagen", ru: "to cancel", tr: "AHP-zah-gen" },
        { de: "verschieben", ru: "to reschedule", tr: "fair-SHEE-ben" },
        { de: "ausgebucht", ru: "fully booked", tr: "OWS-guh-bookht" },
        { de: "pünktlich", ru: "on time", tr: "PÜNKT-likh" },
        { de: "die Öffnungszeiten", ru: "opening hours", tr: "dee ÖF-noongs-tseye-ten" }
      ]
    },
    {
      category: "Hair and haircuts",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { size: 20 }),
      items: [
        { de: "schneiden", ru: "to cut", tr: "SHNEYE-den" },
        { de: "föhnen", ru: "to blow-dry / to style", tr: "FÖ-nen" },
        { de: "färben", ru: "to dye", tr: "FAIR-ben" },
        { de: "der Pony", ru: "bangs", tr: "dair PO-nee" },
        { de: "die Spitzen", ru: "ends", tr: "dee SHPIT-sen" },
        { de: "die Strähnen", ru: "strands / highlights", tr: "dee SHTRAY-nen" },
        { de: "der Stufenschnitt", ru: "layered cut", tr: "dair SHTOO-fen-shnit" }
      ]
    },
    {
      category: "Care and treatments",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }),
      items: [
        { de: "die Behandlung", ru: "treatment", tr: "dee buh-HAHND-loong" },
        { de: "die Maniküre", ru: "manicure", tr: "dee mah-nee-KÜ-ruh" },
        { de: "zupfen", ru: "to tweeze (eyebrows)", tr: "TSOOP-fen" },
        { de: "reinigen", ru: "to cleanse (your face)", tr: "REYE-nee-gen" },
        { de: "die Wimpern", ru: "eyelashes", tr: "dee VIM-pairn" },
        { de: "pflegen", ru: "to take care of", tr: "PFLAY-gen" },
        { de: "die Maske", ru: "mask", tr: "dee MAHS-kuh" }
      ]
    },
    {
      category: "Color and style",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { size: 20 }),
      items: [
        { de: "blondieren", ru: "to bleach", tr: "blon-DEE-ren" },
        { de: "der Ansatz", ru: "roots (of your hair)", tr: "dair AHN-zahts" },
        { de: "natürlich", ru: "natural", tr: "nah-TÜR-likh" },
        { de: "heller / dunkler", ru: "lighter / darker", tr: "HEL-ah / DOONK-lah" },
        { de: "glatt", ru: "smooth / straight", tr: "glaht" },
        { de: "lockig", ru: "curly", tr: "LOK-ikh" }
      ]
    },
    {
      category: "Payment and service",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { size: 20 }),
      items: [
        { de: "die Kasse", ru: "checkout", tr: "dee KAHS-uh" },
        { de: "das Trinkgeld", ru: "tip", tr: "dahs TRINK-gelt" },
        { de: "der Gutschein", ru: "gift certificate", tr: "dair GOOT-sheyen" },
        { de: "zufrieden", ru: "satisfied", tr: "tsoo-FREE-den" },
        { de: "Was kostet das?", ru: "How much is it?", tr: "vahs KOS-tet dahs?" },
        { de: "inklusive", ru: "included", tr: "in-kloo-ZEE-vuh" }
      ]
    }
  ];
  var SPRACHMIX_STORY = [
    {
      text: "Saturday morning. I look in the mirror and realize: something has to change, right now. I call the salon to make ",
      mix: { text: "einen Termin", audio: "einen Termin" },
      suffix: ". Luckily, they have an opening at 2 p.m."
    },
    {
      text: "I arrive at the salon. My stylist, Anna, asks: “Was machen wir heute?” I tell her I'd like ",
      mix: { text: "schneiden und föhnen", audio: "schneiden und föhnen" },
      suffix: ". And a little color refresh, please."
    },
    {
      text: "Anna suggests adding ",
      mix: { text: "ein paar Strähnen", audio: "ein paar Strähnen" },
      suffix: ", so my hair looks fuller. I say yes. We drink coffee while the color does its work."
    },
    {
      text: "An hour later I look in the mirror. The result is fantastic! I'm very ",
      mix: { text: "zufrieden", audio: "zufrieden" },
      suffix: "."
    },
    {
      text: "I go to the checkout, pay by card, and leave 5 euros as ",
      mix: { text: "Trinkgeld", audio: "Trinkgeld" },
      suffix: ". Now I feel wonderful!"
    }
  ];
  var DIALOGS = {
    basic: [
      { speaker: "Admin", de: "Guten Tag, Salon 'Beauty'.", ru: "Good afternoon, Salon “Beauty.”" },
      { speaker: "You", de: "Hallo! Ich möchte einen Termin vereinbaren.", ru: "Hello! I'd like to make an appointment." },
      { speaker: "Admin", de: "Gerne. Was möchten Sie machen lassen?", ru: "Gladly. What would you like to have done?" },
      { speaker: "You", de: "Nur Schneiden und Föhnen, bitte.", ru: "Just a cut and blow-dry, please." },
      { speaker: "Admin", de: "Geht es am Freitag um 10 Uhr?", ru: "Does Friday at 10 a.m. work?" },
      { speaker: "You", de: "Ja, das passt super. Danke!", ru: "Yes, that works great. Thanks!" }
    ],
    standard: [
      { speaker: "Stylist", de: "Hallo! Bitte nehmen Sie Platz.", ru: "Hello! Please have a seat." },
      { speaker: "You", de: "Danke. Ich möchte heute die Spitzen schneiden.", ru: "Thank you. I'd like to have my ends trimmed today." },
      { speaker: "Stylist", de: "Wie viel soll ab? Ein oder zwei Zentimeter?", ru: "How much should come off? One or two centimeters?" },
      { speaker: "You", de: "Lieber nur einen Zentimeter. Ich lasse sie wachsen.", ru: "Just one centimeter, please. I'm growing it out." },
      { speaker: "Stylist", de: "Alles klar. Und der Pony? Soll der kürzer?", ru: "Got it. And the bangs? Should they be shorter?" },
      { speaker: "You", de: "Ja, bitte, aber nicht zu kurz.", ru: "Yes, please, but not too short." },
      { speaker: "Stylist", de: "Kein Problem. Möchten Sie einen Kaffee?", ru: "No problem. Would you like a coffee?" },
      { speaker: "You", de: "Gerne, schwarz bitte.", ru: "I'd love one, black please." }
    ],
    advanced: [
      { speaker: "You", de: "Entschuldigung, aber die Farbe ist zu dunkel.", ru: "Excuse me, but the color is too dark." },
      { speaker: "Stylist", de: "Das wirkt nur so, weil die Haare noch nass sind.", ru: "It only looks that way because your hair is still wet." },
      { speaker: "You", de: "Ich wollte aber ein helles Blond, kein Braun.", ru: "But I wanted a light blond, not brown." },
      { speaker: "Stylist", de: "Warten Sie, wir föhnen erst mal trocken.", ru: "Hold on, let's blow it dry first." },
      { speaker: "Stylist", de: "Sehen Sie? Jetzt im Licht glänzt es golden.", ru: "See? Now, in the light, it has a golden shine." },
      { speaker: "You", de: "Hm, ja, jetzt sieht es besser aus. Aber der Ansatz?", ru: "Hm, yes, it looks better now. But what about the roots?" },
      { speaker: "Stylist", de: "Der Ansatz soll natürlich aussehen. Das ist modern.", ru: "The roots are supposed to look natural. That's in style." },
      { speaker: "You", de: "Okay, ich vertraue Ihnen. Es sieht gut aus.", ru: "Okay, I trust you. It looks good." }
    ]
  };
  var QUIZ_QUESTIONS = [
    {
      id: 1,
      question: "You only want your ends trimmed. What do you tell the stylist?",
      options: ["Glatze bitte.", "Nur die Spitzen schneiden.", "Alles abschneiden!"],
      correct: 1,
      explanation: "“Die Spitzen” are the ends of your hair. If you say “Alles abschneiden,” you'll walk out bald or with a very short cut."
    },
    {
      id: 2,
      question: "The receptionist says: “Wir sind leider ausgebucht.” What does that mean?",
      options: ["We have books.", "We have no free appointments.", "We're closed."],
      correct: 1,
      explanation: "“Ausgebucht” means that every appointment is taken (fully booked)."
    },
    {
      id: 3,
      question: "What is “der Pony” at the hairdresser's?",
      options: ["A small horse", "A ponytail", "Bangs"],
      correct: 2,
      explanation: "In German, “der Pony” means bangs. The horse is “das Pony.” Gender matters!"
    },
    {
      id: 4,
      question: "You want to dye your hair. Which word do you need?",
      options: ["Färben", "Malen", "Lackieren"],
      correct: 0,
      explanation: "“Färben” is for hair and fabric. “Malen” is for painting pictures. “Lackieren” is for painting nails or a car."
    },
    {
      id: 5,
      question: "The stylist asks: “Soll ich es föhnen?” What is she offering?",
      options: ["To wash your hair?", "To blow-dry it?", "To dye it?"],
      correct: 1,
      explanation: "“Der Föhn” is a hair dryer. The verb “föhnen” means to blow-dry or style hair with one."
    },
    {
      id: 6,
      question: "What does “Termin absagen” mean?",
      options: ["To make an appointment", "To move an appointment", "To cancel an appointment"],
      correct: 2,
      explanation: "“Absagen” means to cancel. “Verschieben” means to reschedule. “Vereinbaren” means to arrange."
    }
  ];
  var SIMULATOR_SCENARIOS = {
    start: {
      message: "Incoming call...",
      sub: "Beauty salon “Stil”",
      actions: [{ label: "Annehmen", next: "intro", style: "green" }]
    },
    intro: {
      speaker: "Admin",
      text: "Hallo, Salon Stil. Sie hatten um 14 Uhr einen Termin?",
      actions: [
        { label: "Ja, ich bin gleich da.", next: "late", score: 1 },
        { label: "Oh, total vergessen!", next: "forgot", score: -1 }
      ]
    },
    late: {
      speaker: "Admin",
      text: "Alles klar. Wir warten auf Sie. Wissen Sie, wo wir sind?",
      actions: [
        { label: "Ja, ich finde es.", next: "arrive", score: 1 },
        { label: "Nein, bitte helfen.", next: "address", score: 1 }
      ]
    },
    forgot: {
      speaker: "Admin",
      text: "Schade. Wir müssen den Termin dann streichen. (Sadly)",
      actions: [
        { label: "Können wir verschieben?", next: "reschedule", score: 1 },
        { label: "Na gut, egal.", next: "fail", score: -1 }
      ]
    },
    address: {
      speaker: "Admin",
      text: "Hauptstraße 10, neben der Apotheke.",
      actions: [
        { label: "Danke, ich eile!", next: "arrive", score: 1 }
      ]
    },
    arrive: {
      speaker: "Admin",
      text: "Super, Sie sind da! Möchten Sie einen Kaffee oder Wasser?",
      actions: [
        { label: "Wasser, bitte.", next: "service", score: 1 },
        { label: "Nichts, danke.", next: "service", score: 0 }
      ]
    },
    reschedule: {
      speaker: "Admin",
      text: "Okay, wir haben morgen um 10 Uhr noch was frei.",
      actions: [
        { label: "Passt, nehme ich!", next: "win_reschedule", score: 1 }
      ]
    },
    service: {
      speaker: "Stylist",
      text: "Also, heute nur Spitzen schneiden und eine Kur?",
      actions: [
        { label: "Ja, genau.", next: "payment", score: 1 },
        { label: "Nein, auch färben.", next: "conflict", score: -1 }
      ]
    },
    conflict: {
      speaker: "Stylist",
      text: "Oh, für Farbe haben wir heute leider keine Zeit mehr...",
      actions: [
        { label: "Dann nur schneiden.", next: "payment", score: 0 }
      ]
    },
    payment: {
      speaker: "Admin",
      text: "Das macht dann 45 Euro, bitte.",
      actions: [
        { label: "50 Euro. Stimmt so.", next: "win", score: 1 },
        { label: "Mit Karte, bitte.", next: "win", score: 1 }
      ]
    },
    win: {
      state: "win",
      text: "Wunderschön!",
      sub: "Your new hairstyle is ready"
    },
    win_reschedule: {
      state: "win",
      text: "Verschoben!",
      sub: "See you tomorrow"
    },
    fail: {
      state: "lose",
      text: "Storniert...",
      sub: "Try again later"
    }
  };
  function App() {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocabulary");
    const [generatedImage, setGeneratedImage] = (0, import_react4.useState)(null);
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(false);
    const [audioPlaying, setAudioPlaying] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateHeroImage = async () => {
        if (!apiKey) return;
        setIsGeneratingImg(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar style 3D render of a cute and cozy beauty salon, pastel pink and gold colors, soft lighting, cartoonish style, high quality, 4k, detailed textures, interior design, mirrors, comfortable chairs, potted plants" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setGeneratedImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setIsGeneratingImg(false);
        }
      };
      generateHeroImage();
    }, []);
    const playTTS = async (text, lang = "de-DE") => {
      if (audioPlaying || !apiKey) {
        if (!apiKey) {
          console.warn("API Key is missing for TTS");
        }
        return;
      }
      setAudioPlaying(true);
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
        if (data.candidates && data.candidates[0]?.content?.parts[0]?.inlineData) {
          const audioUrl = pcmToWav(data.candidates[0].content.parts[0].inlineData.data);
          const audio = new Audio(audioUrl);
          audio.onended = () => setAudioPlaying(false);
          audio.play();
        } else {
          setAudioPlaying(false);
        }
      } catch (e) {
        console.error(e);
        setAudioPlaying(false);
      }
    };
    const sectionLabels = {
      vocabulary: "Vocabulary",
      sprachmix: "Story",
      dialogs: "Dialogs",
      quiz: "Quiz",
      simulator: "Simulator"
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] font-sans text-slate-800 selection:bg-pink-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-80 bg-slate-200 overflow-hidden rounded-b-[40px] shadow-lg", children: [
        generatedImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: generatedImage, alt: "Beauty Salon Hero", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "img",
            {
              src: "img/8ceed6521a.webp",
              alt: "Salon Background",
              className: "w-full h-full object-cover"
            }
          ),
          isGeneratingImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-bold animate-pulse text-xl", children: "Making some magic..." }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl font-bold tracking-tight shadow-sm", children: "Stellas Beauty" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "opacity-90 mt-1 font-medium shadow-sm", children: "Topic: Beauty salon" })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-4 z-50 mx-4 mt-[-30px]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "bg-white/80 backdrop-blur-xl shadow-sm rounded-full p-1.5 flex justify-between items-center overflow-x-auto", children: Object.keys(sectionLabels).map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveSection(sec),
          className: `px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${activeSection === sec ? "bg-slate-800 text-white shadow-md transform scale-105" : "text-slate-500 hover:bg-slate-100"}`,
          children: sectionLabels[sec]
        },
        sec
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-3xl mx-auto p-4 pb-20 mt-4 animate-fade-in", children: [
        activeSection === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Tap a card to hear the pronunciation" })
          ] }),
          VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4 text-pink-500", children: [
              group.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800 uppercase tracking-wider", children: group.category })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playTTS(word.de),
                className: "group relative flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-pink-50 transition-all duration-300 hover:shadow-md text-left",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-2 rounded-full shadow-sm text-slate-400 group-hover:text-pink-500 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { size: 16 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-slate-800 text-lg leading-tight", children: word.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-pink-400 font-medium mt-1 uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4", children: word.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-1", children: word.ru })
                  ] })
                ]
              },
              wIdx
            )) })
          ] }, idx))
        ] }),
        activeSection === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-2", children: "Story: A beauty day" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8 text-sm", children: "Tap the highlighted words to hear the German." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-loose text-slate-600", children: SPRACHMIX_STORY.map((para, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            para.text,
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playTTS(para.mix.audio),
                className: "inline-flex items-center gap-1.5 px-3 py-0.5 mx-1 bg-pink-100 text-pink-700 font-bold rounded-lg hover:bg-pink-200 hover:scale-105 transition-all cursor-pointer border-b-2 border-pink-300 active:border-b-0 active:translate-y-0.5",
                children: [
                  para.mix.text,
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 12, fill: "currentColor" })
                ]
              }
            ),
            para.suffix
          ] }, idx)) })
        ] }),
        activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogView, { playTTS }),
        activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizView, {}),
        activeSection === "simulator" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimulatorView, { playTTS })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-slate-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made with ❤️ for Stellas Deutsch • 2025" }) }),
      audioPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-6 right-6 bg-slate-900 text-white p-4 rounded-full shadow-xl flex items-center gap-3 animate-bounce z-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-pink-500 rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm", children: "Kore is speaking..." })
      ] })
    ] });
  }
  function DialogView({ playTTS }) {
    const [level, setLevel] = (0, import_react4.useState)("basic");
    const levelLabels = {
      basic: "Basic",
      standard: "Intermediate",
      advanced: "Advanced"
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-2", children: ["basic", "standard", "advanced"].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setLevel(l),
          className: `px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${level === l ? "bg-pink-500 text-white" : "bg-white text-slate-500 hover:bg-slate-50"}`,
          children: levelLabels[l]
        },
        l
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white rounded-[32px] p-4 sm:p-8 shadow-sm space-y-6 min-h-[400px]", children: DIALOGS[level].map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `flex flex-col ${line.speaker === "You" ? "items-end" : "items-start"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-400 mb-1 px-2", children: line.speaker === "You" ? "You" : line.speaker === "Admin" ? "Receptionist" : "Stylist" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playTTS(line.de),
                className: `max-w-[85%] p-4 rounded-2xl text-left transition-transform active:scale-95 ${line.speaker === "You" ? "bg-slate-800 text-white rounded-tr-none" : "bg-slate-100 text-slate-800 rounded-tl-none"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-medium text-lg mb-1 flex items-center gap-2", children: [
                    line.de,
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, className: line.speaker === "You" ? "text-slate-400" : "text-pink-400" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${line.speaker === "You" ? "text-slate-400" : "text-slate-500"}`, children: line.ru })
                ]
              }
            )
          ]
        },
        idx
      )) })
    ] });
  }
  function QuizView() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showFeedback, setShowFeedback] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const question = QUIZ_QUESTIONS[currentQ];
    const handleSelect = (idx) => {
      if (showFeedback) return;
      setSelected(idx);
      setShowFeedback(true);
      if (idx === question.correct) setScore((s) => s + 1);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setShowFeedback(false);
      } else {
        alert(`Quiz finished! Your score: ${score}/${QUIZ_QUESTIONS.length}`);
        setCurrentQ(0);
        setScore(0);
        setSelected(null);
        setShowFeedback(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-sm relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold tracking-widest text-pink-500 uppercase", children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_QUESTIONS.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 w-6 rounded-full ${i <= currentQ ? "bg-pink-500" : "bg-slate-100"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-8", children: question.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
        let stateClass = "bg-slate-50 border-transparent hover:bg-slate-100";
        if (showFeedback) {
          if (idx === question.correct) stateClass = "bg-green-100 border-green-300 text-green-800";
          else if (idx === selected) stateClass = "bg-red-50 border-red-200 text-red-800";
          else stateClass = "opacity-50";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelect(idx),
            className: `w-full p-4 rounded-xl text-left border-2 font-medium transition-all ${stateClass}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              opt,
              showFeedback && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20, className: "text-green-600" }),
              showFeedback && idx === selected && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20, className: "text-red-500" })
            ] })
          },
          idx
        );
      }) }),
      showFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 bg-indigo-50 p-6 rounded-2xl animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "text-indigo-500 shrink-0 mt-1", size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-indigo-900 mb-1", children: "Explanation" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-800 text-sm leading-relaxed", children: question.explanation })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQ,
            className: "mt-4 w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors",
            children: [
              "Next ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "inline ml-1", size: 16 })
            ]
          }
        )
      ] })
    ] });
  }
  function SimulatorView({ playTTS }) {
    const [scene, setScene] = (0, import_react4.useState)("start");
    const currentScenario = SIMULATOR_SCENARIOS[scene];
    const endState = currentScenario.state;
    const handleAction = (act) => {
      if (act.score && act.score > 0) {
      }
      setScene(act.next);
    };
    const restart = () => setScene("start");
    (0, import_react4.useEffect)(() => {
      if (currentScenario.text && scene !== "start") {
        playTTS(currentScenario.text);
      }
    }, [scene]);
    if (scene === "start") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center items-center h-[500px]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-72 h-[480px] bg-black rounded-[40px] border-8 border-slate-800 relative overflow-hidden shadow-2xl flex flex-col items-center pt-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center mt-8 animate-pulse", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "text-slate-400", size: 32 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-white text-2xl font-light", children: currentScenario.message }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mt-1", children: currentScenario.sub })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-auto mb-12 w-full px-8 flex justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 28, className: "text-white rotate-[135deg]" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAction(currentScenario.actions[0]),
              className: "w-16 h-16 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors animate-bounce",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 28, className: "text-white" })
            }
          )
        ] })
      ] }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center items-center min-h-[500px]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-xl border border-slate-100 flex flex-col h-[500px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-800 p-4 flex items-center gap-3 text-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center font-bold", children: "S" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-sm", children: "Salon Stil" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: "00:24" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ml-auto bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full animate-pulse", children: "Call in progress" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 bg-slate-50 p-6 flex flex-col items-center justify-center text-center", children: endState ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
        endState === "win" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 40 }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 40 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 mb-2", children: currentScenario.text }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-6", children: currentScenario.sub }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: restart, className: "px-6 py-2 bg-slate-800 text-white rounded-full flex items-center gap-2 mx-auto hover:bg-slate-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
          " Try again"
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-4 bg-pink-200 rounded-full opacity-20 animate-ping" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center relative z-10 border-4 border-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { size: 40, className: "text-slate-700" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-4 rounded-xl shadow-sm mb-8 w-full border border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-800 text-lg font-medium", children: [
          '"',
          currentScenario.text,
          '"'
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 w-full gap-3 mt-auto", children: currentScenario.actions.map((act, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleAction(act),
            className: "py-4 px-6 bg-white border-2 border-slate-200 rounded-2xl text-slate-700 font-bold hover:border-pink-500 hover:text-pink-600 hover:bg-pink-50 transition-all text-sm",
            children: act.label
          },
          i
        )) })
      ] }) })
    ] }) });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
