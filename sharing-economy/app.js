/* sharing-economy */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData = {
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
  __iconData.node;
  var BookOpen = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var Bot = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var Car = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData4 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData4.node;
  var ChevronDown = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData5 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData5.node;
  var ChevronUp = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData6 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData6.node;
  var CircleCheckBig = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData7 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData7.node;
  var CircleQuestionMark = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData8 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData8.node;
  var CircleX = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cpu.mjs
  var __iconData9 = {
    name: "cpu",
    size: 24,
    node: [
      ["path", { d: "M12 20v2", key: "1lh1kg" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "M17 20v2", key: "1rnc9c" }],
      ["path", { d: "M17 2v2", key: "11trls" }],
      ["path", { d: "M2 12h2", key: "1t8f8n" }],
      ["path", { d: "M2 17h2", key: "7oei6x" }],
      ["path", { d: "M2 7h2", key: "asdhe0" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "M20 17h2", key: "1fpfkl" }],
      ["path", { d: "M20 7h2", key: "1o8tra" }],
      ["path", { d: "M7 20v2", key: "4gnj0m" }],
      ["path", { d: "M7 2v2", key: "1i4yhu" }],
      ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
      ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
    ]
  };
  __iconData9.node;
  var Cpu = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData11 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData11.node;
  var Globe = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var House = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData13 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData13.node;
  var Info = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Leaf = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var MessageSquare = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Play = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Scale = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Send = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var ShoppingBag = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData20 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData20.node;
  var TrendingUp = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData22 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData22.node;
  var User = createLucideIcon(__iconData22);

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
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithBackoff = async (url, options, maxRetries = 5) => {
    const delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await sleep(delays[i]);
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const buffer = new ArrayBuffer(44 + (pcmData.byteLength ?? pcmData.length));
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + (pcmData.byteLength ?? pcmData.length), true);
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
    view.setUint32(40, pcmData.byteLength ?? pcmData.length, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer);
    wavBytes.set(pcmBytes, 44);
    return buffer;
  };
  var playTTS = async (text, voice = "Kore") => {
    if (!API_KEY) {
      alert("API ключ не установлен. Озвучка недоступна.");
      return;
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
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        }
      );
      const base64Pcm = response.candidates[0]?.content?.parts[0]?.inlineData?.data;
      if (!base64Pcm) throw new Error("Аудио данные не получены");
      const binaryString = atob(base64Pcm);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const wavBuffer = pcmToWav(bytes.buffer, 24e3);
      const blob = new Blob([wavBuffer], { type: "audio/wav" });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    } catch (error) {
      console.error("Ошибка TTS:", error);
    }
  };
  var vocabularyData = {
    words: [
      { word: "die Sharing Economy", tr: "[ˈʃɛːʁɪŋ eˈkɔnəmi]", translation: "экономика совместного потребления", icon: Globe, examples: [
        { de: "Die Sharing Economy hat das Potenzial, den Ressourcenverbrauch in Großstädten drastisch zu reduzieren.", ru: "Экономика совместного потребления имеет потенциал радикально сократить потребление ресурсов в мегаполисах." }
      ] },
      { word: "das Carsharing", tr: "[ˈkaːɐ̯ˌʃɛːʁɪŋ]", translation: "каршеринг", icon: Car, examples: [
        { de: "Beim Carsharing entfallen die hohen Fixkosten für Versicherung und Instandhaltung eines eigenen Fahrzeugs.", ru: "При каршеринге отпадают высокие постоянные расходы на страховку и техническое обслуживание собственного автомобиля." }
      ] },
      { word: "die Ressourcenknappheit", tr: "[ʁɛˈsʊʁsn̩ˌknaphaɪ̯t]", translation: "нехватка ресурсов", icon: Leaf, examples: [
        { de: "Angesichts der zunehmenden Ressourcenknappheit müssen wir dringend nachhaltigere Konsummuster entwickeln.", ru: "Ввиду растущей нехватки ресурсов нам необходимо срочно развивать более устойчивые модели потребления." }
      ] },
      { word: "die Nachhaltigkeit", tr: "[ˈnaːxˌhaltɪçkaɪ̯t]", translation: "устойчивое развитие, экологичность", icon: Leaf, examples: [
        { de: "Viele Start-ups schreiben sich das Prinzip der Nachhaltigkeit auf die Fahnen, handeln aber oft rein profitorientiert.", ru: "Многие стартапы провозглашают принцип устойчивого развития, но часто действуют исключительно ради прибыли." }
      ] },
      { word: "die Gentrifizierung", tr: "[ˌdʒɛntʁifiˈt͡siːʁʊŋ]", translation: "джентрификация", icon: House, examples: [
        { de: "Kritiker werfen Plattformen wie Airbnb vor, die Gentrifizierung in beliebten Stadtvierteln massiv zu beschleunigen.", ru: "Критики обвиняют платформы вроде Airbnb в том, что они массово ускоряют джентрификацию в популярных районах." }
      ] },
      { word: "die Zweckentfremdung", tr: "[ˈt͡svɛkʔɛntˌfʁɛmdʊŋ]", translation: "нецелевое использование", icon: TriangleExclamationPoint, examples: [
        { de: "Das Gesetz gegen die Zweckentfremdung von Wohnraum soll verhindern, dass Wohnungen dauerhaft an Touristen vermietet werden.", ru: "Закон против нецелевого использования жилья должен предотвратить постоянную сдачу квартир туристам." }
      ] },
      { word: "die Regulierungslücke", tr: "[ʁeɡuˈliːʁʊŋsˌlʏkə]", translation: "пробел в регулировании", icon: Scale, examples: [
        { de: "Innovative Geschäftsmodelle nutzen oft Regulierungslücken aus, bevor der Gesetzgeber reagieren kann.", ru: "Инновационные бизнес-модели часто используют пробелы в регулировании до того, как законодатель успеет отреагировать." }
      ] },
      { word: "die Plattformökonomie", tr: "[ˈplatfɔʁmʔøkonomiː]", translation: "платформенная экономика", icon: Cpu, examples: [
        { de: "In der Plattformökonomie kontrollieren wenige große Akteure den Zugang zu Dienstleistungen und Daten.", ru: "В платформенной экономике несколько крупных игроков контролируют доступ к услугам и данным." }
      ] },
      { word: "unlauterer Wettbewerb", tr: "[ˈʊnˌlaʊ̯təʁɐ ˈvɛtbəˌvɛʁp]", translation: "недобросовестная конкуренция", icon: TrendingUp, examples: [
        { de: "Taxifahrer demonstrieren gegen Uber und sprechen von unlauterem Wettbewerb, da das Unternehmen keine Sozialabgaben zahlt.", ru: "Таксисты протестуют против Uber и говорят о недобросовестной конкуренции, так как компания не платит социальные взносы." }
      ] },
      { word: "das Geschäftsmodell", tr: "[ɡəˈʃɛft͡smoˌdɛl]", translation: "бизнес-модель", icon: ShoppingBag, examples: [
        { de: "Das Geschäftsmodell basiert darauf, ungenutzte Kapazitäten effizienter auszulasten und zu monetarisieren.", ru: "Эта бизнес-модель основана на более эффективном использовании и монетизации неиспользуемых мощностей." }
      ] },
      { word: "die Gewinnmaximierung", tr: "[ɡəˈvɪnˌmaksimiːʁʊŋ]", translation: "максимизация прибыли", icon: TrendingUp, examples: [
        { de: "Oftmals rückt der ursprüngliche Gedanke des Teilens zugunsten reiner Gewinnmaximierung in den Hintergrund.", ru: "Зачастую первоначальная идея совместного использования отходит на второй план в пользу чистой максимизации прибыли." }
      ] },
      { word: "der Leerstand", tr: "[ˈleːɐ̯ˌʃtant]", translation: "пустующая недвижимость", icon: House, examples: [
        { de: "Um den Leerstand in der Innenstadt zu bekämpfen, fördert die Kommune Konzepte zur Zwischennutzung.", ru: "Для борьбы с пустующими зданиями в центре города муниципалитет поддерживает концепции временного использования." }
      ] },
      { word: "die Kosteneinsparung", tr: "[ˈkɔstn̩ˌʔaɪ̯nʃpaːʁʊŋ]", translation: "снижение затрат, экономия", icon: TrendingUp, examples: [
        { de: "Für viele Nutzer ist die enorme Kosteneinsparung der primäre Grund, auf Sharing-Angebote zurückzugreifen.", ru: "Для многих пользователей огромная экономия затрат является главной причиной использования предложений шеринга." }
      ] },
      { word: "das Monopol", tr: "[monoˈpoːl]", translation: "монополия", icon: Scale, examples: [
        { de: "Experten warnen vor der Entstehung neuer Monopole, die langfristig die Preise diktieren könnten.", ru: "Эксперты предупреждают о возникновении новых монополий, которые в долгосрочной перспективе смогут диктовать цены." }
      ] },
      { word: "das Prekariat", tr: "[pʁekaˈʁi̯aːt]", translation: "прекариат (слой с нестабильной занятостью)", icon: TriangleExclamationPoint, examples: [
        { de: "Die sogenannten Gig-Worker gehören oft zum Prekariat, da sie weder soziale Absicherung noch geregelte Arbeitszeiten haben.", ru: "Так называемые 'гиг-работники' часто относятся к прекариату, поскольку у них нет ни социальной защиты, ни регулируемого рабочего времени." }
      ] },
      { word: "die Übernutzung", tr: "[yːbɐˈnʊt͡sʊŋ]", translation: "чрезмерное использование", icon: TriangleExclamationPoint, examples: [
        { de: "Die Übernutzung von Leih-E-Scootern führt in vielen europäischen Metropolen zu chaotischen Verhältnissen.", ru: "Чрезмерное использование прокатных электросамокатов приводит к хаотичной ситуации во многих европейских мегаполисах." }
      ] },
      { word: "der Vertrauensverlust", tr: "[fɛɐ̯ˈtʁaʊ̯ənsfɛɐ̯ˌlʊst]", translation: "потеря доверия", icon: TriangleExclamationPoint, examples: [
        { de: "Häufige Datenschutzskandale haben zu einem massiven Vertrauensverlust bei den Konsumenten geführt.", ru: "Частые скандалы, связанные с утечкой данных, привели к массовой потере доверия среди потребителей." }
      ] },
      { word: "die Eigentumslosigkeit", tr: "[ˈaɪ̯ɡn̩tuːmsˌloːzɪçkaɪ̯t]", translation: "отсутствие собственности", icon: Globe, examples: [
        { de: "Die Generation Z tendiert zunehmend zur bewussten Eigentumslosigkeit bei Alltagsgegenständen.", ru: "Поколение Z все больше склоняется к осознанному отказу от собственности на предметы повседневного обихода." }
      ] },
      { word: "die Nutzungsdauer", tr: "[ˈnʊt͡sʊŋsˌdaʊ̯ɐ]", translation: "срок использования", icon: Car, examples: [
        { de: "Durch das Prinzip des Teilens lässt sich die durchschnittliche Nutzungsdauer von Werkzeugen und Geräten deutlich erhöhen.", ru: "Благодаря принципу совместного использования средний срок службы инструментов и приборов можно значительно увеличить." }
      ] },
      { word: "die Flexibilität", tr: "[flɛksibiliˈtɛːt]", translation: "гибкость", icon: Globe, examples: [
        { de: "Die ungeahnte Flexibilität ist der Hauptvorteil, wenn man auf ein eigenes Auto verzichtet.", ru: "Невиданная гибкость – главное преимущество отказа от собственного автомобиля." }
      ] }
    ],
    phrases: [
      { word: "Nutzen statt Besitzen", tr: "Использовать, а не владеть", translation: "Основной девиз экономики совместного потребления", icon: BookOpen, examples: [
        { de: "Das Paradigma 'Nutzen statt Besitzen' setzt sich besonders im urbanen Raum immer mehr durch.", ru: "Парадигма 'Использовать, а не владеть' все больше утверждается, особенно в городской среде." }
      ] },
      { word: "Kosten und Nutzen abwägen", tr: "Взвесить затраты и выгоды", translation: "Оценивать плюсы и минусы", icon: Scale, examples: [
        { de: "Bevor man dem Sharing-Trend blind folgt, sollte man stets kritisch Kosten und Nutzen abwägen.", ru: "Прежде чем слепо следовать тренду шеринга, следует всегда критически взвешивать затраты и выгоды." }
      ] },
      { word: "einen Beitrag zum Umweltschutz leisten", tr: "Вносить вклад в защиту окружающей среды", translation: "Помогать экологии", icon: Leaf, examples: [
        { de: "Indem wir Kleidung mieten statt kaufen, leisten wir einen aktiven Beitrag zum Umweltschutz.", ru: "Арендуя одежду вместо ее покупки, мы вносим активный вклад в защиту окружающей среды." }
      ] },
      { word: "die soziale Ungleichheit verschärfen", tr: "Усугублять социальное неравенство", translation: "Делать разрыв между бедными и богатыми больше", icon: TriangleExclamationPoint, examples: [
        { de: "Es besteht die Gefahr, dass unregulierte Märkte die soziale Ungleichheit in den Städten weiter verschärfen.", ru: "Существует опасность, что нерегулируемые рынки еще больше усугубят социальное неравенство в городах." }
      ] },
      { word: "auf dem Rücken der Arbeitnehmer austragen", tr: "Решать проблемы за счет работников", translation: "Эксплуатировать сотрудников", icon: User, examples: [
        { de: "Der Preiskampf der Lieferdienste darf nicht auf dem Rücken der Arbeitnehmer ausgetragen werden.", ru: "Ценовая война служб доставки не должна вестись за счет работников (курьеров)." }
      ] },
      { word: "sich einer Grauzone bedienen", tr: "Использовать серую зону", translation: "Действовать в условиях правовой неопределенности", icon: Scale, examples: [
        { de: "Viele Tech-Giganten bedienen sich bewusst rechtlicher Grauzonen, um ihre Vormachtstellung auszubauen.", ru: "Многие техногиганты сознательно используют правовые серые зоны, чтобы расширить свое доминирование." }
      ] },
      { word: "den lokalen Wohnungsmarkt belasten", tr: "Оказывать нагрузку на местный рынок жилья", translation: "Создавать дефицит жилья", icon: House, examples: [
        { de: "Gewerbliche Ferienvermietungen belasten den ohnehin schon angespannten lokalen Wohnungsmarkt extrem.", ru: "Коммерческая сдача жилья в аренду отдыхающим крайне сильно нагружает и без того напряженный местный рынок жилья." }
      ] },
      { word: "rechtliche Rahmenbedingungen anpassen", tr: "Адаптировать правовые рамки", translation: "Изменять законы под новые реалии", icon: Scale, examples: [
        { de: "Die Politik ist gefordert, die rechtlichen Rahmenbedingungen schnellstmöglich an das digitale Zeitalter anzupassen.", ru: "От политиков требуется как можно быстрее адаптировать правовые рамки к цифровой эпохе." }
      ] },
      { word: "eine Monopolstellung ausnutzen", tr: "Злоупотреблять монопольным положением", translation: "Использовать отсутствие конкурентов в своих интересах", icon: TrendingUp, examples: [
        { de: "Sobald ein Anbieter den Markt dominiert, neigt er dazu, seine Monopolstellung rücksichtslos auszunutzen.", ru: "Как только поставщик доминирует на рынке, он склонен безжалостно использовать свое монопольное положение." }
      ] },
      { word: "den Zugang zu Ressourcen erleichtern", tr: "Облегчать доступ к ресурсам", translation: "Делать блага более доступными", icon: Globe, examples: [
        { de: "Das ursprüngliche Ziel der Plattform war es, allen Bevölkerungsschichten den Zugang zu bestimmten Ressourcen zu erleichtern.", ru: "Первоначальной целью платформы было облегчить доступ к определенным ресурсам для всех слоев населения." }
      ] },
      { word: "Verantwortung übernehmen", tr: "Брать на себя ответственность", translation: "Отвечать за последствия", icon: User, examples: [
        { de: "Sharing-Unternehmen müssen endlich soziale Verantwortung für ihre quasi-Angestellten übernehmen.", ru: "Компании в сфере шеринга должны наконец взять на себя социальную ответственность за своих квази-сотрудников." }
      ] },
      { word: "in Konkurrenz treten zu", tr: "Вступать в конкуренцию с", translation: "Начинать конкурировать", icon: TrendingUp, examples: [
        { de: "Private Anbieter treten plötzlich in direkte Konkurrenz zu etablierten, stark regulierten Gewerben.", ru: "Частные поставщики внезапно вступают в прямую конкуренцию с устоявшимися, строго регулируемыми отраслями." }
      ] },
      { word: "aus der Not eine Tugend machen", tr: "Сделать из нужды добродетель", translation: "Извлечь пользу из трудной ситуации", icon: BookOpen, examples: [
        { de: "In Krisenzeiten machen viele Menschen aus der Not eine Tugend und entdecken die finanziellen Vorzüge des Carsharings.", ru: "Во времена кризиса многие люди делают из нужды добродетель и открывают для себя финансовые преимущества каршеринга." }
      ] },
      { word: "den Konsum überdenken", tr: "Переосмыслить потребление", translation: "Изменить отношение к покупкам", icon: Leaf, examples: [
        { de: "Die Klimakrise zwingt uns dazu, unser egoistisches Konsumverhalten grundlegend zu überdenken.", ru: "Климатический кризис заставляет нас в корне переосмыслить наше эгоистичное потребительское поведение." }
      ] },
      { word: "unter dem Deckmantel der", tr: "Под прикрытием", translation: "Маскируясь под что-либо", icon: TriangleExclamationPoint, examples: [
        { de: "Unter dem Deckmantel der 'Gemeinschaft' betreiben einige Firmen hochkapitalistische Ausbeutung.", ru: "Под прикрытием 'сообщества' некоторые фирмы занимаются высококапиталистической эксплуатацией." }
      ] }
    ]
  };
  var readingText = [
    { de: "Die Sharing Economy, oft idealistisch als 'Nutzen statt Besitzen' propagiert, hat sich in den letzten zehn Jahren von einer Randerscheinung zu einem dominanten Wirtschaftsmodell entwickelt.", ru: "Экономика совместного потребления, часто идеалистически пропагандируемая как 'использовать, а не владеть', за последние десять лет превратилась из маргинального явления в доминирующую экономическую модель." },
    { de: "Ursprünglich lag der Fokus auf Nachhaltigkeit, Ressourcenschonung und dem Aufbau von Gemeinschaften durch den gegenseitigen Austausch von Gütern.", ru: "Первоначально основное внимание уделялось устойчивому развитию, сохранению ресурсов и созданию сообществ посредством взаимного обмена товарами." },
    { de: "Carsharing-Flotten sollten die Straßen entlasten, während die kurzzeitige Vermietung von ungenutztem Wohnraum Reisenden authentische Erfahrungen ermöglichen sollte.", ru: "Автопарки каршеринга должны были разгрузить улицы, в то время как краткосрочная сдача в аренду неиспользуемого жилья должна была предоставить путешественникам аутентичный опыт." },
    { de: "Tatsächlich lässt sich nicht leugnen, dass bestimmte Modelle, wie etwa das Leihen von selten benötigtem Werkzeug oder spezieller Kleidung, den ökologischen Fußabdruck erheblich verringern können.", ru: "На самом деле нельзя отрицать, что определенные модели, такие как аренда редко используемых инструментов или специальной одежды, могут значительно уменьшить экологический след." },
    { de: "Dennoch mehren sich die kritischen Stimmen, die vor den massiven negativen Begleiterscheinungen dieser Plattformökonomie warnen.", ru: "Тем не менее, множатся критические голоса, предупреждающие о масштабных негативных побочных эффектах этой платформенной экономики." },
    { de: "Ein zentraler Kritikpunkt betrifft die zunehmende Gentrifizierung und die Verschärfung der Wohnungsnot in Metropolen.", ru: "Центральным пунктом критики является растущая джентрификация и усугубление нехватки жилья в мегаполисах." },
    { de: "Wenn regulärer Wohnraum zweckentfremdet wird, um auf Plattformen wie Airbnb dauerhaft als lukrative Ferienwohnung angeboten zu werden, entzieht dies dem lokalen Markt dringend benötigte Flächen.", ru: "Когда обычное жилье используется не по назначению, чтобы постоянно предлагаться на платформах типа Airbnb в качестве прибыльной квартиры для отдыха, это лишает местный рынок остро необходимых площадей." },
    { de: "Die Folge sind explodierende Mieten, die Geringverdiener an den Stadtrand drängen.", ru: "Следствием этого является стремительный рост арендной платы, вытесняющий людей с низким доходом на окраины города." },
    { de: "Hinzu kommt das Problem des unlauteren Wettbewerbs.", ru: "К этому добавляется проблема недобросовестной конкуренции." },
    { de: "Etablierte Branchen wie das Taxigewerbe oder die Hotellerie unterliegen strengen Auflagen hinsichtlich Sicherheit, Steuern und Arbeitnehmerrechten.", ru: "Устоявшиеся отрасли, такие как такси или гостиничный бизнес, подчиняются строгим требованиям в отношении безопасности, налогов и прав работников." },
    { de: "Viele Sharing-Plattformen bedienen sich jedoch rechtlicher Grauzonen, indem sie sich lediglich als 'Vermittler' deklarieren.", ru: "Однако многие шеринг-платформы используют правовые серые зоны, объявляя себя исключительно 'посредниками'." },
    { de: "Dadurch umgehen sie Sozialabgaben und lagern das unternehmerische Risiko auf die Schultern der sogenannten 'Gig-Worker' aus, was die Entstehung eines neuen Prekariats fördert.", ru: "Тем самым они уклоняются от социальных взносов и перекладывают предпринимательский риск на плечи так называемых 'гиг-работников', что способствует возникновению нового прекариата." },
    { de: "Der Gesetzgeber steht folglich vor einer Herkulesaufgabe.", ru: "Следовательно, перед законодателем стоит геркулесова задача." },
    { de: "Es gilt, ein Gleichgewicht zu finden: Die unbestreitbaren Vorteile der Digitalisierung und Ressourceneffizienz müssen gefördert werden, ohne dabei hart erkämpfte Arbeitnehmerrechte aufzugeben oder den sozialen Frieden in den Städten zu gefährden.", ru: "Необходимо найти баланс: неоспоримые преимущества цифровизации и ресурсоэффективности должны поощряться, но без отказа от с трудом завоеванных прав работников или угрозы социальному миру в городах." },
    { de: "Eine striktere Regulierung, transparente Datenfreigaben durch die Plattformen und eine Anpassung des Arbeitsrechts sind unausweichlich, um die 'Sharing Economy' wieder in geregelte und sozialverträgliche Bahnen zu lenken.", ru: "Более строгое регулирование, прозрачный обмен данными со стороны платформ и адаптация трудового законодательства неизбежны, чтобы вернуть 'экономику совместного потребления' в регулируемое и социально приемлемое русло." }
  ];
  var dialogsData = [
    {
      level: "Базовый (B1-B2)",
      title: "Проблема с арендованным автомобилем",
      desc: "Звонок в службу поддержки каршеринга из-за мелкой проблемы.",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich stehe gerade vor einem Auto, das ich reserviert habe, aber es lässt sich über die App nicht entriegeln.", ru: "Добрый день. Я сейчас стою перед машиной, которую забронировал, но она не разблокируется через приложение." },
        { speaker: "Support", de: "Guten Tag! Es tut mir leid für die Unannehmlichkeiten. Können Sie mir bitte das Kennzeichen des Fahrzeugs nennen?", ru: "Добрый день! Извините за неудобства. Не могли бы вы назвать номерной знак автомобиля?" },
        { speaker: "Kunde", de: "Ja, das ist B-XY 1234. Ich habe auch schon versucht, die App neu zu starten.", ru: "Да, это B-XY 1234. Я уже пробовал перезапустить приложение." },
        { speaker: "Support", de: "Danke. Ich sehe hier im System, dass das Auto offline ist. Wahrscheinlich gibt es ein Problem mit der Internetverbindung in diesem Gebiet.", ru: "Спасибо. Я вижу в системе, что машина оффлайн. Вероятно, есть проблема с интернет-соединением в этом районе." },
        { speaker: "Kunde", de: "Und was machen wir jetzt? Ich habe einen wichtigen Termin.", ru: "И что нам теперь делать? У меня важная встреча." },
        { speaker: "Support", de: "Ich werde die Miete für Sie stornieren, ohne dass Kosten anfallen. Zwei Straßen weiter, in der Goethestraße, steht ein anderes Fahrzeug. Ich reserviere es direkt für Sie.", ru: "Я отменю для вас аренду без взимания платы. Двумя улицами дальше, на Гётештрассе, стоит другая машина. Я забронирую ее прямо для вас." }
      ]
    },
    {
      level: "Средний (B2)",
      title: "Конфликт в квартире Airbnb",
      desc: "Обсуждение проблемы между гостем и хозяином из-за несоответствия описанию.",
      lines: [
        { speaker: "Gast", de: "Hallo Markus. Ich bin gerade in der Wohnung angekommen. Leider muss ich sagen, dass der Zustand nicht ganz der Beschreibung entspricht.", ru: "Привет, Маркус. Я только что прибыл в квартиру. К сожалению, должен сказать, что состояние не совсем соответствует описанию." },
        { speaker: "Host", de: "Oh, das überrascht mich. Was genau ist denn das Problem? Die Putzkraft war heute Morgen erst da.", ru: "О, это меня удивляет. В чем именно проблема? Уборщица была только сегодня утром." },
        { speaker: "Gast", de: "Die Sauberkeit ist in Ordnung. Aber in der Anzeige stand ausdrücklich 'ruhiges Arbeitszimmer mit schnellem WLAN'. Das Fenster geht jedoch direkt zur stark befahrenen Hauptstraße raus und das Internet bricht ständig ab.", ru: "С чистотой все в порядке. Но в объявлении было четко написано 'тихий кабинет с быстрым Wi-Fi'. Однако окно выходит прямо на оживленную главную улицу, а интернет постоянно обрывается." },
        { speaker: "Host", de: "Das tut mir wirklich leid. Wegen des WLANs rufe ich sofort den Provider an, da gibt es wohl eine Störung im Viertel. Bezüglich des Lärms: Haben Sie die Schallschutzfenster ganz geschlossen?", ru: "Мне правда жаль. Насчет Wi-Fi я сейчас же позвоню провайдеру, видимо в районе сбой. Что касается шума: вы полностью закрыли звукоизоляционные окна?" },
        { speaker: "Gast", de: "Ja, habe ich. Es ist trotzdem zu laut für meine Videokonferenzen. Können wir uns preislich einigen? Ich überlege sonst, mir einen Coworking-Space zu mieten.", ru: "Да, закрыл. Все равно слишком шумно для моих видеоконференций. Мы можем договориться о цене? Иначе я подумываю арендовать коворкинг." },
        { speaker: "Host", de: "Ich verstehe den Ärger. Ich erlasse Ihnen 20% des Gesamtpreises, damit Sie die Kosten für den Coworking-Space decken können. Wäre das ein fairer Kompromiss für Sie?", ru: "Я понимаю ваше недовольство. Я скину вам 20% от общей стоимости, чтобы вы могли покрыть расходы на коворкинг. Это было бы справедливым компромиссом для вас?" }
      ]
    },
    {
      level: "Продвинутый (C1)",
      title: "Панельная дискуссия: Регулирование",
      desc: "Дебаты между представителем платформы и политиком о правах работников.",
      lines: [
        { speaker: "Politikerin", de: "Wir können nicht länger ignorieren, dass Unternehmen wie Ihres ihr Geschäftsmodell auf der systematischen Umgehung von Arbeitsrechten aufbauen. Ihre Kuriere tragen das volle unternehmerische Risiko.", ru: "Мы больше не можем игнорировать тот факт, что такие компании, как ваша, строят свою бизнес-модель на систематическом обходе трудовых прав. Ваши курьеры несут полный предпринимательский риск." },
        { speaker: "CEO", de: "Dem muss ich vehement widersprechen. Wir zwingen niemanden in ein Beschäftigungsverhältnis. Unsere Plattform bietet ein beispielloses Maß an Flexibilität, die von der Mehrheit unserer Partner ausdrücklich geschätzt wird.", ru: "Я должен категорически с этим не согласиться. Мы никого не принуждаем к трудовым отношениям. Наша платформа предлагает беспрецедентный уровень гибкости, который явно ценится большинством наших партнеров." },
        { speaker: "Politikerin", de: "Flexibilität ist hier oft nur ein Euphemismus für Ausbeutung. Wenn jemand 40 Stunden die Woche für Ihre App fährt, de facto weisungsgebunden ist und dennoch keine Lohnfortzahlung im Krankheitsfall erhält, ist das schlichtweg Scheinselbstständigkeit.", ru: "Гибкость здесь часто является лишь эвфемизмом для эксплуатации. Если кто-то ездит для вашего приложения 40 часов в неделю, де-факто подчиняется инструкциям и при этом не получает оплаты больничного, это попросту фиктивная самозанятость." },
        { speaker: "CEO", de: "Wir agieren lediglich als Vermittler in der Plattformökonomie. Wenn wir alle Kuriere fest anstellen müssten, würde das System kollabieren. Die Preise für den Endverbraucher würden massiv steigen und Tausende Verdienstmöglichkeiten fielen weg.", ru: "Мы действуем исключительно как посредники в платформенной экономике. Если бы нам пришлось нанять всех курьеров в штат, система рухнула бы. Цены для конечного потребителя массово бы выросли, а тысячи возможностей заработка исчезли бы." },
        { speaker: "Politikerin", de: "Wenn ein Geschäftsmodell nur dann profitabel ist, wenn es sich gesellschaftlicher Solidarsysteme entzieht und prekäre Arbeitsbedingungen in Kauf nimmt, dann ist es schlichtweg nicht zukunftsfähig. Wir werden die rechtlichen Rahmenbedingungen zeitnah anpassen.", ru: "Если бизнес-модель прибыльна только в том случае, если она уклоняется от систем социальной солидарности и мирится с нестабильными условиями труда, то она попросту не имеет будущего. Мы адаптируем правовую базу в ближайшее время." }
      ]
    }
  ];
  var quizData = [
    {
      q: "Какое слово лучше всего описывает ситуацию, когда платформа уклоняется от уплаты налогов, заявляя, что является лишь 'посредником'?",
      options: ["Die Gentrifizierung", "Die Nachhaltigkeit", "Die Regulierungslücke", "Der Leerstand"],
      correct: 2,
      explanation: "Правильный ответ: 'Die Regulierungslücke' (пробел в регулировании). Компании используют отсутствие четких законов для новых цифровых бизнес-моделей. Джентрификация – это про изменение районов, а Leerstand – про пустующие дома."
    },
    {
      q: "В тексте говорится: 'Viele Sharing-Plattformen ___ sich rechtlicher Grauzonen'. Какой глагол пропущен?",
      options: ["nutzen", "bedienen", "verwenden", "ausnutzen"],
      correct: 1,
      explanation: "Правильный ответ: 'bedienen'. Выражение 'sich (Genitiv) bedienen' (использовать что-либо, прибегать к чему-либо) – это продвинутая лексика уровня C1. 'Nutzen' и 'verwenden' не используются с возвратным местоимением в этом значении."
    },
    {
      q: "Что означает фраза 'auf dem Rücken der Arbeitnehmer austragen' в контексте экономики совместного потребления?",
      options: ["Работники несут физическую нагрузку", "Конкурентная борьба ведется за счет ухудшения условий для работников", "Работники получают дополнительные бонусы за сложную работу", "Компании берут на себя ответственность за работников"],
      correct: 1,
      explanation: "Эта идиома означает решать проблемы или достигать выгоды в ущерб кому-то, эксплуатируя чье-то положение. В данном случае платформы демпингуют цены, не платя социальные взносы курьерам."
    },
    {
      q: "Выберите грамматически верное продолжение предложения: 'Wenn regulärer Wohnraum zweckentfremdet wird, ...'",
      options: ["...es entzieht dem lokalen Markt Flächen.", "...entzieht dies dem lokalen Markt dringend benötigte Flächen.", "...dies entzieht dem lokalen Markt dringend benötigte Flächen.", "...entzieht dem lokalen Markt dies dringend benötigte Flächen."],
      correct: 1,
      explanation: "В немецком языке после придаточного предложения (Wenn...) главное предложение всегда начинается с глагола (V2 правило). Поэтому 'entzieht dies...' – единственный верный порядок слов."
    },
    {
      q: "Какое из этих слов является синонимом к 'Prekariat' (в контексте статьи)?",
      options: ["Das Bürgertum", "Die Festangestellten", "Die Gig-Worker ohne soziale Absicherung", "Die Plattformbetreiber"],
      correct: 2,
      explanation: "Прекариат – это социальный класс, характеризующийся нестабильностью занятости и отсутствием социальных гарантий. 'Gig-Worker' (сотрудники, работающие по разовым заказам без страховки) идеально подходят под это описание."
    },
    {
      q: "Какой аргумент, согласно тексту, часто используют критики платформ краткосрочной аренды жилья (как Airbnb)?",
      options: ["Sie fördern den Tourismus zu stark.", "Sie reduzieren die Kosten für Reisende.", "Sie beschleunigen die Gentrifizierung und verknappen den Wohnraum.", "Sie schaffen zu viele Arbeitsplätze im Reinigungssektor."],
      correct: 2,
      explanation: "В тексте четко сказано: 'Ein zentraler Kritikpunkt betrifft die zunehmende Gentrifizierung und die Verschärfung der Wohnungsnot'. Платформы изымают квартиры с рынка долгосрочной аренды, что повышает цены."
    }
  ];
  var chatPersonas = [
    { id: "lukas", name: "Lukas (Студент)", role: "Du bist Lukas, 24, Student. Du bist ein riesiger Fan der Sharing Economy (Carsharing, Kleiderkreisel). Du duzt den User. Argumentiere für Nachhaltigkeit und Geldsparen.", avatar: "🧑‍🎓" },
    { id: "weber", name: "Frau Weber (Урбанист)", role: "Sie sind Frau Weber, 50, Stadtplanerin. Sie sind sehr kritisch gegenüber Airbnb und E-Scootern. Sie siezen den User. Argumentieren Sie mit Gentrifizierung und Chaos im öffentlichen Raum.", avatar: "👩‍💼" },
    { id: "schmidt", name: "Herr Schmidt (Профсоюз)", role: "Sie sind Herr Schmidt, 45, Vertreter einer Gewerkschaft. Sie kritisieren die Ausbeutung von Gig-Workern (Uber, Lieferdienste). Sie siezen den User. Fordern Sie soziale Absicherung.", avatar: "👷‍♂️" }
  ];
  var Header = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "text-center mb-12", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center justify-center p-3 mb-4 bg-teal-100 text-teal-700 rounded-2xl shadow-sm backdrop-blur-sm border border-teal-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-8 h-8 mr-2" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl font-extrabold tracking-tight", children: "Sharing Economy" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 max-w-2xl mx-auto text-lg", children: "Погружение в лексику и проблематику экономики совместного потребления. Уровень B2-C1." })
  ] });
  var VocabularySection = () => {
    const [openWord, setOpenWord] = (0, import_react4.useState)(null);
    const toggleWord = (idx) => {
      setOpenWord(openWord === idx ? null : idx);
    };
    const renderCard = (item, idx) => {
      const Icon2 = item.icon;
      const isOpen = openWord === idx;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md rounded-3xl p-5 shadow-sm border border-white/50 transition-all duration-300 hover:shadow-md", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "flex justify-between items-center cursor-pointer",
            onClick: () => toggleWord(idx),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-50 text-blue-600 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 font-mono", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      playTTS(item.word);
                    },
                    className: "p-2 text-gray-400 hover:text-teal-600 transition-colors rounded-full hover:bg-teal-50",
                    title: "Слушать слово",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
                  }
                ),
                isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-gray-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-gray-400" })
              ] })
            ]
          }
        ),
        isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 pt-4 border-t border-gray-100/50 animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-teal-700 mb-3", children: item.translation }),
          item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 rounded-2xl p-4 mb-2 border border-blue-100/50", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 text-sm leading-relaxed pr-4", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playTTS(ex.de),
                  className: "p-1.5 text-blue-400 hover:text-blue-600 bg-white rounded-full shadow-sm",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3" })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-500 mt-2 border-t border-blue-100 pt-2", children: ex.ru })
          ] }, i))
        ] })
      ] }, idx);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6 mr-2 text-blue-500" }),
          " Основной словарь"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: vocabularyData.words.map((item, idx) => renderCard(item, `w-${idx}`)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-6 h-6 mr-2 text-purple-500" }),
          " Полезные фразы"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: vocabularyData.phrases.map((item, idx) => renderCard(item, `p-${idx}`)) })
      ] })
    ] });
  };
  var ReadingSection = () => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const playFullText = () => {
      const fullText = readingText.map((s) => s.de).join(" ");
      playTTS(fullText, "Kore");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-lg border border-white/60 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6 border-b border-gray-100 pb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-6 h-6 mr-2 text-teal-500" }),
          " Аутентичный текст"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullText,
            className: "flex items-center px-4 py-2 bg-teal-500 text-white rounded-xl hover:bg-teal-600 transition shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 mr-2" }),
              " Слушать статью"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-500 mb-6 flex items-center bg-gray-50 p-3 rounded-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 mr-2 text-blue-400" }),
        "Нажмите на любое предложение, чтобы увидеть профессиональный перевод."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg leading-relaxed text-gray-800 space-y-2", children: readingText.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "span",
        {
          className: `cursor-pointer transition-colors duration-200 ${activeSentence === idx ? "bg-teal-100 text-teal-900 rounded px-1" : "hover:bg-gray-100 rounded px-1"}`,
          onClick: () => setActiveSentence(activeSentence === idx ? null : idx),
          children: [
            item.de,
            " "
          ]
        },
        idx
      )) }),
      activeSentence !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 p-5 bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl border border-blue-100 animate-fade-in shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold text-blue-800 mb-2", children: "Оригинал:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-700 italic mb-4", children: readingText[activeSentence].de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold text-teal-800 mb-2", children: "Перевод:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800", children: readingText[activeSentence].ru })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => playTTS(readingText[activeSentence].de),
            className: "p-3 bg-white rounded-full shadow hover:bg-gray-50 text-teal-600",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
          }
        )
      ] }) })
    ] });
  };
  var DialogsSection = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-2 overflow-x-auto pb-2", children: dialogsData.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `whitespace-nowrap px-6 py-3 rounded-2xl font-semibold transition-all ${activeDialog === idx ? "bg-purple-600 text-white shadow-md" : "bg-white/60 text-gray-600 hover:bg-white/80"}`,
          children: d.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-lg border border-white/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-2", children: dialogsData[activeDialog].title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-8 pb-4 border-b border-gray-100", children: dialogsData[activeDialog].desc }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialogsData[activeDialog].lines.map((line, idx) => {
          const isFirstSpeaker = line.speaker === dialogsData[activeDialog].lines[0].speaker;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${isFirstSpeaker ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: `max-w-[85%] rounded-3xl p-5 ${isFirstSpeaker ? "bg-blue-50 border-blue-100 rounded-tl-sm" : "bg-teal-50 border-teal-100 rounded-tr-sm"} border shadow-sm relative group`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-gray-400 mb-1 block uppercase tracking-wider", children: line.speaker }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 text-lg mb-2", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 border-t border-gray-200/50 pt-2", children: line.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playTTS(line.de),
                    className: `absolute top-4 ${isFirstSpeaker ? "-right-12" : "-left-12"} p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity`,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                  }
                )
              ]
            }
          ) }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, optIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qIdx]: optIdx });
    };
    const calculateScore = () => {
      let score = 0;
      quizData.forEach((q, i) => {
        if (answers[i] === q.correct) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-lg border border-white/60 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-6 h-6 mr-2 text-orange-500" }),
        " Проверка знаний"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: quizData.map((q, qIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50/50 p-6 rounded-3xl border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-semibold text-gray-800 mb-4", children: [
          qIdx + 1,
          ". ",
          q.q
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
          const isSelected = answers[qIdx] === optIdx;
          const isCorrect = showResults && q.correct === optIdx;
          const isWrong = showResults && isSelected && q.correct !== optIdx;
          let btnClass = "w-full text-left p-4 rounded-xl border transition-all ";
          if (showResults) {
            if (isCorrect) btnClass += "bg-green-100 border-green-300 text-green-800";
            else if (isWrong) btnClass += "bg-red-100 border-red-300 text-red-800";
            else btnClass += "bg-white border-gray-200 opacity-50";
          } else {
            btnClass += isSelected ? "bg-blue-100 border-blue-400 text-blue-800 shadow-inner" : "bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(qIdx, optIdx),
              className: btnClass,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                showResults && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-green-600" }),
                showResults && isWrong && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-red-600" })
              ] })
            },
            optIdx
          );
        }) }),
        showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 p-4 bg-orange-50 border border-orange-100 rounded-xl text-sm text-gray-700 animate-fade-in flex items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-5 h-5 text-orange-400 mr-2 flex-shrink-0 mt-0.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: q.explanation })
        ] })
      ] }, qIdx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 pt-6 border-t border-gray-200 text-center", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length < quizData.length,
          className: "px-8 py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed",
          children: "Проверить ответы"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl font-bold mb-4", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-orange-600", children: calculateScore() }),
          " из ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "px-6 py-2 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all",
            children: "Пройти заново"
          }
        )
      ] }) })
    ] });
  };
  var ChatSection = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(chatPersonas[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([
        { role: "model", text: `Hallo! Ich bin ${activePersona.name.split(" (")[0]}. Unser Thema heute: die Sharing Economy. Was spricht dafür, was dagegen?` }
      ]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    const sendMessage = async () => {
      if (!input.trim() || !API_KEY) {
        if (!API_KEY) alert("API ключ не установлен!");
        return;
      }
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText }];
      setMessages(newMessages);
      setIsLoading(true);
      try {
        const history = newMessages.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: {
            parts: [{ text: `${activePersona.role} Antworte IMMER auf Deutsch (Niveau B2-C1). Halte deine Antworten relativ kurz (max. 3-4 Sätze) und stelle ab und zu eine Gegenfrage, um die Konversation am Laufen zu halten.` }]
          },
          contents: history,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 250
          }
        };
        const response = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const aiResponse = response.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiResponse) {
          setMessages([...newMessages, { role: "model", text: aiResponse }]);
        } else {
          throw new Error("Пустой ответ от API");
        }
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages([...newMessages, { role: "model", text: "Entschuldigung, ich habe Verbindungsprobleme. (Ошибка API)" }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/60 h-[700px] flex flex-col animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-50/80 p-4 border-b border-gray-200 flex space-x-2 overflow-x-auto", children: chatPersonas.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActivePersona(p),
          className: `flex items-center px-4 py-2 rounded-xl whitespace-nowrap transition-all ${activePersona.id === p.id ? "bg-blue-100 border-blue-300 text-blue-800 shadow-sm border" : "bg-white border-transparent text-gray-600 hover:bg-gray-100"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl mr-2", children: p.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm", children: p.name })
          ]
        },
        p.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent to-gray-50/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-400 uppercase tracking-widest bg-gray-100 inline-block px-3 py-1 rounded-full", children: "Чат начат" }) }),
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex items-end space-x-2 ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`, children: [
          msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xl flex-shrink-0 shadow-sm", children: activePersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl shadow-sm relative group ${msg.role === "user" ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-sm" : "bg-white border border-gray-100 text-gray-800 rounded-bl-sm"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm md:text-base leading-relaxed", children: msg.text }),
            msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playTTS(msg.text),
                className: "absolute -right-10 top-2 p-2 bg-white rounded-full shadow-md text-gray-400 hover:text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }) }, idx)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-gray-100 p-4 rounded-3xl rounded-bl-sm shadow-sm flex space-x-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyPress: (e) => e.key === "Enter" && sendMessage(),
              placeholder: "Schreibe eine Nachricht auf Deutsch...",
              className: "flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 rounded-2xl py-3 px-5 transition-all outline-none"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: sendMessage,
              disabled: isLoading || !input.trim(),
              className: "p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex-shrink-0",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-6 h-6" })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs text-gray-400 mt-2", children: "Die Antworten sind vorab geschrieben." })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImg, setHeroImg] = (0, import_react4.useState)("");
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) return;
        try {
          const response = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: { prompt: "A Pixar style 3D illustration of a modern city showing sharing economy concepts: tiny cute electric cars being shared, people swapping clothes in a bright cozy apartment, green energy, glowing warm colors, soft lighting, highly detailed, surreal, optimistic atmosphere" },
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (response.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImg(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Failed to load hero image", e);
        }
      };
      fetchImage();
    }, []);
    const tabs = [
      { id: "vocab", label: "Словарь", icon: BookOpen },
      { id: "read", label: "Чтение", icon: FileText },
      { id: "dialogs", label: "Диалоги", icon: MessageSquare },
      { id: "quiz", label: "Тест", icon: CircleQuestionMark },
      { id: "chat", label: "Практика диалога", icon: Bot }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f4f8] font-sans text-gray-900 selection:bg-teal-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 z-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-40 -right-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-40 -left-40 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-40 left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-4 py-12", children: [
        heroImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-48 md:h-64 mb-8 rounded-3xl overflow-hidden shadow-2xl relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImg, alt: "Sharing Economy Pixar Style", className: "w-full h-full object-cover" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-white text-3xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg", children: "Nutzen statt Besitzen" }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "mb-12 flex flex-wrap justify-center gap-3", children: tabs.map((tab) => {
          const Icon2 = tab.icon;
          const isActive = activeTab === tab.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center px-6 py-3 rounded-2xl font-medium transition-all duration-300 backdrop-blur-md ${isActive ? "bg-white shadow-lg text-teal-600 scale-105" : "bg-white/50 text-gray-500 hover:bg-white/80 hover:text-gray-800"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: `w-5 h-5 mr-2 ${isActive ? "animate-pulse" : ""}` }),
                tab.label
              ]
            },
            tab.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "min-h-[500px]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
          activeTab === "read" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-24 text-center pb-8 border-t border-gray-300/30 pt-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 font-medium", children: "Сделано 2026 Stellas Language" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
