/* calling-the-insurance */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData = {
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
  __iconData.node;
  var Award = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/banknote.mjs
  var __iconData2 = {
    name: "banknote",
    size: 24,
    node: [
      ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
      ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
    ]
  };
  __iconData2.node;
  var Banknote = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData4 = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData4.node;
  var Calendar = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/camera.mjs
  var __iconData5 = {
    name: "camera",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
          key: "18u6gg"
        }
      ],
      ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
    ]
  };
  __iconData5.node;
  var Camera = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Car = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData8 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData8.node;
  var CircleExclamationPoint = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Coffee = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-handshake.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var HeartHandshake = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone-call.mjs
  var __iconData16 = {
    name: "phone-call",
    size: 24,
    node: [
      ["path", { d: "M13 2a9 9 0 0 1 9 9", key: "1itnx2" }],
      ["path", { d: "M13 6a5 5 0 0 1 5 5", key: "11nki7" }],
      [
        "path",
        {
          d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
          key: "9njp5v"
        }
      ]
    ]
  };
  __iconData16.node;
  var PhoneCall = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs
  var __iconData17 = {
    name: "phone",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
          key: "9njp5v"
        }
      ]
    ]
  };
  __iconData17.node;
  var Phone = createLucideIcon(__iconData17);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var ShieldCheck = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/siren.mjs
  var __iconData20 = {
    name: "siren",
    size: 24,
    node: [
      ["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6", key: "pcx96s" }],
      [
        "path",
        {
          d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z",
          key: "1b4s83"
        }
      ],
      ["path", { d: "M21 12h1", key: "jtio3y" }],
      ["path", { d: "M18.5 4.5 18 5", key: "g5sp9y" }],
      ["path", { d: "M2 12h1", key: "1uaihz" }],
      ["path", { d: "M12 2v1", key: "11qlp1" }],
      ["path", { d: "m4.929 4.929.707.707", key: "1i51kw" }],
      ["path", { d: "M12 12v6", key: "3ahymv" }]
    ]
  };
  __iconData20.node;
  var Siren = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Sparkles = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/thumbs-up.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var ThumbsUp = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/umbrella.mjs
  var __iconData24 = {
    name: "umbrella",
    size: 24,
    node: [
      ["path", { d: "M12 13v7a2 2 0 0 0 4 0", key: "rpgb42" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      [
        "path",
        {
          d: "M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z",
          key: "124nyo"
        }
      ]
    ]
  };
  __iconData24.node;
  var Umbrella = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData25 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData25.node;
  var User = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var Volume2 = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-x.mjs
  var __iconData27 = {
    name: "volume-x",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
          key: "1p7khw"
        }
      ],
      ["path", { d: "m16.5 14.5 5-5", key: "cul3yw" }],
      ["path", { d: "m16.5 9.5 5 5", key: "1akey5" }]
    ]
  };
  __iconData27.node;
  var VolumeX = createLucideIcon(__iconData27);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate) => {
    const header = new ArrayBuffer(44);
    const view = new DataView(header);
    const totalDataLen = pcmData.length;
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + totalDataLen, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, totalDataLen, true);
    const wavBody = new Uint8Array(header.byteLength + totalDataLen);
    wavBody.set(new Uint8Array(header), 0);
    wavBody.set(new Uint8Array(pcmData), header.byteLength);
    return wavBody.buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var generateImage = async (prompt) => {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const delays = [1e3, 2e3, 4e3];
    for (let i = 0; i <= delays.length; i++) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            instances: [{ prompt }],
            parameters: { sampleCount: 1 }
          })
        });
        if (!response.ok) throw new Error(`Image API Error: ${response.status}`);
        const data = await response.json();
        if (data.predictions && data.predictions[0]?.bytesBase64Encoded) {
          return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
        }
        throw new Error("No image data received");
      } catch (err) {
        if (i === delays.length) {
          console.error("Image generation failed after retries", err);
          return null;
        }
        await new Promise((r) => setTimeout(r, delays[i]));
      }
    }
  };
  var generateSpeech = async (text, setAudioSrc, setLoadingId, id) => {
    if (!API_KEY) {
      console.warn("API Key is missing. TTS will not work.");
      return;
    }
    setLoadingId(id);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" }
          }
        }
      }
    };
    const delays = [1e3, 2e3, 4e3];
    for (let i = 0; i <= delays.length; i++) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error(`TTS API Error: ${response.status}`);
        const data = await response.json();
        const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inlineData) {
          let sampleRate = 24e3;
          if (inlineData.mimeType) {
            const match = inlineData.mimeType.match(/rate=(\d+)/);
            if (match && match[1]) {
              sampleRate = parseInt(match[1], 10);
            }
          }
          const binaryString = atob(inlineData.data.replace(/\s/g, ""));
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let j = 0; j < len; j++) {
            bytes[j] = binaryString.charCodeAt(j);
          }
          const wavBuffer = pcmToWav(bytes, sampleRate);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const audioUrl = URL.createObjectURL(blob);
          setAudioSrc(audioUrl);
          setLoadingId(null);
          return;
        }
        throw new Error("No audio data in response");
      } catch (err) {
        if (i === delays.length) {
          console.error("TTS failed completely:", err);
          setLoadingId("error-" + id);
          setTimeout(() => setLoadingId(null), 3e3);
        }
        await new Promise((r) => setTimeout(r, delays[i]));
      }
    }
  };
  var VOCAB_GROUPS = [
    {
      title: "The basics (Die Basis)",
      icon: ShieldCheck,
      color: "rose",
      items: [
        { de: "Die Versicherung", ru: "Insurance", tr: "dee fair-ZIKH-uh-roong", type: "word", icon: Umbrella },
        { de: "Der Schaden", ru: "Damage", tr: "dair SHAH-den", type: "word", icon: TriangleExclamationPoint },
        { de: "Der Unfall", ru: "Accident", tr: "dair OON-fahl", type: "word", icon: Car },
        { de: "Der Notfall", ru: "Emergency", tr: "dair NOHT-fahl", type: "word", icon: Siren },
        { de: "Der Schutz", ru: "Protection", tr: "dair shoots", type: "word", icon: ShieldCheck },
        { de: "Die Schuld", ru: "Fault", tr: "dee shoolt", type: "word", icon: CircleExclamationPoint }
      ]
    },
    {
      title: "Paperwork and money (Papierkram)",
      icon: FileText,
      color: "teal",
      items: [
        { de: "Die Police", ru: "Insurance policy", tr: "dee poh-LEE-suh", type: "word", icon: FileText },
        { de: "Die Kundennummer", ru: "Customer number", tr: "dee KOON-den-noo-mah", type: "word", icon: User },
        { de: "Der Vertrag", ru: "Contract", tr: "dair fair-TRAHK", type: "word", icon: Briefcase },
        { de: "Die Rechnung", ru: "Bill", tr: "dee REKH-noong", type: "word", icon: Banknote },
        { de: "Die Kosten", ru: "Costs", tr: "dee KOST-en", type: "word", icon: Banknote },
        { de: "Die Entschädigung", ru: "Compensation", tr: "dee ent-SHEH-di-goong", type: "word", icon: (GiftIcon) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }) },
        // Custom inline or just reuse Sparkles
        { de: "Die Selbstbeteiligung", ru: "Deductible (your share)", tr: "dee ZELPST-buh-ty-li-goong", type: "word", icon: Banknote },
        { de: "Der Bericht", ru: "Report", tr: "dair buh-RIKHT", type: "word", icon: FileText }
      ]
    },
    {
      title: "Actions and details (Aktionen)",
      icon: Camera,
      color: "purple",
      items: [
        { de: "Ich möchte melden", ru: "I'd like to report", tr: "ikh MÖKH-tuh MEL-den", type: "phrase", icon: PhoneCall },
        { de: "Ein Foto machen", ru: "To take a photo", tr: "ine FOH-toh MAHKH-en", type: "phrase", icon: Camera },
        { de: "Das Formular ausfüllen", ru: "To fill out the form", tr: "dahs for-moo-LAR OWS-fül-en", type: "phrase", icon: FileText },
        { de: "Den Schaden beschreiben", ru: "To describe the damage", tr: "dayn SHAH-den buh-SHRY-ben", type: "phrase", icon: FileText },
        { de: "Der Zeuge", ru: "Witness", tr: "dair TSOY-guh", type: "word", icon: User },
        { de: "Der Ort", ru: "Location", tr: "dair ort", type: "word", icon: MapPin },
        { de: "Das Datum", ru: "Date", tr: "dahs DAH-toom", type: "word", icon: Calendar },
        { de: "Die Uhrzeit", ru: "Time", tr: "dee OO-ah-tsyt", type: "word", icon: Clock }
      ]
    },
    {
      title: "Support and feelings (Gefühle)",
      icon: Heart,
      color: "orange",
      items: [
        { de: "Keine Panik", ru: "Don't panic", tr: "KY-nuh PAH-nik", type: "phrase", icon: ThumbsUp },
        { de: "Ich brauche Hilfe", ru: "I need help", tr: "ikh BROW-khuh HIL-fuh", type: "phrase", icon: CircleQuestionMark },
        { de: "Alles wird gut", ru: "Everything will be fine", tr: "AH-les veert goot", type: "phrase", icon: HeartHandshake },
        { de: "Sind Sie verletzt?", ru: "Are you injured?", tr: "zint zee fair-LETST?", type: "phrase", icon: Heart },
        { de: "Keine Sorge", ru: "Don't worry", tr: "KY-nuh ZOR-guh", type: "phrase", icon: HeartHandshake },
        { de: "Vielen Dank", ru: "Thank you very much", tr: "FEE-len dahnk", type: "phrase", icon: ThumbsUp },
        { de: "Rufen Sie zurück", ru: "Call back", tr: "ROO-fen zee tsoo-RÜK", type: "phrase", icon: PhoneCall }
      ]
    }
  ];
  var STORY_SEGMENTS = [
    {
      text: "It was a cozy Sunday morning. I was sitting in my favorite café, “Lichtblick”, enjoying the smell of a fresh croissant. My laptop was on the table and I was planning to get a little work done. Suddenly the waiter bumped into my table. A cup of cappuccino tipped over, right onto the keyboard! For a second I felt ",
      inserts: [{ de: "die Panik", text: "panic", tr: "dee PAH-nik" }]
    },
    {
      text: ". But then I took a deep breath and remembered: I have ",
      inserts: [{ de: "eine Versicherung", text: "insurance", tr: "INE-uh fair-ZIKH-uh-roong" }]
    },
    {
      text: ". I stepped out into the soft sunshine and dialed the number. The voice on the line was very calm. “Guten Tag,” I said. “Ich habe ein kleines Problem.” The agent answered very politely: “",
      inserts: [{ de: "Keine Sorge", text: "Don't worry", tr: "KY-nuh ZOR-guh" }, { de: "Wir helfen Ihnen", text: "we'll help you", tr: "vee-ah HEL-fen EE-nen" }]
    },
    {
      text: ".” We sorted it all out quickly. It turned out my policy covers this kind of thing. I hung up feeling relieved. Even when things go wrong, you can find a reason to feel ",
      inserts: [{ de: "sicher", text: "safe", tr: "ZIKH-ah" }, { de: "geschützt", text: "protected", tr: "guh-SHÜTST" }]
    }
  ];
  var DIALOGS = [
    {
      level: "Light",
      title: "Calling a friend (comfort)",
      scenario: "You call a friend right after a small accident. You're a bit shaken, but your friend calms you down.",
      messages: [
        { speaker: "Anna", textDe: "Hallo Lea! Du glaubst nicht, was passiert ist.", textRu: "Hi Lea! You won't believe what happened." },
        { speaker: "Lea", textDe: "Hey Anna, du klingst nervös. Alles okay?", textRu: "Hey Anna, you sound nervous. Is everything okay?" },
        { speaker: "Anna", textDe: "Nicht wirklich. Ich hatte einen kleinen Unfall mit dem Fahrrad.", textRu: "Not really. I had a small accident on my bike." },
        { speaker: "Lea", textDe: "Oh Gott! Bist du verletzt?", textRu: "Oh God! Are you hurt?" },
        { speaker: "Anna", textDe: "Nein, mir geht es gut. Aber mein Rad ist kaputt.", textRu: "No, I'm fine. But my bike is broken." },
        { speaker: "Lea", textDe: "Das Wichtigste ist, dass du gesund bist. Das Rad können wir reparieren.", textRu: "The most important thing is that you're okay. We can fix the bike." },
        { speaker: "Anna", textDe: "Danke, Lea. Das beruhigt mich.", textRu: "Thanks, Lea. That makes me feel better." }
      ]
    },
    {
      level: "Medium",
      title: "First call to the insurance company",
      scenario: "The standard way to report a claim. It's important to answer the agent's questions clearly.",
      messages: [
        { speaker: "Agent", textDe: "Versicherung 'Schutzengel', Müller am Apparat. Guten Tag.", textRu: "“Guardian Angel” Insurance, Müller speaking. Hello." },
        { speaker: "You", textDe: "Guten Tag, Herr Müller. Ich möchte einen Schaden melden.", textRu: "Hello, Mr. Müller. I'd like to report some damage." },
        { speaker: "Agent", textDe: "Gerne. Geht es um ein Auto oder Hausrat?", textRu: "Of course. Is it about a car or your household belongings?" },
        { speaker: "You", textDe: "Es geht um mein Auto. Jemand hat es beschädigt.", textRu: "It's about my car. Someone damaged it." },
        { speaker: "Agent", textDe: "Verstehe. Haben Sie Ihre Versicherungsnummer bereit?", textRu: "I see. Do you have your insurance number ready?" },
        { speaker: "You", textDe: "Ja, einen Moment... Die Nummer ist 123-456-AB.", textRu: "Yes, one moment... The number is 123-456-AB." },
        { speaker: "Agent", textDe: "Danke. Und wann ist der Unfall passiert?", textRu: "Thank you. And when did the accident happen?" },
        { speaker: "You", textDe: "Heute Morgen, gegen 8 Uhr.", textRu: "This morning, around 8 o'clock." },
        { speaker: "Agent", textDe: "Alles klar, ich habe das notiert.", textRu: "All right, I've made a note of that." }
      ]
    },
    {
      level: "Pro",
      title: "Going over the details (water damage)",
      scenario: "A tricky situation: water has leaked into the neighbor's apartment. You need to explain the details and find out which costs are covered.",
      messages: [
        { speaker: "Agent", textDe: "Frau Schmidt, erzählen Sie bitte genau, was passiert ist.", textRu: "Ms. Schmidt, please tell me exactly what happened." },
        { speaker: "You", textDe: "Also, meine Waschmaschine ist ausgelaufen. Das Wasser ist überall.", textRu: "Well, my washing machine leaked. There's water everywhere." },
        { speaker: "Agent", textDe: "Oje. Ist auch die Wohnung unter Ihnen betroffen?", textRu: "Oh dear. Is the apartment below you affected too?" },
        { speaker: "You", textDe: "Ja, leider. Mein Nachbar hat Wasser an der Decke.", textRu: "Yes, unfortunately. My neighbor has water on his ceiling." },
        { speaker: "Agent", textDe: "Das fällt unter die Haftpflichtversicherung. Haben Sie Fotos gemacht?", textRu: "That falls under liability insurance. Did you take photos?" },
        { speaker: "You", textDe: "Ja, ich habe alles fotografiert. Soll ich die Bilder schicken?", textRu: "Yes, I took pictures of everything. Should I send them?" },
        { speaker: "Agent", textDe: "Bitte senden Sie alles per E-Mail. Wir prüfen das schnell.", textRu: "Please send everything by email. We'll check it quickly." },
        { speaker: "You", textDe: "Übernehmen Sie auch die Kosten für die Trocknung?", textRu: "Do you also cover the cost of drying it out?" },
        { speaker: "Agent", textDe: "Das prüft unser Gutachter. Aber meistens ja.", textRu: "Our assessor will look into that. But usually yes." },
        { speaker: "You", textDe: "Vielen Dank, das hilft mir sehr.", textRu: "Thank you very much, that helps me a lot." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you say “I'd like to report some damage”?",
      options: [
        "Ich möchte einen Kaffee trinken",
        "Ich möchte einen Schaden melden",
        "Ich habe keine Lust",
        "Ich möchte tanzen"
      ],
      correct: 1,
      explanation: "The verb “melden” (to report) is the key here. “Schaden” is damage."
    },
    {
      question: "What does “Die Sorge” mean?",
      options: ["Joy", "Surprise", "Worry", "Discount"],
      correct: 2,
      explanation: "In “Keine Sorge” it means “don't worry”, literally “no worry”. A very gentle phrase."
    },
    {
      question: "Which phrase sounds more polite when you ask for something?",
      options: ["Gib mir Geld!", "Ich will bezahlen", "Können Sie mir helfen?", "Ich bin da"],
      correct: 2,
      explanation: "“Können Sie mir helfen?” (Can you help me?) is the perfect way to start talking to an agent."
    },
    {
      question: "The agent asks: “Sind Sie verletzt?” What are they worried about?",
      options: ["Whether you're injured", "Where your car is", "Whether you'd like a coffee", "Your insurance"],
      correct: 0,
      explanation: "“Verletzt” means injured or hurt. It's the standard question after an accident."
    },
    {
      question: "What is “Die Police”?",
      options: ["The police", "A city", "Insurance policy", "A politician"],
      correct: 2,
      explanation: "A false friend! “Die Polizei” is the police. “Die Police” (poh-LEE-suh) is your document, the policy."
    },
    {
      question: "How would you translate “Alles ist gut”?",
      options: ["Everything is bad", "Everything is fine", "Nothing new", "Goodbye"],
      correct: 1,
      explanation: "The most calming phrase there is. Use it to take the tension down a notch."
    }
  ];
  var NavPill = ({ active, onClick, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 ${active ? "bg-white shadow-lg text-rose-400 ring-2 ring-rose-100" : "bg-white/40 text-slate-500 hover:bg-white/60 hover:text-rose-400"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium tracking-wide text-sm", children: label })
      ]
    }
  );
  var AudioPlayer = ({ src }) => {
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      if (src && audioRef.current) {
        audioRef.current.play().catch((e) => console.error("Playback failed:", e));
      }
    }, [src]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef, src, className: "hidden" });
  };
  var VocabCard = ({ item, playSound, isLoading }) => {
    const Icon2 = item.icon || Sparkles;
    const isError = typeof isLoading === "string" && isLoading.startsWith("error");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        onClick: () => !isError && playSound(item.de),
        className: "group relative bg-white/60 backdrop-blur-md rounded-2xl p-5 shadow-sm hover:shadow-xl hover:bg-white/90 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border border-white/50 flex flex-col h-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2.5 rounded-xl bg-gradient-to-br from-white to-slate-50 shadow-inner text-slate-500`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20, strokeWidth: 1.5 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full bg-white shadow-sm transition-opacity ${isLoading ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`, children: isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { size: 16, className: "text-red-400" }) : isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16, className: "animate-spin text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-400" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-800 mb-1 leading-tight", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-xs font-medium mb-3", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-0.5 bg-rose-200 mb-2 rounded-full" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-rose-500 font-medium text-sm leading-snug", children: item.ru })
          ] })
        ]
      }
    );
  };
  var Sprachmix = ({ playSound, loadingId }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-2 mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-700", children: "Story in a café" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Tap the highlighted words to hear them." })
      ] }),
      STORY_SEGMENTS.map((seg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/40 backdrop-blur-sm p-6 rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-shadow", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg text-slate-700 leading-loose", children: [
        seg.text,
        seg.inserts.map((ins, i) => {
          const id = `story-${idx}-${i}`;
          const isError = loadingId === "error-" + id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => playSound(ins.de, id),
              className: `relative group px-3 py-1 rounded-xl transition-all duration-300 ${loadingId === id ? "bg-rose-200 scale-95" : isError ? "bg-red-50 ring-1 ring-red-200" : "bg-white shadow-sm hover:bg-rose-50 hover:scale-105 hover:shadow-md ring-1 ring-rose-100"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-semibold ${isError ? "text-red-400" : "text-rose-500"}`, children: ins.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10", children: [
                  ins.tr,
                  " • ",
                  ins.text
                ] })
              ]
            }
          ) }, i);
        })
      ] }) }, idx))
    ] });
  };
  var DialogBubble = ({ msg, playSound, loadingId, idx }) => {
    const isMe = msg.speaker === "You" || msg.speaker === "Anna";
    const myId = `dia-${idx}`;
    const isError = loadingId === "error-" + myId;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${isMe ? "items-end" : "items-start"} mb-6`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ${isMe ? "bg-gradient-to-br from-rose-200 to-rose-300 text-rose-700" : "bg-white text-slate-600"}`, children: msg.speaker[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => playSound(msg.textDe, myId),
          className: `relative max-w-lg p-5 rounded-2xl text-left transition-all hover:shadow-md ${isMe ? "bg-white/80 text-slate-800 rounded-br-none border border-rose-100/50" : "bg-slate-100/80 text-slate-800 rounded-bl-none border border-white/50"} ${isError ? "ring-2 ring-red-200" : ""}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold text-lg mb-1 leading-snug", children: msg.textDe }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-500 font-light", children: msg.textRu }),
            loadingId === myId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin text-slate-300", size: 14 }) }),
            isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "text-red-300", size: 14 }) })
          ]
        }
      )
    ] }) });
  };
  var ZenBuilder = ({ playSound }) => {
    const [slots, setSlots] = (0, import_react4.useState)({ who: null, what: null, emotion: null });
    const [completed, setCompleted] = (0, import_react4.useState)(false);
    const options = {
      who: [
        { id: "ich", label: "Ich", de: "Ich", ru: "I" },
        { id: "wir", label: "Wir", de: "Wir", ru: "We" }
      ],
      what: [
        { id: "melden", label: "melde einen Schaden", de: "melde einen Schaden", ru: "report damage" },
        { id: "brauche", label: "brauche Hilfe", de: "brauche Hilfe", ru: "need help" }
      ],
      emotion: [
        { id: "ruhig", label: "ganz ruhig", de: "ganz ruhig", ru: "perfectly calmly" },
        { id: "schritt", label: "Schritt für Schritt", de: "Schritt für Schritt", ru: "step by step" }
      ]
    };
    const phrase = slots.who && slots.what && slots.emotion ? `${slots.who.de} ${slots.who.id === "wir" ? slots.what.de.replace(/^(melde|brauche)/, "$1n") : slots.what.de}, ${slots.emotion.de}` : "";
    const handleSelect = (category, item) => {
      setSlots((prev) => ({ ...prev, [category]: item }));
      setCompleted(false);
    };
    (0, import_react4.useEffect)(() => {
      if (slots.who && slots.what && slots.emotion) {
        setCompleted(true);
        const sentence = phrase;
        setTimeout(() => playSound(sentence), 500);
      }
    }, [slots, playSound]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-xl rounded-[40px] p-8 md:p-12 shadow-2xl border border-white/50 text-center relative overflow-hidden", children: [
      completed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-teal-50/50 to-rose-50/50 animate-pulse pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-700 mb-2", children: "Calm moodboard" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "Build your perfect phrase for the call." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs uppercase tracking-widest text-slate-400", children: "Who?" }),
          options.who.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect("who", opt),
              className: `w-full p-4 rounded-2xl transition-all duration-300 ${slots.who?.id === opt.id ? "bg-slate-800 text-white shadow-lg scale-105" : "bg-white/50 text-slate-600 hover:bg-white hover:shadow"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold", children: opt.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-70", children: opt.ru })
              ]
            },
            opt.id
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs uppercase tracking-widest text-slate-400", children: "Action" }),
          options.what.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect("what", opt),
              className: `w-full p-4 rounded-2xl transition-all duration-300 ${slots.what?.id === opt.id ? "bg-rose-400 text-white shadow-lg scale-105" : "bg-white/50 text-slate-600 hover:bg-white hover:shadow"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold", children: opt.label }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-70", children: opt.ru })
              ]
            },
            opt.id
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs uppercase tracking-widest text-slate-400", children: "Mood" }),
          options.emotion.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect("emotion", opt),
              className: `w-full p-4 rounded-2xl transition-all duration-300 ${slots.emotion?.id === opt.id ? "bg-teal-400 text-white shadow-lg scale-105" : "bg-white/50 text-slate-600 hover:bg-white hover:shadow"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold", children: opt.label }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-70", children: opt.ru })
              ]
            },
            opt.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `transition-all duration-700 transform ${completed ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-xl border border-rose-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "text-teal-500" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xl md:text-2xl font-serif text-slate-700", children: [
            phrase,
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playSound(phrase),
              className: "ml-2 p-2 bg-rose-100 rounded-full hover:bg-rose-200 text-rose-500 transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 text-slate-400 italic font-light", children: "You're safe. Everything can be solved." })
      ] })
    ] }) });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [audioSrc, setAudioSrc] = (0, import_react4.useState)(null);
    const [loadingAudioId, setLoadingAudioId] = (0, import_react4.useState)(null);
    const [quizScores, setQuizScores] = (0, import_react4.useState)({});
    (0, import_react4.useEffect)(() => {
      const prompt = "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy";
      generateImage(prompt).then((url) => {
        if (url) setHeroImage(url);
      });
    }, []);
    const handlePlaySound = (0, import_react4.useCallback)((text, id = "global") => {
      generateSpeech(text, setAudioSrc, setLoadingAudioId, id);
    }, []);
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12 animate-fadeIn", children: VOCAB_GROUPS.map((group, groupIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 pl-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-xl bg-${group.color}-100 text-${group.color}-500`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { size: 24 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-700", children: group.title })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5", children: group.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              VocabCard,
              {
                item,
                playSound: handlePlaySound,
                isLoading: loadingAudioId === "global"
              },
              `${groupIdx}-${idx}`
            )) })
          ] }, groupIdx)) });
        case "story":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprachmix, { playSound: handlePlaySound, loadingId: loadingAudioId });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12 animate-fadeIn", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/30 rounded-[40px] p-6 md:p-8 shadow-sm border border-white/60", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-rose-400 uppercase tracking-widest px-2 py-1 bg-rose-50 rounded-lg", children: dialog.level }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-700 mt-2", children: dialog.title })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-white rounded-full shadow-sm text-slate-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 20 }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50/50 rounded-3xl p-6 mb-4 max-h-[500px] overflow-y-auto custom-scrollbar", children: dialog.messages.map((msg, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              DialogBubble,
              {
                msg,
                idx: `${idx}-${mIdx}`,
                playSound: handlePlaySound,
                loadingId: loadingAudioId
              },
              mIdx
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 justify-center text-slate-400 text-sm italic bg-white/40 p-3 rounded-full mx-auto max-w-md", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dialog.scenario })
            ] })
          ] }, idx)) });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn", children: QUIZ_DATA.map((q, idx) => {
            const answered = quizScores[idx] !== void 0;
            const isCorrect = quizScores[idx] === true;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur rounded-3xl p-6 shadow-sm border border-white/50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500", children: idx + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-medium text-slate-700", children: q.question })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: q.options.map((opt, oIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  disabled: answered,
                  onClick: () => {
                    const correct = oIdx === q.correct;
                    setQuizScores((prev) => ({ ...prev, [idx]: correct }));
                    if (correct) handlePlaySound("Richtig!");
                  },
                  className: `w-full text-left p-3 rounded-xl text-sm transition-all ${answered && oIdx === q.correct ? "bg-teal-100 text-teal-800 ring-1 ring-teal-200" : answered && !isCorrect && quizScores[idx] === false && q.options.indexOf(opt) === q.options.indexOf(q.options[q.correct]) ? "bg-teal-50 text-teal-600" : "bg-white hover:bg-slate-50 text-slate-600"} ${answered && !isCorrect && oIdx !== q.correct ? "opacity-50" : ""}`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                    answered && oIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16, className: "text-teal-500" })
                  ] })
                },
                oIdx
              )) }),
              answered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 p-4 rounded-xl text-sm ${isCorrect ? "bg-teal-50 text-teal-700" : "bg-rose-50 text-rose-700"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: isCorrect ? "Correct! ✨" : "Almost... 🌱" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explanation })
              ] })
            ] }, idx);
          }) });
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZenBuilder, { playSound: handlePlaySound });
        default:
          return null;
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#FDFCFD] font-sans selection:bg-rose-100 selection:text-rose-600", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { src: audioSrc }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 z-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-100/40 rounded-full blur-[100px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-teal-100/40 rounded-full blur-[80px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-purple-100/30 rounded-full blur-[60px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col min-h-screen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "mb-12 text-center md:text-left md:flex md:items-end md:justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-3 py-1 bg-white/60 rounded-full mb-4 border border-rose-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Umbrella, { size: 14, className: "text-rose-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs uppercase tracking-widest text-slate-500 font-semibold", children: "Stellas Deutsch" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-extrabold text-slate-800 tracking-tight mb-2", children: [
              "Calling your insurance company ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-400 font-serif italic", children: "without stress" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 max-w-md text-lg", children: "Learn German in a cozy atmosphere. Everything can be solved, everything is safe." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:block w-32 h-32 rounded-[2rem] overflow-hidden shadow-lg rotate-3 hover:rotate-0 transition-transform duration-500 bg-white", children: heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Cozy Study", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-rose-50 text-rose-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, {}) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "flex flex-wrap gap-2 mb-10 pb-4 overflow-x-auto custom-scrollbar md:justify-start justify-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavPill, { active: activeTab === "vocab", onClick: () => setActiveTab("vocab"), icon: Award, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavPill, { active: activeTab === "story", onClick: () => setActiveTab("story"), icon: Coffee, label: "Story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavPill, { active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs"), icon: Phone, label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavPill, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: CircleCheck, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavPill, { active: activeTab === "wow", onClick: () => setActiveTab("wow"), icon: Sparkles, label: "Zen Mode" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "flex-grow", children: renderContent() }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 pt-8 border-t border-slate-100 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-6 py-2 rounded-full bg-white/40 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 font-medium tracking-wide", children: "Made in 2025 Stellas Deutsch" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @import url('../app-kit/fonts/d135bf0d71.css');
        
        body {
          font-family: 'Inter', sans-serif;
        }
        h1, .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #E2E8F0;
          border-radius: 20px;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
