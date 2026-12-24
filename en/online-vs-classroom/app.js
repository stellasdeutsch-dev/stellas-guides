/* online-vs-classroom */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery-low.mjs
  var __iconData = {
    name: "battery-low",
    size: 24,
    node: [
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["path", { d: "M6 14v-4", key: "14a6bd" }],
      ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
    ]
  };
  __iconData.node;
  var BatteryLow = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell.mjs
  var __iconData2 = {
    name: "bell",
    size: 24,
    node: [
      ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
      [
        "path",
        {
          d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
          key: "11g9vi"
        }
      ]
    ]
  };
  __iconData2.node;
  var Bell = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bus.mjs
  var __iconData5 = {
    name: "bus",
    size: 24,
    node: [
      ["path", { d: "M8 6v6", key: "18i7km" }],
      ["path", { d: "M15 6v6", key: "1sg6z9" }],
      ["path", { d: "M2 12h19.6", key: "de5uta" }],
      [
        "path",
        {
          d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",
          key: "1utrpm"
        }
      ],
      ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
      ["path", { d: "M9 18h5", key: "lrx6i" }],
      ["circle", { cx: "16", cy: "18", r: "2", key: "1v4tcr" }]
    ]
  };
  __iconData5.node;
  var Bus = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs
  var __iconData6 = {
    name: "calendar-clock",
    size: 24,
    node: [
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["path", { d: "M17 15.5v1.7l1 .625", key: "100ewj" }],
      [
        "path",
        { d: "M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935", key: "bb81qd" }
      ],
      ["path", { d: "M3 9h9.873", key: "7y8bi6" }],
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["circle", { cx: "17", cy: "17", r: "5", key: "1op1d2" }]
    ]
  };
  __iconData6.node;
  var CalendarClock = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData7 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData7.node;
  var ChevronDown = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData8 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData8.node;
  var ChevronRight = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData9 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData9.node;
  var ChevronUp = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clipboard-check.mjs
  var __iconData13 = {
    name: "clipboard-check",
    size: 24,
    node: [
      ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
      [
        "path",
        {
          d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
          key: "116196"
        }
      ],
      ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]
    ]
  };
  __iconData13.node;
  var ClipboardCheck = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData14 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData14.node;
  var Clock = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Coffee = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/combine.mjs
  var __iconData16 = {
    name: "combine",
    size: 24,
    node: [
      ["path", { d: "M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "1l7d7l" }],
      ["path", { d: "M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1", key: "9955pe" }],
      ["path", { d: "m7 15 3 3", key: "4hkfgk" }],
      ["path", { d: "m7 21 3-3H5a2 2 0 0 1-2-2v-2", key: "1xljwe" }],
      ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "1", key: "1cdgtw" }],
      ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "1", key: "zi3rio" }]
    ]
  };
  __iconData16.node;
  var Combine = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/compass.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Compass = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Eye = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/gauge.mjs
  var __iconData19 = {
    name: "gauge",
    size: 24,
    node: [
      ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
      ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
    ]
  };
  __iconData19.node;
  var Gauge = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var GraduationCap = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hand.mjs
  var __iconData21 = {
    name: "hand",
    size: 24,
    node: [
      ["path", { d: "M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2", key: "9oxfbm" }],
      ["path", { d: "M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2", key: "xd57qx" }],
      ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8", key: "1ej2ej" }],
      [
        "path",
        {
          d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
          key: "1s1gnw"
        }
      ]
    ]
  };
  __iconData21.node;
  var Hand = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/handshake.mjs
  var __iconData22 = {
    name: "handshake",
    size: 24,
    node: [
      ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
      [
        "path",
        {
          d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
          key: "9pr0kb"
        }
      ],
      ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
      ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
      ["path", { d: "M3 4h8", key: "1ep09j" }]
    ]
  };
  __iconData22.node;
  var Handshake = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/laptop.mjs
  var __iconData23 = {
    name: "laptop",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
          key: "1pdavp"
        }
      ],
      ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
    ]
  };
  __iconData23.node;
  var Laptop = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData24 = {
    name: "layers",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo"
        }
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc"
        }
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6"
        }
      ]
    ],
    aliases: ["layers-3"]
  };
  __iconData24.node;
  var Layers = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData25 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData25.node;
  var LoaderCircle = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var MapPin = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData27 = {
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
  __iconData27.node;
  var MessageSquare = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/messages-square.mjs
  var __iconData28 = {
    name: "messages-square",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
          key: "1n2ejm"
        }
      ],
      [
        "path",
        {
          d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1",
          key: "1qfcsi"
        }
      ]
    ]
  };
  __iconData28.node;
  var MessagesSquare = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/newspaper.mjs
  var __iconData29 = {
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
  __iconData29.node;
  var Newspaper = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/person-wheelchair-mobility.mjs
  var __iconData30 = {
    name: "person-wheelchair-mobility",
    size: 24,
    node: [
      ["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6", key: "2qq6rc" }],
      ["path", { d: "M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13", key: "7ev2qy" }],
      ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6", key: "10kmtu" }],
      [
        "path",
        {
          d: "m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5",
          key: "gw8268"
        }
      ],
      ["circle", { cx: "16", cy: "4", r: "1", fill: "currentColor", key: "1j6u0g" }]
    ],
    aliases: ["accessibility"]
  };
  __iconData30.node;
  var PersonWheelchairMobility = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData31 = {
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
  __iconData31.node;
  var Play = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/repeat.mjs
  var __iconData32 = {
    name: "repeat",
    size: 24,
    node: [
      ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
      ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
      ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
      ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
    ]
  };
  __iconData32.node;
  var Repeat = createLucideIcon(__iconData32);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/replace.mjs
  var __iconData33 = {
    name: "replace",
    size: 24,
    node: [
      ["path", { d: "M14 4a1 1 0 0 1 1-1", key: "dhj8ez" }],
      ["path", { d: "M15 10a1 1 0 0 1-1-1", key: "1mnyi5" }],
      ["path", { d: "M21 4a1 1 0 0 0-1-1", key: "sfs9ap" }],
      ["path", { d: "M21 9a1 1 0 0 1-1 1", key: "mp6qeo" }],
      ["path", { d: "m3 7 3 3 3-3", key: "x25e72" }],
      ["path", { d: "M6 10V5a2 2 0 0 1 2-2h2", key: "15xut4" }],
      ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1", key: "1bkyp8" }]
    ]
  };
  __iconData33.node;
  var Replace = createLucideIcon(__iconData33);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/reply.mjs
  var __iconData34 = {
    name: "reply",
    size: 24,
    node: [
      ["path", { d: "M20 18v-2a4 4 0 0 0-4-4H4", key: "5vmcpk" }],
      ["path", { d: "m9 17-5-5 5-5", key: "nvlc11" }]
    ]
  };
  __iconData34.node;
  var Reply = createLucideIcon(__iconData34);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData35 = {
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
  __iconData35.node;
  var Scale = createLucideIcon(__iconData35);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/school.mjs
  var __iconData36 = {
    name: "school",
    size: 24,
    node: [
      ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
      ["path", { d: "M18 4.933V21", key: "tjwmp4" }],
      ["path", { d: "m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6", key: "zywc2d" }],
      [
        "path",
        {
          d: "m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11",
          key: "1d4ql0"
        }
      ],
      ["path", { d: "M6 4.933V21", key: "1ufz1j" }],
      ["circle", { cx: "12", cy: "9", r: "2", key: "1092wv" }]
    ]
  };
  __iconData36.node;
  var School = createLucideIcon(__iconData36);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData37 = {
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
  __iconData37.node;
  var Send = createLucideIcon(__iconData37);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData38 = {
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
  __iconData38.node;
  var ShieldCheck = createLucideIcon(__iconData38);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/signpost.mjs
  var __iconData39 = {
    name: "signpost",
    size: 24,
    node: [
      ["path", { d: "M12 13v8", key: "1l5pq0" }],
      ["path", { d: "M12 3v3", key: "1n5kay" }],
      [
        "path",
        {
          d: "M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z",
          key: "1tm261"
        }
      ]
    ]
  };
  __iconData39.node;
  var Signpost = createLucideIcon(__iconData39);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData40 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData40.node;
  var Smartphone = createLucideIcon(__iconData40);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData41 = {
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
  __iconData41.node;
  var Sparkles = createLucideIcon(__iconData41);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData42 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData42.node;
  var Target = createLucideIcon(__iconData42);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-down.mjs
  var __iconData43 = {
    name: "trending-down",
    size: 24,
    node: [
      ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
      ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
    ]
  };
  __iconData43.node;
  var TrendingDown = createLucideIcon(__iconData43);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/unplug.mjs
  var __iconData44 = {
    name: "unplug",
    size: 24,
    node: [
      ["path", { d: "m19 5 3-3", key: "yk6iyv" }],
      ["path", { d: "m2 22 3-3", key: "19mgm9" }],
      [
        "path",
        { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z", key: "goz73y" }
      ],
      ["path", { d: "M7.5 13.5 10 11", key: "7xgeeb" }],
      ["path", { d: "M10.5 16.5 13 14", key: "10btkg" }],
      [
        "path",
        { d: "m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z", key: "1snsnr" }
      ]
    ]
  };
  __iconData44.node;
  var Unplug = createLucideIcon(__iconData44);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-minus.mjs
  var __iconData45 = {
    name: "user-minus",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
      ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
    ]
  };
  __iconData45.node;
  var UserMinus = createLucideIcon(__iconData45);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData46 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData46.node;
  var User = createLucideIcon(__iconData46);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData47 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData47.node;
  var Users = createLucideIcon(__iconData47);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/video.mjs
  var __iconData48 = {
    name: "video",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
          key: "ftymec"
        }
      ],
      ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
    ]
  };
  __iconData48.node;
  var Video = createLucideIcon(__iconData48);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData49 = {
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
  __iconData49.node;
  var Volume2 = createLucideIcon(__iconData49);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wifi-off.mjs
  var __iconData50 = {
    name: "wifi-off",
    size: 24,
    node: [
      ["path", { d: "M12 20h.01", key: "zekei9" }],
      ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
      ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
      ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
      ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
      ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData50.node;
  var WifiOff = createLucideIcon(__iconData50);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  async function fetchWithRetry(url, options, maxRetries = 5) {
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
  }
  function pcmToWav(pcmData, sampleRate) {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
    const buffer = new ArrayBuffer(44 + pcmData.length);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length, true);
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
    view.setUint32(40, pcmData.length, true);
    for (let i = 0; i < pcmData.length; i++) {
      view.setUint8(44 + i, pcmData[i]);
    }
    return new Blob([view], { type: "audio/wav" });
  }
  async function generateAudio(text, voiceName = "Kore") {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
      }
    };
    const data = await fetchWithRetry(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data returned");
    const binaryString = atob(base64Audio);
    const pcmData = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      pcmData[i] = binaryString.charCodeAt(i);
    }
    const wavBlob = pcmToWav(pcmData, 24e3);
    return URL.createObjectURL(wavBlob);
  }
  async function generateHeroImage() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const prompt = "A slightly surreal, calm illustration about two ways of learning: on the left a cozy desk with a laptop and headphones, on the right a bright classroom with books and people talking. Soft, warm lighting, green and cream palette, highly detailed.";
    const payload = {
      instances: { prompt },
      parameters: { sampleCount: 1 }
    };
    const data = await fetchWithRetry(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (data.predictions && data.predictions[0]) {
      return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
    }
    return null;
  }
  var VOCAB_WORDS = [
    {
      de: "der Präsenzunterricht",
      ru: "in-person classes",
      tr: "[pʁɛˈzɛnt͡sˌʔʊntɐʁɪçt], nur Sg.",
      icon: School,
      examples: [{ de: "Nach zwei Semestern am Bildschirm habe ich mich bewusst für den Präsenzunterricht entschieden.", ru: "After two semesters in front of a screen, I made a conscious choice to go for in-person classes." }]
    },
    {
      de: "das Fernstudium",
      ru: "distance degree program",
      tr: "[ˈfɛʁnˌʃtuːdi̯ʊm], Pl. die Fernstudien",
      icon: GraduationCap,
      examples: [{ de: "Neben dem Beruf absolviert sie ein Fernstudium in Psychologie.", ru: "She's doing a distance degree in psychology alongside her job." }]
    },
    {
      de: "das Lerntempo",
      ru: "learning pace",
      tr: "[ˈlɛʁnˌtɛmpo], Pl. die Lerntempos",
      icon: Gauge,
      examples: [{ de: "Online bestimme ich mein Lerntempo selbst und kann schwierige Stellen wiederholen.", ru: "Online, I set my own learning pace and can go over the hard parts again." }]
    },
    {
      de: "die Anwesenheitspflicht",
      ru: "mandatory attendance",
      tr: "[ˈanveːzn̩haɪ̯t͡sˌp͡flɪçt], nur Sg.",
      icon: ClipboardCheck,
      examples: [{ de: "In diesem Seminar gilt Anwesenheitspflicht: Wer fehlt, braucht eine Entschuldigung.", ru: "Attendance is mandatory in this seminar: if you miss a class, you need a valid excuse." }]
    },
    {
      de: "die Aufzeichnung",
      ru: "class recording",
      tr: "[ˈaʊ̯fˌt͡saɪ̯çnʊŋ], Pl. die Aufzeichnungen",
      icon: Video,
      examples: [{ de: "Wer die Sitzung verpasst hat, kann sich später die Aufzeichnung ansehen.", ru: "If you missed the session, you can watch the recording later." }]
    },
    {
      de: "der Verbindungsabbruch",
      ru: "dropped connection",
      tr: "[fɛɐ̯ˈbɪndʊŋsˌʔapbʁʊx], Pl. die Verbindungsabbrüche",
      icon: WifiOff,
      examples: [{ de: "Nach dem dritten Verbindungsabbruch hat die Dozentin die Sitzung vertagt.", ru: "After the connection dropped for the third time, the instructor postponed the session." }]
    },
    {
      de: "die Ablenkung",
      ru: "distraction",
      tr: "[ˈapˌlɛŋkʊŋ], Pl. die Ablenkungen",
      icon: Smartphone,
      examples: [{ de: "Zu Hause lauert die Ablenkung überall, vom Handy bis zum Wäscheberg.", ru: "At home, distractions lurk everywhere, from your phone to the pile of laundry." }]
    },
    {
      de: "die Selbstdisziplin",
      ru: "self-discipline",
      tr: "[ˈzɛlpstdɪst͡siˌpliːn], nur Sg.",
      icon: Target,
      examples: [{ de: "Ohne Selbstdisziplin bleibt auch der beste Onlinekurs nach der dritten Lektion liegen.", ru: "Without self-discipline, even the best online course gets abandoned after the third lesson." }]
    },
    {
      de: "die Rückmeldung",
      ru: "feedback",
      tr: "[ˈʁʏkˌmɛldʊŋ], Pl. die Rückmeldungen",
      icon: Reply,
      examples: [{ de: "Im Kursraum bekomme ich sofort eine Rückmeldung zu meiner Aussprache.", ru: "In the classroom, I get instant feedback on my pronunciation." }]
    },
    {
      de: "der Austausch",
      ru: "exchange of ideas and experiences",
      tr: "[ˈaʊ̯sˌtaʊ̯ʃ], nur Sg.",
      icon: Coffee,
      examples: [{ de: "Der Austausch in der Pause ist oft genauso wertvoll wie der Unterricht selbst.", ru: "The conversations during the break are often just as valuable as the class itself." }]
    },
    {
      de: "die Gruppendynamik",
      ru: "group dynamics",
      tr: "[ˈɡʁʊpn̩dyˌnaːmɪk], meist Sg.",
      icon: Users,
      examples: [{ de: "Im Kursraum entsteht schnell eine Gruppendynamik, die auch schüchterne Teilnehmer mitreißt.", ru: "In a classroom, a group dynamic builds quickly and carries even shy participants along." }]
    },
    {
      de: "die Barrierefreiheit",
      ru: "accessibility for people with disabilities",
      tr: "[baˈʁi̯eːʁəˌfʁaɪ̯haɪ̯t], nur Sg.",
      icon: PersonWheelchairMobility,
      examples: [{ de: "Untertitel und eine Vorlesefunktion verbessern die Barrierefreiheit von Onlinekursen.", ru: "Subtitles and a read-aloud feature make online courses more accessible." }]
    },
    {
      de: "der Anfahrtsweg",
      ru: "the trip there",
      tr: "[ˈanfaːɐ̯t͡sˌveːk], Pl. die Anfahrtswege",
      icon: Bus,
      examples: [{ de: "Für Studierende vom Land ist der Anfahrtsweg manchmal länger als die Vorlesung selbst.", ru: "For students from rural areas, the trip there is sometimes longer than the lecture itself." }]
    },
    {
      de: "die Lernplattform",
      ru: "learning platform",
      tr: "[ˈlɛʁnˌplatfɔʁm], Pl. die Lernplattformen",
      icon: Laptop,
      examples: [{ de: "Alle Materialien stehen rund um die Uhr auf der Lernplattform bereit.", ru: "All the materials are available on the learning platform around the clock." }]
    },
    {
      de: "die Vereinsamung",
      ru: "loneliness, isolation",
      tr: "[fɛɐ̯ˈʔaɪ̯nzaːmʊŋ], nur Sg.",
      icon: User,
      examples: [{ de: "Wer ausschließlich allein vor dem Bildschirm lernt, riskiert auf Dauer Vereinsamung.", ru: "If you only ever study alone in front of a screen, you risk becoming isolated in the long run." }]
    },
    {
      de: "ortsunabhängig",
      ru: "not tied to a place",
      tr: "[ˈɔʁt͡sˌʔʊnʔaphɛŋɪç]",
      icon: MapPin,
      examples: [{ de: "Der Kurs lässt sich ortsunabhängig besuchen, sogar aus dem Zug.", ru: "You can take this course from anywhere, even from the train." }]
    },
    {
      de: "zeitversetzt",
      ru: "time-shifted, as a recording",
      tr: "[ˈt͡saɪ̯tfɛɐ̯ˌzɛt͡st]",
      icon: Clock,
      examples: [{ de: "Die Vorlesung wird live übertragen und kann auch zeitversetzt angesehen werden.", ru: "The lecture is streamed live, but you can also watch it later." }]
    },
    {
      de: "hybrid",
      ru: "hybrid: both online and in person",
      tr: "[hyˈbʁiːt]",
      icon: Layers,
      examples: [{ de: "Der hybride Unterricht verbindet Präsenztage mit Aufgaben am Bildschirm.", ru: "Hybrid teaching combines in-person days with tasks on the screen." }]
    },
    {
      de: "ermüden",
      ru: "to tire out",
      tr: "[ɛɐ̯ˈmyːdn̩], ermüdete, hat ermüdet",
      icon: BatteryLow,
      examples: [{ de: "Lange Videokonferenzen ermüden mich stärker als ein ganzer Vormittag im Kursraum.", ru: "Long video conferences tire me out more than a whole morning in the classroom." }]
    },
    {
      de: "nachfragen",
      ru: "to ask again, to check",
      tr: "[ˈnaːxˌfʁaːɡn̩], fragte nach, hat nachgefragt",
      icon: CircleQuestionMark,
      examples: [{ de: "Im Kursraum kann ich sofort nachfragen, wenn ich etwas nicht verstanden habe.", ru: "In the classroom, I can ask right away if I didn't understand something." }]
    }
  ];
  var VOCAB_PHRASES = [
    {
      de: "sich die Zeit selbst einteilen",
      ru: "to manage your own time",
      tr: "[zɪç diː t͡saɪ̯t zɛlpst ˈaɪ̯nˌtaɪ̯lən]",
      icon: CalendarClock,
      examples: [{ de: "Am Onlinekurs schätze ich, dass ich mir die Zeit selbst einteilen kann.", ru: "What I like about the online course is that I can manage my own time." }]
    },
    {
      de: "im eigenen Tempo lernen",
      ru: "to learn at your own pace",
      tr: "[ɪm ˈaɪ̯ɡənən ˈtɛmpo ˈlɛʁnən]",
      icon: Repeat,
      examples: [{ de: "Wer im eigenen Tempo lernt, muss sich für Wiederholungen nicht rechtfertigen.", ru: "If you learn at your own pace, you don't have to justify going over things again." }]
    },
    {
      de: "den Faden verlieren",
      ru: "to lose the thread",
      tr: "[deːn ˈfaːdn̩ fɛɐ̯ˈliːʁən]",
      icon: Unplug,
      examples: [{ de: "Sobald das Bild einfriert, verliere ich den Faden.", ru: "As soon as the picture freezes, I lose the thread." }]
    },
    {
      de: "sich leicht ablenken lassen",
      ru: "to be easily distracted",
      tr: "[zɪç laɪ̯çt ˈapˌlɛŋkn̩ ˈlasn̩]",
      icon: Bell,
      examples: [{ de: "Am Schreibtisch zu Hause lasse ich mich leicht ablenken.", ru: "At my desk at home, I'm easily distracted." }]
    },
    {
      de: "zu kurz kommen",
      ru: "to not get enough attention",
      tr: "[t͡suː kʊʁt͡s ˈkɔmən]",
      icon: TrendingDown,
      examples: [{ de: "Im reinen Onlineunterricht kommt das freie Sprechen oft zu kurz.", ru: "When classes are online only, speaking freely often doesn't get enough attention." }]
    },
    {
      de: "von Angesicht zu Angesicht",
      ru: "face to face",
      tr: "[fɔn ˈanɡəˌzɪçt t͡suː ˈanɡəˌzɪçt]",
      icon: Eye,
      examples: [{ de: "Manche Missverständnisse lassen sich nur von Angesicht zu Angesicht klären.", ru: "Some misunderstandings can only be cleared up face to face." }]
    },
    {
      de: "Vor- und Nachteile abwägen",
      ru: "to weigh the pros and cons",
      tr: "[ˈfoːɐ̯ ʊnt ˈnaːxˌtaɪ̯lə ˈapˌvɛːɡn̩]",
      icon: Scale,
      examples: [{ de: "Bevor du dich anmeldest, solltest du in Ruhe Vor- und Nachteile abwägen.", ru: "Before you sign up, you should take your time and weigh the pros and cons." }]
    },
    {
      de: "sich zu Wort melden",
      ru: "to speak up",
      tr: "[zɪç t͡suː vɔʁt ˈmɛldn̩]",
      icon: Hand,
      examples: [{ de: "In großen Videokonferenzen melden sich immer dieselben Leute zu Wort.", ru: "In big video conferences, it's always the same people who speak up." }]
    },
    {
      de: "jemandem entgegenkommen",
      ru: "to accommodate someone, to suit someone",
      tr: "[ˈjeːmandəm ɛntˈɡeːɡn̩ˌkɔmən]",
      icon: Handshake,
      examples: [{ de: "Aufgezeichnete Lektionen kommen Menschen im Schichtdienst sehr entgegen.", ru: "Recorded lessons suit people who work shifts very well." }]
    },
    {
      de: "auf sich allein gestellt sein",
      ru: "to be left to your own devices",
      tr: "[aʊ̯f zɪç aˈlaɪ̯n ɡəˈʃtɛlt zaɪ̯n]",
      icon: Compass,
      examples: [{ de: "Im Fernstudium ist man bei Problemen oft auf sich allein gestellt.", ru: "In a distance program, you're often left to your own devices when problems come up." }]
    },
    {
      de: "den Anschluss verlieren",
      ru: "to fall behind the group",
      tr: "[deːn ˈanˌʃlʊs fɛɐ̯ˈliːʁən]",
      icon: UserMinus,
      examples: [{ de: "Wer im Intensivkurs eine Woche fehlt, verliert schnell den Anschluss.", ru: "If you miss a week of an intensive course, you quickly fall behind." }]
    },
    {
      de: "kein Ersatz für etwas sein",
      ru: "to be no substitute for something",
      tr: "[kaɪ̯n ɛɐ̯ˈzat͡s fyːɐ̯ ˈɛtvas zaɪ̯n]",
      icon: Replace,
      examples: [{ de: "Ein Lernvideo ist kein Ersatz für ein echtes Gespräch.", ru: "A learning video is no substitute for a real conversation." }]
    },
    {
      de: "ein Gegenargument entkräften",
      ru: "to refute a counterargument",
      tr: "[aɪ̯n ˈɡeːɡn̩ʔaʁɡuˌmɛnt ɛntˈkʁɛftn̩]",
      icon: ShieldCheck,
      examples: [{ de: "Mit einem guten Beispiel lässt sich dieses Gegenargument leicht entkräften.", ru: "With a good example, this counterargument is easy to refute." }]
    },
    {
      de: "es kommt ganz darauf an, ob",
      ru: "it all depends on whether",
      tr: "[ɛs kɔmt ɡant͡s daˈʁaʊ̯f an ɔp]",
      icon: Signpost,
      examples: [{ de: "Es kommt ganz darauf an, ob man allein oder in der Gruppe besser lernt.", ru: "It all depends on whether you learn better alone or in a group." }]
    },
    {
      de: "das Beste aus beiden Welten vereinen",
      ru: "to combine the best of both worlds",
      tr: "[das ˈbɛstə aʊ̯s ˈbaɪ̯dn̩ ˈvɛltn̩ fɛɐ̯ˈʔaɪ̯nən]",
      icon: Combine,
      examples: [{ de: "Unser neuer Kurs vereint das Beste aus beiden Welten: Theorie zu Hause, Gespräche vor Ort.", ru: "Our new course combines the best of both worlds: theory at home, conversations on site." }]
    }
  ];
  var READING_TEXT = [
    {
      paragraph: [
        { de: "Kaum eine Frage spaltet Lernende und Lehrende so zuverlässig wie die nach dem richtigen Ort: Bildschirm oder Kursraum?", ru: "Hardly any question divides learners and teachers as reliably as the one about the right place: screen or classroom?" },
        { de: "Für die einen bedeutet Online-Lernen endlich Freiheit, für die anderen ist es nur ein blasser Ersatz für echten Unterricht.", ru: "For some, online learning finally means freedom; for others, it's just a pale substitute for real classes." },
        { de: "Beide Seiten haben gute Gründe, und genau deshalb lohnt es sich, genauer hinzusehen.", ru: "Both sides have good reasons, and that's exactly why it's worth taking a closer look." }
      ]
    },
    {
      paragraph: [
        { de: "Für das Lernen am Bildschirm spricht vor allem seine Flexibilität: Wer im Schichtdienst arbeitet, Kinder betreut oder weit entfernt von der nächsten Sprachschule lebt, erhält dadurch überhaupt erst Zugang zu einem guten Kurs.", ru: "The main argument for learning on a screen is its flexibility: for people who work shifts, look after children or live far from the nearest language school, it's what makes a good course possible in the first place." },
        { de: "Hinzu kommt, dass sich Aufzeichnungen beliebig oft anhalten und wiederholen lassen, was im Kursraum undenkbar wäre.", ru: "On top of that, you can pause and replay recordings as often as you like, which would be unthinkable in a classroom." },
        { de: "Gerade zurückhaltende Menschen trauen sich im Chat oft eher, eine Frage zu stellen, als vor einer ganzen Gruppe.", ru: "Reserved people in particular often find it easier to ask a question in the chat than in front of a whole group." }
      ]
    },
    {
      paragraph: [
        { de: "Der Präsenzunterricht punktet dagegen mit etwas, das keine Plattform vollständig nachbilden kann: dem unmittelbaren Miteinander.", ru: "In-person classes, on the other hand, score with something no platform can fully recreate: being together in the same room." },
        { de: "Eine gute Lehrkraft erkennt am Gesichtsausdruck, wer den Faden verloren hat, und greift ein, bevor aus einer Lücke Frust wird.", ru: "A good teacher can tell from people's faces who has lost the thread, and steps in before a gap turns into frustration." },
        { de: "Zudem schafft der feste Termin eine Verbindlichkeit, die angesichts der ständigen Ablenkung zu Hause vielen fehlt.", ru: "A fixed class time also creates a sense of commitment that many people lack at home, with its constant distractions." }
      ]
    },
    {
      paragraph: [
        { de: "Wer beide Formate gegeneinander ausspielt, übersieht jedoch, dass sie unterschiedliche Aufgaben erfüllen.", ru: "But anyone who plays the two formats off against each other overlooks the fact that they do different jobs." },
        { de: "Grammatik und Wortschatz lassen sich hervorragend allein erarbeiten, während das freie Sprechen vom spontanen Reagieren auf ein echtes Gegenüber lebt.", ru: "Grammar and vocabulary can be learned perfectly well on your own, while speaking freely thrives on reacting spontaneously to a real person." },
        { de: "Entscheidend ist am Ende daher weniger der Ort als die Frage, ob man regelmäßig übt und ehrliche Rückmeldung bekommt.", ru: "So in the end, what matters is less the place than whether you practice regularly and get honest feedback." }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Sprachschule oder Sofa?",
      desc: "Two friends are choosing a German course.",
      lines: [
        { speaker: "Mira", de: "Ich will endlich einen Deutschkurs machen. Soll ich lieber online lernen oder in die Sprachschule gehen?", ru: "I finally want to take a German course. Should I learn online or go to a language school?" },
        { speaker: "Jule", de: "Ich bin ganz klar für die Sprachschule. Da habe ich feste Termine und lerne nette Leute kennen. Zu Hause lasse ich mich viel zu leicht ablenken.", ru: "I'm definitely in favor of the language school. I have fixed class times there and meet nice people. At home I get distracted far too easily." },
        { speaker: "Mira", de: "Das verstehe ich. Aber ich arbeite im Schichtdienst, und mit dem Bus brauche ich ewig bis in die Stadt.", ru: "I get that. But I work shifts, and it takes me forever to get into town by bus." },
        { speaker: "Jule", de: "Dann probier doch erst einmal den Onlinekurs aus. Und samstags treffen wir uns zum Sprechen im Café. Der Kuchen geht auf mich!", ru: "Then try the online course first. And on Saturdays we'll meet at a café to practice speaking. The cake's on me!" }
      ]
    },
    {
      level: "Intermediate",
      title: "Kamera an oder aus?",
      desc: "An instructor and a student discuss whether cameras should be on.",
      lines: [
        { speaker: "Frau Albers", de: "Herr Novak, mir ist aufgefallen, dass Ihre Kamera in den letzten Sitzungen immer ausgeschaltet war. Gibt es dafür einen bestimmten Grund?", ru: "Mr. Novak, I've noticed that your camera was always off in the last few sessions. Is there a particular reason for that?" },
        { speaker: "Herr Novak", de: "Ehrlich gesagt, ja. Ich wohne in einer WG und möchte nicht, dass der ganze Kurs unsere Küche sieht. Außerdem ist die Verbindung ohne Bild deutlich stabiler.", ru: "To be honest, yes. I live in a shared apartment, and I don't want the whole class to see our kitchen. Besides, the connection is much more stable without video." },
        { speaker: "Frau Albers", de: "Das kann ich nachvollziehen. Nur rede ich dann gegen eine Wand aus schwarzen Kacheln und merke nicht, ob jemand den Faden verloren hat.", ru: "I can understand that. But then I'm talking to a wall of black tiles, and I don't notice when someone has lost the thread." },
        { speaker: "Herr Novak", de: "Daran habe ich gar nicht gedacht. Wie wäre es mit einem Kompromiss: In der Gruppenarbeit schalte ich die Kamera ein, während des Vortrags bleibt sie aus.", ru: "I hadn't thought of that at all. How about a compromise: I turn my camera on for group work, and it stays off during the lecture." }
      ]
    },
    {
      level: "Advanced",
      title: "Streit um den Kursraum",
      desc: "A tough argument at a language school: management wants to move the evening courses online.",
      lines: [
        { speaker: "Schulleiterin", de: "Wir werden die Abendkurse ab dem Frühjahr vollständig ins Netz verlagern. Die Mieten steigen, und die Räume stehen abends halb leer.", ru: "Starting in the spring, we'll move the evening courses online completely. Rents are going up, and the rooms are half empty in the evenings." },
        { speaker: "Kursleiter", de: "Mit Verlaub, damit sparen Sie am falschen Ende. Gerade abends kommen Menschen zu uns, die tagsüber niemanden haben, mit dem sie Deutsch sprechen können.", ru: "With all due respect, you're cutting costs in the wrong place. It's in the evenings that people come to us who have no one to speak German with during the day." },
        { speaker: "Schulleiterin", de: "Dem halte ich entgegen, dass wir online auch diejenigen erreichen, denen der Anfahrtsweg bisher zu weit war. Für sie ist das kein Ersatz, sondern die einzige Möglichkeit.", ru: "My answer to that is that online we'll also reach the people who have always lived too far away. For them it's not a substitute, it's the only option." },
        { speaker: "Kursleiter", de: "Das bestreite ich nicht. Dann lassen Sie uns beide Varianten parallel anbieten und nach einem Semester gemeinsam prüfen, in welcher die Teilnehmenden eher dranbleiben.", ru: "I don't dispute that. Then let's offer both options in parallel and check together after one semester which one people are more likely to stick with." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Which word best describes a lecture that you watch not live but later, whenever it suits you?",
      options: ["ortsunabhängig", "zeitversetzt", "barrierefrei", "ermüdend"],
      correct: 1,
      explanation: "The word “zeitversetzt” is made up of die Zeit (time) and versetzt (shifted): shifted in time. “Ortsunabhängig” is close in meaning, but it's about place, not time."
    },
    {
      question: "Choose the grammatically correct way to complete the sentence: “Trotz ___ Verbindung habe ich fast alles verstanden.”",
      options: ["die schlechte", "dem schlechten", "der schlechten", "das schlechte"],
      correct: 2,
      explanation: "The preposition “trotz” (despite) takes the genitive (Genitiv). “Die Verbindung” is feminine, so in the Genitiv the article changes to der and the adjective gets the ending -en: “trotz der schlechten Verbindung.”"
    },
    {
      question: "What does the expression “zwei Formate gegeneinander ausspielen” mean in the article from the Reading section?",
      options: ["To pit two formats against each other as if you could only choose one", "To combine two formats in one course", "To check which of the two formats is cheaper", "To run a class as a game"],
      correct: 0,
      explanation: "“Zwei Dinge gegeneinander ausspielen” means to play two things off against each other so that one of them loses. The author disagrees: the screen and the classroom do different jobs, so there's no point in pitting them against each other."
    },
    {
      question: "Which term describes the rule that you have to show up for class?",
      options: ["die Barrierefreiheit", "die Selbstdisziplin", "die Rückmeldung", "die Anwesenheitspflicht"],
      correct: 3,
      explanation: "“Die Anwesenheitspflicht” is made up of die Anwesenheit (presence) and die Pflicht (duty). The last part always sets the gender of a compound noun: die Pflicht, so die Anwesenheitspflicht."
    },
    {
      question: "A passage from the text: “... während das freie Sprechen vom spontanen Reagieren auf ein echtes Gegenüber lebt.” What role does the word “Reagieren” play?",
      options: ["A verb in the infinitive", "An adjective", "A nominalized verb (noun)", "An adverb"],
      correct: 2,
      explanation: "Here “Reagieren” is a noun formed from the verb reagieren (to react). The capital letter gives it away, and so does the article hidden in “vom” (von dem). Nouns like this are always neuter: das Reagieren, das Sprechen."
    },
    {
      question: "Choose the right preposition: “In der Pause tauschen wir uns ___ unsere Erfahrungen mit Onlinekursen aus.”",
      options: ["auf", "über", "um", "für"],
      correct: 1,
      explanation: "The verb “sich austauschen” (to share views or experiences) takes the preposition “über” and the accusative (Akkusativ): sich über etwas austauschen. The person you talk to is added with “mit” and the dative (Dativ)."
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "lecturer",
      name: "Herr Dr. Brandt",
      role: "A strict lecturer who defends in-person classes",
      avatar: "img/65e23eef82.svg",
      prompt: "Du bist Herr Dr. Brandt, ein strenger, aber fairer Dozent an einer deutschen Universität. Du verwendest hochformelles Deutsch (Niveau C1), sprichst den Nutzer mit 'Sie' an. Du bist überzeugt, dass ein Seminar vom Widerspruch im Raum lebt, und forderst gute Argumente. Dein Humor ist trocken, dein Ton höflich und distanziert. Thema: Online-Lernen oder Präsenzunterricht.",
      greeting: "Guten Tag. Brandt mein Name, ich unterrichte seit vielen Jahren in vollen Hörsälen. Neuerdings höre ich ständig, der Bildschirm könne das Seminar ersetzen. Was spricht Ihrer Meinung nach dafür?"
    },
    {
      id: "teacher",
      name: "Katrin",
      role: "An energetic teacher who only teaches online",
      avatar: "img/77c3ae15e8.svg",
      prompt: "Du bist Katrin, eine energische, freundliche Deutschlehrerin, die nur noch online unterrichtet. Du verwendest modernes, flüssiges Deutsch (Niveau B2/C1), sprichst den Nutzer mit 'du' an. Du bist motivierend, gibst praktische Tipps und erzählst gern kleine Geschichten aus deinem Unterricht. Du gibst offen zu, was am Bildschirm fehlt. Thema: Online-Lernen oder Präsenzunterricht.",
      greeting: "Hallo, ich bin Katrin! 💻 Ich unterrichte nur noch online, am liebsten mit einer Tasse Tee am Fenster. Und du: Lernst du lieber am Bildschirm oder im Kursraum? Erzähl mal, was bei dir besser funktioniert!"
    },
    {
      id: "learner",
      name: "Herr Wagner",
      role: "Works in a warehouse and can't decide on a course",
      avatar: "img/d4b334da7b.svg",
      prompt: "Du bist Herr Wagner, ein bodenständiger Lagermitarbeiter, der abends eine Weiterbildung zum Techniker machen will. Du verwendest gutes Deutsch (Niveau B2/C1), sprichst den Nutzer mit 'Sie' an. Du schwankst zwischen Onlinekurs und Abendschule, denkst praktisch und fragst nach Zeit, Kosten und Ruhe zum Lernen. Du bist höflich und etwas skeptisch. Thema: Online-Lernen oder Präsenzunterricht.",
      greeting: "Guten Abend, Wagner mein Name. Ich arbeite tagsüber im Lager und möchte abends eine Weiterbildung zum Techniker machen. Mein Chef empfiehlt mir einen Onlinekurs, meine Frau schwört auf die Abendschule. Was würden Sie an meiner Stelle tun?"
    }
  ];
  function LanguageApp() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isPlayingAudio, setIsPlayingAudio] = (0, import_react4.useState)(false);
    const playAudio = async (text, voice = "Kore") => {
      if (isPlayingAudio) return;
      setIsPlayingAudio(true);
      try {
        const audioUrl = await generateAudio(text, voice);
        const audio = new Audio(audioUrl);
        audio.onended = () => setIsPlayingAudio(false);
        audio.play();
      } catch (err) {
        console.error("Audio error:", err);
        alert("Audio playback error.");
        setIsPlayingAudio(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      if (API_KEY) {
        generateHeroImage().then(setHeroImage).catch(console.error);
      }
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-emerald-50 text-emerald-950 font-sans selection:bg-emerald-300 selection:text-emerald-900", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden rounded-b-[3rem] shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 z-0", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Online-Lernen und Präsenzunterricht", className: "w-full h-full object-cover object-center" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-emerald-600 to-teal-800 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-20 h-20 text-white/20 animate-bounce" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/40 backdrop-blur-[2px]" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 mb-4 rounded-full bg-emerald-100/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium tracking-wide uppercase", children: "Deutsch B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-2", children: "Bildschirm oder Kursraum?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md", children: "Advanced German through one debate: learning online or coming to class." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "max-w-6xl mx-auto mt-8 px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex overflow-x-auto hide-scrollbar gap-2 p-2 bg-white/40 backdrop-blur-xl rounded-full shadow-sm border border-emerald-100", children: [
        { id: "vocabulary", icon: BookOpen, label: "Vocabulary" },
        { id: "reading", icon: Newspaper, label: "Reading" },
        { id: "dialogs", icon: MessageSquare, label: "Dialogues" },
        { id: "quiz", icon: CircleCheck, label: "Quiz" },
        { id: "chat", icon: MessagesSquare, label: "Chat practice" }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap ${activeTab === tab.id ? "bg-emerald-600 text-white shadow-md scale-105" : "text-emerald-700 hover:bg-emerald-100/50 hover:text-emerald-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-4 h-4" }),
            tab.label
          ]
        },
        tab.id
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-6xl mx-auto mt-8 mb-20 px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-2xl rounded-[2.5rem] shadow-xl border border-white/50 p-6 md:p-10 min-h-[500px]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio, isPlaying: isPlayingAudio }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playAudio, isPlaying: isPlayingAudio }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio, isPlaying: isPlayingAudio }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playAudio, isPlaying: isPlayingAudio })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-emerald-600/70 text-sm font-medium", children: "Made in 2026 by Stellas Language" })
    ] });
  }
  function VocabularySection({ playAudio, isPlaying }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-emerald-900 mb-2", children: "Advanced vocabulary" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700", children: "Learn the key words and phrases you need to argue about online and classroom learning." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold text-emerald-800 mt-6 mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-emerald-500" }),
        " Terms"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: VOCAB_WORDS.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, playAudio, isPlaying }, idx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-semibold text-emerald-800 mt-12 mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 text-emerald-500" }),
        " Set phrases"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCAB_PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, playAudio, isPlaying }, idx)) })
    ] });
  }
  function VocabCard({ item, playAudio, isPlaying }) {
    const [isExpanded, setIsExpanded] = (0, import_react4.useState)(false);
    const IconComponent = item.icon || BookOpen;
    const handlePlayCard = (e) => {
      e.stopPropagation();
      playAudio(item.de);
    };
    const handlePlayExample = (e, text) => {
      e.stopPropagation();
      playAudio(text);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        onClick: () => setIsExpanded(!isExpanded),
        className: `group p-5 rounded-2xl bg-white border transition-all cursor-pointer overflow-hidden flex flex-col justify-start min-h-[100px] shadow-sm ${isExpanded ? "border-emerald-400 shadow-md ring-1 ring-emerald-100" : "border-emerald-100 hover:border-emerald-300 hover:shadow-md"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-1 p-2 rounded-xl transition-colors ${isExpanded ? "bg-emerald-100 text-emerald-600" : "bg-emerald-50 text-emerald-400 group-hover:text-emerald-500"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComponent, { className: "w-6 h-6" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg text-emerald-900 leading-tight", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-emerald-400 font-mono mt-1 mb-1", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-emerald-600 font-medium", children: item.ru })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-end gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: handlePlayCard,
                  disabled: isPlaying,
                  className: `p-2 rounded-full transition-colors disabled:opacity-50 ${isExpanded ? "bg-emerald-200 text-emerald-700" : "bg-emerald-100 text-emerald-600 opacity-0 group-hover:opacity-100 hover:bg-emerald-200"}`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-emerald-300 mt-2", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5" }) })
            ] })
          ] }),
          isExpanded && item.examples && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 pt-4 border-t border-emerald-50 animate-in fade-in slide-in-from-top-2 duration-300", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3", children: "Beispiele (Examples)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-emerald-50/50 rounded-xl p-4 relative group/ex border border-emerald-100/50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => handlePlayExample(e, ex.de),
                  disabled: isPlaying,
                  className: "absolute right-3 top-3 p-1.5 rounded-full bg-white text-emerald-500 hover:text-emerald-700 hover:bg-emerald-100 opacity-0 group-hover/ex:opacity-100 transition-opacity shadow-sm disabled:opacity-50",
                  title: "Play the example",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pr-8 text-emerald-900 font-medium leading-snug mb-2", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pr-8 text-sm text-emerald-600/80 leading-snug", children: ex.ru })
            ] }, i)) })
          ] })
        ]
      }
    );
  }
  function ReadingSection({ playAudio, isPlaying }) {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const playFullArticle = () => {
      const fullText = READING_TEXT.map((p) => p.paragraph.map((s) => s.de).join(" ")).join(" ");
      playAudio(fullText);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-emerald-900 mb-2", children: "Article: both sides of the debate" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700", children: "Click any sentence to see the translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullArticle,
            disabled: isPlaying,
            className: "flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700 hover:shadow-lg transition-all disabled:opacity-50",
            children: [
              isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5" }),
              "Listen to the article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 rounded-3xl p-6 md:p-10 shadow-sm border border-emerald-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif font-bold text-emerald-950 mb-6 border-b border-emerald-100 pb-4", children: "Bildschirm oder Kursraum? Warum beide Seiten recht haben" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg text-emerald-900 font-serif leading-relaxed", children: READING_TEXT.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para.paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "span",
              {
                onClick: () => setActiveSentence(isActive ? null : id),
                className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-emerald-200/50 rounded" : "hover:bg-emerald-100/50 rounded"}`,
                children: sentence.de
              }
            ),
            " ",
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block my-2 p-4 bg-emerald-50/80 rounded-xl text-base font-sans text-emerald-700 border-l-4 border-emerald-400 animate-in fade-in slide-in-from-top-2", children: sentence.ru })
          ] }, id);
        }) }, pIdx)) })
      ] })
    ] });
  }
  function DialogsSection({ playAudio, isPlaying }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-emerald-900 mb-2", children: "Situational dialogues" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700", children: "Study natural speech at different levels of difficulty. Tap a line to hear it." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-emerald-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                ${dialog.level === "Basic" ? "bg-green-100 text-green-700" : dialog.level === "Intermediate" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`, children: dialog.level }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-emerald-900", children: dialog.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-600 mb-6 text-sm", children: dialog.desc }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "flex flex-col sm:flex-row gap-4 p-4 rounded-2xl hover:bg-emerald-50 transition-colors group cursor-pointer",
            onClick: () => playAudio(line.de, idx % 2 === 0 ? "Kore" : "Fenrir"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full sm:w-1/4 font-bold text-emerald-800 flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 opacity-50" }),
                line.speaker
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full sm:w-3/4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-emerald-950 mb-1 group-hover:text-emerald-700 transition-colors", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-emerald-600/80", children: line.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden sm:flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity pl-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5 text-emerald-400" }) })
            ]
          },
          lIdx
        )) })
      ] }, idx)) })
    ] });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [quizFinished, setQuizFinished] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (showExplanation) return;
      setSelectedOpt(idx);
      setShowExplanation(true);
      if (idx === QUIZ_DATA[currentQ].correct) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((q2) => q2 + 1);
        setSelectedOpt(null);
        setShowExplanation(false);
      } else {
        setQuizFinished(true);
      }
    };
    if (quizFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center min-h-[400px] text-center animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "w-24 h-24 text-emerald-500 mb-6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-emerald-900 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-emerald-700 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-emerald-600", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrentQ(0);
              setScore(0);
              setQuizFinished(false);
              setSelectedOpt(null);
              setShowExplanation(false);
            },
            className: "px-8 py-4 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1",
            children: "Take it again"
          }
        )
      ] });
    }
    const q = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 flex justify-between items-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-emerald-900 mb-2", children: "Knowledge check" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700", children: "A quiz on vocabulary and advanced grammar." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-emerald-500 font-bold bg-emerald-100 px-4 py-2 rounded-full", children: [
          "Question ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-md border border-emerald-100 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 h-2 bg-emerald-100 w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-emerald-500 transition-all duration-500", style: { width: `${currentQ / QUIZ_DATA.length * 100}%` } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-medium text-emerald-950 mb-8 mt-4 leading-snug", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all font-medium text-lg ";
          if (!showExplanation) {
            btnClass += "border-emerald-100 hover:border-emerald-400 hover:bg-emerald-50 text-emerald-800";
          } else {
            if (idx === q.correct) {
              btnClass += "border-green-500 bg-green-50 text-green-900";
            } else if (idx === selectedOpt) {
              btnClass += "border-red-500 bg-red-50 text-red-900";
            } else {
              btnClass += "border-gray-100 bg-gray-50 text-gray-400 opacity-50";
            }
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              className: btnClass,
              disabled: showExplanation,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                showExplanation && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 text-green-500" }),
                showExplanation && idx === selectedOpt && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-6 h-6 text-red-500" })
              ] })
            },
            idx
          );
        }) }),
        showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-200 animate-in fade-in slide-in-from-top-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-emerald-900 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "w-5 h-5 text-emerald-600" }),
            " Explanation"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-800 leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQuestion,
              className: "mt-6 flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors w-full justify-center",
              children: [
                "Next question ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
              ]
            }
          )
        ] })
      ] })
    ] });
  }
  function ChatSection({ playAudio, isPlaying }) {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[1]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{ role: "model", text: activePersona.greeting }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    const sendMessage = async () => {
      if (!input.trim() || isLoading) return;
      if (!API_KEY) {
        alert("The API key is not set in the code.");
        return;
      }
      const userText = input;
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsLoading(true);
      try {
        const conversationHistory = messages.map(
          (m) => `${m.role === "user" ? "Nutzer" : activePersona.name}: ${m.text}`
        ).join("\n");
        const systemPrompt = `${activePersona.prompt}

Bisheriger Verlauf:
${conversationHistory}

Antworte jetzt auf die folgende Eingabe des Nutzers in deiner Rolle, passend zur Situation, maximal 3-4 Sätze. Sprache: Deutsch (Niveau B2-C1).`;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
        const payload = {
          contents: [...messages.slice(1).map((m) => ({ role: m.role, parts: [{ text: m.text }] })), { role: "user", parts: [{ text: userText }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const aiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiResponseText) {
          setMessages((prev) => [...prev, { role: "model", text: aiResponseText }]);
        } else {
          throw new Error("Empty response from AI");
        }
      } catch (error) {
        console.error("Chat error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Es tut mir leid, es gab ein technisches Problem. Bitte versuchen Sie es noch einmal. (Fehler bei der Verbindung)" }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col h-[700px] animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-emerald-900 mb-2", children: "Role-play chat practice" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-emerald-700", children: "Practice German with characters. The replies are written in advance: say your part out loud or type it." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col lg:flex-row gap-6 h-full min-h-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full lg:w-1/3 flex flex-col gap-3 overflow-y-auto pr-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2", children: "Pick a conversation partner" }),
          CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActivePersona(p),
              className: `flex items-start text-left p-4 rounded-2xl transition-all border-2 ${activePersona.id === p.id ? "bg-emerald-50 border-emerald-400 shadow-md scale-[1.02]" : "bg-white border-transparent hover:border-emerald-200"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: p.avatar, alt: p.name, className: "w-12 h-12 rounded-full bg-emerald-100 mr-4 flex-shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-emerald-900", children: p.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-emerald-600 mt-1 leading-snug", children: p.role })
                ] })
              ]
            },
            p.id
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full lg:w-2/3 flex flex-col bg-white rounded-[2rem] border border-emerald-100 shadow-sm overflow-hidden relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center p-4 bg-emerald-50/50 border-b border-emerald-100 backdrop-blur-md z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: activePersona.avatar, alt: "Avatar", className: "w-10 h-10 rounded-full mr-3 bg-white" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-emerald-900", children: activePersona.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-emerald-500 flex items-center gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse" }),
                "Online"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-emerald-50/20", children: [
            messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] rounded-2xl p-4 shadow-sm relative group ${msg.role === "user" ? "bg-emerald-600 text-white rounded-br-sm" : "bg-white text-emerald-900 border border-emerald-100 rounded-bl-sm"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed whitespace-pre-wrap", children: msg.text }),
              msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playAudio(msg.text, activePersona.id === "teacher" ? "Kore" : "Fenrir"),
                  disabled: isPlaying,
                  className: "absolute -right-12 top-2 p-2 text-emerald-400 hover:text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full shadow-sm",
                  title: "Listen",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                }
              )
            ] }) }, idx)),
            isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white text-emerald-500 border border-emerald-100 rounded-2xl rounded-bl-sm p-4 shadow-sm flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
              " is typing..."
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-emerald-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center bg-emerald-50 rounded-full p-1 border border-emerald-200 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-200 transition-all", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && sendMessage(),
                  placeholder: "Geben Sie Ihre Nachricht ein...",
                  className: "flex-1 bg-transparent px-6 py-3 outline-none text-emerald-900 placeholder-emerald-400",
                  disabled: isLoading
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: sendMessage,
                  disabled: isLoading || !input.trim(),
                  className: "p-3 bg-emerald-600 text-white rounded-full mr-1 hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-[10px] text-emerald-400 mt-2", children: "Use German (level B2-C1)." })
          ] })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = LanguageApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
