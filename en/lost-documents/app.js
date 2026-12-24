/* lost-documents */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData4 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData4.node;
  var Check = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData5 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData5.node;
  var CircleCheck = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData6 = {
    name: "coffee",
    size: 24,
    node: [
      ["path", { d: "M10 2v2", key: "7u0qdc" }],
      ["path", { d: "M14 2v2", key: "6buw04" }],
      [
        "path",
        {
          d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
          key: "pwadti"
        }
      ],
      ["path", { d: "M6 2v2", key: "colzsn" }]
    ]
  };
  __iconData6.node;
  var Coffee = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData7 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData7.node;
  var CreditCard = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-frowning.mjs
  var __iconData8 = {
    name: "face-slightly-frowning",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["path", { d: "M9 16a5 5 0 0 1 6 0", key: "qm5ecf" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["frown"]
  };
  __iconData8.node;
  var FaceSlightlyFrowning = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData9 = {
    name: "face-slightly-smiling",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M16.472 15a6 6 0 0 1-8.943 0", key: "rfp2pa" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["smile"]
  };
  __iconData9.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/glasses.mjs
  var __iconData11 = {
    name: "glasses",
    size: 24,
    node: [
      ["circle", { cx: "6", cy: "15", r: "4", key: "vux9w4" }],
      ["circle", { cx: "18", cy: "15", r: "4", key: "18o8ve" }],
      ["path", { d: "M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2", key: "1ag4bs" }],
      ["path", { d: "M2.5 13 5 7c.7-1.3 1.4-2 3-2", key: "1hm1gs" }],
      ["path", { d: "M21.5 13 19 7c-.7-1.3-1.5-2-3-2", key: "1r31ai" }]
    ]
  };
  __iconData11.node;
  var Glasses = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key.mjs
  var __iconData12 = {
    name: "key",
    size: 24,
    node: [
      ["path", { d: "m2 21 9.6-9.6", key: "9l79m3" }],
      [
        "path",
        { d: "m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19", key: "fw8biw" }
      ],
      ["circle", { cx: "15.5", cy: "7.5", r: "5.5", key: "4wxmhb" }]
    ]
  };
  __iconData12.node;
  var Key = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData13 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData13.node;
  var LoaderCircle = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/luggage.mjs
  var __iconData14 = {
    name: "luggage",
    size: 24,
    node: [
      [
        "path",
        { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2", key: "1m57jg" }
      ],
      ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14", key: "1l99gc" }],
      ["path", { d: "M10 20h4", key: "ni2waw" }],
      ["circle", { cx: "16", cy: "20", r: "2", key: "1vifvg" }],
      ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
    ]
  };
  __iconData14.node;
  var Luggage = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var MapPin = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var MessageCircle = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Play = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData18 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData18.node;
  var RefreshCw = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData19 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData19.node;
  var Search = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData21 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData21.node;
  var Smartphone = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Sparkles = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Volume2 = createLucideIcon(__iconData23);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var createWavUrl = (pcmBase64) => {
    const pcmData = base64ToArrayBuffer(pcmBase64);
    const int16Array = new Int16Array(pcmData);
    const wavHeader = new ArrayBuffer(44);
    const view = new DataView(wavHeader);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) view.setUint8(offset + i, string.charCodeAt(i));
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + int16Array.length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, 24e3, true);
    view.setUint32(28, 24e3 * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, int16Array.length * 2, true);
    const wavBlob = new Blob([wavHeader, int16Array], { type: "audio/wav" });
    return URL.createObjectURL(wavBlob);
  };
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429) throw new Error("Too Many Requests");
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((res) => setTimeout(res, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var VOCABULARY = [
    {
      category: "Documents",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5 text-indigo-500" }),
      items: [
        { de: "der Reisepass", ru: "passport", tr: "RY-zuh-pahss" },
        { de: "der Personalausweis", ru: "ID card", tr: "pair-zoh-NAHL-owss-vice" },
        { de: "der Führerschein", ru: "driver's license", tr: "FÜ-rah-shine" },
        { de: "die Unterlagen", ru: "documents (paperwork)", tr: "OON-tah-lah-gen" },
        { de: "das Formular", ru: "form", tr: "for-moo-LAR" }
      ]
    },
    {
      category: "Actions",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-5 h-5 text-rose-500" }),
      items: [
        { de: "verlieren", ru: "to lose", tr: "fair-LEER-en" },
        { de: "suchen", ru: "to look for", tr: "ZOO-khen" },
        { de: "finden", ru: "to find", tr: "FIN-den" },
        { de: "sperren lassen", ru: "to have (a card) blocked", tr: "SHPAIR-en LAHSS-en" },
        { de: "beantragen", ru: "to apply for", tr: "buh-AHN-trah-gen" },
        { de: "ausfüllen", ru: "to fill out", tr: "OWSS-fül-en" }
      ]
    },
    {
      category: "Places & people",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5 text-teal-500" }),
      items: [
        { de: "das Fundbüro", ru: "lost and found office", tr: "FOONT-bü-roh" },
        { de: "die Botschaft", ru: "embassy", tr: "BOHT-shahft" },
        { de: "die Polizeiwache", ru: "police station", tr: "poh-lee-TSY-vahkh-uh" },
        { de: "der Beamte", ru: "official / clerk", tr: "buh-AHM-tuh" },
        { de: "das Bürgeramt", ru: "local citizens' office", tr: "BÜR-gah-ahmt" }
      ]
    },
    {
      category: "SOS phrases",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldExclamationPoint, { className: "w-5 h-5 text-amber-500" }),
      items: [
        { de: "gestohlen", ru: "stolen", tr: "guh-SHTOH-len" },
        { de: "weg", ru: "gone / missing", tr: "VEK" },
        { de: "Keine Panik", ru: "don't panic", tr: "KY-nuh PAH-nik" },
        { de: "Hilfe brauchen", ru: "to need help", tr: "HIL-fuh BROW-khen" },
        { de: "gültig", ru: "valid", tr: "GÜL-tikh" }
      ]
    }
  ];
  var USEFUL_PHRASES = [
    { de: "Ich habe meinen Pass verloren.", ru: "I've lost my passport.", tr: "ikh HAH-buh MY-nen PAHSS fair-LOR-en" },
    { de: "Wo ist das nächste Fundbüro?", ru: "Where is the nearest lost and found office?", tr: "voh ist dahs NEKH-stuh FOONT-bü-roh?" },
    { de: "Meine Tasche wurde gestohlen.", ru: "My bag has been stolen.", tr: "MY-nuh TAHSH-uh VOOR-duh guh-SHTOH-len" },
    { de: "Können Sie mir bitte helfen?", ru: "Could you please help me?", tr: "KÖN-en zee MEE-ah BIT-uh HEL-fen?" },
    { de: "Ich muss meine Karte sperren.", ru: "I have to block my card.", tr: "ikh moos MY-nuh KAR-tuh SHPAIR-en" },
    { de: "Haben Sie etwas gefunden?", ru: "Have you found anything?", tr: "HAH-ben zee ET-vahs guh-FOON-den?" }
  ];
  var STORY_DATA = [
    {
      type: "ru",
      text: "The morning started out beautifully. The sun was shining through the window, and I decided to have breakfast at my favorite café. I ordered a coffee and a roll. But when I went to pay, I realized something was wrong. "
    },
    {
      type: "mix",
      text: "My bag was open. Meine Geldbörse (my wallet) war weg (was gone). First I felt Panik (panic). Where were my documents? Where was mein Ausweis (my ID)? I started to alles durchsuchen (search everything). Under the table, on the chair: nichts (nothing)."
    },
    {
      type: "mix",
      text: "I went up to the waiter and asked: “Haben Sie meine Geldbörse gesehen?” (Have you seen my wallet?). He smiled and pulled it out from under the counter. “Jemand hat sie gefunden” (Someone found it), he said. “Sie haben sie vergessen” (You left it behind), right by the entrance."
    },
    {
      type: "ru",
      text: "What a relief! I checked: passport, driver's license, cards, everything was there. At that moment I realized how important it is to pay attention, and also that the world is full of kind people."
    }
  ];
  var DIALOGS = [
    {
      title: "Level 1: Where's my passport?",
      description: "Talking with a friend at home.",
      difficulty: "Easy",
      lines: [
        { speaker: "Anna", de: "Lisa, hast du meinen Reisepass gesehen?", ru: "Lisa, have you seen my passport?" },
        { speaker: "Lisa", de: "Nein, wo hast du ihn hingelegt?", ru: "No, where did you put it?" },
        { speaker: "Anna", de: "Ich weiß es nicht. Ich bin gestresst!", ru: "I don't know. I'm so stressed!" },
        { speaker: "Lisa", de: "Schau mal auf dem Tisch nach.", ru: "Have a look on the table." },
        { speaker: "Anna", de: "Ah, hier ist er! Gott sei Dank.", ru: "Oh, here it is! Thank God." }
      ]
    },
    {
      title: "Level 2: Calling the lost and found",
      description: "The standard search procedure.",
      difficulty: "Medium",
      lines: [
        { speaker: "Sie", de: "Guten Tag. Ich habe meinen Rucksack verloren.", ru: "Hello. I've lost my backpack." },
        { speaker: "Beamter", de: "Guten Tag. Wann und wo haben Sie ihn verloren?", ru: "Hello. When and where did you lose it?" },
        { speaker: "Sie", de: "Heute Morgen im Bus Nummer 10.", ru: "This morning, on bus number 10." },
        { speaker: "Beamter", de: "Wie sieht der Rucksack aus?", ru: "What does the backpack look like?" },
        { speaker: "Sie", de: "Er ist blau und klein. Darin sind Dokumente.", ru: "It's small and blue. There are documents inside." },
        { speaker: "Beamter", de: "Moment bitte, ich schaue im System nach...", ru: "One moment, please, I'll check the system..." }
      ]
    },
    {
      title: "Level 3: At the police station (theft)",
      description: "A more complex and emotional situation.",
      difficulty: "Hard",
      lines: [
        { speaker: "Polizist", de: "Guten Tag, wie kann ich Ihnen helfen?", ru: "Hello, how can I help you?" },
        { speaker: "Max", de: "Meine Tasche wurde gestohlen! In der U-Bahn.", ru: "My bag has been stolen! On the subway." },
        { speaker: "Polizist", de: "Beruhigen Sie sich bitte. Waren Ausweisdokumente darin?", ru: "Please calm down. Were there any identity documents in it?" },
        { speaker: "Max", de: "Ja, mein Führerschein und mein Personalausweis.", ru: "Yes, my driver's license and my ID card." },
        { speaker: "Polizist", de: "Wir müssen eine Diebstahlsanzeige aufnehmen.", ru: "We need to file a theft report." },
        { speaker: "Max", de: "Was muss ich jetzt tun? Ich brauche die Papiere dringend.", ru: "What do I have to do now? I need those papers urgently." },
        { speaker: "Polizist", de: "Füllen Sie dieses Formular aus. Wir tun unser Bestes.", ru: "Fill out this form. We'll do our best." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you say “I've lost my passport”?",
      options: ["Ich habe meinen Pass gefunden.", "Ich habe meinen Pass verloren.", "Ich suche meinen Pass."],
      correct: 1,
      explanation: "“Verloren” is the participle of the verb verlieren (to lose). “Gefunden” means found."
    },
    {
      question: "Where do you go if you've found something that belongs to someone else?",
      options: ["Ins Fundbüro", "Ins Krankenhaus", "In die Bibliothek"],
      correct: 0,
      explanation: "Das Fundbüro is the lost and found. The logical place for things people have lost."
    },
    {
      question: "Which phrase means “to have a card blocked”?",
      options: ["Karte essen", "Karte sperren lassen", "Karte kaufen"],
      correct: 1,
      explanation: "“Sperren” means to block or to lock. If you lose your card, do it right away."
    },
    {
      question: "Pick the opposite of “weg” (gone / missing).",
      options: ["kaputt", "hier", "teuer"],
      correct: 1,
      explanation: "“Weg” means gone, not here. “Hier” means here."
    },
    {
      question: "What is “der Führerschein”?",
      options: ["A train ticket", "A driver's license", "A store receipt"],
      correct: 1,
      explanation: "Führer (driver) + Schein (document/certificate)."
    },
    {
      question: "What's the polite way to ask for help?",
      options: ["Hilfe!", "Können Sie mir bitte helfen?", "Ich will Hilfe jetzt."],
      correct: 1,
      explanation: "“Können Sie...” with “bitte” is the gold standard of politeness in German."
    }
  ];
  var SUITCASE_ITEMS = [
    { id: "pass", de: "der Reisepass", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "text-blue-500" }), phrase: "Ich nehme meinen Pass mit." },
    { id: "wallet", de: "die Geldbörse", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "text-amber-600" }), phrase: "Ich darf meine Geldbörse nicht vergessen." },
    { id: "keys", de: "der Schlüssel", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, { className: "text-yellow-500" }), phrase: "Wo ist mein Schlüssel?" },
    { id: "phone", de: "das Handy", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "text-slate-600" }), phrase: "Ich brauche mein Handy für die Karten." },
    { id: "glasses", de: "die Brille", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glasses, { className: "text-purple-500" }), phrase: "Ohne meine Brille sehe ich nichts." },
    { id: "card", de: "die Bankkarte", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "text-rose-500" }), phrase: "Ist die Bankkarte gesperrt? Nein, alles gut." }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isLoadingImage, setIsLoadingImage] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(new Audio());
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setIsLoadingImage(true);
        try {
          const response = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words related to travel documents in Pixar surrealism style, feminine and dreamy, soft focus, high quality" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (response.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setIsLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text, speed = 1) => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      try {
        const response = await fetchWithBackoff(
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
        const audioContent = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioContent) {
          const wavUrl = createWavUrl(audioContent);
          if (!audioRef.current) {
            audioRef.current = new Audio();
          }
          audioRef.current.src = wavUrl;
          audioRef.current.playbackRate = speed;
          await audioRef.current.play();
        }
      } catch (e) {
        console.error("TTS failed", e);
        throw e;
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocabulary":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
        case "sprachmix":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { playTTS });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowSection, { playTTS });
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F0F4F8] font-sans text-slate-800 selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/40 rounded-full blur-[120px] mix-blend-multiply animate-blob" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-rose-200/40 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-2000" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] bg-teal-200/40 rounded-full blur-[120px] mix-blend-multiply animate-blob animation-delay-4000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 pb-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "pt-12 pb-8 flex flex-col items-center text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full max-w-2xl h-64 rounded-[32px] overflow-hidden shadow-xl shadow-rose-100/50 mb-8 group bg-white/50 backdrop-blur-md transition-all duration-500 hover:shadow-2xl hover:shadow-rose-200/50", children: [
            isLoadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex items-center justify-center space-x-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 bg-rose-400 rounded-full animate-bounce" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 bg-rose-400 rounded-full animate-bounce delay-100" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 bg-rose-400 rounded-full animate-bounce delay-200" })
            ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Cozy study vibe", className: "w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-rose-100 to-teal-50 flex items-center justify-center text-rose-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent flex flex-col justify-end p-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl font-bold tracking-tight text-slate-800 mb-2", children: "Ruhe & Ordnung" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 font-medium opacity-90", children: "Find what's lost and stay calm" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "bg-white/60 backdrop-blur-xl p-1.5 rounded-full shadow-lg shadow-slate-200/50 border border-white/40 flex space-x-1 overflow-x-auto max-w-full", children: [
            { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
            { id: "sprachmix", label: "Story", icon: BookOpen },
            { id: "dialogs", label: "Dialogues", icon: MessageCircle },
            { id: "quiz", label: "Quiz", icon: CircleCheck },
            { id: "wow", label: "Suitcase", icon: Luggage }
          ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `
                  flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ease-out whitespace-nowrap
                  ${activeTab === tab.id ? "bg-white shadow-sm text-rose-600 scale-105" : "text-slate-500 hover:text-slate-700 hover:bg-white/40"}
                `,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16, className: `mr-2 ${activeTab === tab.id ? "text-rose-500" : "opacity-70"}` }),
                tab.label
              ]
            },
            tab.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "animate-fade-in-up min-h-[400px]", children: renderContent() }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 py-6 flex justify-center items-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-6 py-2 bg-white/30 backdrop-blur-md rounded-full border border-white/20 text-xs text-slate-500 font-medium", children: "Made in 2025 by Stellas Deutsch • Harmony in every word" }) })
      ] })
    ] });
  };
  var VocabularySection = ({ playTTS }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
      VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-slide-up", style: { animationDelay: `${idx * 100}ms` }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center mb-4 pl-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white rounded-xl shadow-sm mr-3 text-rose-400", children: group.icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-slate-700", children: group.category })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playTTS(word.de),
            className: "group relative bg-white/70 backdrop-blur-md border border-white/60 rounded-[24px] p-5 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-100 hover:bg-white",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-semibold text-indigo-400 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md", children: "DE" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-300 group-hover:text-indigo-500 transition-colors" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-bold text-slate-800 mb-1", children: word.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-500 mb-3", children: word.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs font-mono text-slate-400 bg-slate-50 inline-block px-2 py-1 rounded-lg border border-slate-100", children: [
                "[",
                word.tr,
                "]"
              ] })
            ]
          },
          wIdx
        )) })
      ] }, idx)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold text-slate-700 mb-6 pl-2 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 mr-2 text-rose-400" }),
          " Useful phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: USEFUL_PHRASES.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playTTS(phrase.de),
            className: "group flex items-center p-4 bg-gradient-to-r from-rose-50/50 to-white/60 border border-white rounded-[24px] cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-white flex items-center justify-center text-rose-400 shadow-sm mr-4 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, fill: "currentColor" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-slate-800 text-lg leading-snug", children: phrase.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-1", children: phrase.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-rose-300/80 mt-1 font-mono", children: [
                  "[",
                  phrase.tr,
                  "]"
                ] })
              ] })
            ]
          },
          idx
        )) })
      ] })
    ] });
  };
  var SprachmixSection = ({ playTTS }) => {
    const renderText = (segment, idx) => {
      if (segment.type === "ru") {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4 leading-relaxed text-slate-600", children: segment.text }, idx);
      }
      const keywords = [
        "Meine Geldbörse",
        "war weg",
        "Panik",
        "mein Ausweis",
        "alles durchsuchen",
        "nichts",
        "Haben Sie meine Geldbörse gesehen?",
        "Jemand hat sie gefunden",
        "Sie haben sie vergessen"
      ];
      let content = segment.text;
      const regex = new RegExp(`(${keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
      const splitText = content.split(regex);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 leading-loose text-slate-600 text-lg", children: splitText.map((part, i) => {
        if (keywords.includes(part)) {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: (e) => {
                e.stopPropagation();
                playTTS(part);
              },
              className: "inline-block mx-1 px-3 py-1 rounded-xl bg-white/80 border border-rose-100 shadow-sm text-rose-600 font-medium cursor-pointer transition-all hover:bg-rose-50 hover:scale-105 hover:shadow-md active:scale-95 select-none",
              children: [
                part,
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "inline ml-1 opacity-50" })
              ]
            },
            i
          );
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, i);
      }) }, idx);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl rounded-[40px] p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-white/50 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 120, className: "text-rose-900" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-8 font-serif", children: "Morning at the café" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prose prose-slate prose-lg", children: STORY_DATA.map((segment, idx) => renderText(segment, idx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2 text-sm text-slate-400 bg-white/50 px-4 py-2 rounded-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap the highlighted phrases to hear how they sound" })
      ] }) })
    ] }) });
  };
  var DialogsSection = ({ playTTS }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    const [loadingLine, setLoadingLine] = (0, import_react4.useState)(null);
    const handlePlay = async (text, idx) => {
      if (loadingLine !== null) return;
      setLoadingLine(idx);
      try {
        await playTTS(text);
      } catch (e) {
      } finally {
        setLoadingLine(null);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-4 space-y-4", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => setActiveDialog(idx),
          className: `p-5 rounded-[24px] cursor-pointer transition-all duration-300 border ${activeDialog === idx ? "bg-white border-indigo-100 shadow-lg scale-[1.02]" : "bg-white/40 border-transparent hover:bg-white/60"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold px-2 py-1 rounded-md uppercase ${dialog.difficulty === "Easy" ? "bg-green-100 text-green-600" : dialog.difficulty === "Medium" ? "bg-yellow-100 text-yellow-600" : "bg-rose-100 text-rose-600"}`, children: dialog.difficulty }),
              activeDialog === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-indigo-500 rounded-full animate-pulse" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-700", children: dialog.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-1", children: dialog.description })
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl rounded-[32px] shadow-xl border border-white/50 h-[600px] flex flex-col overflow-hidden relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 border-b border-slate-100/50 bg-white/40 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-200 to-rose-200 flex items-center justify-center text-white font-bold", children: DIALOGS[activeDialog].lines[0].speaker[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800", children: DIALOGS[activeDialog].title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: "Conversation practice" })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${idx % 2 === 0 ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-2 max-w-[85%]", children: [
          idx % 2 === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 rounded-full bg-indigo-100 flex-shrink-0 flex items-center justify-center text-[10px] text-indigo-600 font-bold mb-1", children: line.speaker[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              onClick: () => handlePlay(line.de, idx),
              className: `
                       relative p-4 rounded-2xl cursor-pointer transition-all hover:shadow-md group
                       ${idx % 2 === 0 ? "bg-white rounded-bl-none text-slate-800" : "bg-indigo-500 text-white rounded-br-none"}
                     `,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium leading-snug", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm mt-1 border-t pt-1 ${idx % 2 === 0 ? "text-slate-400 border-slate-100" : "text-indigo-200 border-indigo-400/50"}`, children: line.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-2 right-2 transition-opacity ${loadingLine === idx || "opacity-0 group-hover:opacity-100"} ${idx % 2 !== 0 ? "text-white" : "text-slate-400"}`, children: loadingLine === idx ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) })
              ]
            }
          ),
          idx % 2 !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center text-[10px] text-white font-bold mb-1", children: line.speaker[0] })
        ] }) }, idx)) })
      ] }) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      const correct = idx === QUIZ_DATA[currentQ].correct;
      setIsCorrect(correct);
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((prev) => prev + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setCurrentQ(0);
        setSelected(null);
        setIsCorrect(null);
      }
    };
    const question = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl rounded-[40px] shadow-2xl shadow-rose-100 border border-white p-8 relative overflow-hidden min-h-[500px] flex flex-col justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "bg-rose-400 h-full transition-all duration-500 ease-out",
          style: { width: `${(currentQ + 1) / QUIZ_DATA.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-6 leading-tight", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: selected !== null,
            className: `
                  w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between
                  ${selected === null ? "border-transparent bg-white hover:border-rose-100 hover:shadow-md" : selected === idx ? idx === question.correct ? "border-green-400 bg-green-50 text-green-800" : "border-rose-400 bg-rose-50 text-rose-800" : idx === question.correct ? "border-green-400 bg-green-50 text-green-800" : "border-transparent bg-slate-50 opacity-50"}
                `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-lg", children: opt }),
              selected === idx && (idx === question.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlyFrowning, { className: "text-rose-500" }))
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-8 transition-all duration-500 ${selected !== null ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-6 rounded-2xl ${isCorrect ? "bg-green-100/50" : "bg-rose-100/50"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-2", children: [
            isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { className: "text-green-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "text-rose-600" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-bold ${isCorrect ? "text-green-700" : "text-rose-700"}`, children: isCorrect ? "Das ist richtig! (Correct!)" : "Almost... (Try to remember it)" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 leading-relaxed text-sm", children: question.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            className: "mt-6 w-full py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2",
            children: [
              currentQ < QUIZ_DATA.length - 1 ? "Next question" : "Start over",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })
            ]
          }
        )
      ] })
    ] }) });
  };
  var WowSection = ({ playTTS }) => {
    const [packedItems, setPackedItems] = (0, import_react4.useState)([]);
    const [lastPacked, setLastPacked] = (0, import_react4.useState)(null);
    const handlePack = (item) => {
      if (packedItems.includes(item.id)) return;
      playTTS(item.phrase);
      setPackedItems((prev) => [...prev, item.id]);
      setLastPacked(item.phrase);
    };
    const isAllPacked = packedItems.length === SUITCASE_ITEMS.length;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center min-h-[600px] py-10 relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8 z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Ich packe meinen Koffer..." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Pack everything you need so you don't forget a thing" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col lg:flex-row items-center gap-12 w-full max-w-5xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4 w-full", children: SUITCASE_ITEMS.map((item) => {
          const isPacked = packedItems.includes(item.id);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handlePack(item),
              disabled: isPacked,
              className: `
                  relative flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all duration-500
                  ${isPacked ? "border-transparent bg-slate-100 opacity-40 scale-90" : "bg-white border-white shadow-lg hover:border-indigo-200 hover:scale-105 cursor-pointer"}
                `,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `
                   w-16 h-16 rounded-full flex items-center justify-center mb-3 bg-slate-50 text-3xl
                   transition-transform duration-500 ${isPacked ? "scale-0" : "scale-100"}
                `, children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-slate-700", children: item.de }),
                isPacked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center text-green-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 32 }) })
              ]
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 flex flex-col items-center justify-center relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `
             relative w-80 h-64 bg-rose-200 rounded-[40px] border-8 border-rose-300 shadow-2xl flex items-center justify-center overflow-hidden transition-all duration-700
             ${isAllPacked ? "scale-110 shadow-rose-300/50" : ""}
           `, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-12 border-8 border-rose-300 rounded-t-3xl" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-rose-100/50 grid grid-cols-3 gap-2 p-6 overflow-hidden", children: packedItems.map((id, idx) => {
              const item = SUITCASE_ITEMS.find((i) => i.id === id);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center justify-center animate-bounce-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scale-75", children: item.icon }) }, id);
            }) }),
            lastPacked && !isAllPacked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-4 left-0 right-0 text-center px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-rose-500 bg-white/90 px-3 py-1 rounded-full shadow-sm animate-fade-in", children: lastPacked }) }),
            isAllPacked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white px-6 py-3 rounded-full shadow-xl text-green-600 font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20 }),
              " Bereit! (Ready!)"
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-64 mt-8 bg-slate-200 h-2 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              className: "bg-indigo-400 h-full transition-all duration-500 ease-out",
              style: { width: `${packedItems.length / SUITCASE_ITEMS.length * 100}%` }
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-2 text-sm text-slate-400 font-medium", children: [
            packedItems.length,
            " / ",
            SUITCASE_ITEMS.length,
            " items"
          ] })
        ] })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
