/* studying-abroad */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData2 = {
    name: "award",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
          key: "1yiouv"
        }
      ],
      ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
    ]
  };
  __iconData2.node;
  var Award = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData6 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData6.node;
  var ChevronDown = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData7 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData7.node;
  var ChevronUp = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData8 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData8.node;
  var CircleCheckBig = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/compass.mjs
  var __iconData11 = {
    name: "compass",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      [
        "path",
        {
          d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
          key: "9ktpf1"
        }
      ]
    ]
  };
  __iconData11.node;
  var Compass = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Eye = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/gem.mjs
  var __iconData14 = {
    name: "gem",
    size: 24,
    node: [
      ["path", { d: "M10.5 3 8 9l4 13 4-13-2.5-6", key: "b3dvk1" }],
      [
        "path",
        {
          d: "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",
          key: "7w4byz"
        }
      ],
      ["path", { d: "M2 9h20", key: "16fsjt" }]
    ]
  };
  __iconData14.node;
  var Gem = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData15 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData15.node;
  var Globe = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var GraduationCap = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-handshake.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var HeartHandshake = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Heart = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData19 = {
    name: "house",
    size: 24,
    node: [
      ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
      [
        "path",
        {
          d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
          key: "r6nss1"
        }
      ]
    ],
    aliases: ["home"]
  };
  __iconData19.node;
  var House = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lightbulb.mjs
  var __iconData20 = {
    name: "lightbulb",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
          key: "1gvzjb"
        }
      ],
      ["path", { d: "M9 18h6", key: "x1upvd" }],
      ["path", { d: "M10 22h4", key: "ceow96" }]
    ]
  };
  __iconData20.node;
  var Lightbulb = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/link.mjs
  var __iconData21 = {
    name: "link",
    size: 24,
    node: [
      ["path", { d: "m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13", key: "ql50fw" }],
      ["path", { d: "m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11", key: "sxqmtf" }],
      ["path", { d: "m9 15 6-6", key: "1ygkhp" }]
    ]
  };
  __iconData21.node;
  var Link = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData22 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData22.node;
  var LoaderCircle = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/log-out.mjs
  var __iconData23 = {
    name: "log-out",
    size: 24,
    node: [
      ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
      ["path", { d: "M21 12H9", key: "dn1m92" }],
      ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
    ]
  };
  __iconData23.node;
  var LogOut = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/medal.mjs
  var __iconData24 = {
    name: "medal",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
          key: "143lza"
        }
      ],
      ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
      ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
      ["path", { d: "M8 7h8", key: "i86dvs" }],
      ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
      ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
    ]
  };
  __iconData24.node;
  var Medal = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square-off.mjs
  var __iconData25 = {
    name: "message-square-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826",
          key: "1wyg69"
        }
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }],
      ["path", { d: "M8.656 3H20a2 2 0 0 1 2 2v11.344", key: "mhl4k6" }]
    ]
  };
  __iconData25.node;
  var MessageSquareOff = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var MessageSquare = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic.mjs
  var __iconData27 = {
    name: "mic",
    size: 24,
    node: [
      ["path", { d: "M12 19v3", key: "npa21l" }],
      ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
      ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
    ]
  };
  __iconData27.node;
  var Mic = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mountain.mjs
  var __iconData28 = {
    name: "mountain",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z",
          key: "3a79ad"
        }
      ]
    ]
  };
  __iconData28.node;
  var Mountain = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/network.mjs
  var __iconData29 = {
    name: "network",
    size: 24,
    node: [
      ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
      ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
      ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
      ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
      ["path", { d: "M12 12V8", key: "2874zd" }]
    ]
  };
  __iconData29.node;
  var Network = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/plane.mjs
  var __iconData30 = {
    name: "plane",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2",
          key: "iq9xt2"
        }
      ]
    ]
  };
  __iconData30.node;
  var Plane = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/puzzle.mjs
  var __iconData31 = {
    name: "puzzle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
          key: "w46dr5"
        }
      ]
    ]
  };
  __iconData31.node;
  var Puzzle = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData32 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData32.node;
  var RefreshCw = createLucideIcon(__iconData32);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/repeat.mjs
  var __iconData33 = {
    name: "repeat",
    size: 24,
    node: [
      ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
      ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
      ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
      ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
    ]
  };
  __iconData33.node;
  var Repeat = createLucideIcon(__iconData33);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData34 = {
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
  __iconData34.node;
  var Send = createLucideIcon(__iconData34);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData35 = {
    name: "shield",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ]
    ]
  };
  __iconData35.node;
  var Shield = createLucideIcon(__iconData35);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
  var __iconData36 = {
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
  __iconData36.node;
  var ShoppingCart = createLucideIcon(__iconData36);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData37 = {
    name: "sun",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "M12 20v2", key: "1lh1kg" }],
      ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
      ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
      ["path", { d: "M2 12h2", key: "1t8f8n" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
      ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
    ]
  };
  __iconData37.node;
  var Sun = createLucideIcon(__iconData37);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/telescope.mjs
  var __iconData38 = {
    name: "telescope",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44",
          key: "k4qptu"
        }
      ],
      ["path", { d: "m13.56 11.747 4.332-.924", key: "19l80z" }],
      ["path", { d: "m16 21-3.105-6.21", key: "7oh9d" }],
      [
        "path",
        {
          d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z",
          key: "m7xp4m"
        }
      ],
      ["path", { d: "m6.158 8.633 1.114 4.456", key: "74o979" }],
      ["path", { d: "m8 21 3.105-6.21", key: "1fvxut" }],
      ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }]
    ]
  };
  __iconData38.node;
  var Telescope = createLucideIcon(__iconData38);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData39 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData39.node;
  var TrendingUp = createLucideIcon(__iconData39);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData40 = {
    name: "trophy",
    size: 24,
    node: [
      ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
      ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
      ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
      ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
    ]
  };
  __iconData40.node;
  var Trophy = createLucideIcon(__iconData40);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-check.mjs
  var __iconData41 = {
    name: "user-check",
    size: 24,
    node: [
      ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData41.node;
  var UserCheck = createLucideIcon(__iconData41);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData42 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData42.node;
  var User = createLucideIcon(__iconData42);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData43 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData43.node;
  var Users = createLucideIcon(__iconData43);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData44 = {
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
  __iconData44.node;
  var Volume2 = createLucideIcon(__iconData44);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/waves-horizontal.mjs
  var __iconData45 = {
    name: "waves-horizontal",
    size: 24,
    node: [
      ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
      ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
      ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
    ],
    aliases: ["waves"]
  };
  __iconData45.node;
  var WavesHorizontal = createLucideIcon(__iconData45);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData46 = {
    name: "zap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
          key: "1ozidm"
        }
      ]
    ]
  };
  __iconData46.node;
  var Zap = createLucideIcon(__iconData46);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  function pcmToWav(pcmBase64, sampleRate = 24e3) {
    const binaryString = atob(pcmBase64);
    const pcmData = new Int16Array(binaryString.length / 2);
    for (let i = 0; i < pcmData.length; i++) {
      const lsb = binaryString.charCodeAt(i * 2);
      const msb = binaryString.charCodeAt(i * 2 + 1);
      pcmData[i] = msb << 8 | lsb;
    }
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length * 2;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
      }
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(offset, pcmData[i], true);
      offset += 2;
    }
    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  }
  async function fetchWithRetry(url, options, retries = 3) {
    const delays = [1e3, 2e3, 4e3];
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise((res) => setTimeout(res, delays[i]));
      }
    }
  }
  async function generateSpeech(text, voiceName = "Zephyr") {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
      }
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) return pcmToWav(base64Audio);
      return null;
    } catch (error) {
      console.error("TTS Error:", error);
      return null;
    }
  }
  async function generateChatResponse(history, systemInstruction) {
    if (!API_KEY) return "Пожалуйста, добавьте API ключ для использования чата.";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
    const formattedHistory = history.map((msg) => ({
      role: msg.isUser ? "user" : "model",
      parts: [{ text: msg.text }]
    }));
    const payload = {
      contents: formattedHistory,
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Ошибка генерации ответа.";
    } catch (error) {
      console.error("Chat Error:", error);
      return "Извините, произошла ошибка соединения. Попробуйте еще раз.";
    }
  }
  async function generateImage(prompt) {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const payload = {
      instances: [{ prompt }],
      parameters: { sampleCount: 1 }
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
    } catch (error) {
      console.error("Image Gen Error:", error);
      return null;
    }
  }
  var LESSON_DATA = {
    vocabulary: {
      words: [
        {
          de: "die Auslandserfahrung",
          tr: "[diː ˈaʊ̯slantsɛɐ̯ˌfaːʁʊŋ]",
          ru: "опыт за рубежом",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { size: 24 }),
          example: { de: "Ihre Auslandserfahrung war ein großer Pluspunkt bei der Bewerbung.", ru: "Её зарубежный опыт был большим плюсом при подаче резюме." }
        },
        {
          de: "die interkulturelle Kompetenz",
          tr: "[diː ˌɪntɐkʊltuˈʁɛlə kɔmpəˈtɛnt͡s]",
          ru: "межкультурная компетенция",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 24 }),
          example: { de: "Interkulturelle Kompetenz ist in multinationalen Unternehmen unerlässlich.", ru: "Межкультурная компетенция незаменима в транснациональных компаниях." }
        },
        {
          de: "die Sprachbarriere",
          tr: "[diː ˈʃpʁaːxbaˌʁi̯eːʁə]",
          ru: "языковой барьер",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareOff, { size: 24 }),
          example: { de: "Anfangs war die Sprachbarriere ein großes Problem für mich.", ru: "Поначалу языковой барьер был для меня большой проблемой." }
        },
        {
          de: "der Anpassungsprozess",
          tr: "[deːɐ̯ ˈanpasʊŋspʁoˌt͡sɛs]",
          ru: "процесс адаптации",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 24 }),
          example: { de: "Der Anpassungsprozess an eine neue Kultur erfordert Zeit und Geduld.", ru: "Процесс адаптации к новой культуре требует времени и терпения." }
        },
        {
          de: "das Heimweh",
          tr: "[das ˈhaɪ̯mveː]",
          ru: "тоска по родине",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 24 }),
          example: { de: "Trotz der vielen neuen Eindrücke plagte mich oft das Heimweh.", ru: "Несмотря на множество новых впечатлений, меня часто мучила тоска по родине." }
        },
        {
          de: "das Stipendium",
          tr: "[das ʃtiˈpɛndiʊm]",
          ru: "стипендия",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 24 }),
          example: { de: "Sie hat ein begehrtes Stipendium für ihr Auslandssemester erhalten.", ru: "Она получила желанную стипендию на семестр за рубежом." }
        },
        {
          de: "der Horizont",
          tr: "[deːɐ̯ hoʁiˈt͡sɔnt]",
          ru: "кругозор",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 24 }),
          example: { de: "Reisen und Studieren im Ausland erweitert zweifellos den eigenen Horizont.", ru: "Путешествия и учеба за границей, несомненно, расширяют собственный кругозор." }
        },
        {
          de: "die Eigenständigkeit",
          tr: "[diː ˈaɪ̯ɡn̩ˌʃtɛndɪçkaɪ̯t]",
          ru: "самостоятельность",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { size: 24 }),
          example: { de: "Das Leben allein in einem fremden Land fördert die Eigenständigkeit extrem.", ru: "Жизнь в одиночестве в чужой стране крайне способствует самостоятельности." }
        },
        {
          de: "das Netzwerk",
          tr: "[das ˈnɛt͡svɛɐ̯k]",
          ru: "сеть (контактов)",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 24 }),
          example: { de: "Ein starkes akademisches Netzwerk ist später im Beruf Gold wert.", ru: "Сильная академическая сеть позже на вес золота в профессии." }
        },
        {
          de: "die Studiengebühren",
          tr: "[diː ˈʃtuːdi̯ənɡəˌbyːʁən]",
          ru: "плата за обучение",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { size: 24 }),
          example: { de: "Die hohen Studiengebühren in den USA schrecken viele Bewerber ab.", ru: "Высокая плата за обучение в США отпугивает многих абитуриентов." }
        },
        {
          de: "das Auslandssemester",
          tr: "[das ˈaʊ̯slant͡szəˌmɛstɐ]",
          ru: "семестр за рубежом",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, { size: 24 }),
          example: { de: "Mein Auslandssemester in Madrid war die beste Zeit meines Lebens.", ru: "Мой семестр по обмену в Мадриде был лучшим временем в моей жизни." }
        },
        {
          de: "die Lebenshaltungskosten",
          tr: "[diː ˈleːbn̩shaltʊŋsˌkɔstn̩]",
          ru: "стоимость жизни",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { size: 24 }),
          example: { de: "Man darf die Lebenshaltungskosten in Skandinavien nicht unterschätzen.", ru: "Нельзя недооценивать стоимость жизни в Скандинавии." }
        },
        {
          de: "die Bereicherung",
          tr: "[diː bəˈʁaɪ̯çəʁʊŋ]",
          ru: "обогащение (опытом)",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, { size: 24 }),
          example: { de: "Jede neue internationale Bekanntschaft war eine persönliche Bereicherung.", ru: "Каждое новое международное знакомство было личным обогащением." }
        },
        {
          de: "die Herausforderung",
          tr: "[diː hɛˈʁaʊ̯sfɔʁdəʁʊŋ]",
          ru: "вызов, сложная задача",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mountain, { size: 24 }),
          example: { de: "Das Studium in einer Fremdsprache ist anfangs eine echte Herausforderung.", ru: "Учеба на иностранном языке поначалу является настоящим вызовом." }
        },
        {
          de: "die Integration",
          tr: "[diː ˌɪntəɡʁaˈt͡si̯oːn]",
          ru: "интеграция",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Puzzle, { size: 24 }),
          example: { de: "Die soziale Integration fiel ihm dank seiner offenen Art sehr leicht.", ru: "Социальная интеграция далась ему очень легко благодаря его открытому характеру." }
        },
        {
          de: "der Kulturschock",
          tr: "[deːɐ̯ kʊlˈtuːɐ̯ˌʃɔk]",
          ru: "культурный шок",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 24 }),
          example: { de: "Der Kulturschock traf mich erst einige Wochen nach meiner Ankunft.", ru: "Культурный шок настиг меня лишь через несколько недель после приезда." }
        },
        {
          de: "die Globalisierung",
          tr: "[diː ˌɡlobaliˈziːʁʊŋ]",
          ru: "глобализация",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 24 }),
          example: { de: "Die Globalisierung zwingt uns dazu, internationaler zu denken und zu handeln.", ru: "Глобализация заставляет нас мыслить и действовать более интернационально." }
        },
        {
          de: "der Perspektivenwechsel",
          tr: "[deːɐ̯ pɛʁspɛkˈtiːvn̩ˌvɛksl̩]",
          ru: "смена перспективы",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { size: 24 }),
          example: { de: "Ein regelmäßiger Perspektivenwechsel beugt kulturellen Vorurteilen vor.", ru: "Регулярная смена перспективы предотвращает культурные предрассудки." }
        },
        {
          de: "die Weltoffenheit",
          tr: "[diː ˈvɛltˌɔfn̩haɪ̯t]",
          ru: "открытость миру",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 24 }),
          example: { de: "Ihre Weltoffenheit half ihr dabei, sehr schnell neue Freunde zu finden.", ru: "Ее открытость миру помогла ей очень быстро найти новых друзей." }
        },
        {
          de: "die Karrierechancen",
          tr: "[diː kaˈʁi̯eːʁəˌʃãːsn̩]",
          ru: "карьерные шансы",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 24 }),
          example: { de: "Ein Masterabschluss im Ausland verbessert die Karrierechancen drastisch.", ru: "Степень магистра за рубежом кардинально улучшает карьерные шансы." }
        }
      ],
      phrases: [
        {
          de: "den eigenen Horizont erweitern",
          tr: "[deːn ˈaɪ̯ɡənən hoʁiˈt͡sɔnt ɛɐ̯ˈvaɪ̯tɐn]",
          ru: "расширять собственный кругозор",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Telescope, { size: 24 }),
          example: { de: "Ich wollte unbedingt meinen Horizont erweitern und bin deshalb nach Japan gegangen.", ru: "Я очень хотела расширить свой кругозор и поэтому поехала в Японию." }
        },
        {
          de: "über den Tellerrand schauen",
          tr: "[ˈyːbɐ deːn ˈtɛlɐˌʁant ˈʃaʊ̯ən]",
          ru: "мыслить шире",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 24 }),
          example: { de: "Wer beruflich innovativ sein will, muss regelmäßig über den Tellerrand schauen.", ru: "Тот, кто хочет быть инновационным в профессии, должен регулярно мыслить шире." }
        },
        {
          de: "ins kalte Wasser springen",
          tr: "[ɪns ˈkaltə ˈvasɐ ˈʃpʁɪŋən]",
          ru: "броситься в омут с головой",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WavesHorizontal, { size: 24 }),
          example: { de: "Manchmal muss man einfach ins kalte Wasser springen, um etwas Neues zu lernen.", ru: "Иногда нужно просто прыгнуть в неизвестность, чтобы научиться чему-то новому." }
        },
        {
          de: "wertvolle Erfahrungen sammeln",
          tr: "[ˈveːɐ̯tfɔlə ɛɐ̯ˈfaːʁʊŋən ˈzaml̩n]",
          ru: "собирать ценный опыт",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 24 }),
          example: { de: "Während meines Auslandspraktikums konnte ich wertvolle Erfahrungen sammeln.", ru: "Во время моей стажировки за границей я смогла получить ценный опыт." }
        },
        {
          de: "Kontakte knüpfen",
          tr: "[kɔnˈtaktə ˈknʏp͡fn̩]",
          ru: "завязывать контакты",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 24 }),
          example: { de: "Auf der internationalen Konferenz war es leicht, wichtige berufliche Kontakte zu knüpfen.", ru: "На международной конференции было легко завязать важные профессиональные контакты." }
        },
        {
          de: "sich an eine neue Kultur anpassen",
          tr: "[zɪç an ˈaɪ̯nə ˈnɔɪ̯ə kʊlˈtuːɐ̯ ˈanpasn̩]",
          ru: "адаптироваться к новой культуре",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 24 }),
          example: { de: "Es dauert meist einige Monate, bis man sich vollständig an eine neue Kultur anpasst.", ru: "Обычно требуется несколько месяцев, чтобы полностью адаптироваться к новой культуре." }
        },
        {
          de: "Heimweh überwinden",
          tr: "[ˈhaɪ̯mveː yːbɐˈvɪndn̩]",
          ru: "преодолевать тоску по родине",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 24 }),
          example: { de: "Mit regelmäßigen Videoanrufen zu meiner Familie konnte ich das Heimweh überwinden.", ru: "С помощью регулярных видеозвонков семье я смогла преодолеть тоску по родине." }
        },
        {
          de: "auf eigenen Beinen stehen",
          tr: "[aʊ̯f ˈaɪ̯ɡənən ˈbaɪ̯nən ˈʃteːən]",
          ru: "быть независимым",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 24 }),
          example: { de: "Nach dem Schulabschluss wollte sie ins Ausland, um endlich auf eigenen Beinen zu stehen.", ru: "После окончания школы она хотела поехать за границу, чтобы наконец стать независимой." }
        },
        {
          de: "sich in einer fremden Umgebung zurechtfinden",
          tr: "[zɪç ɪn ˈaɪ̯nɐ ˈfʁɛmdn̩ ʊmˈɡeːbʊŋ t͡suˈʁɛçtˌfɪndn̩]",
          ru: "ориентироваться в чужой среде",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { size: 24 }),
          example: { de: "Am Anfang war es schwer, sich in der fremden Umgebung zurechtzufinden.", ru: "Поначалу было трудно ориентироваться в незнакомой обстановке." }
        },
        {
          de: "die Komfortzone verlassen",
          tr: "[diː kɔmˈfoːɐ̯ˌt͡soːnə fɛɐ̯ˈlasn̩]",
          ru: "покидать зону комфорта",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 24 }),
          example: { de: "Wahres persönliches Wachstum beginnt erst, wenn man die Komfortzone verlässt.", ru: "Истинный личностный рост начинается лишь тогда, когда покидаешь зону комфорта." }
        },
        {
          de: "sprachliche Hürden meistern",
          tr: "[ˈʃpʁaːxlɪçə ˈhʏʁdn̩ ˈmaɪ̯stɐn]",
          ru: "преодолевать языковые барьеры",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { size: 24 }),
          example: { de: "Mit viel Übung und Geduld wirst du auch diese sprachlichen Hürden meistern.", ru: "Благодаря практике и терпению ты преодолеешь и эти языковые барьеры." }
        },
        {
          de: "einen Beitrag zur Völkerverständigung leisten",
          tr: "[ˈaɪ̯nən ˈbaɪ̯tʁaːk t͡suːɐ̯ ˈfœlkɐfɛɐ̯ˌʃtɛndɪɡʊŋ ˈlaɪ̯stn̩]",
          ru: "вносить вклад во взаимопонимание народов",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 24 }),
          example: { de: "Austauschprogramme leisten einen immens wichtigen Beitrag zur Völkerverständigung.", ru: "Программы обмена вносят чрезвычайно важный вклад во взаимопонимание народов." }
        },
        {
          de: "interkulturelle Missverständnisse klären",
          tr: "[ˌɪntɐkʊltuˈʁɛlə ˈmɪsfɛɐ̯ˌʃtɛntnɪsə ˈklɛːʁən]",
          ru: "прояснять межкультурные недопонимания",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 24 }),
          example: { de: "Es ist essenziell, interkulturelle Missverständnisse sofort offen zu klären.", ru: "Очень важно сразу открыто прояснять межкультурные недопонимания." }
        },
        {
          de: "akademische Netzwerke aufbauen",
          tr: "[akaˈdeːmɪʃə ˈnɛt͡svɛʁkə ˈaʊ̯fˌbaʊ̯ən]",
          ru: "выстраивать академические сети",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { size: 24 }),
          example: { de: "Auslandskonferenzen sind ideal, um internationale akademische Netzwerke aufzubauen.", ru: "Зарубежные конференции идеальны для создания международных академических сетей." }
        },
        {
          de: "einen Wettbewerbsvorteil haben",
          tr: "[ˈaɪ̯nən ˈvɛtbəvɛʁpsˌfɔʁtaɪ̯l ˈhaːbən]",
          ru: "иметь конкурентное преимущество",
          icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 24 }),
          example: { de: "Bewerber mit Auslandserfahrung haben auf dem Arbeitsmarkt oft einen klaren Wettbewerbsvorteil.", ru: "Кандидаты с опытом за рубежом часто имеют явное конкурентное преимущество на рынке труда." }
        }
      ]
    },
    reading: [
      [
        { de: "Ein Auslandsstudium ist heutzutage weit mehr als nur ein akademisches Abenteuer;", ru: "Учеба за границей сегодня – это гораздо больше, чем просто академическое приключение;" },
        { de: "es ist eine Investition in die eigene persönliche und berufliche Zukunft.", ru: "это инвестиция в собственное личное и профессиональное будущее." },
        { de: "Die Globalisierung der Bildungsmärkte verlangt zunehmend nach Absolventen, die sich in internationalen Kontexten mühelos bewegen können.", ru: "Глобализация рынков образования все больше требует выпускников, которые могут легко ориентироваться в международных контекстах." }
      ],
      [
        { de: "Zu den unbestreitbaren Vorteilen gehört der Erwerb fließender Fremdsprachenkenntnisse und einer tiefgreifenden interkulturellen Kompetenz.", ru: "К неоспоримым преимуществам относятся свободное владение иностранными языками и глубокая межкультурная компетенция." },
        { de: "Wer gelernt hat, mit Menschen unterschiedlicher kultureller Prägung zu kommunizieren und zu arbeiten, verfügt über einen entscheidenden Wettbewerbsvorteil.", ru: "Тот, кто научился общаться и работать с людьми разных культурных традиций, обладает решающим конкурентным преимуществом." },
        { de: "Zudem fördert das Leben fernab der vertrauten Heimat die Eigenständigkeit und die Problemlösungsfähigkeit in unvorhergesehenen Situationen.", ru: "Кроме того, жизнь вдали от привычного дома способствует самостоятельности и умению решать проблемы в непредвиденных ситуациях." }
      ],
      [
        { de: "Dennoch dürfen die Herausforderungen nicht verschwiegen werden.", ru: "Тем не менее, нельзя умалчивать и о проблемах." },
        { de: "Sprachliche Barrieren und der gefürchtete Kulturschock können anfangs zu Gefühlen der Isolation und des Heimwehs führen.", ru: "Языковые барьеры и печально известный культурный шок на первых порах могут привести к чувству изоляции и тоске по родине." },
        { de: "Auch die finanzielle Belastung durch Studiengebühren und hohe Lebenshaltungskosten stellt für viele eine erhebliche Hürde dar.", ru: "Финансовое бремя в виде платы за обучение и высоких расходов на проживание также является серьезным препятствием для многих." }
      ],
      [
        { de: "Aus beruflicher Perspektive zahlt sich der Mut, die Komfortzone zu verlassen, jedoch meistens aus.", ru: "С профессиональной точки зрения мужество покинуть зону комфорта, однако, чаще всего окупается." },
        { de: "Personalverantwortliche schätzen an Rückkehrern besonders deren Anpassungsfähigkeit, Flexibilität und das aufgebaute internationale Netzwerk.", ru: "HR-менеджеры (кадровики) особенно ценят в вернувшихся их адаптивность, гибкость и выстроенную международную сеть контактов." },
        { de: "Letztendlich ist ein Auslandsaufenthalt ein Katalysator für die Persönlichkeitsentwicklung, der den Blick auf die Welt nachhaltig verändert.", ru: "В конечном счете, пребывание за границей – это катализатор развития личности, который надолго меняет взгляд на мир." }
      ]
    ],
    dialogs: [
      {
        level: "Базовый",
        title: "Im Akademischen Auslandsamt",
        lines: [
          { speaker: "Student", de: "Guten Tag, ich interessiere mich für ein Auslandssemester. Welche Möglichkeiten gibt es?", ru: "Добрый день, я интересуюсь семестром за рубежом. Какие есть возможности?" },
          { speaker: "Berater", de: "Hallo! Sehr gerne. Haben Sie schon ein bestimmtes Land im Kopf?", ru: "Здравствуйте! С удовольствием. У вас уже есть на примете определенная страна?" },
          { speaker: "Student", de: "Ja, ich würde gerne nach Spanien gehen, um mein Spanisch zu verbessern.", ru: "Да, я хотел бы поехать в Испанию, чтобы улучшить свой испанский." },
          { speaker: "Berater", de: "Eine gute Wahl. Wir haben dort mehrere Partneruniversitäten. Lassen Sie uns die Fristen prüfen.", ru: "Хороший выбор. У нас там есть несколько университетов-партнеров. Давайте проверим сроки." }
        ]
      },
      {
        level: "Средний",
        title: "Networking und Erfahrungsaustausch",
        lines: [
          { speaker: "Student A", de: "Wie war eigentlich dein Jahr in London? Hat es sich beruflich gelohnt?", ru: "Как вообще прошел твой год в Лондоне? Окупилось ли это в профессиональном плане?" },
          { speaker: "Student B", de: "Absolut. Der Anfang war hart wegen der hohen Mieten, aber ich konnte wertvolle Kontakte knüpfen.", ru: "Абсолютно. Начало было тяжелым из-за высокой арендной платы, но я смог завязать ценные контакты." },
          { speaker: "Student A", de: "Das glaube ich. Hast du Tipps, wie man dort am besten ein Praktikum findet?", ru: "Охотно верю. У тебя есть советы, как там лучше всего найти стажировку?" },
          { speaker: "Student B", de: "Du musst auf jeden Fall über den Tellerrand schauen und proaktiv auf Firmen zugehen. Das Netzwerk der Uni hilft enorm.", ru: "Тебе в любом случае нужно мыслить шире и проактивно обращаться в компании. Сеть университета тоже очень помогает." }
        ]
      },
      {
        level: "Сложный",
        title: "Das Vorstellungsgespräch (HR)",
        lines: [
          { speaker: "HR", de: "In Ihrem Lebenslauf erwähnen Sie ein Jahr in Japan. Wie sind Sie dort mit interkulturellen Konflikten umgegangen?", ru: "В вашем резюме вы упоминаете год в Японии. Как вы справлялись там с межкультурными конфликтами?" },
          { speaker: "Bewerber", de: "Anfänglich gab es Missverständnisse, besonders was die indirekte Kommunikation und Hierarchien betrifft.", ru: "Поначалу были недопонимания, особенно касательно непрямой коммуникации и иерархий." },
          { speaker: "HR", de: "Können Sie uns ein konkretes Beispiel nennen und erläutern, wie Sie das Problem gelöst haben?", ru: "Не могли бы вы привести конкретный пример и пояснить, как вы решили проблему?" },
          { speaker: "Bewerber", de: "Einmal wertete ich ein 'Vielleicht' als Zustimmung. Ich habe gelernt, zwischen den Zeilen zu lesen und mich diplomatischer auszudrücken, anstatt auf meiner direkten Art zu beharren.", ru: "Однажды я расценил 'может быть' как согласие. Я научился читать между строк и выражаться более дипломатично, вместо того чтобы настаивать на своей прямолинейности." }
        ]
      }
    ],
    quiz: [
      {
        q: "Was bedeutet der Ausdruck 'über den Tellerrand schauen'?",
        options: ["A) Gerne fremde Gerichte essen", "B) Neue Perspektiven einnehmen und gewohnte Denkmuster verlassen", "C) Im Ausland sparsam leben"],
        ans: 1,
        exp: "Это идиома, означающая 'мыслить шире', выходить за рамки привычного (дословно: 'смотреть за край тарелки'). В контексте учебы за рубежом означает способность принимать новые идеи."
      },
      {
        q: "Welches Wort beschreibt das Gefühl der Traurigkeit, wenn man fern der Heimat ist?",
        options: ["A) Das Fernweh", "B) Der Kulturschock", "C) Das Heimweh"],
        ans: 2,
        exp: "Слово 'das Heimweh' состоит из 'Heim' (дом) и 'Weh' (боль) – тоска по родине. 'Fernweh' – это антоним, тяга к дальним странствиям."
      },
      {
        q: "Was wird im Text als 'unbestreitbarer Vorteil' eines Auslandsstudiums genannt?",
        options: ["A) Geringe Studiengebühren", "B) Erwerb interkultureller Kompetenz", "C) Sofortige Jobangebote"],
        ans: 1,
        exp: "В тексте говорится: 'Zu den unbestreitbaren Vorteilen gehört der Erwerb ... einer tiefgreifenden interkulturellen Kompetenz' (Приобретение глубокой межкультурной компетенции)."
      },
      {
        q: "Vervollständigen Sie den Satz: 'Personalverantwortliche schätzen an Rückkehrern besonders deren...'",
        options: ["A) Pünktlichkeit und Sparsamkeit", "B) Anpassungsfähigkeit und Flexibilität", "C) Kritikfähigkeit und Sturheit"],
        ans: 1,
        exp: "В тексте: 'Personalverantwortliche schätzen... besonders deren Anpassungsfähigkeit, Flexibilität'. Это ключевые soft skills, ожидаемые от тех, кто учился за рубежом."
      },
      {
        q: "Was bedeutet 'ins kalte Wasser springen' im übertragenen Sinn?",
        options: ["A) Eine riskante Aufgabe ohne große Vorbereitung beginnen", "B) Im Ausland Wintersport treiben", "C) Ein Studium abbrechen"],
        ans: 0,
        exp: "Популярная идиома 'прыгнуть в холодную воду'. Означает решиться на что-то новое, сложное и непривычное (как переезд в другую страну), не имея полного контроля над ситуацией."
      },
      {
        q: "Welche grammatikalische Struktur ist 'mit Menschen zu kommunizieren' im Satz 'Wer gelernt hat, mit Menschen zu kommunizieren, ...'?",
        options: ["A) Infinitivsatz mit 'zu'", "B) Relativsatz", "C) Partizipialkonstruktion"],
        ans: 0,
        exp: "'...zu kommunizieren' (общаться) – это инфинитивная конструкция с частицей 'zu', которая зависит от главного глагола."
      }
    ],
    chatRoles: [
      {
        id: "prof",
        name: "Prof. Dr. Schmidt",
        desc: "Строгий, но справедливый академический консультант.",
        prompt: "Du bist Prof. Dr. Schmidt, ein akademischer Berater an einer deutschen Universität. Du hilfst Studenten bei der Planung ihres Auslandsstudiums. Du bist formell (benutzt 'Sie'), professionell, direkt, aber hilfsbereit. Dein Sprachniveau ist akademisch (C1). Antworte auf Deutsch.",
        avatar: "👨‍🏫",
        color: "bg-red-900"
      },
      {
        id: "lukas",
        name: "Lukas",
        desc: "Твой приятель, уже отучившийся семестр по обмену.",
        prompt: "Du bist Lukas, ein Student, der gerade von einem Auslandssemester zurückgekommen ist. Du bist locker, freundlich und informell (benutzt 'du'). Du gibst praktische Tipps zum Leben, Feiern und Studieren im Ausland. Dein Sprachniveau ist B2-C1 (umgangssprachlich modern). Antworte auf Deutsch.",
        avatar: "🧑‍🎓",
        color: "bg-orange-600"
      },
      {
        id: "hr",
        name: "Frau Müller (HR)",
        desc: "HR-директор международной компании.",
        prompt: "Du bist Frau Müller, die Personalchefin (HR) eines großen internationalen Unternehmens. Du interviewst einen Kandidaten, der im Ausland studiert hat. Du interessierst dich für Soft Skills, interkulturelle Kompetenz und Karrierevorteile. Du bist sehr professionell, anspruchsvoll und formell (benutzt 'Sie'). Niveau: C1 (Business Deutsch). Antworte auf Deutsch.",
        avatar: "👩‍💼",
        color: "bg-stone-800"
      }
    ]
  };
  var AudioButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const playAudio = async () => {
      if (isPlaying) return;
      setIsPlaying(true);
      const audioUrl = await generateSpeech(text);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.onended = () => setIsPlaying(false);
        audio.play();
      } else {
        setIsPlaying(false);
        alert("Ошибка воспроизведения. Проверьте API ключ.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: playAudio,
        disabled: isPlaying,
        className: `p-2 rounded-full transition-all duration-300 flex-shrink-0 ${isPlaying ? "bg-red-200 text-red-600" : "bg-red-50 text-red-800 hover:bg-red-100"} ${className}`,
        title: "Слушать (TTS)",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imgLoading, setImgLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      async function loadHero() {
        const prompt = "Pixar surrealism style illustration of an open glowing book, with a miniature glowing global city and airplanes emerging from its pages. Representing study abroad and globalization of education. Vibrant, high quality, cinematic lighting. Color palette: deep red, stark black, pure white, cream background.";
        const img = await generateImage(prompt);
        if (img) setHeroImage(img);
        setImgLoading(false);
      }
      loadHero();
    }, []);
    const TABS = [
      { id: "vocab", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }), label: "Словарь" },
      { id: "reading", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 20 }), label: "Текст" },
      { id: "dialogs", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 20 }), label: "Диалоги" },
      { id: "quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 20 }), label: "Тест" },
      { id: "chat", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 }), label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-100 text-stone-900 font-sans selection:bg-red-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative bg-black overflow-hidden", children: [
        imgLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-stone-900 z-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-red-500", size: 40 }) }),
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity transition-opacity duration-1000",
            style: { backgroundImage: `url(${heroImage})` }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-20 max-w-5xl mx-auto px-6 py-20 lg:py-32", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 mb-6 rounded-full border border-red-500/50 backdrop-blur-md bg-red-900/30 text-red-200 text-sm font-medium tracking-widest uppercase", children: "Уровень B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight", style: { fontFamily: "Times New Roman, serif" }, children: "Auslandsstudium" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl lg:text-2xl text-stone-300 max-w-2xl leading-relaxed font-light", children: "Обучение за рубежом: плюсы, минусы и влияние на будущую карьеру." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-stone-200 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-5xl mx-auto px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex overflow-x-auto hide-scrollbar py-3 gap-2", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-medium ${activeTab === tab.id ? "bg-red-700 text-white shadow-md shadow-red-900/20" : "bg-transparent text-stone-600 hover:bg-stone-200"}`,
          children: [
            tab.icon,
            " ",
            tab.label
          ]
        },
        tab.id
      )) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-5xl mx-auto px-4 py-12 pb-32", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bg-stone-900 text-stone-400 py-8 text-center text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© Сделано 2026 Stellas Language" }) })
    ] });
  }
  function VocabCard({ item }) {
    const [isExpanded, setIsExpanded] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl shadow-sm border border-stone-100 hover:shadow-md transition-all overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: "p-5 flex items-center justify-between cursor-pointer hover:bg-stone-50/50 transition-colors",
          onClick: () => setIsExpanded(!isExpanded),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-red-50/80 rounded-2xl text-red-600 shadow-sm border border-red-100", children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-lg text-stone-900 leading-tight", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-red-600/80 mb-0.5", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-600 font-medium text-sm", children: item.ru })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.de }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 text-stone-400", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20 }) })
            ] })
          ]
        }
      ),
      isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-5 pb-5 pt-2 bg-stone-50/50 border-t border-stone-100 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-4 p-4 bg-white rounded-2xl shadow-sm border border-stone-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 12 }),
            " Beispiel"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-stone-800 text-base mb-1.5 leading-snug", children: item.example.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 text-sm leading-snug", children: item.example.ru })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: (e) => e.stopPropagation(), className: "shrink-0 pt-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.example.de, className: "bg-stone-50 text-stone-500 hover:bg-red-50 hover:text-red-600" }) })
      ] }) })
    ] });
  }
  function VocabSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", style: { fontFamily: "Times New Roman, serif" }, children: "1. Продвинутая лексика" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 mt-2", children: "Нажмите на карточку, чтобы посмотреть пример использования в контексте." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: LESSON_DATA.vocabulary.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", style: { fontFamily: "Times New Roman, serif" }, children: "Полезные фразы и идиомы" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: LESSON_DATA.vocabulary.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
      ] })
    ] });
  }
  function ReadingSection() {
    const fullText = LESSON_DATA.reading.map((p) => p.map((s) => s.de).join(" ")).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-stone-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", style: { fontFamily: "Times New Roman, serif" }, children: "Globalisierung der Bildung" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 mt-1", children: "Нажмите на предложение для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: fullText, className: "scale-125 bg-red-100" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-stone-800 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-stone-100", children: LESSON_DATA.reading.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6", children: paragraph.map((sentence, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveSentence, { sentence }, sIdx)) }, pIdx)) })
    ] });
  }
  function InteractiveSentence({ sentence }) {
    const [showRu, setShowRu] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "span",
        {
          onClick: () => setShowRu(!showRu),
          className: "cursor-pointer hover:bg-red-50 transition-colors duration-200 py-1",
          children: [
            sentence.de,
            " "
          ]
        }
      ),
      showRu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block my-2 p-3 bg-stone-50 border-l-4 border-red-500 text-stone-600 text-base rounded-r-xl animate-fade-in shadow-inner", children: sentence.ru })
    ] });
  }
  function DialogsSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto space-y-12", children: LESSON_DATA.dialogs.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[2.5rem] p-6 md:p-10 shadow-sm border border-stone-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-sm font-semibold uppercase tracking-wider", children: dialog.level }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-stone-800", style: { fontFamily: "Times New Roman, serif" }, children: dialog.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.lines.map((line, lIdx) => {
        const isFirstSpeaker = line.speaker === dialog.lines[0].speaker;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isFirstSpeaker ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] ${isFirstSpeaker ? "bg-stone-50" : "bg-red-50"} p-5 rounded-3xl ${isFirstSpeaker ? "rounded-tl-sm" : "rounded-tr-sm"} shadow-sm`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-4 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-stone-900", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, className: isFirstSpeaker ? "bg-white" : "bg-red-100" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-stone-500", children: line.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-xs font-medium text-stone-400 uppercase", children: line.speaker })
        ] }) }, lIdx);
      }) })
    ] }, dIdx)) });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const handleSelect = (qIdx, optIdx) => {
      if (answers[qIdx] !== void 0) return;
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    };
    const score = Object.keys(answers).reduce((acc, qIdx) => {
      return acc + (answers[qIdx] === LESSON_DATA.quiz[qIdx].ans ? 1 : 0);
    }, 0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", style: { fontFamily: "Times New Roman, serif" }, children: "Проверка знаний" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm font-bold text-stone-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "text-red-600" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            score,
            " / ",
            LESSON_DATA.quiz.length
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: LESSON_DATA.quiz.map((q, qIdx) => {
        const isAnswered = answers[qIdx] !== void 0;
        const isCorrect = answers[qIdx] === q.ans;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-stone-200 transition-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-stone-900 mb-6", children: [
            qIdx + 1,
            ". ",
            q.q
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
            let btnClass = "border-stone-200 hover:bg-stone-50 text-stone-700";
            let Icon2 = null;
            if (isAnswered) {
              if (optIdx === q.ans) {
                btnClass = "border-green-500 bg-green-50 text-green-800";
                Icon2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-500", size: 20 });
              } else if (optIdx === answers[qIdx]) {
                btnClass = "border-red-500 bg-red-50 text-red-800";
                Icon2 = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500", size: 20 });
              } else {
                btnClass = "border-stone-100 text-stone-400 opacity-50";
              }
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => handleSelect(qIdx, optIdx),
                disabled: isAnswered,
                className: `w-full text-left p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${btnClass}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  Icon2
                ]
              },
              optIdx
            );
          }) }),
          isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-xl text-sm ${isCorrect ? "bg-green-100/50 text-green-900" : "bg-red-100/50 text-red-900"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Объяснение: " }),
            " ",
            q.exp
          ] })
        ] }, qIdx);
      }) })
    ] });
  }
  function ChatSection() {
    const [role, setRole] = (0, import_react4.useState)(LESSON_DATA.chatRoles[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([
        { isUser: false, text: `Hallo! Ich bin ${role.name}. Sprechen wir über das Auslandsstudium: Was spricht dafür, was dagegen?` }
      ]);
    }, [role]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    const handleSend = async () => {
      if (!input.trim() || !API_KEY) return;
      const userMsg = { isUser: true, text: input };
      const newHistory = [...messages, userMsg];
      setMessages(newHistory);
      setInput("");
      setIsTyping(true);
      const reply = await generateChatResponse(newHistory, role.prompt);
      setMessages((prev) => [...prev, { isUser: false, text: reply }]);
      setIsTyping(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto h-[700px] flex flex-col bg-white rounded-[3rem] shadow-xl border border-stone-200 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-stone-50 border-b border-stone-200 p-4 shrink-0 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto hide-scrollbar", children: LESSON_DATA.chatRoles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setRole(r),
          className: `flex items-center gap-2 px-4 py-2 rounded-2xl transition-all ${role.id === r.id ? `${r.color} text-white shadow-md` : "bg-white text-stone-600 hover:bg-stone-200"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium whitespace-nowrap", children: r.name })
          ]
        },
        r.id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white px-6 py-3 border-b border-stone-100 text-sm text-stone-500 text-center shrink-0", children: [
        "Симулятор: ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: role.desc }),
        " (Общайтесь на немецком)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-stone-100/50", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex gap-3 ${msg.isUser ? "flex-row-reverse" : "flex-row"}`, children: [
          !msg.isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0 ${role.color} text-white shadow-sm`, children: role.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl ${msg.isUser ? "bg-red-700 text-white rounded-br-sm shadow-md shadow-red-900/20" : "bg-white text-stone-800 rounded-bl-sm shadow-sm border border-stone-200"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text }),
            !msg.isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text, className: "bg-stone-100 text-stone-600 hover:bg-stone-200" }) })
          ] })
        ] }) }, idx)),
        isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0 ${role.color} text-white opacity-50`, children: role.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-4 rounded-3xl rounded-bl-sm border border-stone-200 flex items-center gap-2 text-stone-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }),
            " печатает..."
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-stone-200 shrink-0", children: [
        !API_KEY && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 text-xs text-red-600 text-center font-bold", children: "Внимание: Для работы чата необходимо указать API_KEY в коде." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyPress: (e) => e.key === "Enter" && handleSend(),
              placeholder: "Ihre Nachricht auf Deutsch...",
              className: "flex-1 bg-stone-100 border-transparent focus:border-red-500 focus:bg-white focus:ring-0 rounded-full px-6 py-4 outline-none transition-all",
              disabled: isTyping
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: handleSend,
              disabled: isTyping || !input.trim(),
              className: "bg-red-700 hover:bg-red-800 text-white p-4 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-red-900/20 flex items-center justify-center aspect-square",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20, className: "ml-1" })
            }
          )
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
