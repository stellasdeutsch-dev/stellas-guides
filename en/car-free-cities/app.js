/* car-free-cities */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery-charging.mjs
  var __iconData2 = {
    name: "battery-charging",
    size: 24,
    node: [
      ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
      ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935", key: "lre1cr" }],
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936", key: "13q5k0" }]
    ]
  };
  __iconData2.node;
  var BatteryCharging = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building-complex.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var BuildingComplex = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bus.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Bus = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData7 = {
    name: "car",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
          key: "5owen"
        }
      ],
      ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
      ["path", { d: "M9 17h6", key: "r8uit2" }],
      ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
    ]
  };
  __iconData7.node;
  var Car = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData10 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData10.node;
  var CircleExclamationPoint = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData11 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData11.node;
  var Clock = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData13 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData13.node;
  var Globe = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Heart = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData15 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData15.node;
  var LoaderCircle = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var MapPin = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var MessageCircle = createLucideIcon(__iconData17);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/person-cycling.mjs
  var __iconData19 = {
    name: "person-cycling",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17",
          key: "v1bs9e"
        }
      ],
      ["circle", { cx: "16", cy: "5", r: "1", fill: "currentColor", key: "1muppj" }],
      ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
      ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }]
    ],
    aliases: ["bike"]
  };
  __iconData19.node;
  var PersonCycling = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Send = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var ShieldCheck = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sprout.mjs
  var __iconData22 = {
    name: "sprout",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",
          key: "139s4v"
        }
      ],
      ["path", { d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4", key: "1dlkgp" }],
      ["path", { d: "M5 21h14", key: "11awu3" }]
    ]
  };
  __iconData22.node;
  var Sprout = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs
  var __iconData23 = {
    name: "square-check-big",
    size: 24,
    node: [
      [
        "path",
        { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
      ],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-square"]
  };
  __iconData23.node;
  var SquareCheckBig = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tram-front.mjs
  var __iconData24 = {
    name: "tram-front",
    size: 24,
    node: [
      ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2", key: "1wxw4b" }],
      ["path", { d: "M4 11h16", key: "mpoxn0" }],
      ["path", { d: "M12 3v8", key: "1h2ygw" }],
      ["path", { d: "m8 19-2 3", key: "13i0xs" }],
      ["path", { d: "m18 22-2-3", key: "1p0ohu" }],
      ["path", { d: "M8 15h.01", key: "a7atzg" }],
      ["path", { d: "M16 15h.01", key: "rnfrdf" }]
    ],
    aliases: ["train"]
  };
  __iconData24.node;
  var TramFront = createLucideIcon(__iconData24);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData26 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData26.node;
  var Users = createLucideIcon(__iconData26);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData28 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData28.node;
  var Wind = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData29 = {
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
  __iconData29.node;
  var Zap = createLucideIcon(__iconData29);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var delay = (ms) => new Promise((res) => setTimeout(res, ms));
  var fetchWithRetry = async (url, options, retries = 3) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          if (response.status === 429) throw new Error("Rate limit");
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (e) {
        if (i === retries - 1) throw e;
        await delay(Math.pow(2, i) * 1e3);
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.length * 2;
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
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(44 + i * 2, pcmData[i], true);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var currentAudio = null;
  var playTTS = async (text, setAudioLoading) => {
    if (!API_KEY) {
      alert("Please add your API_KEY at the top of the file.");
      return;
    }
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    setAudioLoading(true);
    try {
      const data = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Say in German: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        }
      );
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const binaryString = atob(base64Audio);
        const pcmData = new Int16Array(binaryString.length / 2);
        for (let i = 0; i < pcmData.length; i++) {
          const lsb = binaryString.charCodeAt(i * 2);
          const msb = binaryString.charCodeAt(i * 2 + 1);
          pcmData[i] = msb << 8 | lsb;
        }
        const blob = pcmToWav(pcmData, 24e3);
        const url = URL.createObjectURL(blob);
        currentAudio = new Audio(url);
        currentAudio.play();
      }
    } catch (error) {
      console.error("TTS Error:", error);
      alert("Audio generation error.");
    } finally {
      setAudioLoading(false);
    }
  };
  var VOCAB_WORDS = [
    { de: "die Verkehrswende", tr: "[diː fɛɐ̯ˈkeːɐ̯sˌvɛndə]", ru: "transport transition / shift to sustainable mobility", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-6 h-6" }), ex: [{ de: "Die Verkehrswende ist ein zentraler Baustein zur Erreichung der Klimaziele.", ru: "The transport transition is a key building block for reaching the climate targets." }] },
    { de: "die Flächengerechtigkeit", tr: "[diː ˈflɛçn̩ɡəˌʁɛçtɪçkaɪ̯t]", ru: "fair distribution of urban space", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-6 h-6" }), ex: [{ de: "Autofreie Innenstädte fördern die Flächengerechtigkeit, da Fußgänger mehr Platz erhalten.", ru: "Car-free city centers promote a fair distribution of urban space because pedestrians get more room." }] },
    { de: "die Lärmbelästigung", tr: "[diː ˈlɛʁmbəˌlɛstɪɡʊŋ]", ru: "noise pollution", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-6 h-6" }), ex: [{ de: "Anwohner fordern Maßnahmen, um die ständige Lärmbelästigung zu reduzieren.", ru: "Residents are demanding measures to reduce the constant noise pollution." }] },
    { de: "die Entschleunigung", tr: "[diː ɛntˈʃlɔʏ̯nɪɡʊŋ]", ru: "slowing down (the pace of life or traffic)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6" }), ex: [{ de: "Eine Tempo-30-Zone trägt erheblich zur Entschleunigung des Verkehrs bei.", ru: "A 30 km/h zone goes a long way toward slowing down traffic." }] },
    { de: "die Luftreinhaltung", tr: "[diː ˈlʊftʁaɪ̯nˌhaltʊŋ]", ru: "keeping the air clean", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-6 h-6" }), ex: [{ de: "Maßnahmen zur Luftreinhaltung verbieten oft ältere Dieselfahrzeuge im Zentrum.", ru: "Measures to keep the air clean often ban older diesel vehicles from the center." }] },
    { de: "der Nahverkehr (ÖPNV)", tr: "[deːɐ̯ ˈnaːfɛɐ̯ˌkeːɐ̯]", ru: "public transportation", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bus, { className: "w-6 h-6" }), ex: [{ de: "Ein gut ausgebauter Nahverkehr ist die Voraussetzung für den Verzicht aufs Auto.", ru: "A well-developed public transportation system is a precondition for giving up the car." }] },
    { de: "die Parkraumbewirtschaftung", tr: "[diː ˈpaʁkʁaʊ̯mbəˌvɪʁtʃaftʊŋ]", ru: "parking management (paid parking)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "w-6 h-6" }), ex: [{ de: "Durch eine strikte Parkraumbewirtschaftung sollen Pendler zum Umstieg bewegt werden.", ru: "Strict parking management is meant to get commuters to switch." }] },
    { de: "die Emissionsfreiheit", tr: "[diː emɪˈsi̯oːnsˌfʁaɪ̯haɪ̯t]", ru: "zero emissions", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "w-6 h-6" }), ex: [{ de: "Die Stadt strebt bis 2035 vollständige Emissionsfreiheit an.", ru: "The city is aiming for zero emissions by 2035." }] },
    { de: "das Verkehrskonzept", tr: "[das fɛɐ̯ˈkeːɐ̯sˌkɔnt͡sɛpt]", ru: "transportation plan", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-6 h-6" }), ex: [{ de: "Das neue Verkehrskonzept sieht eine Ausweitung der Fußgängerzonen vor.", ru: "The new transportation plan provides for an expansion of the pedestrian zones." }] },
    { de: "der Radschnellweg", tr: "[deːɐ̯ ˈʁaːtˌʃnɛlveːk]", ru: "bike highway", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonCycling, { className: "w-6 h-6" }), ex: [{ de: "Radschnellwege verbinden die Vororte sicher und zügig mit der Innenstadt.", ru: "Bike highways connect the suburbs with the city center safely and quickly." }] },
    { de: "pendeln", tr: "[ˈpɛndl̩n]", ru: "to commute", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TramFront, { className: "w-6 h-6" }), ex: [{ de: "Täglich pendeln Tausende Menschen aus dem Umland in die Metropole.", ru: "Every day, thousands of people commute from the surrounding area into the metropolis." }] },
    { de: "die Lebensqualität", tr: "[diː ˈleːbn̩skvaliˌtɛːt]", ru: "quality of life", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-6 h-6" }), ex: [{ de: "Weniger Abgase und Lärm steigern die Lebensqualität der Stadtbewohner enorm.", ru: "Less exhaust and noise improve the quality of life of city residents enormously." }] },
    { de: "der Ballungsraum", tr: "[deːɐ̯ ˈbalʊŋsˌʁaʊ̯m]", ru: "metropolitan area / densely populated area", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingComplex, { className: "w-6 h-6" }), ex: [{ de: "In Ballungsräumen kommt der motorisierte Individualverkehr an seine Grenzen.", ru: "In metropolitan areas, private motor traffic is reaching its limits." }] },
    { de: "die Mikromobilität", tr: "[diː ˈmikʁomobiliˌtɛːt]", ru: "micromobility (scooters, electric unicycles)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-6 h-6" }), ex: [{ de: "E-Scooter sind ein wichtiger Bestandteil der urbanen Mikromobilität geworden.", ru: "E-scooters have become an important part of urban micromobility." }] },
    { de: "klimaneutral", tr: "[ˈkliːmanɔʏ̯ˌtʁaːl]", ru: "climate-neutral", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-6 h-6" }), ex: [{ de: "Das Fernziel ist eine völlig klimaneutrale Mobilitätsinfrastruktur.", ru: "The long-term goal is a completely climate-neutral mobility infrastructure." }] },
    { de: "die Straßensperrung", tr: "[diː ˈʃtʁaːsn̩ˌʃpɛʁʊŋ]", ru: "road closure", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "w-6 h-6" }), ex: [{ de: "Wegen des Stadtfestes kommt es zu zahlreichen Straßensperrungen.", ru: "The city festival is causing numerous road closures." }] },
    { de: "die Barrierefreiheit", tr: "[diː baˈʁi̯eːʁəˌfʁaɪ̯haɪ̯t]", ru: "accessibility (barrier-free design)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-6 h-6" }), ex: [{ de: "Barrierefreiheit im ÖPNV ermöglicht auch Menschen mit Behinderung Teilhabe.", ru: "Accessibility in public transportation also allows people with disabilities to take part in society." }] },
    { de: "der Umstieg", tr: "[deːɐ̯ ˈʊmˌʃtiːk]", ru: "switch (to another means of transport)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-6 h-6" }), ex: [{ de: "Der Umstieg vom Auto auf die Bahn fällt vielen Pendlern noch schwer.", ru: "Many commuters still find the switch from car to train difficult." }] },
    { de: "das Carsharing", tr: "[das ˈkaːɐ̯ˌʃɛːʁɪŋ]", ru: "car sharing", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "w-6 h-6" }), ex: [{ de: "Durch Carsharing-Angebote sinkt der Bedarf an privaten Parkplätzen.", ru: "Car-sharing services reduce the need for private parking spaces." }] },
    { de: "die Ladeinfrastruktur", tr: "[diː ˈlaːdəˌɪnfʁastʁʊkˈtuːɐ̯]", ru: "charging infrastructure", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryCharging, { className: "w-6 h-6" }), ex: [{ de: "Für E-Autos muss die Ladeinfrastruktur flächendeckend ausgebaut werden.", ru: "For electric cars, the charging infrastructure has to be expanded everywhere." }] }
  ];
  var VOCAB_PHRASES = [
    { de: "Maßnahmen zur Verkehrsberuhigung ergreifen", tr: "[ˈmaːsnaːmən t͡suːɐ̯ fɛɐ̯ˈkeːɐ̯sbəˌʁuːɪɡʊŋ ɛɐ̯ˈɡʁaɪ̯fn̩]", ru: "to take traffic-calming measures", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6" }), ex: [{ de: "Die Kommune plant, drastische Maßnahmen zur Verkehrsberuhigung zu ergreifen.", ru: "The municipality is planning to take drastic traffic-calming measures." }] },
    { de: "den öffentlichen Raum neu aufteilen", tr: "[deːn ˈœfn̩tlɪçn̩ ʁaʊ̯m nɔʏ̯ ˈaʊ̯fˌtaɪ̯lən]", ru: "to redistribute public space", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-6 h-6" }), ex: [{ de: "Wir müssen den öffentlichen Raum neu aufteilen, um Fußgängern Vorrang zu geben.", ru: "We have to redistribute public space to give pedestrians priority." }] },
    { de: "auf alternative Antriebstechnologien setzen", tr: "[aʊ̯f altɛʁnaˈtiːvə ˈantʁiːpstɛçnoloˌɡiːən ˈzɛt͡sn̩]", ru: "to rely on alternative drive technologies", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-6 h-6" }), ex: [{ de: "Immer mehr Städte setzen im Nahverkehr auf alternative Antriebstechnologien.", ru: "More and more cities are relying on alternative drive technologies in public transportation." }] },
    { de: "den motorisierten Individualverkehr (MIV) reduzieren", tr: "[deːn motoʁiˈziːɐ̯tn̩ ɪndividuˈaːlfɛɐ̯ˌkeːɐ̯ ʁeduˈt͡siːʁən]", ru: "to reduce private motor traffic", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-6 h-6" }), ex: [{ de: "Das oberste Ziel der Stadtplanung ist es, den MIV in der Innenstadt zu reduzieren.", ru: "The main goal of urban planning is to reduce private motor traffic in the city center." }] },
    { de: "Widerstände in der Bevölkerung überwinden", tr: "[ˈviːdɐˌʃtɛndə ɪn deːɐ̯ bəˈfœlkəʁʊŋ yːbɐˈvɪndn̩]", ru: "to overcome public resistance", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-6 h-6" }), ex: [{ de: "Politiker müssen geschickt kommunizieren, um Widerstände in der Bevölkerung zu überwinden.", ru: "Politicians have to communicate skillfully to overcome public resistance." }] },
    { de: "Anreize für umweltbewusstes Verhalten schaffen", tr: "[ˈanˌʁaɪ̯t͡sə fyːɐ̯ ˈʊmvɛltbəˌvʊstəs fɛɐ̯ˈhaltn̩ ˈʃafn̩]", ru: "to create incentives for eco-friendly behavior", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "w-6 h-6" }), ex: [{ de: "Finanzielle Boni können Anreize für umweltbewusstes Verhalten schaffen.", ru: "Financial bonuses can create incentives for eco-friendly behavior." }] },
    { de: "einen Beitrag zum Klimaschutz leisten", tr: "[ˈaɪ̯nən ˈbaɪ̯tʁaːk t͡sʊm ˈkliːmaˌʃʊt͡s ˈlaɪ̯stn̩]", ru: "to contribute to climate protection", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-6 h-6" }), ex: [{ de: "Jeder, der Fahrrad fährt, kann einen Beitrag zum Klimaschutz leisten.", ru: "Everyone who rides a bike can contribute to climate protection." }] },
    { de: "von Lärm und Abgasen befreien", tr: "[fɔn lɛʁm ʊnt ˈapˌɡaːzn̩ bəˈfʁaɪ̯ən]", ru: "to free from noise and exhaust fumes", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-6 h-6" }), ex: [{ de: "Die Flaniermeile wurde erfolgreich von Lärm und Abgasen befreit.", ru: "The promenade was successfully freed from noise and exhaust fumes." }] },
    { de: "die Stadt lebenswerter gestalten", tr: "[diː ʃtat ˈleːbnsˌveːɐ̯tɐ ɡəˈʃtaltn̩]", ru: "to make the city more livable", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-6 h-6" }), ex: [{ de: "Durch mehr Grünflächen lässt sich die Stadt lebenswerter gestalten.", ru: "More green spaces can make the city more livable." }] },
    { de: "dem Verkehrskollaps vorbeugen", tr: "[deːm fɛɐ̯ˈkeːɐ̯sˌkɔlaps ˈfoːɐ̯ˌbɔʏ̯ɡn̩]", ru: "to prevent gridlock", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "w-6 h-6" }), ex: [{ de: "Um dem drohenden Verkehrskollaps vorzubeugen, muss der Nahverkehr ausgebaut werden.", ru: "To prevent the looming gridlock, public transportation has to be expanded." }] },
    { de: "zukunftssichere Mobilitätskonzepte entwickeln", tr: "[ˈt͡suːkʊnftsˌzɪçəʁə mobiliˈtɛːtsˌkɔnt͡sɛptə ɛntˈvɪkln̩]", ru: "to develop future-proof mobility concepts", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-6 h-6" }), ex: [{ de: "Stadtplaner sind weltweit bemüht, zukunftssichere Mobilitätskonzepte zu entwickeln.", ru: "Urban planners around the world are working to develop future-proof mobility concepts." }] },
    { de: "das Verkehrsaufkommen bewältigen", tr: "[das fɛɐ̯ˈkeːɐ̯sˌaʊ̯fkɔmən bəˈvɛltɪɡn̩]", ru: "to cope with the volume of traffic", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-6 h-6" }), ex: [{ de: "Die alten Straßen können das heutige Verkehrsaufkommen nicht mehr bewältigen.", ru: "The old streets can no longer cope with today's volume of traffic." }] },
    { de: "den Ausbau der Infrastruktur vorantreiben", tr: "[deːn ˈaʊ̯sbaʊ̯ deːɐ̯ ˈɪnfʁastʁʊkˈtuːɐ̯ foˈʁanˌtʁaɪ̯bn̩]", ru: "to push ahead with expanding the infrastructure", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildingComplex, { className: "w-6 h-6" }), ex: [{ de: "Wir müssen den Ausbau der Infrastruktur für E-Autos zügig vorantreiben.", ru: "We have to push ahead quickly with expanding the infrastructure for electric cars." }] },
    { de: "die Abhängigkeit vom eigenen Auto verringern", tr: "[diː ˈaphɛŋɪçkaɪ̯t fɔm ˈaɪ̯ɡənən ˈaʊ̯to fɛɐ̯ˈʁɪŋɐn]", ru: "to reduce dependence on owning a car", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "w-6 h-6" }), ex: [{ de: "Ein dichtes Netz an Bussen soll die Abhängigkeit vom eigenen Auto verringern.", ru: "A dense network of buses is meant to reduce dependence on owning a car." }] },
    { de: "zu Stoßzeiten überlastet sein", tr: "[t͡suː ˈʃtoːsˌt͡saɪ̯tn̩ yːbɐˈlastət zaɪ̯n]", ru: "to be overcrowded at rush hour", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6" }), ex: [{ de: "Die S-Bahnen sind zu den täglichen Stoßzeiten hoffnungslos überlastet.", ru: "The commuter trains are hopelessly overcrowded at rush hour every day." }] }
  ];
  var READING_TEXT = [
    { de: "Die Utopie der autofreien Innenstadt rückt in zahlreichen europäischen Metropolen zunehmend in den Bereich der realpolitischen Umsetzung.", ru: "In many European cities, the utopia of a car-free city center is moving closer and closer to actual political implementation." },
    { de: "Angesichts der drängenden Klimakrise, eklatanter Luftverschmutzung und chronischer Lärmbelästigung sehen sich Stadtplaner gezwungen, das Dogma der autogerechten Stadt, welches die Nachkriegsjahrzehnte prägte, grundlegend zu revidieren.", ru: "In view of the pressing climate crisis, blatant air pollution and chronic noise pollution, urban planners feel compelled to fundamentally revise the dogma of the car-friendly city that shaped the postwar decades." },
    { de: "Dieser Paradigmenwechsel, oft als Verkehrswende tituliert, zielt primär auf eine gerechtere Flächenverteilung zugunsten des Umweltverbundes ab – also Fußgängern, Radfahrern und dem öffentlichen Personennahverkehr (ÖPNV).", ru: "This paradigm shift, often called the transport transition, aims primarily at a fairer distribution of space in favor of eco-friendly transport, meaning pedestrians, cyclists and local public transportation." },
    { de: "Die Transformation stößt jedoch keineswegs nur auf Gegenliebe.", ru: "However, the transformation is by no means welcomed by everyone." },
    { de: "Insbesondere der lokale Einzelhandel artikuliert häufig tiefe Besorgnis über potenzielle Umsatzeinbußen, getrieben von der Befürchtung, dass eine erschwerte Erreichbarkeit zahlungskräftige Kundschaft aus dem Umland fernhalten könnte.", ru: "Local retailers in particular often voice deep concern about potential losses in sales, driven by the fear that poorer accessibility could keep away well-off customers from the surrounding area." },
    { de: "Zudem erweist sich die Implementierung alternativer Mobilitätskonzepte, wie etwa der Ausbau von Radschnellwegen oder die Verdichtung der Taktung im Nahverkehr, oft als finanzieller und logistischer Kraftakt für die Kommunen.", ru: "In addition, implementing alternative mobility concepts, such as building bike highways or running public transportation more frequently, often turns out to be a financial and logistical feat of strength for municipalities." },
    { de: "Nichtsdestotrotz belegen empirische Studien aus Vorreiterstädten wie Kopenhagen oder Barcelona, dass die Reduktion des motorisierten Individualverkehrs die Aufenthalts- und Lebensqualität im urbanen Raum signifikant steigert.", ru: "Nevertheless, empirical studies from pioneering cities such as Copenhagen or Barcelona show that reducing private motor traffic significantly improves the quality of life in urban areas and makes people want to spend time there." },
    { de: "Wenn der öffentliche Raum von Abgasen und Motorenlärm befreit wird, entstehen neue Begegnungsstätten, die nicht nur dem Mikroklima zugutekommen, sondern auch den sozialen Zusammenhalt in der Stadtgesellschaft nachhaltig fördern.", ru: "When public space is freed from exhaust fumes and engine noise, new meeting places emerge that not only benefit the microclimate but also strengthen social cohesion in the city in the long term." }
  ];
  var DIALOGS = {
    basic: [
      { speaker: "A", de: "Fährst du heute mit dem Auto in die Stadt?", ru: "Are you driving into the city today?" },
      { speaker: "B", de: "Nein, das macht keinen Sinn mehr. Die Parkgebühren sind extrem gestiegen.", ru: "No, there's no point anymore. Parking fees have gone up like crazy." },
      { speaker: "A", de: "Stimmt. Außerdem gibt es im Zentrum kaum noch Parkplätze.", ru: "True. And there are hardly any parking spaces left in the center anyway." },
      { speaker: "B", de: "Genau. Ich nehme lieber die U-Bahn. Das ist entspannter und umweltfreundlicher.", ru: "Exactly. I'd rather take the subway. It's more relaxed and better for the environment." },
      { speaker: "A", de: "Gute Idee. Dann treffen wir uns direkt an der Haltestelle Hauptwache.", ru: "Good idea. Then let's meet right at the Hauptwache stop." }
    ],
    medium: [
      { speaker: "Bürger", de: "Entschuldigung, wie soll ich künftig meine Einkäufe transportieren, wenn die Altstadt autofrei wird?", ru: "Excuse me, how am I supposed to carry my shopping in the future if the old town becomes car-free?" },
      { speaker: "Planer", de: "Wir richten sogenannte Mobilitäts-Hubs am Rande der autofreien Zone ein.", ru: "We're setting up what we call mobility hubs at the edge of the car-free zone." },
      { speaker: "Bürger", de: "Das bedeutet aber, dass ich alles vom Geschäft dorthin tragen muss.", ru: "But that means I have to carry everything there from the store." },
      { speaker: "Planer", de: "Nicht zwingend. Für schwere Lasten wird es ein Netz aus ausleihbaren Lastenfahrrädern und elektrischen Quartiersbussen geben.", ru: "Not necessarily. For heavy loads, there will be a network of cargo bikes to borrow and electric neighborhood buses." },
      { speaker: "Bürger", de: "Ich bin skeptisch, ob das für ältere Menschen praktikabel ist.", ru: "I doubt that's practical for older people." },
      { speaker: "Planer", de: "Für mobilitätseingeschränkte Personen wird es selbstverständlich weiterhin Sondergenehmigungen geben.", ru: "People with limited mobility will of course still be able to get special permits." }
    ],
    hard: [
      { speaker: "Logistikchef", de: "Frau Bürgermeisterin, die geplante Sperrung der Einkaufsmeile für Lieferwagen ab 10 Uhr vormittags gefährdet unsere Lieferketten massiv.", ru: "Madam Mayor, the planned closure of the shopping street to delivery vans from 10 a.m. is a massive threat to our supply chains." },
      { speaker: "Bürgermeisterin", de: "Herr Weber, wir müssen die Lärmbelästigung und Gefährdung der Passanten während der Kernöffnungszeiten minimieren. Daran führt kein Weg vorbei.", ru: "Mr. Weber, we have to minimize noise pollution and the danger to pedestrians during core opening hours. There's no way around it." },
      { speaker: "Logistikchef", de: "Das erfordert aber eine komplette Umstrukturierung unserer Schichtpläne. Das ist kurzfristig wirtschaftlich nicht tragbar.", ru: "But that requires a complete restructuring of our shift schedules. In the short term, that's not economically viable." },
      { speaker: "Bürgermeisterin", de: "Wir bieten städtische Subventionen an, wenn Sie auf elektrische Lastenräder für die Feinverteilung auf der letzten Meile umstellen.", ru: "We're offering city subsidies if you switch to electric cargo bikes for last-mile distribution." },
      { speaker: "Logistikchef", de: "Die Kapazität eines Lastenrads ersetzt aber keinen 7,5-Tonner. Wir benötigen zumindest dedizierte Ladezonen an den Knotenpunkten.", ru: "But the capacity of a cargo bike is no substitute for a 7.5-ton truck. We need dedicated loading zones at the hubs at the very least." },
      { speaker: "Bürgermeisterin", de: "Darüber lässt sich verhandeln. Lassen Sie uns die Entwürfe für die Mikro-Depots am Stadtrand evaluieren.", ru: "That's open to negotiation. Let's evaluate the plans for the micro-depots on the edge of the city." }
    ]
  };
  var QUIZ_DATA = [
    {
      question: "Was versteht man unter dem Begriff 'Flächengerechtigkeit' im Kontext der Stadtplanung?",
      options: [
        "Die gleiche Bezahlung für Bauarbeiter in der Stadt.",
        "Eine faire Verteilung des städtischen Raums zwischen allen Verkehrsteilnehmern.",
        "Der Bau von gleich großen Wohnungen für alle Bürger.",
        "Die Abschaffung von öffentlichen Parks zugunsten von Parkplätzen."
      ],
      correctAnswer: 1,
      explanation: "The correct answer is 2. In urban planning, 'Flächengerechtigkeit' (fair distribution of space) means that space is shared out fairly. In car-centered cities, roads and parking lots take up most of it, and pedestrians and cyclists are left with little. The idea is to give part of this space (Fläche) back to people."
    },
    {
      question: "Welches Verb passt am besten in die Lücke: 'Die Politiker möchten den Umstieg auf öffentliche Verkehrsmittel _______.'?",
      options: [
        "reduzieren",
        "verweigern",
        "fördern",
        "verbieten"
      ],
      correctAnswer: 2,
      explanation: "The correct answer is 3: 'fördern' (to promote, to encourage). The politicians want to encourage the switch (Umstieg) to public transportation. The other verbs are negative (reduzieren: to reduce, verweigern: to refuse, verbieten: to ban)."
    },
    {
      question: "Warum befürchtet der lokale Einzelhandel (aus dem Lesetext) oft Umsatzrückgänge?",
      options: [
        "Weil die Mieten in der Innenstadt zu hoch sind.",
        "Weil sie denken, dass kaufkräftige Kunden wegen der schlechteren Erreichbarkeit mit dem Auto wegbleiben.",
        "Weil die Produkte online viel billiger sind.",
        "Weil es in der autofreien Zone keine Geschäfte mehr geben darf."
      ],
      correctAnswer: 1,
      explanation: "The correct answer is 2. The text says: 'Insbesondere der lokale Einzelhandel artikuliert häufig tiefe Besorgnis... getrieben von der Befürchtung, dass eine erschwerte Erreichbarkeit zahlungskräftige Kundschaft fernhalten könnte.' Store owners are afraid that customers with cars won't be able to reach them."
    },
    {
      question: "Grammatik: 'Wenn die Innenstadt autofrei _______, _______ die Lebensqualität steigen.' (Konjunktiv II)",
      options: [
        "ist / wird",
        "wäre / würde",
        "war / wurde",
        "sei / werde"
      ],
      correctAnswer: 1,
      explanation: "The correct answer is 2. This is an unreal conditional sentence in the present (Irrealis). It uses the Konjunktiv II: 'Wenn die Innenstadt autofrei wäre (if it were), würde die Lebensqualität steigen (the quality of life would improve)'."
    },
    {
      question: "Was ist ein Synonym für 'motorisierter Individualverkehr (MIV)'?",
      options: [
        "Die Straßenbahn",
        "Das private Auto",
        "Der Fußgängerverkehr",
        "Das Fahrrad"
      ],
      correctAnswer: 1,
      explanation: "The correct answer is 2. 'Motorisierter Individualverkehr' (private motor traffic) is the official term in administration and urban planning for trips by private car or motorcycle."
    },
    {
      question: "Welche Struktur drückt einen Zweck aus (Zwecksatz)? 'Wir bauen neue Radwege, _______.'",
      options: [
        "weil wir die Luftverschmutzung reduzieren wollen",
        "obwohl es sehr teuer ist",
        "um die Verkehrssicherheit für Radfahrer zu erhöhen",
        "sodass die Autos langsamer fahren müssen"
      ],
      correctAnswer: 2,
      explanation: "The correct answer is 3. The construction 'um ... zu + Infinitiv' expresses a purpose (in order to do something). 'weil' expresses a reason (because), 'obwohl' a concession (although), 'sodass' a result (so that)."
    }
  ];
  var PERSONAS = [
    { id: "mayor", name: "Bürgermeisterin Weber", role: "Du bist die Bürgermeisterin einer deutschen Großstadt. Du bist streng, formell (benutzt 'Sie') und verteidigst dein Konzept der autofreien Innenstadt auf B2-C1 Niveau. Du argumentierst mit Klimaschutz und Lebensqualität, bist aber offen für konstruktive Kritik.", avatar: "👩‍💼", desc: "A strict politician who defends her reforms (formal, 'Sie')" },
    { id: "shopowner", name: "Bäcker Müller", role: "Du bist ein besorgter Bäckermeister in der Innenstadt. Du sprichst formell/höflich (benutzt 'Sie'), machst dir aber große Sorgen (B2 Niveau), dass deine Lieferanten nicht mehr durchkommen und die Kunden wegbleiben wegen der Straßensperrungen.", avatar: "👨‍🍳", desc: "A bakery owner worried about deliveries (polite, 'Sie')" },
    { id: "activist", name: "Aktivist Leon", role: "Du bist ein leidenschaftlicher Umweltaktivist (25 Jahre alt). Du benutzt 'du', bist idealistisch und forderst radikale Veränderungen (C1 Niveau). Autos sind für dich das absolute Böse. Du forderst sofortige Emissionsfreiheit.", avatar: "🌱", desc: "A radical eco-activist who demands action (informal, 'du')" }
  ];
  var GlassCard = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] rounded-3xl p-6 ${className}`, children });
  var AudioButton = ({ text, className = "" }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          playTTS(text, setLoading);
        },
        disabled: loading,
        className: `p-2 rounded-full bg-white/50 hover:bg-white/80 transition-all text-blue-600 shadow-sm active:scale-95 ${className}`,
        children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
      }
    );
  };
  var VocabSection = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("words");
    const VocabItem = ({ item }) => {
      const [expanded, setExpanded] = (0, import_react4.useState)(false);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => setExpanded(!expanded),
            className: "bg-white/50 hover:bg-white/70 backdrop-blur-md border border-white/50 rounded-2xl p-4 cursor-pointer transition-all flex items-center justify-between shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-100/50 rounded-xl text-blue-600", children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800", children: item.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.de })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 font-mono text-sm", children: item.tr }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-700 font-medium mt-1", children: item.ru })
                ] })
              ] }),
              expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-gray-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-gray-400" })
            ]
          }
        ),
        expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 ml-4 md:ml-16 p-4 bg-white/30 border border-white/40 rounded-2xl animate-fade-in", children: item.ex.map((example, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 last:mb-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: example.de, className: "w-8 h-8 p-1.5" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 font-medium", children: example.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 text-sm", children: example.ru })
          ] })
        ] }) }, idx)) })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-extrabold mb-6 text-gray-800 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-500 w-8 h-8" }),
        "Advanced vocabulary (B2-C1)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab("words"),
            className: `px-6 py-2 rounded-full font-bold transition-all ${activeTab === "words" ? "bg-blue-500 text-white shadow-md" : "bg-white/50 text-gray-600 hover:bg-white/70"}`,
            children: "20 terms"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab("phrases"),
            className: `px-6 py-2 rounded-full font-bold transition-all ${activeTab === "phrases" ? "bg-purple-500 text-white shadow-md" : "bg-white/50 text-gray-600 hover:bg-white/70"}`,
            children: "15 expressions"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: (activeTab === "words" ? VOCAB_WORDS : VOCAB_PHRASES).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabItem, { item }, idx)) })
    ] });
  };
  var ReadingSection = () => {
    const [showRu, setShowRu] = (0, import_react4.useState)(Array(READING_TEXT.length).fill(false));
    const fullTextDe = READING_TEXT.map((s) => s.de).join(" ");
    const toggleTranslation = (idx) => {
      const newArr = [...showRu];
      newArr[idx] = !newArr[idx];
      setShowRu(newArr);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-extrabold text-gray-800 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "text-emerald-500 w-8 h-8" }),
          "Authentic text"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-gray-600", children: "Play the article:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: fullTextDe, className: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mb-6 bg-white/30 p-3 rounded-xl inline-block", children: "💡 Tap any sentence to see a professional translation." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: READING_TEXT.map((sentence, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "p",
          {
            onClick: () => toggleTranslation(idx),
            className: "text-lg text-gray-800 leading-relaxed cursor-pointer hover:bg-white/40 p-2 rounded-xl transition-all",
            children: sentence.de
          }
        ),
        showRu[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-md text-emerald-700 bg-emerald-50/50 p-3 rounded-xl mt-2 ml-4 border-l-4 border-emerald-400 animate-fade-in shadow-sm", children: sentence.ru })
      ] }, idx)) })
    ] });
  };
  var DialogSection = () => {
    const [level, setLevel] = (0, import_react4.useState)("basic");
    const tabs = [
      { id: "basic", label: "Basic (B1-B2)" },
      { id: "medium", label: "Intermediate (B2)" },
      { id: "hard", label: "Advanced (C1)" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-extrabold mb-6 text-gray-800 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-pink-500 w-8 h-8" }),
        "Story dialogues"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 mb-6", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setLevel(tab.id),
          className: `px-5 py-2 rounded-full font-bold transition-all ${level === tab.id ? "bg-pink-500 text-white shadow-md" : "bg-white/50 text-gray-600 hover:bg-white/70"}`,
          children: tab.label
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-4", children: DIALOGS[level].map((line, idx) => {
        const isA = idx % 2 === 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex w-full ${isA ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] p-4 rounded-3xl shadow-sm border border-white/60 relative ${isA ? "bg-white/70 rounded-tl-sm" : "bg-pink-100/70 rounded-tr-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, className: "w-8 h-8 p-1.5" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase tracking-wider text-gray-400 mb-1 block", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-800 font-medium", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-600 mt-2 pt-2 border-t border-gray-200/50", children: line.ru })
          ] })
        ] }) }) }, idx);
      }) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [finished, setFinished] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (showExplanation) return;
      setSelectedOpt(idx);
      setShowExplanation(true);
      if (idx === QUIZ_DATA[currentQ].correctAnswer) {
        setScore(score + 1);
      }
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOpt(null);
        setShowExplanation(false);
      } else {
        setFinished(true);
      }
    };
    if (finished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "text-center py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "w-20 h-20 text-green-500 mx-auto mb-4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-extrabold text-gray-800 mb-2", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-gray-600 mb-6", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrentQ(0);
              setScore(0);
              setFinished(false);
              setSelectedOpt(null);
              setShowExplanation(false);
            },
            className: "px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105",
            children: "Take it again"
          }
        )
      ] });
    }
    const q = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-extrabold text-gray-800 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "text-orange-500 w-8 h-8" }),
          "Language quiz (B2-C1)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-orange-100 text-orange-800 px-4 py-1 rounded-full font-bold", children: [
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 rounded-2xl p-6 mb-6 shadow-inner border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800 mb-4", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "bg-white/80 hover:bg-white text-gray-700 border-transparent";
          if (showExplanation) {
            if (idx === q.correctAnswer) btnClass = "bg-green-100 border-green-500 text-green-800";
            else if (idx === selectedOpt) btnClass = "bg-red-100 border-red-500 text-red-800";
            else btnClass = "bg-white/40 text-gray-400 cursor-not-allowed border-transparent";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: showExplanation,
              className: `w-full text-left p-4 rounded-xl border-2 font-medium transition-all shadow-sm ${btnClass}`,
              children: opt
            },
            idx
          );
        }) })
      ] }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-5 rounded-2xl mb-6 ${selectedOpt === q.correctAnswer ? "bg-green-50 text-green-800 border border-green-200" : "bg-orange-50 text-orange-900 border border-orange-200"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold mb-2 text-lg", children: "Explanation:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: nextQ,
            className: "w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-95",
            children: currentQ < QUIZ_DATA.length - 1 ? "Next question" : "Finish the quiz"
          }
        )
      ] })
    ] });
  };
  var ChatSection = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo! Ich bin ${activePersona.name}. Lass uns über die Verkehrswende sprechen. (Auf Deutsch, bitte!)`
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    const sendMessage = async () => {
      if (!input.trim() || isTyping) return;
      if (!API_KEY) {
        alert("Add your API_KEY to use the chat!");
        return;
      }
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText }];
      setMessages(newMessages);
      setIsTyping(true);
      try {
        const geminiHistory = newMessages.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: {
            parts: [{ text: `Du bist ein interaktiver Chatbot für Deutschlerner (Niveau B2-C1). Thema: Autofreie Innenstädte und Mobilität der Zukunft. ${activePersona.role} Reagiere authentisch, bleibe in deiner Rolle. Antworte in 2-4 Sätzen. Korrigiere den User nicht explizit, antworte einfach flüssig.` }]
          },
          contents: geminiHistory
        };
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const aiText = response.candidates?.[0]?.content?.parts?.[0]?.text || "Entschuldigung, ich konnte nicht antworten.";
        setMessages([...newMessages, { role: "model", text: aiText }]);
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages([...newMessages, { role: "model", text: "[Systemfehler: Die Verbindung zum Server ist fehlgeschlagen.]" }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col h-[700px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-extrabold mb-4 text-gray-800 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-indigo-500 w-8 h-8" }),
        "Role-play practice"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-4 mb-2", children: PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActivePersona(p),
          className: `flex items-center gap-2 px-4 py-2 rounded-2xl min-w-[200px] text-left transition-all border ${activePersona.id === p.id ? "bg-indigo-500 text-white border-indigo-600 shadow-md" : "bg-white/50 text-gray-700 border-white hover:bg-white/80"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl", children: p.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "overflow-hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold truncate", children: p.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-80 truncate", children: p.desc })
            ] })
          ]
        },
        p.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/40 border border-white/50 rounded-3xl p-4 overflow-y-auto mb-4 flex flex-col gap-4 shadow-inner", children: [
        messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex w-full ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] p-4 rounded-3xl shadow-sm relative ${m.role === "user" ? "bg-indigo-500 text-white rounded-tr-sm" : "bg-white text-gray-800 border border-white rounded-tl-sm"}`, children: [
          m.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-2 -top-2 bg-indigo-100 rounded-full p-1 shadow-sm border border-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: activePersona.avatar }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-md leading-relaxed break-words", children: m.text }),
            m.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: m.text, className: "w-8 h-8 p-1.5 flex-shrink-0 bg-gray-100 hover:bg-gray-200" })
          ] })
        ] }) }, i)),
        isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-white p-4 rounded-3xl rounded-tl-sm shadow-sm flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: activePersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 bg-white/50 p-2 rounded-full border border-white/60 shadow-sm backdrop-blur-md", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && sendMessage(),
            placeholder: "Ihre Antwort auf Deutsch...",
            className: "flex-1 bg-transparent px-4 py-2 outline-none text-gray-800 placeholder-gray-500 font-medium"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: sendMessage,
            disabled: isTyping || !input.trim(),
            className: "bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white p-3 rounded-full transition-all shadow-md active:scale-95",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
          }
        )
      ] })
    ] });
  };
  function App() {
    const [activeModule, setActiveModule] = (0, import_react4.useState)("vocab");
    const [heroBg, setHeroBg] = (0, import_react4.useState)(null);
    const MODULES = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" }) },
      { id: "reading", label: "Reading", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5" }) },
      { id: "dialogs", label: "Dialogues", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5" }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "w-5 h-5" }) },
      { id: "chat", label: "Chat practice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5" }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gradient-to-br from-indigo-100 via-teal-50 to-emerald-100 font-sans text-gray-900 pb-12 selection:bg-teal-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: "relative h-64 md:h-80 flex items-center justify-center overflow-hidden mb-8",
          style: heroBg ? { backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" } : {},
          children: [
            !heroBg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-teal-400 via-emerald-400 to-indigo-400 opacity-60" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/20 backdrop-blur-sm" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-emerald-900 font-bold tracking-wide text-sm mb-4 shadow-sm", children: "NIVEAU B2 - C1" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-2", children: "Autofreie Innenstädte" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-white/90 font-medium drop-shadow-md", children: "The future of mobility" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 md:px-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-2 md:gap-4 mb-8", children: MODULES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveModule(m.id),
            className: `flex items-center gap-2 px-5 py-3 rounded-2xl font-bold transition-all duration-300 backdrop-blur-md ${activeModule === m.id ? "bg-white/80 text-teal-700 shadow-lg scale-105 border border-white" : "bg-white/30 text-gray-600 hover:bg-white/60 border border-transparent"}`,
            children: [
              m.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden md:inline", children: m.label })
            ]
          },
          m.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "transition-all duration-500 ease-in-out", children: [
          activeModule === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, {}),
          activeModule === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
          activeModule === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSection, {}),
          activeModule === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeModule === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-16 text-center text-gray-500 font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2026 by Stellas Language" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
