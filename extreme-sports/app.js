/* extreme-sports */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/activity.mjs
  var __iconData = {
    name: "activity",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
          key: "169zse"
        }
      ]
    ]
  };
  __iconData.node;
  var Activity = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData3 = {
    name: "bot",
    size: 24,
    node: [
      ["path", { d: "M12 8V4H8", key: "hb8ula" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
      ["path", { d: "M2 14h2", key: "vft8re" }],
      ["path", { d: "M20 14h2", key: "4cs60a" }],
      ["path", { d: "M15 13v2", key: "1xurst" }],
      ["path", { d: "M9 13v2", key: "rq6x2g" }]
    ]
  };
  __iconData3.node;
  var Bot = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData4 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData4.node;
  var Briefcase = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData5 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData5.node;
  var ChevronDown = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData6 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData6.node;
  var ChevronUp = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData7 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData7.node;
  var CircleCheckBig = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData8 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData8.node;
  var CircleQuestionMark = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData9 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData9.node;
  var CircleX = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData10 = {
    name: "file-text",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6"
        }
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["path", { d: "M10 9H8", key: "b1mrlr" }],
      ["path", { d: "M16 13H8", key: "t4e002" }],
      ["path", { d: "M16 17H8", key: "z1uh3a" }]
    ]
  };
  __iconData10.node;
  var FileText = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
  var __iconData11 = {
    name: "heart-pulse",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ],
      ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
    ]
  };
  __iconData11.node;
  var HeartPulse = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData12 = {
    name: "message-square",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
          key: "18887p"
        }
      ]
    ]
  };
  __iconData12.node;
  var MessageSquare = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mountain-snow.mjs
  var __iconData13 = {
    name: "mountain-snow",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114",
          key: "1cudrj"
        }
      ],
      [
        "path",
        {
          d: "M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z",
          key: "ayyco8"
        }
      ]
    ]
  };
  __iconData13.node;
  var MountainSnow = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Play = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData15 = {
    name: "send",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
          key: "16rpl6"
        }
      ],
      ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]
    ]
  };
  __iconData15.node;
  var Send = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData16 = {
    name: "shield-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "M12 8v4", key: "1got3b" }],
      ["path", { d: "M12 16h.01", key: "1drbdi" }]
    ],
    aliases: ["shield-alert"]
  };
  __iconData16.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Stethoscope = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData18 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData18.node;
  var User = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData19 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData19.node;
  var Wind = createLucideIcon(__iconData19);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.byteLength;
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
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response;
      } catch (e) {
        if (i === maxRetries - 1) throw e;
        await new Promise((res) => setTimeout(res, delays[i]));
      }
    }
  };
  var useTTS = () => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [currentAudio, setCurrentAudio] = (0, import_react4.useState)(null);
    const playTTS = async (text, voiceName = "Kore") => {
      if (!API_KEY) {
        console.warn("API Key is missing for TTS");
        return;
      }
      if (isPlaying && currentAudio) {
        currentAudio.pause();
        setIsPlaying(false);
      }
      setIsPlaying(true);
      try {
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const res = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const data = await res.json();
        const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBlob = pcmToWav(bytes.buffer, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          setCurrentAudio(audio);
          audio.onended = () => setIsPlaying(false);
          await audio.play();
        } else {
          setIsPlaying(false);
        }
      } catch (e) {
        console.error("TTS Error:", e);
        setIsPlaying(false);
      }
    };
    return { playTTS, isPlaying };
  };
  var VOCABULARY_DATA = [
    {
      id: "w1",
      term: "der Nervenkitzel",
      tr: "[ˈnɛʁfn̩ˌkɪt͡sl̩]",
      ru: "острые ощущения, нервная дрожь",
      icon: Activity,
      type: "word",
      examples: [
        { de: "Viele Extremsportler suchen gezielt den Nervenkitzel, um dem monotonen Alltag zu entfliehen.", ru: "Многие экстремалы целенаправленно ищут острых ощущений, чтобы сбежать от монотонных будней." }
      ]
    },
    {
      id: "w2",
      term: "die Risikobereitschaft",
      tr: "[ˈʁiːzikoˌbəʁaɪ̯tʃaft]",
      ru: "готовность к риску",
      icon: ShieldExclamationPoint,
      type: "word",
      examples: [
        { de: "Eine hohe Risikobereitschaft kann sowohl im Sport als auch in der Wirtschaft fatale Folgen haben.", ru: "Высокая готовность к риску может иметь фатальные последствия как в спорте, так и в экономике." }
      ]
    },
    {
      id: "w3",
      term: "der Leichtsinn",
      tr: "[ˈlaɪ̯çtˌzɪn]",
      ru: "легкомыслие, неосторожность",
      icon: Wind,
      type: "word",
      examples: [
        { de: "Oft wird extremer Alpinismus fälschlicherweise mit reinem Leichtsinn gleichgesetzt.", ru: "Часто экстремальный альпинизм ошибочно приравнивают к чистому легкомыслию." }
      ]
    },
    {
      id: "w4",
      term: "die Eigenverantwortung",
      tr: "[ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ]",
      ru: "личная ответственность",
      icon: User,
      type: "word",
      examples: [
        { de: "Die Debatte dreht sich stark um das Maß an Eigenverantwortung bei gefährlichen Hobbys.", ru: "Дебаты вращаются вокруг степени личной ответственности при опасных хобби." }
      ]
    },
    {
      id: "w5",
      term: "die Solidargemeinschaft",
      tr: "[zoliˈdaːɐ̯ɡəˌmaɪ̯nʃaft]",
      ru: "сообщество солидарности (напр. система ОМС)",
      icon: HeartPulse,
      type: "word",
      examples: [
        { de: "Sollte die Solidargemeinschaft für die Bergungskosten von verunglückten Freeridern aufkommen?", ru: "Должно ли сообщество солидарности оплачивать расходы на спасение попавших в аварию фрирайдеров?" }
      ]
    },
    {
      id: "w6",
      term: "fahrlässig",
      tr: "[ˈfaːɐ̯ˌlɛsɪç]",
      ru: "халатный, неосторожный",
      icon: ShieldExclamationPoint,
      type: "word",
      examples: [
        { de: "Wer Lawinenwarnungen ignoriert, handelt grob fahrlässig.", ru: "Тот, кто игнорирует предупреждения о лавинах, действует крайне халатно." }
      ]
    },
    {
      id: "w7",
      term: "die Folgekosten",
      tr: "[ˈfɔlɡəˌkɔstn̩]",
      ru: "последующие расходы (на лечение, реабилитацию)",
      icon: Briefcase,
      type: "word",
      examples: [
        { de: "Die medizinischen Folgekosten von schweren Sportunfällen gehen oft in die Millionen.", ru: "Медицинские последующие расходы после тяжелых спортивных травм часто исчисляются миллионами." }
      ]
    },
    {
      id: "w8",
      term: "die Prävention",
      tr: "[pʁɛvɛnˈt͡si̯oːn]",
      ru: "превенция, профилактика",
      icon: Stethoscope,
      type: "word",
      examples: [
        { de: "Prävention durch bessere Ausrüstung und Schulungen ist unerlässlich.", ru: "Профилактика посредством лучшего снаряжения и обучения просто необходима." }
      ]
    },
    {
      id: "w9",
      term: "die Selbstbeteiligung",
      tr: "[ˈzɛlpstbəˌtaɪ̯lɪɡʊŋ]",
      ru: "франшиза, собственное участие (в расходах)",
      icon: Briefcase,
      type: "word",
      examples: [
        { de: "Versicherer fordern zunehmend eine höhere Selbstbeteiligung für Risikosportarten.", ru: "Страховщики все чаще требуют более высокого собственного участия (франшизы) для рискованных видов спорта." }
      ]
    },
    {
      id: "w10",
      term: "die Grenzerfahrung",
      tr: "[ˈɡʁɛnt͡sʔɛɐ̯ˌfaːʁʊŋ]",
      ru: "опыт на пределе возможностей, пограничный опыт",
      icon: MountainSnow,
      type: "word",
      examples: [
        { de: "Für viele ist Basejumping die ultimative Grenzerfahrung, bei der sie sich spüren.", ru: "Для многих бейсджампинг – это абсолютный пограничный опыт, в котором они чувствуют себя живыми." }
      ]
    },
    {
      id: "p1",
      term: "sein Leben aufs Spiel setzen",
      tr: "[... aʊ̯fs ˈʃpiːl ˈzɛt͡sn̩]",
      ru: "ставить жизнь на кон, рисковать жизнью",
      icon: ShieldExclamationPoint,
      type: "phrase",
      examples: [
        { de: "Es ist schwer zu verstehen, warum jemand ohne Not sein Leben aufs Spiel setzt.", ru: "Трудно понять, почему кто-то без нужды рискует своей жизнью." }
      ]
    },
    {
      id: "p2",
      term: "die Zeche zahlen müssen",
      tr: "[diː ˈt͡sɛçə ˈt͡saːlən ˈmʏsn̩]",
      ru: "быть вынужденным расплачиваться (букв. оплачивать счет)",
      icon: Briefcase,
      type: "phrase",
      examples: [
        { de: "Wenn etwas schiefgeht, muss am Ende oft der Steuerzahler die Zeche zahlen.", ru: "Когда что-то идет не так, в конечном итоге часто именно налогоплательщику приходится расплачиваться." }
      ]
    },
    {
      id: "p3",
      term: "Kosten auf die Allgemeinheit abwälzen",
      tr: "[... aʊ̯f diː alɡəˈmaɪ̯nhaɪ̯t ˈapˌvɛlt͡sn̩]",
      ru: "перекладывать расходы на общество",
      icon: HeartPulse,
      type: "phrase",
      examples: [
        { de: "Kritiker werfen Extremsportlern vor, die Bergungskosten auf die Allgemeinheit abzuwälzen.", ru: "Критики обвиняют экстремалов в перекладывании расходов на спасение на общество." }
      ]
    },
    {
      id: "p4",
      term: "das Risiko in Kauf nehmen",
      tr: "[das ˈʁiːziko ɪn ˈkaʊ̯f ˈneːmən]",
      ru: "идти на риск, мириться с риском",
      icon: Activity,
      type: "phrase",
      examples: [
        { de: "Profis nehmen das Verletzungsrisiko bewusst in Kauf, bereiten sich aber akribisch vor.", ru: "Профессионалы сознательно идут на риск травмы, но скрупулезно готовятся." }
      ]
    },
    {
      id: "p5",
      term: "eine Debatte entfachen",
      tr: "[ˈaɪ̯nə deˈbatə ɛntˈfaxn̩]",
      ru: "разжечь дебаты, спровоцировать дискуссию",
      icon: MessageSquare,
      type: "phrase",
      examples: [
        { de: "Der tragische Unfall hat eine hitzige Debatte über strengere Regeln entfacht.", ru: "Трагический случай спровоцировал жаркие дебаты о более строгих правилах." }
      ]
    }
  ];
  var TEXT_DATA = {
    title: "Freiheit oder Egoismus? Die wahren Kosten des Adrenalinrauschs",
    paragraphs: [
      [
        { de: "In einer Gesellschaft, die zunehmend von Sicherheit und Reglementierung geprägt ist, erscheint der Extremsport für viele als der letzte Rückzugsort absoluter Freiheit.", ru: "В обществе, которое все больше характеризуется безопасностью и регламентацией, экстремальный спорт кажется многим последним прибежищем абсолютной свободы." },
        { de: "Ob beim Basejumping, Free-Solo-Klettern oder Big-Wave-Surfen: Der Drang, die eigenen physischen und mentalen Grenzen auszuloten, ist tief in der menschlichen Natur verwurzelt.", ru: "Будь то бейсджампинг, соло-скалолазание или серфинг на больших волнах: стремление исследовать собственные физические и ментальные границы глубоко укоренено в человеческой природе." },
        { de: "Psychologen sprechen oft von einer notwendigen 'Grenzerfahrung', die in einer ansonsten reizarmen, routinierten Welt als Katalysator für persönliches Wachstum dient.", ru: "Психологи часто говорят о необходимом “пограничном опыте”, который в мире, лишенном раздражителей и полном рутины, служит катализатором личностного роста." }
      ],
      [
        { de: "Doch diese individuelle Sinnsuche kollidiert unweigerlich mit den Prinzipien unserer Solidargemeinschaft, sobald ein Wagnis missglückt.", ru: "Однако этот индивидуальный поиск смысла неизбежно сталкивается с принципами нашего солидарного общества, как только рискованное предприятие терпит неудачу." },
        { de: "Wenn Hubschrauber bei widrigsten Wetterbedingungen aufsteigen müssen, um einen verunglückten Skialpinisten aus einer gesperrten Zone zu bergen, stellt sich unweigerlich die Kostenfrage.", ru: "Когда вертолетам приходится подниматься в воздух в самых неблагоприятных погодных условиях, чтобы спасти попавшего в аварию ски-альпиниста из закрытой зоны, неизбежно возникает вопрос о расходах." },
        { de: "Ist es ethisch vertretbar, dass die Allgemeinheit, also der reguläre Beitragszahler der Krankenkassen, die horrenden Bergungs- und Folgekosten für ein Hobby trägt, das per Definition lebensgefährlich ist?", ru: "Этично ли, что общество, то есть обычный плательщик взносов в больничные кассы, несет колоссальные расходы на спасение и последующее лечение из-за хобби, которое по определению опасно для жизни?" }
      ],
      [
        { de: "Befürworter einer strengeren Eigenhaftung argumentieren, dass wer sich bewusst und mit Vorsatz in extreme Gefahr begibt, auch finanziell die Zeche zahlen muss.", ru: "Сторонники более строгой личной ответственности утверждают, что тот, кто сознательно и преднамеренно подвергает себя экстремальной опасности, должен и расплачиваться в финансовом плане." },
        { de: "Sie fordern obligatorische Zusatzversicherungen für Risikosportarten, ähnlich wie es in einigen Alpenländern bereits bei Hubschraubereinsätzen praktiziert wird.", ru: "Они требуют обязательного дополнительного страхования для рискованных видов спорта, аналогично тому, как это уже практикуется в некоторых альпийских странах в отношении вызовов вертолета." },
        { de: "Gegner dieser Ansicht warnen jedoch vor einer 'Vollkaskomentalität' und einer Zweiklassen-Gesellschaft im Gesundheitswesen.", ru: "Противники этой точки зрения, однако, предостерегают от “менталитета полного каско” и общества двух классов в сфере здравоохранения." }
      ],
      [
        { de: "Zudem sei die Grenze zwischen 'normalem' und 'extremem' Risiko fließend: Auch beim Fußballspielen oder im Straßenverkehr verletzen sich Menschen schwer und belasten das Gesundheitssystem.", ru: "К тому же, граница между “нормальным” и “экстремальным” риском размыта: во время игры в футбол или в дорожном движении люди тоже получают тяжелые травмы и обременяют систему здравоохранения." },
        { de: "Letztlich bleibt es eine gesellschaftliche Aushandlungssache, wie viel Freiheit wir dem Einzelnen zugestehen und wie viel Solidarität wir im Gegenzug im Ernstfall einfordern können.", ru: "В конечном итоге, это остается вопросом общественного договора: сколько свободы мы предоставляем индивиду и сколько солидарности мы можем потребовать взамен в случае экстренной ситуации." }
      ]
    ]
  };
  var DIALOGS_DATA = [
    {
      id: "basic",
      level: "B2",
      title: "Gespräch unter Freunden nach dem Bungee-Jumping",
      lines: [
        { speaker: "Anna", de: "Wahnsinn, du hast dich wirklich getraut! Wie war der Sprung?", ru: "С ума сойти, ты правда осмелился! Как прошел прыжок?" },
        { speaker: "Felix", de: "Unbeschreiblich! Der reine Nervenkitzel. In dem Moment, als ich fiel, war mein Kopf komplett leer.", ru: "Неописуемо! Чистые острые ощущения. В тот момент, когда я падал, в голове было совершенно пусто." },
        { speaker: "Anna", de: "Ich hätte viel zu viel Angst vor einem Unfall. Hast du gar nicht an die Risiken gedacht?", ru: "Я бы слишком сильно боялась несчастного случая. Ты совсем не думал о рисках?" },
        { speaker: "Felix", de: "Natürlich, aber die Veranstalter sind Profis. Das Seil wird vor jedem Sprung penibel kontrolliert. Das Risiko ist kalkulierbar.", ru: "Конечно, но организаторы – профессионалы. Веревка тщательно проверяется перед каждым прыжком. Риск можно просчитать." }
      ]
    },
    {
      id: "intermediate",
      level: "C1",
      title: "Beratungsgespräch bei der Versicherung",
      lines: [
        { speaker: "Herr Klein (Kunde)", de: "Guten Tag. Ich plane eine Expedition auf einen Achttausender und benötige eine umfassende Police für Bergungskosten.", ru: "Добрый день. Я планирую экспедицию на восьмитысячник и мне нужен комплексный полис на случай расходов по спасению." },
        { speaker: "Frau Bauer (Beraterin)", de: "Verstehe. Da es sich hierbei um eine Sportart mit extrem hohem Risiko handelt, reicht unsere Standard-Auslandskrankenversicherung nicht aus.", ru: "Понимаю. Поскольку речь идет о виде спорта с крайне высоким риском, наша стандартная туристическая медицинская страховка здесь не покроет расходы." },
        { speaker: "Herr Klein", de: "Das dachte ich mir. Welche Selbstbeteiligung käme bei der Spezial-Police auf mich zu, falls tatsächlich ein Helikopter ausrücken muss?", ru: "Я так и думал. Какая франшиза (собственное участие) мне грозит по специальному полису, если вертолету действительно придется вылететь?" },
        { speaker: "Frau Bauer", de: "Im Falle grober Fahrlässigkeit, etwa bei Missachtung von Wetterwarnungen, behalten wir uns vor, die Kosten komplett an Sie abzuwälzen. Ansonsten liegt der Eigenanteil bei 20 Prozent.", ru: "В случае грубой халатности, например, при игнорировании предупреждений о погоде, мы оставляем за собой право полностью переложить расходы на вас. В остальном собственная доля составляет 20 процентов." }
      ]
    },
    {
      id: "advanced",
      level: "C1+",
      title: "Podiumsdiskussion: Wer zahlt für das Wagnis?",
      lines: [
        { speaker: "Moderator", de: "Herr Dr. Schmidt, als Unfallchirurg sehen Sie täglich die gravierenden Folgen von Extremsportarten. Sollen diese Patienten selbst in die Tasche greifen?", ru: "Доктор Шмидт, как хирург-травматолог, вы ежедневно видите серьезные последствия экстремальных видов спорта. Должны ли эти пациенты сами лезть в карман?" },
        { speaker: "Dr. Schmidt", de: "Man muss differenzieren. Die Solidargemeinschaft ist nicht dazu da, den Leichtsinn einzelner Adrenalinjunkies zu subventionieren, deren Folgekosten unsere Kapazitäten überstrapazieren.", ru: "Нужно дифференцировать. Общество солидарности существует не для того, чтобы субсидировать легкомыслие отдельных адреналиновых наркоманов, чьи последующие расходы на лечение чрезмерно истощают наши возможности." },
        { speaker: "Janine (Profikletterin)", de: "Das ist eine gefährliche Argumentation. Wo ziehen wir die Grenze? Ein übergewichtiger Raucher belastet das System statistisch gesehen weitaus mehr als ich, die täglich für ihren Sport trainiert.", ru: "Это опасная аргументация. Где мы проведем черту? Статистически курящий человек с избыточным весом обременяет систему гораздо больше, чем я, тренирующаяся для своего спорта каждый день." },
        { speaker: "Dr. Schmidt", de: "Ein berechtigter Einwand. Dennoch beruht Ihr Sport auf der bewussten Suche nach der Lebensgefahr. Das unterscheidet ihn grundlegend von Volkskrankheiten.", ru: "Справедливое возражение. Тем не менее, ваш спорт основан на сознательном поиске смертельной опасности. Это в корне отличает его от массовых заболеваний." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Welches Wort passt am besten? 'Wer bei Lawinengefahr abseits der Piste fährt, handelt grob ________.'",
      options: ["kalkulierbar", "fahrlässig", "präventiv", "solidarisch"],
      correct: 1,
      explanation: "Правильный ответ: 'fahrlässig' (халатно/неосторожно). Словосочетание 'grob fahrlässig handeln' (действовать крайне халатно) – это устойчивое юридическое и общеупотребительное клише в контексте оценки рисков и страховки."
    },
    {
      question: "Was bedeutet die Redewendung 'die Kosten auf die Allgemeinheit abwälzen'?",
      options: [
        "Die Kosten gerecht unter allen Sportlern aufteilen.",
        "Dafür sorgen, dass der Staat oder die Krankenkassen (die Gesellschaft) zahlen müssen.",
        "Die Kosten für die medizinische Behandlung ignorieren.",
        "Eine Spendenkampagne in der Gesellschaft starten."
      ],
      correct: 1,
      explanation: "Глагол 'abwälzen' означает 'переваливать/перекладывать'. Фраза означает перекладывание финансового бремени на плечи рядовых налогоплательщиков или плательщиков взносов (Allgemeinheit)."
    },
    {
      question: "Laut dem Lesetext: Warum suchen Menschen laut Psychologen extreme Herausforderungen?",
      options: [
        "Um Versicherungen zu betrügen.",
        "Als Katalysator für persönliches Wachstum in einer reizarmen Welt.",
        "Weil sie aus der Solidargemeinschaft ausscheren wollen.",
        "Um ihre physischen Grenzen zu ignorieren."
      ],
      correct: 1,
      explanation: "В тексте сказано, что психологи видят в этом 'Grenzerfahrung' (пограничный опыт), который служит 'Katalysator für persönliches Wachstum' (катализатором личностного роста) в 'reizarmen Welt' (мире, бедном на стимулы)."
    },
    {
      question: "Welches Argument bringt die Profikletterin Janine in der Diskussion an?",
      options: [
        "Extremsportler sollten immer alle Kosten selbst tragen.",
        "Das Gesundheitssystem sollte privatisiert werden.",
        "Raucher und Übergewichtige belasten das System statistisch mehr als Extremsportler.",
        "Klettern ist eigentlich gar nicht gefährlich."
      ],
      correct: 2,
      explanation: "Янин проводит параллель с другими рисками для здоровья (курение, лишний вес), чтобы показать, что грань между 'приемлемым' и 'экстремальным' риском в системе ОМС очень размыта (Wo ziehen wir die Grenze?)."
    },
    {
      question: "Welches Nomen ist ein Synonym für 'der Nervenkitzel'?",
      options: ["Das Wagnis", "Der Adrenalinrausch", "Die Eigenhaftung", "Die Prävention"],
      correct: 1,
      explanation: "'Der Adrenalinrausch' (адреналиновый кайф/опьянение) семантически ближе всего к 'der Nervenkitzel' (острые ощущения), так как оба слова описывают физиологическое и психологическое состояние возбуждения."
    },
    {
      question: "Grammatik: '____ das Wagnis missglückt, stellt sich unweigerlich die Kostenfrage.' Welche Konjunktion passt am besten?",
      options: ["Während", "Sobald", "Obwohl", "Deshalb"],
      correct: 1,
      explanation: "'Sobald' (как только) идеально выражает временную последовательность и условие в данном контексте: *как только* предприятие терпит крах, *сразу же* возникает вопрос о расходах."
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "lukas",
      name: "Lukas (Freerider)",
      icon: MountainSnow,
      color: "text-orange-500",
      bg: "bg-orange-100",
      prompt: `Du bist Lukas, ein 28-jähriger professioneller Freerider und Basejumper. Du bist voller Energie, sprichst Deutsch auf C1-Niveau, nutzt moderne Umgangssprache und das 'du'. Du verteidigst Extremsport leidenschaftlich als Ausdruck absoluter Freiheit und Selbstverwirklichung. Du lehnst zu viele Regeln ab, bist dir der Risiken aber bewusst und bereitest dich gut vor. Reagiere auf den User.`
    },
    {
      id: "dr_weber",
      name: "Dr. Weber (Unfallchirurg)",
      icon: Stethoscope,
      color: "text-blue-600",
      bg: "bg-blue-100",
      prompt: `Du bist Dr. Weber, 55, leitender Unfallchirurg an einer Uniklinik. Du sprichst formelles, gehobenes Deutsch (C1-Niveau) und siezt ('Sie') den Gesprächspartner. Du bist sachlich, etwas streng und besorgt über die Ressourcenverschwendung durch leichtsinnige Extremsportler. Du siehst oft die schlimmsten Verletzungen und forderst mehr Eigenverantwortung und finanzielle Beteiligung der Sportler. Reagiere auf den User.`
    },
    {
      id: "mueller",
      name: "Frau Müller (Versicherungsexpertin)",
      icon: Briefcase,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
      prompt: `Du bist Frau Müller, 42, Expertin bei einer großen Kranken- und Unfallversicherung. Du sprichst sehr professionell, höflich, nutzt Fachvokabular (C1-Niveau) und das 'Sie'. Deine Argumentation dreht sich um Prämien, Solidargemeinschaft, Eigenhaftung, Fahrlässigkeit und Risikokalkulation. Du versuchst, das System fair für alle Beitragszahler zu halten. Reagiere auf den User.`
    }
  ];
  var SectionTitle = ({ title, icon: Icon2, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center p-4 mb-4 bg-blue-100/50 rounded-2xl shadow-inner backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-8 h-8 text-blue-600" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-extrabold tracking-tight text-slate-800 mb-3", children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-lg max-w-2xl mx-auto", children: subtitle })
  ] });
  var VocabSection = ({ tts }) => {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: BookOpen, title: "Wortschatz & Phrasen", subtitle: "Ключевая лексика уровня B2-C1 для обсуждения рисков и ответственности." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: VOCABULARY_DATA.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `transition-all duration-300 ease-in-out cursor-pointer rounded-3xl border border-white/40 shadow-lg backdrop-blur-md overflow-hidden
              ${expandedId === item.id ? "bg-white ring-2 ring-blue-400 scale-[1.02]" : "bg-white/60 hover:bg-white/80 hover:shadow-xl"}`,
          onClick: () => setExpandedId(expandedId === item.id ? null : item.id),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${item.type === "word" ? "bg-blue-100 text-blue-600" : "bg-indigo-100 text-indigo-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      tts.playTTS(item.term, "Zephyr");
                    },
                    className: "p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors",
                    title: "Слушать",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-1", children: item.term }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-slate-400 mb-3", children: item.tr }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 font-medium", children: item.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-500 overflow-hidden ${expandedId === item.id ? "max-h-96 mt-6 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-slate-100 pt-4 space-y-4", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 rounded-2xl p-4 relative group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      tts.playTTS(ex.de, "Zephyr");
                    },
                    className: "absolute top-4 right-4 p-1.5 text-slate-300 group-hover:text-blue-500 hover:bg-blue-100 rounded-full transition-colors",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium mb-2 pr-8", children: ex.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: ex.ru })
              ] }, idx)) }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-6 py-3 bg-slate-50/50 flex justify-center border-t border-slate-100/50", children: expandedId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-slate-400" }) })
          ]
        },
        item.id
      )) })
    ] });
  };
  var ReadingSection = ({ tts }) => {
    const [selectedSentence, setSelectedSentence] = (0, import_react4.useState)(null);
    const playFullText = () => {
      const fullText = TEXT_DATA.paragraphs.map((p) => p.map((s) => s.de).join(" ")).join("\n\n");
      tts.playTTS(fullText, "Kore");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: FileText, title: "Authentischer Text", subtitle: "Читайте, слушайте и кликайте на предложения для просмотра профессионального перевода." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 md:p-12 border-b border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-bold text-slate-800 leading-tight", children: TEXT_DATA.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: playFullText,
                className: "flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-blue-500/30 ml-4 shrink-0",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: "Play Article" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg text-slate-700 leading-relaxed font-serif", children: TEXT_DATA.paragraphs.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para.map((sentence, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              onClick: () => setSelectedSentence(sentence),
              className: `cursor-pointer transition-colors duration-200 
                          ${selectedSentence === sentence ? "bg-blue-100 text-blue-900 rounded-md px-1" : "hover:bg-slate-100 hover:rounded-sm"}`,
              children: sentence.de
            },
            sIdx
          )) }, pIdx)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-slate-50 transition-all duration-300 overflow-hidden ${selectedSentence ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-indigo-100 text-indigo-600 rounded-2xl shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-sm font-bold text-slate-400 uppercase tracking-wider mb-2", children: "Перевод" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-slate-800 font-medium", children: selectedSentence?.ru })
          ] })
        ] }) }) })
      ] })
    ] });
  };
  var DialogSection = ({ tts }) => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(DIALOGS_DATA[0].id);
    const currentDialog = DIALOGS_DATA.find((d) => d.id === activeTab);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: MessageSquare, title: "Dialog-Training", subtitle: "Изучайте разговорные паттерны в различных ситуациях." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/50 backdrop-blur-md p-1.5 rounded-full shadow-sm inline-flex", children: DIALOGS_DATA.map((dialog) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(dialog.id),
          className: `px-6 py-3 rounded-full text-sm font-bold transition-all ${activeTab === dialog.id ? "bg-white text-blue-600 shadow-md" : "text-slate-500 hover:text-slate-800 hover:bg-white/30"}`,
          children: [
            dialog.level,
            ": ",
            dialog.id.charAt(0).toUpperCase() + dialog.id.slice(1)
          ]
        },
        dialog.id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-6 md:p-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 text-center", children: currentDialog.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: currentDialog.lines.map((line, idx) => {
          const isFirstSpeaker = line.speaker === currentDialog.lines[0].speaker;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isFirstSpeaker ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 mb-1 ml-2 mr-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] group rounded-3xl px-6 py-4 shadow-sm border ${isFirstSpeaker ? "bg-blue-50 border-blue-100 rounded-tl-sm" : "bg-white border-slate-100 rounded-tr-sm"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => tts.playTTS(line.de, isFirstSpeaker ? "Zephyr" : "Charon"),
                  className: `absolute ${isFirstSpeaker ? "-right-12" : "-left-12"} top-4 p-2 text-slate-300 hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100 bg-white shadow-sm rounded-full`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-800 font-medium mb-2", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 border-t border-slate-200/50 pt-2 mt-2", children: line.ru })
            ] })
          ] }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, optIdx) => {
      if (showResults) return;
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    };
    const calculateScore = () => {
      let score = 0;
      QUIZ_DATA.forEach((q, idx) => {
        if (answers[idx] === q.correct) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { icon: CircleQuestionMark, title: "Wissens-Check", subtitle: "Проверьте усвоение лексики, грамматики и понимание текста." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: QUIZ_DATA.map((q, qIdx) => {
        const isAnswered = answers[qIdx] !== void 0;
        const isCorrect = answers[qIdx] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-white/50 p-6 md:p-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-500 mr-2", children: [
              qIdx + 1,
              "."
            ] }),
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
            let btnClass = "bg-slate-50 hover:bg-blue-50 border-slate-200 text-slate-700 hover:border-blue-300";
            let icon = null;
            if (showResults) {
              if (optIdx === q.correct) {
                btnClass = "bg-green-100 border-green-400 text-green-800 font-medium";
                icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-green-600" });
              } else if (answers[qIdx] === optIdx) {
                btnClass = "bg-red-50 border-red-300 text-red-700";
                icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-red-500" });
              } else {
                btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
              }
            } else if (answers[qIdx] === optIdx) {
              btnClass = "bg-blue-100 border-blue-400 text-blue-800 font-medium ring-2 ring-blue-400/20";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => handleSelect(qIdx, optIdx),
                disabled: showResults,
                className: `w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between ${btnClass}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  icon
                ]
              },
              optIdx
            );
          }) }),
          showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 p-5 rounded-2xl border ${isCorrect ? "bg-green-50 border-green-100" : "bg-orange-50 border-orange-100"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-800", children: q.explanation }) })
        ] }, qIdx);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 text-center", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length !== QUIZ_DATA.length,
          className: "bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-blue-500/30 transition-all",
          children: "Проверить ответы"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/90 backdrop-blur-md inline-block px-10 py-6 rounded-3xl shadow-xl border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-3xl font-extrabold text-slate-800 mb-2", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600", children: [
            calculateScore(),
            " / ",
            QUIZ_DATA.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setShowResults(false);
              setAnswers({});
            },
            className: "mt-4 text-slate-500 hover:text-blue-600 font-medium underline underline-offset-4",
            children: "Пройти заново"
          }
        )
      ] }) })
    ] });
  };
  var ChatSection = ({ tts }) => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo! Ich bin ${activePersona.name.split(" (")[0]}. Unser Thema heute: Extremsport und Risiken. Was spricht dafür, was dagegen?`
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    const handleSend = async () => {
      if (!input.trim() || !API_KEY) return;
      const userText = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsLoading(true);
      try {
        const history = messages.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        history.push({ role: "user", parts: [{ text: userText }] });
        const payload = {
          contents: history,
          systemInstruction: {
            parts: [{ text: activePersona.prompt }]
          }
        };
        const res = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const data = await res.json();
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages((prev) => [...prev, { role: "model", text: aiText }]);
        }
      } catch (error) {
        console.error("Chat API Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, es gab einen technischen Fehler bei der Verbindung." }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto h-[800px] flex flex-col md:flex-row gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:w-80 flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-white/50 p-6 h-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-6 h-6 text-blue-500" }),
          "Собеседники"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActivePersona(p),
            className: `w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 text-left
                  ${activePersona.id === p.id ? "bg-blue-600 text-white shadow-md shadow-blue-500/30 scale-105" : "bg-slate-50 hover:bg-slate-100 text-slate-700"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-xl ${activePersona.id === p.id ? "bg-white/20" : p.bg}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: `w-6 h-6 ${activePersona.id === p.id ? "text-white" : p.color}` }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold", children: p.name.split(" (")[0] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xs ${activePersona.id === p.id ? "text-blue-100" : "text-slate-400"}`, children: (p.name.split(" (")[1] || "").replace(")", "") })
              ] })
            ]
          },
          p.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 leading-relaxed", children: "Общайтесь на немецком (B2-C1). Реплики собеседника написаны заранее." }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 bg-white/50 border-b border-slate-100 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${activePersona.bg}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.icon, { className: `w-6 h-6 ${activePersona.color}` }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 text-lg", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-1.5 text-xs text-green-600 font-medium", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500 animate-pulse" }),
              " Online"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto bg-slate-50/50 space-y-6", children: [
          messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] relative group ${m.role === "user" ? "order-1" : "order-2"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-3xl shadow-sm ${m.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "bg-white text-slate-800 border border-slate-100 rounded-bl-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "whitespace-pre-wrap", children: m.text }) }),
            m.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => tts.playTTS(m.text, activePersona.id === "mueller" ? "Kore" : "Zephyr"),
                className: "absolute -right-12 top-2 p-2 text-slate-300 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm rounded-full",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" })
              }
            )
          ] }) }, i)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 p-4 rounded-3xl rounded-bl-sm flex gap-2 shadow-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSend(),
              placeholder: `Schreibe eine Nachricht an ${activePersona.name.split(" (")[0]}...`,
              className: "w-full bg-slate-50 border border-slate-200 rounded-full pl-6 pr-16 py-4 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all text-slate-700",
              disabled: isLoading
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: handleSend,
              disabled: isLoading || !input.trim(),
              className: "absolute right-2 p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-full transition-colors shadow-md",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5 ml-0.5" })
            }
          )
        ] }) })
      ] })
    ] });
  };
  function App() {
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const tts = useTTS();
    const navItems = [
      { id: "vocab", label: "Wortschatz", icon: BookOpen },
      { id: "reading", label: "Lesen", icon: FileText },
      { id: "dialogs", label: "Dialoge", icon: MessageSquare },
      { id: "quiz", label: "Quiz", icon: CircleQuestionMark },
      { id: "chat", label: "KI-Chat", icon: Bot }
    ];
    const [activeSection, setActiveSection] = (0, import_react4.useState)(navItems[0].id);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        if (!API_KEY) return;
        try {
          const prompt = "Pixar surrealism style, wide panoramic shot. A visually striking composition split in two: on one side, an extreme athlete mid-air in a breathtaking, dangerous mountain landscape. On the other side, a calm, sterile modern hospital room or a floating hospital bed with insurance papers. The contrast between wild freedom and clinical consequence. Soft, glowing lighting, vibrant but slightly desaturated Pixar colors (blues, oranges, whites). High quality, 4k.";
          const res = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ instances: { prompt }, parameters: { sampleCount: 1 } })
            }
          );
          const data = await res.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image generation failed:", e);
        }
      };
      generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900 relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-slate-50 to-white" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed top-6 left-1/2 -translate-x-1/2 z-50 px-2 py-2 bg-white/70 backdrop-blur-xl border border-white/80 shadow-lg rounded-full flex gap-1 md:gap-2 w-max max-w-[95vw] overflow-x-auto no-scrollbar", children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActiveSection(item.id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
            className: `flex items-center gap-2 px-4 py-3 md:px-6 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300
                ${activeSection === item.id ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" : "text-slate-600 hover:bg-white hover:text-blue-600"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-4 h-4 md:w-5 md:h-5" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: item.label })
            ]
          },
          item.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "pt-32 pb-16 px-6 md:pt-40 md:pb-24", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-96 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl mb-12 bg-slate-200", children: [
            heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Extreme Sports vs Reality", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: "Generiere Visualisierung..." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 mb-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold tracking-wide uppercase", children: "B2-C1 Masterclass" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-md", children: [
                "Extremsport: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-200", children: "Freiheit oder Risiko?" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-medium", children: "Исследуйте сложную тему личной свободы и социальной ответственности на продвинутом немецком языке." })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "px-6 pb-32", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto", children: [
          activeSection === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, { tts }),
          activeSection === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { tts }),
          activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSection, { tts }),
          activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeSection === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { tts })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-10 border-t border-slate-200/60 bg-white/50 backdrop-blur-sm text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 font-medium tracking-wide", children: "Сделано 2026 Stellas Language" }) })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
