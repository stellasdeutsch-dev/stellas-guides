/* lifelong-learning */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book.mjs
  var __iconData4 = {
    name: "book",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
          key: "k3hazp"
        }
      ]
    ]
  };
  __iconData4.node;
  var Book = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Bot = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData6 = {
    name: "brain",
    size: 24,
    node: [
      ["path", { d: "M12 18V5", key: "adv99a" }],
      ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
      ["path", { d: "M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294", key: "8yzyd4" }],
      ["path", { d: "M17.996 5.125a4 4 0 0 1 2.526 5.77", key: "s06k2q" }],
      ["path", { d: "M18 18a4 4 0 0 0 2-7.465", key: "152b8r" }],
      ["path", { d: "M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517", key: "1nnhda" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }]
    ]
  };
  __iconData6.node;
  var Brain = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData9 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData9.node;
  var ChevronUp = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData10 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData10.node;
  var CircleCheckBig = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-user.mjs
  var __iconData11 = {
    name: "circle-user",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
      ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
    ],
    aliases: ["user-circle"]
  };
  __iconData11.node;
  var CircleUser = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData13 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData13.node;
  var Clock = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData14 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData14.node;
  var Globe = createLucideIcon(__iconData14);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list-checks.mjs
  var __iconData16 = {
    name: "list-checks",
    size: 24,
    node: [
      ["path", { d: "M13 5h8", key: "a7qcls" }],
      ["path", { d: "M13 12h8", key: "h98zly" }],
      ["path", { d: "M13 19h8", key: "c3s6r1" }],
      ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
      ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]
    ]
  };
  __iconData16.node;
  var ListChecks = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData17 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData17.node;
  var LoaderCircle = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var MessageSquare = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Play = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData20 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData20.node;
  var RefreshCw = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Send = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/settings.mjs
  var __iconData22 = {
    name: "settings",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
          key: "1i5ecw"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
    ]
  };
  __iconData22.node;
  var Settings = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var ShieldCheck = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData24 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData24.node;
  var Target = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData25 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData25.node;
  var TrendingUp = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData26);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData28 = {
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
  __iconData28.node;
  var Zap = createLucideIcon(__iconData28);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, message: ${JSON.stringify(errorData)}`);
        }
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await wait(delay);
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.length;
    const chunkSize = 36 + dataSize;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, chunkSize, true);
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
    const wavView = new Uint8Array(buffer, 44);
    wavView.set(pcmView);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var vocabularyData = {
    words: [
      { de: "die Anpassungsfähigkeit", tr: "[ˈanpasʊŋsˌfɛːɪçkaɪ̯t]", ru: "адаптивность, приспособляемость", icon: RefreshCw, examples: [{ de: "In einer agilen Arbeitswelt ist Anpassungsfähigkeit eine der wichtigsten Schlüsselkompetenzen.", ru: "В гибкой рабочей среде адаптивность является одной из важнейших ключевых компетенций." }] },
      { de: "die Umschulung", tr: "[ˈʊmˌʃuːlʊŋ]", ru: "переобучение, переквалификация", icon: Briefcase, examples: [{ de: "Aufgrund der Digitalisierung absolvieren viele Mitarbeiter eine Umschulung im IT-Bereich.", ru: "Из-за цифровизации многие сотрудники проходят переобучение в сфере IT." }] },
      { de: "die Zusatzqualifikation", tr: "[ˈt͡suːzat͡skvalifikaˌt͡si̯oːn]", ru: "дополнительная квалификация", icon: Award, examples: [{ de: "Eine zertifizierte Zusatzqualifikation erhöht Ihre Chancen auf dem Arbeitsmarkt erheblich.", ru: "Сертифицированная дополнительная квалификация значительно повышает ваши шансы на рынке труда." }] },
      { de: "die Wissensgesellschaft", tr: "[ˈvɪsn̩sɡəˌzɛlʃaft]", ru: "общество знаний", icon: Globe, examples: [{ de: "In der modernen Wissensgesellschaft veralten Informationen schneller denn je.", ru: "В современном обществе знаний информация устаревает быстрее, чем когда-либо." }] },
      { de: "veralten", tr: "[fɛɐ̯ˈʔaltn̩]", ru: "устаревать", icon: Clock, examples: [{ de: "Technisches Fachwissen droht heutzutage innerhalb weniger Jahre zu veralten.", ru: "Технические знания в наши дни рискуют устареть в течение нескольких лет." }] },
      { de: "sich fortbilden", tr: "[ˈfɔʁtˌbɪldn̩]", ru: "повышать квалификацию", icon: TrendingUp, examples: [{ de: "Wer beruflich aufsteigen möchte, muss sich kontinuierlich fortbilden.", ru: "Тот, кто хочет продвигаться по карьерной лестнице, должен постоянно повышать квалификацию." }] },
      { de: "der Quereinsteiger", tr: "[ˈkveːɐ̯ʔaɪ̯nˌʃtaɪ̯ɡɐ]", ru: "специалист, пришедший из другой сферы", icon: CircleUser, examples: [{ de: "Als Quereinsteiger bringt sie eine völlig neue Perspektive in unser Team.", ru: "Как специалист из другой сферы, она привносит в нашу команду совершенно новую перспективу." }] },
      { de: "die Eigeninitiative", tr: "[ˈaɪ̯ɡn̩ʔinit͡siaˌtiːvə]", ru: "личная инициатива", icon: Zap, examples: [{ de: "Beim lebenslangen Lernen ist ein hohes Maß an Eigeninitiative gefordert.", ru: "При непрерывном обучении требуется высокая степень личной инициативы." }] },
      { de: "der Fachkräftemangel", tr: "[ˈfaxkʁɛftəˌmaŋl̩]", ru: "нехватка квалифицированных кадров", icon: TriangleExclamationPoint, examples: [{ de: "Unternehmen versuchen, dem Fachkräftemangel durch interne Weiterbildungsprogramme entgegenzuwirken.", ru: "Компании пытаются противостоять нехватке квалифицированных кадров с помощью внутренних программ повышения квалификации." }] },
      { de: "agil", tr: "[aˈɡiːl]", ru: "гибкий (о методологии, мышлении)", icon: Zap, examples: [{ de: "Agile Lernmethoden ermöglichen eine schnellere Anpassung an neue Marktanforderungen.", ru: "Гибкие методы обучения позволяют быстрее адаптироваться к новым требованиям рынка." }] },
      { de: "das Durchhaltevermögen", tr: "[ˈdʊʁçhaltəfɛɐ̯ˌmøːɡn̩]", ru: "упорство, выдержка", icon: ShieldCheck, examples: [{ de: "Ein berufsbegleitendes Studium erfordert enormes Durchhaltevermögen.", ru: "Обучение без отрыва от работы требует колоссального упорства." }] },
      { de: "die Fachkompetenz", tr: "[ˈfaxkɔmpəˌtɛnt͡s]", ru: "профессиональная компетентность", icon: Brain, examples: [{ de: "Neben Soft Skills bleibt die reine Fachkompetenz ein entscheidendes Einstellungskriterium.", ru: "Помимо гибких навыков, чистая профессиональная компетентность остается решающим критерием при найме." }] },
      { de: "zukunftsorientiert", tr: "[ˈt͡suːkʊnft͡sʔɔʁiɛnˌtiːɐ̯t]", ru: "ориентированный на будущее", icon: Target, examples: [{ de: "Wir brauchen eine zukunftsorientierte Bildungspolitik, die auf lebenslanges Lernen setzt.", ru: "Нам нужна ориентированная на будущее образовательная политика, делающая ставку на непрерывное обучение." }] },
      { de: "die Weiterbildungsbereitschaft", tr: "[ˈvaɪ̯tɐbɪldʊŋsbəˌʁaɪ̯tʃaft]", ru: "готовность к повышению квалификации", icon: BookOpen, examples: [{ de: "Mangelnde Weiterbildungsbereitschaft kann schnell zum Karrierehindernis werden.", ru: "Недостаточная готовность к повышению квалификации может быстро стать препятствием в карьере." }] },
      { de: "erwerben", tr: "[ɛɐ̯ˈvɛʁbn̩]", ru: "приобретать (знания, навыки)", icon: GraduationCap, examples: [{ de: "Er hat sich das nötige Wissen durch Selbststudium erworben.", ru: "Он приобрел необходимые знания путем самообразования." }] },
      { de: "der Wissensdurst", tr: "[ˈvɪsn̩sˌdʊʁst]", ru: "жажда знаний", icon: Book, examples: [{ de: "Sein unstillbarer Wissensdurst treibt ihn an, ständig neue Kurse zu belegen.", ru: "Его неутолимая жажда знаний побуждает его постоянно посещать новые курсы." }] },
      { de: "unentbehrlich", tr: "[ˈʊnʔɛntˌbeːɐ̯lɪç]", ru: "незаменимый, необходимый", icon: ShieldCheck, examples: [{ de: "Digitale Kompetenzen sind heute in fast jedem Beruf unentbehrlich geworden.", ru: "Цифровые компетенции сегодня стали необходимы почти в каждой профессии." }] },
      { de: "die Resilienz", tr: "[ʁeziˈli̯ɛnt͡s]", ru: "жизнестойкость, стрессоустойчивость", icon: ShieldCheck, examples: [{ de: "Mentale Resilienz hilft Mitarbeitern, mit ständigen Veränderungen umzugehen.", ru: "Ментальная жизнестойкость помогает сотрудникам справляться с постоянными изменениями." }] },
      { de: "wettbewerbsfähig", tr: "[ˈvɛtbəvɛʁpsˌfɛːɪç]", ru: "конкурентоспособный", icon: Target, examples: [{ de: "Um global wettbewerbsfähig zu bleiben, müssen wir in Bildung investieren.", ru: "Чтобы оставаться конкурентоспособными на глобальном уровне, мы должны инвестировать в образование." }] },
      { de: "sich einarbeiten", tr: "[ˈaɪ̯nʔaʁˌbaɪ̯tn̩]", ru: "вникать в суть дела, осваиваться на работе", icon: Settings, examples: [{ de: "Es dauert normalerweise einige Monate, bis man sich in komplexe neue Software eingearbeitet hat.", ru: "Обычно требуется несколько месяцев, чтобы освоиться с новым сложным программным обеспечением." }] }
    ],
    phrases: [
      { de: "am Ball bleiben", tr: "[am ˈbal ˌblaɪ̯bn̩]", ru: "быть в курсе дела, не сдавать позиций", icon: Activity, examples: [{ de: "Wenn Sie in der Tech-Branche arbeiten, müssen Sie stets am Ball bleiben.", ru: "Если вы работаете в технологической отрасли, вы должны всегда быть в курсе дела." }] },
      { de: "über den Tellerrand schauen", tr: "[ˈyːbɐ deːn ˈtɛlɐʁant ˈʃaʊ̯ən]", ru: "мыслить шире, выходить за рамки", icon: Eye, examples: [{ de: "Interdisziplinäre Projekte zwingen uns dazu, über den Tellerrand zu schauen.", ru: "Междисциплинарные проекты заставляют нас мыслить шире." }] },
      { de: "auf dem neuesten Stand sein/bleiben", tr: "[aʊ̯f deːm ˈnɔɪ̯əstn̩ ʃtant zaɪ̯n/ˈblaɪ̯bn̩]", ru: "быть/оставаться в курсе последних событий (инноваций)", icon: Clock, examples: [{ de: "Regelmäßige Lektüre von Fachzeitschriften hilft mir, auf dem neuesten Stand zu bleiben.", ru: "Регулярное чтение профессиональных журналов помогает мне оставаться в курсе последних инноваций." }] },
      { de: "sich neue Fähigkeiten aneignen", tr: "[zɪç ˈnɔɪ̯ə ˈfɛːɪçkaɪ̯tn̩ ˈanˌʔaɪ̯ɡnən]", ru: "осваивать новые навыки", icon: Brain, examples: [{ de: "Er hat sich autodidaktisch völlig neue Fähigkeiten im Programmieren angeeignet.", ru: "Он самостоятельно освоил совершенно новые навыки программирования." }] },
      { de: "den Horizont erweitern", tr: "[deːn hoʁiˈt͡sɔnt ɛɐ̯ˈvaɪ̯tɐn]", ru: "расширять кругозор", icon: Globe, examples: [{ de: "Ein Auslandsaufenthalt ist eine hervorragende Möglichkeit, den eigenen Horizont zu erweitern.", ru: "Пребывание за границей – отличная возможность расширить собственный кругозор." }] },
      { de: "Schritt halten mit", tr: "[ʃʁɪt ˈhaltn̩ mɪt]", ru: "идти в ногу с, не отставать от", icon: TrendingUp, examples: [{ de: "Viele ältere Arbeitnehmer haben Angst, mit der schnellen technologischen Entwicklung nicht mehr Schritt halten zu können.", ru: "Многие пожилые работники боятся, что больше не смогут идти в ногу с быстрым технологическим развитием." }] },
      { de: "lebensbegleitendes Lernen", tr: "[ˈleːbənsbəˌɡlaɪ̯təndəs ˈlɛʁnən]", ru: "непрерывное обучение", icon: BookOpen, examples: [{ de: "Lebensbegleitendes Lernen ist vom Schlagwort zur beruflichen Notwendigkeit geworden.", ru: "Непрерывное обучение превратилось из модного словечка в профессиональную необходимость." }] },
      { de: "sich einer Herausforderung stellen", tr: "[zɪç ˈaɪ̯nɐ hɛˈʁaʊ̯sfɔʁdəʁʊŋ ˈʃtɛln̩]", ru: "принимать вызов", icon: ShieldCheck, examples: [{ de: "Sie scheut sich nicht davor, sich auch komplexen beruflichen Herausforderungen zu stellen.", ru: "Она не боится принимать даже сложные профессиональные вызовы." }] },
      { de: "in die eigene Bildung investieren", tr: "[ɪn diː ˈaɪ̯ɡənə ˈbɪldʊŋ ɪnvɛsˈtiːʁən]", ru: "инвестировать в собственное образование", icon: Briefcase, examples: [{ de: "Zeit und Geld in die eigene Bildung zu investieren, zahlt sich langfristig immer aus.", ru: "Инвестиции времени и денег в собственное образование в долгосрочной перспективе всегда окупаются." }] },
      { de: "von etwas profitieren", tr: "[fɔn ˈɛtvas pʁofiˈtiːʁən]", ru: "извлекать выгоду из чего-либо", icon: Award, examples: [{ de: "Sowohl Arbeitgeber als auch Arbeitnehmer profitieren von gezielten Weiterbildungsmaßnahmen.", ru: "Как работодатели, так и сотрудники извлекают выгоду из целенаправленных мер по повышению квалификации." }] },
      { de: "sich auf dem Arbeitsmarkt behaupten", tr: "[zɪç aʊ̯f deːm ˈaʁbaɪ̯t͡smaʁkt bəˈhaʊ̯ptn̩]", ru: "закрепиться/утвердиться на рынке труда", icon: Target, examples: [{ de: "Ohne ständige Aktualisierung des Wissens ist es schwer, sich auf dem heutigen Arbeitsmarkt zu behaupten.", ru: "Без постоянного обновления знаний трудно утвердиться на современном рынке труда." }] },
      { de: "eine steile Lernkurve haben", tr: "[ˈaɪ̯nə ˈʃtaɪ̯lə ˈlɛʁnkʊʁvə ˈhaːbn̩]", ru: "иметь крутую кривую обучения (быстро учиться сложному)", icon: TrendingUp, examples: [{ de: "In den ersten Monaten in der neuen Position hatte sie eine extrem steile Lernkurve.", ru: "В первые месяцы на новой должности у нее была чрезвычайно крутая кривая обучения." }] },
      { de: "Theorie in die Praxis umsetzen", tr: "[teoˈʁiː ɪn diː ˈpʁaksɪs ˈʊmˌzɛt͡sn̩]", ru: "применять теорию на практике", icon: Settings, examples: [{ de: "Das Seminar war gut, aber die Herausforderung besteht nun darin, die Theorie in die Praxis umzusetzen.", ru: "Семинар был хорошим, но теперь задача состоит в том, чтобы применить теорию на практике." }] },
      { de: "sich beruflich neu orientieren", tr: "[zɪç bəˈʁuːflɪç nɔɪ̯ ɔʁiɛnˈtiːʁən]", ru: "сменить профессию, переориентироваться профессионально", icon: RefreshCw, examples: [{ de: "Nach zehn Jahren im Vertrieb entschied er sich, sich beruflich neu zu orientieren und Lehrer zu werden.", ru: "После десяти лет в сфере продаж он решил сменить профессию и стать учителем." }] },
      { de: "ein Zertifikat erlangen", tr: "[aɪ̯n t͡sɛʁtifiˈkaːt ɛɐ̯ˈlaŋən]", ru: "получить сертификат", icon: Award, examples: [{ de: "Um diese Stelle zu bekommen, müssen Sie zunächst ein entsprechendes Zertifikat erlangen.", ru: "Чтобы получить эту должность, вы должны сначала получить соответствующий сертификат." }] }
    ]
  };
  var readingData = {
    title: "Die Halbwertszeit des Wissens im digitalen Zeitalter",
    paragraphs: [
      [
        { de: "Wir leben in einer Epoche der beispiellosen technologischen Disruption.", ru: "Мы живем в эпоху беспрецедентного технологического прорыва." },
        { de: "Die viel zitierte Halbwertszeit von beruflichem Wissen sinkt dramatisch – in einigen IT-affinen Bereichen schätzt man sie auf weniger als drei Jahre.", ru: "Часто цитируемый период полураспада профессиональных знаний стремительно сокращается – в некоторых связанных с IT сферах он оценивается менее чем в три года." },
        { de: "Das bedeutet konkret, dass die Hälfte dessen, was ein Absolvent heute an der Universität lernt, in kürzester Zeit entweder obsolet oder zumindest unzureichend für die Anforderungen des Marktes sein wird.", ru: "Конкретно это означает, что половина того, что выпускник изучает сегодня в университете, в кратчайшие сроки станет либо устаревшим, либо, по крайней мере, недостаточным для требований рынка." }
      ],
      [
        { de: "Vor diesem Hintergrund hat sich das Konzept des 'lebenslangen Lernens' (Lifelong Learning) von einem bloßen Management-Schlagwort zu einer existenziellen beruflichen Notwendigkeit gewandelt.", ru: "На этом фоне концепция 'непрерывного обучения' (Lifelong Learning) превратилась из простого управленческого модного словечка в экзистенциальную профессиональную необходимость." },
        { de: "Es reicht längst nicht mehr aus, sich auf einmal erworbenen Lorbeeren oder einem prestigeträchtigen Diplom auszuruhen.", ru: "Уже давно недостаточно почивать на лаврах единожды полученного успеха или престижного диплома." },
        { de: "Vielmehr ist eine agile Denkweise gefragt, eine grundlegende Bereitschaft, das eigene Kompetenzprofil kontinuierlich zu hinterfragen und anzupassen.", ru: "Скорее, требуется гибкий образ мышления, фундаментальная готовность постоянно подвергать сомнению и адаптировать свой собственный профиль компетенций." }
      ],
      [
        { de: "Dabei müssen wir scharf zwischen formaler Weiterbildung und informellem, selbstgesteuertem Lernen unterscheiden.", ru: "При этом мы должны четко различать формальное повышение квалификации и неформальное, самостоятельное обучение." },
        { de: "Während teure Zertifikatskurse und MBA-Programme durchaus ihre Berechtigung haben, findet der eigentliche Kompetenzerwerb oft im Arbeitsalltag statt – on the job.", ru: "Хотя дорогие курсы по получению сертификатов и программы MBA имеют право на существование, фактическое приобретение компетенций часто происходит в повседневной работе – без отрыва от производства." },
        { de: "Es ist das tägliche Lesen von Fachliteratur, das Verfolgen branchenspezifischer Podcasts oder die aktive Teilnahme an interdisziplinären Projekten, die den entscheidenden Wettbewerbsvorteil generieren.", ru: "Именно ежедневное чтение специальной литературы, прослушивание отраслевых подкастов или активное участие в междисциплинарных проектах создают решающее конкурентное преимущество." }
      ],
      [
        { de: "Eine oft debattierte Frage ist die der Verantwortung: Wer ist zuständig für die Employability, also die Beschäftigungsfähigkeit?", ru: "Часто обсуждаемым вопросом является вопрос ответственности: кто отвечает за 'Employability', то есть за способность к трудоустройству?" },
        { de: "Unternehmen stehen zweifellos in der Pflicht, entsprechende Rahmenbedingungen und Budgets für die Personalentwicklung bereitzustellen.", ru: "Компании, несомненно, обязаны предоставлять соответствующие рамочные условия и бюджеты для развития персонала." },
        { de: "Dennoch liegt die ultimative Holschuld beim Individuum selbst.", ru: "Тем не менее, конечная ответственность за получение знаний лежит на самом человеке." },
        { de: "Ohne ein hohes Maß an Eigeninitiative, Neugier und Frustrationstoleranz laufen selbst die besten firmeninternen Förderprogramme ins Leere.", ru: "Без высокой степени личной инициативы, любознательности и устойчивости к неудачам даже лучшие внутрикорпоративные программы поддержки оказываются бесполезными." }
      ],
      [
        { de: "Zusammenfassend lässt sich konstatieren, dass lebenslanges Lernen weniger eine Serie von isolierten Kursbesuchen ist, sondern vielmehr eine geistige Haltung.", ru: "Подводя итог, можно констатировать, что непрерывное обучение – это не столько серия изолированных посещений курсов, сколько образ мыслей." },
        { de: "Es ist die Einsicht, dass der Abschluss einer formalen Ausbildung nicht das Ende, sondern lediglich den Startschuss für einen fortwährenden intellektuellen Evolutionsprozess markiert.", ru: "Это понимание того, что завершение формального образования знаменует собой не конец, а лишь старт непрерывного интеллектуального процесса эволюции." }
      ]
    ]
  };
  var dialogsData = [
    {
      level: "Базовый",
      title: "Der neue Workshop",
      desc: "Обмен информацией о прошедшем семинаре.",
      lines: [
        { speaker: "Anna", de: "Hallo Markus, wie war das Seminar zum Thema Zeitmanagement gestern?", ru: "Привет, Маркус, как прошел вчерашний семинар по тайм-менеджменту?" },
        { speaker: "Markus", de: "Ehrlich gesagt, besser als erwartet. Der Dozent hat viele praxisnahe Beispiele gebracht.", ru: "Честно говоря, лучше, чем ожидалось. Преподаватель привел много практических примеров." },
        { speaker: "Anna", de: "Gab es bahnbrechende neue Erkenntnisse für dich?", ru: "Были ли для тебя какие-то прорывные новые открытия?" },
        { speaker: "Markus", de: "Bahnbrechend vielleicht nicht, aber es hat mir geholfen, meine Prioritäten besser zu setzen. Es lohnt sich immer, das eigene Arbeitsverhalten zu reflektieren.", ru: "Прорывные, может быть, и нет, но это помогло мне лучше расставить приоритеты. Всегда полезно проанализировать собственное рабочее поведение." }
      ]
    },
    {
      level: "Средний",
      title: "Antrag auf Weiterbildungsbudget",
      desc: "Обсуждение финансирования сертификации с HR.",
      lines: [
        { speaker: "Herr Klein (Mitarbeiter)", de: "Frau Berger, ich würde gerne im Herbst den Zertifikatskurs für Agile Projektsteuerung belegen. Könnte das Unternehmen die Kosten übernehmen?", ru: "Госпожа Бергер, я хотел бы осенью пройти сертификационный курс по гибкому управлению проектами. Смогла бы компания взять на себя расходы?" },
        { speaker: "Frau Berger (HR)", de: "Herr Klein, wir schätzen Ihre Eigeninitiative sehr. Wie genau wird diese Zusatzqualifikation Ihrem aktuellen Projekt zugutekommen?", ru: "Господин Кляйн, мы очень ценим вашу личную инициативу. Как именно эта дополнительная квалификация пойдет на пользу вашему текущему проекту?" },
        { speaker: "Herr Klein", de: "Nun, da wir zunehmend funktionsübergreifende Teams bilden, würde diese Methodik helfen, Reibungsverluste zu minimieren und die Entwicklungszyklen zu verkürzen.", ru: "Что ж, поскольку мы все чаще формируем кросс-функциональные команды, эта методология помогла бы минимизировать потери от трений и сократить циклы разработки." },
        { speaker: "Frau Berger", de: "Das klingt nachvollziehbar. Bitte reichen Sie ein kurzes formelles Konzept ein, das den Return on Investment skizziert, dann lege ich es der Geschäftsführung vor.", ru: "Звучит логично. Пожалуйста, представьте краткую формальную концепцию, описывающую окупаемость инвестиций, и я передам ее руководству." }
      ]
    },
    {
      level: "Сложный",
      title: "Widerstand bei der Umschulung",
      desc: "Менеджер убеждает сотрудника в необходимости переквалификации в связи с автоматизацией.",
      lines: [
        { speaker: "Direktorin", de: "Herr Müller, die Implementierung der neuen KI-Software im vierten Quartal wird unsere internen Abläufe drastisch verändern. Ihre Abteilung ist davon stark betroffen.", ru: "Господин Мюллер, внедрение нового программного обеспечения с ИИ в четвертом квартале кардинально изменит наши внутренние процессы. Вашему отделу это сильно коснется." },
        { speaker: "Herr Müller", de: "Ich habe die Memos gelesen. Ganz ehrlich, viele im Team befürchten, wegrationalisiert zu werden. Mein Wissen aus 15 Jahren Betriebszugehörigkeit scheint plötzlich nichts mehr wert zu sein.", ru: "Я читал меморандумы. Честно говоря, многие в команде боятся, что их сократят из соображений экономии. Мои знания за 15 лет работы в компании, кажется, вдруг перестали что-либо стоить." },
        { speaker: "Direktorin", de: "Ich verstehe Ihre Vorbehalte vollkommen. Es geht hier aber nicht um eine Abwertung Ihrer Erfahrung, sondern um einen Paradigmenwechsel. Wir wollen Sie nicht ersetzen, wir wollen Sie umschulen.", ru: "Я полностью понимаю ваши опасения. Но речь здесь идет не об обесценивании вашего опыта, а о смене парадигмы. Мы не хотим вас заменять, мы хотим вас переобучить." },
        { speaker: "Herr Müller", de: "Das bedeutet monatelange Schulungen und völliges Neuland für Mitarbeiter, die kurz vor der Rente stehen. Ob die Lernkurve da nicht zu steil ist?", ru: "Это означает многомесячное обучение и совершенно неизведанную территорию для сотрудников, которым скоро на пенсию. Не будет ли кривая обучения слишком крутой?" },
        { speaker: "Direktorin", de: "Es wird anspruchsvoll, unbestritten. Aber die Alternative – nämlich an obsoleten Strukturen festzuhalten – würde unsere Wettbewerbsfähigkeit ernsthaft gefährden. Wir müssen als Team eine gewisse Resilienz gegenüber dem Wandel entwickeln.", ru: "Это будет сложно, бесспорно. Но альтернатива – а именно держаться за устаревшие структуры – серьезно поставит под угрозу нашу конкурентоспособность. Мы должны как команда развить определенную жизнестойкость по отношению к переменам." }
      ]
    }
  ];
  var quizData = [
    {
      question: "Was bedeutet der Begriff 'Halbwertszeit des Wissens' im Kontext des Textes?",
      options: [
        "Wissen, das nur halb so wichtig ist wie früher.",
        "Die Zeitspanne, in der die Hälfte des Fachwissens veraltet ist.",
        "Ein Arbeitsmodell, bei dem man nur halbtags lernt.",
        "Die Zeit, die man braucht, um ein Studium abzuschließen."
      ],
      correctAnswer: 1,
      explanation: "Правильный ответ указывает на то, что профессиональные знания имеют 'срок годности'. 'Halbwertszeit' (период полураспада) метафорически используется для обозначения времени, за которое половина актуальных знаний становится устаревшей (veraltet) из-за прогресса."
    },
    {
      question: "Welches Synonym passt am besten zu 'sich neue Fähigkeiten aneignen'?",
      options: [
        "Fähigkeiten verlernen",
        "Fähigkeiten vortäuschen",
        "Kompetenzen erwerben",
        "Sich umorientieren"
      ],
      correctAnswer: 2,
      explanation: "Глагол 'sich aneignen' (осваивать, присваивать) в контексте обучения означает то же самое, что и 'erwerben' (приобретать). Оба слова часто используются с существительными 'Fähigkeiten', 'Wissen', 'Kompetenzen'."
    },
    {
      question: "Ergänzen Sie den Satz logisch: 'Ohne ständige Weiterbildung ist es heutzutage fast unmöglich, sich auf dem Arbeitsmarkt zu ___.'",
      options: [
        "behaupten",
        "kündigen",
        "verzweifeln",
        "begeistern"
      ],
      correctAnswer: 0,
      explanation: "Выражение 'sich auf dem Markt behaupten' переводится как 'утвердиться/закрепиться/выстоять на рынке'. Без постоянного обучения выдержать конкуренцию невозможно."
    },
    {
      question: "Wie lässt sich die 'Holschuld' (im 4. Absatz des Textes) des Individuums am besten erklären?",
      options: [
        "Der Arbeitgeber muss dem Mitarbeiter das Wissen bringen.",
        "Der Mitarbeiter ist selbst in der Pflicht, sich aktiv um sein Wissen zu bemühen.",
        "Mitarbeiter haben finanzielle Schulden bei der Firma für Kurse.",
        "Das Individuum muss warten, bis es geschult wird."
      ],
      correctAnswer: 1,
      explanation: "Юридический термин 'Holschuld' (долг, подлежащий взысканию по месту нахождения должника) здесь используется метафорически: знания не принесут вам на блюдечке (Bringschuld), вы сами обязаны пойти и 'забрать' их, проявив инициативу."
    },
    {
      question: "Welcher Satz drückt eine Bedingung auf C1-Niveau aus?",
      options: [
        "Wenn du nicht lernst, wirst du entlassen.",
        "Sollte man sich nicht kontinuierlich fortbilden, droht der Verlust der Wettbewerbsfähigkeit.",
        "Weil man lernen muss, behält man den Job.",
        "Lernen ist wichtig für die Karriere."
      ],
      correctAnswer: 1,
      explanation: "Конструкция с глаголом 'sollen' на первом месте ('Sollte man...') – это продвинутый (B2-C1) и элегантный способ выразить условное придаточное предложение (Bedingungssatz) без союза 'wenn'."
    },
    {
      question: "Was impliziert der Ausdruck 'über den Tellerrand schauen'?",
      options: [
        "Bessere Essgewohnheiten bei der Arbeit.",
        "Sich ausschließlich auf das eigene Fachgebiet konzentrieren.",
        "Begrenzungen ignorieren und interdisziplinär/weiter denken.",
        "Vorsichtig bei neuen Entscheidungen sein."
      ],
      correctAnswer: 2,
      explanation: "Эта классическая идиома (буквально: смотреть за край тарелки) означает мыслить шире, выходить за рамки узкой специализации, интересоваться смежными областями."
    }
  ];
  var chatCharacters = [
    {
      id: "hr",
      name: "Dr. Weber",
      role: "Personalleiter (HR Director)",
      formality: "Sie",
      description: "Строгий, ориентирован на результат и ROI. Требует аргументов.",
      avatar: "👔",
      systemPrompt: "Du bist Dr. Weber, ein strenger, aber fairer Personalleiter (HR Director). Du siezt den Gesprächspartner. Das Thema ist 'Lebenslanges Lernen'. Du forderst klare Argumente, warum Weiterbildung für das Unternehmen profitabel ist. Antworte auf Deutsch auf Niveau B2-C1. Fass dich relativ kurz, professionell und etwas kühl."
    },
    {
      id: "coach",
      name: "Lukas",
      role: "Agiler Karriere-Coach",
      formality: "du",
      description: "Мотивирующий, дружелюбный. Помогает найти скрытый потенциал.",
      avatar: "☕",
      systemPrompt: "Du bist Lukas, ein moderner, agiler Karriere-Coach. Du duzt den Gesprächspartner. Das Thema ist 'Lebenslanges Lernen'. Du bist extrem motivierend, stellst offene Fragen und willst herausfinden, was die Person wirklich antreibt. Antworte auf Deutsch auf Niveau B2-C1. Sei empathisch und enthusiastisch."
    },
    {
      id: "skeptic",
      name: "Frau Schmidt",
      role: "Erfahrene Mitarbeiterin",
      formality: "Sie",
      description: "Скептик. Работает 20 лет, не понимает, зачем ей учить ИИ и новые программы.",
      avatar: "👓",
      systemPrompt: "Du bist Frau Schmidt, eine erfahrene Mitarbeiterin kurz vor der Rente. Du siezt den Gesprächspartner. Das Thema ist 'Lebenslanges Lernen'. Du bist skeptisch gegenüber neuen Technologien (wie KI) und ständigen Veränderungen. Du fühlst dich oft überfordert und fragst nach dem 'Warum'. Antworte auf Deutsch auf Niveau B2-C1. Sei defensiv, aber lass dich durch sehr gute Argumente (vielleicht) leicht umstimmen."
    }
  ];
  var Activity = TrendingUp;
  var Eye = BookOpen;
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImageUrl, setHeroImageUrl] = (0, import_react4.useState)(null);
    const [isGeneratingHero, setIsGeneratingHero] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        setIsGeneratingHero(true);
        try {
          const payload = {
            instances: { prompt: "A surreal Pixar style 3d illustration representing lifelong learning, continuous education, floating books, glowing mind, modern workplace, New York Times color palette with sepia, black, white, and subtle deep red accents, high quality, highly detailed" },
            parameters: { sampleCount: 1 }
          };
          const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            }
          );
          if (response.predictions && response.predictions[0]) {
            setHeroImageUrl(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Failed to fetch hero image:", error);
        } finally {
          setIsGeneratingHero(false);
        }
      };
      fetchHeroImage();
    }, []);
    const playAudio = async (text, voice = "Aoede", setIsPlaying) => {
      if (setIsPlaying) setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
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
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
          const wavBlob = pcmToWav(bytes.buffer, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          audio.onended = () => {
            if (setIsPlaying) setIsPlaying(false);
            URL.revokeObjectURL(audioUrl);
          };
          await audio.play();
        }
      } catch (error) {
        console.error("TTS Error:", error);
        if (setIsPlaying) setIsPlaying(false);
      }
    };
    const tabs = [
      { id: "vocabulary", icon: BookOpen, label: "Словарь" },
      { id: "reading", icon: FileTextIcon, label: "Чтение" },
      { id: "dialogs", icon: MessageSquare, label: "Диалоги" },
      { id: "quiz", icon: ListChecks, label: "Тест" },
      { id: "chat", icon: Bot, label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-stone-300", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full overflow-hidden bg-stone-900 text-stone-50 pb-12 rounded-b-[3rem] shadow-2xl z-10", children: [
        heroImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 z-0 opacity-40 mix-blend-luminosity", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImageUrl, alt: "Lifelong Learning", className: "w-full h-full object-cover" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-stone-900/40 to-stone-900" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-8 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-sm tracking-widest uppercase", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }),
            "Уровень B2-C1"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 drop-shadow-lg", children: "Lebenslanges Lernen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed", children: "Непрерывное образование: необходимость учиться всю жизнь в условиях меняющегося рынка труда." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative z-10 flex flex-wrap justify-center gap-3 px-4 mt-8", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 font-medium ${activeTab === tab.id ? "bg-white text-stone-900 shadow-xl scale-105" : "bg-white/10 text-stone-300 hover:bg-white/20 backdrop-blur-md border border-white/10"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 20 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: tab.label })
            ]
          },
          tab.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playAudio }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playAudio })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-8 text-center text-stone-500 text-sm mt-12 border-t border-stone-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  }
  function FileTextIcon({ size }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Book, { size });
  }
  function VocabularySection({ playAudio }) {
    const [expandedCard, setExpandedCard] = (0, import_react4.useState)(null);
    const renderCards = (items, type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: items.map((item, index) => {
      const isExpanded = expandedCard === `${type}-${index}`;
      const Icon2 = item.icon || ChevronDown;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `bg-white rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer ${isExpanded ? "ring-2 ring-stone-900" : ""}`,
          onClick: () => setExpandedCard(isExpanded ? null : `${type}-${index}`),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-600 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-serif text-xl font-semibold text-stone-900", children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-stone-500 font-mono mt-1", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: item.de, playAudio, onClick: (e) => e.stopPropagation() }),
                isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 20, className: "text-stone-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20, className: "text-stone-400" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-500 ease-in-out bg-stone-50 ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 border-t border-stone-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-red-800 uppercase tracking-wider mb-3", children: "Перевод" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-700 mb-4", children: item.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-stone-800 uppercase tracking-wider mb-3", children: "Пример (B2-C1)" }),
              item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-3 last:mb-0 relative group", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 items-start bg-white p-4 rounded-2xl border border-stone-200", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: ex.de, playAudio, className: "mt-1 shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-900 font-serif leading-relaxed", children: ex.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 text-sm mt-2", children: ex.ru })
                ] })
              ] }) }, i))
            ] }) })
          ]
        },
        index
      );
    }) });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-serif font-bold mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "text-red-700" }),
          "Продвинутая лексика (20 слов)"
        ] }),
        renderCards(vocabularyData.words, "word")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-serif font-bold mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "text-blue-700" }),
          "Ключевые фразы и идиомы (15 фраз)"
        ] }),
        renderCards(vocabularyData.phrases, "phrase")
      ] })
    ] });
  }
  function ReadingSection({ playAudio }) {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const [isPlayingAll, setIsPlayingAll] = (0, import_react4.useState)(false);
    const fullText = readingData.paragraphs.map((p) => p.map((s) => s.de).join(" ")).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-serif font-bold", children: readingData.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playAudio(fullText, "Aoede", setIsPlayingAll),
            disabled: isPlayingAll,
            className: "flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-full hover:bg-stone-800 transition shadow-lg disabled:opacity-50",
            children: [
              isPlayingAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }),
              "Озвучить статью"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-stone-100 text-lg leading-relaxed font-serif text-stone-800 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-2 h-full bg-red-700 rounded-l-[2rem] opacity-20" }),
        readingData.paragraphs.map((para, pIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 last:mb-0 indent-8", children: para.map((sentence, sIndex) => {
          const id = `${pIndex}-${sIndex}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : id),
              className: `cursor-pointer transition-colors duration-200 rounded px-1 ${isActive ? "bg-red-100 text-red-900" : "hover:bg-stone-100"}`,
              children: [
                sentence.de,
                " "
              ]
            },
            sIndex
          );
        }) }, pIndex))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 transition-all duration-500 z-50 ${activeSentence ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-900 text-white p-6 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/10 flex gap-4 items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/20 p-2 rounded-full shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 24, className: "text-stone-100" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-stone-400 mb-1 uppercase tracking-wider", children: "Профессиональный перевод" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg leading-snug", children: activeSentence && (() => {
            const [p, s] = activeSentence.split("-");
            return readingData.paragraphs[p][s].ru;
          })() })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setActiveSentence(null), className: "ml-auto text-stone-400 hover:text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 24 }) })
      ] }) })
    ] });
  }
  function DialogsSection({ playAudio }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto space-y-12", children: dialogsData.map((dialog, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[2rem] border border-stone-200 shadow-lg overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-100 px-8 py-6 border-b border-stone-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-stone-900 text-white text-xs uppercase tracking-widest rounded-full", children: dialog.level }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif font-bold text-stone-900", children: dialog.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 mt-1", children: dialog.desc })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 space-y-6", children: dialog.lines.map((line, lIndex) => {
        const isEven = lIndex % 2 === 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isEven ? "items-start" : "items-end"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-stone-400 uppercase tracking-wider mb-1 px-2", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex items-end gap-3 ${isEven ? "flex-row" : "flex-row-reverse"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl relative group ${isEven ? "bg-stone-50 rounded-tl-none border border-stone-200" : "bg-red-50 text-red-900 rounded-tr-none border border-red-100"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-serif text-lg mb-2", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-70 border-t border-current pt-2 mt-2", children: line.ru })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: line.de, playAudio, className: "mb-2" })
          ] })
        ] }, lIndex);
      }) })
    ] }, index)) }) });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAns, setSelectedAns] = (0, import_react4.useState)(null);
    const [isSubmitted, setIsSubmitted] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (index) => {
      if (!isSubmitted) setSelectedAns(index);
    };
    const handleSubmit = () => {
      if (selectedAns === null) return;
      setIsSubmitted(true);
      if (selectedAns === quizData[currentQ].correctAnswer) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      if (currentQ < quizData.length - 1) {
        setCurrentQ((q2) => q2 + 1);
        setSelectedAns(null);
        setIsSubmitted(false);
      } else {
        setShowResults(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelectedAns(null);
      setIsSubmitted(false);
      setScore(0);
      setShowResults(false);
    };
    if (showResults) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto text-center bg-white p-12 rounded-[3rem] shadow-xl border border-stone-100 animate-in zoom-in-95 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 80, className: "mx-auto text-stone-900 mb-6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-serif font-bold mb-4", children: "Результаты теста" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl mb-8", children: [
          "Вы набрали ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-red-700", children: score }),
          " из ",
          quizData.length,
          " баллов."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-stone-100 h-4 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-stone-900 h-full transition-all duration-1000", style: { width: `${score / quizData.length * 100}%` } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: resetQuiz, className: "bg-stone-900 text-white px-8 py-4 rounded-full font-bold hover:bg-stone-800 transition flex items-center gap-2 mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
          " Пройти заново"
        ] })
      ] });
    }
    const q = quizData[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-in fade-in duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 flex justify-between items-center text-stone-500 font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: quizData.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-2 rounded-full ${i === currentQ ? "bg-stone-900" : i < currentQ ? "bg-stone-300" : "bg-stone-200"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[2rem] shadow-lg border border-stone-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif font-bold text-stone-900 mb-8 leading-snug", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mb-8", children: q.options.map((opt, i) => {
          let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 font-medium text-lg ";
          if (!isSubmitted) {
            btnClass += selectedAns === i ? "border-stone-900 bg-stone-50" : "border-stone-100 bg-white hover:border-stone-300 hover:bg-stone-50";
          } else {
            if (i === q.correctAnswer) {
              btnClass += "border-green-500 bg-green-50 text-green-900";
            } else if (i === selectedAns) {
              btnClass += "border-red-500 bg-red-50 text-red-900";
            } else {
              btnClass += "border-stone-100 bg-white opacity-50";
            }
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handleSelect(i), disabled: isSubmitted, className: btnClass, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
            isSubmitted && i === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-500" }),
            isSubmitted && i === selectedAns && i !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
          ] }) }, i);
        }) }),
        !isSubmitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSubmit,
            disabled: selectedAns === null,
            className: "w-full bg-stone-900 text-white p-4 rounded-xl font-bold hover:bg-stone-800 transition disabled:opacity-50 disabled:cursor-not-allowed",
            children: "Проверить ответ"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-top-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-6 rounded-2xl mb-6 ${selectedAns === q.correctAnswer ? "bg-green-100/50" : "bg-stone-100"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold mb-2 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }),
              " Объяснение (Методист):"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-700 leading-relaxed", children: q.explanation })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: nextQuestion, className: "w-full flex items-center justify-center gap-2 bg-stone-900 text-white p-4 rounded-xl font-bold hover:bg-stone-800 transition", children: [
            "Следующий вопрос ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 })
          ] })
        ] })
      ] })
    ] });
  }
  function ChatSection({ playAudio }) {
    const [selectedChar, setSelectedChar] = (0, import_react4.useState)(null);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);
    const startChat = (char) => {
      setSelectedChar(char);
      setMessages([
        { role: "model", text: `[System] Вы начали чат с персонажем: ${char.name} (${char.role}). Тема: Lebenslanges Lernen. Ожидаемый уровень: B2-C1. Обращение: ${char.formality}. Поздоровайтесь, чтобы начать.` }
      ]);
    };
    const sendMessage = async () => {
      if (!input.trim() || isLoading) return;
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText }];
      setMessages(newMessages);
      setIsLoading(true);
      try {
        const history = newMessages.filter((m) => !m.text.startsWith("[System]")).map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: { parts: [{ text: selectedChar.systemPrompt }] },
          contents: history
        };
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const aiText = response.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages((prev) => [...prev, { role: "model", text: aiText }]);
        } else {
          throw new Error("No text returned from AI");
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, es gab ein technisches Problem. Bitte versuchen Sie es erneut. (Ошибка соединения)" }]);
      } finally {
        setIsLoading(false);
      }
    };
    if (!selectedChar) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-in fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-serif font-bold mb-2 text-center", children: "Симулятор общения (Roleplay)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-stone-500 mb-10", children: 'Выберите собеседника для практики аргументации по теме "Непрерывное образование".' }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-3 gap-6", children: chatCharacters.map((char) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[2rem] border border-stone-200 shadow-lg text-center hover:-translate-y-2 transition-transform duration-300 cursor-pointer", onClick: () => startChat(char), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-6xl mb-4", children: char.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif font-bold text-stone-900", children: char.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-stone-500 mb-4", children: char.role }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-stone-600 mb-6 line-clamp-3", children: char.description }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "w-full py-3 rounded-xl bg-stone-100 text-stone-900 font-semibold hover:bg-stone-200 transition", children: "Выбрать" })
        ] }, char.id)) })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto h-[700px] flex flex-col bg-white rounded-[2rem] shadow-2xl border border-stone-200 overflow-hidden animate-in zoom-in-95", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-900 text-white p-4 px-6 flex items-center justify-between z-10 shadow-md", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl bg-white/10 w-12 h-12 flex items-center justify-center rounded-full", children: selectedChar.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-serif font-bold text-lg", children: selectedChar.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-stone-300 opacity-80", children: [
              selectedChar.role,
              " • Форма: ",
              selectedChar.formality
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setSelectedChar(null), className: "text-stone-400 hover:text-white transition", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 bg-stone-50 space-y-6", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] rounded-2xl p-4 shadow-sm relative group ${msg.role === "user" ? "bg-stone-900 text-white rounded-tr-none" : msg.text.startsWith("[System]") ? "bg-amber-50 text-amber-900 border border-amber-200 text-sm mx-auto text-center" : "bg-white border border-stone-200 rounded-tl-none"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `whitespace-pre-wrap ${msg.role !== "user" && !msg.text.startsWith("[System]") ? "font-serif text-lg leading-relaxed text-stone-800" : ""}`, children: msg.text }),
          msg.role === "model" && !msg.text.startsWith("[System]") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-12 top-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: msg.text, playAudio }) })
        ] }) }, idx)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-stone-200 rounded-2xl rounded-tl-none p-4 shadow-sm flex gap-2 items-center text-stone-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "печатает..." })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-stone-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-2 bg-stone-50 p-2 rounded-2xl border border-stone-200 focus-within:border-stone-900 focus-within:ring-1 focus-within:ring-stone-900 transition-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              },
              placeholder: "Schreiben Sie Ihre Antwort hier...",
              className: "w-full bg-transparent border-none focus:ring-0 resize-none p-3 max-h-32 min-h-[50px] outline-none",
              rows: 1
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: sendMessage,
              disabled: !input.trim() || isLoading,
              className: "bg-stone-900 text-white p-3 rounded-xl hover:bg-stone-800 transition disabled:opacity-50 shrink-0 mb-1 mr-1",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-center text-stone-400 mt-3", children: 'Общайтесь на немецком (B2-C1). Используйте аргументы из раздела "Словарь".' })
      ] })
    ] });
  }
  function TTSButton({ text, playAudio, className = "", onClick }) {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const handlePlay = (e) => {
      if (onClick) onClick(e);
      if (!isPlaying) {
        playAudio(text, "Aoede", setIsPlaying);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isPlaying,
        className: `p-2 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900 transition-colors disabled:opacity-50 ${className}`,
        title: "Прослушать",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
      }
    );
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
