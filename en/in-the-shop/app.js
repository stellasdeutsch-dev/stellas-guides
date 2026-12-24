/* in-the-shop */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/apple.mjs
  var __iconData2 = {
    name: "apple",
    size: 24,
    node: [
      ["path", { d: "M12 6.528V3a1 1 0 0 1 1-1", key: "w7h48b" }],
      [
        "path",
        {
          d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21",
          key: "110c12"
        }
      ]
    ]
  };
  __iconData2.node;
  var Apple = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BookOpen = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData4 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData4.node;
  var ChevronRight = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData6 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData6.node;
  var CircleQuestionMark = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData7 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData7.node;
  var CircleX = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle.mjs
  var __iconData8 = {
    name: "circle",
    size: 24,
    node: [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]]
  };
  __iconData8.node;
  var Circle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Coffee = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData10 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData10.node;
  var Coins = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/columns-2.mjs
  var __iconData11 = {
    name: "columns-2",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M12 3v18", key: "108xh3" }]
    ],
    aliases: ["columns"]
  };
  __iconData11.node;
  var Columns2 = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/door-closed.mjs
  var __iconData13 = {
    name: "door-closed",
    size: 24,
    node: [
      ["path", { d: "M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16", key: "13qyi5" }],
      ["path", { d: "M2 21h20", key: "1nyx9w" }],
      ["path", { d: "M9 12h.01", key: "157uk2" }]
    ]
  };
  __iconData13.node;
  var DoorClosed = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/door-open.mjs
  var __iconData14 = {
    name: "door-open",
    size: 24,
    node: [
      ["path", { d: "M10 21H2", key: "1sthdo" }],
      ["path", { d: "M10 3H7a2 2 0 0 0-2 2v16", key: "1mrndh" }],
      ["path", { d: "M14 12h.01", key: "1jfl7z" }],
      [
        "path",
        {
          d: "M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z",
          key: "17movp"
        }
      ],
      ["path", { d: "M22 21h-3", key: "1ec3tr" }]
    ]
  };
  __iconData14.node;
  var DoorOpen = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Eye = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/fish.mjs
  var __iconData16 = {
    name: "fish",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6",
          key: "nrfgdt"
        }
      ],
      ["path", { d: "M18 12v.5", key: "18hhni" }],
      ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86", key: "16dt7o" }],
      [
        "path",
        {
          d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",
          key: "l9di03"
        }
      ],
      [
        "path",
        { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4", key: "1kjonw" }
      ],
      [
        "path",
        { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98", key: "1zlm23" }
      ]
    ]
  };
  __iconData16.node;
  var Fish = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData17 = {
    name: "heart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ]
    ]
  };
  __iconData17.node;
  var Heart = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData18 = {
    name: "leaf",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20",
          key: "fqyjic"
        }
      ],
      ["path", { d: "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "ccekbv" }]
    ]
  };
  __iconData18.node;
  var Leaf = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData19 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData19.node;
  var LoaderCircle = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var MapPin = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData21 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData21.node;
  var Menu = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var MessageCircle = createLucideIcon(__iconData22);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/receipt.mjs
  var __iconData24 = {
    name: "receipt",
    size: 24,
    node: [
      ["path", { d: "M12 17V7", key: "pyj7ub" }],
      ["path", { d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8", key: "1elt7d" }],
      [
        "path",
        {
          d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
          key: "ycz6yz"
        }
      ]
    ]
  };
  __iconData24.node;
  var Receipt = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rows-2.mjs
  var __iconData25 = {
    name: "rows-2",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 12h18", key: "1i2n21" }]
    ],
    aliases: ["rows"]
  };
  __iconData25.node;
  var Rows2 = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ruler.mjs
  var __iconData26 = {
    name: "ruler",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
          key: "icamh8"
        }
      ],
      ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
      ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
      ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
      ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
    ]
  };
  __iconData26.node;
  var Ruler = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData27 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData27.node;
  var Search = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData28 = {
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
  __iconData28.node;
  var Send = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shirt.mjs
  var __iconData29 = {
    name: "shirt",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23",
          key: "1k5iqs"
        }
      ]
    ]
  };
  __iconData29.node;
  var Shirt = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData30 = {
    name: "shopping-bag",
    size: 24,
    node: [
      ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
      ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
      [
        "path",
        {
          d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
          key: "o988cm"
        }
      ]
    ]
  };
  __iconData30.node;
  var ShoppingBag = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
  var __iconData31 = {
    name: "shopping-cart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
          key: "uebgi3"
        }
      ],
      [
        "path",
        {
          d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
          key: "1j7c9p"
        }
      ],
      ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
      ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
    ]
  };
  __iconData31.node;
  var ShoppingCart = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData32 = {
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
  __iconData32.node;
  var Sparkles = createLucideIcon(__iconData32);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/store.mjs
  var __iconData33 = {
    name: "store",
    size: 24,
    node: [
      ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
      [
        "path",
        {
          d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
          key: "o0xfot"
        }
      ],
      ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
    ]
  };
  __iconData33.node;
  var Store = createLucideIcon(__iconData33);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tag.mjs
  var __iconData34 = {
    name: "tag",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
          key: "vktsd0"
        }
      ],
      ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
    ]
  };
  __iconData34.node;
  var Tag = createLucideIcon(__iconData34);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/thumbs-up.mjs
  var __iconData35 = {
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
  __iconData35.node;
  var ThumbsUp = createLucideIcon(__iconData35);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData36 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData36.node;
  var User = createLucideIcon(__iconData36);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData37 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData37.node;
  var Utensils = createLucideIcon(__iconData37);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData38 = {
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
  __iconData38.node;
  var Volume2 = createLucideIcon(__iconData38);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData39 = {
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
  __iconData39.node;
  var Wallet = createLucideIcon(__iconData39);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData40 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData40.node;
  var X = createLucideIcon(__iconData40);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return fetchWithRetry(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  function base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  }
  function pcmToWav(pcmData, sampleRate = 24e3) {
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
    const pcmView = new Uint8Array(pcmData);
    const wavView = new Uint8Array(buffer, 44);
    wavView.set(pcmView);
    return new Blob([buffer], { type: "audio/wav" });
  }
  var VOCABULARY = {
    categories: [
      {
        title: "Places and objects",
        icon: Store,
        words: [
          { de: "der Supermarkt", ru: "supermarket", tr: "dair ZOO-pah-markt", icon: Store },
          { de: "das Geschäft", ru: "store", tr: "dahs guh-SHEFT", icon: Store },
          { de: "der Einkaufswagen", ru: "shopping cart", tr: "dair INE-kowfs-vah-gen", icon: ShoppingCart },
          { de: "der Korb", ru: "basket", tr: "dair korp", icon: ShoppingBag },
          { de: "die Kasse", ru: "checkout", tr: "dee KAHS-uh", icon: CreditCard },
          { de: "der Kassierer", ru: "cashier", tr: "dair kah-SEE-rah", icon: User },
          { de: "das Regal", ru: "shelf", tr: "dahs ray-GAHL", icon: Columns2 },
          { de: "der Gang", ru: "aisle", tr: "dair gahng", icon: Rows2 },
          { de: "die Tüte", ru: "bag", tr: "dee TÜ-tuh", icon: ShoppingBag },
          { de: "die Quittung", ru: "receipt", tr: "dee KVIT-oong", icon: Receipt }
        ]
      },
      {
        title: "Prices and purchases",
        icon: Tag,
        words: [
          { de: "der Preis", ru: "price", tr: "dair prys", icon: Tag },
          { de: "das Angebot", ru: "special offer", tr: "dahs AHN-guh-boht", icon: Sparkles },
          { de: "teuer", ru: "expensive", tr: "TOY-ah", icon: Coins },
          { de: "billig", ru: "cheap", tr: "BIL-ikh", icon: Coins },
          { de: "kaufen", ru: "to buy", tr: "KOW-fen", icon: ShoppingCart },
          { de: "einkaufen", ru: "to go shopping", tr: "INE-kow-fen", icon: ShoppingBag },
          { de: "bezahlen", ru: "to pay", tr: "buh-TSAH-len", icon: Wallet },
          { de: "kosten", ru: "to cost", tr: "KOST-en", icon: Tag }
        ]
      },
      {
        title: "Food",
        icon: Apple,
        words: [
          { de: "die Lebensmittel", ru: "groceries", tr: "dee LAY-bens-mit-el", icon: Apple },
          { de: "das Obst", ru: "fruit", tr: "dahs ohpst", icon: Apple },
          { de: "das Gemüse", ru: "vegetables", tr: "dahs guh-MÜ-zuh", icon: Leaf },
          { de: "das Fleisch", ru: "meat", tr: "dahs flysh", icon: Utensils },
          { de: "der Fisch", ru: "fish", tr: "dair fish", icon: Fish },
          { de: "das Brot", ru: "bread", tr: "dahs broht", icon: Coffee },
          { de: "die Milch", ru: "milk", tr: "dee milkh", icon: Coffee },
          { de: "der Käse", ru: "cheese", tr: "dair KEH-zuh", icon: Circle },
          { de: "frisch", ru: "fresh", tr: "frish", icon: Sparkles }
        ]
      },
      {
        title: "Clothes and trying things on",
        icon: Shirt,
        words: [
          { de: "die Kleidung", ru: "clothes", tr: "dee KLY-doong", icon: Shirt },
          { de: "die Größe", ru: "size", tr: "dee GRÖ-suh", icon: Ruler },
          { de: "die Umkleidekabine", ru: "fitting room", tr: "dee OOM-kly-duh-kah-bee-nuh", icon: DoorOpen },
          { de: "das Hemd", ru: "shirt", tr: "dahs hemt", icon: Shirt },
          { de: "die Hose", ru: "pants", tr: "dee HOH-zuh", icon: User },
          { de: "die Schuhe", ru: "shoes", tr: "dee SHOO-uh", icon: Activity },
          { de: "anprobieren", ru: "to try on", tr: "AHN-proh-bee-ren", icon: Eye },
          { de: "passen", ru: "to fit", tr: "PAHS-en", icon: ThumbsUp }
        ]
      },
      {
        title: "Actions and states",
        icon: Activity,
        words: [
          { de: "suchen", ru: "to look for", tr: "ZOO-khen", icon: Search },
          { de: "finden", ru: "to find", tr: "FIN-den", icon: MapPin },
          { de: "brauchen", ru: "to need", tr: "BROW-khen", icon: Heart },
          { de: "offen", ru: "open", tr: "OF-en", icon: DoorOpen },
          { de: "geschlossen", ru: "closed", tr: "guh-SHLOS-en", icon: DoorClosed }
        ]
      }
    ],
    phrases: [
      { de: "Guten Tag!", ru: "Hello!", tr: "GOO-ten tahk!" },
      { de: "Ich suche...", ru: "I'm looking for...", tr: "ikh ZOO-khuh..." },
      { de: "Wo finde ich...", ru: "Where can I find...", tr: "voh FIN-duh ikh..." },
      { de: "Haben Sie...", ru: "Do you have...", tr: "HAH-ben zee..." },
      { de: "Was kostet das?", ru: "How much is it?", tr: "vahs KOST-et dahs?" },
      { de: "Ich nehme das.", ru: "I'll take it.", tr: "ikh NAY-muh dahs." },
      { de: "Kann ich das anprobieren?", ru: "Can I try it on?", tr: "kahn ikh dahs AHN-proh-bee-ren?" },
      { de: "Welche Größe haben Sie?", ru: "What size are you?", tr: "VEL-khuh GRÖ-suh HAH-ben zee?" },
      { de: "Das ist zu teuer.", ru: "That's too expensive.", tr: "dahs ist tsoo TOY-ah." },
      { de: "Haben Sie das in einer anderen Farbe?", ru: "Do you have this in another color?", tr: "HAH-ben zee dahs in INE-ah AHN-duh-ren FAR-buh?" },
      { de: "Ich möchte bitte bezahlen.", ru: "I'd like to pay, please.", tr: "ikh MÖKH-tuh BIT-uh buh-TSAH-len." },
      { de: "Zahlen Sie bar oder mit Karte?", ru: "Are you paying cash or by card?", tr: "TSAH-len zee bar OH-dah mit KAR-tuh?" },
      { de: "Brauchen Sie eine Tüte?", ru: "Do you need a bag?", tr: "BROW-khen zee INE-uh TÜ-tuh?" },
      { de: "Hier ist Ihre Quittung.", ru: "Here's your receipt.", tr: "HEE-ah ist EE-ruh KVIT-oong." },
      { de: "Auf Wiedersehen!", ru: "Goodbye!", tr: "owf VEE-dah-zay-en!" }
    ]
  };
  var SPRACHMIX = [
    [
      { t: "ru", text: "It's Saturday, and the fridge is completely empty. I take my shopping list and go to " },
      { t: "de", text: "der Supermarkt", tr: "dair ZOO-pah-markt" },
      { t: "ru", text: ". At the entrance I grab " },
      { t: "de", text: "der Einkaufswagen", tr: "dair INE-kowfs-vah-gen" },
      { t: "ru", text: ", because I'm planning to stock up for the whole week. It's pretty crowded, but " },
      { t: "de", text: "das Geschäft", tr: "dahs guh-SHEFT" },
      { t: "ru", text: " is very spacious." }
    ],
    [
      { t: "ru", text: "First I go to the fresh food section. I have to buy " },
      { t: "de", text: "das Obst", tr: "dahs ohpst" },
      { t: "ru", text: " and " },
      { t: "de", text: "das Gemüse", tr: "dahs guh-MÜ-zuh" },
      { t: "ru", text: ". I pick out some nice apples, bananas and tomatoes. Then I walk past " },
      { t: "de", text: "das Regal", tr: "dahs ray-GAHL" },
      { t: "ru", text: " with the dairy products. I'll " },
      { t: "de", text: "brauchen", tr: "BROW-khen" },
      { t: "ru", text: " some fresh " },
      { t: "de", text: "die Milch", tr: "dee milkh" },
      { t: "ru", text: " and a little " },
      { t: "de", text: "der Käse", tr: "dair KEH-zuh" },
      { t: "ru", text: " for breakfast." }
    ],
    [
      { t: "ru", text: "Then I remember that I need a new T-shirt. I go to the section that sells " },
      { t: "de", text: "die Kleidung", tr: "dee KLY-doong" },
      { t: "ru", text: ". I find a great one at a good price. It was " },
      { t: "de", text: "das Angebot", tr: "dahs AHN-guh-boht" },
      { t: "ru", text: "! To make sure it fits well, I go to " },
      { t: "de", text: "die Umkleidekabine", tr: "dee OOM-kly-duh-kah-bee-nuh" },
      { t: "ru", text: " and decide to " },
      { t: "de", text: "anprobieren", tr: "AHN-proh-bee-ren" },
      { t: "ru", text: " it. I really like the T-shirt, and " },
      { t: "de", text: "die Größe", tr: "dee GRÖ-suh" },
      { t: "ru", text: " is perfect." }
    ],
    [
      { t: "ru", text: "Finally I head for the exit. That's where you'll find " },
      { t: "de", text: "die Kasse", tr: "dee KAHS-uh" },
      { t: "ru", text: ". I put all " },
      { t: "de", text: "die Lebensmittel", tr: "dee LAY-bens-mit-el" },
      { t: "ru", text: " on the belt. The friendly " },
      { t: "de", text: "der Kassierer", tr: "dair kah-SEE-rah" },
      { t: "ru", text: " rings up my items. I prefer to " },
      { t: "de", text: "bezahlen", tr: "buh-TSAH-len" },
      { t: "de", text: "mit Karte", tr: "mit KAR-tuh" },
      { t: "ru", text: ", since I have no cash on me. They hand me " },
      { t: "de", text: "die Quittung", tr: "dee KVIT-oong" },
      { t: "ru", text: ", I pack everything into my reusable" },
      { t: "de", text: "die Tüte", tr: "dee TÜ-tuh" },
      { t: "ru", text: " and walk home." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Basic: at the bakery",
      content: [
        { speaker: "Kunde", de: "Guten Tag! Ich hätte gerne ein Brot, bitte.", ru: "Hello! I'd like a loaf of bread, please." },
        { speaker: "Verkäufer", de: "Gerne. Möchten Sie ein helles oder ein dunkles Brot?", ru: "Of course. Would you like light or dark bread?" },
        { speaker: "Kunde", de: "Ein dunkles Brot, bitte. Was kostet das?", ru: "Dark bread, please. How much is that?" },
        { speaker: "Verkäufer", de: "Das macht 3 Euro 50.", ru: "That's 3 euros 50." },
        { speaker: "Kunde", de: "Hier bitte. Stimmt so.", ru: "Here you go. Keep the change." },
        { speaker: "Verkäufer", de: "Danke! Einen schönen Tag noch.", ru: "Thank you! Have a nice day." }
      ]
    },
    {
      level: "Intermediate: buying clothes",
      content: [
        { speaker: "Verkäufer", de: "Guten Tag, kann ich Ihnen helfen?", ru: "Hello, can I help you?" },
        { speaker: "Kunde", de: "Ja, bitte. Ich suche eine Hose in Schwarz.", ru: "Yes, please. I'm looking for a pair of black pants." },
        { speaker: "Verkäufer", de: "Welche Größe haben Sie?", ru: "What size are you?" },
        { speaker: "Kunde", de: "Ich trage meistens Größe 38.", ru: "I usually wear a size 38." },
        { speaker: "Verkäufer", de: "Hier ist ein schönes Modell. Sie können es dort in der Umkleidekabine anprobieren.", ru: "Here's a nice pair. You can try them on over there in the fitting room." },
        { speaker: "Kunde", de: "(Später) Die Hose passt perfekt. Ich nehme sie.", ru: "(Later) The pants fit perfectly. I'll take them." },
        { speaker: "Verkäufer", de: "Wunderbar. Kommen Sie bitte mit zur Kasse.", ru: "Wonderful. Please come with me to the checkout." }
      ]
    },
    {
      level: "Advanced: returning an item",
      content: [
        { speaker: "Kunde", de: "Entschuldigung, ich möchte dieses Hemd umtauschen.", ru: "Excuse me, I'd like to exchange this shirt." },
        { speaker: "Verkäufer", de: "Was ist denn das Problem damit?", ru: "What's the problem with it?" },
        { speaker: "Kunde", de: "Es ist leider an der Naht gerissen. Ich habe es erst gestern gekauft.", ru: "Unfortunately it tore at the seam. I only bought it yesterday." },
        { speaker: "Verkäufer", de: "Oh, das tut mir leid. Haben Sie die Quittung dabei?", ru: "Oh, I'm sorry about that. Do you have the receipt with you?" },
        { speaker: "Kunde", de: "Ja, hier ist sie.", ru: "Yes, here it is." },
        { speaker: "Verkäufer", de: "Danke. Wir können Ihnen das Geld zurückgeben oder Sie suchen sich ein neues Hemd aus.", ru: "Thank you. We can give you your money back, or you can pick out a new shirt." },
        { speaker: "Kunde", de: "Ich nehme lieber das Geld zurück, bitte.", ru: "I'd rather have my money back, please." },
        { speaker: "Verkäufer", de: "In Ordnung. Ich buche den Betrag auf Ihre Karte zurück.", ru: "All right. I'll refund the amount to your card." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "How do you say “I'm buying the apple” (der Apfel)?",
      options: ["Ich kaufe der Apfel.", "Ich kaufe den Apfel.", "Ich kaufe dem Apfel."],
      correct: 1,
      explanation: "The verb “kaufen” (to buy) takes the Akkusativ. The word “Apfel” is masculine (der), and in the Akkusativ “der” becomes “den”."
    },
    {
      q: "Which word is the odd one out?",
      options: ["die Kasse", "das Regal", "der Kassierer", "die Quittung"],
      correct: 1,
      explanation: "Every word except “das Regal” (shelf) has to do with paying at the checkout. A “Regal” belongs on the sales floor."
    },
    {
      q: "You want to try something on. What do you ask?",
      options: ["Kann ich das kosten?", "Kann ich das anprobieren?", "Kann ich das bezahlen?"],
      correct: 1,
      explanation: "“Anprobieren” means to try on (clothes). “Kosten” is to cost or to taste, “bezahlen” is to pay."
    },
    {
      q: "How do you answer “Zahlen Sie bar oder mit Karte?” (Are you paying cash or by card?) if you want to pay by card?",
      options: ["Ich zahle mit Karte.", "Ich zahle durch Karte.", "Ich zahle für Karte."],
      correct: 0,
      explanation: "To say what you do something with, German often uses “mit” (with) + Dativ. “Mit Karte” (literally “with card”) is the standard phrase."
    },
    {
      q: "What's the difference between “kaufen” and “einkaufen”?",
      options: ["They mean exactly the same thing.", "“kaufen” is to buy a specific thing, “einkaufen” is to go shopping in general.", "“kaufen” is only used for food."],
      correct: 1,
      explanation: "“Kaufen” needs a direct object (Ich kaufe ein Auto: I'm buying a car). “Einkaufen” is the shopping itself (Ich gehe einkaufen: I'm going shopping)."
    },
    {
      q: "You need a cart for your groceries. You're looking for:",
      options: ["den Korb", "die Tüte", "den Einkaufswagen"],
      correct: 2,
      explanation: "“Der Einkaufswagen” is a shopping cart. “Der Korb” is a basket (you carry it by hand), and “die Tüte” is a bag."
    }
  ];
  var getCardStyle = (word) => {
    if (word.startsWith("der ")) return {
      wrapper: "bg-blue-50 border-blue-200 hover:shadow-blue-200/50 hover:-translate-y-1",
      textDe: "text-blue-900",
      textRu: "text-blue-700/80",
      badge: "text-blue-700 bg-blue-100",
      icon: "text-blue-400",
      btnDefault: "bg-blue-100 text-blue-400 group-hover:bg-blue-200 group-hover:text-blue-600",
      btnActive: "bg-blue-200 text-blue-700"
    };
    if (word.startsWith("die ")) return {
      wrapper: "bg-rose-50 border-rose-200 hover:shadow-rose-200/50 hover:-translate-y-1",
      textDe: "text-rose-900",
      textRu: "text-rose-700/80",
      badge: "text-rose-700 bg-rose-100",
      icon: "text-rose-400",
      btnDefault: "bg-rose-100 text-rose-400 group-hover:bg-rose-200 group-hover:text-rose-600",
      btnActive: "bg-rose-200 text-rose-700"
    };
    if (word.startsWith("das ")) return {
      wrapper: "bg-emerald-50 border-emerald-200 hover:shadow-emerald-200/50 hover:-translate-y-1",
      textDe: "text-emerald-900",
      textRu: "text-emerald-700/80",
      badge: "text-emerald-700 bg-emerald-100",
      icon: "text-emerald-400",
      btnDefault: "bg-emerald-100 text-emerald-400 group-hover:bg-emerald-200 group-hover:text-emerald-600",
      btnActive: "bg-emerald-200 text-emerald-700"
    };
    return {
      wrapper: "bg-amber-50 border-amber-200 hover:shadow-amber-200/50 hover:-translate-y-1",
      textDe: "text-amber-900",
      textRu: "text-amber-700/80",
      badge: "text-amber-700 bg-amber-100",
      icon: "text-amber-400",
      btnDefault: "bg-amber-100 text-amber-400 group-hover:bg-amber-200 group-hover:text-amber-600",
      btnActive: "bg-amber-200 text-amber-700"
    };
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isImageLoading, setIsImageLoading] = (0, import_react4.useState)(true);
    const [playingAudioId, setPlayingAudioId] = (0, import_react4.useState)(null);
    const audioContextRef = (0, import_react4.useRef)(null);
    const currentSourceRef = (0, import_react4.useRef)(null);
    const [chatMessages, setChatMessages] = (0, import_react4.useState)([
      { role: "model", text: "Hallo! Willkommen in unserem Geschäft. Wie kann ich Ihnen heute helfen? (Hello! Welcome to our store. How can I help you today?)" }
    ]);
    const [chatInput, setChatInput] = (0, import_react4.useState)("");
    const [isChatLoading, setIsChatLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      generateHeroImage();
    }, []);
    const generateHeroImage = async () => {
      try {
        const payload = {
          instances: { prompt: "A lively, cute Pixar-style 3d rendering of a bright supermarket with a friendly character holding a shopping cart, highly detailed, vibrant colors, soft lighting, 16:9 aspect ratio" },
          parameters: { sampleCount: 1 }
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (data?.predictions?.[0]?.bytesBase64Encoded) {
          setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
        }
      } catch (error) {
        console.error("Failed to generate image", error);
      } finally {
        setIsImageLoading(false);
      }
    };
    const playTTS = async (text, id) => {
      if (playingAudioId === id) return;
      setPlayingAudioId(id);
      if (currentSourceRef.current) {
        currentSourceRef.current.stop();
        currentSourceRef.current.disconnect();
      }
      try {
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const res = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const part = res?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        if (audioData) {
          if (!audioContextRef.current) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioContextRef.current = new AudioContext();
          }
          const pcmBuffer = base64ToArrayBuffer(audioData);
          const wavBlob = pcmToWav(pcmBuffer);
          const arrayBuffer = await wavBlob.arrayBuffer();
          const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
          const source = audioContextRef.current.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(audioContextRef.current.destination);
          source.onended = () => {
            setPlayingAudioId(null);
            currentSourceRef.current = null;
          };
          currentSourceRef.current = source;
          source.start(0);
        } else {
          setPlayingAudioId(null);
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setPlayingAudioId(null);
      }
    };
    const handleChatSubmit = async (e) => {
      e.preventDefault();
      if (!chatInput.trim() || isChatLoading) return;
      const newUserMsg = { role: "user", text: chatInput };
      const newHistory = [...chatMessages, newUserMsg];
      setChatMessages(newHistory);
      setChatInput("");
      setIsChatLoading(true);
      try {
        const systemPrompt = "You are a friendly shop assistant in a German supermarket and clothing store. The user is a customer who is learning German. Your task: keep the conversation going in German. Answer briefly (1-2 sentences). If the user makes obvious grammar or vocabulary mistakes, correct them gently at the end of your reply in English (in brackets), but keep the main conversation in German.";
        const contents = newHistory.map((msg) => ({
          role: msg.role === "model" ? "model" : "user",
          parts: [{ text: msg.text }]
        }));
        const payload = {
          contents,
          systemInstruction: { parts: [{ text: systemPrompt }] }
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;
        const res = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const replyText = res?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          setChatMessages((prev) => [...prev, { role: "model", text: replyText }]);
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setChatMessages((prev) => [...prev, { role: "model", text: "[Network error. Please try again.]" }]);
      } finally {
        setIsChatLoading(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      if (activeTab === "chat" && chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, [chatMessages, activeTab]);
    const TabButton = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveTab(id);
          setIsMobileMenuOpen(false);
        },
        className: `flex items-center px-4 py-3 rounded-[32px] transition-all duration-300 font-medium ${activeTab === id ? "bg-blue-600 text-white shadow-md shadow-blue-500/30" : "text-gray-600 hover:bg-gray-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-5 h-5 mr-2" }),
          label
        ]
      }
    );
    const SectionHeading = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center sm:text-left animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-lg", children: subtitle })
    ] });
    const renderVocabulary = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        SectionHeading,
        {
          title: "Vocabulary",
          subtitle: "Tap a word to hear how it's pronounced. The cards are colored by article: blue (der), pink (die), green (das), yellow (verbs and more)."
        }
      ),
      VOCABULARY.categories.map((category, catIdx) => {
        const CategoryIcon = category.icon;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center mb-6 ml-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white rounded-2xl shadow-sm mr-3 text-blue-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, { className: "w-6 h-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800", children: category.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: category.words.map((item, idx) => {
            const style = getCardStyle(item.de);
            const WordIcon = item.icon;
            const wordId = `w-${catIdx}-${idx}`;
            const isPlaying = playingAudioId === wordId;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `p-4 rounded-[32px] border transition-all duration-300 flex justify-between items-center group ${style.wrapper}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 bg-white/60 rounded-2xl ${style.icon}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordIcon, { className: "w-5 h-5" }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-lg font-bold ${style.textDe}`, children: item.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm font-medium mb-1.5 ${style.textRu}`, children: item.ru }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `text-xs font-mono px-2 py-0.5 rounded-full inline-block ${style.badge}`, children: [
                        "[",
                        item.tr,
                        "]"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: () => playTTS(item.de, wordId),
                      className: `p-3 rounded-full transition-colors ml-2 shrink-0 ${isPlaying ? style.btnActive : style.btnDefault}`,
                      children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
                    }
                  )
                ]
              },
              wordId
            );
          }) })
        ] }, `cat-${catIdx}`);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-6 mt-16 ml-2", children: "Useful phrases" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: "bg-blue-50/50 p-5 rounded-[32px] border border-blue-100 shadow-sm flex justify-between items-center group",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-semibold text-gray-900 mb-1", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-md text-gray-600 mb-2", children: item.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-mono text-blue-700 opacity-80", children: [
                "[",
                item.tr,
                "]"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playTTS(item.de, `p-${idx}`),
                className: `p-4 rounded-full transition-colors shrink-0 ml-4 ${playingAudioId === `p-${idx}` ? "bg-blue-200 text-blue-700" : "bg-white text-blue-500 shadow-sm group-hover:scale-105"}`,
                children: playingAudioId === `p-${idx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-6 h-6 ml-0.5" })
              }
            )
          ]
        },
        `p-${idx}`
      )) })
    ] });
    const renderSprachmix = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        SectionHeading,
        {
          title: "Sprachmix: a story with German mixed in",
          subtitle: "Read the story in English and guess the German words from context. Tap the highlighted words to hear them!"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/90 backdrop-blur-xl p-8 rounded-[40px] shadow-lg border border-gray-100 text-lg leading-relaxed text-gray-700 space-y-6", children: SPRACHMIX.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.map((chunk, cIdx) => {
        if (chunk.t === "ru") {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chunk.text }, cIdx);
        } else {
          const id = `sm-${pIdx}-${cIdx}`;
          const isPlaying = playingAudioId === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => playTTS(chunk.text, id),
              title: chunk.tr,
              className: `inline-flex items-center mx-1 px-2 py-0.5 rounded-xl font-medium transition-all ${isPlaying ? "bg-blue-500 text-white shadow-md scale-105" : "bg-blue-100 text-blue-800 hover:bg-blue-200 hover:shadow"}`,
              children: [
                chunk.text,
                isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 ml-1 animate-spin inline" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 ml-1 opacity-70 inline" })
              ]
            },
            cIdx
          );
        }
      }) }, pIdx)) })
    ] });
    const renderDialogs = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-4xl mx-auto space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        SectionHeading,
        {
          title: "Dialogues in the store",
          subtitle: "Practice real situations, from simple purchases to returning an item."
        }
      ),
      DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] p-6 sm:p-10 shadow-sm border border-gray-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center mb-6 border-b border-gray-100 pb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-6 h-6 text-blue-500 mr-3" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800", children: dialog.level })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.content.map((line, lIdx) => {
          const isKunde = line.speaker === "Kunde";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isKunde ? "items-end" : "items-start"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-semibold mb-1 uppercase tracking-wider ${isKunde ? "text-blue-500" : "text-purple-500"}`, children: isKunde ? "Customer" : "Shop assistant" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] sm:max-w-[70%] p-4 rounded-3xl relative group ${isKunde ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-800 rounded-bl-sm"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-1", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isKunde ? "text-blue-100" : "text-gray-500"}`, children: line.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playTTS(line.de, `d-${dIdx}-${lIdx}`),
                  className: `absolute top-2 ${isKunde ? "-left-10" : "-right-10"} p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-md text-gray-600 hover:text-blue-600`,
                  children: playingAudioId === `d-${dIdx}-${lIdx}` ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }, lIdx);
        }) })
      ] }, dIdx))
    ] });
    const QuizSection = () => {
      const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
      const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
      const [showResult, setShowResult] = (0, import_react4.useState)(false);
      const [score, setScore] = (0, import_react4.useState)(0);
      const handleSelect = (idx) => {
        if (showResult) return;
        setSelectedOpt(idx);
        setShowResult(true);
        if (idx === QUIZ_QUESTIONS[currentQ].correct) setScore((prev) => prev + 1);
      };
      const nextQ = () => {
        setCurrentQ((prev) => prev + 1);
        setSelectedOpt(null);
        setShowResult(false);
      };
      const restart = () => {
        setCurrentQ(0);
        setScore(0);
        setSelectedOpt(null);
        setShowResult(false);
      };
      if (currentQ >= QUIZ_QUESTIONS.length) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center bg-white p-10 rounded-[40px] shadow-lg max-w-2xl mx-auto animate-fade-in-up", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-16 h-16 text-yellow-400 mx-auto mb-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-4", children: "Quiz complete!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl mb-8", children: [
            "Your score: ",
            score,
            " of ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: restart, className: "bg-blue-600 text-white px-8 py-4 rounded-[32px] text-lg font-medium hover:bg-blue-700 transition", children: "Take it again" })
        ] });
      }
      const q = QUIZ_QUESTIONS[currentQ];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, { title: "Check yourself", subtitle: "Test your shopping grammar and vocabulary." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] p-6 sm:p-10 shadow-md border border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 flex justify-between text-sm font-semibold text-gray-400 uppercase tracking-wide", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              "Question ",
              currentQ + 1,
              " of ",
              QUIZ_QUESTIONS.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              "Score: ",
              score
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-8", children: q.q }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mb-8", children: q.options.map((opt, idx) => {
            let btnClass = "w-full text-left p-5 rounded-[24px] border-2 transition-all font-medium text-lg ";
            if (!showResult) {
              btnClass += "border-gray-100 hover:border-blue-400 hover:bg-blue-50 text-gray-700 bg-gray-50";
            } else {
              if (idx === q.correct) {
                btnClass += "border-green-500 bg-green-50 text-green-800";
              } else if (idx === selectedOpt) {
                btnClass += "border-red-400 bg-red-50 text-red-700";
              } else {
                btnClass += "border-gray-100 opacity-50 bg-gray-50 text-gray-500";
              }
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(idx),
                className: btnClass,
                disabled: showResult,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  showResult && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }),
                  showResult && idx === selectedOpt && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
                ] })
              },
              idx
            );
          }) }),
          showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up bg-blue-50 p-6 rounded-[32px] border border-blue-100 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-blue-900 mb-2", children: "Explanation:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-800 leading-relaxed", children: q.explanation })
          ] }),
          showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQ,
              className: "flex items-center bg-gray-900 text-white px-8 py-4 rounded-[32px] hover:bg-gray-800 transition shadow-lg",
              children: [
                "Next ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-2" })
              ]
            }
          ) })
        ] })
      ] });
    };
    const renderChat = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto h-[70vh] flex flex-col bg-white rounded-[40px] shadow-lg border border-gray-200 overflow-hidden animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 p-6 border-b border-gray-100 flex items-center justify-between z-10 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-xl text-gray-900", children: "The replies are written in advance: say your part out loud or type it." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500", children: "The assistant's replies are written in advance: say your part out loud or type it" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50", children: [
        chatMessages.map((msg, idx) => {
          const isModel = msg.role === "model";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${isModel ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[85%] p-4 rounded-[28px] text-base leading-relaxed ${isModel ? "bg-white border border-gray-200 text-gray-800 shadow-sm rounded-tl-sm" : "bg-blue-600 text-white shadow-md shadow-blue-500/20 rounded-tr-sm"}`, children: msg.text }) }, idx);
        }),
        isChatLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-gray-200 p-4 rounded-[28px] rounded-tl-sm shadow-sm flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-75" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-150" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", { onSubmit: handleChatSubmit, className: "p-4 bg-white border-t border-gray-100 relative z-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: chatInput,
            onChange: (e) => setChatInput(e.target.value),
            placeholder: "Write something in German...",
            className: "w-full bg-gray-100 text-gray-800 rounded-[32px] pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-lg",
            disabled: isChatLoading
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "submit",
            disabled: !chatInput.trim() || isChatLoading,
            className: "absolute right-2 p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
          }
        )
      ] }) })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f8f9fa] font-sans selection:bg-blue-200 selection:text-blue-900 text-gray-900 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-2.5 rounded-[20px] mr-3 shadow-lg shadow-blue-500/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "w-6 h-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-2xl font-bold tracking-tight text-gray-900", children: [
              "Stellas ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-light text-gray-500", children: "Deutsch" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "hidden lg:flex space-x-2 bg-gray-100/80 p-1.5 rounded-[36px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "vocab", icon: BookOpen, label: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "sprachmix", icon: Sparkles, label: "Sprachmix" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "chat", icon: MessageCircle, label: "Practice" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full",
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-7 h-7" })
            }
          )
        ] }) }),
        isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lg:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-xl p-4 flex flex-col space-y-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "vocab", icon: BookOpen, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "sprachmix", icon: Sparkles, label: "Sprachmix" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "quiz", icon: CircleQuestionMark, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "chat", icon: MessageCircle, label: "Practice" })
        ] })
      ] }),
      (activeTab === "vocab" || activeTab === "sprachmix") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-[300px] md:h-[400px] bg-gray-200 rounded-[40px] overflow-hidden shadow-2xl shadow-gray-200/50", children: [
        isImageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-gray-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 animate-spin mb-4" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading…" })
        ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Supermarket Hero", className: "w-full h-full object-cover animate-fade-in" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent flex items-end p-8 sm:p-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-white text-3xl sm:text-5xl font-bold tracking-tight", children: [
          "In the store ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-light opacity-90", children: "Im Geschäft" })
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32", children: [
        activeTab === "vocab" && renderVocabulary(),
        activeTab === "sprachmix" && renderSprachmix(),
        activeTab === "dialogs" && renderDialogs(),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && renderChat()
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
