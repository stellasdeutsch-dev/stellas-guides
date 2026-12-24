/* fake-news */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData4 = {
    name: "brain-circuit",
    size: 24,
    node: [
      ["path", { d: "M12 13h4", key: "1ku699" }],
      ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
      ["path", { d: "M12 8h8", key: "1lhi5i" }],
      ["path", { d: "M12 9a4.17 4.17 0 0 1-3 4", key: "yn8q3b" }],
      ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }],
      ["path", { d: "M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518", key: "153aqy" }],
      ["circle", { cx: "16", cy: "13", r: ".5", fill: "currentColor", key: "171pis" }],
      ["circle", { cx: "18", cy: "3", r: ".5", fill: "currentColor", key: "18rz9o" }],
      ["circle", { cx: "20", cy: "21", r: ".5", fill: "currentColor", key: "bowvmt" }],
      ["circle", { cx: "20", cy: "8", r: ".5", fill: "currentColor", key: "1hyp5r" }]
    ]
  };
  __iconData4.node;
  var BrainCircuit = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData7 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData7.node;
  var CircleCheck = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData8 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData8.node;
  var CircleExclamationPoint = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData9 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData9.node;
  var CircleQuestionMark = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData10 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData10.node;
  var CircleX = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData11 = {
    name: "eye",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
          key: "1nclc0"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
    ]
  };
  __iconData11.node;
  var Eye = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var FileText = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var MessageCircle = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/newspaper.mjs
  var __iconData14 = {
    name: "newspaper",
    size: 24,
    node: [
      ["path", { d: "M15 18h-5", key: "95g1m2" }],
      ["path", { d: "M18 14h-8", key: "sponae" }],
      [
        "path",
        {
          d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",
          key: "39pd36"
        }
      ],
      ["rect", { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" }]
    ]
  };
  __iconData14.node;
  var Newspaper = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Play = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData16 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData16.node;
  var Search = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Send = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData19 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData19.node;
  var Users = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Volume2 = createLucideIcon(__iconData20);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, message: ${JSON.stringify(errorData)}`);
        }
        return response;
      } catch (error) {
        console.warn(`Attempt ${i + 1} failed: ${error.message}`);
        if (i === maxRetries - 1) throw error;
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.byteLength ?? pcmData.length;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) view.setUint8(offset + i, string.charCodeAt(i));
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);
    const pcmView = new Uint8Array(pcmData);
    for (let i = 0; i < (pcmData.byteLength ?? pcmData.length); i++) {
      view.setUint8(44 + i, pcmView[i]);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var playAudio = async (text, voiceName = "Zephyr") => {
    if (!API_KEY) {
      alert("The API key isn't set.");
      return;
    }
    try {
      const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        }
      );
      const data = await response.json();
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const binaryString = atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBlob = pcmToWav(bytes.buffer);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        audio.play();
      }
    } catch (error) {
      console.error("Audio error:", error);
    }
  };
  var VOCABULARY = [
    { word: "die Desinformation", tr: "[ˌdɛsɪnfɔʁmaˈt͡si̯oːn]", ru: "disinformation", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldExclamationPoint, { size: 24 }), ex: "Die gezielte Verbreitung von Desinformationen ist eine ernsthafte Bedrohung für demokratische Prozesse.", exRu: "The targeted spread of disinformation is a serious threat to democratic processes." },
    { word: "die Quellenkritik", tr: "[ˈkvɛlənkʁiˌtiːk]", ru: "source criticism (judging how reliable a source is)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 24 }), ex: "Im Zeitalter des Internets ist ausgeprägte Quellenkritik unerlässlich, um nicht manipuliert zu werden.", exRu: "In the age of the internet, strong source criticism is essential if you don't want to be manipulated." },
    { word: "die Echokammer", tr: "[ˈɛçoˌkamɐ]", ru: "echo chamber", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 24 }), ex: "Soziale Netzwerke fungieren oft als Echokammern, in denen Nutzer nur noch mit ihrer eigenen Meinung konfrontiert werden.", exRu: "Social networks often act as echo chambers where users only ever encounter their own opinion." },
    { word: "entlarven", tr: "[ɛntˈlaʁfn̩]", ru: "to expose, to unmask", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 24 }), ex: "Unabhängige Faktenprüfer konnten das virale Video schnell als geschickte Fälschung entlarven.", exRu: "Independent fact-checkers were quickly able to expose the viral video as a clever fake." },
    { word: "der Bestätigungsfehler", tr: "[bəˈʃtɛːtɪɡʊŋsˌfeːlɐ]", ru: "confirmation bias", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 24 }), ex: "Aufgrund des Bestätigungsfehlers neigen wir dazu, Informationen zu bevorzugen, die unser bestehendes Weltbild stützen.", exRu: "Because of confirmation bias, we tend to favor information that supports our existing worldview." },
    { word: "reißerisch", tr: "[ˈʁaɪ̯səʁɪʃ]", ru: "sensational, lurid", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { size: 24 }), ex: "Die reißerische Schlagzeile hatte kaum noch etwas mit dem eigentlichen Inhalt des Artikels zu tun.", exRu: "The sensational headline had almost nothing to do with the actual content of the article." },
    { word: "die Voreingenommenheit", tr: "[ˈfoːɐ̯ʔaɪ̯nɡəˌnɔmənhait]", ru: "bias, prejudice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 24 }), ex: "Journalisten sollten stets bemüht sein, ihre eigene Voreingenommenheit zu reflektieren und objektiv zu berichten.", exRu: "Journalists should always try to reflect on their own bias and report objectively." },
    { word: "einer Sache auf den Grund gehen", tr: "[... aʊ̯f deːn ɡʁʊnt ˈɡeːən]", ru: "to get to the bottom of something", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 24 }), ex: "Investigativjournalisten versuchen, komplexen politischen Skandalen auf den Grund zu gehen.", exRu: "Investigative journalists try to get to the bottom of complex political scandals." },
    { word: "aus dem Kontext gerissen", tr: "[aʊ̯s deːm ˈkɔntɛkst ɡəˈʁɪsn̩]", ru: "taken out of context", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 24 }), ex: "Das Zitat des Politikers wurde völlig aus dem Kontext gerissen, um Empörung zu schüren.", exRu: "The politician's quote was taken completely out of context to stir up outrage." },
    { word: "Fakten von Fiktion trennen", tr: "[ˈfaktn̩ fɔn fɪkˈt͡si̯oːn ˈtʁɛnən]", ru: "to separate fact from fiction", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 24 }), ex: "In der Informationsflut von heute ist es eine Kunst, verlässliche Fakten von bloßer Fiktion zu trennen.", exRu: "In today's flood of information, separating reliable facts from mere fiction is an art." },
    { word: "das Deepfake", tr: "[ˈdiːpˌfɛɪ̯k]", ru: "deepfake (fake video or audio)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 24 }), ex: "Mit dem Aufkommen von Deepfakes wird es immer schwieriger, authentisches Bildmaterial zu verifizieren.", exRu: "With the rise of deepfakes, it's getting harder and harder to verify authentic footage." },
    { word: "verzerren", tr: "[fɛɐ̯ˈt͡sɛʁən]", ru: "to distort", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 24 }), ex: "Gezielte Falschmeldungen können die öffentliche Wahrnehmung eines Ereignisses massiv verzerren.", exRu: "Targeted false reports can massively distort the public's perception of an event." },
    { word: "die Meinungsbildung", tr: "[ˈmaɪ̯nʊŋsˌbɪldʊŋ]", ru: "forming an opinion", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 24 }), ex: "Eine freie und pluralistische Presse ist das Rückgrat der demokratischen Meinungsbildung.", exRu: "A free and pluralistic press is the backbone of how opinions are formed in a democracy." },
    { word: "subtil", tr: "[zʊpˈtiːl]", ru: "subtle, barely noticeable", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 24 }), ex: "Moderne Propaganda arbeitet oft mit subtilen Botschaften, die nicht sofort als Manipulation erkennbar sind.", exRu: "Modern propaganda often works with subtle messages that aren't immediately recognizable as manipulation." },
    { word: "Skepsis walten lassen", tr: "[ˈskɛpsɪs ˈvaltn̩ ˈlasn̩]", ru: "to exercise skepticism", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldExclamationPoint, { size: 24 }), ex: "Bei Nachrichten aus unbekannten Quellen sollte man grundsätzlich gesunde Skepsis walten lassen.", exRu: "With news from unknown sources, you should always exercise healthy skepticism." }
  ];
  var READING_TEXT = {
    title: "Das Zeitalter der algorithmischen Illusionen",
    content: [
      {
        sentences: [
          { de: "Die Medienlandschaft hat sich im letzten Jahrzehnt radikal gewandelt.", ru: "The media landscape has changed radically over the past decade." },
          { de: "Während früher redaktionelle Gatekeeper den Informationsfluss steuerten, übernehmen heute undurchsichtige Algorithmen diese Rolle.", ru: "While editorial gatekeepers used to control the flow of information, opaque algorithms have now taken over this role." },
          { de: "Diese Systeme sind darauf programmiert, die Aufmerksamkeit der Nutzer um jeden Preis zu maximieren, was häufig zur Bevorzugung reißerischer und polarisierender Inhalte führt.", ru: "These systems are programmed to maximize users' attention at any cost, which often leads to sensational and polarizing content being favored." }
        ]
      },
      {
        sentences: [
          { de: "Eine der gravierendsten Folgen dieser Entwicklung ist das Entstehen von Filterblasen und Echokammern.", ru: "One of the most serious consequences of this development is the emergence of filter bubbles and echo chambers." },
          { de: "Nutzer werden kontinuierlich mit Inhalten versorgt, die ihre bestehenden Überzeugungen bestätigen, ein Phänomen, das psychologisch als Bestätigungsfehler bekannt ist.", ru: "Users are continually fed content that confirms their existing beliefs, a phenomenon known in psychology as confirmation bias." },
          { de: "Dadurch wird der gesellschaftliche Diskurs zunehmend fragmentiert und eine gemeinsame Basis für sachliche Debatten schwindet.", ru: "As a result, public discourse is becoming increasingly fragmented, and the common ground for objective debate is disappearing." }
        ]
      },
      {
        sentences: [
          { de: "Darüber hinaus erschweren technologische Fortschritte wie Deepfakes die Quellenkritik enorm.", ru: "On top of that, technological advances such as deepfakes make source criticism enormously difficult." },
          { de: "Wenn audiovisuelle Beweise täuschend echt manipuliert werden können, reicht das Prinzip 'Sehen heißt glauben' nicht mehr aus.", ru: "When audiovisual evidence can be manipulated so that it looks deceptively real, the principle 'seeing is believing' is no longer enough." },
          { de: "Es erfordert eine ausgeprägte Medienkompetenz, um subtile Inkonsistenzen zu erkennen und Behauptungen kritisch zu hinterfragen, bevor man sie weiterverbreitet.", ru: "It takes strong media literacy to spot subtle inconsistencies and to question claims critically before passing them on." }
        ]
      }
    ]
  };
  var DIALOGS = [
    {
      level: "Basic level",
      desc: "Two friends discuss a dubious article on social media.",
      lines: [
        { speaker: "Anna", de: "Hast du diesen Artikel über die angebliche neue Steuer gesehen? Der geht gerade viral.", ru: "Have you seen that article about the supposed new tax? It's going viral right now." },
        { speaker: "Markus", de: "Ja, aber die Schlagzeile klang extrem reißerisch. Ich bin mir nicht sicher, ob das seriös ist.", ru: "Yes, but the headline sounded extremely sensational. I'm not sure it's legit." },
        { speaker: "Anna", de: "Wirklich? Ich hätte das fast geglaubt und geteilt.", ru: "Really? I almost believed it and shared it." },
        { speaker: "Markus", de: "Schau dir mal die Quelle an. Die URL sieht merkwürdig aus. Wir sollten das lieber verifizieren, bevor wir Falschmeldungen streuen.", ru: "Take a look at the source. The URL looks odd. We'd better verify it before we spread false reports." }
      ]
    },
    {
      level: "Intermediate level",
      desc: "A student and a professor on fact-checking.",
      lines: [
        { speaker: "Student", de: "Frau Professorin, ich habe Schwierigkeiten, verlässliche Quellen für meine Hausarbeit zu finden. Im Netz gibt es so viele widersprüchliche Informationen.", ru: "Professor, I'm having trouble finding reliable sources for my term paper. There's so much contradictory information online." },
        { speaker: "Prof. Keller", de: "Das ist die Herausforderung unserer Zeit. Sie müssen konsequente Quellenkritik üben. Wer ist der Autor? Welche Intention verfolgt die Publikation?", ru: "That is the challenge of our time. You have to practice consistent source criticism. Who is the author? What is the intention behind the publication?" },
        { speaker: "Student", de: "Oft finde ich Zitate, die seriös klingen, aber ich kann den Ursprung nicht nachvollziehen.", ru: "I often find quotes that sound reputable, but I can't trace where they come from." },
        { speaker: "Prof. Keller", de: "Zitate werden häufig aus dem Kontext gerissen, um ein bestimmtes Narrativ zu bedienen. Gehen Sie den Dingen immer auf den Grund und suchen Sie die Primärquelle.", ru: "Quotes are often taken out of context to serve a particular narrative. Always get to the bottom of things and look for the primary source." }
      ]
    },
    {
      level: "Advanced level",
      desc: "An editorial meeting: publish or verify?",
      lines: [
        { speaker: "Chefredakteur", de: "Wir haben dieses brisante Video zugespielt bekommen. Die Konkurrenz schläft nicht, wir müssen es als Erste online bringen!", ru: "Someone slipped us this explosive video. The competition isn't asleep. We have to be the first to get it online!" },
        { speaker: "Faktenprüferin", de: "Ich rate zur Vorsicht. Unsere forensische Analyse deutet auf subtile Anomalien hin. Es könnte sich um ein Deepfake handeln.", ru: "I'd advise caution. Our forensic analysis points to subtle anomalies. It could be a deepfake." },
        { speaker: "Chefredakteur", de: "Aber der Nachrichtenwert ist enorm! Wenn wir warten, verlieren wir den Scoop.", ru: "But the news value is enormous! If we wait, we'll lose the scoop." },
        { speaker: "Faktenprüferin", de: "Wenn wir einer Täuschung erliegen und das ungeprüft veröffentlichen, zerstören wir unsere Glaubwürdigkeit nachhaltig. Wir dürfen nicht zur Verbreitung von Desinformation beitragen, nur um Klicks zu generieren.", ru: "If we fall for a deception and publish this unchecked, we'll do lasting damage to our credibility. We must not contribute to the spread of disinformation just to generate clicks." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "Which word best describes 'exposing' a fake news story, that is, showing it for what it is?",
      options: ["verzerren", "entlarven", "streuen", "hinterfragen"],
      ans: 1,
      exp: "Correct! The verb 'entlarven' means to unmask, to expose. 'Verzerren' means to distort, 'streuen' means to spread, 'hinterfragen' means to question."
    },
    {
      q: "What does the expression 'aus dem Kontext gerissen' mean?",
      options: ["Taken out of context", "Posted online", "Based on facts", "Far-fetched"],
      ans: 0,
      exp: "Correct. It's a classic B2-C1 set phrase. You use it when someone's words are quoted in a way that changes their original meaning."
    },
    {
      q: "Which grammatical form does German news language often use to report what someone else said (Indirekte Rede) and keep a distance from it?",
      options: ["Präteritum", "Konjunktiv II", "Konjunktiv I", "Plusquamperfekt"],
      ans: 2,
      exp: "Exactly! Konjunktiv I (e.g. 'Der Politiker sagte, er sei unschuldig') is the standard for reported speech in journalism. It shows that the writer is passing on someone else's words without vouching for them."
    },
    {
      q: "The text mentions 'der Bestätigungsfehler'. Which psychological phenomenon does it describe?",
      options: ["A bug in the algorithm's code", "The tendency to look for information that confirms our beliefs", "Being unable to tell a deepfake from the original", "A deliberate lie by a journalist"],
      ans: 1,
      exp: "Correct. The 'Bestätigungsfehler' (confirmation bias) makes us ignore facts that contradict our worldview."
    },
    {
      q: "Fill in the right preposition: 'Wir müssen diesem Vorfall ___ den Grund gehen.'",
      options: ["auf", "zu", "in", "um"],
      ans: 0,
      exp: "Correct! The idiom is 'einer Sache (Dativ) auf den Grund gehen': to get to the bottom of something."
    },
    {
      q: "Which adjective describes a headline written purely to attract clicks, often an exaggerated one?",
      options: ["subtil", "objektiv", "reißerisch", "ausgeprägt"],
      ans: 2,
      exp: "Correct! 'Reißerisch' means sensational, lurid (from the verb reißen, to tear). 'Subtil' means subtle, 'ausgeprägt' means pronounced or strong."
    }
  ];
  var CHAT_PERSONAS = [
    { id: "dr_schmidt", name: "Dr. Schmidt", role: "Medienwissenschaftler", avatar: "👨‍🏫", desc: "Academic, strict (Sie). Analyzes the media.", prompt: "Du bist Dr. Schmidt, ein deutscher Medienwissenschaftler. Du sprichst formell (Sie) auf C1 Niveau. Du bist analytisch, ernst und erklärst komplexe Konzepte zu Fake News, Filterblasen und Algorithmen. Antworte in 2-3 Sätzen. Nutze anspruchsvollen Wortschatz." },
    { id: "lena", name: "Lena", role: "Faktenprüferin", avatar: "👩‍💻", desc: "Friendly, modern (du). Fights fake news.", prompt: "Du bist Lena, eine junge, engagierte Faktenprüferin (Fact-Checker) bei einem Online-Magazin. Du sprichst informell (du) auf B2/C1 Niveau. Du bist hilfsbereit, kennst alle Tricks im Netz (Deepfakes, Clickbait) und gibst praktische Tipps, wie man Quellen checkt. Antworte in 2-3 Sätzen." },
    { id: "herr_weber", name: "Herr Weber", role: "Chefredakteur", avatar: "👨‍💼", desc: "Demanding boss (Sie). Values ethics.", prompt: "Du bist Herr Weber, ein gestresster aber sehr erfahrener Chefredakteur einer großen deutschen Tageszeitung. Du sprichst sehr formell (Sie) auf C1 Niveau. Du pochst auf journalistische Ethik, verabscheust reißerische Schlagzeilen und forderst absolute Genauigkeit. Du hast wenig Zeit. Antworte prägnant in 2 Sätzen." }
  ];
  var Header = ({ activeTab, setActiveTab }) => {
    const [heroBg, setHeroBg] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        if (!API_KEY) return;
        try {
          const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "Pixar surrealism style, a beautiful glowing crystal ball showing digital binary code and news papers, magnifying glass hovering over it, soft blue and white lighting, soft shadows, extremely high quality, clean background" }],
              parameters: { sampleCount: 1 }
            })
          });
          const data = await res.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroBg(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Hero image error", e);
        }
      };
      fetchHeroImage();
    }, []);
    const tabs = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }) },
      { id: "reading", label: "Reading", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 20 }) },
      { id: "dialogs", label: "Dialogues", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 20 }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 20 }) },
      { id: "chat", label: "Chat practice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 20 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 relative overflow-hidden rounded-3xl shadow-xl border border-white/60 bg-white/40 backdrop-blur-xl", children: [
      heroBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "absolute inset-0 opacity-20 bg-cover bg-center transition-opacity duration-1000",
          style: { backgroundImage: `url(${heroBg})` }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 p-8 sm:p-12 text-center bg-gradient-to-b from-[#0176D3]/10 to-transparent", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl sm:text-5xl font-extrabold text-[#0176D3] mb-4 tracking-tight drop-shadow-sm", children: "Fake News & Medienkompetenz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-lg sm:text-xl font-medium mb-8", children: "In-depth German (B2-C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-sm ${activeTab === tab.id ? "bg-[#0176D3] text-white shadow-md shadow-[#0176D3]/30 scale-105" : "bg-white/80 text-slate-600 hover:bg-white hover:text-[#0176D3] hover:shadow-md"}`,
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        )) })
      ] })
    ] });
  };
  var VocabularySection = () => {
    const [expandedIndex, setExpandedIndex] = (0, import_react4.useState)(null);
    const [playingId, setPlayingId] = (0, import_react4.useState)(null);
    const handlePlay = async (text, id) => {
      setPlayingId(id);
      await playAudio(text, "Fenrir");
      setPlayingId(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-500", children: VOCABULARY.map((item, idx) => {
      const isExpanded = expandedIndex === idx;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/60 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "p-6 cursor-pointer flex items-center justify-between group",
            onClick: () => setExpandedIndex(isExpanded ? null : idx),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-[#E0F2FE] text-[#0176D3] rounded-2xl group-hover:scale-110 transition-transform", children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-mono text-sm", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      handlePlay(item.word, `word-${idx}`);
                    },
                    className: "p-2 text-slate-400 hover:text-[#0176D3] hover:bg-[#E0F2FE] rounded-full transition-colors",
                    disabled: playingId === `word-${idx}`,
                    children: playingId === `word-${idx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
                  }
                ),
                isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-slate-400" })
              ] })
            ]
          }
        ),
        isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[#0176D3] font-medium mb-4", children: item.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-4 rounded-2xl shadow-sm border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-700 font-medium italic", children: [
                '"',
                item.ex,
                '"'
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePlay(item.ex, `ex-${idx}`),
                  className: "p-1.5 shrink-0 text-slate-400 hover:text-[#0176D3] hover:bg-[#E0F2FE] rounded-full transition-colors",
                  disabled: playingId === `ex-${idx}`,
                  children: playingId === `ex-${idx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 16, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, fill: "currentColor" })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-2", children: item.exRu })
          ] })
        ] })
      ] }, idx);
    }) });
  };
  var ReadingSection = () => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const playFullText = async () => {
      setIsPlaying(true);
      const fullText = READING_TEXT.content.map((p) => p.sentences.map((s) => s.de).join(" ")).join(" ");
      await playAudio(fullText, "Zephyr");
      setIsPlaying(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl border border-white animate-in fade-in slide-in-from-bottom-8 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800", children: READING_TEXT.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Tap a sentence to see a professional translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullText,
            disabled: isPlaying,
            className: "flex items-center gap-2 bg-[#0176D3] hover:bg-[#015ba6] text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-md shadow-[#0176D3]/30 shrink-0",
            children: [
              isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20, fill: "currentColor" }),
              isPlaying ? "Playing audio..." : "Play Article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg text-slate-700 leading-relaxed font-serif", children: READING_TEXT.content.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.sentences.map((s, sIdx) => {
        const id = `${pIdx}-${sIdx}`;
        const isActive = activeSentence === id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : id),
              className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-[#E0F2FE] text-[#0176D3]" : "hover:bg-slate-100"}`,
              children: [
                s.de,
                " "
              ]
            }
          ),
          isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block my-3 p-4 bg-[#F8FAFC] border-l-4 border-[#0176D3] rounded-r-xl text-base text-slate-600 font-sans shadow-sm", children: s.ru })
        ] }, sIdx);
      }) }, pIdx)) })
    ] });
  };
  var DialogsSection = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    const [playingLine, setPlayingLine] = (0, import_react4.useState)(null);
    const handlePlayLine = async (text, id, speaker) => {
      setPlayingLine(id);
      const voice = speaker === "Anna" || speaker === "Faktenprüferin" ? "Zephyr" : "Fenrir";
      await playAudio(text, voice);
      setPlayingLine(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 animate-in fade-in slide-in-from-left-8 duration-500", children: DIALOGS.map((dialog, dIdx) => {
      const isActive = activeDialog === dIdx;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-slate-200 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveDialog(isActive ? null : dIdx),
            className: "w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-[#0176D3]", children: dialog.level }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-1", children: dialog.desc })
              ] }),
              isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 24, className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 24, className: "text-slate-400" })
            ]
          }
        ),
        isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 pt-0 bg-slate-50/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mt-4", children: dialog.lines.map((line, lIdx) => {
          const id = `d${dIdx}-l${lIdx}`;
          const isPlaying = playingLine === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handlePlayLine(line.de, id, line.speaker),
                disabled: isPlaying,
                className: "mt-1 p-2 h-fit bg-[#E0F2FE] text-[#0176D3] rounded-full hover:scale-110 transition-transform shrink-0",
                children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 18, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, fill: "currentColor" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-slate-800 text-sm mb-1", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-1", children: line.ru })
            ] })
          ] }, lIdx);
        }) }) })
      ] }, dIdx);
    }) });
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, oIdx) => {
      if (showResults) return;
      setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
    };
    const calculateScore = () => {
      let score = 0;
      QUIZ_QUESTIONS.forEach((q, idx) => {
        if (answers[idx] === q.ans) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500", children: [
      QUIZ_QUESTIONS.map((q, qIdx) => {
        const isAnswered = answers[qIdx] !== void 0;
        const isCorrect = answers[qIdx] === q.ans;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-lg border border-slate-200", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6 flex gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-[#0176D3]", children: [
              qIdx + 1,
              "."
            ] }),
            " ",
            q.q
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, oIdx) => {
            const isSelected = answers[qIdx] === oIdx;
            let btnClass = "w-full text-left p-4 rounded-2xl border-2 transition-all font-medium ";
            if (showResults) {
              if (oIdx === q.ans) btnClass += "border-green-500 bg-green-50 text-green-800";
              else if (isSelected) btnClass += "border-red-500 bg-red-50 text-red-800";
              else btnClass += "border-slate-100 bg-slate-50 text-slate-400";
            } else {
              if (isSelected) btnClass += "border-[#0176D3] bg-[#E0F2FE] text-[#0176D3]";
              else btnClass += "border-slate-200 hover:border-[#0176D3]/50 bg-white text-slate-700 hover:bg-slate-50";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(qIdx, oIdx),
                disabled: showResults,
                className: btnClass,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  showResults && oIdx === q.ans && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }),
                  showResults && isSelected && oIdx !== q.ans && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
                ] })
              },
              oIdx
            );
          }) }),
          showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-5 rounded-2xl flex items-start gap-3 ${isCorrect ? "bg-green-100/50 text-green-900" : "bg-red-100/50 text-red-900"}`, children: [
            isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-600 shrink-0 mt-1" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-red-600 shrink-0 mt-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium", children: q.exp })
          ] })
        ] }, qIdx);
      }),
      !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setShowResults(true),
            disabled: Object.keys(answers).length < QUIZ_QUESTIONS.length,
            className: "bg-[#0176D3] disabled:bg-slate-300 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all",
            children: "Check answers"
          }
        ),
        Object.keys(answers).length < QUIZ_QUESTIONS.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-3", children: "Answer all the questions to finish the quiz." })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0176D3] text-white rounded-3xl p-8 text-center shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold mb-2", children: [
          "Score: ",
          calculateScore(),
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "opacity-80", children: calculateScore() === QUIZ_QUESTIONS.length ? "Great work! You've mastered the material." : "Good try! We recommend going over the vocabulary and the text again." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "mt-6 bg-white text-[#0176D3] px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors",
            children: "Take it again"
          }
        )
      ] })
    ] });
  };
  var ChatSection = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const [playingMsg, setPlayingMsg] = (0, import_react4.useState)(null);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo! Ich bin ${activePersona.name}, ${activePersona.role}. Unser Thema heute: Medienkompetenz. Womit fangen wir an?`
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    const handleSend = async () => {
      if (!input.trim() || !API_KEY) {
        if (!API_KEY) alert("The API key isn't set!");
        return;
      }
      const userText = input.trim();
      setInput("");
      const newHistory = [...messages, { role: "user", text: userText }];
      setMessages(newHistory);
      setIsTyping(true);
      try {
        const apiHistory = newHistory.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: activePersona.prompt }] },
              contents: apiHistory
            })
          }
        );
        const data = await response.json();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiResponse) {
          setMessages([...newHistory, { role: "model", text: aiResponse }]);
        }
      } catch (error) {
        console.error("Chat error:", error);
        setMessages([...newHistory, { role: "model", text: "Entschuldigung, es gab einen Verbindungsfehler. Bitte versuchen Sie es später noch einmal." }]);
      } finally {
        setIsTyping(false);
      }
    };
    const handlePlayTTS = async (text, id) => {
      setPlayingMsg(id);
      let voice = "Fenrir";
      if (activePersona.id === "lena") voice = "Zephyr";
      if (activePersona.id === "dr_schmidt") voice = "Iapetus";
      await playAudio(text, voice);
      setPlayingMsg(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto h-[800px] flex flex-col md:flex-row gap-6 animate-in fade-in zoom-in-95 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-1/3 flex flex-col gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 px-2", children: "Pick a partner:" }),
        CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActivePersona(p),
            className: `p-5 rounded-3xl text-left border-2 transition-all flex items-start gap-4 ${activePersona.id === p.id ? "bg-white border-[#0176D3] shadow-lg scale-105" : "bg-white/50 border-transparent hover:bg-white/80 hover:shadow-md"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl bg-slate-100 rounded-full p-2", children: p.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-slate-800 text-lg", children: p.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[#0176D3] font-medium text-sm mb-1", children: p.role }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-xs leading-tight", children: p.desc })
              ] })
            ]
          },
          p.id
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl bg-white shadow-sm rounded-full p-2", children: activePersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-bold text-slate-800 text-lg", children: [
              "Chat mit ",
              activePersona.name
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500 font-medium", children: "B2-C1 German" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
          messages.map((msg, idx) => {
            const isAI = msg.role === "model";
            const id = `msg-${idx}`;
            const isPlaying = playingMsg === id;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isAI ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex gap-3 ${isAI ? "flex-row" : "flex-row-reverse"}`, children: [
              isAI && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePlayTTS(msg.text, id),
                  disabled: isPlaying,
                  className: "h-10 w-10 shrink-0 bg-[#E0F2FE] text-[#0176D3] rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm",
                  children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 18, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-3xl shadow-sm text-[15px] leading-relaxed ${isAI ? "bg-white text-slate-800 border border-slate-100 rounded-tl-none" : "bg-[#0176D3] text-white rounded-tr-none"}`, children: msg.text })
            ] }) }, idx);
          }),
          isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 p-4 rounded-3xl rounded-tl-none shadow-sm flex gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-slate-50 border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "textarea",
              {
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                },
                placeholder: `Schreibe eine Nachricht an ${activePersona.name}...`,
                className: "w-full bg-white border border-slate-200 rounded-2xl pl-5 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-[#0176D3]/50 focus:border-[#0176D3] resize-none shadow-inner",
                rows: "2"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: isTyping || !input.trim(),
                className: "absolute right-3 top-3 p-3 bg-[#0176D3] text-white rounded-xl hover:bg-[#015ba6] disabled:bg-slate-300 transition-colors shadow-md",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs text-slate-400 mt-2", children: 'Write only in German. Try to use words from the "Vocabulary" section.' })
        ] })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-slate-100 bg-gradient-to-br from-[#E0F2FE]/50 to-slate-100 font-sans text-slate-800 p-4 sm:p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "min-h-[500px]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-16 text-center text-slate-400 text-sm font-medium pb-8", children: "Made in 2026 by Stellas Language" })
    ] }) });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
