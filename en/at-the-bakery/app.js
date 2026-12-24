/* at-the-bakery */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData2 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData2.node;
  var CircleCheck = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/languages.mjs
  var __iconData4 = {
    name: "languages",
    size: 24,
    node: [
      ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
      ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
      ["path", { d: "M2 5h12", key: "or177f" }],
      ["path", { d: "M7 2h1", key: "1t2jsx" }],
      ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
      ["path", { d: "M14 18h6", key: "1m8k6r" }]
    ]
  };
  __iconData4.node;
  var Languages = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/library.mjs
  var __iconData5 = {
    name: "library",
    size: 24,
    node: [
      ["path", { d: "m16 6 4 14", key: "ji33uf" }],
      ["path", { d: "M12 6v14", key: "1n7gus" }],
      ["path", { d: "M8 8v12", key: "1gg7y9" }],
      ["path", { d: "M4 4v16", key: "6qkkli" }]
    ]
  };
  __iconData5.node;
  var Library = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData6 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData6.node;
  var LoaderCircle = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var MessageCircle = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData8 = {
    name: "star",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
          key: "1ijqcx"
        }
      ]
    ]
  };
  __iconData8.node;
  var Star = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData9 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData9.node;
  var Utensils = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Volume2 = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wheat.mjs
  var __iconData11 = {
    name: "wheat",
    size: 24,
    node: [
      ["path", { d: "M2 22 16 8", key: "60hf96" }],
      [
        "path",
        {
          d: "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94",
          key: "68jsdn"
        }
      ],
      [
        "path",
        {
          d: "M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94",
          key: "8scqfj"
        }
      ],
      [
        "path",
        {
          d: "M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94",
          key: "1ewzcp"
        }
      ],
      ["path", { d: "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4", key: "d0b4mm" }],
      [
        "path",
        {
          d: "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0",
          key: "7mcxs7"
        }
      ],
      [
        "path",
        {
          d: "M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0",
          key: "1persp"
        }
      ],
      [
        "path",
        {
          d: "M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0",
          key: "1rk2fy"
        }
      ]
    ]
  };
  __iconData11.node;
  var Wheat = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (retries === 0) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay));
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }
  };
  var pcmToWav = (value, sampleRate = 24e3) => {
    const recordData = value;
    const sampleBits = 16;
    const dataLength = recordData.length;
    const buffer = new ArrayBuffer(44 + dataLength);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + dataLength, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * (sampleBits / 8), true);
    view.setUint16(32, sampleBits / 8, true);
    view.setUint16(34, sampleBits, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataLength, true);
    for (let i = 0; i < recordData.length; i++) {
      view.setUint8(44 + i, recordData[i]);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var VOCABULARY = [
    // --- FOOD & DRINKS ---
    { de: "das Brot", tr: "dahs BROHT", ru: "bread", category: "food" },
    { de: "das Brötchen", tr: "dahs BRÖT-khyen", ru: "bread roll", category: "food" },
    { de: "das Vollkornbrot", tr: "dahs FOL-korn-broht", ru: "whole-grain bread", category: "food" },
    { de: "die Brezel", tr: "dee BRAY-tsel", ru: "pretzel", category: "food" },
    { de: "das Croissant", tr: "dahs krwah-SAHNG", ru: "croissant", category: "food" },
    { de: "der Kuchen", tr: "dair KOO-khen", ru: "cake", category: "food" },
    { de: "die Torte", tr: "dee TOR-tuh", ru: "layer cake (with cream)", category: "food" },
    { de: "das Baguette", tr: "dahs bah-GET", ru: "baguette", category: "food" },
    { de: "der Berliner", tr: "dair bair-LEE-nah", ru: "jelly doughnut", category: "food" },
    { de: "die Schnecke", tr: "dee SHNEK-uh", ru: "sweet roll (literally “snail”)", category: "food" },
    { de: "der Kaffee", tr: "dair KAH-fay", ru: "coffee", category: "food" },
    { de: "der Tee", tr: "dair TAY", ru: "tea", category: "food" },
    { de: "die Milch", tr: "dee MILKH", ru: "milk", category: "food" },
    { de: "der Zucker", tr: "dair TSOO-kah", ru: "sugar", category: "food" },
    // --- VERBS & ADJECTIVES ---
    { de: "kaufen", tr: "KOW-fen", ru: "to buy", category: "verb" },
    { de: "bestellen", tr: "buh-SHTEL-en", ru: "to order", category: "verb" },
    { de: "bezahlen", tr: "buh-TSAH-len", ru: "to pay", category: "verb" },
    { de: "kosten", tr: "KOS-ten", ru: "to cost", category: "verb" },
    { de: "essen", tr: "ES-sen", ru: "to eat", category: "verb" },
    { de: "trinken", tr: "TRING-ken", ru: "to drink", category: "verb" },
    { de: "schwarz", tr: "SHVARTS", ru: "black", category: "desc" },
    { de: "frisch", tr: "FRISH", ru: "fresh", category: "desc" },
    { de: "lecker", tr: "LEK-ah", ru: "delicious", category: "desc" },
    { de: "süß", tr: "ZÜS", ru: "sweet", category: "desc" },
    { de: "salzig", tr: "ZAHL-tsikh", ru: "salty", category: "desc" },
    { de: "warm", tr: "VARM", ru: "warm", category: "desc" },
    { de: "heiß", tr: "HICE", ru: "hot", category: "desc" },
    // --- PHRASES ---
    { de: "Guten Morgen!", tr: "GOO-ten MOR-ghen", ru: "Good morning!", category: "phrase" },
    { de: "Ich möchte...", tr: "ikh MÖKH-tuh", ru: "I'd like...", category: "phrase" },
    { de: "Ich hätte gern...", tr: "ikh HET-tuh GAIRN", ru: "I'd like to have... (polite)", category: "phrase" },
    { de: "Haben Sie...?", tr: "HAH-ben zee", ru: "Do you have...?", category: "phrase" },
    { de: "zum Mitnehmen", tr: "tsoom MIT-nay-men", ru: "to go", category: "phrase" },
    { de: "hier essen", tr: "HEER es-sen", ru: "eat here", category: "phrase" },
    { de: "Das macht...", tr: "dahs MAHKHT", ru: "That comes to... (the price)", category: "phrase" },
    { de: "Stimmt so", tr: "SHTIMT zoh", ru: "keep the change", category: "phrase" },
    { de: "Sonst noch etwas?", tr: "ZONST nokh ET-vahs", ru: "Anything else?", category: "phrase" },
    { de: "Das ist alles", tr: "dahs ist AH-les", ru: "That's all", category: "phrase" },
    { de: "Einen schönen Tag!", tr: "EYE-nen SHÖ-nen TAHK", ru: "Have a nice day!", category: "phrase" },
    { de: "Danke, gleichfalls", tr: "DAHNG-kuh, GLYKH-fahls", ru: "Thanks, you too", category: "phrase" }
  ];
  var STORY_SEGMENTS = [
    { text: "It was a sunny morning. I decided to stop by my favorite ", highlight: "Bäckerei", translation: "bakery" },
    { text: ". When I opened the heavy wooden door, the first thing to greet me was ", highlight: "ein wunderbarer Duft", translation: "a wonderful smell" },
    { text: " of fresh pastries and coffee. In the display case lay golden ", highlight: "frische Brötchen", translation: "fresh rolls" },
    { text: " and big, salty ", highlight: "Brezeln", translation: "pretzels" },
    { text: ". The line was short. I walked up to the counter and said confidently: 'Guten Morgen! ", highlight: "Ich hätte gern zwei Stück", translation: "I'd like two of them" },
    { text: "'. The baker, an older man in a white apron, smiled and asked: 'Möchten Sie auch ", highlight: "einen Kaffee dazu", translation: "a coffee with that" },
    { text: "?'. I thought for a second, nodded and answered: 'Ja, gerne, aber ", highlight: "schwarz und ohne Zucker", translation: "black and without sugar" },
    { text: ", bitte'. I decided not to rush off, but to ", highlight: "hier essen", translation: "eat here" },
    { text: ". I sat down at a small table by the window. The coffee was ", highlight: "sehr heiß", translation: "very hot" },
    { text: ", and the roll was unbelievably ", highlight: "knusprig", translation: "crispy" },
    { text: ". When I'd finished enjoying my breakfast, I went up to the register, ", highlight: "habe bezahlt", translation: "paid" },
    { text: " and said on my way out: '", highlight: "Vielen Dank, tschüss!", translation: "Thanks a lot, bye!" },
    { text: "'. It was a great start to the day.", highlight: null, translation: null }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Der kleine Hunger (A quick bite)",
      lines: [
        { speaker: "Verkäufer", de: "Hallo! Was darf es sein?", ru: "Hello! What can I get you?" },
        { speaker: "Kunde", de: "Hallo! Ein Croissant, bitte.", ru: "Hi! One croissant, please." },
        { speaker: "Verkäufer", de: "Gerne. Möchten Sie das Croissant mit Schokolade oder Butter?", ru: "Sure. Would you like the croissant with chocolate or butter?" },
        { speaker: "Kunde", de: "Mit Schokolade, bitte.", ru: "With chocolate, please." },
        { speaker: "Verkäufer", de: "Sonst noch etwas?", ru: "Anything else?" },
        { speaker: "Kunde", de: "Nein, danke. Das ist alles. Was kostet das?", ru: "No, thank you. That's all. How much is it?" },
        { speaker: "Verkäufer", de: "Das macht 2 Euro 50.", ru: "That's 2 euros 50." },
        { speaker: "Kunde", de: "Hier, bitte. Tschüss!", ru: "Here you go. Bye!" }
      ]
    },
    {
      level: "Medium",
      title: "Das Sonntagsfrühstück (Sunday breakfast)",
      lines: [
        { speaker: "Verkäufer", de: "Guten Morgen! Sie wünschen?", ru: "Good morning! What would you like?" },
        { speaker: "Kunde", de: "Guten Morgen. Ich nehme fünf Brötchen: drei normale und zwei mit Käse.", ru: "Good morning. I'll take five rolls: three plain ones and two with cheese." },
        { speaker: "Verkäufer", de: "Alles klar. Wir haben heute auch frisches Baguette im Angebot.", ru: "All right. We also have fresh baguette on special today." },
        { speaker: "Kunde", de: "Oh, das klingt gut. Geben Sie mir bitte eins.", ru: "Oh, that sounds good. One of those, please." },
        { speaker: "Verkäufer", de: "Möchten Sie das Brot geschnitten?", ru: "Would you like the bread sliced?" },
        { speaker: "Kunde", de: "Ja, bitte. Und haben Sie auch Berliner?", ru: "Yes, please. And do you have Berliner (jelly doughnuts) too?" },
        { speaker: "Verkäufer", de: "Ja, natürlich. Mit Marmelade oder Pudding?", ru: "Yes, of course. With jam or custard?" },
        { speaker: "Kunde", de: "Zwei mit Marmelade, bitte.", ru: "Two with jam, please." },
        { speaker: "Verkäufer", de: "Kommt sofort. Das macht zusammen 12 Euro.", ru: "Coming right up. That's 12 euros altogether." }
      ]
    },
    {
      level: "Hard",
      title: "Ein Problem mit der Bestellung (A problem with the order)",
      lines: [
        { speaker: "Verkäufer", de: "Der Nächste, bitte!", ru: "Next, please!" },
        { speaker: "Kunde", de: "Entschuldigung, ich habe gerade diesen Kuchen gekauft, aber er ist nicht frisch.", ru: "Excuse me, I just bought this cake, but it isn't fresh." },
        { speaker: "Verkäufer", de: "Das kann eigentlich nicht sein. Wir backen jeden Morgen frisch.", ru: "That really can't be. We bake fresh every morning." },
        { speaker: "Kunde", de: "Doch, sehen Sie hier. Er ist sehr hart und trocken.", ru: "It is, though. Look here: it's very hard and dry." },
        { speaker: "Verkäufer", de: "Oh, warten Sie... Das tut mir wirklich leid. Das ist wohl ein Stück von gestern.", ru: "Oh, wait... I'm really sorry. That must be a piece from yesterday." },
        { speaker: "Kunde", de: "Kann ich ein anderes Stück haben? Oder mein Geld zurück?", ru: "Can I have another piece? Or my money back?" },
        { speaker: "Verkäufer", de: "Natürlich! Ich gebe Ihnen ein ganz frisches Stück Kirschkuchen. Und dazu einen Kaffee aufs Haus als Entschuldigung.", ru: "Of course! I'll give you a nice fresh piece of cherry cake. And a coffee on the house, as an apology." },
        { speaker: "Kunde", de: "Das ist sehr nett. Vielen Dank für das Verständnis.", ru: "That's very kind. Thank you so much for understanding." },
        { speaker: "Verkäufer", de: "Kein Problem. Es soll ja schmecken!", ru: "No problem. It's supposed to taste good, after all!" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you ask for 'one coffee' in the right case (Akkusativ)?",
      options: ["Ich möchte ein Kaffee.", "Ich möchte einen Kaffee.", "Ich möchte einer Kaffee."],
      correct: 1,
      explanation: "The word 'Kaffee' is masculine (der). After 'Ich möchte...' you need the Akkusativ (accusative case), so the article changes to 'einen'."
    },
    {
      question: "Which word is the odd one out among the baked goods?",
      options: ["Die Brezel", "Das Brötchen", "Die Wurst", "Der Kuchen"],
      correct: 2,
      explanation: "'Die Wurst' means sausage. Everything else comes out of the oven at a bakery."
    },
    {
      question: "What does 'Zum Mitnehmen' mean?",
      options: ["To go (takeout)", "To eat in", "Without change"],
      correct: 0,
      explanation: "'Mitnehmen' literally means 'to take along'. It's the standard phrase for ordering food to go."
    },
    {
      question: "Germany has many kinds of bread. How do you say 'black bread' (dark rye)?",
      options: ["Weißbrot", "Schwarzbrot", "Graubrot"],
      correct: 1,
      explanation: "Word for word: Schwarz (black) + Brot (bread)."
    },
    {
      question: "The salesperson asks: 'Sonst noch etwas?'. What does that mean?",
      options: ["What's your name?", "Anything else?", "How much is it?"],
      correct: 1,
      explanation: "It's the standard question before you pay, to find out if your order is complete."
    },
    {
      question: "How do you say 'Keep the change'?",
      options: ["Das ist teuer.", "Ich habe kein Geld.", "Stimmt so."],
      correct: 2,
      explanation: "'Stimmt so' is an idiom that means 'That's right as it is (keep the change)'."
    }
  ];
  var useTTS = () => {
    const [loadingMap, setLoadingMap] = (0, import_react4.useState)({});
    const audioCache = (0, import_react4.useRef)({});
    const activeRequests = (0, import_react4.useRef)(/* @__PURE__ */ new Map());
    const speak = async (text, voice = "Kore") => {
      if (!text) return;
      if (audioCache.current[text]) {
        const audio = new Audio(audioCache.current[text]);
        audio.play().catch((e) => console.log("Playback interrupted", e));
        return;
      }
      if (activeRequests.current.has(text)) {
        return;
      }
      setLoadingMap((prev) => ({ ...prev, [text]: true }));
      activeRequests.current.set(text, true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
          }
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (data.candidates && data.candidates[0].content.parts[0].inlineData) {
          const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBlob = pcmToWav(bytes);
          const audioUrl = URL.createObjectURL(wavBlob);
          audioCache.current[text] = audioUrl;
          const audio = new Audio(audioUrl);
          audio.play().catch((e) => console.error("Playback error", e));
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoadingMap((prev) => {
          const newMap = { ...prev };
          delete newMap[text];
          return newMap;
        });
        activeRequests.current.delete(text);
      }
    };
    return { speak, loadingMap };
  };
  var SectionCard = ({ children, title, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `bg-white/70 backdrop-blur-xl rounded-[32px] p-6 shadow-sm border border-white/50 mb-6 ${className}`, children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-amber-900 mb-6 flex items-center gap-2", children: title }),
    children
  ] });
  var VocabularySection = ({ speak, loadingMap }) => {
    const groups = {
      food: { title: "Essen & Trinken (Food and drinks)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheat, { className: "w-5 h-5" }) },
      verb: { title: "Verben (Actions)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "w-5 h-5" }) },
      desc: { title: "Adjektive (What is it like?)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-5 h-5" }) },
      phrase: { title: "Nützliche Sätze (Phrases)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "w-5 h-5" }) }
    };
    const groupedData = (0, import_react4.useMemo)(() => {
      const grouped = {};
      VOCABULARY.forEach((item) => {
        if (!grouped[item.category]) grouped[item.category] = [];
        grouped[item.category].push(item);
      });
      return grouped;
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: Object.entries(groups).map(([key, info]) => groupedData[key] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-4 text-amber-800/80 font-bold uppercase tracking-wider text-sm border-b border-amber-200 pb-2", children: [
        info.icon,
        info.title
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: groupedData[key].map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          onClick: () => speak(word.de),
          className: "group relative bg-white hover:bg-amber-50 transition-all duration-300 rounded-xl p-3 px-4 cursor-pointer border border-gray-100 hover:border-amber-300 hover:shadow-md active:scale-[0.98]",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-bold text-gray-800", children: word.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-mono text-amber-600/80 mb-1", children: word.tr }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-gray-500", children: word.ru })
            ] }),
            loadingMap[word.de] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-amber-500 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" })
          ] })
        },
        idx
      )) })
    ] }, key)) });
  };
  var StorySection = ({ speak, loadingMap }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-gray-700", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 bg-[#fffdf5] rounded-[32px] border border-amber-100 shadow-sm relative overflow-hidden", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 120, color: "#d97706" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "relative z-10", children: STORY_SEGMENTS.map((seg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react4.default.Fragment, { children: [
      seg.text,
      seg.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => speak(seg.highlight),
          disabled: loadingMap[seg.highlight],
          className: "inline-flex items-center gap-1.5 px-2 py-0.5 mx-1 bg-amber-100 hover:bg-amber-200 text-amber-900 font-medium rounded-lg cursor-pointer transition-colors border-b border-amber-300/50 align-middle active:scale-95",
          title: seg.translation,
          children: [
            loadingMap[seg.highlight] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 opacity-70" }),
            seg.highlight
          ]
        }
      )
    ] }, idx)) })
  ] }) });
  var DialogsSection = ({ speak, loadingMap }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-gray-200 text-gray-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest", children: [
      dialog.title,
      " • ",
      dialog.level
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 px-2", children: dialog.lines.map((line, lIdx) => {
      const isSeller = line.speaker === "Verkäufer";
      const isLoading = loadingMap[line.de];
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `flex flex-col ${isSeller ? "items-start" : "items-end"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => speak(line.de),
                className: `
                    max-w-[85%] md:max-w-[70%] p-3 px-4 rounded-2xl text-sm md:text-base relative shadow-sm cursor-pointer transition-all active:scale-[0.98] text-left group
                    ${isSeller ? "bg-white text-gray-800 rounded-tl-none border border-gray-100 hover:bg-gray-50" : "bg-[#DCF8C6] text-gray-900 rounded-tr-none border border-[#c5e6ad] hover:bg-[#d0f0ba]"}
                  `,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium mb-1", children: line.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-[11px] leading-tight ${isSeller ? "text-gray-400" : "text-green-800/60"}`, children: line.ru })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-1 opacity-50 group-hover:opacity-100 transition-opacity ${isLoading ? "animate-spin" : ""}`, children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
                ] })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-[10px] font-bold text-gray-400 mt-1 px-2`, children: line.speaker })
          ]
        },
        lIdx
      );
    }) })
  ] }, idx)) });
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResult, setShowResult] = (0, import_react4.useState)({});
    const handleSelect = (qIdx, optIdx) => {
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
      setShowResult((prev) => ({ ...prev, [qIdx]: true }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-4", children: QUIZ_DATA.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-5 rounded-2xl shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-medium text-gray-800 mb-4 flex gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-amber-500 font-bold", children: [
          idx + 1,
          "."
        ] }),
        q.question
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-2 mb-3", children: q.options.map((opt, optIdx) => {
        const isSelected = answers[idx] === optIdx;
        const isCorrect = q.correct === optIdx;
        let btnClass = "w-full text-left p-3 rounded-lg text-sm transition-all border ";
        if (showResult[idx]) {
          if (isCorrect) btnClass += "bg-green-50 border-green-200 text-green-800 font-medium";
          else if (isSelected) btnClass += "bg-red-50 border-red-200 text-red-800 opacity-70";
          else btnClass += "bg-gray-50 border-transparent text-gray-400";
        } else {
          btnClass += "bg-gray-50 border-transparent hover:bg-amber-50 hover:border-amber-200 text-gray-600";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            disabled: showResult[idx],
            onClick: () => handleSelect(idx, optIdx),
            className: btnClass,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              opt,
              showResult[idx] && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-green-500" }),
              showResult[idx] && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4 text-red-400" })
            ] })
          },
          optIdx
        );
      }) }),
      showResult[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 p-3 rounded-lg text-xs text-blue-800 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: "Info:" }),
        " ",
        q.explanation
      ] })
    ] }, idx)) });
  };
  var BakeryGame = ({ speak }) => {
    const [scenario, setScenario] = (0, import_react4.useState)(null);
    const [currentBoardItems, setCurrentBoardItems] = (0, import_react4.useState)([]);
    const [basket, setBasket] = (0, import_react4.useState)([]);
    const [gameState, setGameState] = (0, import_react4.useState)("idle");
    const [score, setScore] = (0, import_react4.useState)(0);
    const ALL_ITEMS = [
      { id: "brezel", name: "Brezel", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🥨" }) },
      { id: "brot", name: "Brot", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍞" }) },
      { id: "croissant", name: "Croissant", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🥐" }) },
      { id: "kaffee", name: "Kaffee", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "☕" }) },
      { id: "kuchen", name: "Kuchen", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍰" }) },
      { id: "sandwich", name: "Sandwich", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🥪" }) },
      { id: "baguette", name: "Baguette", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🥖" }) },
      { id: "donut", name: "Donut", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍩" }) },
      { id: "cookie", name: "Keks", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍪" }) },
      { id: "milk", name: "Milch", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🥛" }) },
      { id: "tea", name: "Tee", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍵" }) },
      { id: "cupcake", name: "Muffin", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🧁" }) },
      { id: "water", name: "Wasser", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "💧" }) },
      { id: "juice", name: "Saft", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🧃" }) },
      { id: "choco", name: "Schoko", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl", children: "🍫" }) }
    ];
    const SCENARIOS = [
      { context: "Breakfast on the run", text: "Eine Brezel und einen Kaffee, bitte.", items: ["brezel", "kaffee"] },
      { context: "A sweet snack", text: "Ich möchte zwei Donuts.", items: ["donut", "donut"] },
      { context: "Shopping for home", text: "Ein Brot und ein Baguette.", items: ["brot", "baguette"] },
      { context: "Meeting a friend", text: "Zwei Kaffee und zwei Stück Kuchen.", items: ["kaffee", "kaffee", "kuchen", "kuchen"] },
      { context: "Really hungry", text: "Ein Sandwich, eine Brezel und eine Flasche Wasser.", items: ["sandwich", "brezel", "water"] },
      { context: "For the kids", text: "Einen Kakao und einen Muffin.", items: ["choco", "cupcake"] },
      { context: "The healthy choice", text: "Ein Wasser und ein Vollkornbrot.", items: ["water", "brot"] },
      { context: "Vitamins", text: "Einen Saft und einen Keks.", items: ["juice", "cookie"] },
      { context: "A simple order", text: "Ein Croissant, bitte.", items: ["croissant"] },
      { context: "Tea break", text: "Einen Tee und einen Keks, bitte.", items: ["tea", "cookie"] }
    ];
    const generateBoard = (requiredItemIds) => {
      const requiredItems = ALL_ITEMS.filter((item) => requiredItemIds.includes(item.id));
      const distractors = ALL_ITEMS.filter((item) => !requiredItemIds.includes(item.id));
      const shuffledDistractors = [...distractors].sort(() => 0.5 - Math.random());
      const slotsNeeded = 9 - requiredItems.length;
      const selectedDistractors = shuffledDistractors.slice(0, Math.max(0, slotsNeeded));
      const board = [...requiredItems, ...selectedDistractors].sort(() => 0.5 - Math.random());
      return board;
    };
    const startGame = () => {
      setBasket([]);
      setGameState("playing");
      const randomScenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
      setScenario(randomScenario);
      const uniqueRequiredIds = [...new Set(randomScenario.items)];
      const newBoard = generateBoard(uniqueRequiredIds);
      setCurrentBoardItems(newBoard);
      speak(randomScenario.text);
    };
    const addToBasket = (itemId) => {
      if (gameState !== "playing") return;
      setBasket([...basket, itemId]);
    };
    const checkOrder = () => {
      if (!scenario) return;
      const sortedBasket = [...basket].sort();
      const sortedOrder = [...scenario.items].sort();
      const isMatch = JSON.stringify(sortedBasket) === JSON.stringify(sortedOrder);
      if (isMatch) {
        setGameState("success");
        setScore((s) => s + 10);
        speak("Sehr gut! Das stimmt.");
      } else {
        setGameState("fail");
        speak("Nein, das ist falsch.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-amber-900/5 rounded-[32px] p-8 text-center relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-amber-900 mb-2", children: "Der Bäckermeister 🧑‍🍳" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-amber-700/70 mb-6", children: "Listen to the order and fill the basket!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-2xl p-6 min-h-[140px] mb-6 shadow-inner flex flex-col items-center justify-center relative", children: [
        gameState === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: startGame,
            className: "bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-amber-500/30 transition-all transform hover:scale-105",
            children: "Start (New order)"
          }
        ),
        gameState !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full mb-3 text-xs font-bold text-amber-500 uppercase tracking-widest border-b border-gray-100 pb-2", children: [
            "Scenario: ",
            scenario?.context
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap gap-2 justify-center", children: [
            basket.map((itemId, idx) => {
              const item = ALL_ITEMS.find((i) => i.id === itemId);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-pop-in", children: item ? item.icon : "❓" }, idx);
            }),
            basket.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-300 italic", children: "The basket is empty..." })
          ] }),
          gameState === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(scenario.text), className: "absolute top-2 right-2 p-2 text-amber-400 hover:text-amber-600 bg-amber-50 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" }) })
        ] })
      ] }),
      gameState === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-3 gap-3 mb-6", children: currentBoardItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => addToBasket(item.id),
            className: "bg-white hover:bg-amber-50 p-4 rounded-xl border border-amber-100 shadow-sm transition-all active:scale-95 flex flex-col items-center gap-2",
            children: [
              item.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-medium text-gray-500", children: item.name })
            ]
          },
          item.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 justify-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setBasket([]),
              className: "px-4 py-2 text-red-400 hover:bg-red-50 rounded-lg text-sm transition-colors",
              children: "Reset"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: checkOrder,
              className: "bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-8 rounded-full shadow-md transition-all",
              children: "Done"
            }
          )
        ] })
      ] }),
      (gameState === "success" || gameState === "fail") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in", children: [
        gameState === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-green-500 text-6xl mb-4 animate-bounce", children: "★" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-red-400 text-6xl mb-4", children: "😕" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-4 text-gray-800", children: gameState === "success" ? "Ausgezeichnet!" : "Leider falsch." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: startGame,
            className: "bg-amber-500 text-white py-2 px-6 rounded-full font-bold hover:scale-105 transition-transform",
            children: "Next order"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-2 left-4 text-amber-900/30 text-xs font-mono", children: [
        "Score: ",
        score
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(true);
    const { speak, loadingMap } = useTTS();
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const prompt = "A whimsical, Pixar-style surreal 3D render of a cozy German bakery interior. Golden pretzels floating in the air, warm lighting, soft steam rising from fresh bread, cute animated style, detailed textures, wide angle.";
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: [{ prompt }],
            parameters: { sampleCount: 1 }
          };
          const data = await fetchWithRetry(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (data.predictions && data.predictions[0].bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image Gen Failed", e);
        } finally {
          setLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    const TABS = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { size: 18 }) },
      { id: "story", label: "Story", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }) },
      { id: "dialogs", label: "Chat", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }) },
      { id: "game", label: "Game", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 18 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F0F2F5] font-sans selection:bg-amber-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-80 overflow-hidden bg-amber-900", children: [
        loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-700 to-orange-900 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-white/50 tracking-widest uppercase text-sm", children: "Loading…" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Bakery Hero", className: "w-full h-full object-cover opacity-90 animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-amber-600 to-orange-800" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-8 left-0 right-0 px-6 max-w-4xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-widest mb-2 border border-white/30", children: "Deutsch lernen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl font-bold text-white mb-2 drop-shadow-md tracking-tight", children: "Die Bäckerei" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 text-lg font-light max-w-lg", children: "Learn German through delicious pictures. Listen, read and speak at the bakery." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-4 md:px-6 -mt-8 relative z-10 pb-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "bg-white/80 backdrop-blur-xl rounded-[24px] p-2 shadow-lg shadow-black/5 flex justify-center gap-2 mb-8 overflow-x-auto scrollbar-hide", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0
                ${activeTab === tab.id ? "bg-amber-500 text-white shadow-md shadow-amber-500/25 scale-100" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"}`,
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-slide-up min-h-[400px]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, { title: "Wortschatz (Vocabulary)", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 p-4 rounded-xl text-sm text-blue-800 mb-6 flex items-start gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5 shrink-0 mt-0.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tap any card to hear how it sounds. In the pronunciation line, the stressed syllable is in CAPITALS." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { speak, loadingMap })
          ] }),
          activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, { title: "Die Geschichte (Story)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, { speak, loadingMap }) }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, { title: "Chat (Dialogues)", className: "bg-[#E5DDD5]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { speak, loadingMap }) }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, { title: "Quiz (Test yourself)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}) }),
          activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, { title: "Übung (Exercise)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BakeryGame, { speak }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-gray-400 text-sm font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 by Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          80% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-fade-in { animation: fadeIn 0.7s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.5s ease-out forwards; }
        .animate-pop-in { animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
