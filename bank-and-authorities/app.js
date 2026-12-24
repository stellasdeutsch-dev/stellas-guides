/* bank-and-authorities */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs
  var __iconData = {
    name: "arrow-right-left",
    size: 24,
    node: [
      ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
      ["path", { d: "M20 7H4", key: "zbl0bi" }],
      ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
      ["path", { d: "M4 17h16", key: "g4d7ey" }]
    ]
  };
  __iconData.node;
  var ArrowRightLeft = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData3 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData3.node;
  var Briefcase = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building-complex.mjs
  var __iconData4 = {
    name: "building-complex",
    size: 24,
    node: [
      ["path", { d: "M10 12h4", key: "a56b0p" }],
      ["path", { d: "M10 8h4", key: "1sr2af" }],
      ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
      [
        "path",
        {
          d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
          key: "secmi2"
        }
      ],
      ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }]
    ],
    aliases: ["building-2"]
  };
  __iconData4.node;
  var BuildingComplex = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building.mjs
  var __iconData5 = {
    name: "building",
    size: 24,
    node: [
      ["path", { d: "M12 10h.01", key: "1nrarc" }],
      ["path", { d: "M12 14h.01", key: "1etili" }],
      ["path", { d: "M12 6h.01", key: "1vi96p" }],
      ["path", { d: "M16 10h.01", key: "1m94wz" }],
      ["path", { d: "M16 14h.01", key: "1gbofw" }],
      ["path", { d: "M16 6h.01", key: "1x0f13" }],
      ["path", { d: "M8 10h.01", key: "19clt8" }],
      ["path", { d: "M8 14h.01", key: "6423bh" }],
      ["path", { d: "M8 6h.01", key: "1dz90k" }],
      ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3", key: "cabbwy" }],
      ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" }]
    ]
  };
  __iconData5.node;
  var Building = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData6 = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData6.node;
  var Calendar = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData10 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData10.node;
  var Clock = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData11 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData11.node;
  var Coins = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData12 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData12.node;
  var CreditCard = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/download.mjs
  var __iconData13 = {
    name: "download",
    size: 24,
    node: [
      ["path", { d: "M12 15V3", key: "m9g1x1" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
      ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
    ]
  };
  __iconData13.node;
  var Download = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Headphones = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/landmark.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Landmark = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData17 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData17.node;
  var LoaderCircle = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData18 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData18.node;
  var Lock = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData19 = {
    name: "map-pin",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
          key: "1r0f0z"
        }
      ],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
    ]
  };
  __iconData19.node;
  var MapPin = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData20 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData20.node;
  var Menu = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var MessageCircle = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData22 = {
    name: "pen-tool",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18",
          key: "xomle8"
        }
      ],
      [
        "path",
        {
          d: "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z",
          key: "1l2y8y"
        }
      ],
      ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
      ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
    ]
  };
  __iconData22.node;
  var PenTool = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Play = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var Send = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.mjs
  var __iconData25 = {
    name: "upload",
    size: 24,
    node: [
      ["path", { d: "M12 3v12", key: "1x0j5s" }],
      ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
    ]
  };
  __iconData25.node;
  var Upload = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData26 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData26.node;
  var User = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData27 = {
    name: "wallet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
          key: "18etb6"
        }
      ],
      ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
    ]
  };
  __iconData27.node;
  var Wallet = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData28 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData28.node;
  var X = createLucideIcon(__iconData28);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  function base64ToArrayBuffer(base64) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  }
  function writeString(view, offset, string) {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }
  function pcmToWav(pcm16Array, sampleRate) {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
    const dataSize = pcm16Array.length * 2;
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
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataSize, true);
    let offset = 44;
    for (let i = 0; i < pcm16Array.length; i++, offset += 2) {
      view.setInt16(offset, pcm16Array[i], true);
    }
    return new Blob([view], { type: "audio/wav" });
  }
  var withExponentialBackoff = async (fn, maxRetries = 3) => {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, i) * 1e3));
      }
    }
  };
  var VOCABULARY_GROUPS = [
    {
      title: "В банке (Die Bank)",
      icon: Landmark,
      words: [
        { de: "die Bank", ru: "банк", tr: "ди БАНК", icon: Landmark },
        { de: "das Konto", ru: "счет", tr: "дас КОН-то", icon: Wallet },
        { de: "das Geld", ru: "деньги", tr: "дас ГЭЛЬТ", icon: Coins },
        { de: "der Geldautomat", ru: "банкомат", tr: "дэр ГЭЛЬТ-ау-то-мат", icon: CreditCard },
        { de: "die Überweisung", ru: "денежный перевод", tr: "ди ю-бэр-ВАЙ-зунг", icon: ArrowRightLeft },
        { de: "die EC-Karte", ru: "дебетовая карта", tr: "ди э-ЦЭ КАР-тэ", icon: CreditCard },
        { de: "die Kreditkarte", ru: "кредитная карта", tr: "ди крэ-ДИТ-кар-тэ", icon: CreditCard },
        { de: "der Zins (die Zinsen)", ru: "процент", tr: "дэр ЦИНС (ди ЦИН-зэн)", icon: Coins },
        { de: "der Kredit", ru: "кредит", tr: "дэр крэ-ДИТ", icon: Building },
        { de: "das Bargeld", ru: "наличные", tr: "дас БАР-гэльт", icon: Coins },
        { de: "der Schalter", ru: "окошко, касса", tr: "дэр ШАЛЬ-тэр", icon: User },
        { de: "der Kontoauszug", ru: "выписка по счету", tr: "дэр КОН-то-аус-цук", icon: FileText },
        { de: "die Gebühr", ru: "комиссия, сбор", tr: "ди гэ-БЮР", icon: Coins },
        { de: "die Schulden", ru: "долги", tr: "ди ШУЛЬ-дэн", icon: FileText },
        { de: "die PIN-Nummer", ru: "ПИН-код", tr: "ди ПИН НУМ-мэр", icon: Lock }
      ]
    },
    {
      title: "Госслужбы (Die Behörden)",
      icon: BuildingComplex,
      words: [
        { de: "das Bürgeramt", ru: "центр обслуживания граждан", tr: "дас БЮР-гэр-амт", icon: Building },
        { de: "der Ausweis", ru: "удостоверение личности", tr: "дэр АУС-вайс", icon: User },
        { de: "der Reisepass", ru: "загранпаспорт", tr: "дэр РАЙ-зэ-пас", icon: User },
        { de: "das Formular", ru: "формуляр, бланк", tr: "дас фор-му-ЛАР", icon: FileText },
        { de: "der Termin", ru: "запись, встреча", tr: "дэр тэр-МИН", icon: Calendar },
        { de: "die Anmeldung", ru: "прописка, регистрация", tr: "ди АН-мэль-дунг", icon: MapPin },
        { de: "der Beamte", ru: "чиновник", tr: "дэр бэ-АМ-тэ", icon: Briefcase },
        { de: "die Unterschrift", ru: "подпись", tr: "ди УН-тэр-шрифт", icon: PenTool },
        { de: "das Dokument", ru: "документ", tr: "дас до-ку-МЭНТ", icon: FileText },
        { de: "die Wartezeit", ru: "время ожидания", tr: "ди ВАР-тэ-цайт", icon: Clock },
        { de: "die Steuernummer", ru: "ИНН", tr: "ди ШТОЙ-эр-нум-мэр", icon: FileText },
        { de: "der Antrag", ru: "заявление", tr: "дэр АН-трак", icon: FileText },
        { de: "die Aufenthaltserlaubnis", ru: "ВНЖ", tr: "ди АУФ-энт-хальтс-эр-ляуп-нис", icon: MapPin },
        { de: "die Bescheinigung", ru: "справка", tr: "ди бэ-ШАЙ-ни-гунг", icon: FileText },
        { de: "das Rathaus", ru: "ратуша (мэрия)", tr: "дас РАТ-хаус", icon: Landmark }
      ]
    },
    {
      title: "Действия (Verben)",
      icon: PenTool,
      words: [
        { de: "abheben", ru: "снимать (деньги)", tr: "АП-хэ-бэн", icon: Upload },
        { de: "einzahlen", ru: "вносить (на счет)", tr: "АЙН-ца-лэн", icon: Download },
        { de: "überweisen", ru: "переводить (деньги)", tr: "ю-бэр-ВАЙ-зэн", icon: ArrowRightLeft },
        { de: "beantragen", ru: "подавать заявление", tr: "бэ-АН-тра-гэн", icon: FileText },
        { de: "ausfüllen", ru: "заполнять (бланк)", tr: "АУС-фюл-лэн", icon: PenTool },
        { de: "unterschreiben", ru: "подписывать", tr: "ун-тэр-ШРАЙ-бэн", icon: PenTool },
        { de: "eröffnen", ru: "открывать (счет)", tr: "эр-ЁФ-нэн", icon: Briefcase },
        { de: "sperren", ru: "блокировать", tr: "ШПЭ-рэн", icon: Lock },
        { de: "verlängern", ru: "продлевать", tr: "фэр-ЛЯН-гэрн", icon: Clock },
        { de: "warten", ru: "ждать", tr: "ВАР-тэн", icon: Clock }
      ]
    },
    {
      title: "Полезные фразы (Phrasen)",
      icon: MessageCircle,
      words: [
        { de: "Ich möchte ein Konto eröffnen.", ru: "Я хотела бы открыть счет.", tr: "их мёх-тэ айн кон-то эр-ёф-нэн.", icon: MessageCircle },
        { de: "Wo ist der nächste Geldautomat?", ru: "Где ближайший банкомат?", tr: "во ист дэр нэх-стэ гэльт-ау-то-мат?", icon: MessageCircle },
        { de: "Ich brauche einen Termin.", ru: "Мне нужна запись на прием.", tr: "их брау-хэ ай-нэн тэр-мин.", icon: MessageCircle },
        { de: "Ich muss mich ummelden.", ru: "Мне нужно перепрописаться.", tr: "их мус михь ум-мэль-дэн.", icon: MessageCircle },
        { de: "Können Sie mir helfen?", ru: "Вы можете мне помочь?", tr: "кён-нэн зи мир хэль-фэн?", icon: MessageCircle },
        { de: "Meine Karte wurde eingezogen.", ru: "Мою карту 'съел' банкомат.", tr: "май-нэ кар-тэ вур-дэ айн-гэ-цо-гэн.", icon: MessageCircle },
        { de: "Ich habe meine PIN vergessen.", ru: "Я забыла свой ПИН-код.", tr: "их ха-бэ май-нэ пин фэр-гэс-сэн.", icon: MessageCircle },
        { de: "Bitte füllen Sie dieses Formular aus.", ru: "Пожалуйста, заполните этот бланк.", tr: "бит-тэ фюл-лэн зи ди-зэс фор-му-лар аус.", icon: MessageCircle },
        { de: "Unterschreiben Sie bitte hier.", ru: "Распишитесь, пожалуйста, здесь.", tr: "ун-тэр-шрай-бэн зи бит-тэ хир.", icon: MessageCircle },
        { de: "Wie hoch sind die Gebühren?", ru: "Насколько высоки комиссии?", tr: "ви хох зинд ди гэ-бю-рэн?", icon: MessageCircle },
        { de: "Ich möchte Geld abheben.", ru: "Я хочу снять деньги.", tr: "их мёх-тэ гэльт ап-хэ-бэн.", icon: MessageCircle },
        { de: "Haben Sie Ihren Ausweis dabei?", ru: "У вас с собой удостоверение личности?", tr: "ха-бэн зи и-рэн аус-вайс да-бай?", icon: MessageCircle },
        { de: "Ziehen Sie bitte eine Nummer.", ru: "Пожалуйста, возьмите талончик.", tr: "ци-эн зи бит-тэ ай-нэ нум-мэр.", icon: MessageCircle },
        { de: "Der Nächste, bitte!", ru: "Следующий, пожалуйста!", tr: "дэр нэх-стэ бит-тэ!", icon: MessageCircle },
        { de: "Mein Visum läuft bald ab.", ru: "Моя виза скоро истекает.", tr: "майн ви-зум лойфт бальт ап.", icon: MessageCircle }
      ]
    }
  ];
  var SPRACHMIX = [
    { text: "Вчера у меня был очень насыщенный день. Сначала мне нужно было пойти в ", word: "die Bank", de: true },
    { text: ", чтобы ", word: "ein Konto eröffnen", de: true },
    { text: ". Я взяла талончик и стала ждать, пока освободится ", word: "der Schalter", de: true },
    { text: ". Когда подошла моя очередь, сотрудник попросил показать ", word: "den Ausweis", de: true },
    { text: ". Я дала ему свой паспорт, и он дал мне ", word: "das Formular", de: true },
    { text: " для заполнения." },
    { text: "\n\nПосле того как я всё заполнила, мне нужно было поставить ", word: "die Unterschrift", de: true },
    { text: " в самом низу. Сотрудник объяснил, как работают ", word: "die Gebühren", de: true },
    { text: " и когда мне по почте придет моя новая ", word: "die EC-Karte", de: true },
    { text: ". Теперь я наконец-то смогу ", word: "Geld abheben", de: true },
    { text: " в любом банкомате города!" },
    { text: "\n\nНо на этом дела не закончились. У меня был ", word: "der Termin", de: true },
    { text: " в ", word: "das Bürgeramt", de: true },
    { text: ". Мне нужно было сделать ", word: "die Anmeldung", de: true },
    { text: " по новому адресу проживания. Я очень боялась, что забыла какой-нибудь важный ", word: "das Dokument", de: true },
    { text: "." },
    { text: "\n\nК счастью, строгий, но вежливый ", word: "der Beamte", de: true },
    { text: " быстро проверил мой договор аренды и паспорт. Он выдал мне ", word: "die Bescheinigung", de: true },
    { text: ", которая подтверждает мою прописку. Теперь я официально местная жительница и могу спокойно заниматься своими делами!" }
  ];
  var DIALOGS = [
    {
      level: "Базовый: У банкомата",
      lines: [
        { speaker: "A", de: "Entschuldigung, wo ist der nächste Geldautomat?", ru: "Извините, где ближайший банкомат?" },
        { speaker: "B", de: "Gleich um die Ecke, neben der Post.", ru: "Прямо за углом, рядом с почтой." },
        { speaker: "A", de: "Kann ich dort auch Geld einzahlen?", ru: "Я могу там также внести деньги?" },
        { speaker: "B", de: "Nein, dieser Automat ist nur zum Abheben.", ru: "Нет, этот банкомат только для снятия." }
      ]
    },
    {
      level: "Средний: Прописка в Bürgeramt",
      lines: [
        { speaker: "Beamter", de: "Guten Tag. Was kann ich für Sie tun?", ru: "Добрый день. Чем могу вам помочь?" },
        { speaker: "Kunde", de: "Guten Tag. Ich habe heute einen Termin für die Anmeldung.", ru: "Добрый день. У меня сегодня запись на прописку." },
        { speaker: "Beamter", de: "Haben Sie Ihren Reisepass und das Formular vom Vermieter dabei?", ru: "У вас с собой загранпаспорт и формуляр от арендодателя?" },
        { speaker: "Kunde", de: "Ja, hier bitte. Ich brauche auch eine Meldebescheinigung.", ru: "Да, вот, пожалуйста. Мне также нужна справка о регистрации." },
        { speaker: "Beamter", de: "Gut. Bitte unterschreiben Sie hier unten. Die Anmeldung ist kostenlos.", ru: "Хорошо. Пожалуйста, распишитесь здесь внизу. Регистрация бесплатная." }
      ]
    },
    {
      level: "Продвинутый: Блокировка карты",
      lines: [
        { speaker: "Kunde", de: "Hilfe! Der Geldautomat hat meine EC-Karte eingezogen!", ru: "Помогите! Банкомат 'съел' мою дебетовую карту!" },
        { speaker: "Bank", de: "Beruhigen Sie sich. Haben Sie die PIN dreimal falsch eingegeben?", ru: "Успокойтесь. Вы ввели ПИН-код три раза неправильно?" },
        { speaker: "Kunde", de: "Nein, der Bildschirm wurde plötzlich schwarz. Ich möchte die Karte sofort sperren lassen.", ru: "Нет, экран внезапно стал черным. Я хочу немедленно заблокировать карту." },
        { speaker: "Bank", de: "Ich verstehe. Ich brauche Ihren Ausweis oder Ihre Kontonummer, um sie zu sperren.", ru: "Понимаю. Мне нужен ваш паспорт или номер счета, чтобы заблокировать её." },
        { speaker: "Kunde", de: "Hier ist mein Ausweis. Wie lange dauert es, bis ich eine neue Karte bekomme?", ru: "Вот мой паспорт. Сколько времени займет получение новой карты?" },
        { speaker: "Bank", de: "Etwa drei bis fünf Werktage per Post. Ein neues PIN-Schreiben kommt separat.", ru: "Около трех-пяти рабочих дней по почте. Новое письмо с ПИН-кодом придет отдельно." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Как правильно сказать “Я хочу снять деньги”?",
      options: [
        "Ich möchte Geld einzahlen.",
        "Ich möchte Geld abheben.",
        "Ich möchte Geld überweisen."
      ],
      correctAnswer: 1,
      explanation: "Глагол “abheben” означает “снимать (деньги со счета)”. “Einzahlen” – вносить, а “überweisen” – переводить."
    },
    {
      question: "Выберите правильный предлог: “Ich gehe ____ Bank”.",
      options: [
        "zum",
        "bei der",
        "zur"
      ],
      correctAnswer: 2,
      explanation: "С учреждениями (Bank, Post, Polizei) в немецком чаще всего используется предлог “zu” + Dativ. Так как die Bank (жен.род), получается zu der -> zur Bank. Также допустимо “auf die Bank”, но “zur” универсальнее."
    },
    {
      question: "Что означает слово “das Formular”?",
      options: [
        "Форма сотрудников банка",
        "Банковский счет",
        "Бланк для заполнения"
      ],
      correctAnswer: 2,
      explanation: "“Das Formular” – это бумажный или электронный бланк/анкета, который нужно заполнить (ausfüllen)."
    },
    {
      question: "Как называется комиссия или сбор за услуги на немецком?",
      options: [
        "Die Zinsen",
        "Die Gebühr",
        "Die Steuern"
      ],
      correctAnswer: 1,
      explanation: "“Die Gebühr” (мн.ч. die Gebühren) – это комиссия или сервисный сбор. “Die Zinsen” – это проценты по кредиту/вкладу, а “Die Steuern” – налоги."
    },
    {
      question: "Вы стоите в Bürgeramt. Сотрудник говорит: “Haben Sie einen Termin?”. Что он спрашивает?",
      options: [
        "У вас есть паспорт?",
        "Вы записаны?",
        "Вам нужен переводчик?"
      ],
      correctAnswer: 1,
      explanation: "“Der Termin” – это назначенная встреча или запись на определенное время. Без записи (ohne Termin) во многие госучреждения Германии не попасть."
    },
    {
      question: "Какой глагол используется с “ein Konto” (счет), чтобы официально сказать “открыть счет”?",
      options: [
        "eröffnen",
        "aufmachen",
        "starten"
      ],
      correctAnswer: 0,
      explanation: "В официальном контексте для открытия счета используется глагол “eröffnen” (ein Konto eröffnen). “Aufmachen” слишком разговорное (открыть дверь/окно)."
    }
  ];
  var generateHeroImage = async () => {
    if (!API_KEY) return null;
    return withExponentialBackoff(async () => {
      const payload = {
        instances: { prompt: "3d Pixar surrealism style illustration of a friendly modern bank interior and a neat bright German city hall bureau. Warm lighting, rounded shapes, clear, optimistic atmosphere, highly detailed" },
        parameters: { sampleCount: 1 }
      };
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.predictions?.[0]?.bytesBase64Encoded) {
        return `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
      }
      throw new Error("No image generated");
    });
  };
  var playTTS = async (text, setLoadingState) => {
    if (!API_KEY) return;
    setLoadingState(true);
    try {
      const payload = {
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
        },
        model: "gemini-2.5-flash-preview-tts"
      };
      const response = await withExponentialBackoff(async () => {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("TTS API Error");
        return res;
      });
      const result = await response.json();
      const part = result?.candidates?.[0]?.content?.parts?.[0];
      if (part?.inlineData?.data) {
        const sampleRate = parseInt(part.inlineData.mimeType.match(/rate=(\d+)/)[1], 10);
        const pcmData = base64ToArrayBuffer(part.inlineData.data);
        const pcm16 = new Int16Array(pcmData);
        const wavBlob = pcmToWav(pcm16, sampleRate);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        audio.play();
      }
    } catch (error) {
      console.error("TTS Error:", error);
    } finally {
      setLoadingState(false);
    }
  };
  var sendChatMessage = async (history, message) => {
    if (!API_KEY) return { role: "model", parts: [{ text: "Укажите API_KEY для работы чата." }] };
    const systemInstruction = {
      parts: [{
        text: "Ты носитель немецкого языка, работаешь сотрудником банка или госслужащим (Bürgeramt) в Германии. Пользователь изучает немецкий (уровень A2-B1). Твоя задача разыграть ролевую игру по теме 'Банк и Госслужбы'. Отвечай преимущественно на немецком, используй современную лексику. Если пользователь делает грубые ошибки или просит объяснить - мягко поправляй или объясняй на русском языке. Будь вежливым и реалистичным."
      }]
    };
    const newHistory = [...history, { role: "user", parts: [{ text: message }] }];
    const payload = {
      contents: newHistory,
      systemInstruction
    };
    return withExponentialBackoff(async () => {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.candidates?.[0]?.content) {
        return result.candidates[0].content;
      }
      throw new Error("Chat generation failed");
    });
  };
  var VocabCard = ({ item }) => {
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const Icon2 = item.icon || FileText;
    let bgColor = "bg-white/60 border-slate-100";
    let iconBg = "bg-slate-100 text-slate-600";
    if (item.de.startsWith("der ")) {
      bgColor = "bg-blue-50/80 border-blue-200";
      iconBg = "bg-blue-200 text-blue-700";
    } else if (item.de.startsWith("die ")) {
      bgColor = "bg-rose-50/80 border-rose-200";
      iconBg = "bg-rose-200 text-rose-700";
    } else if (item.de.startsWith("das ")) {
      bgColor = "bg-emerald-50/80 border-emerald-200";
      iconBg = "bg-emerald-200 text-emerald-700";
    } else if (item.de.split(" ").length === 1 || item.de.endsWith("en") || item.de.endsWith("n")) {
      bgColor = "bg-amber-50/80 border-amber-200";
      iconBg = "bg-amber-200 text-amber-700";
    } else {
      bgColor = "bg-purple-50/80 border-purple-200";
      iconBg = "bg-purple-200 text-purple-700";
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `backdrop-blur-md p-4 rounded-[24px] border shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-md transition-all duration-300 flex items-center justify-between group ${bgColor}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${iconBg}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-slate-800 text-lg", children: item.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm", children: item.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-500/80 text-xs mt-1 font-medium", children: item.tr })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => playTTS(item.de, setIsLoading),
          disabled: isLoading,
          className: "w-10 h-10 rounded-full bg-white/50 text-slate-600 flex items-center justify-center hover:bg-white hover:text-indigo-600 transition-colors flex-shrink-0 shadow-sm",
          children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 ml-1" })
        }
      )
    ] });
  };
  var QuizComponent = () => {
    const [currentAnswers, setCurrentAnswers] = (0, import_react4.useState)({});
    const handleAnswer = (qIndex, aIndex) => {
      setCurrentAnswers((prev) => ({ ...prev, [qIndex]: aIndex }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-in fade-in duration-500", children: QUIZ.map((q, qIndex) => {
      const isAnswered = currentAnswers[qIndex] !== void 0;
      const isCorrect = currentAnswers[qIndex] === q.correctAnswer;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-6 md:p-8 rounded-[32px] shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold text-slate-800 mb-4", children: [
          qIndex + 1,
          ". ",
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, aIndex) => {
          let btnStyle = "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200";
          if (isAnswered) {
            if (aIndex === q.correctAnswer) btnStyle = "bg-green-100 text-green-800 border-green-300";
            else if (aIndex === currentAnswers[qIndex]) btnStyle = "bg-red-100 text-red-800 border-red-300";
            else btnStyle = "bg-slate-50 text-slate-400 border-slate-100 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => !isAnswered && handleAnswer(qIndex, aIndex),
              disabled: isAnswered,
              className: `w-full text-left px-6 py-4 rounded-[20px] border transition-all duration-300 ${btnStyle} flex justify-between items-center`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                isAnswered && aIndex === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-green-600" }),
                isAnswered && aIndex === currentAnswers[qIndex] && aIndex !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-red-600" })
              ]
            },
            aIndex
          );
        }) }),
        isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 p-4 rounded-[20px] ${isCorrect ? "bg-green-50" : "bg-red-50"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm font-medium text-slate-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: isCorrect ? "text-green-700 font-bold" : "text-red-700 font-bold", children: isCorrect ? "Верно! " : "Неверно. " }),
          q.explanation
        ] }) })
      ] }, qIndex);
    }) });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [chatHistory, setChatHistory] = (0, import_react4.useState)([]);
    const [chatInput, setChatInput] = (0, import_react4.useState)("");
    const [isChatLoading, setIsChatLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      generateHeroImage().then(setHeroImage).catch(console.error);
    }, []);
    (0, import_react4.useEffect)(() => {
      if (activeTab === "chat" && chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, [chatHistory, activeTab]);
    const handleSendMessage = async (e) => {
      e.preventDefault();
      if (!chatInput.trim() || isChatLoading) return;
      const userMessage = chatInput;
      setChatInput("");
      setChatHistory((prev) => [...prev, { role: "user", parts: [{ text: userMessage }] }]);
      setIsChatLoading(true);
      try {
        const response = await sendChatMessage(chatHistory, userMessage);
        setChatHistory((prev) => [...prev, response]);
      } catch (error) {
        console.error("Chat Error:", error);
        setChatHistory((prev) => [...prev, { role: "model", parts: [{ text: "Извините, произошла ошибка связи. Попробуйте еще раз." }] }]);
      } finally {
        setIsChatLoading(false);
      }
    };
    const tabs = [
      { id: "vocab", label: "Словарь", icon: BookOpen },
      { id: "mix", label: "История", icon: Headphones },
      { id: "dialogs", label: "Диалоги", icon: MessageCircle },
      { id: "quiz", label: "Тест", icon: CircleQuestionMark },
      { id: "chat", label: "Практика диалога", icon: Send }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-slate-800 font-sans selection:bg-indigo-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-indigo-600", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "w-6 h-6" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-xl tracking-tight text-slate-800", children: "Stellas Deutsch" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex gap-1", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
                  ${activeTab === tab.id ? "bg-indigo-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-4 h-4" }),
                tab.label
              ]
            },
            tab.id
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "md:hidden p-2 text-slate-600",
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-6 h-6" })
            }
          )
        ] }),
        isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-xl border-b shadow-lg p-4 flex flex-col gap-2", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActiveTab(tab.id);
              setIsMobileMenuOpen(false);
            },
            className: `w-full text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all flex items-center gap-3
                  ${activeTab === tab.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-5 h-5" }),
              tab.label
            ]
          },
          tab.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto pt-24 pb-20 px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12 relative rounded-[40px] overflow-hidden bg-slate-200 h-[250px] md:h-[350px] shadow-sm flex items-center justify-center", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Bank and City Hall", className: "w-full h-full object-cover animate-in fade-in duration-1000" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-slate-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin mb-2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "Генерация иллюстрации..." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight", children: "Bank und Behörden" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 md:text-lg", children: "Интерактивный курс по немецкому языку для жизни в Германии" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[50vh]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-bottom-4 fade-in duration-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 px-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-6 h-6 text-indigo-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Словарь и Фразы" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-4 px-2", children: "Кликайте на иконку Play для прослушивания правильного произношения. Ударные гласные в транскрипции выделены ЗАГЛАВНОЙ буквой." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-3 mb-8 px-2 text-sm font-medium", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-blue-500" }),
                " der (Мужской)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-rose-500" }),
                " die (Женский)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-emerald-500" }),
                " das (Средний)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-amber-500" }),
                " Глаголы"
              ] })
            ] }),
            VOCABULARY_GROUPS.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4 px-2 mt-8", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-indigo-50 text-indigo-600 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: group.title })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
            ] }, gIdx))
          ] }),
          activeTab === "mix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-bottom-4 fade-in duration-500 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 px-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6 text-indigo-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Sprachmix (История)" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8 px-2", children: "Прочитайте историю. Немецкие слова вплетены в русский текст. Кликайте на немецкие слова, чтобы услышать их!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-xl p-6 md:p-10 rounded-[40px] shadow-sm border border-slate-100 text-lg md:text-xl leading-relaxed text-slate-700", children: SPRACHMIX.map((item, idx) => {
              if (item.de) {
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MixWordButton, { word: item.word }, idx);
              }
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.text }, idx);
            }) })
          ] }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-bottom-4 fade-in duration-500 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 px-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-6 h-6 text-indigo-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Диалоги" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-6 md:p-8 rounded-[32px] shadow-sm border border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-indigo-600 mb-6 pb-4 border-b border-slate-100", children: dialog.level }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${line.speaker === "A" || line.speaker === "Kunde" ? "items-end" : "items-start"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider px-2", children: line.speaker }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] p-4 rounded-[24px] ${line.speaker === "A" || line.speaker === "Kunde" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-slate-100 text-slate-800 rounded-tl-sm"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-1", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${line.speaker === "A" || line.speaker === "Kunde" ? "text-indigo-200" : "text-slate-500"}`, children: line.ru })
                ] })
              ] }, lIdx)) })
            ] }, dIdx)) })
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 px-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-6 h-6 text-indigo-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Проверка знаний" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizComponent, {})
          ] }),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-bottom-4 fade-in duration-500 max-w-3xl mx-auto h-[600px] flex flex-col bg-white/80 backdrop-blur-xl rounded-[40px] shadow-sm border border-slate-100 overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 border-b border-slate-100 bg-white/50 flex items-center gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingComplex, { className: "w-6 h-6" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg", children: "Herr Müller" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Сотрудник банка / Госслужащий" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
              chatHistory.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center text-slate-400 my-10", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-12 h-12 mx-auto mb-4 opacity-50" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
                  "Напишите сообщение, чтобы начать ролевую игру.",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  'Например: "Guten Tag, ich möchte ein Konto eröffnen."'
                ] })
              ] }),
              chatHistory.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] p-4 rounded-[24px] text-[15px] leading-relaxed ${msg.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-slate-100 text-slate-800 rounded-tl-sm"}`, children: msg.parts[0].text }) }, idx)),
              isChatLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-100 text-slate-800 p-4 rounded-[24px] rounded-tl-sm flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                " печатает..."
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { onSubmit: handleSendMessage, className: "p-4 bg-white/80 border-t border-slate-100 flex gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: chatInput,
                  onChange: (e) => setChatInput(e.target.value),
                  placeholder: "Ваше сообщение на немецком...",
                  className: "flex-1 bg-slate-50 border border-slate-200 rounded-full px-6 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all",
                  disabled: isChatLoading
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: isChatLoading || !chatInput.trim(),
                  className: "w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5 ml-1" })
                }
              )
            ] })
          ] })
        ] })
      ] })
    ] });
  }
  var MixWordButton = ({ word }) => {
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => playTTS(word, setIsLoading),
        disabled: isLoading,
        className: "inline-flex items-center gap-1 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-lg font-medium transition-colors mx-1 disabled:opacity-70",
        children: [
          word,
          isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3" })
        ]
      }
    );
  };

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
