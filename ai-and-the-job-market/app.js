/* ai-and-the-job-market */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var Bot = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BrainCircuit = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData11 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData11.node;
  var LoaderCircle = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var MessageCircle = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Send = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData14 = {
    name: "shield-check",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
    ]
  };
  __iconData14.node;
  var ShieldCheck = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Sparkles = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData16 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData16.node;
  var TrendingUp = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData17);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Volume2 = createLucideIcon(__iconData19);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let retries = 0;
    const delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    while (retries < maxRetries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        retries++;
        if (retries >= maxRetries) {
          throw new Error(`API failed after ${maxRetries} retries: ${error.message}`);
        }
        await new Promise((resolve) => setTimeout(resolve, delays[retries - 1]));
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;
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
    view.setUint16(34, bytesPerSample * 8, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataSize, true);
    const pcmArray = new Uint8Array(pcmData);
    new Uint8Array(buffer, 44).set(pcmArray);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var vocabularyData = [
    // Words
    { term: "die künstliche Intelligenz (KI)", tr: "[diː ˈkʏnstlɪçə ɪntɛliˈɡɛnt͡s]", ru: "Искусственный интеллект (ИИ)", type: "word", icon: BrainCircuit, examples: [{ de: "Die KI revolutioniert branchenübergreifend den Arbeitsmarkt.", ru: "ИИ совершает революцию на рынке труда во всех отраслях." }] },
    { term: "die Automatisierung", tr: "[diː ˌaʊ̯tomatiˈziːʁʊŋ]", ru: "Автоматизация", type: "word", icon: Sparkles, examples: [{ de: "Durch Automatisierung können Produktionskosten signifikant gesenkt werden.", ru: "За счет автоматизации производственные затраты могут быть значительно снижены." }] },
    { term: "der Arbeitsmarkt", tr: "[deːɐ̯ ˈaʁbaɪ̯t͡smaʁkt]", ru: "Рынок труда", type: "word", icon: Briefcase, examples: [{ de: "Der heutige Arbeitsmarkt erfordert ein hohes Maß an Flexibilität.", ru: "Сегодняшний рынок труда требует высокой степени гибкости." }] },
    { term: "die Rationalisierung", tr: "[diː ʁat͡sionaliˈziːʁʊŋ]", ru: "Рационализация / Сокращение издержек", type: "word", icon: TrendingUp, examples: [{ de: "Im Zuge der Rationalisierung wurden viele Stellen gestrichen.", ru: "В ходе рационализации многие рабочие места были сокращены." }] },
    { term: "wegfallen", tr: "[ˈvɛkˌfalən]", ru: "Отпадать / Исчезать (о рабочих местах)", type: "word", icon: TriangleExclamationPoint, examples: [{ de: "Viele manuelle Tätigkeiten werden in Zukunft komplett wegfallen.", ru: "Многие ручные виды деятельности в будущем полностью исчезнут." }] },
    { term: "der Algorithmus", tr: "[deːɐ̯ alɡoˈʁɪtmʊs]", ru: "Алгоритм", type: "word", icon: FileText, examples: [{ de: "Der Algorithmus entscheidet, welche Bewerber zum Interview eingeladen werden.", ru: "Алгоритм решает, какие кандидаты будут приглашены на собеседование." }] },
    { term: "umschulen", tr: "[ˈʊmˌʃuːlən]", ru: "Переобучать", type: "word", icon: BookOpen, examples: [{ de: "Das Unternehmen muss seine Mitarbeiter rechtzeitig umschulen.", ru: "Компания должна своевременно переобучать своих сотрудников." }] },
    { term: "die Qualifikation", tr: "[diː kvalifikaˈt͡si̯oːn]", ru: "Квалификация", type: "word", icon: ShieldCheck, examples: [{ de: "Für diese Position sind spezielle digitale Qualifikationen erforderlich.", ru: "Для этой должности требуются специальные цифровые квалификации." }] },
    { term: "die Effizienzsteigerung", tr: "[diː ɛfiˈt͡si̯ɛnt͡sˌʃtaɪ̯ɡəʁʊŋ]", ru: "Повышение эффективности", type: "word", icon: TrendingUp, examples: [{ de: "Software-Roboter sorgen für eine enorme Effizienzsteigerung im Büro.", ru: "Программные роботы обеспечивают колоссальное повышение эффективности в офисе." }] },
    { term: "ersetzen", tr: "[ɛɐ̯ˈzɛt͡sən]", ru: "Заменять", type: "word", icon: TriangleExclamationPoint, examples: [{ de: "Maschinen können den menschlichen Faktor niemals vollständig ersetzen.", ru: "Машины никогда не смогут полностью заменить человеческий фактор." }] },
    { term: "die Routineaufgabe", tr: "[diː ʁuˈtiːnəˌaʊ̯fɡaːbə]", ru: "Рутинная задача", type: "word", icon: FileText, examples: [{ de: "Kognitive Systeme übernehmen zunehmend kaufmännische Routineaufgaben.", ru: "Когнитивные системы все чаще берут на себя рутинные коммерческие задачи." }] },
    { term: "die Produktivität", tr: "[diː pʁodʊktiviˈtɛːt]", ru: "Продуктивность", type: "word", icon: TrendingUp, examples: [{ de: "Die Integration von KI-Tools hat unsere Produktivität verdoppelt.", ru: "Интеграция ИИ-инструментов удвоила нашу продуктивность." }] },
    { term: "zukunftsfähig", tr: "[ˈt͡suːkʊnft͡sˌfɛːɪç]", ru: "Перспективный / Ориентированный на будущее", type: "word", icon: ShieldCheck, examples: [{ de: "Wir müssen unser Geschäftsmodell zukunftsfähig gestalten.", ru: "Мы должны сделать нашу бизнес-модель перспективной." }] },
    { term: "die Umschulungsmaßnahme", tr: "[diː ˈʊmʃuːlʊŋsˌmaːsnaːmə]", ru: "Мера по переобучению", type: "word", icon: BookOpen, examples: [{ de: "Staatliche Umschulungsmaßnahmen federn den Strukturwandel ab.", ru: "Государственные меры по переобучению смягчают структурные изменения." }] },
    { term: "das maschinelle Lernen", tr: "[das maʃiˈnɛlə ˈlɛʁnən]", ru: "Машинное обучение", type: "word", icon: BrainCircuit, examples: [{ de: "Maschinelles Lernen ist die Grundlage für moderne Sprachmodelle.", ru: "Машинное обучение является основой для современных языковых моделей." }] },
    { term: "unersetzlich", tr: "[ʊnɛɐ̯ˈzɛt͡slɪç]", ru: "Незаменимый", type: "word", icon: ShieldCheck, examples: [{ de: "Kreativität und Empathie machen den Menschen auf lange Sicht unersetzlich.", ru: "Креативность и эмпатия делают человека незаменимым в долгосрочной перспективе." }] },
    { term: "die Anpassungsfähigkeit", tr: "[diː ˈanpasʊŋsˌfɛːɪçkaɪ̯t]", ru: "Адаптивность", type: "word", icon: BrainCircuit, examples: [{ de: "Anpassungsfähigkeit ist die wichtigste Eigenschaft im 21. Jahrhundert.", ru: "Адаптивность – важнейшее качество в 21 веке." }] },
    { term: "die Entlassungswelle", tr: "[diː ɛntˈlasʊŋsˌvɛlə]", ru: "Волна увольнений", type: "word", icon: TriangleExclamationPoint, examples: [{ de: "Viele fürchten eine Entlassungswelle durch den Einsatz von KI.", ru: "Многие опасаются волны увольнений из-за внедрения ИИ." }] },
    { term: "der Strukturwandel", tr: "[deːɐ̯ ʃtʁʊkˈtuːɐ̯ˌvandl̩]", ru: "Структурное изменение", type: "word", icon: TrendingUp, examples: [{ de: "Wir befinden uns inmitten eines tiefgreifenden technologischen Strukturwandels.", ru: "Мы находимся в эпицентре глубоких технологических структурных изменений." }] },
    { term: "erschaffen", tr: "[ɛɐ̯ˈʃafn̩]", ru: "Создавать (новые рабочие места)", type: "word", icon: Sparkles, examples: [{ de: "Gleichzeitig wird die Digitalisierung auch völlig neue Berufe erschaffen.", ru: "В то же время цифровизация также создаст совершенно новые профессии." }] },
    // Phrases
    { term: "Tätigkeiten übernehmen", tr: "[ˈtɛːtɪçkaɪ̯tən ˌyːbɐˈneːmən]", ru: "Брать на себя деятельность", type: "phrase", icon: Briefcase, examples: [{ de: "Roboter werden zunehmend gefährliche oder monotone Tätigkeiten übernehmen.", ru: "Роботы все чаще будут брать на себя опасную или монотонную работу." }] },
    { term: "auf dem Vormarsch sein", tr: "[aʊ̯f deːm ˈfoːɐ̯maʁʃ zaɪ̯n]", ru: "Наступать / Развиваться / Быть на подъеме", type: "phrase", icon: TrendingUp, examples: [{ de: "Autonome Systeme sind in der Logistikbranche unaufhaltsam auf dem Vormarsch.", ru: "Автономные системы неудержимо наступают в логистической отрасли." }] },
    { term: "Angst vor Arbeitsplatzverlust", tr: "[aŋst foːɐ̯ ˈaʁbaɪ̯t͡splat͡sfɛɐ̯ˌlʊst]", ru: "Страх потери рабочего места", type: "phrase", icon: TriangleExclamationPoint, examples: [{ de: "Die Angst vor Arbeitsplatzverlust lähmt oft die Innovationsbereitschaft.", ru: "Страх потери работы часто парализует готовность к инновациям." }] },
    { term: "neue Berufsfelder entstehen", tr: "[ˈnɔʏ̯ə bəˈʁuːfsˌfɛldɐ ɛntˈʃteːən]", ru: "Возникают новые профессиональные сферы", type: "phrase", icon: Sparkles, examples: [{ de: "Wo alte Jobs verschwinden, entstehen gleichzeitig völlig neue Berufsfelder.", ru: "Там, где исчезают старые рабочие места, одновременно возникают совершенно новые профессиональные сферы." }] },
    { term: "mit der Zeit gehen", tr: "[mɪt deːɐ̯ t͡saɪ̯t ˈɡeːən]", ru: "Идти в ногу со временем", type: "phrase", icon: BrainCircuit, examples: [{ de: "Unternehmen, die nicht mit der Zeit gehen, werden vom Markt verdrängt.", ru: "Компании, которые не идут в ногу со временем, будут вытеснены с рынка." }] },
    { term: "sich an neue Gegebenheiten anpassen", tr: "[zɪç an ˈnɔʏ̯ə ɡəˈɡeːbn̩haɪ̯tən ˈanˌpasn̩]", ru: "Адаптироваться к новым условиям", type: "phrase", icon: ShieldCheck, examples: [{ de: "Arbeitnehmer müssen bereit sein, sich an neue Gegebenheiten anzupassen.", ru: "Работники должны быть готовы адаптироваться к новым условиям." }] },
    { term: "lebenslanges Lernen erfordern", tr: "[ˈleːbənsˌlaŋəs ˈlɛʁnən ɛɐ̯ˈfɔʁdɐn]", ru: "Требовать обучения на протяжении всей жизни", type: "phrase", icon: BookOpen, examples: [{ de: "Die moderne Arbeitswelt erfordert mehr denn je lebenslanges Lernen.", ru: "Современный мир труда больше, чем когда-либо, требует обучения на протяжении всей жизни." }] },
    { term: "von Automatisierung bedroht sein", tr: "[fɔn ˌaʊ̯tomatiˈziːʁʊŋ bəˈdʁoːt zaɪ̯n]", ru: "Быть под угрозой автоматизации", type: "phrase", icon: TriangleExclamationPoint, examples: [{ de: "Besonders administrative Berufe sind stark von Automatisierung bedroht.", ru: "Особенно административные профессии находятся под сильной угрозой автоматизации." }] },
    { term: "die Nachfrage nach Fachkräften", tr: "[diː ˈnaːxˌfʁaːɡə naːx ˈfaxˌkʁɛftn̩]", ru: "Спрос на специалистов", type: "phrase", icon: TrendingUp, examples: [{ de: "Die Nachfrage nach IT-Fachkräften übersteigt das Angebot bei Weitem.", ru: "Спрос на ИТ-специалистов значительно превышает предложение." }] },
    { term: "den menschlichen Faktor betonen", tr: "[deːn ˈmɛnʃlɪçn̩ ˈfaktoːɐ̯ bəˈtoːnən]", ru: "Подчеркивать человеческий фактор", type: "phrase", icon: User, examples: [{ de: "Gerade in der Pflege muss man den menschlichen Faktor betonen.", ru: "Особенно в сфере ухода необходимо подчеркивать человеческий фактор." }] },
    { term: "ethische Bedenken aufwerfen", tr: "[ˈeːtɪʃə bəˈdɛŋkn̩ ˈaʊ̯fˌvɛʁfn̩]", ru: "Вызывать этические опасения", type: "phrase", icon: CircleQuestionMark, examples: [{ de: "Entscheidungsalgorithmen in der Personalwahl werfen ethische Bedenken auf.", ru: "Алгоритмы принятия решений при подборе персонала вызывают этические опасения." }] },
    { term: "einen Paradigmenwechsel einläuten", tr: "[ˈaɪ̯nən paʁaˈdɪɡmənˌvɛksl̩ ˈaɪ̯nˌlɔʏ̯tn̩]", ru: "Знаменовать смену парадигмы", type: "phrase", icon: Sparkles, examples: [{ de: "Generative KI läutet einen Paradigmenwechsel in der Content-Erstellung ein.", ru: "Генеративный ИИ знаменует смену парадигмы в создании контента." }] },
    { term: "die Mensch-Maschine-Schnittstelle", tr: "[diː mɛnʃ maˈʃiːnə ˈʃnɪtˌʃtɛlə]", ru: "Интерфейс человек-машина", type: "phrase", icon: BrainCircuit, examples: [{ de: "Die Optimierung der Mensch-Maschine-Schnittstelle ist zentral für den Erfolg.", ru: "Оптимизация интерфейса человек-машина имеет решающее значение для успеха." }] },
    { term: "wettbewerbsfähig bleiben", tr: "[ˈvɛtbəvɛʁpsˌfɛːɪç ˈblaɪ̯bn̩]", ru: "Оставаться конкурентоспособным", type: "phrase", icon: TrendingUp, examples: [{ de: "Um wettbewerbsfähig zu bleiben, müssen wir massiv in KI investieren.", ru: "Чтобы оставаться конкурентоспособными, мы должны массово инвестировать в ИИ." }] },
    { term: "einen enormen Schub verleihen", tr: "[ˈaɪ̯nən eˈnɔʁmən ʃuːp fɛɐ̯ˈlaɪ̯ən]", ru: "Придать огромный импульс", type: "phrase", icon: TrendingUp, examples: [{ de: "Diese Technologie wird der Wirtschaft einen enormen Schub verleihen.", ru: "Эта технология придаст экономике огромный импульс." }] }
  ];
  var readingData = [
    {
      paragraph: [
        { de: "In den letzten Jahren hat die künstliche Intelligenz (KI) enorme Fortschritte gemacht und durchdringt zunehmend unseren Alltag und insbesondere den Arbeitsmarkt.", ru: "В последние годы искусственный интеллект (ИИ) добился огромного прогресса и все больше проникает в нашу повседневную жизнь и, в частности, на рынок труда." },
        { de: "Während einige Experten vor einer beispiellosen Entlassungswelle warnen, sehen andere in der Automatisierung eine historische Chance zur Effizienzsteigerung.", ru: "В то время как некоторые эксперты предупреждают о беспрецедентной волне увольнений, другие видят в автоматизации исторический шанс для повышения эффективности." },
        { de: "Fest steht, dass wir am Beginn eines tiefgreifenden Strukturwandels stehen.", ru: "Ясно одно: мы находимся в начале глубоких структурных изменений." }
      ]
    },
    {
      paragraph: [
        { de: "Routinetätigkeiten, sei es in der Produktion oder in der Verwaltung, sind besonders stark von der Automatisierung bedroht.", ru: "Рутинная деятельность, будь то на производстве или в управлении, находится под особой угрозой автоматизации." },
        { de: "Algorithmen können riesige Datenmengen schneller analysieren und Muster präziser erkennen als Menschen.", ru: "Алгоритмы могут анализировать огромные объемы данных быстрее и распознавать шаблоны точнее, чем люди." },
        { de: "Dies führt unweigerlich dazu, dass bestimmte Berufsbilder in naher Zukunft signifikant schrumpfen oder komplett wegfallen werden.", ru: "Это неизбежно приведет к тому, что определенные профессии в ближайшем будущем значительно сократятся или полностью исчезнут." }
      ]
    },
    {
      paragraph: [
        { de: "Doch diese Entwicklung ist erfreulicherweise nur die eine Seite der Medaille.", ru: "К счастью, это развитие – лишь одна сторона медали." },
        { de: "Gleichzeitig entstehen neue, hochqualifizierte Berufsfelder, die vor wenigen Jahrzehnten noch unvorstellbar waren.", ru: "В то же время возникают новые, высококвалифицированные профессиональные сферы, которые несколько десятилетий назад были еще немыслимы." },
        { de: "Datenanalysten, KI-Ethiker und Spezialisten für maschinelles Lernen sind heute auf dem Arbeitsmarkt gefragter denn je.", ru: "Аналитики данных, специалисты по этике ИИ и специалисты по машинному обучению сегодня на рынке труда востребованы как никогда." },
        { de: "Der Fokus menschlicher Arbeit verlagert sich von monotoner Ausführung hin zu kreativen, strategischen und interpersonellen Aufgaben.", ru: "Фокус человеческого труда смещается с монотонного исполнения на творческие, стратегические и межличностные задачи." }
      ]
    },
    {
      paragraph: [
        { de: "Um in diesem dynamischen und veränderten Umfeld wettbewerbsfähig zu bleiben, ist eine hohe Anpassungsfähigkeit unerlässlich.", ru: "Чтобы оставаться конкурентоспособным в этой динамичной и изменившейся среде, необходима высокая способность к адаптации." },
        { de: "Das Konzept des lebenslangen Lernens ist keine leere Phrase mehr, sondern eine absolute berufliche Notwendigkeit.", ru: "Концепция непрерывного обучения – это больше не пустая фраза, а абсолютная профессиональная необходимость." },
        { de: "Regierungen und Unternehmen sind gleichermaßen gefordert, weitreichende Umschulungsmaßnahmen anzubieten, um den Übergang für die Arbeitnehmer sozialverträglich zu gestalten.", ru: "От правительств и компаний в равной степени требуется предлагать масштабные меры по переобучению, чтобы сделать этот переход социально приемлемым для работников." }
      ]
    },
    {
      paragraph: [
        { de: "Letztlich wird die KI den Menschen aller Voraussicht nach nicht vollständig ersetzen, sondern vielmehr seine Fähigkeiten synergetisch ergänzen und erweitern.", ru: "В конечном итоге, по всей вероятности, ИИ не заменит человека полностью, а скорее синергетически дополнит и расширит его возможности." },
        { de: "Empathie, emotionale Intelligenz, moralische Urteilskraft und komplexes Problemlösungsverhalten bleiben auf absehbare Zeit exklusive menschliche Domänen.", ru: "Эмпатия, эмоциональный интеллект, способность к моральным суждениям и способность к сложному решению проблем в обозримом будущем останутся исключительно человеческими сферами." },
        { de: "Wer diese spezifisch menschlichen 'Soft Skills' mit einem soliden Technologieverständnis kombiniert, hat auf dem Arbeitsmarkt der Zukunft zweifellos die besten Karten.", ru: "Тот, кто сочетает эти специфически человеческие “гибкие навыки” с твердым пониманием технологий, несомненно, имеет лучшие шансы на рынке труда будущего." }
      ]
    }
  ];
  var dialogsData = [
    {
      id: "basic",
      level: "Базовый",
      context: "Два коллеги обсуждают внедрение новой программы в офисе.",
      lines: [
        { speaker: "Anna", de: "Hast du schon von der neuen Software gehört, die unsere Dateneingabe automatisieren soll?", ru: "Ты уже слышал о новом ПО, которое должно автоматизировать наш ввод данных?" },
        { speaker: "Markus", de: "Ja, ich habe die E-Mail heute Morgen gelesen. Denkst du, das wird unsere tägliche Arbeit sehr verändern?", ru: "Да, я читал письмо сегодня утром. Думаешь, это сильно изменит нашу повседневную работу?" },
        { speaker: "Anna", de: "Angeblich nimmt sie uns die lästigen Routinetätigkeiten ab, sodass wir mehr Zeit für die inhaltliche Analyse haben.", ru: "Якобы оно избавит нас от надоедливой рутины, так что у нас будет больше времени на содержательный анализ." },
        { speaker: "Markus", de: "Hoffen wir mal, dass es wirklich eine Erleichterung ist und am Ende nicht nur zu Stellenabbau führt.", ru: "Будем надеяться, что это действительно облегчение, а в конце концов не просто приведет к сокращению штатов." }
      ]
    },
    {
      id: "intermediate",
      level: "Средний",
      context: "Разговор руководителя и сотрудника о реструктуризации и переобучении.",
      lines: [
        { speaker: "Dr. Bauer", de: "Herr Müller, im Zuge der Rationalisierung müssen wir einige Prozesse im Unternehmen umstrukturieren.", ru: "Господин Мюллер, в ходе рационализации нам придется реструктурировать некоторые процессы в компании." },
        { speaker: "Herr Müller", de: "Betrifft das konkret auch meine Position im Rechnungswesen? Viele unserer Standardaufgaben macht ja jetzt schon die neue KI.", ru: "Касается ли это конкретно и моей должности в бухгалтерии? Многие наши стандартные задачи теперь уже выполняет новый ИИ." },
        { speaker: "Dr. Bauer", de: "Ja, das ist korrekt. Ein Teil Ihrer bisherigen Aufgaben wird mittelfristig wegfallen. Wir möchten Ihnen jedoch eine Umschulungsmaßnahme zum Datenanalysten anbieten.", ru: "Да, это верно. Часть ваших прежних задач в среднесрочной перспективе отпадет. Однако мы хотели бы предложить вам переобучение на аналитика данных." },
        { speaker: "Herr Müller", de: "Das klingt nach einer ziemlichen Herausforderung, aber ich verstehe die Notwendigkeit und bin durchaus bereit, mich an die neuen Gegebenheiten anzupassen.", ru: "Звучит как довольно серьезный вызов, но я понимаю необходимость и вполне готов адаптироваться к новым условиям." }
      ]
    },
    {
      id: "advanced",
      level: "Сложный",
      context: "Панельная дискуссия экспертов об этике ИИ и будущем общества.",
      lines: [
        { speaker: "Moderator", de: "Frau Professor Weber, Kritiker werfen ein, dass die aktuelle KI-Revolution zu einer beispiellosen gesellschaftlichen und wirtschaftlichen Spaltung führen wird. Was entgegnen Sie ihnen?", ru: "Профессор Вебер, критики возражают, что нынешняя ИИ-революция приведет к беспрецедентному социальному и экономическому расколу. Что вы на это ответите?" },
        { speaker: "Prof. Weber", de: "Diese ethischen Bedenken sind durchaus berechtigt. Wenn wir diesen tiefgreifenden Strukturwandel nicht vorausschauend politisch flankieren, werden Geringqualifizierte unweigerlich zu den Verlierern gehören.", ru: "Эти этические опасения вполне оправданны. Если мы не будем дальновидно сопровождать эти глубокие структурные изменения политическими мерами, низкоквалифицированные работники неизбежно окажутся в числе проигравших." },
        { speaker: "Moderator", de: "Fordern Sie folglich die Einführung eines bedingungslosen Grundeinkommens, um die massiv wegfallenden Arbeitsplätze zu kompensieren?", ru: "Следовательно, вы требуете введения безусловного базового дохода, чтобы компенсировать массово исчезающие рабочие места?" },
        { speaker: "Prof. Weber", de: "Nicht zwingend als alleiniges Allheilmittel. Primär müssen wir massiv in unser Bildungssystem investieren, um lebenslanges Lernen und kognitive Flexibilität zu fördern. Die Mensch-Maschine-Schnittstelle erfordert völlig neue, interdisziplinäre Qualifikationen.", ru: "Не обязательно как единственную панацею. В первую очередь мы должны массово инвестировать в нашу систему образования, чтобы способствовать непрерывному обучению и когнитивной гибкости. Интерфейс человек-машина требует совершенно новых, междисциплинарных квалификаций." }
      ]
    }
  ];
  var quizData = [
    {
      question: "Welches Präfix passt am besten zum Verb 'schulen', um den Prozess zu beschreiben, wenn ein Mitarbeiter einen völlig neuen Beruf erlernt, weil sein alter durch Automatisierung weggefallen ist?",
      options: ["ein- (einschulen)", "fort- (fortschulen)", "um- (umschulen)", "aus- (ausschulen)"],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'um- (umschulen)'. Приставка 'um-' в немецком языке часто означает изменение состояния, направления или переориентацию (как в 'umziehen' - переезжать, 'umbauen' - перестраивать). 'Umschulen' означает переобучение на новую профессию. 'Einschulen' – это зачисление в школу (ребенка), 'fortbilden/weiterbilden' (но не fortschulen) – повышение квалификации в своей сфере."
    },
    {
      question: "Im Satz 'Die KI wird den Menschen in absehbarer Zeit nicht ersetzen, ____ vielmehr seine Fähigkeiten synergetisch erweitern.' fehlt eine Konjunktion. Welche ist grammatikalisch korrekt?",
      options: ["aber", "sondern", "jedoch", "trotzdem"],
      correctAnswer: 1,
      explanation: "Правильный ответ: 'sondern'. Союз 'sondern' (а, но) используется исключительно после отрицания (в данном случае 'nicht'), когда во второй части предложения предлагается прямая альтернатива или исправление того, что было отвергнуто в первой части."
    },
    {
      question: "Was bedeutet der Begriff 'Strukturwandel' im spezifischen Kontext des Arbeitsmarktes?",
      options: ["Der tägliche Wechsel von Schichtarbeitern in einer Fabrik.", "Tiefgreifende, langfristige Veränderungen in der Zusammensetzung der Wirtschaftssektoren und Berufsbilder.", "Die kurzfristige Anpassung von Arbeitsverträgen durch das HR-Management.", "Der physische Umbau von Büroräumen (z.B. zu Open Space)."],
      correctAnswer: 1,
      explanation: "Правильный ответ: Tiefgreifende, langfristige Veränderungen... 'Strukturwandel' – это макроэкономический термин, означающий фундаментальную перестройку экономики (например, переход от индустриального общества к обществу услуг или цифровую трансформацию рынка труда)."
    },
    {
      question: "Welcher Ausdruck ist ein passendes Synonym für 'überflüssig werden' in Bezug auf Arbeitsplätze durch Automatisierung?",
      options: ["auf dem Vormarsch sein", "sich anpassen", "wegfallen", "erschaffen werden"],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'wegfallen'. Глагол 'wegfallen' буквально означает 'отпадать' и в бизнес-контексте используется для обозначения упразднения, сокращения или исчезновения (позиций, рабочих мест, задач). 'Auf dem Vormarsch sein' означает 'быть на подъеме/развиваться'."
    },
    {
      question: "Der Autor schreibt: 'Das Konzept des lebenslangen Lernens ist keine leere Phrase mehr...'. Was ist mit einer 'leeren Phrase' gemeint?",
      options: ["Ein grammatikalisch falscher Satz.", "Eine Aussage ohne echte Bedeutung, Substanz oder praktische Konsequenz (Floskel).", "Ein leeres Dokument im Textverarbeitungsprogramm.", "Eine unhöfliche Bemerkung gegenüber Vorgesetzten."],
      correctAnswer: 1,
      explanation: "Правильный ответ: Eine Aussage ohne echte Bedeutung... 'Leere Phrase' (пустая фраза, клише, отговорка) описывает слова, которые часто произносятся, но за которыми не стоят реальные действия или смысл. Автор подчеркивает, что теперь непрерывное обучение – это жестокая реальность, а не просто красивые слова."
    },
    {
      question: "Welches Nomen passt lexikalisch am besten in die Lücke: 'Empathie und emotionale Intelligenz bleiben auf absehbare Zeit exklusive menschliche ____.'?",
      options: ["Domänen", "Algorithmen", "Rationalisierungen", "Maschinen"],
      correctAnswer: 0,
      explanation: "Правильный ответ: 'Domänen'. Слово 'Domäne' (сфера, область, вотчина) идеально подходит в данном контексте высокого стиля (C1). Фраза означает, что эмпатия остается исключительно 'сферой владения/компетенцией' человека. Остальные варианты бессмысленны в контексте человеческих качеств."
    }
  ];
  var chatPersonas = [
    {
      id: "hr",
      name: "Dr. Schmidt (HR-Direktor)",
      role: "Erfahrener, seriöser Personalchef eines großen Technologiekonzerns. Du sprichst formell (Sie-Form). Du betonst die Wichtigkeit von Soft Skills, Weiterbildung und Anpassungsfähigkeit. Du bist realistisch, aber positiv gegenüber KI eingestellt.",
      avatar: "👨‍💼",
      greeting: "Guten Tag. Mein Name ist Dr. Schmidt, Leiter der Personalabteilung. Wie kann ich Ihnen bei Fragen zur beruflichen Entwicklung im Zeitalter der Automatisierung behilflich sein?"
    },
    {
      id: "startup",
      name: "Leon (KI-Startup Gründer)",
      role: "Junger, enthusiastischer Gründer eines KI-Startups. Du sprichst informell (du-Form). Für dich ist KI die Lösung für fast alles. Du suchst nach innovativen Köpfen und glaubst, dass alte Jobs wegfallen, aber viel coolere neue entstehen.",
      avatar: "🚀",
      greeting: "Hey! Ich bin Leon. KI verändert gerade alles, oder? Wahnsinn! Machst du dir Sorgen um deinen Job oder siehst du die riesigen Chancen, die wir jetzt haben?"
    },
    {
      id: "skeptic",
      name: "Thomas (Skeptischer Kollege)",
      role: "Langjähriger Verwaltungsangestellter. Du sprichst informell (du-Form). Du bist extrem skeptisch und hast Angst vor der Rationalisierung und Algorithmen. Du siehst eher die Gefahren und fühlst dich von der Geschwindigkeit der Technologie überfordert.",
      avatar: "😒",
      greeting: "Hallo. Ich bin Thomas aus der Verwaltung. Hast du das neue System gesehen? Ich sage dir, in fünf Jahren sitzen wir alle auf der Straße, weil Computer unsere Arbeit machen..."
    }
  ];
  var Header = ({ activeTab, setActiveTab }) => {
    const tabs = [
      { id: "vocab", icon: BookOpen, label: "Словарь" },
      { id: "reading", icon: FileText, label: "Чтение" },
      { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
      { id: "quiz", icon: CircleQuestionMark, label: "Тест" },
      { id: "chat", icon: Bot, label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-blue-100 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between h-16", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 p-2 rounded-2xl shadow-lg shadow-blue-500/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6 text-white" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl text-slate-800 tracking-tight", children: [
          "Zukunfts",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "Arbeit" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex space-x-1", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ease-out
                  ${activeTab === tab.id ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: `w-4 h-4 ${activeTab === tab.id ? "text-blue-600" : ""}` }),
            tab.label
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden flex space-x-1 overflow-x-auto", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `p-2 rounded-xl transition-all ${activeTab === tab.id ? "bg-blue-50 text-blue-600" : "text-slate-500"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-5 h-5" })
        },
        tab.id
      )) })
    ] }) }) });
  };
  var HeroImage = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)("");
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) {
          setLoading(false);
          return;
        }
        try {
          const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar 3d style illustration, surrealism. A cute, friendly robot and a human working together on a glowing futuristic hologram of a career path. Soft lighting, bright optimistic colors, airy atmosphere, highly detailed, 4k" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (response.predictions && response.predictions[0]) {
            setImageUrl(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image generation failed:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 bg-slate-100 rounded-3xl overflow-hidden shadow-xl mb-12 group", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-blue-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 text-blue-400 animate-spin" }) }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "AI and Future of Work", className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white font-medium", children: "KI & Automatisierung" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-md", children: "Рынок труда будущего" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-100 md:text-lg font-medium drop-shadow", children: "Уровень B2-C1 • KI und Automatisierung" })
      ] }) })
    ] });
  };
  var PlayButton = ({ text, isVoiceActive, setIsVoiceActive }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying || isVoiceActive) return;
      if (!API_KEY) {
        alert("API Key required for TTS");
        return;
      }
      setIsPlaying(true);
      setIsVoiceActive(true);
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
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
              }
            })
          }
        );
        const base64Data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Data) {
          const binaryString = window.atob(base64Data);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const blob = pcmToWav(bytes.buffer, 24e3);
          const url = URL.createObjectURL(blob);
          if (audioRef.current) {
            audioRef.current.src = url;
            audioRef.current.play();
            audioRef.current.onended = () => {
              setIsPlaying(false);
              setIsVoiceActive(false);
            };
          }
        } else {
          throw new Error("No audio data received");
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setIsPlaying(false);
        setIsVoiceActive(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: handlePlay,
          disabled: isVoiceActive && !isPlaying,
          className: `p-2 rounded-full transition-all ${isPlaying ? "bg-blue-100 text-blue-600 shadow-inner" : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-500"} ${isVoiceActive && !isPlaying ? "opacity-50 cursor-not-allowed" : ""}`,
          title: "Прослушать",
          children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef, className: "hidden" })
    ] });
  };
  var VocabularySection = ({ isVoiceActive, setIsVoiceActive }) => {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const words = vocabularyData.filter((v) => v.type === "word");
    const phrases = vocabularyData.filter((v) => v.type === "phrase");
    const Card = ({ item, index }) => {
      const isExpanded = expandedId === item.term;
      const Icon2 = item.icon;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 ${isExpanded ? "ring-2 ring-blue-400 ring-offset-2" : ""}`,
          onClick: () => setExpandedId(isExpanded ? null : item.term),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${isExpanded ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"} transition-colors`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800", children: item.term }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 font-mono", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: item.term, isVoiceActive, setIsVoiceActive }),
                isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-slate-400" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-5 pb-5 pt-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-4" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-medium text-slate-700 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100", children: [
                "🇷🇺 ",
                item.ru
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider", children: "Примеры (B2-C1):" }),
                item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 p-4 rounded-2xl relative group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 pr-10 leading-relaxed", children: ex.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-2", children: ex.ru }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: ex.de, isVoiceActive, setIsVoiceActive }) })
                ] }, i))
              ] })
            ] }) }) })
          ]
        }
      );
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center max-w-2xl mx-auto mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Тематический словарь" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Нажмите на карточку, чтобы увидеть перевод, примеры использования в сложном контексте и прослушать произношение." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "text-blue-500" }),
          " Продвинутая лексика (20 слов)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: words.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { item, index: i }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 mt-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-indigo-500" }),
          " Полезные фразы и клише (15 фраз)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: phrases.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { item, index: i }, i)) })
      ] })
    ] });
  };
  var AuthenticReading = ({ isVoiceActive, setIsVoiceActive }) => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const fullText = readingData.map((p) => p.paragraph.map((s) => s.de).join(" ")).join("\n\n");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center max-w-2xl mx-auto mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Аутентичный текст" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Статья профильного уровня. Нажимайте на предложения для просмотра профессионального перевода." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-8 md:p-12 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8 pb-6 border-b border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block", children: "Wirtschaft & Tech" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-900", children: "Der Wandel der Arbeitswelt: KI als Fluch oder Segen?" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: fullText, isVoiceActive, setIsVoiceActive }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] text-slate-400 mt-1 uppercase font-bold", children: "Озвучить всё" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-700 font-medium", children: readingData.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                onClick: () => setActiveSentence(isActive ? null : id),
                className: `cursor-pointer transition-colors duration-300 ${isActive ? "bg-blue-100 text-blue-900" : "hover:bg-slate-100"} rounded-sm`,
                children: [
                  sentence.de,
                  " "
                ]
              }
            ),
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "block my-3 p-4 bg-slate-800 text-white text-base rounded-2xl shadow-lg animate-in fade-in slide-in-from-top-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-blue-300 text-xs uppercase font-bold mb-1 tracking-wider", children: "Перевод" }),
              sentence.ru
            ] })
          ] }, sIdx);
        }) }, pIdx)) })
      ] })
    ] });
  };
  var DialogsSection = ({ isVoiceActive, setIsVoiceActive }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)("basic");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center max-w-2xl mx-auto mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Ситуативные диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Практика общения на разных уровнях сложности. Каждую реплику можно прослушать." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3 space-y-3", children: dialogsData.map((dialog) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveDialog(dialog.id),
            className: `w-full text-left p-5 rounded-3xl transition-all duration-300 border ${activeDialog === dialog.id ? "bg-blue-600 text-white border-blue-500 shadow-xl shadow-blue-500/30" : "bg-white/70 backdrop-blur-md border-white/50 text-slate-700 hover:bg-white"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xs font-bold uppercase tracking-wider mb-1 ${activeDialog === dialog.id ? "text-blue-200" : "text-slate-400"}`, children: dialog.level }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium line-clamp-2 text-sm", children: dialog.context })
            ]
          },
          dialog.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-2/3", children: dialogsData.map((dialog) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: activeDialog === dialog.id ? "block" : "hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-6 md:p-8 space-y-6", children: dialog.lines.map((line, idx) => {
          const isLeft = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isLeft ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 mb-1 px-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] flex items-start gap-3 p-4 rounded-3xl ${isLeft ? "bg-slate-100 rounded-tl-sm" : "bg-blue-50 rounded-tr-sm flex-row-reverse"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: isLeft ? "mt-1" : "mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: line.de, isVoiceActive, setIsVoiceActive }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `font-medium ${isLeft ? "text-slate-800" : "text-blue-900"}`, children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm mt-2 pt-2 border-t ${isLeft ? "text-slate-500 border-slate-200" : "text-blue-700/70 border-blue-200/50"}`, children: line.ru })
              ] })
            ] })
          ] }, idx);
        }) }) }, dialog.id)) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react4.useState)(null);
    const [isAnswered, setIsAnswered] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const q = quizData[currentQ];
    const handleSelect = (idx) => {
      if (isAnswered) return;
      setSelectedAnswer(idx);
      setIsAnswered(true);
      if (idx === q.correctAnswer) {
        setScore(score + 1);
      }
    };
    const handleNext = () => {
      if (currentQ < quizData.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setShowResults(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setScore(0);
      setShowResults(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700", children: showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl p-12 text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-4xl font-bold text-blue-600", children: [
        score,
        "/",
        quizData.length
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Тест завершен!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-600 mb-8", children: score === quizData.length ? "Идеально! Ваш уровень B2-C1 подтвержден." : score >= 4 ? "Отличный результат! Вы хорошо усвоили сложную лексику." : "Хорошая попытка, но стоит еще раз просмотреть словарь и текст." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetQuiz, className: "bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-blue-500/30", children: "Пройти заново" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-8 md:p-10 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-blue-500 transition-all duration-500",
          style: { width: `${currentQ / quizData.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 mt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold text-slate-400 uppercase tracking-wider", children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mt-2 leading-snug", children: q.question })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mb-8", children: q.options.map((opt, idx) => {
        let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 font-medium ";
        if (!isAnswered) {
          btnClass += "border-slate-100 bg-slate-50/50 hover:border-blue-300 hover:bg-blue-50 text-slate-700";
        } else {
          if (idx === q.correctAnswer) {
            btnClass += "border-emerald-500 bg-emerald-50 text-emerald-900";
          } else if (idx === selectedAnswer) {
            btnClass += "border-rose-400 bg-rose-50 text-rose-900";
          } else {
            btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-50";
          }
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: isAnswered,
            className: btnClass,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              isAnswered && idx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-emerald-500 w-6 h-6" }),
              isAnswered && idx === selectedAnswer && idx !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-rose-400 w-6 h-6" })
            ] })
          },
          idx
        );
      }) }),
      isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-2 bg-slate-800 text-white p-6 rounded-2xl mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-300 mb-2 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "w-5 h-5" }),
          " Разбор ответа"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 leading-relaxed text-sm md:text-base", children: q.explanation })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: handleNext,
          disabled: !isAnswered,
          className: `py-3 px-8 rounded-xl font-bold transition-all ${isAnswered ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`,
          children: currentQ < quizData.length - 1 ? "Следующий вопрос" : "Завершить тест"
        }
      ) })
    ] }) });
  };
  var AIChatSimulator = ({ isVoiceActive, setIsVoiceActive }) => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(chatPersonas[0]);
    const [messages, setMessages] = (0, import_react4.useState)([{ role: "model", text: chatPersonas[0].greeting }]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages, isLoading]);
    const changePersona = (persona) => {
      setActivePersona(persona);
      setMessages([{ role: "model", text: persona.greeting }]);
      setInput("");
    };
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      if (!API_KEY) {
        alert("API Key required for AI Chat");
        return;
      }
      const userMsg = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
      setIsLoading(true);
      try {
        const history = messages.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        history.push({ role: "user", parts: [{ text: userMsg }] });
        const systemInstruction = `Du bist ${activePersona.name}. ${activePersona.role} Das Thema unserer Unterhaltung ist "Der Einfluss von KI und Automatisierung auf den Arbeitsmarkt". Du musst IMMER auf Deutsch kommunizieren, auf dem Sprachniveau B2-C1. Antworte authentisch in deiner Rolle. Fasse dich relativ kurz (1-3 Sätze maximal pro Antwort), um einen dynamischen Chat zu simulieren.`;
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: history,
              systemInstruction: { parts: [{ text: systemInstruction }] }
            })
          }
        );
        const aiText = response.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages((prev) => [...prev, { role: "model", text: aiText }]);
        } else {
          throw new Error("Empty response from AI");
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, ich habe momentan Verbindungsprobleme. (Ошибка API)" }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 h-[800px] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Ролевая практика диалога (B2-C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Практикуйте немецкий с персонажами. Реплики собеседника написаны заранее." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50/80 border-b border-slate-100 p-4 flex gap-2 overflow-x-auto", children: chatPersonas.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => changePersona(p),
            className: `flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activePersona.id === p.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-100"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl", children: p.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-sm", children: p.name.split(" ")[0] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-[10px] ${activePersona.id === p.id ? "text-blue-200" : "text-slate-400"}`, children: p.id === "hr" ? "Formell" : "Informell" })
              ] })
            ]
          },
          p.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30", children: [
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: [
              !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xl mr-3 flex-shrink-0 shadow-sm border border-white", children: activePersona.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[75%] rounded-3xl p-4 shadow-sm relative group ${isUser ? "bg-blue-600 text-white rounded-br-sm" : "bg-white border border-slate-100 text-slate-800 rounded-bl-sm"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text }),
                !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 -translate-y-1/2 -right-12 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: msg.text, isVoiceActive, setIsVoiceActive }) })
              ] })
            ] }, idx);
          }),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xl mr-3 shadow-sm", children: activePersona.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 rounded-3xl rounded-bl-sm p-4 shadow-sm flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex space-x-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: "0ms" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: "150ms" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: "300ms" } })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-400 ml-2", children: "печатает..." })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyPress: (e) => e.key === "Enter" && handleSend(),
                placeholder: "Antworten Sie auf Deutsch...",
                className: "flex-1 bg-slate-100 text-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all placeholder:text-slate-400",
                disabled: isLoading
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: isLoading || !input.trim(),
                className: `p-4 rounded-2xl flex items-center justify-center transition-all ${input.trim() && !isLoading ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-6 h-6" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] text-slate-400 uppercase tracking-widest font-bold", children: "Используйте немецкий язык (B2-C1)" }) })
        ] })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [isVoiceActive, setIsVoiceActive] = (0, import_react4.useState)(false);
    if (!API_KEY) {
      console.warn("API_KEY is not set. TTS, Image Generation, and AI Chat will not function.");
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-4 py-8 pb-32", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroImage, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { isVoiceActive, setIsVoiceActive }),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticReading, { isVoiceActive, setIsVoiceActive }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { isVoiceActive, setIsVoiceActive }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AIChatSimulator, { isVoiceActive, setIsVoiceActive })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full mt-8 bg-white/50 backdrop-blur-md border-t border-slate-200/50 py-4 z-40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-500 tracking-wide", children: "Сделано 2026 Stellas Language" }) }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
