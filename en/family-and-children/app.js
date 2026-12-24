/* family-and-children */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/baby.mjs
  var __iconData = {
    name: "baby",
    size: 24,
    node: [
      ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5", key: "1u7htd" }],
      ["path", { d: "M15 12h.01", key: "1k8ypt" }],
      [
        "path",
        {
          d: "M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
          key: "11xh7x"
        }
      ],
      ["path", { d: "M9 12h.01", key: "157uk2" }]
    ]
  };
  __iconData.node;
  var Baby = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-play.mjs
  var __iconData3 = {
    name: "circle-play",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
          key: "kmsa83"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["play-circle"]
  };
  __iconData3.node;
  var CirclePlay = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Headphones = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Heart = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var House = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData7 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData7.node;
  var Info = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Layers = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData9 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData9.node;
  var Menu = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var MessageSquare = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData11 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData11.node;
  var RefreshCw = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Send = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var SquareCheckBig = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData14 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData14.node;
  var Users = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Volume2 = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData16 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData16.node;
  var X = createLucideIcon(__iconData16);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var MODELS = {
    text: "gemini-3-flash-preview",
    tts: "gemini-2.5-flash-preview-tts",
    image: "imagen-4.0-generate-001"
  };
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var pcmToWav = (pcm16, sampleRate) => {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
    const buffer = new ArrayBuffer(44 + pcm16.byteLength);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcm16.byteLength, true);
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
    view.setUint32(40, pcm16.byteLength, true);
    const pcmView = new Uint8Array(pcm16.buffer);
    const dataView = new Uint8Array(buffer, 44);
    dataView.set(pcmView);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var fetchTTS = async (text, retries = 3) => {
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
      },
      model: MODELS.tts
    };
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODELS.tts}:generateContent?key=${API_KEY}`;
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType;
        if (audioData && mimeType) {
          const sampleRateMatch = mimeType.match(/rate=(\d+)/);
          const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1], 10) : 24e3;
          const pcmData = base64ToArrayBuffer(audioData);
          const pcm16 = new Int16Array(pcmData);
          const wavBlob = pcmToWav(pcm16, sampleRate);
          return URL.createObjectURL(wavBlob);
        }
      } catch (e) {
        if (i === retries - 1) throw e;
        await delay(Math.pow(2, i) * 1e3);
      }
    }
    return null;
  };
  var audioCache = {};
  var VOCABULARY_GROUPS = [
    {
      title: "Close family",
      icon: Users,
      words: [
        { de: "die Familie", ru: "family", tr: "dee fah-MEE-lee-uh", article: "die", icon: "👨‍👩‍👧‍👦" },
        { de: "die Eltern", ru: "parents", tr: "dee EL-tern", article: "plural", icon: "👫" },
        { de: "der Vater", ru: "father", tr: "dair FAH-tah", article: "der", icon: "👨" },
        { de: "die Mutter", ru: "mother", tr: "dee MOOT-ah", article: "die", icon: "👩" },
        { de: "das Kind", ru: "child", tr: "dahs KINT", article: "das", icon: "🧒" },
        { de: "der Sohn", ru: "son", tr: "dair ZOHN", article: "der", icon: "👦" },
        { de: "die Tochter", ru: "daughter", tr: "dee TOKH-tah", article: "die", icon: "👧" },
        { de: "der Bruder", ru: "brother", tr: "dair BROO-dah", article: "der", icon: "👦" },
        { de: "die Schwester", ru: "sister", tr: "dee SHVES-tah", article: "die", icon: "👧" },
        { de: "die Geschwister", ru: "siblings", tr: "dee guh-SHVIS-tah", article: "plural", icon: "🧑‍🤝‍🧑" }
      ]
    },
    {
      title: "Extended family",
      icon: House,
      words: [
        { de: "die Großeltern", ru: "grandparents", tr: "dee GROHSS-el-tern", article: "plural", icon: "👵👴" },
        { de: "der Großvater", ru: "grandfather", tr: "dair GROHSS-fah-tah", article: "der", icon: "👴" },
        { de: "die Großmutter", ru: "grandmother", tr: "dee GROHSS-moot-ah", article: "die", icon: "👵" },
        { de: "der Enkel", ru: "grandson", tr: "dair ENG-kel", article: "der", icon: "👶" },
        { de: "die Enkelin", ru: "granddaughter", tr: "dee ENG-kuh-lin", article: "die", icon: "👧" },
        { de: "der Onkel", ru: "uncle", tr: "dair ONG-kel", article: "der", icon: "👨‍🦰" },
        { de: "die Tante", ru: "aunt", tr: "dee TAHN-tuh", article: "die", icon: "👩‍🦱" },
        { de: "der Cousin", ru: "cousin (male)", tr: "dair koo-ZENG", article: "der", icon: "👱‍♂️" },
        { de: "die Cousine", ru: "cousin (female)", tr: "dee koo-ZEE-nuh", article: "die", icon: "👱‍♀️" },
        { de: "der Neffe", ru: "nephew", tr: "dair NEF-uh", article: "der", icon: "👦" },
        { de: "die Nichte", ru: "niece", tr: "dee NIKH-tuh", article: "die", icon: "👧" },
        { de: "der Schwiegervater", ru: "father-in-law", tr: "dair SHVEE-gah-fah-tah", article: "der", icon: "🤵‍♂️" },
        { de: "die Schwiegermutter", ru: "mother-in-law", tr: "dee SHVEE-gah-moot-ah", article: "die", icon: "🤵‍♀️" },
        { de: "die Verwandten", ru: "relatives", tr: "dee fair-VAHN-ten", article: "plural", icon: "👨‍👩‍👧‍👦" }
      ]
    },
    {
      title: "Relationships and events",
      icon: Heart,
      words: [
        { de: "der Ehemann", ru: "husband", tr: "dair AY-uh-mahn", article: "der", icon: "🤵" },
        { de: "die Ehefrau", ru: "wife", tr: "dee AY-uh-frow", article: "die", icon: "👰" },
        { de: "die Hochzeit", ru: "wedding", tr: "dee HOKH-tsite", article: "die", icon: "💍" },
        { de: "die Scheidung", ru: "divorce", tr: "dee SHY-doong", article: "die", icon: "💔" },
        { de: "die Liebe", ru: "love", tr: "dee LEE-buh", article: "die", icon: "❤️" },
        { de: "der Streit", ru: "argument", tr: "dair SHTRITE", article: "der", icon: "⚡" },
        { de: "die Versöhnung", ru: "making up", tr: "dee fair-ZÖ-noong", article: "die", icon: "🤝" }
      ]
    },
    {
      title: "Stages of life and children",
      icon: Baby,
      words: [
        { de: "die Schwangerschaft", ru: "pregnancy", tr: "dee SHVAHNG-ah-shahft", article: "die", icon: "🤰" },
        { de: "das Baby", ru: "baby", tr: "dahs BAY-bee", article: "das", icon: "🍼" },
        { de: "das Kleinkind", ru: "toddler", tr: "dahs KLINE-kint", article: "das", icon: "🧸" },
        { de: "der Teenager", ru: "teenager", tr: "dair TEEN-ay-jah", article: "der", icon: "🛹" },
        { de: "die Erziehung", ru: "upbringing", tr: "dee air-TSEE-oong", article: "die", icon: "🌱" },
        { de: "der Kindergarten", ru: "kindergarten", tr: "dair KIN-dah-gar-ten", article: "der", icon: "🎨" },
        { de: "die Schule", ru: "school", tr: "dee SHOO-luh", article: "die", icon: "🎒" },
        { de: "das Spielzeug", ru: "toy", tr: "dahs SHPEEL-tsoyk", article: "das", icon: "🚂" },
        { de: "die Generation", ru: "generation", tr: "dee gay-nuh-rah-tsee-OHN", article: "die", icon: "📈" }
      ]
    }
  ];
  var PHRASES = [
    { de: "Ich liebe meine Familie.", ru: "I love my family.", tr: "ikh LEE-buh MY-nuh fah-MEE-lee-uh", icon: "🥰" },
    { de: "Wir haben zwei Kinder.", ru: "We have two children.", tr: "veer HAH-ben TSVY KIN-dah", icon: "👶👶" },
    { de: "Er ist mein älterer Bruder.", ru: "He's my older brother.", tr: "air ist mine EL-tuh-rah BROO-dah", icon: "👦" },
    { de: "Meine Eltern sind geschieden.", ru: "My parents are divorced.", tr: "MY-nuh EL-tern zint guh-SHEE-den", icon: "⚖️" },
    { de: "Sie ist schwanger.", ru: "She's pregnant.", tr: "zee ist SHVAHNG-ah", icon: "🤰" },
    { de: "Das Baby weint.", ru: "The baby is crying.", tr: "dahs BAY-bee VINET", icon: "😭" },
    { de: "Wir gehen in den Park.", ru: "We're going to the park.", tr: "veer GAY-en in dayn PARK", icon: "🌳" },
    { de: "Ich hole die Kinder ab.", ru: "I pick up the kids (from kindergarten / school).", tr: "ikh HOH-luh dee KIN-dah AHP", icon: "🚗" },
    { de: "Meine Oma backt einen Kuchen.", ru: "My grandma is baking a cake.", tr: "MY-nuh OH-mah BAHKT INE-en KOO-khen", icon: "🥧" },
    { de: "Der Familienausflug war toll.", ru: "The family outing was great.", tr: "dair fah-MEE-lee-en-owss-flook var TOL", icon: "🏕️" },
    { de: "Wir streiten uns manchmal.", ru: "We argue sometimes.", tr: "veer SHTRY-ten oons MAHNKH-mahl", icon: "🗯️" },
    { de: "Sie ist alleinerziehend.", ru: "She's a single mom.", tr: "zee ist ah-LINE-air-tsee-ent", icon: "👩‍👧" },
    { de: "Ich passe auf meinen kleinen Bruder auf.", ru: "I'm looking after my little brother.", tr: "ikh PAHSS-uh owf MY-nen KLY-nen BROO-dah OWF", icon: "👀" },
    { de: "Die Verwandten kommen zu Besuch.", ru: "The relatives are coming to visit.", tr: "dee fair-VAHN-ten KOM-en tsoo buh-ZOOKH", icon: "🚪" },
    { de: "Familie ist das Wichtigste.", ru: "Family is the most important thing.", tr: "fah-MEE-lee-uh ist dahs VIKH-tikh-stuh", icon: "⭐" }
  ];
  var SPRACHMIX_STORY = [
    [
      { type: "ru", text: "This weekend our " },
      { type: "de", text: "Familie" },
      { type: "ru", text: " decided to get out of the city. My " },
      { type: "de", text: "Eltern" },
      { type: "ru", text: " had been wanting a break from the city rush for ages. My little " },
      { type: "de", text: "Bruder" },
      { type: "ru", text: " brought along his favorite " },
      { type: "de", text: "Spielzeug" },
      { type: "ru", text: ", and my big " },
      { type: "de", text: "Schwester" },
      { type: "ru", text: " listened to music on her headphones the whole way." }
    ],
    [
      { type: "ru", text: "When we got to the country house, our " },
      { type: "de", text: "Großeltern" },
      { type: "ru", text: " were already waiting for us at the gate. " },
      { type: "de", text: "Großmutter" },
      { type: "ru", text: " had baked an incredibly delicious apple cake, and we could smell it all the way from the street. " },
      { type: "de", text: "Kinder" },
      { type: "ru", text: " ran straight off to play in the garden, while the grown-ups started setting the table on the porch." }
    ],
    [
      { type: "ru", text: "After a big lunch we went for a walk to the lake. The weather was beautiful. My " },
      { type: "de", text: "Vater" },
      { type: "ru", text: " taught me how to skip stones, and my " },
      { type: "de", text: "Mutter" },
      { type: "ru", text: " took pictures of us to remember the day. We laughed a lot and chatted about nothing in particular." }
    ],
    [
      { type: "ru", text: "In the evening we came home tired but perfectly happy. Once again I realized that " },
      { type: "de", text: "Liebe" },
      { type: "ru", text: " and the support of the people close to you are the most important things in life. Every weekend like this brings our " },
      { type: "de", text: "Generation" },
      { type: "ru", text: " together and stays with us forever." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Basic (meeting the family)",
      messages: [
        { speaker: "Anna", de: "Hallo! Darf ich vorstellen? Das ist mein Mann, Thomas.", ru: "Hi! May I introduce you? This is my husband, Thomas." },
        { speaker: "Bernd", de: "Freut mich, Thomas. Habt ihr Kinder?", ru: "Nice to meet you, Thomas. Do you have kids?" },
        { speaker: "Thomas", de: "Ja, wir haben eine Tochter und einen Sohn.", ru: "Yes, we have a daughter and a son." },
        { speaker: "Bernd", de: "Wie alt sind sie?", ru: "How old are they?" },
        { speaker: "Anna", de: "Die Tochter ist fünf und der Sohn ist acht Jahre alt.", ru: "Our daughter is five and our son is eight." }
      ]
    },
    {
      level: "Intermediate (picking up the kids)",
      messages: [
        { speaker: "Frau Müller", de: "Guten Tag! Ich komme, um Lukas abzuholen.", ru: "Hello! I'm here to pick up Lukas." },
        { speaker: "Erzieherin", de: "Hallo Frau Müller. Lukas spielt gerade noch mit den anderen Kindern.", ru: "Hello, Ms. Müller. Lukas is still playing with the other children." },
        { speaker: "Frau Müller", de: "Kein Problem. War er heute brav?", ru: "No problem. Was he good today?" },
        { speaker: "Erzieherin", de: "Ja, sehr. Sie haben heute im Garten ein großes Schloss gebaut.", ru: "Yes, very. They built a big castle in the garden today." },
        { speaker: "Frau Müller", de: "Das ist schön. Lukas, komm, wir gehen nach Hause! Der Papa wartet schon.", ru: "That's nice. Lukas, come on, we're going home! Daddy's waiting." }
      ]
    },
    {
      level: "Advanced (conflict with a teenager)",
      messages: [
        { speaker: "Mutter", de: "Leon, du bist gestern viel zu spät nach Hause gekommen!", ru: "Leon, you came home much too late yesterday!" },
        { speaker: "Leon", de: "Mama, reg dich nicht auf. Es war nur eine halbe Stunde später.", ru: "Mom, don't get upset. It was only half an hour late." },
        { speaker: "Vater", de: "Es geht ums Prinzip, Leon. Wir machen uns Sorgen um dich. Du bist erst fünfzehn.", ru: "It's the principle of the thing, Leon. We worry about you. You're only fifteen." },
        { speaker: "Leon", de: "Alle meine Freunde dürfen bis Mitternacht draußen bleiben. Nur ich nicht!", ru: "All my friends are allowed to stay out until midnight. Everyone but me!" },
        { speaker: "Mutter", de: "Wir sind aber nicht die Eltern deiner Freunde. Unsere Regel lautet: 22 Uhr bist du zu Hause. Verstanden?", ru: "But we're not your friends' parents. Our rule is: you're home by 10 p.m. Understood?" },
        { speaker: "Leon", de: "(seufzt) Ja, okay. Ich versuche, nächstes Mal pünktlich zu sein.", ru: "(sighs) Yeah, okay. I'll try to be on time next time." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "How do you say “my parents” in German?",
      options: ["Mein Eltern", "Meine Eltern", "Meinen Eltern"],
      correct: 1,
      explanation: "“Die Eltern” (parents) is always plural. So the possessive “mein” needs the ending “-e” (meine)."
    },
    {
      question: "Pick the right translation: “He's my older brother.”",
      options: ["Er ist mein älter Bruder.", "Er ist mein älterer Bruder.", "Er ist meine ältere Bruder."],
      correct: 1,
      explanation: "“Der Bruder” is masculine (der). After a possessive with no ending (mein), the adjective takes the strong ending “-er” (älterer)."
    },
    {
      question: "What does “die Geschwister” mean?",
      options: ["Sisters", "Brothers", "Brothers and sisters"],
      correct: 2,
      explanation: "“Die Geschwister” is one word for brothers and sisters together, just like “siblings” in English."
    },
    {
      question: "How do you say “She's a single mom”?",
      options: ["Sie ist alleinmutter.", "Sie ist alleinerziehend.", "Sie ist einzeleltern."],
      correct: 1,
      explanation: "“Alleinerziehend” literally means “raising alone” and is the standard word for a single parent."
    },
    {
      question: "Fill in the missing word: Wir gehen in ___ Park.",
      options: ["den", "dem", "der"],
      correct: 0,
      explanation: "“Gehen in” with movement (where to?) takes the accusative (Akkusativ). In Akkusativ, “der Park” changes its article to “den”."
    },
    {
      question: "Which word means “mother-in-law”?",
      options: ["Die Stiefmutter", "Die Großmutter", "Die Schwiegermutter"],
      correct: 2,
      explanation: "“Schwieger-” is the prefix for relatives by marriage. “Die Schwiegermutter” is the mother of your husband or wife. (“Stiefmutter” is a stepmother.)"
    }
  ];
  var AudioPlayer = ({ text, className }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const handlePlay = async () => {
      if (isPlaying || isLoading) return;
      setIsLoading(true);
      try {
        let url = audioCache[text];
        if (!url) {
          url = await fetchTTS(text);
          if (url) audioCache[text] = url;
        }
        if (url) {
          const audio = new Audio(url);
          audio.onplay = () => setIsPlaying(true);
          audio.onended = () => setIsPlaying(false);
          audio.onerror = () => setIsPlaying(false);
          audio.play();
        }
      } catch (e) {
        console.error("Audio playback failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isLoading,
        className: `p-2 rounded-full transition-all duration-300 ${isPlaying ? "bg-blue-100 text-blue-600 scale-110" : isLoading ? "bg-gray-100 text-gray-400 animate-pulse" : "bg-gray-50 text-gray-500 hover:bg-gray-200 hover:text-gray-800"} ${className}`,
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { size: 20 })
      }
    );
  };
  var HeroImage = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)("");
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) {
        }
        try {
          const payload = {
            instances: { prompt: "A heartwarming, Pixar surrealism style 3d render of a happy family with children playing in a magical floating park, soft sunlight, highly detailed, vibrant colors, apple aesthetic, rounded edges" },
            parameters: { sampleCount: 1 }
          };
          const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODELS.image}:predict?key=${API_KEY}`;
          const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const result = await response.json();
          if (result.predictions?.[0]?.bytesBase64Encoded) {
            setImageUrl(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Failed to load hero image", e);
        } finally {
          setLoading(false);
        }
      };
      fetchImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-64 md:h-80 rounded-[32px] overflow-hidden relative shadow-lg bg-gray-100 mb-8 animate-fade-in", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-gray-200/50 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin text-gray-400", size: 32 }) }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Family Concept", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-blue-100 to-purple-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 font-medium", children: "✨ Topic: Family and children" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6 md:p-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white drop-shadow-md tracking-tight", children: "Familie & Kinder" }) })
    ] });
  };
  var VocabularyTab = () => {
    const getArticleStyles = (article) => {
      switch (article) {
        case "der":
          return "bg-blue-50/80 border-blue-200 hover:bg-blue-100/90 text-blue-900 shadow-blue-100/50";
        case "die":
          return "bg-pink-50/80 border-pink-200 hover:bg-pink-100/90 text-pink-900 shadow-pink-100/50";
        case "das":
          return "bg-emerald-50/80 border-emerald-200 hover:bg-emerald-100/90 text-emerald-900 shadow-emerald-100/50";
        case "plural":
          return "bg-amber-50/80 border-amber-200 hover:bg-amber-100/90 text-amber-900 shadow-amber-100/50";
        default:
          return "bg-gray-50 border-gray-100 hover:bg-white text-gray-900";
      }
    };
    const getArticleBadge = (article) => {
      switch (article) {
        case "der":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-200 text-blue-800 uppercase shadow-sm", children: "der" });
        case "die":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-pink-200 text-pink-800 uppercase shadow-sm", children: "die" });
        case "das":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-800 uppercase shadow-sm", children: "das" });
        case "plural":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-200 text-amber-800 uppercase shadow-sm", children: "Plural" });
        default:
          return null;
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-500" }),
          " Vocabulary by topic"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-4 mb-8 text-sm bg-gray-50 p-4 rounded-2xl border border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-2 font-medium text-gray-700", children: "Color hints for the articles:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-blue-400 shadow-sm" }),
            " Masculine (der)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-pink-400 shadow-sm" }),
            " Feminine (die)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-emerald-400 shadow-sm" }),
            " Neuter (das)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-amber-400 shadow-sm" }),
            " Plural (Pl.)"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-10", children: VOCABULARY_GROUPS.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-700 flex items-center gap-2 border-b border-gray-100 pb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { className: "text-gray-400", size: 24 }),
            " ",
            group.title
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative flex items-center justify-between p-4 rounded-2xl border ${getArticleStyles(item.article)} transition-all group shadow-sm hover:shadow-md`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-2xl pt-0.5", children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-lg leading-tight", children: item.de }),
                  getArticleBadge(item.article)
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-80 leading-tight", children: item.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs opacity-60 mt-1.5 font-medium", children: item.tr })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: item.de, className: "opacity-0 group-hover:opacity-100 bg-white/60 hover:bg-white shrink-0" })
          ] }, idx)) })
        ] }, gIdx)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-blue-50 to-indigo-50/50 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-blue-100/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-indigo-500" }),
          " Useful phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between p-5 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4 pr-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-2xl mt-1", children: item.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-lg text-gray-900", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: item.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-indigo-400 mt-1", children: item.tr })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: item.de, className: "shrink-0" })
        ] }, idx)) })
      ] })
    ] });
  };
  var SprachmixTab = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-6 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4 mb-8 bg-amber-50 p-4 rounded-2xl border border-amber-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-amber-500 shrink-0 mt-1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-amber-800 text-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "The Sprachmix method:" }),
          " Read the story in English and pick up the German words from the context. Tap the German words to hear how they sound."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-gray-700", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-8", children: paragraph.map((segment, sIdx) => {
        if (segment.type === "de") {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => {
                const evt = new CustomEvent("play-inline-audio", { detail: segment.text });
                window.dispatchEvent(evt);
              },
              className: "inline-flex items-center gap-1 font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer group",
              children: [
                segment.text,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { size: 14, className: "opacity-50 group-hover:opacity-100" })
              ]
            },
            sIdx
          );
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: segment.text }, sIdx);
      }) }, pIdx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InlineAudioPlayer, {})
    ] }) });
  };
  var InlineAudioPlayer = () => {
    (0, import_react4.useEffect)(() => {
      const handlePlay = async (e) => {
        const text = e.detail;
        try {
          let url = audioCache[text];
          if (!url) {
            url = await fetchTTS(text);
            if (url) audioCache[text] = url;
          }
          if (url) {
            const audio = new Audio(url);
            audio.play();
          }
        } catch (err) {
          console.error("Inline play failed", err);
        }
      };
      window.addEventListener("play-inline-audio", handlePlay);
      return () => window.removeEventListener("play-inline-audio", handlePlay);
    }, []);
    return null;
  };
  var DialogsTab = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in space-y-6", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-50 -mx-6 -mt-6 p-4 px-6 border-b border-gray-100 mb-6 flex justify-between items-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-gray-800 text-lg", children: dialog.level }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.messages.map((msg, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 shrink-0 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-bold text-gray-400", children: msg.speaker }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-gray-900 text-lg", children: msg.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: msg.de, className: "mt-0.5 w-6 h-6 p-1 bg-transparent hover:bg-gray-100" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-sm", children: msg.ru })
        ] })
      ] }, mIdx)) })
    ] }, dIdx)) });
  };
  var QuizTab = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)({});
    const handleSelect = (qIdx, optIdx) => {
      if (showResults[qIdx]) return;
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    };
    const handleCheck = (qIdx) => {
      if (answers[qIdx] === void 0) return;
      setShowResults((prev) => ({ ...prev, [qIdx]: true }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in space-y-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-6 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "text-green-500" }),
        " Test yourself"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-10", children: QUIZ_QUESTIONS.map((q, qIdx) => {
        const isAnswered = showResults[qIdx];
        const selectedOpt = answers[qIdx];
        const isCorrect = selectedOpt === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-bold text-lg text-gray-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-gray-400 mr-2", children: [
              qIdx + 1,
              "."
            ] }),
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-3 pl-6", children: q.options.map((opt, optIdx) => {
            let btnClass = "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50 text-gray-700";
            if (isAnswered) {
              if (optIdx === q.correct) {
                btnClass = "border-green-500 bg-green-50 text-green-800 font-medium";
              } else if (optIdx === selectedOpt) {
                btnClass = "border-red-300 bg-red-50 text-red-800";
              } else {
                btnClass = "border-gray-100 bg-gray-50 text-gray-400 opacity-50 cursor-not-allowed";
              }
            } else if (selectedOpt === optIdx) {
              btnClass = "border-blue-500 bg-blue-50 text-blue-800 ring-2 ring-blue-200";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(qIdx, optIdx),
                className: `text-left p-4 rounded-2xl border-2 transition-all ${btnClass}`,
                children: opt
              },
              optIdx
            );
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pl-6 pt-2", children: !isAnswered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleCheck(qIdx),
              disabled: selectedOpt === void 0,
              className: "px-6 py-2 bg-gray-900 text-white rounded-xl font-medium disabled:opacity-30 hover:bg-gray-800 transition-colors",
              children: "Check"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl ${isCorrect ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800"} animate-fade-in`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: isCorrect ? "✅ Correct!" : "❌ Not quite." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90", children: q.explanation })
          ] }) })
        ] }, qIdx);
      }) })
    ] }) });
  };
  var ChatTab = () => {
    const [messages, setMessages] = (0, import_react4.useState)([
      { role: "model", text: "Hallo! Ich bin dein deutscher Brieffreund. Lass uns über Familie, Kinder und Verwandte sprechen. Hast du eine große Familie? (Hi! I'm your German pen pal. Let's talk about family, children and relatives. Do you have a big family?)" }
    ]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const endOfMessagesRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(scrollToBottom, [messages]);
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      const userText = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsLoading(true);
      const promptHistory = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      promptHistory.push({ role: "user", parts: [{ text: userText }] });
      const systemInstruction = "You are a German pen pal. We are talking about family, children and relatives. You have to answer in German, ask questions and keep the conversation going. You are a native speaker, but you try to be easy to understand. If I make mistakes, correct me gently. Keep your answers short, 1-3 sentences.";
      const payload = {
        contents: promptHistory,
        systemInstruction: { parts: [{ text: systemInstruction }] }
      };
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODELS.text}:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        const botText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't answer.";
        setMessages((prev) => [...prev, { role: "model", text: botText }]);
      } catch (e) {
        console.error(e);
        setMessages((prev) => [...prev, { role: "model", text: "There was a network error. Please try again." }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-4 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-[600px] animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto space-y-4 p-2 md:p-4 mb-4 custom-scrollbar", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[85%] md:max-w-[70%] p-4 rounded-3xl ${msg.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-800 rounded-bl-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "whitespace-pre-wrap", children: msg.text }) }) }, idx)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-100 text-gray-500 p-4 rounded-3xl rounded-bl-sm flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endOfMessagesRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleSend(),
            placeholder: "Write something in German...",
            className: "w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSend,
            disabled: !input.trim() || isLoading,
            className: "absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18, className: "ml-1" })
          }
        )
      ] })
    ] });
  };
  var TABS = [
    { id: "vocab", label: "Vocabulary", icon: BookOpen },
    { id: "sprachmix", label: "Sprachmix", icon: Layers },
    { id: "dialogs", label: "Dialogues", icon: MessageSquare },
    { id: "quiz", label: "Quiz", icon: SquareCheckBig },
    { id: "chat", label: "Chat", icon: MessageSquare }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-gray-900 font-sans selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .animate-fade-in { animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      ` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full bg-white/70 backdrop-blur-xl border-b border-gray-200/50 z-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1.5 text-xl font-bold tracking-tight", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600", children: "Stellas" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-900", children: "Deutsch" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex gap-1", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === tab.id ? "bg-gray-900 text-white shadow-md" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16 }),
                " ",
                tab.label
              ]
            },
            tab.id
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "md:hidden p-2 text-gray-600",
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 24 })
            }
          )
        ] }),
        mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-2 absolute w-full animate-fade-in shadow-xl", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActiveTab(tab.id);
              setMobileMenuOpen(false);
            },
            className: `w-full text-left px-4 py-3 rounded-2xl text-base font-medium transition-all flex items-center gap-3 ${activeTab === tab.id ? "bg-blue-50 text-blue-700" : "text-gray-600 active:bg-gray-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 20, className: activeTab === tab.id ? "text-blue-500" : "text-gray-400" }),
              tab.label
            ]
          },
          tab.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 pt-24 pb-20", children: [
        activeTab !== "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroImage, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularyTab, {}),
          activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixTab, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsTab, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizTab, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatTab, {})
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
