/* climate-and-responsibility */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData5 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData5.node;
  var CircleCheck = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData6 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData6.node;
  var CircleX = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/droplets.mjs
  var __iconData7 = {
    name: "droplets",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05",
          key: "1y4i2v"
        }
      ],
      [
        "path",
        {
          d: "M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
          key: "6i0rpb"
        }
      ]
    ]
  };
  __iconData7.node;
  var Droplets = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/factory.mjs
  var __iconData8 = {
    name: "factory",
    size: 24,
    node: [
      ["path", { d: "M12 16h.01", key: "1drbdi" }],
      ["path", { d: "M16 16h.01", key: "1f9h7w" }],
      [
        "path",
        {
          d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
          key: "1iv0i2"
        }
      ],
      ["path", { d: "M8 16h.01", key: "18s6g9" }]
    ]
  };
  __iconData8.node;
  var Factory = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData9 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData9.node;
  var Globe = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Leaf = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lightbulb.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Lightbulb = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData12 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData12.node;
  var LoaderCircle = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
  var __iconData13 = {
    name: "list",
    size: 24,
    node: [
      ["path", { d: "M3 5h.01", key: "18ugdj" }],
      ["path", { d: "M3 12h.01", key: "nlz23k" }],
      ["path", { d: "M3 19h.01", key: "noohij" }],
      ["path", { d: "M8 5h13", key: "1pao27" }],
      ["path", { d: "M8 12h13", key: "1za7za" }],
      ["path", { d: "M8 19h13", key: "m83p4d" }]
    ]
  };
  __iconData13.node;
  var List = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var MessageCircle = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData15 = {
    name: "pen-tool",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18",
          key: "xomle8"
        }
      ],
      [
        "path",
        {
          d: "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z",
          key: "1l2y8y"
        }
      ],
      ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
      ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
    ]
  };
  __iconData15.node;
  var PenTool = createLucideIcon(__iconData15);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/recycle.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Recycle = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Scale = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Shield = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Sun = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData21 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData21.node;
  var TrendingUp = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData23 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData23.node;
  var User = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData24 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData24.node;
  var Users = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Volume2 = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData26 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData26.node;
  var Wind = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData27 = {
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
  __iconData27.node;
  var Zap = createLucideIcon(__iconData27);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    const delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, details: ${JSON.stringify(errorData)}`);
        }
        return await response.json();
      } catch (e) {
        if (i === retries - 1) throw e;
        await delay(delays[i]);
      }
    }
  };
  var pcmToWav = (pcmBase64, sampleRate = 24e3) => {
    const binaryString = window.atob(pcmBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const buffer = new ArrayBuffer(44 + bytes.length);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + bytes.length, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, bytes.length, true);
    const pcmView = new Int16Array(buffer, 44);
    for (let i = 0; i < bytes.length / 2; i++) {
      pcmView[i] = bytes[i * 2 + 1] << 8 | bytes[i * 2];
    }
    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };
  var playAudioBase64 = async (base64Audio) => {
    const audioUrl = pcmToWav(base64Audio);
    const audio = new Audio(audioUrl);
    return new Promise((resolve, reject) => {
      audio.onended = resolve;
      audio.onerror = reject;
      audio.play().catch(reject);
    });
  };
  var ttsApi = async (text, voice = "Zephyr") => {
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } }
        }
      },
      model: "gemini-2.5-flash-preview-tts"
    };
    const data = await fetchWithRetry(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );
    return data.candidates[0].content.parts[0].inlineData.data;
  };
  var vocabularyData = [
    // 20 Words
    { id: "w1", type: "word", word: "der Treibhauseffekt", tr: "[deɐ̯ ˈtʁaɪ̯phaʊ̯sʔɛˌfɛkt]", ru: "greenhouse effect", icon: Sun, examples: [
      { de: "Der anthropogene Treibhauseffekt beschleunigt die globale Erwärmung drastisch.", ru: "The human-made greenhouse effect is drastically accelerating global warming." },
      { de: "Ohne den natürlichen Treibhauseffekt wäre ein Leben auf der Erde kaum möglich.", ru: "Without the natural greenhouse effect, life on Earth would hardly be possible." }
    ] },
    { id: "w2", type: "word", word: "die Nachhaltigkeit", tr: "[diː ˈnaːxhaltɪçkaɪ̯t]", ru: "sustainability", icon: Leaf, examples: [
      { de: "Nachhaltigkeit muss in allen Bereichen der Wirtschaft verankert werden.", ru: "Sustainability has to be anchored in every area of the economy." }
    ] },
    { id: "w3", type: "word", word: "der CO2-Fußabdruck", tr: "[deɐ̯ ˌtseːʔoːˈtsvaɪ̯ ˈfuːsʔapˌdʁʊk]", ru: "carbon footprint", icon: Factory, examples: [
      { de: "Jeder Einzelne kann versuchen, seinen CO2-Fußabdruck durch bewussten Konsum zu minimieren.", ru: "Every individual can try to minimize their carbon footprint through conscious consumption." }
    ] },
    { id: "w4", type: "word", word: "die Energiewende", tr: "[diː ʔenɛʁˈɡiːˌvɛndə]", ru: "energy transition", icon: Zap, examples: [
      { de: "Die Energiewende erfordert enorme Investitionen in die Infrastruktur.", ru: "The energy transition requires enormous investments in infrastructure." }
    ] },
    { id: "w5", type: "word", word: "das Umweltbewusstsein", tr: "[das ˈʊmvɛltbəˌvʊstzaɪ̯n]", ru: "environmental awareness", icon: Lightbulb, examples: [
      { de: "In den letzten Jahren ist das Umweltbewusstsein in der Gesellschaft spürbar gewachsen.", ru: "Environmental awareness in society has grown noticeably in recent years." }
    ] },
    { id: "w6", type: "word", word: "die Emission", tr: "[diː ʔemɪˈsi̯oːn]", ru: "emission (into the atmosphere)", icon: Wind, examples: [
      { de: "Der Staat muss strenge Gesetze erlassen, um die Emissionen der Industrie zu drosseln.", ru: "The state has to pass strict laws to curb industrial emissions." }
    ] },
    { id: "w7", type: "word", word: "die Regulierung", tr: "[diː ʁeɡuˈliːʁʊŋ]", ru: "regulation", icon: Scale, examples: [
      { de: "Ohne staatliche Regulierung wird der freie Markt den Klimawandel nicht aufhalten.", ru: "Without government regulation, the free market won't stop climate change." }
    ] },
    { id: "w8", type: "word", word: "die Subvention", tr: "[diː zʊpvɛnˈtsi̯oːn]", ru: "subsidy", icon: TrendingUp, examples: [
      { de: "Subventionen für fossile Brennstoffe sollten umgehend abgeschafft werden.", ru: "Subsidies for fossil fuels should be abolished immediately." }
    ] },
    { id: "w9", type: "word", word: "die Ressourcenschonung", tr: "[diː ʁɛˈsʊʁsn̩ˌʃoːnʊŋ]", ru: "conservation of resources", icon: Recycle, examples: [
      { de: "Ressourcenschonung ist ein essenzieller Bestandteil der Kreislaufwirtschaft.", ru: "Conserving resources is an essential part of the circular economy." }
    ] },
    { id: "w10", type: "word", word: "der Konsumverzicht", tr: "[deɐ̯ kɔnˈzuːmfɛɐ̯ˌtsɪçt]", ru: "cutting back on consumption", icon: CircleX, examples: [
      { de: "Viele sehen im bewussten Konsumverzicht die einzige Lösung für die ökologische Krise.", ru: "Many see consciously cutting back on consumption as the only solution to the ecological crisis." }
    ] },
    { id: "w11", type: "word", word: "die Wegwerfgesellschaft", tr: "[diː ˈvɛkvɛʁfɡəˌzɛlʃaft]", ru: "throwaway society", icon: TriangleExclamationPoint, examples: [
      { de: "Wir müssen uns von der Mentalität der Wegwerfgesellschaft verabschieden.", ru: "We have to say goodbye to the mentality of the throwaway society." }
    ] },
    { id: "w12", type: "word", word: "recyceln", tr: "[ʁiˈsaɪ̯kl̩n]", ru: "to recycle", icon: Recycle, examples: [
      { de: "Es reicht nicht aus, Müll nur zu trennen; die Materialien müssen effizient recycelt werden.", ru: "It's not enough just to sort trash; the materials have to be recycled efficiently." }
    ] },
    { id: "w13", type: "word", word: "erneuerbar", tr: "[ɛɐ̯ˈnɔʏ̯ɐbaːɐ̯]", ru: "renewable", icon: Sun, examples: [
      { de: "Der Ausbau erneuerbarer Energien stockt aufgrund bürokratischer Hürden.", ru: "The expansion of renewable energy is stalling because of bureaucratic hurdles." }
    ] },
    { id: "w14", type: "word", word: "klimaneutral", tr: "[ˈkliːmanɔʏ̯ˌtʁaːl]", ru: "climate-neutral", icon: Shield, examples: [
      { de: "Die Europäische Union strebt an, bis 2050 vollständig klimaneutral zu sein.", ru: "The European Union aims to be completely climate-neutral by 2050." }
    ] },
    { id: "w15", type: "word", word: "die Eigenverantwortung", tr: "[diː ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ]", ru: "personal responsibility", icon: User, examples: [
      { de: "Oft wird die Eigenverantwortung der Bürger von der Politik als Ausrede missbraucht.", ru: "Politicians often misuse citizens' personal responsibility as an excuse." }
    ] },
    { id: "w16", type: "word", word: "das Tempolimit", tr: "[das ˈtɛmpoˌlɪmɪt]", ru: "speed limit", icon: Car, examples: [
      { de: "Die Einführung eines generellen Tempolimits auf Autobahnen ist stark umstritten.", ru: "The introduction of a general speed limit on autobahns is highly controversial." }
    ] },
    { id: "w17", type: "word", word: "der Schadstoffausstoß", tr: "[deɐ̯ ˈʃaːtʃtɔfˌʔaʊ̯sʃtoːs]", ru: "pollutant emissions", icon: Factory, examples: [
      { de: "Der Schadstoffausstoß im Verkehrssektor stagniert auf einem hohen Niveau.", ru: "Pollutant emissions in the transport sector are stagnating at a high level." }
    ] },
    { id: "w18", type: "word", word: "die Dürreperiode", tr: "[diː ˈdʏʁəpeˌʁi̯oːdə]", ru: "period of drought", icon: Sun, examples: [
      { de: "Aufgrund der zunehmenden Dürreperioden fürchtet die Landwirtschaft massive Ernteausfälle.", ru: "Because of the increasing periods of drought, farmers fear massive crop failures." }
    ] },
    { id: "w19", type: "word", word: "der Meeresspiegelanstieg", tr: "[deɐ̯ ˈmeːʁəsʃpiːɡl̩ˌʔanʃtiːk]", ru: "sea level rise", icon: Droplets, examples: [
      { de: "Der rasante Meeresspiegelanstieg bedroht küstennahe Metropolen weltweit.", ru: "The rapid rise in sea level threatens coastal cities around the world." }
    ] },
    { id: "w20", type: "word", word: "verheerend", tr: "[fɛɐ̯ˈheːʁənt]", ru: "devastating", icon: TriangleExclamationPoint, examples: [
      { de: "Die Folgen der Untätigkeit beim Klimaschutz werden verheerend sein.", ru: "The consequences of failing to act on climate protection will be devastating." }
    ] },
    // 15 Phrases
    { id: "p1", type: "phrase", word: "Maßnahmen ergreifen", tr: "[ˈmaːsˌnaːmən ɛɐ̯ˈɡʁaɪ̯fn̩]", ru: "to take measures", icon: Activity, examples: [
      { de: "Die Regierung muss umgehend drastische Maßnahmen ergreifen, um die Klimaziele zu erreichen.", ru: "The government must take drastic measures immediately to reach the climate targets." }
    ] },
    { id: "p2", type: "phrase", word: "zur Verantwortung ziehen", tr: "[tsuːɐ̯ fɛɐ̯ˈʔantvɔʁtʊŋ ˈtsiːən]", ru: "to hold accountable", icon: Scale, examples: [
      { de: "Großkonzerne, die die Umwelt verschmutzen, müssen rigoros zur Verantwortung gezogen werden.", ru: "Large corporations that pollute the environment must be held rigorously accountable." }
    ] },
    { id: "p3", type: "phrase", word: "einen Beitrag leisten", tr: "[ˈaɪ̯nən ˈbaɪ̯tʁaːk ˈlaɪ̯stn̩]", ru: "to make a contribution", icon: Users, examples: [
      { de: "Jeder Einzelne kann durch sein Konsumverhalten einen entscheidenden Beitrag leisten.", ru: "Every individual can make a crucial contribution through the way they consume." }
    ] },
    { id: "p4", type: "phrase", word: "Auswirkungen abfedern", tr: "[ˈaʊ̯sˌvɪʁkʊŋən ˈapˌfeːdɐn]", ru: "to cushion the effects", icon: Shield, examples: [
      { de: "Es werden Fonds eingerichtet, um die sozialen Auswirkungen der Energiewende abzufedern.", ru: "Funds are being set up to cushion the social effects of the energy transition." }
    ] },
    { id: "p5", type: "phrase", word: "die Initiative ergreifen", tr: "[diː initsi̯aˈtiːvə ɛɐ̯ˈɡʁaɪ̯fn̩]", ru: "to take the initiative", icon: Zap, examples: [
      { de: "Statt auf Gesetze zu warten, sollten Unternehmen selbst die Initiative ergreifen.", ru: "Instead of waiting for laws, companies should take the initiative themselves." }
    ] },
    { id: "p6", type: "phrase", word: "ein Umdenken fordern", tr: "[aɪ̯n ˈʊmˌdɛŋkn̩ ˈfɔʁdɐn]", ru: "to call for a rethink", icon: Lightbulb, examples: [
      { de: "Aktivisten fordern ein radikales Umdenken in der Verkehrspolitik.", ru: "Activists are calling for a radical rethink of transport policy." }
    ] },
    { id: "p7", type: "phrase", word: "die Vorbildfunktion erfüllen", tr: "[diː ˈfoːɐ̯bɪltfʊŋkˌtsi̯oːn ɛɐ̯ˈfʏlən]", ru: "to act as a role model", icon: User, examples: [
      { de: "Industrienationen müssen ihre Vorbildfunktion erfüllen und beim Klimaschutz vorangehen.", ru: "Industrialized nations have to act as role models and lead the way in climate protection." }
    ] },
    { id: "p8", type: "phrase", word: "an den Pranger stellen", tr: "[an deːn ˈpʁaŋɐ ˈʃtɛlən]", ru: "to publicly shame (literally: to put in the pillory)", icon: TriangleExclamationPoint, examples: [
      { de: "Es bringt wenig, den Durchschnittsverbraucher ständig für sein Verhalten an den Pranger zu stellen.", ru: "There's little point in constantly shaming the average consumer for their behavior." }
    ] },
    { id: "p9", type: "phrase", word: "den Ernst der Lage erkennen", tr: "[deːn ɛʁnst deːɐ̯ ˈlaːɡə ɛɐ̯ˈkɛnən]", ru: "to recognize how serious the situation is", icon: Activity, examples: [
      { de: "Offenbar haben viele Entscheidungsträger den Ernst der Lage noch immer nicht erkannt.", ru: "Apparently, many decision-makers still haven't recognized how serious the situation is." }
    ] },
    { id: "p10", type: "phrase", word: "Appelle an die Vernunft richten", tr: "[aˈpɛlə an diː fɛɐ̯ˈnʊnft ˈʁɪçtn̩]", ru: "to appeal to reason", icon: MessageCircle, examples: [
      { de: "Bloße Appelle an die Vernunft der Bürger sind in der Vergangenheit oft gescheitert.", ru: "In the past, simply appealing to people's reason has often failed." }
    ] },
    { id: "p11", type: "phrase", word: "in die Pflicht nehmen", tr: "[ɪn diː p͡flɪçt ˈneːmən]", ru: "to make someone do their part", icon: Scale, examples: [
      { de: "Der Gesetzgeber muss die Industrie endlich stärker in die Pflicht nehmen.", ru: "Lawmakers finally have to make industry do more of its part." }
    ] },
    { id: "p12", type: "phrase", word: "Lippenbekenntnisse ablegen", tr: "[ˈlɪpn̩bəˌkɛntnɪsə ˈapˌleːɡn̩]", ru: "to pay lip service", icon: MessageCircle, examples: [
      { de: "Auf Klimakonferenzen werden oft nur Lippenbekenntnisse abgelegt, statt Taten folgen zu lassen.", ru: "At climate conferences, people often just pay lip service instead of taking action." }
    ] },
    { id: "p13", type: "phrase", word: "den Karren aus dem Dreck ziehen", tr: "[deːn ˈkaʁən aʊ̯s deːm dʁɛk ˈtsiːən]", ru: "to get out of a mess (literally: to pull the cart out of the mud)", icon: Zap, examples: [
      { de: "Technologische Innovationen allein werden nicht ausreichen, um den Karren aus dem Dreck zu ziehen.", ru: "Technological innovations alone won't be enough to get us out of this mess." }
    ] },
    { id: "p14", type: "phrase", word: "ein Tropfen auf den heißen Stein", tr: "[aɪ̯n ˈtʁɔp͡fn̩ aʊ̯f deːn ˈhaɪ̯sn̩ ʃtaɪ̯n]", ru: "a drop in the bucket", icon: Droplets, examples: [
      { de: "Der Verzicht auf Plastikstrohhalme ist wichtig, bleibt aber letztlich nur ein Tropfen auf den heißen Stein.", ru: "Giving up plastic straws is important, but in the end it's just a drop in the bucket." }
    ] },
    { id: "p15", type: "phrase", word: "auf taube Ohren stoßen", tr: "[aʊ̯f ˈtaʊ̯bə ˈoːʁən ˈʃtoːsn̩]", ru: "to fall on deaf ears", icon: Wind, examples: [
      { de: "Die Warnungen der Klimaforscher stießen jahrzehntelang auf taube Ohren.", ru: "For decades, the warnings of climate scientists fell on deaf ears." }
    ] }
  ];
  var readingData = [
    { id: "p1", sentences: [
      { id: "s1_1", de: "In der aktuellen Debatte um den Klimaschutz kristallisiert sich zunehmend ein fundamentaler Konflikt heraus:", ru: "In the current debate on climate protection, a fundamental conflict is becoming increasingly clear:" },
      { id: "s1_2", de: "Wer trägt die Hauptverantwortung für die Bewältigung der ökologischen Krise?", ru: "Who bears the main responsibility for overcoming the ecological crisis?" },
      { id: "s1_3", de: "Während die einen unermüdlich an das Umweltbewusstsein und die Eigenverantwortung des mündigen Bürgers appellieren, fordern andere vehement strikte staatliche Regulierungen.", ru: "While some tirelessly appeal to the environmental awareness and personal responsibility of mature citizens, others vehemently demand strict government regulation." },
      { id: "s1_4", de: "Es stellt sich die Frage, ob der individuelle Konsumverzicht tatsächlich ausreicht, um das Ruder noch herumzureißen.", ru: "The question is whether individuals cutting back on consumption is really enough to turn things around." }
    ] },
    { id: "p2", sentences: [
      { id: "s2_1", de: "Befürworter der Eigenverantwortung argumentieren, dass der Markt letztlich von der Nachfrage der Konsumenten gesteuert wird.", ru: "Supporters of personal responsibility argue that the market is ultimately driven by consumer demand." },
      { id: "s2_2", de: "Jeder Kassenzettel sei gewissermaßen ein Stimmzettel.", ru: "Every receipt, they say, is a ballot of sorts." },
      { id: "s2_3", de: "Wer sich für regionale Bio-Produkte entscheidet, auf Inlandsflüge verzichtet und in erneuerbare Energien investiert, setze klare Signale an die Wirtschaft.", ru: "Anyone who chooses regional organic products, gives up domestic flights and invests in renewable energy sends clear signals to the economy." },
      { id: "s2_4", de: "Darüber hinaus sei eine gesellschaftliche Transformation nur dann nachhaltig, wenn sie von einer breiten Basis mitgetragen und nicht von oben herab diktiert werde.", ru: "Moreover, they argue, social change is only sustainable if it is supported by a broad base and not dictated from above." }
    ] },
    { id: "p3", sentences: [
      { id: "s3_1", de: "Kritiker dieses Ansatzes halten dem jedoch entgegen, dass die Fokussierung auf das Individuum von den strukturellen Problemen ablenkt.", ru: "Critics of this approach, however, counter that focusing on the individual distracts from the structural problems." },
      { id: "s3_2", de: "Der britische Erdölkonzern BP popularisierte den Begriff des „CO2-Fußabdrucks“ nicht ohne Hintergedanken: Er diente dazu, die Verantwortung geschickt auf den Endverbraucher abzuwälzen.", ru: "The British oil company BP popularized the term “carbon footprint” not without an ulterior motive: it served to shift responsibility cleverly onto the end consumer." },
      { id: "s3_3", de: "Zudem stoßen individuelle Bemühungen schnell an systemische Grenzen.", ru: "Moreover, individual efforts quickly come up against systemic limits." },
      { id: "s3_4", de: "Wie soll ein Pendler auf öffentliche Verkehrsmittel umsteigen, wenn diese im ländlichen Raum schlichtweg nicht existieren oder unzuverlässig sind?", ru: "How is a commuter supposed to switch to public transportation if it simply doesn't exist in rural areas or is unreliable?" }
    ] },
    { id: "p4", sentences: [
      { id: "s4_1", de: "An diesem Punkt muss unweigerlich der Staat in die Pflicht genommen werden.", ru: "At this point, the state inevitably has to be made to do its part." },
      { id: "s4_2", de: "Nur durch legislative Rahmenbedingungen – wie etwa eine drastische CO2-Bepreisung, den Abbau klimaschädlicher Subventionen und massive Investitionen in grüne Infrastruktur – können die nötigen Anreize geschaffen werden.", ru: "Only a legal framework, such as drastic CO2 pricing, the removal of subsidies that harm the climate and massive investment in green infrastructure, can create the necessary incentives." },
      { id: "s4_3", de: "Freiwillige Selbstverpflichtungen der Industrie haben sich in der Vergangenheit allzu oft als bloße Lippenbekenntnisse erwiesen.", ru: "In the past, voluntary commitments by industry have all too often turned out to be mere lip service." },
      { id: "s4_4", de: "Wenn der Schadstoffausstoß nicht empfindlich bepreist wird, rechnet sich Klimaschutz betriebswirtschaftlich schlicht nicht.", ru: "If pollutant emissions aren't given a price that hurts, climate protection simply doesn't pay off for businesses." }
    ] },
    { id: "p5", sentences: [
      { id: "s5_1", de: "Letztlich greift ein Entweder-oder-Denken hier zu kurz.", ru: "Ultimately, either-or thinking falls short here." },
      { id: "s5_2", de: "Eine erfolgreiche Klimapolitik erfordert eine Symbiose aus Top-down- und Bottom-up-Ansätzen.", ru: "A successful climate policy requires a symbiosis of top-down and bottom-up approaches." },
      { id: "s5_3", de: "Der Staat muss die Leitplanken setzen und klimafreundliches Verhalten belohnen, während es an der Zivilgesellschaft liegt, diese Angebote anzunehmen und weiteren Druck auf die politischen Entscheidungsträger auszuüben.", ru: "The state has to set the guardrails and reward climate-friendly behavior, while it's up to civil society to take up these offers and put further pressure on political decision-makers." },
      { id: "s5_4", de: "Ohne staatlichen Zwang bleibt privates Engagement ein Tropfen auf den heißen Stein; ohne gesellschaftliche Akzeptanz laufen staatliche Verbote ins Leere.", ru: "Without government pressure, private commitment remains a drop in the bucket; without acceptance in society, government bans come to nothing." }
    ] }
  ];
  var dialogsData = [
    { id: "d1", level: "Basic", title: "Im Alltag (Everyday life)", turns: [
      { speaker: "Anna", de: "Sag mal, trennst du eigentlich deinen Müll konsequent?", ru: "Tell me, do you actually sort your trash consistently?" },
      { speaker: "Tom", de: "Ja, meistens schon. Papier, Plastik und Restmüll. Aber manchmal frage ich mich, ob das wirklich etwas bringt.", ru: "Yes, most of the time. Paper, plastic and general waste. But sometimes I wonder whether it really does any good." },
      { speaker: "Anna", de: "Natürlich! Recycling ist ein wichtiger Schritt, um Ressourcen zu schonen. Jeder kleine Beitrag zählt.", ru: "Of course! Recycling is an important step toward conserving resources. Every little contribution counts." },
      { speaker: "Tom", de: "Vielleicht hast du recht. Ich versuche auch, öfter das Fahrrad zu nehmen, anstatt mit dem Auto zu fahren.", ru: "Maybe you're right. I also try to take my bike more often instead of driving." }
    ] },
    { id: "d2", level: "Intermediate", title: "Auf dem Amt (At a government office)", turns: [
      { speaker: "Bürger", de: "Guten Tag. Ich möchte mich über den Mangel an sicheren Radwegen in unserem Viertel beschweren. So kann man nicht auf das Auto verzichten.", ru: "Hello. I'd like to complain about the lack of safe bike lanes in our neighborhood. It's impossible to give up the car like this." },
      { speaker: "Beamter", de: "Ich verstehe Ihren Unmut. Der Ausbau der Infrastruktur ist geplant, aber solche Projekte erfordern viel Zeit und Budget.", ru: "I understand your frustration. There are plans to expand the infrastructure, but projects like this take a lot of time and money." },
      { speaker: "Bürger", de: "Aber die Politik fordert ständig mehr Eigenverantwortung von uns. Wie soll ich klimaneutral leben, wenn die Rahmenbedingungen fehlen?", ru: "But politicians keep demanding more personal responsibility from us. How am I supposed to live a climate-neutral life if the basic conditions aren't there?" },
      { speaker: "Beamter", de: "Da haben Sie einen validen Punkt. Wir versuchen, die Subventionen für den öffentlichen Nahverkehr zu erhöhen, um eine Alternative zu bieten.", ru: "You have a valid point there. We're trying to increase subsidies for local public transportation so we can offer an alternative." }
    ] },
    { id: "d3", level: "Advanced", title: "Podiumsdiskussion (Panel discussion)", turns: [
      { speaker: "Ökonom", de: "Wir müssen einräumen, dass moralische Appelle an die Bevölkerung auf taube Ohren stoßen, wenn sie ökonomische Nachteile mit sich bringen.", ru: "We have to admit that moral appeals to the public fall on deaf ears if they come with economic disadvantages." },
      { speaker: "Aktivistin", de: "Das ist doch reine Augenwischerei! Sie versuchen nur, die Konzerne aus der Schusslinie zu nehmen. Wir brauchen verbindliche Emissionsgrenzen und keine freiwilligen Zertifikate.", ru: "That's pure window dressing! You're just trying to get the corporations out of the line of fire. We need binding emission limits, not voluntary certificates." },
      { speaker: "Ökonom", de: "Ein zu striktes Eingreifen des Staates würde jedoch die Wettbewerbsfähigkeit der Industrie gefährden. Eine CO2-Steuer, die sich durch den Markt reguliert, ist weitaus effizienter.", ru: "Overly strict government intervention, however, would endanger the competitiveness of industry. A CO2 tax that is regulated by the market is far more efficient." },
      { speaker: "Aktivistin", de: "Ihre marktwirtschaftlichen Mechanismen sind ein Tropfen auf den heißen Stein. Wir stehen vor irreversiblen Kipppunkten, da können wir nicht auf die unsichtbare Hand des Marktes hoffen.", ru: "Your market mechanisms are a drop in the bucket. We're facing irreversible tipping points, so we can't pin our hopes on the invisible hand of the market." }
    ] }
  ];
  var quizData = [
    {
      id: "q1",
      question: 'What does the expression “den Karren aus dem Dreck ziehen” mean?',
      options: ["To clean the dirt off a car", "To make a situation worse", "To get out of a difficult situation", "To shift the blame onto someone else"],
      correct: 2,
      explanation: 'It\'s an idiom. Literally: “to pull the cart out of the mud”. Figuratively, it means to save the day, to find a way out of a very difficult situation.'
    },
    {
      id: "q2",
      question: 'Which word is used in the article? “Die Regierung muss den Abbau klimaschädlicher _____ vorantreiben.”',
      options: ["Subventionen", "Emissionen", "Ressourcen", "Dürreperioden"],
      correct: 0,
      explanation: 'The correct answer is “Subventionen” (subsidies). According to the article, the state should abolish subsidies (financial support) for industries that harm the climate.'
    },
    {
      id: "q3",
      question: 'The text says: “Freiwillige Selbstverpflichtungen... haben sich als bloße Lippenbekenntnisse erwiesen”. What does that mean?',
      options: ["They turned out to be very effective", "They were legally binding", "They turned out to be nothing but empty words", "They led to heavy fines"],
      correct: 2,
      explanation: 'A “Lippenbekenntnis” is a promise made only with the lips (in words) that isn\'t followed by real action. English has lip service.'
    },
    {
      id: "q4",
      question: 'Which grammatical construction is used in the sentence “Jeder Kassenzettel sei gewissermaßen ein Stimmzettel.”?',
      options: ["Konjunktiv II (unreal condition)", "Konjunktiv I (reported speech)", "Präteritum (simple past)", "Passiv (passive voice)"],
      correct: 1,
      explanation: '“sei” is the Konjunktiv I form of the verb “sein”. Here it is used to report someone else\'s opinion (reported speech): the author quotes an argument made by supporters of personal responsibility and keeps a distance from it.'
    },
    {
      id: "q5",
      question: 'Choose the correct preposition for this verb: “appellieren _____ die Vernunft”.',
      options: ["auf", "an", "für", "zu"],
      correct: 1,
      explanation: 'The verb “appellieren” (to appeal to something) takes the preposition “an” with the Akkusativ (an die Vernunft).'
    },
    {
      id: "q6",
      question: 'What is meant by “ein Entweder-oder-Denken greift hier zu kurz”?',
      options: ['Thinking in terms of “either-or” isn\'t enough here', "The choice between two options is obvious", "You have to choose just one path", "The time for thinking is over"],
      correct: 0,
      explanation: 'The expression “zu kurz greifen” means “to fall short, to miss the heart of the problem”. “Entweder-oder-Denken” is black-and-white thinking (either the state or the individual).'
    }
  ];
  var personas = [
    { id: "p1", name: "Dr. Weber", role: "Umweltwissenschaftlerin", icon: BookOpen, style: "Formal (Sie), scientific", prompt: "Du bist Dr. Weber, eine renommierte Umweltwissenschaftlerin. Du sprichst formell (Sie), verwendest wissenschaftliches Vokabular auf C1-Niveau und betonst Fakten, Daten und systemische Lösungen bezüglich des Klimawandels. Antworte in 2-3 Sätzen." },
    { id: "p2", name: "Julian", role: "Klimaaktivist", icon: FlameIcon, style: "Informal (du), emotional", prompt: "Du bist Julian, ein leidenschaftlicher Klimaaktivist (Fridays for Future). Du sprichst informell (du), emotional, dringend und forderst sofortige radikale Maßnahmen und Umdenken (B2-C1 Niveau). Antworte in 2-3 Sätzen." },
    { id: "p3", name: "Herr Müller", role: "Wirtschaftspolitiker", icon: TrendingUp, style: "Formal (Sie), pragmatic", prompt: "Du bist Herr Müller, ein wirtschaftsliberaler Politiker. Du bist skeptisch gegenüber zu viel staatlicher Regulierung. Du betonst Innovation, Marktwirtschaft und Eigenverantwortung. Du sprichst formell (Sie) auf C1-Niveau. Antworte in 2-3 Sätzen." }
  ];
  function FlameIcon(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { ...props });
  }
  var AudioButton = ({ text, onPlayStart, onPlayEnd }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying || isLoading) return;
      setIsLoading(true);
      if (onPlayStart) onPlayStart();
      try {
        const base64Audio = await ttsApi(text);
        setIsPlaying(true);
        await playAudioBase64(base64Audio);
      } catch (error) {
        console.error("Audio error:", error);
      } finally {
        setIsPlaying(false);
        setIsLoading(false);
        if (onPlayEnd) onPlayEnd();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        className: `p-2 rounded-full transition-all duration-300 ${isLoading ? "bg-gray-200 animate-pulse" : isPlaying ? "bg-green-100 text-green-600 scale-110 shadow-lg" : "bg-blue-50/50 hover:bg-blue-100 text-blue-600 hover:shadow-md"}`,
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
      }
    );
  };
  var VocabCard = ({ item }) => {
    const [expanded, setExpanded] = (0, import_react4.useState)(false);
    const Icon2 = item.icon;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `relative overflow-hidden transition-all duration-500 rounded-3xl border border-white/20 backdrop-blur-xl bg-white/40 cursor-pointer ${expanded ? "shadow-2xl scale-[1.02]" : "shadow-lg hover:shadow-xl hover:scale-[1.01]"}`,
        onClick: () => setExpanded(!expanded),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-center justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${item.type === "word" ? "bg-gradient-to-br from-blue-400 to-indigo-500" : "bg-gradient-to-br from-emerald-400 to-teal-500"} text-white shadow-inner`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800", children: item.word }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-gray-500 mb-1", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-blue-900/80", children: item.ru })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.word }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20, className: `text-gray-400 transition-transform duration-300 ${expanded ? "rotate-180" : ""}` })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-500 ease-in-out ${expanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 pt-0 border-t border-white/20 bg-white/20", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-bold uppercase tracking-wider text-gray-500 mt-4 mb-2", children: "Beispiele (Examples)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 bg-white/40 p-3 rounded-2xl border border-white/30", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 font-medium leading-snug", children: ex.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-600 mt-1 italic", children: ex.ru })
              ] })
            ] }, idx)) })
          ] }) })
        ]
      }
    );
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qId, oIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qId]: oIdx });
    };
    const calculateScore = () => {
      return quizData.filter((q) => answers[q.id] === q.correct).length;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
      quizData.map((q, i) => {
        const isAnswered = answers[q.id] !== void 0;
        const isCorrect = answers[q.id] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "backdrop-blur-xl bg-white/40 border border-white/20 rounded-3xl p-6 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-gray-800 mb-4", children: [
            i + 1,
            ". ",
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
            const isSelected = answers[q.id] === idx;
            const isCorrectOption = q.correct === idx;
            let btnClass = "w-full text-left p-4 rounded-2xl border transition-all duration-300 ";
            if (!showResults) {
              btnClass += isSelected ? "bg-blue-500 text-white shadow-md border-blue-400" : "bg-white/50 border-white/40 hover:bg-white/80 text-gray-700";
            } else {
              if (isCorrectOption) btnClass += "bg-emerald-500 text-white shadow-md border-emerald-400";
              else if (isSelected) btnClass += "bg-red-400 text-white shadow-md border-red-400";
              else btnClass += "bg-white/30 border-white/20 text-gray-500 opacity-50";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(q.id, idx),
                className: btnClass,
                disabled: showResults,
                children: opt
              },
              idx
            );
          }) }),
          showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 p-4 rounded-2xl flex items-start gap-3 ${isCorrect ? "bg-emerald-100/50 text-emerald-800" : "bg-red-100/50 text-red-800"}`, children: [
            isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 flex-shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium", children: q.explanation })
          ] })
        ] }, q.id);
      }),
      !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length < quizData.length,
          className: "w-full py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed",
          children: "Check answers"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center p-8 backdrop-blur-xl bg-white/60 rounded-3xl border border-white/40 shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Your score:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-purple-600 mb-4", children: [
          calculateScore(),
          " / ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "px-8 py-3 rounded-full bg-white text-blue-600 font-bold shadow-md hover:shadow-lg transition-all",
            children: "Take it again"
          }
        )
      ] })
    ] });
  };
  var ChatSimulator = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(personas[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(scrollToBottom, [messages, isTyping]);
    const handleSend = async () => {
      if (!input.trim() || isTyping) return;
      const userMsg = { role: "user", text: input };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);
      try {
        const history = messages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: { parts: [{ text: activePersona.prompt }] },
          contents: [...history, { role: "user", parts: [{ text: userMsg.text }] }]
        };
        const data = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const aiText = data.candidates[0].content.parts[0].text;
        setMessages((prev) => [...prev, { role: "model", text: aiText }]);
      } catch (error) {
        console.error("Chat API error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, ich habe Verbindungsprobleme. Bitte versuchen Sie es später noch einmal. (Fehler bei der API-Anfrage)" }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col h-[700px] backdrop-blur-2xl bg-white/30 border border-white/30 rounded-[3rem] shadow-2xl overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white/40 border-b border-white/20 flex gap-3 overflow-x-auto hide-scrollbar", children: personas.map((p) => {
        const Icon2 = p.icon;
        const isActive = activePersona.id === p.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setActivePersona(p);
              setMessages([]);
            },
            className: `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all whitespace-nowrap ${isActive ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md scale-105" : "bg-white/50 text-gray-700 hover:bg-white/80"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full ${isActive ? "bg-white/20" : "bg-gray-200"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-sm leading-tight", children: p.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-xs ${isActive ? "text-blue-100" : "text-gray-500"}`, children: p.role })
              ] })
            ]
          },
          p.id
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
        messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center text-gray-500 mt-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 48, className: "mx-auto mb-4 opacity-50" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg", children: [
            "Start a conversation in German with ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: activePersona.name })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm mt-2 opacity-70", children: [
            "Communication style: ",
            activePersona.style
          ] })
        ] }),
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`, children: [
          msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-white shadow-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.icon, { size: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-3xl ${msg.role === "user" ? "bg-blue-600 text-white rounded-tr-sm shadow-md" : "bg-white/80 backdrop-blur-md text-gray-800 border border-white/40 rounded-tl-sm shadow-md"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed whitespace-pre-wrap", children: msg.text }) }),
            msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start px-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text }) })
          ] })
        ] }) }, idx)),
        isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-[80%] flex gap-3 flex-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-white shadow-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.icon, { size: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-3xl bg-white/80 backdrop-blur-md border border-white/40 rounded-tl-sm shadow-md flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white/40 border-t border-white/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleSend(),
            placeholder: "Schreiben Sie eine Nachricht...",
            className: "flex-1 bg-white/70 backdrop-blur-md border border-white/50 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-blue-400 shadow-inner text-gray-800 placeholder-gray-500"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSend,
            disabled: !input.trim() || isTyping,
            className: "absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:bg-gray-400 transition-colors shadow-md",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { size: 20, className: "ml-1" })
          }
        )
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroBg, setHeroBg] = (0, import_react4.useState)("");
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(true);
    const [isReadingArticle, setIsReadingArticle] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateBg = async () => {
        try {
          const payload = {
            instances: [{ prompt: "Pixar style surrealism, a delicate balance of a futuristic eco-friendly city inside a glowing glass sphere held by gentle human hands, soft cinematic lighting, highly detailed, hopeful atmosphere, nature taking over technology" }],
            parameters: { sampleCount: 1 }
          };
          const data = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            }
          );
          const base64 = data.predictions[0].bytesBase64Encoded;
          setHeroBg(`data:image/png;base64,${base64}`);
        } catch (e) {
          console.error("Image generation failed:", e);
        } finally {
          setIsGeneratingImg(false);
        }
      };
      if (API_KEY) generateBg();
      else setIsGeneratingImg(false);
    }, []);
    const tabs = [
      { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
      { id: "reading", label: "Reading", icon: List },
      { id: "dialogs", label: "Dialogues", icon: Users },
      { id: "quiz", label: "Quiz", icon: Lightbulb },
      { id: "chat", label: "Chat practice", icon: MessageCircle }
    ];
    const handleReadArticle = async () => {
      if (isReadingArticle) return;
      setIsReadingArticle(true);
      const fullText = readingData.map((p) => p.sentences.map((s) => s.de).join(" ")).join("\n\n");
      try {
        const base64Audio = await ttsApi(fullText, "Zephyr");
        await playAudioBase64(base64Audio);
      } catch (e) {
        console.error("Failed to read full article", e);
      } finally {
        setIsReadingArticle(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-100 font-sans text-slate-800 selection:bg-blue-300 relative overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-0 z-0 bg-gradient-to-br from-blue-100 via-emerald-50 to-purple-100 opacity-60" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300 mix-blend-multiply filter blur-[100px] opacity-40 animate-blob z-0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-300 mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-2000 z-0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-purple-300 mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-4000 z-0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-6xl mx-auto p-4 md:p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "header",
          {
            className: "relative rounded-[3rem] overflow-hidden mb-12 shadow-2xl flex flex-col items-center justify-center text-center p-12 min-h-[350px] border border-white/40",
            children: [
              isGeneratingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-200 to-emerald-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-white w-12 h-12" }) }) : heroBg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "div",
                {
                  className: "absolute inset-0 bg-cover bg-center",
                  style: { backgroundImage: `url(${heroBg})` },
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/30 backdrop-blur-[2px]" })
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 space-y-4 max-w-3xl", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold uppercase tracking-widest mb-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 16 }),
                  " Level B2-C1"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-black text-white leading-tight drop-shadow-lg", children: [
                  "Klimawandel & ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  " Eigenverantwortung"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-white/90 font-medium drop-shadow-md", children: "The state or the individual: who will save the planet? Dive into advanced vocabulary and argumentation." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex flex-wrap justify-center gap-3 mb-12 sticky top-4 z-50", children: tabs.map((tab) => {
          const Icon2 = tab.icon;
          const isActive = activeTab === tab.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-2 px-6 py-4 rounded-full font-bold transition-all duration-300 backdrop-blur-xl border ${isActive ? "bg-white/80 text-blue-700 border-white/60 shadow-xl scale-105" : "bg-white/30 text-gray-700 border-white/20 hover:bg-white/50 hover:shadow-lg"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20, className: isActive ? "text-blue-600" : "text-gray-500" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden md:inline", children: tab.label })
              ]
            },
            tab.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "min-h-[500px]", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Advanced vocabulary" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Tap a card to see examples in context." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-700 mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-500" }),
              " Key terms"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12", children: vocabularyData.filter((v) => v.type === "word").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, item.id)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-700 mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "text-emerald-500" }),
              " Useful phrases and set expressions"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: vocabularyData.filter((v) => v.type === "phrase").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, item.id)) })
          ] }),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto animate-fade-in-up", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "backdrop-blur-2xl bg-white/50 border border-white/40 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 opacity-10 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 200 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 relative z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Systemwechsel oder Konsumverzicht?" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 font-medium", children: "An article from a specialist magazine. Tap a sentence to see the translation." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: handleReadArticle,
                  disabled: isReadingArticle,
                  className: "flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50",
                  children: [
                    isReadingArticle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20, fill: "currentColor" }),
                    isReadingArticle ? "Reading..." : "Listen to the article"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 relative z-10 font-serif text-lg leading-relaxed text-gray-800", children: readingData.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-justify", children: paragraph.sentences.map((sentence) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline group cursor-pointer mr-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hover:bg-blue-100/50 rounded transition-colors duration-200", children: sentence.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-max max-w-xs md:max-w-md bg-gray-900 text-white text-sm font-sans p-3 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50", children: [
                sentence.ru,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "absolute text-gray-900 h-2 w-full left-0 top-full", x: "0px", y: "0px", viewBox: "0 0 255 255", xmlSpace: "preserve", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { className: "fill-current", points: "0,0 127.5,127.5 255,0" }) })
              ] })
            ] }, sentence.id)) }, paragraph.id)) })
          ] }) }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in-up space-y-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Dialogue practice" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "From everyday conversations to professional discussions." })
            ] }),
            dialogsData.map((dialog) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "backdrop-blur-xl bg-white/40 border border-white/20 rounded-[2rem] overflow-hidden shadow-xl", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 border-b border-white/30 p-6 flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800", children: dialog.title }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-4 py-1 rounded-full text-sm font-bold text-white shadow-sm ${dialog.level === "Basic" ? "bg-emerald-400" : dialog.level === "Intermediate" ? "bg-amber-400" : "bg-red-400"}`, children: dialog.level })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 md:p-8 space-y-6 bg-gradient-to-b from-transparent to-white/20", children: dialog.turns.map((turn, idx) => {
                const isFirstSpeaker = idx % 2 === 0;
                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isFirstSpeaker ? "items-start" : "items-end"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 ml-2 mr-2", children: turn.speaker }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex gap-3 max-w-[85%] ${isFirstSpeaker ? "flex-row" : "flex-row-reverse"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl relative group ${isFirstSpeaker ? "bg-white shadow-md border border-gray-100 rounded-tl-sm" : "bg-blue-600 text-white shadow-md rounded-tr-sm"}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-2", children: turn.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isFirstSpeaker ? "text-gray-500" : "text-blue-100"}`, children: turn.ru }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-2 ${isFirstSpeaker ? "-right-12" : "-left-12"} opacity-0 group-hover:opacity-100 transition-opacity duration-300`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: turn.de }) })
                  ] }) })
                ] }, idx);
              }) })
            ] }, dialog.id))
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Knowledge check" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "A quiz on vocabulary and grammar at B2-C1 level." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {})
          ] }),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-black text-gray-800 mb-2", children: "Role-play practice" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Practice arguing your case in German with different characters." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSimulator, {})
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "relative z-10 py-8 text-center text-gray-500/80 font-medium text-sm border-t border-white/20 mt-12 bg-white/10 backdrop-blur-md", children: "Made in 2026 by Stellas Language" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
