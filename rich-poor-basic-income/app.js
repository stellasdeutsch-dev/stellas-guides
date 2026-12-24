/* rich-poor-basic-income */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down-to-line.mjs
  var __iconData2 = {
    name: "arrow-down-to-line",
    size: 24,
    node: [
      ["path", { d: "M12 17V3", key: "1cwfxf" }],
      ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
      ["path", { d: "M19 21H5", key: "150jfl" }]
    ]
  };
  __iconData2.node;
  var ArrowDownToLine = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
  var __iconData3 = {
    name: "arrow-up-right",
    size: 24,
    node: [
      ["path", { d: "M7 7h10v10", key: "1tivn9" }],
      ["path", { d: "M7 17 17 7", key: "1vkiza" }]
    ]
  };
  __iconData3.node;
  var ArrowUpRight = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ban.mjs
  var __iconData4 = {
    name: "ban",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
    ]
  };
  __iconData4.node;
  var Ban = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var BookOpen = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Bot = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData7 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData7.node;
  var Briefcase = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData8 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData8.node;
  var ChevronDown = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData9 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData9.node;
  var ChevronRight = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData10 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData10.node;
  var CircleCheck = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData11 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData11.node;
  var CircleQuestionMark = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData12 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData12.node;
  var CircleX = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData13 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData13.node;
  var Coins = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var FileText = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData15 = {
    name: "graduation-cap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
          key: "j76jl0"
        }
      ],
      ["path", { d: "M22 10v6", key: "1lu8f3" }],
      ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
    ]
  };
  __iconData15.node;
  var GraduationCap = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-handshake.mjs
  var __iconData16 = {
    name: "heart-handshake",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",
          key: "17lmqv"
        }
      ]
    ]
  };
  __iconData16.node;
  var HeartHandshake = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/landmark.mjs
  var __iconData17 = {
    name: "landmark",
    size: 24,
    node: [
      ["path", { d: "M10 18v-7", key: "wt116b" }],
      [
        "path",
        {
          d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
          key: "yxxwt6"
        }
      ],
      ["path", { d: "M14 18v-7", key: "vav6t3" }],
      ["path", { d: "M18 18v-7", key: "aexdmj" }],
      ["path", { d: "M3 22h18", key: "8prr45" }],
      ["path", { d: "M6 18v-7", key: "1ivflk" }]
    ]
  };
  __iconData17.node;
  var Landmark = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData18 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData18.node;
  var LoaderCircle = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var MessageCircle = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/piggy-bank.mjs
  var __iconData20 = {
    name: "piggy-bank",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z",
          key: "1piglc"
        }
      ],
      ["path", { d: "M16 10h.01", key: "1m94wz" }],
      ["path", { d: "M2 8v1a2 2 0 0 0 2 2h1", key: "1env43" }]
    ]
  };
  __iconData20.node;
  var PiggyBank = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Play = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData22 = {
    name: "scale",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7", key: "zcdpyk" }],
      ["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1", key: "1yorad" }],
      ["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7", key: "eua70x" }],
      ["path", { d: "M7 21h10", key: "1b0cd5" }]
    ]
  };
  __iconData22.node;
  var Scale = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Send = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Sparkles = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData26 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData26.node;
  var TrendingUp = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData27 = {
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
  __iconData27.node;
  var Volume2 = createLucideIcon(__iconData27);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let retries = 0;
    while (retries < maxRetries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, message: ${JSON.stringify(errorData)}`);
        }
        return await response.json();
      } catch (error) {
        retries++;
        if (retries >= maxRetries) throw error;
        const delay = Math.pow(2, retries) * 1e3;
        await new Promise((res) => setTimeout(res, delay));
      }
    }
  };
  function pcmToWav(pcmData, sampleRate = 24e3) {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.byteLength ?? pcmData.length;
    const chunkSize = 36 + dataSize;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, chunkSize, true);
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
    const pcmArray = new Uint8Array(pcmData);
    for (let i = 0; i < pcmArray.length; i++) {
      view.setUint8(44 + i, pcmArray[i]);
    }
    return new Blob([view], { type: "audio/wav" });
  }
  function base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  }
  var audioCache = /* @__PURE__ */ new Map();
  var VOCABULARY_DATA = [
    // WORDS (20)
    { type: "word", icon: Landmark, de: "das Vermögen", ru: "состояние, имущество", tr: "/fɛɐ̯ˈmøːɡn̩/", examples: [{ de: "Das Vermögen des reichsten Prozents wächst rasant.", ru: "Состояние богатейшего одного процента стремительно растет." }, { de: "Er hat sein gesamtes Vermögen in Stiftungen überführt.", ru: "Он перевел все свое состояние в фонды." }] },
    { type: "word", icon: ArrowDownToLine, de: "die Umverteilung", ru: "перераспределение", tr: "/ˈʊmfɛɐ̯ˌtaɪ̯lʊŋ/", examples: [{ de: "Eine gerechtere Umverteilung des Reichtums ist zwingend erforderlich.", ru: "Справедливое перераспределение богатства является абсолютно необходимым." }, { de: "Die staatliche Umverteilung erfolgt primär über das Steuersystem.", ru: "Государственное перераспределение происходит в первую очередь через налоговую систему." }] },
    { type: "word", icon: ShieldExclamationPoint, de: "die Existenzangst", ru: "страх за существование, боязнь нищеты", tr: "/ɛksɪsˈtɛnt͡sˌʔaŋst/", examples: [{ de: "Viele Arbeitnehmer im Niedriglohnsektor plagt ständige Existenzangst.", ru: "Многих работников в секторе низких заработных плат мучает постоянный страх за свое существование." }, { de: "Das Grundeinkommen könnte den Menschen die Existenzangst nehmen.", ru: "Базовый доход мог бы избавить людей от страха за свое существование." }] },
    { type: "word", icon: Activity, de: "prekär", ru: "затруднительный, нестабильный (о работе/положении)", tr: "/pʁeˈkɛːɐ̯/", examples: [{ de: "Er lebt in prekären Verhältnissen und weiß oft nicht, wie er die Miete zahlen soll.", ru: "Он живет в нестабильных условиях и часто не знает, как оплатить аренду." }, { de: "Prekäre Beschäftigungsverhältnisse nehmen in der modernen Wirtschaft zu.", ru: "Нестабильные формы занятости в современной экономике растут." }] },
    { type: "word", icon: TrendingUp, de: "der Wohlstand", ru: "благосостояние, процветание", tr: "/ˈvoːlˌʃtant/", examples: [{ de: "Der gesellschaftliche Wohlstand sollte allen zugutekommen.", ru: "Общественное благосостояние должно приносить пользу всем." }, { de: "Wohlstand lässt sich nicht nur in materiellen Gütern messen.", ru: "Благосостояние измеряется не только в материальных благах." }] },
    { type: "word", icon: Scale, de: "die Chancengleichheit", ru: "равенство возможностей", tr: "/ˈʃãːsənˌɡlaɪ̯çhaɪ̯t/", examples: [{ de: "Absolute Chancengleichheit bleibt in unserem Bildungssystem eine Illusion.", ru: "Абсолютное равенство возможностей остается иллюзией в нашей системе образования." }, { de: "Der Staat muss für mehr Chancengleichheit auf dem Arbeitsmarkt sorgen.", ru: "Государство должно обеспечить большее равенство возможностей на рынке труда." }] },
    { type: "word", icon: HeartHandshake, de: "das Grundeinkommen", ru: "базовый доход", tr: "/ˈɡʁʊntʔaɪ̯nˌkɔmən/", examples: [{ de: "Ein bedingungsloses Grundeinkommen entkoppelt Arbeit von Existenzsicherung.", ru: "Безусловный базовый доход отделяет работу от обеспечения существования." }, { de: "Die Finanzierung des Grundeinkommens ist der größte Streitpunkt.", ru: "Финансирование базового дохода является крупнейшим предметом спора." }] },
    { type: "word", icon: Coins, de: "die Besteuerung", ru: "налогообложение", tr: "/bəˈʃtɔɪ̯əʁʊŋ/", examples: [{ de: "Eine progressive Besteuerung entlastet untere Einkommensschichten.", ru: "Прогрессивное налогообложение снижает нагрузку на нижние слои доходов." }, { de: "Die Besteuerung von Kapitalerträgen wird kontrovers diskutiert.", ru: "Налогообложение доходов от капитала вызывает споры." }] },
    { type: "word", icon: ArrowDownToLine, de: "die Armutsgrenze", ru: "черта бедности", tr: "/ˈaʁmuːt͡sˌɡʁɛnt͡sə/", examples: [{ de: "Immer mehr Familien leben gefährlich nah an der Armutsgrenze.", ru: "Все больше семей живут опасно близко к черте бедности." }, { de: "Wer weniger als 60 Prozent des Medianeinkommens hat, gilt als armutsgefährdet.", ru: "Тот, кто имеет менее 60 процентов медианного дохода, считается подверженным риску бедности." }] },
    { type: "word", icon: PiggyBank, de: "die Kaufkraft", ru: "покупательная способность", tr: "/ˈkaʊ̯fˌkʁaft/", examples: [{ de: "Die Inflation mindert die Kaufkraft der privaten Haushalte.", ru: "Инфляция снижает покупательную способность частных домохозяйств." }, { de: "Durch das Grundeinkommen würde die Kaufkraft im Binnenmarkt gestärkt.", ru: "Благодаря базовому доходу покупательная способность на внутреннем рынке укрепилась бы." }] },
    { type: "word", icon: Landmark, de: "das Erbe", ru: "наследство, наследие", tr: "/ˈɛʁbə/", examples: [{ de: "Ein hohes Erbe zementiert oft die soziale Ungleichheit.", ru: "Крупное наследство часто цементирует социальное неравенство." }, { de: "Die Erbschaftssteuer wird von Kritikern als unfair empfunden.", ru: "Налог на наследство воспринимается критиками как несправедливый." }] },
    { type: "word", icon: Coins, de: "die Abgabe", ru: "сбор, пошлина, налог", tr: "/ˈapˌɡaːbə/", examples: [{ de: "Steuern und soziale Abgaben verschlingen einen Großteil des Bruttolohns.", ru: "Налоги и социальные сборы поглощают большую часть зарплаты брутто." }, { de: "Eine einmalige Vermögensabgabe könnte den Staatshaushalt sanieren.", ru: "Единовременный имущественный сбор мог бы оздоровить государственный бюджет." }] },
    { type: "word", icon: Briefcase, de: "finanzieren", ru: "финансировать", tr: "/finanˈt͡siːʁən/", examples: [{ de: "Wie soll dieses ambitionierte Sozialprojekt finanziert werden?", ru: "Как должен финансироваться этот амбициозный социальный проект?" }, { de: "Der Staat finanziert das Vorhaben durch Neuverschuldung.", ru: "Государство финансирует проект за счет новых долгов." }] },
    { type: "word", icon: Ban, de: "bedingungslos", ru: "безусловный", tr: "/bəˈdɪŋʊŋsˌloːs/", examples: [{ de: "Ein bedingungsloses Grundeinkommen wird ohne Prüfung der Bedürftigkeit ausgezahlt.", ru: "Безусловный базовый доход выплачивается без проверки нуждаемости." }, { de: "Wir fordern bedingungslose Solidarität mit den Schwächsten der Gesellschaft.", ru: "Мы требуем безусловной солидарности с самыми слабыми членами общества." }] },
    { type: "word", icon: ArrowUpRight, de: "subventionieren", ru: "субсидировать", tr: "/zʊpvɛnt͡si̯oˈniːʁən/", examples: [{ de: "Der Staat subventioniert bestimmte Industriezweige, um Arbeitsplätze zu erhalten.", ru: "Государство субсидирует определенные отрасли промышленности, чтобы сохранить рабочие места." }, { de: "Stark subventionierte Mieten könnten die Wohnungsnot lindern.", ru: "Сильно субсидируемая арендная плата могла бы смягчить жилищный кризис." }] },
    { type: "word", icon: Activity, de: "die Schere", ru: "ножницы (перен. разрыв)", tr: "/ˈʃeːʁə/", examples: [{ de: "Die Schere zwischen Arm und Reich öffnet sich immer weiter.", ru: "Ножницы (разрыв) между бедными и богатыми раскрываются все шире." }, { de: "Die soziale Schere bedroht den Zusammenhalt der Gesellschaft.", ru: "Социальный разрыв угрожает сплоченности общества." }] },
    { type: "word", icon: Scale, de: "die Diskrepanz", ru: "расхождение, несоответствие", tr: "/dɪskʁeˈpant͡s/", examples: [{ de: "Es gibt eine eklatante Diskrepanz zwischen Managergehältern und Mindestlöhnen.", ru: "Существует вопиющее несоответствие между зарплатами топ-менеджеров и минимальной оплатой труда." }, { de: "Die Diskrepanz zwischen Anspruch und Wirklichkeit in der Sozialpolitik ist groß.", ru: "Расхождение между притязаниями и реальностью в социальной политике велико." }] },
    { type: "word", icon: ShieldExclamationPoint, de: "die Grundsicherung", ru: "базовое обеспечение", tr: "/ˈɡʁʊntˌzɪçəʁʊŋ/", examples: [{ de: "Die staatliche Grundsicherung reicht oft kaum zum Leben.", ru: "Государственного базового обеспечения часто едва хватает на жизнь." }, { de: "Das Hartz-IV-System war eine Form der bedarfsorientierten Grundsicherung.", ru: "Система Hartz IV была формой базового обеспечения, ориентированного на потребности." }] },
    { type: "word", icon: TrendingUp, de: "der Niedriglohnsektor", ru: "сектор низких зарплат", tr: "/ˈniːdʁɪçloːnˌzɛktoːɐ̯/", examples: [{ de: "Deutschland hat einen der größten Niedriglohnsektoren in Europa.", ru: "В Германии один из крупнейших секторов низких зарплат в Европе." }, { de: "Ein Aufstieg aus dem Niedriglohnsektor ist oft äußerst schwierig.", ru: "Продвижение из сектора низких зарплат часто крайне затруднительно." }] },
    { type: "word", icon: Ban, de: "marginalisiert", ru: "маргинализированный", tr: "/maʁɡinaliˈziːɐ̯t/", examples: [{ de: "Marginalisierte Gruppen haben kaum Zugang zu politischer Teilhabe.", ru: "Маргинализированные группы почти не имеют доступа к политическому участию." }, { de: "Die Pandemie hat ohnehin marginalisierte Menschen am härtesten getroffen.", ru: "Пандемия сильнее всего ударила по и без того маргинализированным людям." }] },
    // PHRASES (15)
    { type: "phrase", icon: Coins, de: "über die Runden kommen", ru: "сводить концы с концами", tr: "/ˈyːbɐ diː ˈʁʊndn̩ ˈkɔmən/", examples: [{ de: "Trotz zweier Jobs kommt sie am Ende des Monats kaum über die Runden.", ru: "Несмотря на две работы, в конце месяца она едва сводит концы с концами." }] },
    { type: "phrase", icon: Ban, de: "auf der Strecke bleiben", ru: "остаться ни с чем / отстать", tr: "/aʊ̯f deːɐ̯ ˈʃtʁɛkə ˈblaɪ̯bən/", examples: [{ de: "Bei den aktuellen Reformen dürfen die sozial Schwächsten nicht auf der Strecke bleiben.", ru: "При нынешних реформах социально уязвимые слои не должны остаться за бортом." }] },
    { type: "phrase", icon: Activity, de: "ein Tropfen auf den heißen Stein", ru: "капля в море", tr: "/aɪ̯n ˈtʁɔpfn̩ aʊ̯f deːn ˈhaɪ̯sn̩ ʃtaɪ̯n/", examples: [{ de: "Die einmalige Bonuszahlung ist angesichts der Inflation nur ein Tropfen auf den heißen Stein.", ru: "Единовременная выплата бонуса в условиях инфляции – лишь капля в море." }] },
    { type: "phrase", icon: ArrowDownToLine, de: "den Gürtel enger schnallen", ru: "затянуть пояса потуже", tr: "/deːn ˈɡʏʁtl̩ ˈɛŋɐ ˈʃnalən/", examples: [{ de: "In Zeiten der Krise müssen vor allem Geringverdiener den Gürtel enger schnallen.", ru: "В период кризиса прежде всего люди с низким доходом вынуждены затянуть пояса потуже." }] },
    { type: "phrase", icon: TrendingUp, de: "aus der Armutsfalle entkommen", ru: "вырваться из ловушки бедности", tr: "/aʊ̯s deːɐ̯ ˈaʁmuːt͡sˌfalə ɛntˈkɔmən/", examples: [{ de: "Ohne gute Bildung ist es extrem schwer, aus der Armutsfalle zu entkommen.", ru: "Без хорошего образования крайне сложно вырваться из ловушки бедности." }] },
    { type: "phrase", icon: PiggyBank, de: "in die Wiege gelegt bekommen", ru: "получить с рождения", tr: "/ɪn diː ˈviːɡə ɡəˈleːkt bəˈkɔmən/", examples: [{ de: "Privilegien werden vielen Menschen quasi in die Wiege gelegt.", ru: "Привилегии даются многим людям чуть ли не с пеленок." }] },
    { type: "phrase", icon: Briefcase, de: "auf eigenen Beinen stehen", ru: "стоять на собственных ногах (быть самостоятельным)", tr: "/aʊ̯f ˈaɪ̯ɡənən ˈbaɪ̯nən ˈʃteːən/", examples: [{ de: "Das Ziel der Sozialhilfe sollte sein, dass die Menschen wieder auf eigenen Beinen stehen können.", ru: "Цель социальной помощи должна заключаться в том, чтобы люди снова могли стоять на своих ногах." }] },
    { type: "phrase", icon: Coins, de: "sein Auskommen haben", ru: "иметь средства к существованию", tr: "/zaɪ̯n ˈaʊ̯sˌkɔmən ˈhaːbən/", examples: [{ de: "Jeder Vollzeitarbeiter sollte mit seinem Lohn ein gutes Auskommen haben.", ru: "Каждый работающий полный день должен иметь хороший достаток за счет своей зарплаты." }] },
    { type: "phrase", icon: HeartHandshake, de: "soziale Hängematte", ru: "социальный гамак (злоупотребление соцпомощью)", tr: "/zoˈt͡si̯aːlə ˈhɛŋəˌmatə/", examples: [{ de: "Kritiker des BGE warnen vor der Schaffung einer sozialen Hängematte.", ru: "Критики ББД (базового дохода) предупреждают о создании социального гамака." }] },
    { type: "phrase", icon: ShieldExclamationPoint, de: "von der Hand in den Mund leben", ru: "жить от зарплаты до зарплаты (впроголодь)", tr: "/fɔn deːɐ̯ hant ɪn deːn mʊnt ˈleːbən/", examples: [{ de: "Millionen Menschen im globalen Süden leben von der Hand in den Mund.", ru: "Миллионы людей на глобальном Юге живут одним днем (от зарплаты до зарплаты)." }] },
    { type: "phrase", icon: ArrowDownToLine, de: "am Existenzminimum kratzen", ru: "балансировать на грани прожиточного минимума", tr: "/am ɛksɪsˈtɛnt͡sˌminiˌmʊm ˈkʁat͡sn̩/", examples: [{ de: "Viele Rentner kratzen trotz lebenslanger Arbeit am Existenzminimum.", ru: "Многие пенсионеры, несмотря на работу длиною в жизнь, балансируют на грани прожиточного минимума." }] },
    { type: "phrase", icon: PiggyBank, de: "sich etwas auf die Seite legen", ru: "откладывать (деньги) на черный день", tr: "/zɪç ˈɛtvas aʊ̯f diː ˈzaɪ̯tə ˈleːɡən/", examples: [{ de: "Bei den aktuellen Lebenshaltungskosten ist es fast unmöglich, sich noch etwas auf die Seite zu legen.", ru: "При нынешней стоимости жизни почти невозможно еще и откладывать деньги." }] },
    { type: "phrase", icon: Ban, de: "ins soziale Abseits geraten", ru: "оказаться на обочине общества", tr: "/ɪns zoˈt͡si̯aːlə ˈapˌzaɪ̯t͡s ɡəˈʁaːtn̩/", examples: [{ de: "Langzeitarbeitslose laufen Gefahr, komplett ins soziale Abseits zu geraten.", ru: "Долгосрочные безработные рискуют полностью оказаться на обочине общества." }] },
    { type: "phrase", icon: Landmark, de: "die Reichen zur Kasse bitten", ru: "заставить богатых раскошелиться", tr: "/diː ˈʁaɪ̯çn̩ t͡suːɐ̯ ˈkasə ˈbɪtn̩/", examples: [{ de: "Um die Krise zu bewältigen, fordern linke Parteien, endlich die Reichen zur Kasse zu bitten.", ru: "Чтобы преодолеть кризис, левые партии требуют наконец заставить богатых платить по счетам." }] },
    { type: "phrase", icon: Scale, de: "die soziale Leiter erklimmen", ru: "подниматься по социальной лестнице", tr: "/diː zoˈt͡si̯aːlə ˈlaɪ̯tɐ ɛɐ̯ˈklɪmən/", examples: [{ de: "Es wird für die jüngere Generation immer schwieriger, die soziale Leiter zu erklimmen.", ru: "Для молодого поколения становится все труднее подниматься по социальной лестнице." }] }
  ];
  var READING_TEXT = [
    { de: "Das bedingungslose Grundeinkommen (BGE) ist längst kein rein utopisches Gedankenexperiment mehr, sondern Gegenstand ernsthafter politischer und ökonomischer Debatten.", ru: "Безусловный базовый доход (ББД) давно уже не является чисто утопическим мысленным экспериментом, а стал предметом серьезных политических и экономических дебатов." },
    { de: "Angesichts einer sich rasant öffnenden Schere zwischen Arm und Reich sowie der zunehmenden Automatisierung der Arbeitswelt suchen Experten nach innovativen sozialpolitischen Lösungsansätzen.", ru: "Учитывая стремительно растущий разрыв между бедными и богатыми, а также растущую автоматизацию сферы труда, эксперты ищут инновационные подходы к решению социально-политических проблем." },
    { de: "Befürworter argumentieren, dass ein BGE die existenzielle Angst lindern und echte Chancengleichheit fördern würde, da es jedem Bürger – unabhängig von seiner Erwerbstätigkeit – eine verlässliche Grundsicherung garantiert.", ru: "Сторонники утверждают, что ББД смягчил бы экзистенциальный страх и способствовал бы реальному равенству возможностей, поскольку он гарантирует каждому гражданину – независимо от его занятости – надежное базовое обеспечение." },
    { de: "Kritiker hingegen verweisen auf die immensen finanziellen Hürden und befürchten eine Abkehr vom Leistungsprinzip.", ru: "Критики же, напротив, указывают на огромные финансовые барьеры и опасаются отказа от принципа оплаты по результатам труда." },
    { de: "Sie warnen davor, dass eine solche Umverteilung astronomische Steuersätze erfordern würde, was letztlich die wirtschaftliche Dynamik und die Investitionsbereitschaft bremsen könnte.", ru: "Они предупреждают о том, что подобное перераспределение потребует астрономических налоговых ставок, что в конечном итоге может затормозить экономическую динамику и готовность к инвестициям." },
    { de: "Darüber hinaus steht die Frage im Raum, ob die bloße monetäre Absicherung ausreicht, um marginalisierten Gruppen gesellschaftliche Teilhabe und Sinnstiftung zu ermöglichen.", ru: "Кроме того, возникает вопрос о том, достаточно ли одного лишь монетарного обеспечения, чтобы дать маргинализированным группам возможность участвовать в жизни общества и обрести смысл." },
    { de: "Letztendlich berührt die Debatte um das Grundeinkommen den Kern unseres Selbstverständnisses: Definieren wir den Wert eines Menschen primär über seine ökonomische Produktivität?", ru: "В конечном счете, дебаты о базовом доходе затрагивают суть нашего самосознания: определяем ли мы ценность человека в первую очередь через его экономическую продуктивность?" }
  ];
  var DIALOGS = {
    basic: [
      { speaker: "Lukas", de: "Hast du den Artikel über die Reichensteuer gelesen?", ru: "Ты читала статью о налоге для богатых?" },
      { speaker: "Marie", de: "Ja, habe ich. Ich finde es gerecht, dass starke Schultern mehr tragen sollen.", ru: "Да, читала. Я считаю справедливым, что сильные плечи должны нести больше нагрузки." },
      { speaker: "Lukas", de: "Aber viele haben Angst, dass die Millionäre dann einfach ins Ausland abwandern.", ru: "Но многие боятся, что миллионеры тогда просто переедут за границу." },
      { speaker: "Marie", de: "Das ist ein Argument. Aber wir müssen die Kluft zwischen Arm und Reich irgendwie verkleinern. Viele kommen kaum über die Runden.", ru: "Это аргумент. Но мы должны как-то сократить разрыв между бедными и богатыми. Многие едва сводят концы с концами." }
    ],
    medium: [
      { speaker: "Bürgerin", de: "Herr Abgeordneter, wie wollen Sie das bedingungslose Grundeinkommen in der Praxis eigentlich finanzieren?", ru: "Господин депутат, как вы собираетесь на практике финансировать безусловный базовый доход?" },
      { speaker: "Politiker", de: "Wir planen eine grundlegende Steuerreform. Dazu gehören eine Anpassung der Erbschaftssteuer und eine höhere Besteuerung von Kapitalerträgen.", ru: "Мы планируем фундаментальную налоговую реформу. Сюда входит корректировка налога на наследство и более высокое налогообложение доходов от капитала." },
      { speaker: "Bürgerin", de: "Befürchten Sie nicht, dass dadurch der Anreiz zu arbeiten komplett verloren geht?", ru: "Разве вы не боитесь, что из-за этого полностью исчезнет стимул к работе?" },
      { speaker: "Politiker", de: "Im Gegenteil. Wenn die Existenzangst wegfällt, können sich die Menschen auf Weiterbildung und Innovation konzentrieren, ohne am Existenzminimum zu kratzen.", ru: "Наоборот. Когда исчезает страх за существование, люди могут сосредоточиться на повышении квалификации и инновациях, не балансируя на грани прожиточного минимума." }
    ],
    hard: [
      { speaker: "Prof. Klein", de: "Die Prämisse, dass ein BGE zwangsläufig zur sozialen Befriedung führt, greift meiner Ansicht nach zu kurz. Die soziale Diskrepanz ist nicht rein monetärer Natur.", ru: "Предпосылка о том, что ББД неизбежно ведет к социальному умиротворению, на мой взгляд, недостаточна. Социальное несоответствие имеет не только монетарную природу." },
      { speaker: "Dr. Müller", de: "Dennoch ist das monetäre Defizit im Niedriglohnsektor der Hauptkatalysator für gesellschaftliche Marginalisierung. Die Kaufkraft der unteren Dezile stagniert seit Jahrzehnten.", ru: "Тем не менее, монетарный дефицит в секторе низких зарплат является главным катализатором общественной маргинализации. Покупательная способность нижних децилей стагнирует уже десятилетия." },
      { speaker: "Prof. Klein", de: "Das bestreite ich nicht. Aber bedingungslose Transfers bergen die Gefahr, die intrinsische Motivation zu untergraben und eine dauerhafte Alimentierung ohne gesellschaftliche Gegenleistung zu etablieren.", ru: "Я этого не отрицаю. Но безусловные трансферты таят в себе опасность подрыва внутренней мотивации и установления постоянного содержания без отдачи обществу." },
      { speaker: "Dr. Müller", de: "Dieser Vorwurf der 'sozialen Hängematte' ist empirisch kaum haltbar. Pilotprojekte zeigen vielmehr einen signifikanten Anstieg von ehrenamtlichem Engagement und unternehmerischer Risikobereitschaft.", ru: "Это обвинение в 'социальном гамаке' эмпирически почти не выдерживает критики. Пилотные проекты, напротив, показывают значительный рост волонтерской деятельности и готовности к предпринимательскому риску." }
    ]
  };
  var QUIZ_QUESTIONS = [
    {
      question: "Welches Wort beschreibt die Angst davor, seine grundlegenden Lebensbedürfnisse nicht mehr decken zu können?",
      options: ["die Existenzangst", "der Wohlstand", "die Umverteilung", "die Kaufkraft"],
      correct: 0,
      explanation: "Верно! 'Die Existenzangst' (страх за существование) – это страх потерять основы для жизни, оказаться в нищете. Часто используется в дебатах о базовом доходе как то, что этот доход должен устранить."
    },
    {
      question: "Ergänzen Sie das Idiom: 'Trotz harter Arbeit kommen viele Familien am Ende des Monats kaum über die ...'",
      options: ["Berge", "Straßen", "Runden", "Klippen"],
      correct: 2,
      explanation: "'Über die Runden kommen' – устойчивое выражение, означающее 'сводить концы с концами' или 'дотягивать до зарплаты'."
    },
    {
      question: "Was bedeutet das Adjektiv 'prekär' im Kontext von Arbeit?",
      options: ["Sehr gut bezahlt und sicher", "Unsicher, schwierig und oft schlecht bezahlt", "Staatlich subventioniert", "Anspruchsvoll und akademisch"],
      correct: 1,
      explanation: "'Prekäre Arbeitsverhältnisse' (прекарная занятость) – это нестабильные, ненадежные условия труда, часто без социальных гарантий и с низкой оплатой."
    },
    {
      question: "Wie nennt man die Kluft zwischen Arm und Reich metaphorisch?",
      options: ["Die Brücke", "Das Netz", "Die Schere", "Die Mauer"],
      correct: 2,
      explanation: "В немецком языке для описания увеличивающегося разрыва между богатыми и бедными используется метафора ножниц: 'Die Schere zwischen Arm und Reich'."
    },
    {
      question: "Welcher Begriff aus dem Lesetext bedeutet 'die Zuweisung von Ressourcen/Einkommen von einer Gruppe zu einer anderen, meist durch den Staat'?",
      options: ["Die Chancengleichheit", "Das Existenzminimum", "Die Umverteilung", "Das Erbe"],
      correct: 2,
      explanation: "'Die Umverteilung' переводится как 'перераспределение'. В контексте государства это обычно перераспределение богатства через налоги от богатых к бедным."
    },
    {
      question: "Grammatik: Warum heißt es 'ein bedingungsloses Grundeinkommen' (mit -es am Ende von bedingungslos)?",
      options: [
        "Weil es Akkusativ Plural ist.",
        "Weil 'Grundeinkommen' maskulin ist und es Nominativ ist.",
        "Weil es Neutrum (das Einkommen) im Nominativ/Akkusativ Singular ohne bestimmten Artikel (ein) ist.",
        "Es ist eine Ausnahme bei zusammengesetzten Nomen."
      ],
      correct: 2,
      explanation: "Верно! Слово 'das Einkommen' (средний род). После неопределенного артикля 'ein' прилагательное в именительном (или винительном) падеже получает окончание сильного склонения '-es'."
    }
  ];
  var PERSONAS = [
    { id: "weber", name: "Herr Weber", role: "Wirtschaftsvertreter", icon: Briefcase, prompt: "Du bist Herr Weber, ein konservativer Wirtschaftsvertreter. Du sprichst formell (Sie-Form). Du bist extrem skeptisch gegenüber dem bedingungslosen Grundeinkommen. Dein Fokus liegt auf Finanzierbarkeit, Wirtschaftswachstum, Inflation und dem Erhalt der Leistungsmotivation. Du befürchtest Steuererhöhungen. Antworte in anspruchsvollem Deutsch auf Niveau B2-C1. Fass dich kurz, max. 3-4 Sätze." },
    { id: "anna", name: "Anna", role: "Sozialaktivistin", icon: HeartHandshake, prompt: "Du bist Anna, eine leidenschaftliche Sozialaktivistin. Du sprichst informell (du-Form). Du kämpfst für das bedingungslose Grundeinkommen und gegen die Schere zwischen Arm und Reich. Du betonst soziale Gerechtigkeit, psychische Gesundheit, Freiheit und Umverteilung. Antworte in lebendigem, emotionalem, aber anspruchsvollem Deutsch auf Niveau B2-C1. Fass dich kurz, max. 3-4 Sätze." },
    { id: "schmidt", name: "Prof. Dr. Schmidt", role: "Soziologe", icon: GraduationCap, prompt: "Du bist Prof. Dr. Schmidt, ein Soziologe an der Universität Berlin. Du sprichst formell (Sie-Form). Du betrachtest das Thema bedingungsloses Grundeinkommen und soziale Ungleichheit objektiv und wissenschaftlich. Du wägst Vor- und Nachteile ab und benutzt akademisches Vokabular (Diskrepanz, Marginalisierung, Paradigmenwechsel). Antworte in komplexem Deutsch auf Niveau C1. Fass dich kurz, max. 3-4 Sätze." }
  ];
  var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white/80 backdrop-blur-xl border border-white shadow-xl shadow-slate-200/50 rounded-[2.5rem] overflow-hidden transition-all duration-300 ${className}`, children });
  var SectionHeader = ({ title, subtitle, icon: Icon2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 px-2 flex items-center gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14 h-14 rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30 flex items-center justify-center text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 28, strokeWidth: 2.5 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-extrabold text-slate-900 tracking-tight", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-medium", children: subtitle })
    ] })
  ] });
  var AudioSpinner = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin text-blue-500" });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImageUrl, setHeroImageUrl] = (0, import_react4.useState)(null);
    const [isGeneratingImage, setIsGeneratingImage] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        if (!API_KEY) {
          setIsGeneratingImage(false);
          return;
        }
        try {
          const payload = {
            instances: { prompt: "Pixar surrealism style, a beautiful conceptual illustration showing the gap between rich and poor, scales of justice, shiny gold coins vs simple bread, glowing warm and cool lighting, highly detailed, 4k" },
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (res.predictions && res.predictions[0]) {
            setHeroImageUrl(`data:image/png;base64,${res.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Image gen failed", err);
        } finally {
          setIsGeneratingImage(false);
        }
      };
      fetchHeroImage();
    }, []);
    const playAudio = async (text, voice = "Zephyr") => {
      if (!API_KEY) return alert("API Key отсутствует.");
      const cacheKey = `${text}_${voice}`;
      if (audioCache.has(cacheKey)) {
        const audio = new Audio(audioCache.get(cacheKey));
        audio.play();
        return;
      }
      try {
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const result = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const audioPart = result?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (audioPart && audioPart.mimeType.startsWith("audio/L16")) {
          const pcmData = base64ToArrayBuffer(audioPart.data);
          const wavBlob = pcmToWav(pcmData, 24e3);
          const wavUrl = URL.createObjectURL(wavBlob);
          audioCache.set(cacheKey, wavUrl);
          const audio = new Audio(wavUrl);
          audio.play();
        } else {
          console.error("Invalid audio response formatting");
        }
      } catch (err) {
        console.error("TTS Failed:", err);
        alert("Ошибка при воспроизведении аудио.");
      }
    };
    const tabs = [
      { id: "vocab", icon: BookOpen, label: "Словарь" },
      { id: "reading", icon: FileText, label: "Чтение" },
      { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
      { id: "quiz", icon: CircleQuestionMark, label: "Тест" },
      { id: "chat", icon: Bot, label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-800 font-sans pb-24 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-[40vh] md:h-[45vh] bg-blue-900 overflow-hidden rounded-b-[3rem] shadow-2xl flex items-end pb-12 px-6 lg:px-12", children: [
        heroImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImageUrl, alt: "Header", className: "absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-800" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 w-full max-w-5xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-semibold tracking-wide mb-4", children: "B2-C1 Уровень" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-2 drop-shadow-lg", children: [
            "Социальное ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "неравенство"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-100 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md", children: "Разрыв между бедными и богатыми, базовый безусловный доход. Изучаем сложную лексику на практике." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-4 z-50 w-full max-w-5xl mx-auto px-4 mt-[-2rem]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/70 backdrop-blur-2xl border border-white p-2 rounded-full shadow-lg shadow-slate-200/50 flex overflow-x-auto no-scrollbar gap-2", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "bg-transparent text-slate-600 hover:bg-white/80"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18, strokeWidth: 2.5 }),
            tab.label
          ]
        },
        tab.id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playAudio }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playAudio })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "text-center py-8 text-slate-400 font-medium text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16, className: "inline-block mr-2 mb-1" }),
        "Сделано 2026 Stellas Language"
      ] })
    ] });
  }
  var VocabularySection = ({ playAudio }) => {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const toggleExpand = (idx) => {
      setExpandedId(expandedId === idx ? null : idx);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Глубокая лексика", subtitle: "Слова и фразы уровня B2-C1 с примерами", icon: BookOpen }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: `cursor-pointer ${expandedId === idx ? "ring-2 ring-blue-500" : "hover:-translate-y-1"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-start gap-4", onClick: () => toggleExpand(idx), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playAudio(item.de);
                  },
                  className: "p-2 rounded-full hover:bg-blue-100 text-blue-500 transition-colors",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mb-1", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-600 font-medium", children: item.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-slate-400", children: expandedId === idx ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `overflow-hidden transition-all duration-300 px-5 bg-slate-50/50 ${expandedId === idx ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-slate-200 w-full mb-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group flex gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  playAudio(ex.de);
                },
                className: "mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-slate-200/50 text-slate-500 flex items-center justify-center group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, className: "ml-0.5" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium leading-snug", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-1", children: ex.ru })
            ] })
          ] }, i)) })
        ] })
      ] }, idx)) })
    ] });
  };
  var ReadingSection = ({ playAudio }) => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const [isPlayingAll, setIsPlayingAll] = (0, import_react4.useState)(false);
    const playFullText = async () => {
      setIsPlayingAll(true);
      const fullText = READING_TEXT.map((t) => t.de).join(" ");
      await playAudio(fullText);
      setIsPlayingAll(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Аутентичный текст", subtitle: "Разбор экспертной статьи (C1)", icon: FileText }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: "Utopie oder Notwendigkeit?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: playFullText,
              disabled: isPlayingAll,
              className: "flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 font-bold rounded-full hover:bg-blue-200 transition-colors disabled:opacity-50",
              children: [
                isPlayingAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioSpinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }),
                "Play Article"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 leading-relaxed text-lg", children: READING_TEXT.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              className: `cursor-pointer transition-colors duration-200 p-1 rounded-lg ${activeSentence === idx ? "bg-blue-100 text-blue-900 font-medium" : "hover:bg-slate-100 text-slate-700"}`,
              onClick: () => setActiveSentence(activeSentence === idx ? null : idx),
              children: [
                item.de,
                " "
              ]
            }
          ),
          activeSentence === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "block my-4 p-4 bg-slate-50 rounded-2xl border border-blue-100 shadow-sm animate-in fade-in slide-in-from-top-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playAudio(item.de),
                className: "flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/30 hover:scale-105 transition-transform",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-slate-900 mb-1", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: item.ru })
            ] })
          ] }) })
        ] }, idx)) })
      ] })
    ] });
  };
  var DialogsSection = ({ playAudio }) => {
    const [level, setLevel] = (0, import_react4.useState)("medium");
    const levels = [
      { id: "basic", label: "B2: Базовый", desc: "Обсуждение новостей" },
      { id: "medium", label: "B2+: Средний", desc: "Вопросы политику" },
      { id: "hard", label: "C1: Сложный", desc: "Академический спор" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Ситуативные диалоги", subtitle: "Разные уровни формальности и сложности", icon: MessageCircle }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 mb-8", children: levels.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setLevel(l.id),
          className: `flex-1 min-w-[200px] p-4 rounded-[2rem] text-left transition-all duration-300 border ${level === l.id ? "bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-600/30 scale-105" : "bg-white border-slate-200 hover:border-blue-300 text-slate-700"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg", children: l.label }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${level === l.id ? "text-blue-100" : "text-slate-500"}`, children: l.desc })
          ]
        },
        l.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "p-6 md:p-10 bg-slate-50/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[level].map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${idx % 2 === 0 ? "items-start" : "items-end"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-bold text-slate-400 mb-1 px-2", children: line.speaker }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[85%] md:max-w-[75%] rounded-[2rem] p-5 shadow-sm group relative ${idx % 2 === 0 ? "bg-white border border-slate-200 rounded-tl-sm" : "bg-blue-50 border border-blue-100 rounded-tr-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium text-lg mb-2", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm border-t border-slate-200/60 pt-2", children: line.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playAudio(line.de),
              className: "flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
            }
          )
        ] }) })
      ] }, idx)) }) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [isFinished, setIsFinished] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelectedOpt(idx);
      setShowResult(true);
      if (idx === QUIZ_QUESTIONS[currentQ].correct) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelectedOpt(null);
        setShowResult(false);
      } else {
        setIsFinished(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelectedOpt(null);
      setShowResult(false);
      setScore(0);
      setIsFinished(false);
    };
    if (isFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-in zoom-in duration-500 max-w-xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-12 text-center bg-gradient-to-b from-white to-blue-50/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-extrabold text-slate-900 mb-4", children: "Тест завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600 text-3xl", children: score }),
          " из ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: resetQuiz,
            className: "bg-blue-600 text-white font-bold text-lg py-4 px-8 rounded-full shadow-lg hover:shadow-blue-600/30 hover:scale-105 transition-all w-full",
            children: "Попробовать снова"
          }
        )
      ] }) });
    }
    const q = QUIZ_QUESTIONS[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Проверка знаний", subtitle: "Лексика и грамматика B2-C1", icon: CircleQuestionMark }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8 text-sm font-bold text-slate-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "Вопрос ",
            currentQ + 1,
            " из ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_QUESTIONS.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-3 h-3 rounded-full ${i === currentQ ? "bg-blue-600 scale-125" : i < currentQ ? "bg-blue-200" : "bg-slate-200"} transition-all` }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 leading-snug", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "bg-white border-2 border-slate-100 hover:border-blue-300 text-slate-700";
          if (showResult) {
            if (idx === q.correct) btnClass = "bg-green-50 border-2 border-green-500 text-green-800";
            else if (idx === selectedOpt) btnClass = "bg-red-50 border-2 border-red-400 text-red-800";
            else btnClass = "bg-white border-2 border-slate-100 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: showResult,
              className: `w-full text-left p-5 rounded-2xl font-medium text-lg transition-all duration-300 flex justify-between items-center ${btnClass}`,
              children: [
                opt,
                showResult && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500", size: 24 }),
                showResult && idx === selectedOpt && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-400", size: 24 })
              ]
            },
            idx
          );
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-blue-50/50 rounded-3xl border border-blue-100 animate-in fade-in slide-in-from-top-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-900 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }),
            " Объяснение:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "mt-6 w-full py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-colors",
              children: currentQ < QUIZ_QUESTIONS.length - 1 ? "Следующий вопрос" : "Завершить тест"
            }
          )
        ] })
      ] })
    ] });
  };
  var ChatSection = ({ playAudio }) => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo. Ich bin ${activePersona.name}, ${activePersona.role}. Wir können über das bedingungslose Grundeinkommen diskutieren. Was ist ${activePersona.id === "anna" ? "deine" : "Ihre"} Meinung dazu?`
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);
    const handleSend = async () => {
      if (!input.trim() || !API_KEY) return;
      const userText = input;
      setInput("");
      const newHistory = [...messages, { role: "user", text: userText }];
      setMessages(newHistory);
      setIsLoading(true);
      try {
        const formattedContents = newHistory.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: { parts: [{ text: activePersona.prompt }] },
          contents: formattedContents
        };
        const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const aiText = res?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages([...newHistory, { role: "model", text: aiText }]);
        } else {
          throw new Error("No text returned");
        }
      } catch (err) {
        console.error("Chat API Error:", err);
        setMessages([...newHistory, { role: "model", text: "Entschuldigung, es gab einen Fehler bei der Verbindung. (API Error)" }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Ролевая практика диалога", subtitle: "Практика немецкого (B2-C1) с разными собеседниками", icon: Bot }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto no-scrollbar mb-4 pb-2", children: PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActivePersona(p),
          className: `flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-[1.5rem] transition-all border ${activePersona.id === p.id ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { size: 20, className: activePersona.id === p.id ? "text-blue-400" : "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold leading-none mb-1", children: p.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xs ${activePersona.id === p.id ? "text-slate-400" : "text-slate-400"}`, children: p.role })
            ] })
          ]
        },
        p.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "flex-1 flex flex-col bg-slate-50/50 p-0 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-4 border-b border-slate-100 flex items-center gap-4 shadow-sm z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.icon, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 text-lg", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-slate-500", children: [
              "Уровень: B2-C1 • ",
              activePersona.role
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
          messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: [
            msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playAudio(msg.text),
                className: "w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-auto mb-1 hover:bg-blue-600 hover:text-white transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] p-4 rounded-[1.5rem] shadow-sm text-[15px] leading-relaxed ${msg.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "bg-white text-slate-800 border border-slate-200 rounded-bl-sm"}`, children: msg.text })
          ] }, idx)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 justify-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-slate-200 animate-pulse flex-shrink-0 mt-auto mb-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 rounded-[1.5rem] rounded-bl-sm p-4 flex gap-1 items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center bg-slate-100 rounded-[2rem] p-1 border border-slate-200 focus-within:border-blue-400 focus-within:bg-white transition-colors shadow-inner", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleSend(),
                placeholder: "Schreiben Sie eine Nachricht auf Deutsch...",
                className: "flex-1 bg-transparent border-none outline-none px-6 py-3 text-slate-800 placeholder:text-slate-400"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: !input.trim() || isLoading,
                className: "w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mr-1 shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20, className: "ml-1" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-2 text-xs text-slate-400", children: "Реплики собеседника написаны заранее: отвечайте вслух или письменно." })
        ] })
      ] })
    ] });
  };

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
