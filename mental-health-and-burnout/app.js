/* mental-health-and-burnout */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery-exclamation-point.mjs
  var __iconData2 = {
    name: "battery-exclamation-point",
    size: 24,
    node: [
      ["path", { d: "M10 16h.01", key: "1bzywj" }],
      ["path", { d: "M10 8v4", key: "uo1tl8" }],
      ["path", { d: "M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2", key: "1m83kb" }],
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["path", { d: "M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", key: "h8lgfh" }]
    ],
    aliases: ["battery-warning"]
  };
  __iconData2.node;
  var BatteryExclamationPoint = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Bot = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Brain = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Building = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData7 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData7.node;
  var ChevronDown = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData8 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData8.node;
  var ChevronUp = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData9 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData9.node;
  var CircleCheckBig = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData11 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData11.node;
  var CircleX = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData12 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData12.node;
  var Clock = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Coffee = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
  var __iconData14 = {
    name: "eye-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
          key: "sschsj"
        }
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a"
        }
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData14.node;
  var EyeOff = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var FileText = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var HeartPulse = createLucideIcon(__iconData17);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Play = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData21 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData21.node;
  var RefreshCw = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData22 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData22.node;
  var Search = createLucideIcon(__iconData22);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var ShieldCheck = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Stethoscope = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-down.mjs
  var __iconData26 = {
    name: "trending-down",
    size: 24,
    node: [
      ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
      ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
    ]
  };
  __iconData26.node;
  var TrendingDown = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData27 = {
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
  __iconData27.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-x.mjs
  var __iconData28 = {
    name: "user-x",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
      ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
      ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
    ]
  };
  __iconData28.node;
  var UserX = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData29 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData29.node;
  var User = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData30 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData30.node;
  var Users = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData31 = {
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
  __iconData31.node;
  var Volume2 = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap-off.mjs
  var __iconData32 = {
    name: "zap-off",
    size: 24,
    node: [
      [
        "path",
        { d: "M10.768 5.111 13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625", key: "10b9hf" }
      ],
      ["path", { d: "m18.889 13.232.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844", key: "503ovs" }],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }],
      [
        "path",
        {
          d: "m7.94 7.94-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5",
          key: "1x7gkn"
        }
      ]
    ]
  };
  __iconData32.node;
  var ZapOff = createLucideIcon(__iconData32);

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
        return await response.json();
      } catch (e) {
        console.error(`Attempt ${i + 1} failed:`, e);
        if (i === maxRetries - 1) throw e;
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength ?? pcmData.length;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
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
    const pcmView = new Uint8Array(pcmData);
    for (let i = 0; i < pcmData.byteLength; i++) {
      view.setUint8(44 + i, pcmView[i]);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var generateTTS = async (text, voiceName = "Kore") => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
      },
      model: "gemini-2.5-flash-preview-tts"
    };
    const data = await fetchWithRetry(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data received");
    const binaryString = atob(base64Audio);
    const pcmData = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      pcmData[i] = binaryString.charCodeAt(i);
    }
    const wavBlob = pcmToWav(pcmData.buffer, 24e3);
    return URL.createObjectURL(wavBlob);
  };
  var VOCABULARY = [
    { word: "die Erschöpfung", tr: "[ɛɐ̯ˈʃœpfʊŋ]", ru: "истощение, переутомление", icon: BatteryExclamationPoint, examples: [{ de: "Die anhaltende emotionale Erschöpfung ist ein Kernsymptom des Burnout-Syndroms.", ru: "Продолжительное эмоциональное истощение является ключевым симптомом синдрома выгорания." }] },
    { word: "der Leistungsdruck", tr: "[ˈlaɪ̯stʊŋsˌdʁʊk]", ru: "давление, направленное на достижение результатов", icon: TrendingDown, examples: [{ de: "Viele Arbeitnehmer zerbrechen an dem enormen Leistungsdruck unserer modernen Gesellschaft.", ru: "Многие работники ломаются под огромным давлением высоких требований нашего современного общества." }] },
    { word: "die Überforderung", tr: "[ˌyːbɐˈfɔʁdəʁʊŋ]", ru: "перенапряжение, чрезмерная нагрузка", icon: TriangleExclamationPoint, examples: [{ de: "Eine chronische Überforderung am Arbeitsplatz führt unweigerlich zu gesundheitlichen Problemen.", ru: "Хроническая чрезмерная нагрузка на рабочем месте неминуемо ведет к проблемам со здоровьем." }] },
    { word: "die Resilienz", tr: "[ʁeziˈli̯ɛnt͡s]", ru: "устойчивость, жизнестойкость", icon: ShieldCheck, examples: [{ de: "Psychologische Resilienz hilft Individuen, Krisen ohne anhaltende psychische Schäden zu überstehen.", ru: "Психологическая устойчивость помогает людям переживать кризисы без длительного психологического ущерба." }] },
    { word: "die Prävention", tr: "[pʁɛvɛnˈt͡si̯oːn]", ru: "профилактика, предотвращение", icon: Search, examples: [{ de: "Betriebliche Gesundheitsförderung und gezielte Prävention sollten in jedem Unternehmen Priorität haben.", ru: "Стимулирование здоровья на предприятии и целенаправленная профилактика должны быть приоритетом в каждой компании." }] },
    { word: "das Frühwarnsystem", tr: "[ˈfʁyːvaʁnˌzʏsteːm]", ru: "система раннего предупреждения", icon: Activity, examples: [{ de: "Jeder Mensch sollte ein eigenes inneres Frühwarnsystem entwickeln, um Stresssymptome rechtzeitig zu erkennen.", ru: "Каждый человек должен развить собственную внутреннюю систему раннего предупреждения, чтобы вовремя распознавать симптомы стресса." }] },
    { word: "die Work-Life-Balance", tr: "[wœːk laɪ̯f ˈbæl.əns]", ru: "баланс между работой и личной жизнью", icon: Coffee, examples: [{ de: "Eine ausgewogene Work-Life-Balance ist essenziell, um langfristig produktiv und gesund zu bleiben.", ru: "Сбалансированное соотношение работы и личной жизни имеет важное значение для сохранения продуктивности и здоровья в долгосрочной перспективе." }] },
    { word: "die Entfremdung", tr: "[ɛntˈfʁɛmdʊŋ]", ru: "отчуждение", icon: UserX, examples: [{ de: "Ein weiteres Stadium des Burnouts ist die zunehmende Entfremdung von Kollegen und der eigenen Arbeit.", ru: "Еще одной стадией выгорания является растущее отчуждение от коллег и собственной работы." }] },
    { word: "das Symptom", tr: "[zʏmpˈtoːm]", ru: "симптом", icon: HeartPulse, examples: [{ de: "Schlafstörungen und Konzentrationsschwäche sind häufige psychosomatische Symptome.", ru: "Нарушения сна и плохая концентрация внимания являются частыми психосоматическими симптомами." }] },
    { word: "die Therapie", tr: "[teʁaˈpiː]", ru: "терапия, лечение", icon: Stethoscope, examples: [{ de: "Eine kognitive Verhaltenstherapie kann helfen, dysfunktionale Denkmuster aufzubrechen.", ru: "Когнитивно-поведенческая терапия может помочь разрушить дисфункциональные модели мышления." }] },
    { word: "die Achtsamkeit", tr: "[ˈaxtzaːmkaɪ̯t]", ru: "осознанность, внимательность", icon: EyeOff, examples: [{ de: "Achtsamkeitstraining ist eine bewährte Methode zur Stressreduktion im Alltag.", ru: "Тренировка осознанности – это проверенный метод снижения стресса в повседневной жизни." }] },
    { word: "die Genesung", tr: "[ɡəˈneːzʊŋ]", ru: "выздоровление", icon: FaceSlightlySmiling, examples: [{ de: "Die Genesung nach einem schweren Burnout kann Monate oder sogar Jahre in Anspruch nehmen.", ru: "Выздоровление после тяжелого выгорания может занять месяцы или даже годы." }] },
    { word: "die Stigmatisierung", tr: "[stɪɡmatiˈziːʁʊŋ]", ru: "стигматизация, клеймение", icon: CircleX, examples: [{ de: "Leider ist die gesellschaftliche Stigmatisierung psychischer Erkrankungen immer noch ein großes Problem.", ru: "К сожалению, социальная стигматизация психических заболеваний все еще остается большой проблемой." }] },
    { word: "die Leistungsgesellschaft", tr: "[ˈlaɪ̯stʊŋsɡəˌzɛlʃaft]", ru: "общество достижений", icon: Users, examples: [{ de: "In einer wettbewerbsorientierten Leistungsgesellschaft wird Schwäche oft nicht toleriert.", ru: "В конкурентном обществе достижений слабость часто не терпится." }] },
    { word: "das Arbeitsumfeld", tr: "[ˈaʁbaɪ̯tsˌʔʊmfɛlt]", ru: "рабочая среда", icon: Building, examples: [{ de: "Ein toxisches Arbeitsumfeld trägt maßgeblich zur Entwicklung von Depressionen bei.", ru: "Токсичная рабочая среда вносит значительный вклад в развитие депрессий." }] },
    { word: "die Reizüberflutung", tr: "[ˈʁaɪ̯t͡sʔyːbɐˌfluːtʊŋ]", ru: "сенсорная перегрузка, избыток раздражителей", icon: ZapOff, examples: [{ de: "Ständige Erreichbarkeit führt unweigerlich zu einer massiven digitalen Reizüberflutung.", ru: "Постоянная доступность неминуемо ведет к массивной цифровой сенсорной перегрузке." }] },
    { word: "die Krankschreibung", tr: "[ˈkʁaŋkˌʃʁaɪ̯bʊŋ]", ru: "больничный лист", icon: FileText, examples: [{ de: "Bei akuter Erschöpfung ist eine mehrwöchige Krankschreibung oft unumgänglich.", ru: "При остром истощении больничный на несколько недель часто неизбежен." }] },
    { word: "der Präsentismus", tr: "[pʁɛzɛnˈtɪsmʊs]", ru: "презентеизм (выход на работу больным)", icon: Clock, examples: [{ de: "Präsentismus schadet Unternehmen langfristig mehr als krankheitsbedingte Fehlzeiten.", ru: "В долгосрочной перспективе презентеизм вредит компаниям больше, чем отсутствие по болезни." }] },
    { word: "die Selbstfürsorge", tr: "[ˈzɛlpstfyːɐ̯ˌzɔʁɡə]", ru: "забота о себе", icon: HeartPulse, examples: [{ de: "Selbstfürsorge sollte kein Luxus sein, sondern eine tägliche Notwendigkeit zur Erhaltung der mentalen Gesundheit.", ru: "Забота о себе должна быть не роскошью, а ежедневной необходимостью для сохранения психического здоровья." }] },
    { word: "die Eigenverantwortung", tr: "[ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ]", ru: "личная ответственность", icon: User, examples: [{ de: "Neben den Arbeitgebern steht auch jeder Einzelne in der Eigenverantwortung für sein Wohlbefinden.", ru: "Помимо работодателей, каждый человек также несет личную ответственность за свое благополучие." }] }
  ];
  var PHRASES = [
    { word: "an seine Grenzen stoßen", tr: "достичь своих пределов", ru: "достичь своих пределов", icon: TriangleExclamationPoint, examples: [{ de: "Wenn Mitarbeiter ständig an ihre Grenzen stoßen, muss die Arbeitsbelastung evaluiert werden.", ru: "Если сотрудники постоянно достигают своих пределов, необходимо оценить рабочую нагрузку." }] },
    { word: "die Reißleine ziehen", tr: "дернуть стоп-кран (принять экстренные меры)", ru: "принять экстренные меры", icon: ZapOff, examples: [{ de: "Bevor der Körper komplett kollabiert, muss man rechtzeitig die Reißleine ziehen.", ru: "Прежде чем организм полностью рухнет, нужно вовремя дернуть стоп-кран." }] },
    { word: "ständig unter Strom stehen", tr: "находиться под постоянным напряжением", ru: "находиться под постоянным напряжением", icon: Activity, examples: [{ de: "Wer ständig unter Strom steht, schüttet dauerhaft Stresshormone aus.", ru: "У того, кто находится под постоянным напряжением, постоянно вырабатываются гормоны стресса." }] },
    { word: "auf dem Zahnfleisch gehen", tr: "выбиться из сил / держаться на честном слове", ru: "выбиться из сил (идиома)", icon: BatteryExclamationPoint, examples: [{ de: "Nach dem Großprojekt gingen alle im Team sprichwörtlich auf dem Zahnfleisch.", ru: "После крупного проекта вся команда буквально выбилась из сил." }] },
    { word: "einen Gang zurückschalten", tr: "сбавить обороты", ru: "сбавить обороты / снизить темп", icon: TrendingDown, examples: [{ de: "Es erfordert Mut, in einer Leistungsgesellschaft bewusst einen Gang zurückzuschalten.", ru: "Требуется мужество, чтобы осознанно сбавить обороты в обществе, ориентированном на достижения." }] },
    { word: "sich ausgebrannt fühlen", tr: "чувствовать себя выгоревшим", ru: "чувствовать себя выгоревшим", icon: Brain, examples: [{ de: "Wenn man sich völlig ausgebrannt fühlt, reicht ein Wochenende zur Erholung nicht mehr aus.", ru: "Если человек чувствует себя полностью выгоревшим, одних выходных для восстановления уже недостаточно." }] },
    { word: "Warnsignale ignorieren", tr: "игнорировать тревожные сигналы", ru: "игнорировать тревожные сигналы", icon: EyeOff, examples: [{ de: "Es ist fatal, körperliche und psychische Warnsignale über einen längeren Zeitraum zu ignorieren.", ru: "Фатально игнорировать физические и психические тревожные сигналы в течение длительного периода времени." }] },
    { word: "professionelle Hilfe in Anspruch nehmen", tr: "обратиться за профессиональной помощью", ru: "обратиться за профессиональной помощью", icon: Stethoscope, examples: [{ de: "Sich einzugestehen, dass man professionelle Hilfe in Anspruch nehmen muss, ist der erste Schritt zur Besserung.", ru: "Признание того, что вам необходимо обратиться за профессиональной помощью, является первым шагом к выздоровлению." }] },
    { word: "Grenzen setzen", tr: "устанавливать границы", ru: "устанавливать границы", icon: ShieldCheck, examples: [{ de: "Lernen Sie, klar zu kommunizieren und Ihren Kollegen gegenüber rechtzeitig Grenzen zu setzen.", ru: "Учитесь четко общаться и вовремя устанавливать границы в отношениях с коллегами." }] },
    { word: "einem hohen Erwartungsdruck ausgesetzt sein", tr: "подвергаться высокому давлению ожиданий", ru: "подвергаться высокому давлению ожиданий", icon: Users, examples: [{ de: "Besonders junge Führungskräfte sind oft einem extrem hohen Erwartungsdruck ausgesetzt.", ru: "Особенно молодые руководители часто подвергаются чрезвычайно высокому давлению ожиданий." }] },
    { word: "die innere Kündigung vollziehen", tr: "совершить внутреннее увольнение (тихий уход)", ru: "тихий уход / внутреннее увольнение", icon: UserX, examples: [{ de: "Aus Frustration vollziehen viele Arbeitnehmer unbemerkt die innere Kündigung und machen nur noch Dienst nach Vorschrift.", ru: "Из-за разочарования многие работники незаметно совершают внутреннее увольнение и работают строго по инструкции." }] },
    { word: "den Akku wieder aufladen", tr: "снова зарядить батарейку", ru: "восстановить силы (зарядить батарейку)", icon: BatteryExclamationPoint, examples: [{ de: "Der Urlaub dient in erster Linie dazu, den mentalen Akku wieder aufzuladen.", ru: "Отпуск служит в первую очередь для того, чтобы восстановить ментальные силы." }] },
    { word: "aus dem Hamsterrad aussteigen", tr: "выйти из беличьего колеса", ru: "выйти из беличьего колеса", icon: RefreshCw, examples: [{ de: "Manchmal ist ein kompletter beruflicher Neuanfang nötig, um aus dem Hamsterrad auszusteigen.", ru: "Иногда необходим полный профессиональный перезапуск, чтобы выйти из беличьего колеса." }] },
    { word: "eine Auszeit nehmen", tr: "взять тайм-аут", ru: "взять перерыв / тайм-аут", icon: Clock, examples: [{ de: "Immer mehr Menschen nehmen sich ein Sabbatical, also eine bewusste Auszeit vom Berufsleben.", ru: "Все больше людей берут саббатикал, то есть осознанный перерыв в профессиональной жизни." }] },
    { word: "Symptome verharmlosen", tr: "преуменьшать симптомы", ru: "преуменьшать значение симптомов", icon: CircleX, examples: [{ de: "Es ist gefährlich, Schlafstörungen oder Herzrasen als normalen Alltagsstress zu verharmlosen.", ru: "Опасно преуменьшать значение нарушений сна или учащенного сердцебиения, списывая их на нормальный повседневный стресс." }] }
  ];
  var ARTICLE = [
    { de: "Das Burnout-Syndrom, einst als 'Managerkrankheit' belächelt, hat sich längst zu einer epidemischen Krise unserer modernen Leistungsgesellschaft ausgewachsen.", ru: "Синдром выгорания, над которым когда-то посмеивались как над “болезнью менеджеров”, уже давно перерос в эпидемический кризис нашего современного общества, ориентированного на достижения." },
    { de: "Experten warnen vor einer stetigen Zunahme psychischer Erkrankungen, die direkt auf veränderte Arbeitsbedingungen und die rasante Digitalisierung zurückzuführen sind.", ru: "Эксперты предупреждают о постоянном росте числа психических заболеваний, которые можно напрямую связать с изменившимися условиями труда и стремительной цифровизацией." },
    { de: "Die permanente Erreichbarkeit, angetrieben durch Smartphones und Home-Office-Kulturen, lässt die Grenzen zwischen Berufs- und Privatleben zusehends verschwimmen.", ru: "Постоянная доступность, стимулируемая смартфонами и культурой удаленной работы, приводит к тому, что границы между профессиональной и личной жизнью заметно стираются." },
    { de: "Dieses Phänomen führt dazu, dass notwendige Erholungsphasen drastisch verkürzt werden, was den Organismus in einen Zustand chronischer Alarmbereitschaft versetzt.", ru: "Этот феномен приводит к тому, что необходимые фазы восстановления резко сокращаются, что переводит организм в состояние хронической боевой готовности." },
    { de: "Betroffene durchlaufen in der Regel einen schleichenden Prozess: Anfänglicher Enthusiasmus weicht zunehmender Erschöpfung, gefolgt von Zynismus und letztlich dem Gefühl völliger innerer Leere.", ru: "Пострадавшие обычно проходят через постепенный процесс: первоначальный энтузиазм сменяется растущим истощением, за которым следуют цинизм и, в конечном итоге, чувство полной внутренней пустоты." },
    { de: "Zudem befeuert die Illusion, durch Optimierungstools immer produktiver werden zu können, eine toxische Erwartungshaltung an sich selbst.", ru: "Кроме того, иллюзия возможности стать еще более продуктивным с помощью инструментов оптимизации подпитывает токсичные ожидания от самого себя." },
    { de: "Es reicht längst nicht mehr aus, die Verantwortung für die mentale Gesundheit allein auf das Individuum abzuwälzen und ihm mehr 'Resilienz' oder 'Achtsamkeit' zu verordnen.", ru: "Уже давно недостаточно просто перекладывать ответственность за психическое здоровье исключительно на человека и предписывать ему больше 'устойчивости' или 'осознанности'." },
    { de: "Vielmehr sind strukturelle Veränderungen auf Unternehmensebene unabdingbar, um ein Arbeitsumfeld zu schaffen, das Leistung fördert, ohne die Gesundheit zu kompromittieren.", ru: "Напротив, структурные изменения на уровне компаний абсолютно необходимы для создания рабочей среды, которая способствует эффективности без ущерба для здоровья." },
    { de: "Die Entstigmatisierung von Erschöpfungsdepressionen ist ein entscheidender Schritt; solange Schwäche im Berufsalltag als Makel gilt, werden Mitarbeiter weiterhin ihre Symptome verbergen, bis der sprichwörtliche Zusammenbruch unvermeidlich ist.", ru: "Дестигматизация депрессий истощения является решающим шагом; пока слабость в профессиональной повседневности считается недостатком, сотрудники будут продолжать скрывать свои симптомы, пока пресловутый срыв не станет неизбежным." }
  ];
  var DIALOGS = [
    {
      title: "Basis: Eine kurze Nachfrage unter Kollegen",
      level: "B2",
      lines: [
        { speaker: "Jonas", de: "Sag mal, Lena, du siehst in letzter Zeit ziemlich mitgenommen aus. Alles in Ordnung bei dir?", ru: "Скажи-ка, Лена, ты в последнее время выглядишь довольно измотанной. У тебя все в порядке?" },
        { speaker: "Lena", de: "Ehrlich gesagt, nicht wirklich. Der neue Projektabschluss raubt mir den letzten Nerv. Ich schlafe kaum noch.", ru: "Честно говоря, не совсем. Завершение нового проекта выматывает мне все нервы. Я почти не сплю." },
        { speaker: "Jonas", de: "Du musst aufpassen, dass du nicht komplett ausbrennst. Hast du mal mit dem Chef über eine Verlängerung der Deadline gesprochen?", ru: "Тебе нужно быть осторожной, чтобы не выгореть полностью. Ты говорила с начальником о продлении дедлайна?" },
        { speaker: "Lena", de: "Nein, ich traue mich nicht. Ich will nicht als diejenige dastehen, die dem Druck nicht gewachsen ist.", ru: "Нет, я не решаюсь. Я не хочу выглядеть той, кто не справляется с давлением." }
      ]
    },
    {
      title: "Mittel: Gespräch mit der Personalabteilung",
      level: "B2-C1",
      lines: [
        { speaker: "Herr Weber (HR)", de: "Frau Schmidt, Sie haben um dieses Gespräch gebeten. Wie kann ich Ihnen behilflich sein?", ru: "Госпожа Шмидт, вы просили об этом разговоре. Чем я могу вам помочь?" },
        { speaker: "Frau Schmidt", de: "Herr Weber, ich muss gestehen, dass ich am Limit bin. Die ständige Mehrarbeit und die mangelnde Abgrenzung am Wochenende führen zu einer massiven Überforderung.", ru: "Господин Вебер, я должна признаться, что я на пределе. Постоянные переработки и отсутствие границ на выходных приводят к огромным перегрузкам." },
        { speaker: "Herr Weber (HR)", de: "Das besorgt mich. Wir möchten natürlich nicht, dass Sie krankheitsbedingt ausfallen. Haben Sie bereits konkrete Vorschläge, wie wir Sie entlasten könnten?", ru: "Это меня беспокоит. Мы, конечно, не хотим, чтобы вы выбыли из-за болезни. У вас уже есть конкретные предложения, как мы могли бы вас разгрузить?" },
        { speaker: "Frau Schmidt", de: "Ich würde gerne meine Stunden für die nächsten drei Monate auf 80 Prozent reduzieren, um wieder eine vernünftige Work-Life-Balance herzustellen.", ru: "Я бы хотела сократить свои часы до 80 процентов на следующие три месяца, чтобы восстановить разумный баланс между работой и личной жизнью." }
      ]
    },
    {
      title: "Komplex: Sitzung bei der Psychotherapeutin",
      level: "C1",
      lines: [
        { speaker: "Therapeutin", de: "Herr Berger, Sie schildern ein tiefes Gefühl der Entfremdung und chronischen Erschöpfung. Lassen Sie uns über Ihren inneren Antreiber sprechen. Warum fällt es Ihnen so schwer, Aufgaben abzugeben?", ru: "Господин Бергер, вы описываете глубокое чувство отчуждения и хронического истощения. Давайте поговорим о вашем внутреннем драйвере. Почему вам так трудно делегировать задачи?" },
        { speaker: "Herr Berger", de: "Ich habe stets verinnerlicht, dass mein Wert an meine Leistung gekoppelt ist. Wenn ich die Zügel aus der Hand gebe, befürchte ich einen Qualitätsverlust und somit einen Kontrollverlust.", ru: "Я всегда усваивал, что моя ценность привязана к моим достижениям. Если я выпущу вожжи из рук, я боюсь потери качества и, следовательно, потери контроля." },
        { speaker: "Therapeutin", de: "Dieser Perfektionismus ist ein klassischer Risikofaktor für das Burnout-Syndrom. Wir müssen erarbeiten, wie Sie Ihr Selbstwertgefühl von rein beruflichen Erfolgen abkoppeln können.", ru: "Этот перфекционизм является классическим фактором риска синдрома выгорания. Мы должны разработать способы отвязать вашу самооценку от чисто профессиональных успехов." },
        { speaker: "Herr Berger", de: "Das klingt plausibel, doch in der Praxis erscheint mir das wie ein unüberwindbares Hindernis. Wie schalte ich diesen tief verwurzelten Mechanismus ab, ohne das Gefühl zu haben, zu versagen?", ru: "Звучит правдоподобно, но на практике это кажется мне непреодолимым препятствием. Как мне отключить этот глубоко укоренившийся механизм, не чувствуя при этом, что я терплю неудачу?" }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Ergänzen Sie den Satz korrekt: 'Der Therapeut empfahl ihm, dass er unbedingt eine Auszeit ______.'",
      options: ["nimmt", "nehme", "nehmen würde", "genommen hat"],
      correct: 1,
      explanation: "Правильный ответ - 'nehme'. В косвенной речи (indirekte Rede) после глаголов рекомендации/требования на уровне B2-C1 предпочтительно использовать Konjunktiv I, чтобы показать дистанцирование от чужих слов."
    },
    {
      question: "Was bedeutet die Redewendung 'auf dem Zahnfleisch gehen' im Kontext von Burnout?",
      options: [
        "An Zahnschmerzen leiden, die durch Stress ausgelöst werden.",
        "Physisch und psychisch völlig erschöpft sein, kurz vor dem Zusammenbruch.",
        "Sich durchbeißen und alle Hindernisse aggressiv überwinden.",
        "Einen Termin beim Zahnarzt wegen psychosomatischer Beschwerden haben."
      ],
      correct: 1,
      explanation: "Идиома 'auf dem Zahnfleisch gehen' (букв. 'ходить на деснах') означает крайнюю степень истощения, когда человек 'держится на честном слове', выбился из сил."
    },
    {
      question: "Welche Präposition ist korrekt? 'Viele Arbeitnehmer leiden massiv ______ dem steigenden Leistungsdruck.'",
      options: ["an", "von", "unter", "über"],
      correct: 2,
      explanation: "Глагол 'leiden' имеет два управления: leiden AN (болеть какой-то болезнью, напр. an Krebs) и leiden UNTER (страдать от обстоятельств, условий, напр. unter Stress, unter Druck). Давление - это обстоятельство, поэтому 'unter'."
    },
    {
      question: "Transformieren Sie ins Passiv: 'Man muss Burnout-Symptome ernst nehmen.'",
      options: [
        "Burnout-Symptome müssen ernst genommen werden.",
        "Burnout-Symptome haben ernst genommen zu werden.",
        "Burnout-Symptome sind ernst genommen worden.",
        "Burnout-Symptome werden ernst genommen müssen."
      ],
      correct: 0,
      explanation: "Пассив с модальным глаголом образуется по схеме: Modalverb (в нужной форме) + Partizip II смыслового глагола + werden. 'müssen ... genommen werden'."
    },
    {
      question: "Welches Nomen-Verb-Gefüge passt am besten? 'Wer erste Warnsignale ignoriert, sollte dringend professionelle Hilfe _______.'",
      options: ["zur Verfügung stellen", "in Kauf nehmen", "in Anspruch nehmen", "unter Beweis stellen"],
      correct: 2,
      explanation: "'Hilfe in Anspruch nehmen' означает 'воспользоваться помощью / обратиться за помощью'. Это устойчивая конструкция (Nomen-Verb-Verbindung), характерная для формального и академического немецкого."
    },
    {
      question: "Setzen Sie das korrekte Relativpronomen ein: 'Die Entfremdung, ______ viele Betroffene klagen, ist schwer zu überwinden.'",
      options: ["die", "über die", "von der", "um die"],
      correct: 1,
      explanation: "Глагол 'klagen' (жаловаться) в данном контексте управляет предлогом 'über' + Akkusativ. Поскольку относительное местоимение заменяет 'Entfremdung', получается 'über die'."
    }
  ];
  var PERSONAS = [
    { id: "therapist", name: "Dr. Weber", role: "Psychotherapeut", formal: true, prompt: "Du bist Dr. Weber, ein erfahrener, empathischer aber analytischer Psychotherapeut (Sie-Form). Du diskutierst das Thema Burnout und mentale Gesundheit. Sprich auf Deutsch auf Niveau C1. Stelle tiefgründige, reflektierende Fragen. Halte deine Antworten kurz (max 3 Sätze)." },
    { id: "boss", name: "Herr Müller", role: "Abteilungsleiter", formal: true, prompt: 'Du bist Herr Müller, ein strenger und leistungsorientierter Abteilungsleiter (Sie-Form). Du hast wenig Verständnis für "Burnout" und denkst, die Leute müssen einfach belastbarer sein. Sprich auf Deutsch auf Niveau C1. Du bist etwas ungeduldig. Halte deine Antworten kurz (max 3 Sätze).' },
    { id: "colleague", name: "Anna", role: "Kollegin (selbst von Burnout betroffen)", formal: false, prompt: "Du bist Anna, eine Kollegin, die selbst vor einem Jahr ein schweres Burnout hatte (du-Form). Du bist verständnisvoll, freundlich und teilst deine Erfahrungen. Sprich auf Deutsch auf Niveau B2. Du warnst vor den Gefahren. Halte deine Antworten kurz (max 3 Sätze)." }
  ];
  function MentalHealthApp() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [audioState, setAudioState] = (0, import_react4.useState)({ url: null, isPlaying: false, loadingId: null });
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      const fetchHero = async () => {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: { prompt: "Pixar Surrealism style, a beautiful metaphor for mental health and overcoming burnout. A person holding a glowing warm light bulb in a dark cool-toned abstract mind space. Smooth 3D rendering, soft cinematic lighting, hopeful atmosphere, highly detailed, masterpieces, glassmorphism elements." },
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
          if (res.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${res.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Imagen failed", err);
        }
      };
      fetchHero();
    }, []);
    const playAudio = async (text, id, voice = "Kore") => {
      if (audioState.isPlaying && audioState.loadingId === id) {
        audioRef.current?.pause();
        setAudioState({ ...audioState, isPlaying: false, loadingId: null });
        return;
      }
      setAudioState({ ...audioState, loadingId: id, isPlaying: false });
      try {
        const url = await generateTTS(text, voice);
        if (audioRef.current) {
          audioRef.current.pause();
        }
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onended = () => setAudioState({ url: null, isPlaying: false, loadingId: null });
        audio.play();
        setAudioState({ url, isPlaying: true, loadingId: id });
      } catch (error) {
        console.error("TTS Error:", error);
        setAudioState({ ...audioState, loadingId: null });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f2f5] font-sans text-slate-800 antialiased selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative overflow-hidden bg-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out",
            style: {
              backgroundImage: heroImage ? `url(${heroImage})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: heroImage ? 0.8 : 0
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-blue-900/40 via-white/80 to-white backdrop-blur-[2px]" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative z-10 max-w-6xl mx-auto px-6 py-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl backdrop-blur-md bg-white/60 p-8 rounded-3xl border border-white/50 shadow-2xl shadow-blue-500/10 transition-all hover:bg-white/70", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-500 rounded-2xl text-white shadow-lg shadow-blue-500/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 32 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-blue-600 font-bold uppercase tracking-wider text-sm", children: "German B2-C1 Mastery" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight", children: [
            "Psychische Gesundheit ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "& Burnout-Syndrom" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-700 leading-relaxed", children: "Углубленный интерактивный курс для изучения продвинутой лексики (B2-C1) по теме психического здоровья, выгорания и баланса в современном обществе." })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-1 sm:space-x-8 overflow-x-auto no-scrollbar py-4", children: [
        { id: "vocab", icon: BookOpen, label: "Словарь" },
        { id: "reading", icon: FileText, label: "Чтение" },
        { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
        { id: "quiz", icon: CircleCheckBig, label: "Тест" },
        { id: "chat", icon: Bot, label: "Практика диалога" }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 font-medium ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105" : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
            tab.label
          ]
        },
        tab.id
      )) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-12 pb-32", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio, audioState }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playAudio, audioState }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio, audioState }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playAudio, audioState })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-slate-400 text-sm border-t border-slate-200 mt-12 bg-white/50 backdrop-blur-sm", children: "Сделано 2026 Stellas Language" })
    ] });
  }
  function VocabularySection({ playAudio, audioState }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Продвинутая лексика (B2-C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 max-w-2xl mx-auto", children: "Кликайте на карточки, чтобы изучить примеры использования в контексте, и слушайте правильное произношение." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm", children: "20" }),
        "Ключевые слова"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, playAudio, audioState, idPrefix: "w", idx }, `w-${idx}`)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm", children: "15" }),
        "Полезные фразы и идиомы"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, playAudio, audioState, idPrefix: "p", idx }, `p-${idx}`)) })
    ] });
  }
  function VocabCard({ item, playAudio, audioState, idPrefix, idx }) {
    const [expanded, setExpanded] = (0, import_react4.useState)(false);
    const mainAudioId = `${idPrefix}-main-${idx}`;
    const Icon2 = item.icon || BookOpen;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden ${expanded ? "ring-2 ring-blue-100" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 cursor-pointer flex items-start gap-4", onClick: () => setExpanded(!expanded), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-50 text-blue-500 rounded-xl shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-lg text-slate-800 leading-tight", children: item.word }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  playAudio(item.word, mainAudioId);
                },
                className: "p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors",
                children: audioState.loadingId === mainAudioId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-slate-400 mt-1", children: item.tr }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-600 mt-2", children: item.ru })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-300 pt-1", children: expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `grid transition-all duration-300 ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-5 pt-0 border-t border-slate-50 bg-slate-50/50", children: item.examples.map((ex, i) => {
        const exAudioId = `${idPrefix}-ex-${idx}-${i}`;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 first:mt-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playAudio(ex.de, exAudioId),
              className: "mt-0.5 shrink-0 p-1 text-blue-400 hover:text-blue-600 hover:bg-blue-100 rounded-full transition-colors",
              children: audioState.loadingId === exAudioId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm font-medium text-slate-800 leading-relaxed", children: [
              '"',
              ex.de,
              '"'
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-1 italic", children: ex.ru })
          ] })
        ] }) }, i);
      }) }) }) })
    ] });
  }
  function ReadingSection({ playAudio, audioState }) {
    const [selectedSentence, setSelectedSentence] = (0, import_react4.useState)(null);
    const fullTextAudioId = "reading-full";
    const fullTextDe = ARTICLE.map((p) => p.de).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Аутентичный текст" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Нажмите на любое предложение, чтобы увидеть профессиональный перевод." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playAudio(fullTextDe, fullTextAudioId, "Puck"),
            className: "flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95 whitespace-nowrap",
            children: [
              audioState.loadingId === fullTextAudioId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }),
              audioState.loadingId === fullTextAudioId ? "Генерация..." : "Слушать статью"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-5 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 100 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif font-bold text-slate-900 mb-6 pb-6 border-b border-slate-100", children: "Burnout-Syndrom in der modernen Leistungsgesellschaft" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 text-lg text-slate-700 leading-relaxed font-serif relative z-10", children: ARTICLE.map((sentence, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "span",
          {
            onClick: () => setSelectedSentence(idx === selectedSentence ? null : idx),
            className: `cursor-pointer transition-colors duration-200 inline ${selectedSentence === idx ? "bg-blue-100 text-blue-900 shadow-[0_0_0_4px_#dbeafe] rounded-sm" : "hover:bg-slate-50"}`,
            children: [
              sentence.de,
              " "
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 transition-all duration-300 transform ${selectedSentence !== null ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"}`, children: selectedSentence !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-600 text-white rounded-2xl p-6 shadow-lg shadow-blue-600/20 flex gap-4 items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-blue-500 rounded-xl shrink-0 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-blue-200 text-sm font-medium mb-1 uppercase tracking-wider", children: "Перевод" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg leading-relaxed", children: ARTICLE[selectedSentence].ru })
        ] })
      ] }) })
    ] });
  }
  function DialogsSection({ playAudio, audioState }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Практические диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Слушайте и разбирайте реальные жизненные ситуации разного уровня сложности." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 px-8 py-5 border-b border-slate-100 flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: dialog.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-blue-100 text-blue-700 text-sm font-bold rounded-full", children: dialog.level })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-8 space-y-6", children: dialog.lines.map((line, lIdx) => {
          const isFirstSpeaker = lIdx % 2 === 0;
          const audioId = `dialog-${dIdx}-${lIdx}`;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${isFirstSpeaker ? "" : "flex-row-reverse"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-lg ${isFirstSpeaker ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-600"}`, children: line.speaker.charAt(0) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col gap-2 max-w-[80%] ${isFirstSpeaker ? "items-start" : "items-end"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-slate-400", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `group relative p-4 rounded-2xl ${isFirstSpeaker ? "bg-white border border-slate-200 rounded-tl-sm" : "bg-blue-600 text-white rounded-tr-sm"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playAudio(line.de, audioId, isFirstSpeaker ? "Charon" : "Kore"),
                    className: `absolute -top-3 ${isFirstSpeaker ? "-right-3 bg-slate-100 text-slate-500 hover:bg-slate-200" : "-left-3 bg-blue-500 text-white hover:bg-blue-400"} p-1.5 rounded-full shadow-sm transition-transform hover:scale-110 opacity-0 group-hover:opacity-100`,
                    children: audioState.loadingId === audioId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-2 text-sm pt-2 border-t ${isFirstSpeaker ? "border-slate-100 text-slate-500" : "border-blue-500/50 text-blue-100"}`, children: line.ru })
              ] })
            ] })
          ] }, lIdx);
        }) })
      ] }, dIdx)) })
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)({});
    const handleSelect = (qIdx, oIdx) => {
      if (showResults[qIdx]) return;
      setAnswers({ ...answers, [qIdx]: oIdx });
      setShowResults({ ...showResults, [qIdx]: true });
    };
    const getScore = () => {
      let score = 0;
      QUIZ.forEach((q, i) => {
        if (answers[i] === q.correct) score++;
      });
      return score;
    };
    const isComplete = Object.keys(answers).length === QUIZ.length;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Проверка знаний" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Сложные вопросы на понимание лексики и грамматики уровня B2-C1." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: QUIZ.map((q, qIdx) => {
        const isAnswered = showResults[qIdx];
        const isCorrect = answers[qIdx] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-medium text-slate-800 mb-6 flex gap-3 items-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm", children: qIdx + 1 }),
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 pl-11", children: q.options.map((opt, oIdx) => {
            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium ";
            if (!isAnswered) {
              btnClass += "border-slate-100 hover:border-blue-300 hover:bg-blue-50 text-slate-700";
            } else {
              if (oIdx === q.correct) {
                btnClass += "border-green-500 bg-green-50 text-green-800";
              } else if (oIdx === answers[qIdx]) {
                btnClass += "border-red-400 bg-red-50 text-red-800";
              } else {
                btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-50";
              }
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(qIdx, oIdx),
                disabled: isAnswered,
                className: btnClass,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  isAnswered && oIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500", size: 20 }),
                  isAnswered && oIdx === answers[qIdx] && oIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500", size: 20 })
                ] })
              },
              oIdx
            );
          }) }),
          isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 pl-11 animate-in fade-in slide-in-from-top-2`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-800" : "bg-blue-50 border-blue-200 text-blue-800"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm leading-relaxed", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold mr-2", children: "Объяснение:" }),
            q.explanation
          ] }) }) })
        ] }, qIdx);
      }) }),
      isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 p-8 bg-slate-900 text-white rounded-3xl text-center shadow-2xl shadow-slate-900/20 animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-2", children: "Тест завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-300 text-lg mb-6", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-blue-400 text-2xl", children: [
            getScore(),
            " / ",
            QUIZ.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults({});
            },
            className: "bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold transition-colors",
            children: "Пройти заново"
          }
        )
      ] })
    ] });
  }
  function ChatSection({ playAudio, audioState }) {
    const [selectedPersona, setSelectedPersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([{ role: "model", text: "Guten Tag. Wie kann ich Ihnen heute weiterhelfen? Sprechen wir über Ihre Belastung im Alltag?", isInitial: true }]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const endOfMessagesRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{ role: "model", text: selectedPersona.id === "colleague" ? "Hey du! Wie gehts dir heute? Lass uns ein bisschen quatschen." : `Guten Tag. Ich bin ${selectedPersona.name}. Wie kann ich Ihnen bezüglich Ihrer Arbeitssituation helfen?`, isInitial: true }]);
    }, [selectedPersona]);
    (0, import_react4.useEffect)(() => {
      endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      const userMsg = input;
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
      setIsLoading(true);
      try {
        const history = messages.filter((m) => !m.isInitial).map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        history.push({ role: "user", parts: [{ text: userMsg }] });
        const payload = {
          systemInstruction: { parts: [{ text: selectedPersona.prompt }] },
          contents: history,
          generationConfig: { temperature: 0.7, maxOutputTokens: 150 }
        };
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
        const res = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const reply = res.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          setMessages((prev) => [...prev, { role: "model", text: reply }]);
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "[Systemfehler: Konnte keine Verbindung herstellen. Bitte versuchen Sie es später noch einmal.]" }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto flex flex-col md:flex-row gap-6 h-[800px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-80 flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 h-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 mb-6 text-lg", children: "Выбор собеседника" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setSelectedPersona(p),
            className: `w-full text-left p-4 rounded-2xl transition-all duration-300 flex gap-4 items-center border-2 ${selectedPersona.id === p.id ? "border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10" : "border-transparent hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-xl ${selectedPersona.id === p.id ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"}`, children: p.name.charAt(0) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `font-bold ${selectedPersona.id === p.id ? "text-blue-900" : "text-slate-800"}`, children: p.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500 mt-1", children: p.role }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-mono mt-1 text-slate-400 bg-white/50 inline-block px-2 py-0.5 rounded-full", children: p.formal ? "Формально (Sie)" : "Неформально (du)" })
              ] })
            ]
          },
          p.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 leading-relaxed", children: "Общайтесь на немецком языке. Реплики собеседника написаны заранее. Постарайтесь использовать изученную лексику по теме выгорания и стресса." }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col overflow-hidden relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 p-6 border-b border-slate-100 flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0", children: selectedPersona.name.charAt(0) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "font-bold text-slate-800 text-lg", children: selectedPersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm text-green-500 flex items-center gap-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500 inline-block" }),
              " Online"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50", children: [
          messages.map((m, i) => {
            const isBot = m.role === "model";
            const audioId = `chat-msg-${i}`;
            let voice = "Kore";
            if (selectedPersona.id === "boss") voice = "Charon";
            if (selectedPersona.id === "therapist") voice = "Puck";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isBot ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `group relative max-w-[80%] p-4 rounded-3xl shadow-sm ${isBot ? "bg-white border border-slate-200 rounded-tl-sm text-slate-800" : "bg-blue-600 text-white rounded-tr-sm"}`, children: [
              isBot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playAudio(m.text, audioId, voice),
                  className: "absolute -left-12 top-2 p-2 text-slate-400 hover:text-blue-600 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:scale-110",
                  children: audioState.loadingId === audioId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed text-[15px]", children: m.text })
            ] }) }, i);
          }),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 rounded-3xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-300 animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-300 animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-300 animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endOfMessagesRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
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
                placeholder: "Напишите ответ на немецком...",
                className: "w-full bg-slate-100 border-none rounded-3xl py-4 pl-6 pr-16 resize-none focus:ring-2 focus:ring-blue-500 outline-none text-slate-800 placeholder-slate-400",
                rows: 1,
                style: { minHeight: "56px", maxHeight: "120px" }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: !input.trim() || isLoading,
                className: "absolute right-2 p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-2 text-xs text-slate-400 font-mono", children: "Press Enter to send, Shift+Enter for new line" })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = MentalHealthApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
