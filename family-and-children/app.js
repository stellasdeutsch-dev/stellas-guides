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
      title: "Ближайшие родственники",
      icon: Users,
      words: [
        { de: "die Familie", ru: "семья", tr: "ди фа-мИ-ли-э", article: "die", icon: "👨‍👩‍👧‍👦" },
        { de: "die Eltern", ru: "родители", tr: "ди Эл-тэрн", article: "plural", icon: "👫" },
        { de: "der Vater", ru: "отец", tr: "дэр фА-тэр", article: "der", icon: "👨" },
        { de: "die Mutter", ru: "мать", tr: "ди мУ-тэр", article: "die", icon: "👩" },
        { de: "das Kind", ru: "ребенок", tr: "дас кинт", article: "das", icon: "🧒" },
        { de: "der Sohn", ru: "сын", tr: "дэр зон", article: "der", icon: "👦" },
        { de: "die Tochter", ru: "дочь", tr: "ди тОх-тэр", article: "die", icon: "👧" },
        { de: "der Bruder", ru: "брат", tr: "дэр брУ-дэр", article: "der", icon: "👦" },
        { de: "die Schwester", ru: "сестра", tr: "ди швЭс-тэр", article: "die", icon: "👧" },
        { de: "die Geschwister", ru: "братья и сестры", tr: "ди гэ-швИс-тэр", article: "plural", icon: "🧑‍🤝‍🧑" }
      ]
    },
    {
      title: "Расширенная семья",
      icon: House,
      words: [
        { de: "die Großeltern", ru: "бабушка и дедушка", tr: "ди грОс-эл-тэрн", article: "plural", icon: "👵👴" },
        { de: "der Großvater", ru: "дедушка", tr: "дэр грОс-фа-тэр", article: "der", icon: "👴" },
        { de: "die Großmutter", ru: "бабушка", tr: "ди грОс-му-тэр", article: "die", icon: "👵" },
        { de: "der Enkel", ru: "внук", tr: "дэр Эн-кэл", article: "der", icon: "👶" },
        { de: "die Enkelin", ru: "внучка", tr: "ди Эн-кэ-лин", article: "die", icon: "👧" },
        { de: "der Onkel", ru: "дядя", tr: "дэр Он-кэл", article: "der", icon: "👨‍🦰" },
        { de: "die Tante", ru: "тетя", tr: "ди тАн-тэ", article: "die", icon: "👩‍🦱" },
        { de: "der Cousin", ru: "двоюродный брат", tr: "дэр ку-зЭн", article: "der", icon: "👱‍♂️" },
        { de: "die Cousine", ru: "двоюродная сестра", tr: "ди ку-зИ-нэ", article: "die", icon: "👱‍♀️" },
        { de: "der Neffe", ru: "племянник", tr: "дэр нЭф-фэ", article: "der", icon: "👦" },
        { de: "die Nichte", ru: "племянница", tr: "ди нИх-тэ", article: "die", icon: "👧" },
        { de: "der Schwiegervater", ru: "тесть/свекор", tr: "дэр швИ-гэр-фа-тэр", article: "der", icon: "🤵‍♂️" },
        { de: "die Schwiegermutter", ru: "теща/свекровь", tr: "ди швИ-гэр-му-тэр", article: "die", icon: "🤵‍♀️" },
        { de: "die Verwandten", ru: "родственники", tr: "ди фэр-вАн-тэн", article: "plural", icon: "👨‍👩‍👧‍👦" }
      ]
    },
    {
      title: "Отношения и события",
      icon: Heart,
      words: [
        { de: "der Ehemann", ru: "муж", tr: "дэр Э-э-ман", article: "der", icon: "🤵" },
        { de: "die Ehefrau", ru: "жена", tr: "ди Э-э-фрау", article: "die", icon: "👰" },
        { de: "die Hochzeit", ru: "свадьба", tr: "ди хОх-цайт", article: "die", icon: "💍" },
        { de: "die Scheidung", ru: "развод", tr: "ди шАй-дунг", article: "die", icon: "💔" },
        { de: "die Liebe", ru: "любовь", tr: "ди лИ-бэ", article: "die", icon: "❤️" },
        { de: "der Streit", ru: "ссора", tr: "дэр штрАйт", article: "der", icon: "⚡" },
        { de: "die Versöhnung", ru: "примирение", tr: "ди фэр-зЁ-нунг", article: "die", icon: "🤝" }
      ]
    },
    {
      title: "Жизненные этапы и дети",
      icon: Baby,
      words: [
        { de: "die Schwangerschaft", ru: "беременность", tr: "ди швАн-гэр-шафт", article: "die", icon: "🤰" },
        { de: "das Baby", ru: "младенец", tr: "дас бЭй-би", article: "das", icon: "🍼" },
        { de: "das Kleinkind", ru: "малыш", tr: "дас клАйн-кинт", article: "das", icon: "🧸" },
        { de: "der Teenager", ru: "подросток", tr: "дэр тИ-нэй-джэр", article: "der", icon: "🛹" },
        { de: "die Erziehung", ru: "воспитание", tr: "ди эр-цИ-унг", article: "die", icon: "🌱" },
        { de: "der Kindergarten", ru: "детский сад", tr: "дэр кИн-дэр-гар-тэн", article: "der", icon: "🎨" },
        { de: "die Schule", ru: "школа", tr: "ди шУ-лэ", article: "die", icon: "🎒" },
        { de: "das Spielzeug", ru: "игрушка", tr: "дас шпИль-цойк", article: "das", icon: "🚂" },
        { de: "die Generation", ru: "поколение", tr: "ди гэ-нэ-ра-ци-Он", article: "die", icon: "📈" }
      ]
    }
  ];
  var PHRASES = [
    { de: "Ich liebe meine Familie.", ru: "Я люблю свою семью.", tr: "их лИ-бэ мАй-нэ фа-мИ-ли-э", icon: "🥰" },
    { de: "Wir haben zwei Kinder.", ru: "У нас двое детей.", tr: "вир хА-бэн цвай кИн-дэр", icon: "👶👶" },
    { de: "Er ist mein älterer Bruder.", ru: "Он мой старший брат.", tr: "эр ист майн Эл-тэ-рэр брУ-дэр", icon: "👦" },
    { de: "Meine Eltern sind geschieden.", ru: "Мои родители в разводе.", tr: "мАй-нэ Эл-тэрн зинд гэ-шИ-дэн", icon: "⚖️" },
    { de: "Sie ist schwanger.", ru: "Она беременна.", tr: "зи ист швАн-гэр", icon: "🤰" },
    { de: "Das Baby weint.", ru: "Малыш плачет.", tr: "дас бЭй-би вайнт", icon: "😭" },
    { de: "Wir gehen in den Park.", ru: "Мы идем в парк.", tr: "вир гЭ-эн ин дэн парк", icon: "🌳" },
    { de: "Ich hole die Kinder ab.", ru: "Я забираю детей (из сада/школы).", tr: "их хО-лэ ди кИн-дэр ап", icon: "🚗" },
    { de: "Meine Oma backt einen Kuchen.", ru: "Моя бабушка печет пирог.", tr: "мАй-нэ О-ма бакт Ай-нэн кУ-хэн", icon: "🥧" },
    { de: "Der Familienausflug war toll.", ru: "Семейная поездка была отличной.", tr: "дэр фа-мИ-ли-эн-аус-флук вар толь", icon: "🏕️" },
    { de: "Wir streiten uns manchmal.", ru: "Мы иногда ссоримся.", tr: "вир штрАй-тэн унс мАнх-маль", icon: "🗯️" },
    { de: "Sie ist alleinerziehend.", ru: "Она мать-одиночка.", tr: "зи ист а-лАйн-эр-ци-энт", icon: "👩‍👧" },
    { de: "Ich passe auf meinen kleinen Bruder auf.", ru: "Я присматриваю за младшим братом.", tr: "их пА-сэ ауф мАй-нэн клАй-нэн брУ-дэр ауф", icon: "👀" },
    { de: "Die Verwandten kommen zu Besuch.", ru: "Родственники приходят в гости.", tr: "ди фэр-вАн-тэн кО-мэн цу бэ-зУх", icon: "🚪" },
    { de: "Familie ist das Wichtigste.", ru: "Семья - это самое важное.", tr: "фа-мИ-ли-э ист дас вИх-тик-стэ", icon: "⭐" }
  ];
  var SPRACHMIX_STORY = [
    [
      { type: "ru", text: "В эти выходные наша " },
      { type: "de", text: "Familie" },
      { type: "ru", text: " решила поехать за город. Мои " },
      { type: "de", text: "Eltern" },
      { type: "ru", text: " давно хотели отдохнуть от городской суеты. Мой младший " },
      { type: "de", text: "Bruder" },
      { type: "ru", text: " взял с собой любимое " },
      { type: "de", text: "Spielzeug" },
      { type: "ru", text: ", а старшая " },
      { type: "de", text: "Schwester" },
      { type: "ru", text: " всю дорогу слушала музыку в наушниках." }
    ],
    [
      { type: "ru", text: "Когда мы приехали на дачу, наши " },
      { type: "de", text: "Großeltern" },
      { type: "ru", text: " уже ждали нас у ворот. " },
      { type: "de", text: "Großmutter" },
      { type: "ru", text: " испекла невероятно вкусный яблочный пирог, аромат которого чувствовался еще с улицы. " },
      { type: "de", text: "Kinder" },
      { type: "ru", text: " сразу же побежали играть в сад, а взрослые начали накрывать на стол на веранде." }
    ],
    [
      { type: "ru", text: "После плотного обеда мы пошли гулять к озеру. Погода была прекрасная. Мой " },
      { type: "de", text: "Vater" },
      { type: "ru", text: " учил меня бросать камушки по воде, а " },
      { type: "de", text: "Mutter" },
      { type: "ru", text: " фотографировала нас на память. Мы много смеялись и болтали о всяких пустяках." }
    ],
    [
      { type: "ru", text: "Вечером мы вернулись домой уставшие, но абсолютно счастливые. Я в очередной раз поняла, что " },
      { type: "de", text: "Liebe" },
      { type: "ru", text: " и поддержка близких людей – это самое важное, что есть в жизни. Каждые такие выходные объединяют наше " },
      { type: "de", text: "Generation" },
      { type: "ru", text: " и остаются в памяти навсегда." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Базовый (Знакомство с семьей)",
      messages: [
        { speaker: "Anna", de: "Hallo! Darf ich vorstellen? Das ist mein Mann, Thomas.", ru: "Привет! Разрешите представить? Это мой муж, Томас." },
        { speaker: "Bernd", de: "Freut mich, Thomas. Habt ihr Kinder?", ru: "Рад познакомиться, Томас. У вас есть дети?" },
        { speaker: "Thomas", de: "Ja, wir haben eine Tochter und einen Sohn.", ru: "Да, у нас есть дочь и сын." },
        { speaker: "Bernd", de: "Wie alt sind sie?", ru: "Сколько им лет?" },
        { speaker: "Anna", de: "Die Tochter ist fünf und der Sohn ist acht Jahre alt.", ru: "Дочери пять, а сыну восемь лет." }
      ]
    },
    {
      level: "Средний (Забираем детей)",
      messages: [
        { speaker: "Frau Müller", de: "Guten Tag! Ich komme, um Lukas abzuholen.", ru: "Добрый день! Я пришла забрать Лукаса." },
        { speaker: "Erzieherin", de: "Hallo Frau Müller. Lukas spielt gerade noch mit den anderen Kindern.", ru: "Здравствуйте, фрау Мюллер. Лукас как раз еще играет с другими детьми." },
        { speaker: "Frau Müller", de: "Kein Problem. War er heute brav?", ru: "Без проблем. Он сегодня хорошо себя вел?" },
        { speaker: "Erzieherin", de: "Ja, sehr. Sie haben heute im Garten ein großes Schloss gebaut.", ru: "Да, очень. Они сегодня в саду построили большой замок." },
        { speaker: "Frau Müller", de: "Das ist schön. Lukas, komm, wir gehen nach Hause! Der Papa wartet schon.", ru: "Это здорово. Лукас, пошли, мы идем домой! Папа уже ждет." }
      ]
    },
    {
      level: "Продвинутый (Конфликт с подростком)",
      messages: [
        { speaker: "Mutter", de: "Leon, du bist gestern viel zu spät nach Hause gekommen!", ru: "Леон, ты вчера пришел домой слишком поздно!" },
        { speaker: "Leon", de: "Mama, reg dich nicht auf. Es war nur eine halbe Stunde später.", ru: "Мама, не злись. Всего на полчаса позже." },
        { speaker: "Vater", de: "Es geht ums Prinzip, Leon. Wir machen uns Sorgen um dich. Du bist erst fünfzehn.", ru: "Дело в принципе, Леон. Мы за тебя беспокоимся. Тебе всего пятнадцать." },
        { speaker: "Leon", de: "Alle meine Freunde dürfen bis Mitternacht draußen bleiben. Nur ich nicht!", ru: "Всем моим друзьям разрешают гулять до полуночи. Только мне нет!" },
        { speaker: "Mutter", de: "Wir sind aber nicht die Eltern deiner Freunde. Unsere Regel lautet: 22 Uhr bist du zu Hause. Verstanden?", ru: "Но мы не родители твоих друзей. Наше правило гласит: в 22:00 ты дома. Понятно?" },
        { speaker: "Leon", de: "(seufzt) Ja, okay. Ich versuche, nächstes Mal pünktlich zu sein.", ru: "(вздыхает) Да, окей. Я постараюсь в следующий раз быть вовремя." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "Как сказать “Мои родители” на немецком?",
      options: ["Mein Eltern", "Meine Eltern", "Meinen Eltern"],
      correct: 1,
      explanation: "Слово 'die Eltern' (родители) всегда используется во множественном числе. Поэтому притяжательное местоимение 'mein' должно иметь окончание '-e' (meine)."
    },
    {
      question: "Выберите правильный перевод: “Он мой старший брат”.",
      options: ["Er ist mein älter Bruder.", "Er ist mein älterer Bruder.", "Er ist meine ältere Bruder."],
      correct: 1,
      explanation: "Слово 'der Bruder' мужского рода (der). После притяжательного местоимения без окончания (mein) прилагательное получает сильное окончание '-er' (älterer)."
    },
    {
      question: "Что означает слово “die Geschwister”?",
      options: ["Сестры", "Братья", "Братья и сестры"],
      correct: 2,
      explanation: "'Die Geschwister' – это собирательное существительное, обозначающее братьев и сестер вместе, подобно английскому 'siblings'."
    },
    {
      question: "Как перевести “Она мать-одиночка”?",
      options: ["Sie ist alleinmutter.", "Sie ist alleinerziehend.", "Sie ist einzeleltern."],
      correct: 1,
      explanation: "Термин 'alleinerziehend' дословно переводится как 'одна воспитывающая' и является стандартным обозначением родителя-одиночки."
    },
    {
      question: "Вставьте пропущенное слово: Wir gehen in ___ Park.",
      options: ["den", "dem", "der"],
      correct: 0,
      explanation: "Глагол движения 'gehen in' (идти куда?) требует винительного падежа (Akkusativ). Слово 'der Park' в Akkusativ меняет артикль на 'den'."
    },
    {
      question: "Какое слово обозначает “Свекровь” или “Теща”?",
      options: ["Die Stiefmutter", "Die Großmutter", "Die Schwiegermutter"],
      correct: 2,
      explanation: "Приставка 'Schwieger-' используется для родственников по браку. 'Die Schwiegermutter' – это мать мужа или жены. ('Stiefmutter' – мачеха)."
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
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-gray-200/50 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin text-gray-400", size: 32 }) }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Family Concept", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-blue-100 to-purple-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 font-medium", children: "✨ Тема: Семья и дети" }) }),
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
          " Тематический словарь"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-4 mb-8 text-sm bg-gray-50 p-4 rounded-2xl border border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-2 font-medium text-gray-700", children: "Цветовые подсказки артиклей:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-blue-400 shadow-sm" }),
            " Мужской (der)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-pink-400 shadow-sm" }),
            " Женский (die)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-emerald-400 shadow-sm" }),
            " Средний (das)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-amber-400 shadow-sm" }),
            " Множественное (Pl.)"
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
          " Полезные фразы"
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Метод Sprachmix:" }),
          " Читайте русскую историю, интуитивно понимая вставленные немецкие слова в контексте. Нажимайте на немецкие слова, чтобы услышать произношение."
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
        " Проверка знаний"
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
              children: "Проверить"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl ${isCorrect ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800"} animate-fade-in`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: isCorrect ? "✅ Правильно!" : "❌ Ошибка." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90", children: q.explanation })
          ] }) })
        ] }, qIdx);
      }) })
    ] }) });
  };
  var ChatTab = () => {
    const [messages, setMessages] = (0, import_react4.useState)([
      { role: "model", text: "Hallo! Ich bin dein deutscher Brieffreund. Lass uns über Familie, Kinder und Verwandte sprechen. Hast du eine große Familie? (Привет! Я твой немецкий друг по переписке. Давай поговорим о семье и детях. У тебя большая семья?)" }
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
      const systemInstruction = "Ты – немецкий друг по переписке. Мы обсуждаем семью, детей, родственников. Ты должен отвечать по-немецки, задавать вопросы и поддерживать беседу. Твой уровень – носитель языка, но ты стараешься говорить понятно. Если я делаю ошибки, мягко исправляй. Отвечай коротко, 1-3 предложения.";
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
        const botText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Извини, я не смог ответить.";
        setMessages((prev) => [...prev, { role: "model", text: botText }]);
      } catch (e) {
        console.error(e);
        setMessages((prev) => [...prev, { role: "model", text: "Произошла ошибка сети. Попробуй еще раз." }]);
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
            placeholder: "Напиши что-нибудь по-немецки...",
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
    { id: "vocab", label: "Словарь", icon: BookOpen },
    { id: "sprachmix", label: "Sprachmix", icon: Layers },
    { id: "dialogs", label: "Диалоги", icon: MessageSquare },
    { id: "quiz", label: "Тест", icon: SquareCheckBig },
    { id: "chat", label: "Чат", icon: MessageSquare }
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
