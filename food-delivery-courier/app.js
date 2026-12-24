/* food-delivery-courier */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData.node;
  var CircleCheck = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData2 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData2.node;
  var CircleExclamationPoint = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData3 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData3.node;
  var CircleX = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData4 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData4.node;
  var Clock = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData5 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData5.node;
  var CreditCard = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var MapPin = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MessageCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package.mjs
  var __iconData9 = {
    name: "package",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
          key: "1a0edw"
        }
      ],
      ["path", { d: "M12 22V12", key: "d0xqtd" }],
      ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
      ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
    ]
  };
  __iconData9.node;
  var Package = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/person-cycling.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var PersonCycling = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Phone = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData12 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData12.node;
  var RefreshCw = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData13 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData13.node;
  var Smartphone = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData14 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData14.node;
  var Utensils = createLucideIcon(__iconData14);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error("Too Many Requests");
        }
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.byteLength);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.byteLength, true);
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
    view.setUint32(40, pcmData.byteLength, true);
    const pcmView = new Uint8Array(pcmData);
    const wavView = new Uint8Array(buffer, 44);
    wavView.set(pcmView);
    return buffer;
  };
  var VOCAB_DATA = {
    "Заказ и Приложение": [
      { de: "bestellen", ru: "заказывать", tr: "бэштЭллен", icon: Utensils },
      { de: "die App", ru: "приложение", tr: "ди Эпп", icon: Smartphone },
      { de: "verfolgen", ru: "отслеживать", tr: "фэрфОльгэн", icon: MapPin },
      { de: "der Warenkorb", ru: "корзина", tr: "дэа вАрэнкОрп", icon: Package },
      { de: "die Liefergebühr", ru: "стоимость доставки", tr: "ди лИфэргэбЮа", icon: CreditCard },
      { de: "auswählen", ru: "выбирать", tr: "Аусвэлен", icon: CircleCheck },
      { de: "bewerten", ru: "оценивать", tr: "бэвЭртэн", icon: MessageCircle },
      { de: "das Angebot", ru: "предложение/акция", tr: "дас АнгэбОт", icon: CircleExclamationPoint },
      { de: "die Bestätigung", ru: "подтверждение", tr: "ди бэштЭтигунг", icon: CircleCheck },
      { de: "abbrechen", ru: "отменить", tr: "Апбрэхэн", icon: CircleX },
      { de: "Ich habe Hunger", ru: "Я голоден", tr: "ихь хАбэ хУнгер", icon: Utensils },
      { de: "Lust auf Pizza", ru: "хочется пиццы", tr: "лУст Ауф пИцца", icon: Utensils }
    ],
    "Курьер и Доставка": [
      { de: "der Lieferant", ru: "курьер", tr: "дэа лифэрАнт", icon: PersonCycling },
      { de: "klingeln", ru: "звонить в дверь", tr: "клИнгэльн", icon: Volume2 },
      { de: "unterwegs", ru: "в пути", tr: "унтэрвЭгс", icon: PersonCycling },
      { de: "ankommen", ru: "прибывать", tr: "АнкОммэн", icon: Clock },
      { de: "gleich da", ru: "сейчас буду/уже тут", tr: "гляйх дА", icon: MapPin },
      { de: "Guten Appetit", ru: "приятного аппетита", tr: "гУтэн апэтИт", icon: Utensils },
      { de: "die Tüte", ru: "пакет", tr: "ди тЮтэ", icon: Package },
      { de: "kontaktlos", ru: "бесконтактно", tr: "контАктлОс", icon: CircleX },
      { de: "Wann kommst du?", ru: "Когда ты придешь?", tr: "вАн кОмст дУ?", icon: Clock },
      { de: "Ich bin unten", ru: "Я внизу", tr: "Ихь бИн Унтэн", icon: MapPin },
      { de: "Mach bitte auf", ru: "Открой, пожалуйста", tr: "мАх бИттэ Ауф", icon: House },
      { de: "Stell es ab", ru: "Поставь это (на пол)", tr: "штЭлл эс Ап", icon: Package }
    ],
    "Адрес и Подъезд": [
      { de: "der Eingang", ru: "вход/подъезд", tr: "дэа Айнганг", icon: House },
      { de: "das Stockwerk", ru: "этаж", tr: "дас штОквэрк", icon: House },
      { de: "die Klingel", ru: "звонок (кнопка)", tr: "ди клИнгэль", icon: Volume2 },
      { de: "der Hinterhof", ru: "задний двор", tr: "дэа хИнтэрхОф", icon: MapPin },
      { de: "der Fahrstuhl", ru: "лифт", tr: "дэа фАрштУль", icon: House },
      { de: "die Treppe", ru: "лестница", tr: "ди трЭппэ", icon: House },
      { de: "neben an", ru: "по соседству/рядом", tr: "нЭбэн Ан", icon: MapPin },
      { de: "gegenüber", ru: "напротив", tr: "гэгэнЮбэр", icon: MapPin },
      { de: "Dritter Stock", ru: "третий этаж (по-нашему четвертый)", tr: "дрИттэр штОк", icon: House },
      { de: "Tür ist offen", ru: "дверь открыта", tr: "тЮр Ист Оффэн", icon: House },
      { de: "Namensschild", ru: "табличка с именем", tr: "нАмэнсшИльд", icon: MessageCircle },
      { de: "Welche Etage?", ru: "Какой этаж?", tr: "вЭльхе этАжэ?", icon: House }
    ],
    "Оплата и Проблемы": [
      { de: "das Trinkgeld", ru: "чаевые", tr: "дас трИнкгЭльд", icon: CreditCard },
      { de: "bar zahlen", ru: "платить наличными", tr: "бАр цАлэн", icon: CreditCard },
      { de: "verspätet", ru: "опаздывает", tr: "фэршпЭтэт", icon: Clock },
      { de: "kalt", ru: "холодный", tr: "кАльт", icon: CircleExclamationPoint },
      { de: "beschweren", ru: "жаловаться", tr: "бэшвЭрэн", icon: MessageCircle },
      { de: "fehlt", ru: "отсутствует (чего-то нет)", tr: "фЭльт", icon: CircleX },
      { de: "falsche Bestellung", ru: "неверный заказ", tr: "фАльшэ бэштЭллунг", icon: CircleExclamationPoint },
      { de: "die Rückerstattung", ru: "возврат денег", tr: "ди рЮкэрштАттунг", icon: CreditCard },
      { de: "Stimmt so", ru: "Сдачи не надо", tr: "штИммт зО", icon: CreditCard },
      { de: "Habe kein Kleingeld", ru: "Нет мелочи", tr: "хАбэ кАйн клЯйнгэльд", icon: CreditCard },
      { de: "Wo bleibst du?", ru: "Ты где? (Где ты застрял?)", tr: "вО блЯйбст дУ?", icon: Clock },
      { de: "Es tut mir leid", ru: "Мне жаль", tr: "эс тУт мИа лЯйт", icon: MessageCircle }
    ]
  };
  var SPRACHMIX_STORY = [
    {
      text: "Вечер пятницы. Я сижу на диване, уставшая после работы, и понимаю, что готовить нет сил. Я открываю ",
      chunks: [
        { text: "die App", de: true },
        { text: " на телефоне. Выбор огромный, но сегодня я хочу чего-то особенного. Я нахожу любимый итальянский ресторан и нажимаю ", de: false },
        { text: "bestellen", de: true },
        { text: ". Через минуту приходит ", de: false },
        { text: "die Bestätigung", de: true },
        { text: ". Таймер показывает 40 минут.", de: false }
      ]
    },
    {
      text: "Проходит полчаса. Я начинаю ",
      chunks: [
        { text: "den Lieferanten verfolgen", de: true },
        { text: " на карте. Маленькая иконка велосипеда движется в мою сторону, но вдруг останавливается на перекрестке. Пять минут, десять... Иконка не двигается. Я начинаю волноваться. Вдруг пицца будет ", de: false },
        { text: "kalt", de: true },
        { text: "? В этот момент на экране высвечивается: ", de: false },
        { text: "Der Fahrer ist gleich da", de: true },
        { text: ".", de: false }
      ]
    },
    {
      text: "Внезапно звонит ",
      chunks: [
        { text: "das Handy", de: true },
        { text: ". Номер незнакомый. Я догадываюсь, что это курьер. Он говорит быстро и с акцентом: 'Hallo, ich stehe unten, aber ich finde ", de: false },
        { text: "den Eingang nicht", de: true },
        { text: "'. Я вздыхаю. У нас сложный двор. Я объясняю ему: 'Gehen Sie bitte durch ", de: false },
        { text: "den Hinterhof", de: true },
        { text: "'.", de: false }
      ]
    },
    {
      text: "Наконец, я слышу, как ",
      chunks: [
        { text: "es klingelt", de: true },
        { text: ". Я открываю дверь. Курьер, немного запыхавшийся, поднимается по ", de: false },
        { text: "Treppe", de: true },
        { text: ", потому что ", de: false },
        { text: "der Fahrstuhl", de: true },
        { text: " снова сломан. Он протягивает мне коробку: 'Entschuldigung für die Verspätung'. Я улыбаюсь и даю ему ", de: false },
        { text: "Trinkgeld", de: true },
        { text: ". 'Danke, schönen Abend noch!'", de: false }
      ]
    }
  ];
  var DIALOGS = {
    basic: {
      title: "Простая ситуация (Standard)",
      lines: [
        { speaker: "Courier", de: "Hallo! Pizza Service!", ru: "Привет! Доставка пиццы!" },
        { speaker: "Me", de: "Hallo! Ja, bitte kommen Sie rein.", ru: "Привет! Да, заходите, пожалуйста." },
        { speaker: "Courier", de: "Hier ist Ihre Bestellung. Eine große Pizza Salami.", ru: "Вот ваш заказ. Одна большая пицца салями." },
        { speaker: "Me", de: "Super, danke. Ist das alles schon bezahlt?", ru: "Супер, спасибо. Это все уже оплачено?" },
        { speaker: "Courier", de: "Ja, Sie haben mit Karte in der App bezahlt.", ru: "Да, вы оплатили картой в приложении." },
        { speaker: "Me", de: "Alles klar. Hier ist ein kleines Trinkgeld für Sie.", ru: "Всё ясно. Вот вам небольшие чаевые." },
        { speaker: "Courier", de: "Oh, danke schön! Guten Appetit!", ru: "О, спасибо большое! Приятного аппетита!" },
        { speaker: "Me", de: "Danke, gleichfalls. Tschüss!", ru: "Спасибо, вам тоже. Пока!" }
      ]
    },
    standard: {
      title: "Уточнение адреса (Mittel)",
      lines: [
        { speaker: "Phone", de: "*Klingeling* (Anruf)", ru: "*Дзынь-дзынь* (Звонок)" },
        { speaker: "Me", de: "Ja, hallo?", ru: "Да, алло?" },
        { speaker: "Courier", de: "Hallo, hier ist der Lieferant von Wolt. Ich bin in Ihrer Straße.", ru: "Здравствуйте, это курьер из Wolt. Я на вашей улице." },
        { speaker: "Me", de: "Ja, sehen Sie die Nummer 15?", ru: "Да, вы видите номер 15?" },
        { speaker: "Courier", de: "Ja, Nummer 15. Aber ich sehe Ihren Namen nicht an der Klingel.", ru: "Да, номер 15. Но я не вижу вашего имени на звонке." },
        { speaker: "Me", de: "Ach so! Die Klingel ist beschriftet mit 'Müller'.", ru: "Ах вот как! На звонке написано 'Мюллер'." },
        { speaker: "Courier", de: "Ah, okay, Müller. Und welches Stockwerk?", ru: "А, окей, Мюллер. А какой этаж?" },
        { speaker: "Me", de: "Das ist im dritten Stock, links.", ru: "Это на третьем этаже, слева." },
        { speaker: "Courier", de: "Gibt es einen Fahrstuhl?", ru: "Там есть лифт?" },
        { speaker: "Me", de: "Ja, direkt im Flur. Ich drücke den Summer.", ru: "Да, прямо в коридоре. Я нажимаю на кнопку открытия двери." },
        { speaker: "Courier", de: "Alles klar, bis gleich.", ru: "Всё ясно, сейчас буду." },
        { speaker: "Me", de: "Bis gleich.", ru: "До скорого." }
      ]
    },
    conflict: {
      title: "Проблемы с доставкой (Schwierig)",
      lines: [
        { speaker: "Courier", de: "Hallo? Ich bin da, aber hier ist keine Nummer 42.", ru: "Алло? Я на месте, но тут нет номера 42." },
        { speaker: "Me", de: "Doch, das muss da sein. Neben der Apotheke.", ru: "Да нет, он должен быть там. Рядом с аптекой." },
        { speaker: "Courier", de: "Hier ist keine Apotheke. Ich bin in der Berliner Straße.", ru: "Здесь нет аптеки. Я на Берлинер штрассе." },
        { speaker: "Me", de: "Nein, nein! Ich wohne in der Berliner Allee! Nicht Straße!", ru: "Нет-нет! Я живу на Берлинер Аллее! Не Штрассе!" },
        { speaker: "Courier", de: "Oh Mann... Das Navi hat mich falsch geführt. Das ist 10 Minuten weg.", ru: "О боже... Навигатор меня не туда привел. Это в 10 минутах отсюда." },
        { speaker: "Me", de: "Das Essen wird doch kalt! Ich warte schon eine Stunde.", ru: "Еда же остынет! Я жду уже целый час." },
        { speaker: "Courier", de: "Es tut mir leid, aber ich kann nichts dafür. Der Verkehr ist auch schlimm.", ru: "Мне жаль, но я ничего не могу поделать. Движение тоже ужасное." },
        { speaker: "Me", de: "Okay, bitte beeilen Sie sich.", ru: "Ладно, пожалуйста, поторопитесь." },
        { speaker: "System", de: "*10 Minuten später*", ru: "*10 минут спустя*" },
        { speaker: "Courier", de: "So, jetzt bin ich in der Berliner Allee 42. Wo ist der Eingang?", ru: "Так, теперь я на Берлинер Аллее 42. Где вход?" },
        { speaker: "Me", de: "Gehen Sie durch das große grüne Tor.", ru: "Проходите через большие зеленые ворота." },
        { speaker: "Courier", de: "Das Tor ist zu. Haben Sie einen Code?", ru: "Ворота закрыты. У вас есть код?" },
        { speaker: "Me", de: "Ach, Mist. Warten Sie, der Code ist 1-2-3-4 #.", ru: "Вот блин. Подождите, код 1-2-3-4 #." },
        { speaker: "Courier", de: "Okay, geht auf. Welches Haus im Hof?", ru: "Окей, открывается. Какой дом во дворе?" },
        { speaker: "Me", de: "Das Haus hinten rechts. Eingang B.", ru: "Дом сзади справа. Подъезд Б." },
        { speaker: "Courier", de: "Welche Etage?", ru: "Какой этаж?" },
        { speaker: "Me", de: "Vierter Stock, kein Aufzug.", ru: "Четвертый этаж, лифта нет." },
        { speaker: "Courier", de: "Uff, okay. Ich komme hoch.", ru: "Уфф, ладно. Поднимаюсь." },
        { speaker: "Me", de: "Danke. Ich komme Ihnen entgegen.", ru: "Спасибо. Я выйду вам навстречу." },
        { speaker: "Courier", de: "Ja, bitte. Das Paket ist schwer.", ru: "Да, пожалуйста. Пакет тяжелый." },
        { speaker: "Me", de: "Entschuldigung für das Chaos mit der Adresse.", ru: "Извините за путаницу с адресом." },
        { speaker: "Courier", de: "Kein Problem. Hauptsache gefunden.", ru: "Без проблем. Главное, что нашли." }
      ]
    }
  };
  var QUIZ_DATA = [
    {
      question: "Курьер принес еду. Что вежливо сказать при прощании?",
      options: ["Guten Appetit!", "Schönen Abend noch!", "Ich habe Hunger!", "Wo warst du?"],
      correct: 1,
      explanation: "'Schönen Abend noch!' (Хорошего вечера!) – универсальное и вежливое прощание в сфере обслуживания. 'Guten Appetit' обычно говорит курьер вам."
    },
    {
      question: "Как сказать курьеру, что сдачи не нужно (оставить чаевые)?",
      options: ["Das ist alles.", "Stimmt so.", "Kein Geld.", "Ich bin reich."],
      correct: 1,
      explanation: "'Stimmt so' – идиома, означающая 'Сдачи не надо' или 'Всё верно'. Это самый стандартный способ оставить чаевые при оплате наличными."
    },
    {
      question: "Курьер звонит и говорит: 'Ich finde den Eingang nicht'. Что он имеет в виду?",
      options: ["Он потерял пиццу.", "Он не может найти вход/подъезд.", "Он не хочет подниматься.", "Он забыл код."],
      correct: 1,
      explanation: "Der Eingang – это вход или подъезд. Это самая частая проблема курьеров в больших жилых комплексах Берлина или Вены."
    },
    {
      question: "Вы хотите бесконтактную доставку. Какую фразу выбрать?",
      options: ["Stellen Sie es bitte vor die Tür.", "Kommen Sie in die Küche.", "Essen Sie es bitte.", "Ich mache nicht auf."],
      correct: 0,
      explanation: "'Stellen Sie es bitte vor die Tür' (Поставьте, пожалуйста, перед дверью) – вежливая просьба для бесконтактной передачи заказа."
    },
    {
      question: "Слово 'Trinkgeld' дословно переводится как 'питьевые деньги'. Что это?",
      options: ["Деньги на воду", "Налог на напитки", "Чаевые", "Штраф"],
      correct: 2,
      explanation: "Trinkgeld (Чаевые) – важная часть культуры в DACH-регионе. Обычно курьерам дают 1-2 евро, даже если доставка платная."
    },
    {
      question: "Как вежливо обратиться к курьеру на 'Вы'?",
      options: ["Du", "Sie", "Ihr", "Er"],
      correct: 1,
      explanation: "В Германии с незнакомыми людьми в сфере услуг мы всегда используем 'Sie' (Вы), пока не предложено иное. Это знак уважения."
    }
  ];
  var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white/80 backdrop-blur-xl rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 ${className}`, children });
  var Button = ({ children, onClick, active, variant = "primary", className = "" }) => {
    const baseStyle = "px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2";
    const variants = {
      primary: active ? "bg-rose-400 text-white shadow-lg shadow-rose-200" : "bg-white text-slate-600 hover:bg-slate-50",
      secondary: "bg-indigo-100 text-indigo-600 hover:bg-indigo-200",
      outline: "border-2 border-slate-200 text-slate-600 hover:border-rose-300 hover:text-rose-400"
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick, className: `${baseStyle} ${variants[variant]} ${className}`, children });
  };
  var TTSHandler = ({ text, autoPlay = true, className = "", label = null }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const playTTS = async (e) => {
      e?.stopPropagation();
      if (loading) return;
      setLoading(true);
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
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
              }
            })
          }
        );
        const data = await response.json();
        const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
          const wavBuffer = pcmToWav(bytes.buffer);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          if (audioRef.current) {
            audioRef.current.src = url;
            audioRef.current.play();
          }
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: playTTS,
          className: `flex items-center gap-2 transition-opacity ${loading ? "opacity-50 cursor-wait" : "cursor-pointer"} ${className}`,
          children: [
            label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
            loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef, className: "hidden" })
    ] });
  };
  var CallSimulator = () => {
    const [state, setState] = (0, import_react4.useState)("idle");
    const [timer, setTimer] = (0, import_react4.useState)(0);
    (0, import_react4.useEffect)(() => {
      let interval;
      if (state === "active") {
        interval = setInterval(() => setTimer((t) => t + 1), 1e3);
      }
      return () => clearInterval(interval);
    }, [state]);
    const formatTime = (s) => {
      const mins = Math.floor(s / 60);
      const secs = s % 60;
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    };
    const handleStart = () => {
      setState("incoming");
    };
    const handleAnswer = () => {
      setState("active");
    };
    const handleResponse = (isCorrect) => {
      if (isCorrect) {
        setState("success");
      } else {
        setState("fail");
      }
    };
    if (state === "idle") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-full flex flex-col items-center justify-center p-8 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center mb-6 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-16 h-16 text-indigo-500" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-700 mb-2", children: "Симулятор звонка" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8 max-w-md", children: "Проверь себя в стрессовой ситуации. Курьер звонит, и нужно быстро выбрать правильный ответ." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { onClick: handleStart, variant: "primary", className: "w-full max-w-xs py-4 text-lg", children: "Начать симуляцию" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-[600px] bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl mx-auto max-w-sm border-8 border-slate-800", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 opacity-90 z-0" }),
      state === "incoming" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 flex flex-col h-full items-center pt-20 pb-12 justify-between animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonCycling, { className: "w-12 h-12 text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl text-white font-light", children: "Lieferando" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400", children: "Входящий вызов..." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full px-12 flex justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setState("idle"), className: "w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-8 h-8 text-white rotate-[135deg]" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handleAnswer, className: "w-16 h-16 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition animate-bounce", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-8 h-8 text-white" }) })
        ] })
      ] }),
      state === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 flex flex-col h-full pt-12 px-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl text-white font-medium", children: "Lieferando" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400", children: formatTime(timer) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-800/80 p-4 rounded-2xl mb-6 backdrop-blur", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-white" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-200 text-sm font-bold", children: "Курьер говорит:" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white text-lg", children: '"Hallo! Ich stehe vor Nummer 10, aber hier ist niemand!"' }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSHandler, { text: "Hallo! Ich stehe vor Nummer 10, aber hier ist niemand!", className: "mt-2 text-indigo-300 text-sm", label: "Послушать снова" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3 mt-auto mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-center text-sm mb-2", children: "Выберите ответ:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => handleResponse(false), className: "w-full p-4 bg-slate-700/50 hover:bg-slate-700 rounded-xl text-left text-white transition border border-transparent hover:border-red-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-slate-400 mb-1", children: "Грубо / Неверно" }),
            '"Wo bist du? Ich warte!"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: () => handleResponse(true), className: "w-full p-4 bg-slate-700/50 hover:bg-slate-700 rounded-xl text-left text-white transition border border-transparent hover:border-green-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-slate-400 mb-1", children: "Правильно" }),
            '"Das ist falsch. Ich wohne in Nummer 12."'
          ] })
        ] })
      ] }),
      (state === "success" || state === "fail") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 flex flex-col h-full items-center justify-center p-8 text-center", children: [
        state === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-10 h-10 text-green-500" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-white mb-2", children: "Супер!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 mb-8", children: "Вы вежливо объяснили ошибку. Курьер идет к вам." })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-10 h-10 text-red-500" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-white mb-2", children: "Ой-ой..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 mb-8", children: "Курьер обиделся и повесил трубку. Будьте вежливее." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { onClick: () => setState("idle"), variant: "primary", className: "w-full", children: "Завершить" })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const response = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Cute Pixar style scene: A friendly food delivery courier on a yellow scooter in a beautiful european city street with cobblestones, pastel colors, soft sunlight, surrealism, high quality 3d render" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          const base64 = data.predictions?.[0]?.bytesBase64Encoded;
          if (base64) {
            setHeroImage(`data:image/png;base64,${base64}`);
          }
        } catch (e) {
          console.error("Image Gen Error", e);
        } finally {
          setLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[400px] overflow-hidden rounded-b-[48px] shadow-2xl bg-indigo-50", children: [
        loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-rose-400" }) }) : heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: heroImage,
            alt: "Food Delivery Germany",
            className: "absolute inset-0 w-full h-full object-cover animate-fade-in"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex flex-col justify-end p-8 md:p-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium mb-4 border border-white/30", children: "Тема: Доставка еды 🍕" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-bold text-white mb-2 tracking-tight", children: "Разговор с курьером" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-200 text-lg md:text-xl font-light max-w-lg", children: "Учимся заказывать еду, объяснять адрес и решать проблемы на немецком." })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-4 -mt-12 relative z-10 pb-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "p-2 mb-8 flex flex-wrap gap-2 justify-between sticky top-4 z-50 bg-white/90 backdrop-blur-xl shadow-xl border-white/60", children: [
          { id: "vocabulary", label: "Словарь", icon: Utensils },
          { id: "sprachmix", label: "История", icon: MessageCircle },
          { id: "dialogs", label: "Диалоги", icon: MessageCircle },
          { id: "quiz", label: "Тест", icon: CircleCheck },
          { id: "simulator", label: "Симулятор", icon: Phone }
        ].map((tab) => {
          const isActive = activeTab === tab.id || tab.id === "dialogs" && activeTab.startsWith("dialogs");
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex-1 min-w-[100px] flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold transition-all duration-300 ${isActive ? "bg-slate-800 text-white shadow-lg shadow-slate-300 scale-105" : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: `w-4 h-4 ${isActive ? "text-rose-300" : ""}` }),
                tab.label
              ]
            },
            tab.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: Object.entries(VOCAB_DATA).map(([category, items]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-700 mb-6 flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-1 bg-rose-400 rounded-full" }),
              category
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: items.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "group bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:border-rose-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSHandler, { text: word.de }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4 mb-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(word.icon, { className: "w-6 h-6" }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold text-slate-800 leading-tight mb-0.5", children: word.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-rose-500 font-mono tracking-wide mb-1", children: word.tr })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm pl-16 border-t border-slate-50 pt-2", children: word.ru })
                ]
              },
              idx
            )) })
          ] }, category)) }),
          activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-8 md:p-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "История одного вечера" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8", children: "Нажимайте на выделенные слова, чтобы услышать произношение." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg md:text-xl leading-relaxed text-slate-600 font-light", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              paragraph.text,
              paragraph.chunks.map((chunk, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react4.default.Fragment, { children: chunk.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                TTSHandler,
                {
                  text: chunk.text,
                  className: "inline-flex items-center gap-1 px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg border border-rose-100 hover:border-rose-300 transition-all cursor-pointer font-medium text-base transform hover:scale-105 shadow-sm",
                  label: chunk.text
                }
              ) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chunk.text }) }, cIdx))
            ] }, pIdx)) })
          ] }),
          activeTab.startsWith("dialogs") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-1 space-y-2", children: Object.entries(DIALOGS).map(([key, data]) => {
              const isSubActive = activeTab === `dialogs-${key}` || activeTab === "dialogs" && key === "basic";
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => setActiveTab(`dialogs-${key}`),
                  className: `w-full text-left p-4 rounded-2xl shadow-sm border border-slate-100 transition focus:outline-none focus:ring-2 focus:ring-rose-200 ${isSubActive ? "bg-rose-50 border-rose-200 ring-1 ring-rose-200" : "bg-white hover:bg-slate-50"}`,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xs font-bold uppercase tracking-wider mb-1 ${isSubActive ? "text-rose-500" : "text-rose-400"}`, children: key === "basic" ? "Легко" : key === "standard" ? "Средне" : "Сложно" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `font-semibold ${isSubActive ? "text-slate-800" : "text-slate-700"}`, children: data.title })
                  ]
                },
                key
              );
            }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "p-6 md:p-8 min-h-[500px]", children: (() => {
              const dialogKey = activeTab.startsWith("dialogs-") ? activeTab.split("-")[1] : "basic";
              const dialog = DIALOGS[dialogKey] || DIALOGS["basic"];
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4 mb-6", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-700", children: dialog.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold", children: [
                    dialog.lines.length,
                    " реплик"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.lines.map((line, idx) => {
                  const isMe = line.speaker === "Me";
                  const isSystem = line.speaker === "System";
                  const isPhone = line.speaker === "Phone";
                  if (isSystem || isPhone) {
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center my-4 opacity-70", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-slate-100 text-slate-500 text-xs px-4 py-1 rounded-full italic", children: line.ru }) }, idx);
                  }
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isMe ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] rounded-2xl p-4 shadow-sm ${isMe ? "bg-rose-50 rounded-br-none border border-rose-100" : "bg-white rounded-bl-none border border-slate-100"}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-4 mb-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold uppercase ${isMe ? "text-rose-400" : "text-indigo-400"}`, children: line.speaker === "Courier" ? "Курьер" : "Я" }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSHandler, { text: line.de })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium text-slate-800 mb-1 leading-snug", children: line.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-400", children: line.ru })
                  ] }) }, idx);
                }) })
              ] });
            })() }) })
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto space-y-6", children: QUIZ_DATA.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizCard, { questionData: q, index: idx }, idx)) }),
          activeTab === "simulator" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallSimulator, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-slate-400 text-sm font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2025 – Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      ` })
    ] });
  }
  var QuizCard = ({ questionData, index }) => {
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const handleSelect = (optionIdx) => {
      if (selected !== null) return;
      setSelected(optionIdx);
      setShowExplanation(true);
    };
    const isCorrect = selected === questionData.correct;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-6 md:p-8 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm", children: index + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold text-slate-700", children: questionData.question })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 pl-11", children: questionData.options.map((option, oIdx) => {
        let stateStyles = "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100";
        if (selected !== null) {
          if (oIdx === questionData.correct) {
            stateStyles = "bg-green-50 border-green-300 text-green-700 font-medium";
          } else if (oIdx === selected) {
            stateStyles = "bg-red-50 border-red-300 text-red-700";
          } else {
            stateStyles = "opacity-50 grayscale";
          }
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(oIdx),
            disabled: selected !== null,
            className: `w-full text-left p-4 rounded-xl border transition-all duration-300 flex justify-between items-center ${stateStyles}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option }),
              selected !== null && oIdx === questionData.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-green-500" }),
              selected !== null && oIdx === selected && oIdx !== questionData.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-red-500" })
            ]
          },
          oIdx
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 pl-11 transition-all duration-500 ease-out overflow-hidden ${showExplanation ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl border-l-4 ${isCorrect ? "bg-green-50/50 border-green-400" : "bg-rose-50/50 border-rose-400"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { className: `font-bold text-sm mb-1 ${isCorrect ? "text-green-700" : "text-rose-700"}`, children: isCorrect ? "Правильно!" : "Обратите внимание" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm leading-relaxed", children: questionData.explanation })
      ] }) })
    ] });
  };

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
