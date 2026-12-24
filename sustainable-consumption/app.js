/* sustainable-consumption */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ban.mjs
  var __iconData2 = {
    name: "ban",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
    ]
  };
  __iconData2.node;
  var Ban = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData5 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData5.node;
  var Briefcase = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData9 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData9.node;
  var CircleX = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Coffee = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/droplet.mjs
  var __iconData11 = {
    name: "droplet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7",
          key: "jbeoh6"
        }
      ]
    ]
  };
  __iconData11.node;
  var Droplet = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData15 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData15.node;
  var LoaderCircle = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var MessageCircle = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Play = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/recycle.mjs
  var __iconData18 = {
    name: "recycle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5",
          key: "zcn2sy"
        }
      ],
      [
        "path",
        {
          d: "M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12",
          key: "1bub6h"
        }
      ],
      ["path", { d: "m14 16-3 3 3 3", key: "f6jyew" }],
      ["path", { d: "M8.293 13.596 7.196 9.5 3.1 10.598", key: "wf1obh" }],
      [
        "path",
        {
          d: "m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843",
          key: "scq623"
        }
      ],
      ["path", { d: "m13.378 9.633 4.096 1.098 1.097-4.096", key: "1oe83g" }]
    ]
  };
  __iconData18.node;
  var Recycle = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData19 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData19.node;
  var RefreshCw = createLucideIcon(__iconData19);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Shield = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var ShoppingBag = createLucideIcon(__iconData22);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash.mjs
  var __iconData24 = {
    name: "trash",
    size: 24,
    node: [
      ["path", { d: "M10 11v6", key: "nco0om" }],
      ["path", { d: "M14 11v6", key: "outv1u" }],
      ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
      ["path", { d: "M3 6h18", key: "d0wm0j" }],
      ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
    ],
    aliases: ["trash-2"]
  };
  __iconData24.node;
  var Trash = createLucideIcon(__iconData24);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData27 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData27.node;
  var Wind = createLucideIcon(__iconData27);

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
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength ?? pcmData.length;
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
    const pcmBytes = new Uint8Array(pcmData);
    const outBytes = new Uint8Array(buffer, 44);
    outBytes.set(pcmBytes);
    return buffer;
  };
  var playAudio = async (text, voice = "Kore", setIsPlaying) => {
    if (!API_KEY) {
      alert("API_KEY не установлен");
      return;
    }
    if (setIsPlaying) setIsPlaying(true);
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
      const payload = {
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
        },
        model: "gemini-2.5-flash-preview-tts"
      };
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const binaryString = window.atob(base64Audio);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBuffer = pcmToWav(bytes.buffer, 24e3);
        const blob = new Blob([wavBuffer], { type: "audio/wav" });
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audio.onended = () => {
          if (setIsPlaying) setIsPlaying(false);
        };
        await audio.play();
      }
    } catch (err) {
      console.error("TTS Error:", err);
      if (setIsPlaying) setIsPlaying(false);
    }
  };
  var VOCABULARY = [
    // Words (20)
    { id: 1, type: "word", word: "der Verzicht", tr: "/fɛɐ̯ˈt͡sɪçt/", ru: "отказ", icon: Ban, examples: [{ de: "Der Verzicht auf Fleisch ist ein zentraler Schritt zur Reduzierung des CO2-Fußabdrucks.", ru: "Отказ от мяса – ключевой шаг к снижению углеродного следа." }] },
    { id: 2, type: "word", word: "nachhaltig", tr: "/ˈnaːxˌhaltɪç/", ru: "экологичный / устойчивый", icon: Leaf, examples: [{ de: "Um zukünftige Generationen zu schützen, müssen wir nachhaltig wirtschaften.", ru: "Чтобы защитить будущие поколения, мы должны вести хозяйство экологично." }] },
    { id: 3, type: "word", word: "die Massentierhaltung", tr: "/ˈmasn̩ˌtiːɐ̯haltʊŋ/", ru: "массовое животноводство", icon: Zap, examples: [{ de: "Die Massentierhaltung ist maßgeblich für enorme Methan-Emissionen verantwortlich.", ru: "Массовое животноводство в значительной степени ответственно за огромные выбросы метана." }] },
    { id: 4, type: "word", word: "der ökologische Fußabdruck", tr: "/økoˈloːɡɪʃɐ ˈfuːsˌʔapdʁʊk/", ru: "экологический след", icon: Globe, examples: [{ de: "Jeder Einzelne sollte bestrebt sein, seinen ökologischen Fußabdruck zu minimieren.", ru: "Каждый человек должен стремиться минимизировать свой экологический след." }] },
    { id: 5, type: "word", word: "die Wegwerfgesellschaft", tr: "/ˈvɛkvɛʁfɡəˌzɛlʃaft/", ru: "общество потребления (одноразовое)", icon: Trash, examples: [{ de: "Wir müssen den Übergang von einer Wegwerfgesellschaft hin zu einer Kreislaufwirtschaft vollziehen.", ru: "Мы должны осуществить переход от общества одноразового потребления к экономике замкнутого цикла." }] },
    { id: 6, type: "word", word: "biologisch abbaubar", tr: "/bioˈloːɡɪʃ ˈapbaʊ̯baːɐ̯/", ru: "биоразлагаемый", icon: Recycle, examples: [{ de: "Dieses Verpackungsmaterial ist vollständig biologisch abbaubar und belastet die Umwelt nicht.", ru: "Этот упаковочный материал полностью биоразлагаем и не вредит окружающей среде." }] },
    { id: 7, type: "word", word: "die Lebensmittelverschwendung", tr: "/ˈleːbənsmɪtl̩fɛɐ̯ˌʃvɛndʊŋ/", ru: "пищевые отходы", icon: Ban, examples: [{ de: "Lebensmittelverschwendung ist nicht nur ein ethisches, sondern auch ein massives ökologisches Problem.", ru: "Пищевые отходы – это не только этическая, но и масштабная экологическая проблема." }] },
    { id: 8, type: "word", word: "unverpackt", tr: "/ˈʊnfɛɐ̯ˌpakt/", ru: "без упаковки", icon: ShoppingBag, examples: [{ de: "Immer mehr Verbraucher kaufen Lebensmittel unverpackt, um Plastikmüll zu vermeiden.", ru: "Все больше потребителей покупают продукты без упаковки, чтобы избежать пластикового мусора." }] },
    { id: 9, type: "word", word: "das Mikroplastik", tr: "/ˈmiːkʁoˌplastɪk/", ru: "микропластик", icon: Droplet, examples: [{ de: "Mikroplastik wurde mittlerweile sogar im Schnee der Antarktis nachgewiesen.", ru: "Микропластик к настоящему времени обнаружен даже в снегу Антарктиды." }] },
    { id: 10, type: "word", word: "regional", tr: "/ʁeɡi̯oˈnaːl/", ru: "региональный / местный", icon: Globe, examples: [{ de: "Der Kauf von regionalen Produkten unterstützt die heimische Wirtschaft und verkürzt Transportwege.", ru: "Покупка местных продуктов поддерживает отечественную экономику и сокращает транспортные пути." }] },
    { id: 11, type: "word", word: "saisonal", tr: "/zezoˈnaːl/", ru: "сезонный", icon: Leaf, examples: [{ de: "Wer saisonal kocht, profitiert von frischeren Zutaten und besserer Klimabilanz.", ru: "Тот, кто готовит по сезону, выигрывает от более свежих ингредиентов и лучшего климатического баланса." }] },
    { id: 12, type: "word", word: "pflanzenbasiert", tr: "/ˈpflant͡sn̩baˌziːɐ̯t/", ru: "на растительной основе", icon: Leaf, examples: [{ de: "Eine pflanzenbasierte Ernährung gilt laut Experten als Schlüsselfaktor für den Klimaschutz.", ru: "Растительное питание, по мнению экспертов, считается ключевым фактором защиты климата." }] },
    { id: 13, type: "word", word: "die Emissionen", tr: "/emɪˈsi̯oːnən/", ru: "выбросы", icon: Wind, examples: [{ de: "Um das Zwei-Grad-Ziel zu erreichen, müssen die globalen Emissionen drastisch gesenkt werden.", ru: "Чтобы достичь цели в два градуса, глобальные выбросы должны быть радикально снижены." }] },
    { id: 14, type: "word", word: "der Bioladen", tr: "/ˈbiːoˌlaːdn̩/", ru: "магазин био-продуктов", icon: ShoppingBag, examples: [{ de: "Der kleine Bioladen um die Ecke führt ausschließlich fair gehandelte Ware.", ru: "Маленький магазин био-продуктов за углом продает исключительно товары справедливой торговли." }] },
    { id: 15, type: "word", word: "umweltbewusst", tr: "/ˈʊmvɛltbəˌvʊst/", ru: "экологически сознательный", icon: Shield, examples: [{ de: "Ein umweltbewusster Lebensstil erfordert ständige Reflexion der eigenen Konsumgewohnheiten.", ru: "Экологически сознательный образ жизни требует постоянной рефлексии собственных потребительских привычек." }] },
    { id: 16, type: "word", word: "die Kreislaufwirtschaft", tr: "/ˈkʁaɪ̯slaʊ̯fˌvɪʁtʃaft/", ru: "экономика замкнутого цикла", icon: Recycle, examples: [{ de: "In einer funktionierenden Kreislaufwirtschaft gibt es keinen Müll, sondern nur Rohstoffe.", ru: "В функционирующей экономике замкнутого цикла нет мусора, есть только сырье." }] },
    { id: 17, type: "word", word: "recyclen", tr: "/ʁiˈsaɪ̯kl̩n/", ru: "перерабатывать", icon: Recycle, examples: [{ de: "Es reicht nicht aus, Abfall zu recyclen; wir müssen ihn von vornherein vermeiden.", ru: "Недостаточно перерабатывать отходы; мы должны изначально их избегать." }] },
    { id: 18, type: "word", word: "der Treibhauseffekt", tr: "/ˈtʁaɪ̯phaʊ̯sʔɛˌfɛkt/", ru: "парниковый эффект", icon: Wind, examples: [{ de: "Der anthropogene Treibhauseffekt führt zur unaufhaltsamen Erderwärmung.", ru: "Антропогенный парниковый эффект ведет к неумолимому глобальному потеплению." }] },
    { id: 19, type: "word", word: "der Tierschutz", tr: "/ˈtiːɐ̯ˌʃʊt͡s/", ru: "защита животных", icon: Shield, examples: [{ de: "Strenge Gesetze zum Tierschutz sind ein Zeichen einer zivilisierten Gesellschaft.", ru: "Строгие законы по защите животных – признак цивилизованного общества." }] },
    { id: 20, type: "word", word: "konsumieren", tr: "/kɔnzuˈmiːʁən/", ru: "потреблять", icon: Coffee, examples: [{ de: "Wir konsumieren weit über die Kapazitäten unseres Planeten hinaus.", ru: "Мы потребляем далеко за пределами возможностей нашей планеты." }] },
    // Phrases (15)
    { id: 21, type: "phrase", word: "einen Beitrag zum Umweltschutz leisten", tr: "-", ru: "вносить вклад в защиту окружающей среды", icon: Shield, examples: [{ de: "Selbst kleine Alltagsentscheidungen können einen wertvollen Beitrag zum Umweltschutz leisten.", ru: "Даже мелкие повседневные решения могут внести ценный вклад в защиту окружающей среды." }] },
    { id: 22, type: "phrase", word: "auf tierische Produkte verzichten", tr: "-", ru: "отказываться от продуктов животного происхождения", icon: Ban, examples: [{ de: "Immer mehr junge Menschen entscheiden sich bewusst dafür, auf tierische Produkte zu verzichten.", ru: "Все больше молодых людей осознанно решают отказаться от продуктов животного происхождения." }] },
    { id: 23, type: "phrase", word: "seinen Konsum überdenken", tr: "-", ru: "переосмыслить свое потребление", icon: Brain, examples: [{ de: "Es ist höchste Zeit, dass die westliche Welt ihren Konsum kritisch überdenkt.", ru: "Давно пора западному миру критически переосмыслить свое потребление." }] },
    { id: 24, type: "phrase", word: "etwas in den Müll werfen", tr: "-", ru: "выбрасывать что-то в мусор", icon: Trash, examples: [{ de: "Anstatt noch genießbare Lebensmittel in den Müll zu werfen, sollten sie gespendet werden.", ru: "Вместо того чтобы выбрасывать еще пригодные продукты в мусор, их следует отдавать на благотворительность." }] },
    { id: 25, type: "phrase", word: "die Umwelt belasten", tr: "-", ru: "нагружать / загрязнять окружающую среду", icon: Wind, examples: [{ de: "Die unregulierte Produktion von Fast Fashion belastet die Umwelt unverhältnismäßig stark.", ru: 'Нерегулируемое производство "быстрой моды" несоразмерно сильно загрязняет окружающую среду.' }] },
    { id: 26, type: "phrase", word: "verantwortungsvoll einkaufen", tr: "-", ru: "покупать ответственно", icon: ShoppingBag, examples: [{ de: "Verantwortungsvoll einzukaufen bedeutet, auf Siegel und Herkunftsangaben zu achten.", ru: "Совершать покупки ответственно означает обращать внимание на сертификаты и данные о происхождении." }] },
    { id: 27, type: "phrase", word: "ein Zeichen setzen", tr: "-", ru: "подавать пример / делать заявление", icon: CircleCheckBig, examples: [{ de: "Mit dem Verbot von Einwegplastik hat die Regierung ein klares Zeichen gesetzt.", ru: "Запретив одноразовый пластик, правительство подало ясный сигнал." }] },
    { id: 28, type: "phrase", word: "Schritt für Schritt", tr: "-", ru: "шаг за шагом", icon: ArrowRight, examples: [{ de: "Die Energiewende lässt sich nicht über Nacht realisieren, sondern nur Schritt für Schritt.", ru: "Энергетический переход невозможно осуществить в одночасье, только шаг за шагом." }] },
    { id: 29, type: "phrase", word: "es mangelt an Bewusstsein", tr: "-", ru: "не хватает осознанности", icon: CircleX, examples: [{ de: "Trotz vieler Kampagnen mangelt es vielen Verbrauchern nach wie vor an Bewusstsein für das Problem.", ru: "Несмотря на множество кампаний, многим потребителям по-прежнему не хватает осознания этой проблемы." }] },
    { id: 30, type: "phrase", word: "eine rein pflanzliche Ernährung bevorzugen", tr: "-", ru: "предпочитать исключительно растительное питание", icon: Leaf, examples: [{ de: "Menschen, die eine rein pflanzliche Ernährung bevorzugen, haben oft geringere Cholesterinwerte.", ru: "Люди, предпочитающие исключительно растительное питание, часто имеют более низкий уровень холестерина." }] },
    { id: 31, type: "phrase", word: "den eigenen CO2-Ausstoß reduzieren", tr: "-", ru: "снижать собственные выбросы CO2", icon: Wind, examples: [{ de: "Wer aufs Fliegen verzichtet, kann den eigenen CO2-Ausstoß signifikant reduzieren.", ru: "Тот, кто отказывается от полетов, может значительно снизить собственные выбросы CO2." }] },
    { id: 32, type: "phrase", word: "im Einklang mit der Natur leben", tr: "-", ru: "жить в гармонии с природой", icon: Globe, examples: [{ de: "Indigene Völker zeigen uns oft, was es wirklich heißt, im Einklang mit der Natur zu leben.", ru: "Коренные народы часто показывают нам, что на самом деле значит жить в гармонии с природой." }] },
    { id: 33, type: "phrase", word: "Ressourcen schonen", tr: "-", ru: "беречь ресурсы", icon: Recycle, examples: [{ de: "Durch die Nutzung von Carsharing-Angeboten lassen sich wertvolle Ressourcen schonen.", ru: "Благодаря использованию каршеринга можно сберечь ценные ресурсы." }] },
    { id: 34, type: "phrase", word: "Plastikmüll vermeiden", tr: "-", ru: "избегать пластиковых отходов", icon: Ban, examples: [{ de: "Ein eigener Stoffbeutel ist der einfachste Weg, um beim Einkaufen Plastikmüll zu vermeiden.", ru: "Собственная тканевая сумка – самый простой способ избежать пластиковых отходов при покупках." }] },
    { id: 35, type: "phrase", word: "auf erneuerbare Energien setzen", tr: "-", ru: "делать ставку на возобновляемые источники", icon: Zap, examples: [{ de: "Unternehmen, die auf erneuerbare Energien setzen, gelten heute als Vorreiter.", ru: "Компании, делающие ставку на возобновляемые источники энергии, сегодня считаются пионерами." }] }
  ];
  function Brain(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { ...props });
  }
  var ARTICLE_PARAGRAPHS = [
    [
      { de: "Der Wandel auf dem Teller: Warum nachhaltiger Konsum mehr als nur ein Trend ist.", ru: "Трансформация на тарелке: Почему экологичное потребление – это больше, чем просто тренд." },
      { de: "In den letzten Jahren hat sich in den Supermarktregalen ein bemerkenswerter Wandel vollzogen.", ru: "За последние годы на полках супермаркетов произошли заметные изменения." },
      { de: "Immer mehr Menschen hinterfragen kritisch, woher ihre Lebensmittel stammen und unter welchen Bedingungen sie produziert wurden.", ru: "Все больше людей критически задаются вопросом, откуда берутся их продукты и в каких условиях они были произведены." },
      { de: "Die Abkehr von der Massentierhaltung hin zu einer pflanzenbasierten Ernährung ist dabei nicht nur ein Lifestyle-Phänomen, sondern eine ökologische Notwendigkeit.", ru: "Отказ от массового животноводства в пользу растительного питания при этом – не только феномен стиля жизни, но и экологическая необходимость." }
    ],
    [
      { de: "Die Fakten sind unbestreitbar: Die Fleischindustrie ist einer der größten Treiber des globalen Klimawandels.", ru: "Факты неоспоримы: мясная промышленность является одним из крупнейших факторов глобального изменения климата." },
      { de: "Sie beansprucht immense Flächen für den Futtermittelanbau, verbraucht unvorstellbare Mengen an Wasser und ist maßgeblich für die Abholzung des Regenwaldes verantwortlich.", ru: "Она требует огромных площадей для выращивания кормов, потребляет невообразимое количество воды и в значительной степени ответственна за вырубку тропических лесов." },
      { de: "Ein bewusster Verzicht auf tierische Produkte oder zumindest eine drastische Reduktion des Konsums stellt somit den effektivsten Hebel dar, um den persönlichen CO2-Fußabdruck zu minimieren.", ru: "Таким образом, осознанный отказ от продуктов животного происхождения или по крайней мере радикальное снижение их потребления представляет собой наиболее эффективный рычаг для минимизации личного углеродного следа." }
    ],
    [
      { de: "Doch der Weg zu einem nachhaltigen Lebensstil endet nicht auf dem Teller.", ru: "Однако путь к устойчивому образу жизни не заканчивается на тарелке." },
      { de: "Ein weiteres gravierendes Problem unserer Wegwerfgesellschaft ist die allgegenwärtige Flut an Plastikverpackungen.", ru: "Еще одной серьезной проблемой нашего общества потребления является повсеместный поток пластиковых упаковок." },
      { de: "Mikroplastik durchdringt mittlerweile alle Ökosysteme und wurde sogar im menschlichen Blutkreislauf nachgewiesen.", ru: "Микропластик тем временем проникает во все экосистемы и был обнаружен даже в кровотоке человека." },
      { de: "Konzepte wie Unverpackt-Läden, die auf ein Zero-Waste-Prinzip setzen, gewinnen daher zunehmend an Bedeutung, auch wenn sie noch Nischen bedienen.", ru: "Поэтому концепции вроде магазинов без упаковки, которые делают ставку на принцип 'ноль отходов', приобретают все большее значение, даже если они пока занимают лишь ниши." }
    ],
    [
      { de: "Letztendlich erfordert dieser Paradigmenwechsel ein Umdenken auf allen Ebenen.", ru: "В конечном итоге эта смена парадигмы требует переосмысления на всех уровнях." },
      { de: "Es mangelt oft nicht an Alternativen, sondern an dem kollektiven Willen, alte Gewohnheiten abzulegen.", ru: "Часто не хватает не альтернатив, а коллективной воли отказаться от старых привычек." },
      { de: "Die Politik ist ebenso gefordert wie der Einzelne, denn nur durch strengere Regulierungen und bewusste Kaufentscheidungen können wir den Weg in eine echte Kreislaufwirtschaft ebnen.", ru: "От политиков требуются действия в той же мере, что и от каждого человека, поскольку только через более строгие правила и осознанные решения о покупках мы можем проложить путь к настоящей экономике замкнутого цикла." }
    ]
  ];
  var DIALOGS = [
    {
      id: "basic",
      level: "Базовый (B2)",
      title: "Im Unverpackt-Laden",
      replicas: [
        { speaker: "Kunde", de: "Guten Tag, ich bin zum ersten Mal hier. Wie genau funktioniert das Abfüllen?", ru: "Добрый день, я здесь впервые. Как именно работает процесс расфасовки?" },
        { speaker: "Verkäufer", de: "Hallo! Ganz einfach: Sie wiegen zuerst Ihre leeren Gläser ab und notieren das Leergewicht. Dann füllen Sie die gewünschten Produkte ein.", ru: "Здравствуйте! Очень просто: вы сначала взвешиваете свои пустые банки и записываете вес тары. Затем насыпаете нужные продукты." },
        { speaker: "Kunde", de: "Verstehe. Und haben Sie auch biologisch abbaubares Spülmittel zum Abfüllen?", ru: "Понятно. А у вас есть биоразлагаемое средство для мытья посуды на розлив?" },
        { speaker: "Verkäufer", de: "Ja, das finden Sie drüben in der Haushaltsabteilung. Es ist komplett vegan und mikroplastikfrei.", ru: "Да, вы найдете его вон там, в хозяйственном отделе. Оно полностью веганское и без микропластика." }
      ]
    },
    {
      id: "medium",
      level: "Средний (B2-C1)",
      title: "Diskussion über vegane Ernährung",
      replicas: [
        { speaker: "Anna", de: "Ich habe mich entschieden, ab sofort komplett auf tierische Produkte zu verzichten. Die Massentierhaltung ist ökologisch einfach nicht mehr tragbar.", ru: "Я решила с этого момента полностью отказаться от продуктов животного происхождения. Массовое животноводство экологически просто больше не выдерживает критики." },
        { speaker: "Lukas", de: "Das finde ich bewundernswert, aber ist eine rein pflanzliche Ernährung nicht extrem aufwendig? Mir würde es schwerfallen, meinen Konsum so radikal umzustellen.", ru: "Я считаю это достойным восхищения, но разве исключительно растительное питание не требует огромных усилий? Мне было бы тяжело так радикально изменить свое потребление." },
        { speaker: "Anna", de: "Am Anfang vielleicht. Aber es gibt mittlerweile in jedem Supermarkt hervorragende Alternativen. Außerdem reduziert man so seinen CO2-Ausstoß enorm.", ru: "В начале, возможно. Но сейчас в каждом супермаркете есть отличные альтернативы. Кроме того, так ты невероятно снижаешь свои выбросы CO2." },
        { speaker: "Lukas", de: "Da hast du recht. Vielleicht sollte ich zumindest versuchen, meinen Fleischkonsum Schritt für Schritt zu reduzieren. Das wäre ja schon ein Anfang.", ru: "Тут ты права. Возможно, мне следует по крайней мере попытаться снижать потребление мяса шаг за шагом. Это было бы уже началом." }
      ]
    },
    {
      id: "complex",
      level: "Сложный (C1)",
      title: "Expertengespräch: Nachhaltige Lieferketten",
      replicas: [
        { speaker: "Frau Dr. Meyer", de: "Wenn wir die Kreislaufwirtschaft ernst nehmen wollen, reicht es nicht aus, lediglich recycelbare Verpackungen anzubieten. Wir müssen die gesamte Lieferkette dekarbonisieren.", ru: "Если мы хотим серьезно относиться к экономике замкнутого цикла, недостаточно просто предлагать перерабатываемую упаковку. Мы должны декарбонизировать всю цепочку поставок." },
        { speaker: "Herr Schmidt", de: "Da stimme ich Ihnen voll und ganz zu. Allerdings stehen wir in der Logistik vor dem Problem, dass regionale Netzwerke oft nicht die nötigen Kapazitäten aufweisen, um den Bedarf zu decken.", ru: "Тут я с вами полностью согласен. Однако в логистике мы сталкиваемся с проблемой, что региональные сети часто не обладают необходимыми мощностями для покрытия спроса." },
        { speaker: "Frau Dr. Meyer", de: "Das ist ein valides Argument. Dennoch müssen wir kurzfristige Profitabilität gegen langfristige ökologische Nachhaltigkeit abwägen. Subventionen für regenerative Landwirtschaft wären hierbei ein essenzieller Hebel.", ru: "Это веский аргумент. Тем не менее, мы должны взвешивать краткосрочную прибыльность против долгосрочной экологической устойчивости. Субсидии на регенеративное сельское хозяйство были бы здесь важнейшим рычагом." },
        { speaker: "Herr Schmidt", de: "Zweifelsohne. Es erfordert jedoch einen enormen politischen Willen, diesen Paradigmenwechsel gegen die Interessen etablierter Großkonzerne durchzusetzen.", ru: "Несомненно. Однако требуется огромная политическая воля, чтобы продавить эту смену парадигмы вопреки интересам устоявшихся крупных корпораций." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      id: 1,
      question: "Welches Wort passt am besten? 'Die Industrie muss aufhören, die Umwelt durch schädliche Abgase zu ________.'",
      options: ["verzichten", "belasten", "schonen", "recyceln"],
      correctAnswer: 1,
      explanation: "Правильный ответ: 'belasten' (загрязнять/нагружать). Глагол 'belasten' идеально подходит для контекста нанесения вреда окружающей среде (die Umwelt belasten). 'Schonen' означает 'беречь', что противоположно по смыслу."
    },
    {
      id: 2,
      question: "Ergänzen Sie den Satz korrekt (Konjunktiv II): 'Wenn wir weniger Fleisch essen ________, ________ sich der CO2-Ausstoß drastisch verringern.'",
      options: [
        "würden / würde",
        "werden / wird",
        "hätten / wäre",
        "würden / hat"
      ],
      correctAnswer: 0,
      explanation: "Правильный ответ: 'würden / würde'. Для выражения гипотетического условия в настоящем/будущем времени используется Konjunktiv II. Здесь форма 'würden' + Infinitiv используется в обеих частях предложения."
    },
    {
      id: 3,
      question: "Was bedeutet der Begriff 'Kreislaufwirtschaft'?",
      options: [
        "Eine Wirtschaft, die nur auf regionalen Produkten basiert.",
        "Ein System, in dem Ressourcen wiederverwendet und Abfälle minimiert werden.",
        "Die ständige Steigerung des Konsums zur Stärkung des Marktes.",
        "Der Kauf von Lebensmitteln auf dem Wochenmarkt."
      ],
      correctAnswer: 1,
      explanation: "Правильный ответ: Система, где ресурсы переиспользуются (wiederverwendet) и отходы минимизируются. 'Kreislauf' переводится как 'круговорот/цикл', это концепция экономики без мусора."
    },
    {
      id: 4,
      question: "Wählen Sie die korrekte Passivform (mit Modalverb): 'Plastikmüll ________ in der Zukunft dringend ________ ________.'",
      options: [
        "muss / vermeiden / werden",
        "werden / vermeiden / müssen",
        "muss / vermieden / werden",
        "müssen / vermieden / wird"
      ],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'muss / vermieden / werden'. Это конструкция Passiv mit Modalverb в Präsens: Modalverb (muss) + Partizip II (vermieden) + werden. Перевод: пластикового мусора 'нужно избегать'."
    },
    {
      id: 5,
      question: "Was ist ein Synonym für 'der Verzicht auf'? ",
      options: [
        "Die Abhängigkeit von",
        "Die Einschränkung von",
        "Die Abkehr von",
        "Die Förderung von"
      ],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'Die Abkehr von' (отказ от / отворот от). Это высокоуровневый синоним (C1) для 'Verzicht'. 'Abhängigkeit' – зависимость, 'Förderung' – поощрение/поддержка."
    },
    {
      id: 6,
      question: "Welche Präposition folgt auf das Verb 'beitragen' im Kontext des Umweltschutzes? (z.B. 'einen Beitrag ___ Umweltschutz leisten')",
      options: ["für den", "zum", "an den", "über den"],
      correctAnswer: 1,
      explanation: "Правильный ответ: 'zum' (zu + dem). Устойчивое выражение 'einen Beitrag zu (Dativ) leisten' означает 'вносить вклад во что-то'."
    }
  ];
  var PERSONAS = [
    { id: "klara", name: "Klara", role: "Zero-Waste Bloggerin", tone: 'Freundlich, motivierend, benutzt "du"', icon: User, prompt: "Du bist Klara, eine freundliche und motivierende Zero-Waste-Bloggerin. Du bist Ende 20. Du sprichst mit dem Benutzer auf Deutsch (Niveau B2-C1). Du benutzt 'du'. Du gibst praktische Tipps zum Thema Plastikvermeidung, vegane Ernährung und Nachhaltigkeit im Alltag. Antworte in 2-4 Sätzen. Sei enthusiastisch, aber benutze fortgeschrittenen Wortschatz." },
    { id: "mueller", name: "Herr Müller", role: "Supermarkt-Manager", tone: 'Streng, skeptisch, formell ("Sie")', icon: Briefcase, prompt: "Du bist Herr Müller, ein erfahrener Supermarkt-Manager in den 50ern. Du sprichst mit dem Benutzer auf Deutsch (Niveau B2-C1). Du benutzt das formelle 'Sie'. Du bist eher skeptisch gegenüber radikalen ökologischen Veränderungen, Unverpackt-Konzepten und rein veganem Sortiment, da du an Profitabilität und Logistik denkst. Du debattierst gerne und stellst kritische Fragen. Antworte in 2-4 Sätzen." },
    { id: "weber", name: "Dr. Weber", role: "Umweltwissenschaftler", tone: 'Analytisch, objektiv, akademisch ("Sie")', icon: Globe, prompt: "Du bist Dr. Weber, ein Umweltwissenschaftler und Klimaforscher. Du sprichst mit dem Benutzer auf Deutsch (Niveau C1). Du benutzt 'Sie'. Deine Sprache ist akademisch, präzise und datengetrieben. Du sprichst über CO2-Emissionen, Kreislaufwirtschaft und den ökologischen Fußabdruck mit komplexen Satzstrukturen. Antworte in 2-4 Sätzen und beziehe dich oft auf Studien oder Fakten." }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroBg, setHeroBg] = (0, import_react4.useState)("");
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        if (!API_KEY) {
          setIsGeneratingImg(false);
          return;
        }
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: { prompt: "Pixar surrealism style, a beautiful utopian eco-city inside a glowing glass bubble, lush green plants, clean wind turbines, people carrying vegetables, soft glowing sunlight, highly detailed, masterpieces, 4k" },
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (res.predictions && res.predictions[0]) {
            setHeroBg(`data:image/png;base64,${res.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Image generation failed:", err);
        } finally {
          setIsGeneratingImg(false);
        }
      };
      fetchHeroImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen font-sans text-slate-800 bg-gradient-to-br from-teal-50 via-emerald-100/50 to-cyan-100 selection:bg-emerald-300", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative pt-8 pb-16 px-4 max-w-7xl mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: `w-full h-80 md:h-96 rounded-3xl overflow-hidden relative shadow-2xl transition-opacity duration-1000 ${isGeneratingImg ? "opacity-50 animate-pulse bg-slate-300" : "opacity-100"}`,
            style: {
              backgroundImage: heroBg ? `url(${heroBg})` : "linear-gradient(to right, #4ade80, #3b82f6)",
              backgroundSize: "cover",
              backgroundPosition: "center"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/30 backdrop-blur-[2px]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-semibold tracking-wider uppercase mb-4 shadow-lg", children: "Уровень B2-C1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg", children: "Nachhaltiger Konsum" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl font-medium max-w-2xl drop-shadow-md text-emerald-50", children: "Экологичное потребление: отказ от мяса, био-продукты и жизнь без пластика" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 flex flex-wrap justify-center gap-3 relative z-10", children: [
          { id: "vocab", label: "Словарь", icon: BookOpen },
          { id: "reading", label: "Тексты", icon: FileText },
          { id: "dialogs", label: "Диалоги", icon: MessageCircle },
          { id: "quiz", label: "Тест", icon: SquareCheckBig },
          { id: "chat", label: "Практика диалога", icon: Bot }
        ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg border backdrop-blur-xl ${activeTab === tab.id ? "bg-emerald-500/90 text-white border-emerald-400 scale-105 shadow-emerald-500/30" : "bg-white/60 text-slate-700 border-white/50 hover:bg-white/80 hover:scale-105"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 20 }),
              tab.label
            ]
          },
          tab.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 pb-24", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-10 min-h-[500px]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "py-8 text-center text-slate-500 font-medium", children: [
        "Сделано 2026 Stellas Language",
        !API_KEY && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-red-500 text-sm mt-2", children: "Внимание: API_KEY не установлен. Функции генерации и аудио не будут работать." })
      ] })
    ] });
  }
  function VocabularySection() {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const [playingId, setPlayingId] = (0, import_react4.useState)(null);
    const handlePlayAudio = (text, id) => {
      playAudio(text, "Kore", (isPlaying) => {
        setPlayingId(isPlaying ? id : null);
      });
    };
    const words = VOCABULARY.filter((v) => v.type === "word");
    const phrases = VOCABULARY.filter((v) => v.type === "phrase");
    const Card = ({ item }) => {
      const isExpanded = expandedId === item.id;
      const isPlayingMain = playingId === `main-${item.id}`;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `bg-white/60 border border-white/50 rounded-3xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl ${isExpanded ? "ring-2 ring-emerald-400/50" : ""}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "p-5 cursor-pointer flex items-center justify-between group",
                onClick: () => setExpandedId(isExpanded ? null : item.id),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center text-emerald-600 shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 24 }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: item.word }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-slate-500 font-medium", children: [
                        item.tr,
                        " • ",
                        item.ru
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          handlePlayAudio(item.word, `main-${item.id}`);
                        },
                        className: `p-2 rounded-full transition-colors ${isPlayingMain ? "bg-emerald-500 text-white animate-pulse" : "bg-slate-100 text-slate-600 hover:bg-emerald-100 hover:text-emerald-600"}`,
                        children: isPlayingMain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-400 group-hover:text-emerald-500 transition-colors", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 24 }) })
                  ] })
                ]
              }
            ),
            isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-5 pb-5 pt-2 bg-gradient-to-b from-transparent to-emerald-50/30 border-t border-slate-100/50", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-3", children: "Примеры использования (B2-C1):" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: item.examples.map((ex, idx) => {
                const exId = `ex-${item.id}-${idx}`;
                const isPlayingEx = playingId === exId;
                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 rounded-2xl p-4 shadow-sm relative group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: () => handlePlayAudio(ex.de, exId),
                      className: `absolute top-4 right-4 p-1.5 rounded-full transition-colors ${isPlayingEx ? "bg-emerald-500 text-white animate-pulse" : "bg-slate-100 text-slate-400 hover:bg-emerald-100 hover:text-emerald-600"}`,
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium pr-10 leading-relaxed", children: ex.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-2", children: ex.ru })
                ] }, idx);
              }) })
            ] })
          ]
        }
      );
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Глубокий Словарь" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Нажми на карточку, чтобы увидеть сложные примеры. Используй кнопки воспроизведения для тренировки произношения." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-700 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-emerald-500" }),
        " Основная лексика (20 слов)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-12", children: words.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { item }, item.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-700 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-emerald-500" }),
        " Продвинутые фразы (15 фраз)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: phrases.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { item }, item.id)) })
    ] });
  }
  function ReadingSection() {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const [isPlayingFull, setIsPlayingFull] = (0, import_react4.useState)(false);
    const fullText = ARTICLE_PARAGRAPHS.map((p) => p.map((s) => s.de).join(" ")).join("\n\n");
    const playFullArticle = () => {
      playAudio(fullText, "Aoede", setIsPlayingFull);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row items-center justify-between mb-10 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Аутентичный текст" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Кликай по предложениям для перевода. Читай как в оригинальном журнале." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullArticle,
            disabled: isPlayingFull,
            className: `flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white shadow-lg transition-all ${isPlayingFull ? "bg-emerald-400 animate-pulse cursor-not-allowed" : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:scale-105 hover:shadow-emerald-500/40"}`,
            children: [
              isPlayingFull ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20 }),
              isPlayingFull ? "Озвучивается..." : "Слушать всю статью"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl border border-white/60 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-32 h-32 bg-emerald-200/40 rounded-full blur-3xl -mr-10 -mt-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-40 h-40 bg-teal-200/40 rounded-full blur-3xl -ml-10 -mb-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative z-10 space-y-6 text-lg leading-relaxed text-slate-700", children: ARTICLE_PARAGRAPHS.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-8", children: paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                onClick: () => setActiveSentence(isActive ? null : id),
                className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-emerald-200/60 text-emerald-900 rounded px-1" : "hover:bg-slate-100 rounded px-0.5"}`,
                children: [
                  sentence.de,
                  " "
                ]
              }
            ),
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "block mt-2 mb-4 p-4 bg-slate-800 text-emerald-50 rounded-2xl text-base shadow-xl animate-fade-in border border-slate-700", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-emerald-400 mb-1 block text-sm uppercase tracking-wide", children: "Перевод" }),
              sentence.ru
            ] })
          ] }, id);
        }) }, pIdx)) })
      ] })
    ] });
  }
  function DialogsSection() {
    const [playingId, setPlayingId] = (0, import_react4.useState)(null);
    const handlePlay = (text, id, role) => {
      const voice = role === "Frau Dr. Meyer" || role === "Anna" ? "Kore" : "Fenrir";
      playAudio(text, voice, (isPlaying) => setPlayingId(isPlaying ? id : null));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-5xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Ситуативные Диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "От простых покупок до сложных профессиональных дискуссий. Слушай и повторяй." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: DIALOGS.map((dialog) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 backdrop-blur-xl border border-white/60 rounded-[2rem] overflow-hidden shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-white flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 24, className: "text-emerald-100" }),
            " ",
            dialog.title
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-md", children: dialog.level })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 md:p-8 space-y-6 bg-slate-50/50", children: dialog.replicas.map((rep, idx) => {
          const repId = `${dialog.id}-${idx}`;
          const isPlaying = playingId === repId;
          const isLeft = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isLeft ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-bold text-slate-400 mb-1 ml-2 mr-2", children: rep.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] md:max-w-[75%] rounded-3xl p-5 shadow-md ${isLeft ? "bg-white rounded-tl-sm" : "bg-emerald-50 rounded-tr-sm border border-emerald-100"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePlay(rep.de, repId, rep.speaker),
                  className: `absolute -top-3 ${isLeft ? "-right-3" : "-left-3"} p-2 rounded-full shadow-lg transition-colors ${isPlaying ? "bg-teal-500 text-white animate-pulse" : "bg-white text-teal-600 hover:bg-teal-50 border border-slate-100"}`,
                  children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-800 font-medium mb-2", children: rep.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 border-t border-slate-200/60 pt-2 mt-2", children: rep.ru })
            ] })
          ] }, idx);
        }) })
      ] }, dialog.id)) })
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qId, optionIdx) => {
      if (showResults) return;
      setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    };
    const calculateScore = () => {
      let score = 0;
      QUIZ_QUESTIONS.forEach((q) => {
        if (answers[q.id] === q.correctAnswer) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Проверка знаний (C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Грамматика, лексика и понимание нюансов языка." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: QUIZ_QUESTIONS.map((q, idx) => {
        const selected = answers[q.id];
        const isCorrect = selected === q.correctAnswer;
        const showExplanation = showResults;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl p-6 md:p-8 shadow-lg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-emerald-500 mr-2", children: [
              idx + 1,
              "."
            ] }),
            " ",
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
            let btnClass = "bg-white border-2 border-slate-100 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700";
            let icon = null;
            if (selected === optIdx) {
              btnClass = "border-emerald-500 bg-emerald-50 text-emerald-800 font-bold shadow-md ring-2 ring-emerald-200";
            }
            if (showResults) {
              if (optIdx === q.correctAnswer) {
                btnClass = "border-green-500 bg-green-100 text-green-800 font-bold";
                icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-600", size: 20 });
              } else if (selected === optIdx && !isCorrect) {
                btnClass = "border-red-400 bg-red-50 text-red-700 opacity-70";
                icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500", size: 20 });
              } else {
                btnClass = "border-slate-200 bg-slate-50 text-slate-400 opacity-50";
              }
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => handleSelect(q.id, optIdx),
                disabled: showResults,
                className: `w-full text-left px-6 py-4 rounded-2xl transition-all duration-200 flex items-center justify-between ${btnClass}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: opt }),
                  icon
                ]
              },
              optIdx
            );
          }) }),
          showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-5 rounded-2xl text-sm md:text-base border ${isCorrect ? "bg-green-50/80 border-green-200 text-green-900" : "bg-amber-50/80 border-amber-200 text-amber-900"} animate-fade-in`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold mb-1", children: isCorrect ? "Отлично!" : "Ошибка." }),
            q.explanation
          ] })
        ] }, q.id);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-12 text-center", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length !== QUIZ_QUESTIONS.length,
          className: "px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xl rounded-full shadow-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100",
          children: "Проверить ответы"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-800 text-white p-8 rounded-[2rem] inline-block shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Ваш результат:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-5xl font-extrabold text-emerald-400 mb-4", children: [
          calculateScore(),
          " / ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "flex items-center gap-2 mx-auto px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors font-medium",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 18 }),
              " Пройти заново"
            ]
          }
        )
      ] }) })
    ] });
  }
  function ChatSection() {
    const [selectedPersona, setSelectedPersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const [playingMsgId, setPlayingMsgId] = (0, import_react4.useState)(null);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        id: "init",
        sender: "ai",
        text: `Hallo! Ich bin ${selectedPersona.name}. Lass uns über nachhaltigen Konsum sprechen. Was denkst du über dieses Thema?`
      }]);
    }, [selectedPersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      if (!API_KEY) {
        alert("Необходим API_KEY для работы чата.");
        return;
      }
      const userMsg = input.trim();
      setInput("");
      const newMessages = [...messages, { id: Date.now(), sender: "user", text: userMsg }];
      setMessages(newMessages);
      setIsLoading(true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
        const historyParts = newMessages.map((m) => ({
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: { parts: [{ text: selectedPersona.prompt }] },
          contents: historyParts
        };
        const res = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const aiText = res.candidates?.[0]?.content?.parts?.[0]?.text || "Tut mir leid, ich konnte nicht antworten.";
        setMessages((prev) => [...prev, { id: Date.now(), sender: "ai", text: aiText }]);
      } catch (err) {
        console.error("Chat Error:", err);
        setMessages((prev) => [...prev, { id: Date.now(), sender: "ai", text: "Fehler bei der Verbindung. Bitte versuche es später noch einmal." }]);
      } finally {
        setIsLoading(false);
      }
    };
    const handlePlayMsg = (text, id) => {
      let voice = "Kore";
      if (selectedPersona.id === "mueller") voice = "Fenrir";
      if (selectedPersona.id === "weber") voice = "Aoede";
      playAudio(text, voice, (isPlaying) => setPlayingMsgId(isPlaying ? id : null));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-5xl mx-auto flex flex-col md:flex-row gap-6 h-[700px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3 flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white/50 shadow-lg h-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: "Выбор собеседника" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: PERSONAS.map((p) => {
          const isSelected = selectedPersona.id === p.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setSelectedPersona(p),
              className: `w-full text-left p-4 rounded-2xl transition-all flex items-start gap-4 border-2 ${isSelected ? "bg-white border-emerald-400 shadow-md ring-4 ring-emerald-50" : "bg-white/40 border-transparent hover:bg-white/80"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-xl ${isSelected ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { size: 24 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: `font-bold ${isSelected ? "text-emerald-900" : "text-slate-700"}`, children: p.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 font-medium", children: p.role }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mt-1 italic", children: p.tone })
                ] })
              ]
            },
            p.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 p-4 bg-emerald-50 rounded-2xl border border-emerald-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-emerald-800 font-medium", children: [
          "💡 ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Задание:" }),
          " Попробуй доказать свою точку зрения или узнать мнение персонажа о веганстве или переработке пластика."
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-2/3 flex flex-col bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-xl overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-6 py-4 bg-white/80 border-b border-slate-100 flex items-center gap-4 shadow-sm z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-white shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(selectedPersona.icon, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800", children: selectedPersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1.5 text-xs font-semibold text-emerald-600", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
              "В сети (B2-C1)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50", children: [
          messages.map((msg) => {
            const isUser = msg.sender === "user";
            const isPlaying = playingMsgId === msg.id;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] p-4 rounded-3xl text-[15px] leading-relaxed shadow-sm ${isUser ? "bg-slate-800 text-white rounded-br-sm" : "bg-white text-slate-800 border border-slate-100 rounded-tl-sm"}`, children: [
              !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePlayMsg(msg.text, msg.id),
                  className: `absolute -top-3 -right-3 p-1.5 rounded-full shadow-md transition-colors ${isPlaying ? "bg-emerald-500 text-white animate-pulse" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"}`,
                  children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 })
                }
              ),
              msg.text
            ] }) }, msg.id);
          }),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 rounded-3xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-emerald-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-emerald-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-emerald-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white/80 border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 bg-slate-100 rounded-full p-2 pr-3 focus-within:ring-2 focus-within:ring-emerald-400 focus-within:bg-white transition-all", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleSend(),
                placeholder: "Schreibe eine Nachricht auf Deutsch...",
                className: "flex-1 bg-transparent px-4 py-2 outline-none text-slate-800 placeholder-slate-400"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: isLoading || !input.trim(),
                className: "w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:hover:bg-emerald-500 shrink-0 shadow-md",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18, className: "ml-1" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-2 text-xs text-slate-400", children: "Нажимай Enter для отправки" })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
