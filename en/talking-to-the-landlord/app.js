/* talking-to-the-landlord */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var Award = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData4 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData4.node;
  var ChevronRight = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-play.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var CirclePlay = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var House = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData8 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData8.node;
  var Info = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key.mjs
  var __iconData9 = {
    name: "key",
    size: 24,
    node: [
      ["path", { d: "m2 21 9.6-9.6", key: "9l79m3" }],
      [
        "path",
        { d: "m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19", key: "fw8biw" }
      ],
      ["circle", { cx: "15.5", cy: "7.5", r: "5.5", key: "4wxmhb" }]
    ]
  };
  __iconData9.node;
  var Key = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Layers = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var MessageSquare = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
  var __iconData12 = {
    name: "rotate-ccw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
    ]
  };
  __iconData12.node;
  var RotateCcw = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData13 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData13.node;
  var User = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Volume2 = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Zap = createLucideIcon(__iconData15);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var apiKey = "local";
  var API_URL_TTS = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent";
  var API_URL_IMAGEN = "https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict";
  var vocabulary = [
    { de: "der Vermieter", ru: "landlord", emoji: "👨‍💼" },
    { de: "der Mieter", ru: "tenant", emoji: "👤" },
    { de: "der Mietvertrag", ru: "lease", emoji: "📄" },
    { de: "die Kaltmiete", ru: "rent without utilities", emoji: "❄️" },
    { de: "die Warmmiete", ru: "rent with heating and utilities", emoji: "🔥" },
    { de: "die Nebenkosten", ru: "utilities", emoji: "🧾" },
    { de: "die Kaution", ru: "deposit", emoji: "💰" },
    { de: "die Besichtigung", ru: "viewing (of an apartment)", emoji: "👀" },
    { de: "das Einzugsdatum", ru: "move-in date", emoji: "📅" },
    { de: "die Kündigungsfrist", ru: "notice period", emoji: "⏳" },
    { de: "die Wohnfläche", ru: "living space", emoji: "📏" },
    { de: "möbliert", ru: "furnished", emoji: "🛋️" },
    { de: "renoviert", ru: "renovated", emoji: "✨" },
    { de: "der Aufzug", ru: "elevator", emoji: "🛗" },
    { de: "das Haustier", ru: "pet", emoji: "🐕" },
    { de: "die Einbauküche", ru: "fitted kitchen", emoji: "🍳" },
    { de: "das Erdgeschoss", ru: "ground floor (in the US: first floor)", emoji: "🧱" },
    { de: "die Schufa-Auskunft", ru: "credit report", emoji: "📈" },
    { de: "der Stellplatz", ru: "parking space", emoji: "🅿️" },
    { de: "die Hausordnung", ru: "house rules", emoji: "📜" }
  ];
  var phrases = [
    { de: "Ich interessiere mich für die Wohnung.", ru: "I'm interested in the apartment." },
    { de: "Ist die Wohnung noch frei?", ru: "Is the apartment still available?" },
    { de: "Wann kann ich die Wohnung besichtigen?", ru: "When can I see the apartment?" },
    { de: "Wie hoch ist die Warmmiete?", ru: "How much is the rent with heating and utilities?" },
    { de: "Sind die Nebenkosten in der Miete enthalten?", ru: "Are utilities included in the rent?" },
    { de: "Wie viele Monatsmieten beträgt die Kaution?", ru: "How many months' rent is the deposit?" },
    { de: "Gibt es einen Aufzug im Haus?", ru: "Is there an elevator in the building?" },
    { de: "Sind Haustiere in der Wohnung erlaubt?", ru: "Are pets allowed in the apartment?" },
    { de: "Ist ein Stellplatz für das Auto vorhanden?", ru: "Is there a parking space for the car?" },
    { de: "Wann ist das frühestmögliche Einzugsdatum?", ru: "What's the earliest possible move-in date?" },
    { de: "Benötigen Sie eine Schufa-Auskunft?", ru: "Do you need a Schufa credit report?" },
    { de: "Wie groß ist die Wohnfläche insgesamt?", ru: "How big is the living space in total?" },
    { de: "Die Wohnung liegt im zweiten Stock.", ru: "The apartment is on the second floor (in the US: third)." },
    { de: "Gibt es einen Keller oder Abstellraum?", ru: "Is there a basement or a storage room?" },
    { de: "Die Küche ist bereits eingebaut.", ru: "The kitchen is already installed." },
    { de: "Ich möchte den Mietvertrag unterschreiben.", ru: "I'd like to sign the lease." },
    { de: "Wie lange ist die Kündigungsfrist?", ru: "How long is the notice period?" },
    { de: "Die Nachbarn sind sehr ruhig.", ru: "The neighbors are very quiet." },
    { de: "Muss ich die Wohnung beim Auszug renovieren?", ru: "Do I have to renovate the apartment when I move out?" },
    { de: "Vielen Dank für die Besichtigung!", ru: "Thank you very much for the viewing!" }
  ];
  var dialogues = [
    {
      title: "The first call (Der Anruf)",
      messages: [
        { role: "Interessent", de: "Guten Tag, ist die Anzeige für die Wohnung noch aktuell?", ru: "Hello, is the ad for the apartment still current?" },
        { role: "Vermieter", de: "Ja, sie ist noch frei. Möchten Sie einen Termin zur Besichtigung?", ru: "Yes, it's still available. Would you like to make an appointment for a viewing?" },
        { role: "Interessent", de: "Sehr gerne. Passt es Ihnen am Mittwoch um 17 Uhr?", ru: "I'd love to. Does Wednesday at 5 p.m. work for you?" },
        { role: "Vermieter", de: "Das passt gut. Ich schicke Ihnen die Adresse per E-Mail.", ru: "That works well. I'll email you the address." }
      ]
    },
    {
      title: "At the viewing (Bei der Besichtigung)",
      messages: [
        { role: "Interessent", de: "Die Wohnung ist sehr hell. Wie hoch sind die Nebenkosten?", ru: "The apartment is very bright. How much are the utilities?" },
        { role: "Vermieter", de: "Die Nebenkosten liegen bei 150 Euro inklusive Heizung.", ru: "Utilities are around 150 euros, including heating." },
        { role: "Interessent", de: "Und wie hoch ist die Kaution?", ru: "And how much is the deposit?" },
        { role: "Vermieter", de: "Die Kaution beträgt drei Kaltmieten.", ru: "The deposit is three months' rent without utilities." }
      ]
    },
    {
      title: "Signing the lease (Vertragsunterzeichnung)",
      messages: [
        { role: "Vermieter", de: "Ich habe mich für Sie entschieden. Hier ist der Mietvertrag.", ru: "I've decided on you. Here's the lease." },
        { role: "Mieter", de: "Vielen Dank! Wann kann ich die Schlüssel bekommen?", ru: "Thank you so much! When can I get the keys?" },
        { role: "Vermieter", de: "Sobald die erste Miete und die Kaution überwiesen sind.", ru: "As soon as the first month's rent and the deposit have been transferred." },
        { role: "Mieter", de: "Ich werde das Geld sofort überweisen.", ru: "I'll transfer the money right away." }
      ]
    }
  ];
  var sprachMix = [
    "Yesterday I found a great Anzeige for a place to live. I really liked this Wohnung because it's bright and spacious. I called right away to set up a Termin for the viewing.",
    "When I got there, I was met by the Vermieter. The first thing I asked was: 'Wie hoch ist die Warmmiete?'. It turned out that the Nebenkosten were already included in the price. The place was completely renoviert and even had a modern Einbauküche.",
    "For the paperwork I needed a Schufa-Auskunft and proof of income. The owner said that the Kaution was two months' rent. In the end we signed the Mietvertrag, and now I'm the official Mieter of this cozy apartment!"
  ];
  var questions = [
    { q: "What's the deposit for an apartment called?", options: ["Die Miete", "Die Kaution", "Der Vertrag", "Die Küche"], correct: 1 },
    { q: "What is 'Warmmiete'?", options: ["Rent without heating", "A renovation fee", "Rent including heating", "A housing tax"], correct: 2 },
    { q: "Who is a 'Vermieter'?", options: ["Someone who pays rent", "Someone who rents out a home", "A neighbor", "A real estate agent"], correct: 1 },
    { q: "Pick the right translation: 'Is the apartment still available?'", options: ["Ist die Wohnung besetzt?", "Ist die Wohnung teuer?", "Ist die Wohnung noch frei?", "Wo ist die Wohnung?"], correct: 2 },
    { q: "What does 'möbliert' mean?", options: ["Freshly renovated", "With furniture", "With an elevator", "With a balcony"], correct: 1 },
    { q: "How do you say 'I'd like to sign the contract'?", options: ["Ich möchte den Vertrag lesen", "Ich möchte den Vertrag unterschreiben", "Ich möchte den Vertrag kündigen", "Ich brauche keinen Vertrag"], correct: 1 }
  ];
  var challengeSentences = [
    { full: "Ist die Wohnung noch frei", pieces: ["Ist", "die", "Wohnung", "noch", "frei"] },
    { full: "Wie hoch ist die Kaution", pieces: ["Wie", "hoch", "ist", "die", "Kaution"] },
    { full: "Ich möchte den Mietvertrag unterschreiben", pieces: ["Ich", "möchte", "den", "Mietvertrag", "unterschreiben"] }
  ];
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 32 + pcmData.length * 2, true);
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
    view.setUint32(40, pcmData.length * 2, true);
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(44 + i * 2, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("Hero");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isLoadingImage, setIsLoadingImage] = (0, import_react4.useState)(false);
    const [quizStep, setQuizStep] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [quizFinished, setQuizFinished] = (0, import_react4.useState)(false);
    const [challengeIdx, setChallengeIdx] = (0, import_react4.useState)(0);
    const [currentBuild, setCurrentBuild] = (0, import_react4.useState)([]);
    const [availableTiles, setAvailableTiles] = (0, import_react4.useState)([]);
    const [ttsLoading, setTtsLoading] = (0, import_react4.useState)(null);
    const playTTS = async (text, id) => {
      if (ttsLoading) return;
      setTtsLoading(id);
      const fetchTTS = async (retryCount = 0) => {
        try {
          const response = await fetch(`${API_URL_TTS}?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Say naturally in German: ${text}` }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
                }
              },
              model: "gemini-2.5-flash-preview-tts"
            })
          });
          if (!response.ok) throw new Error("TTS Request Failed");
          const result = await response.json();
          const base64Audio = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
          if (base64Audio) {
            const binaryString = atob(base64Audio);
            const pcmData = new Int16Array(binaryString.length / 2);
            for (let i = 0; i < pcmData.length; i++) {
              pcmData[i] = binaryString.charCodeAt(i * 2) | binaryString.charCodeAt(i * 2 + 1) << 8;
            }
            const wavBlob = pcmToWav(pcmData, 24e3);
            const audioUrl = URL.createObjectURL(wavBlob);
            const audio = new Audio(audioUrl);
            audio.play();
            audio.onended = () => {
              setTtsLoading(null);
              URL.revokeObjectURL(audioUrl);
            };
          } else {
            throw new Error("No audio data");
          }
        } catch (error) {
          if (retryCount < 5) {
            const delay = Math.pow(2, retryCount) * 1e3;
            setTimeout(() => fetchTTS(retryCount + 1), delay);
          } else {
            setTtsLoading(null);
            console.error("TTS failed after retries", error);
          }
        }
      };
      fetchTTS();
    };
    const generateHero = (0, import_react4.useCallback)(async () => {
      setIsLoadingImage(true);
      try {
        const response = await fetch(`${API_URL_IMAGEN}?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            instances: { prompt: "A cozy modern German apartment interior with large windows, bright sunlight, stylized 3D Pixar Surrealism style, soft textures, warm welcoming atmosphere, Apple-like minimalism." },
            parameters: { sampleCount: 1 }
          })
        });
        const result = await response.json();
        if (result.predictions?.[0]?.bytesBase64Encoded) {
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        }
      } catch (err) {
        console.error("Image generation failed", err);
      } finally {
        setIsLoadingImage(false);
      }
    }, []);
    (0, import_react4.useEffect)(() => {
      generateHero();
    }, [generateHero]);
    (0, import_react4.useEffect)(() => {
      if (activeTab === "Challenge") {
        const pieces = [...challengeSentences[challengeIdx].pieces].sort(() => Math.random() - 0.5);
        setAvailableTiles(pieces);
        setCurrentBuild([]);
      }
    }, [activeTab, challengeIdx]);
    const handleTileClick = (tile, index) => {
      setCurrentBuild([...currentBuild, tile]);
      setAvailableTiles(availableTiles.filter((_, i) => i !== index));
    };
    const resetChallenge = () => {
      setAvailableTiles([...challengeSentences[challengeIdx].pieces].sort(() => Math.random() - 0.5));
      setCurrentBuild([]);
    };
    const renderHero = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-1000", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full max-w-5xl aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl bg-gray-100 flex items-center justify-center", children: [
        isLoadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 font-medium tracking-tight", children: "Loading…" })
        ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Apartment", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-gray-300", children: "The picture couldn't be loaded" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white max-w-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-6xl font-extrabold mb-4 tracking-tight", children: "Mit dem Vermieter" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-light opacity-90 leading-relaxed", children: "Finding a home and talking to the owner: German for real life." })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl", children: [
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, {}), title: "Vocabulary", desc: "All the terms from Kaution to Schufa" },
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {}), title: "Dialogues", desc: "From the first call to signing the lease" },
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {}), title: "Interactive", desc: "Practice the phrases in a game" }
      ].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-start space-x-5 hover:translate-y-[-4px] transition-all", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-50 p-4 rounded-2xl text-blue-600", children: item.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-gray-900 text-lg mb-1", children: item.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 leading-snug", children: item.desc })
        ] })
      ] }, idx)) })
    ] });
    const renderVocabulary = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 animate-in slide-in-from-bottom-6 duration-700", children: vocabulary.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col items-center text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300", children: item.emoji }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-gray-900 text-lg mb-1", children: item.de }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-400 text-sm mb-5 font-medium", children: item.ru }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => playTTS(item.de, `voc-${i}`),
          className: `mt-auto p-3 rounded-full transition-all ${ttsLoading === `voc-${i}` ? "bg-blue-100 text-blue-600 animate-pulse" : "bg-gray-50 text-gray-400 hover:bg-blue-600 hover:text-white hover:shadow-lg"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
        }
      )
    ] }, i)) });
    const renderPhrases = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto space-y-4 animate-in fade-in duration-700", children: phrases.map((phrase, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[24px] flex items-center justify-between border border-gray-100 hover:border-blue-200 transition-all group cursor-default shadow-sm hover:shadow-md", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 pr-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-gray-900 text-xl mb-1 group-hover:text-blue-600 transition-colors", children: phrase.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 font-medium", children: phrase.ru })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => playTTS(phrase.de, `phrase-${i}`),
          className: `p-4 rounded-2xl transition-all ${ttsLoading === `phrase-${i}` ? "bg-blue-600 text-white scale-95 shadow-lg shadow-blue-200" : "bg-blue-50 text-blue-600 hover:bg-blue-100 active:scale-95"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 28 })
        }
      )
    ] }, i)) });
    const renderDialogues = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto space-y-16 pb-20", children: dialogues.map((dialogue, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-2 bg-blue-600 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-extrabold text-gray-900 tracking-tight", children: dialogue.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialogue.messages.map((msg, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "Interessent" || msg.role === "Mieter" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] p-6 rounded-[32px] shadow-sm ${msg.role === "Interessent" || msg.role === "Mieter" ? "bg-blue-600 text-white rounded-tr-none" : "bg-white border border-gray-100 rounded-tl-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-[11px] font-black uppercase tracking-widest ${msg.role === "Interessent" || msg.role === "Mieter" ? "text-blue-200" : "text-gray-400"}`, children: msg.role }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playTTS(msg.de, `dlg-${i}-${j}`),
              className: `ml-6 p-2 rounded-full transition-colors ${msg.role === "Interessent" || msg.role === "Mieter" ? "hover:bg-blue-500 text-blue-200 hover:text-white" : "hover:bg-gray-100 text-gray-300 hover:text-blue-500"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl font-bold leading-tight mb-2", children: msg.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm font-medium opacity-80 ${msg.role === "Interessent" || msg.role === "Mieter" ? "text-blue-50" : "text-gray-500"}`, children: msg.ru })
      ] }) }, j)) })
    ] }, i)) });
    const renderMix = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto bg-white p-12 rounded-[40px] shadow-xl border border-gray-100 space-y-10 animate-in zoom-in-95 duration-500 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-8 text-blue-50 opacity-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 120 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4 text-blue-600", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 36, className: "animate-bounce" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black tracking-tight", children: "Sprachmix" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 text-2xl leading-relaxed text-gray-800 font-medium", children: sprachMix.map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "relative z-10", children: para.split(" ").map((word, j) => {
        const cleaned = word.replace(/[.,!?]/, "");
        const isGerman = vocabulary.some((v) => cleaned.includes(v.de)) || /^(Anzeige|Wohnung|Termin|Vermieter|Warmmiete|Nebenkosten|Einbauk|Schufa|Kaution|Mietvertrag|Mieter)/.test(word);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: isGerman ? "font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-lg mx-0.5" : "", children: [
          word,
          " "
        ] }, j);
      }) }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 bg-[#F5F5F7] rounded-3xl flex items-start space-x-4 border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-2 rounded-xl shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-500", size: 24 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-600 font-medium leading-relaxed", children: "This method lets your brain pick up the context in a language you know and slowly “get used to” the German. The key German terms are in blue." })
      ] })
    ] });
    const renderTest = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto", children: !quizFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-12 rounded-[40px] shadow-2xl border border-gray-50 flex flex-col items-stretch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end mb-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full", children: [
            "Frage ",
            quizStep + 1,
            " / ",
            questions.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-3xl font-black text-gray-200", children: [
            Math.round(quizStep / questions.length * 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-4 bg-gray-100 rounded-full overflow-hidden p-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "h-full bg-blue-500 rounded-full transition-all duration-700 ease-out shadow-sm",
            style: { width: `${quizStep / questions.length * 100}%` }
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-extrabold text-gray-900 mb-10 leading-tight", children: questions[quizStep].q }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-4", children: questions[quizStep].options.map((option, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => {
            if (idx === questions[quizStep].correct) setScore(score + 1);
            if (quizStep + 1 < questions.length) {
              setQuizStep(quizStep + 1);
            } else {
              setQuizFinished(true);
            }
          },
          className: "w-full text-left p-6 rounded-3xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all group flex items-center justify-between shadow-sm hover:shadow-md",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold text-gray-700 group-hover:text-blue-700", children: option }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-gray-50 group-hover:bg-blue-500 group-hover:text-white flex items-center justify-center transition-all", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 24 }) })
          ]
        },
        idx
      )) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-16 rounded-[48px] shadow-2xl text-center flex flex-col items-center border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-32 h-32 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 64 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-5xl font-black text-gray-900 mb-4 tracking-tight", children: "Hervorragend!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-gray-400 font-medium mb-12", children: [
        "Your score: ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600", children: [
          score,
          " of ",
          questions.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => {
            setQuizStep(0);
            setScore(0);
            setQuizFinished(false);
          },
          className: "px-12 py-5 bg-blue-600 text-white rounded-full font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:scale-105 active:scale-95",
          children: "Try again"
        }
      )
    ] }) });
    const renderChallenge = () => {
      const isCorrect = currentBuild.join(" ") === challengeSentences[challengeIdx].full;
      const isComplete = currentBuild.length === challengeSentences[challengeIdx].pieces.length;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-black text-gray-900 tracking-tight", children: "Satzbau-Herausforderung" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-gray-400 font-medium", children: "Build the sentence from the word tiles" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-12 rounded-[40px] min-h-[180px] border-4 border-dotted border-gray-100 flex flex-wrap gap-4 items-center justify-center relative shadow-inner", children: [
          currentBuild.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-200 font-black text-2xl uppercase tracking-widest", children: "Warten auf Wörter..." }),
          currentBuild.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-7 py-4 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-lg animate-in zoom-in-75", children: word }, i)),
          isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute -top-6 px-10 py-3 rounded-full font-black text-white shadow-xl transform animate-bounce ${isCorrect ? "bg-green-500" : "bg-red-500"}`, children: isCorrect ? "SUPER!" : "PROBIER NOCHMAL" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-4 justify-center", children: availableTiles.map((tile, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleTileClick(tile, i),
            disabled: isComplete,
            className: "px-8 py-4 bg-white text-gray-800 rounded-2xl font-bold text-lg border-2 border-gray-100 hover:border-blue-400 hover:shadow-xl transition-all active:scale-90 disabled:opacity-50",
            children: tile
          },
          i
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center items-center space-x-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: resetChallenge, className: "flex items-center space-x-3 text-gray-400 hover:text-red-500 font-black uppercase tracking-widest transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 24 }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })
          ] }),
          isCorrect && challengeIdx < challengeSentences.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setChallengeIdx(challengeIdx + 1),
              className: "flex items-center space-x-3 bg-green-500 text-white px-10 py-4 rounded-full font-black text-lg shadow-xl hover:bg-green-600 transition-all hover:scale-105 active:scale-95",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weiter" }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 24 })
              ]
            }
          )
        ] })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-700 antialiased", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-7xl mx-auto px-8 h-24 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4 cursor-pointer group", onClick: () => setActiveTab("Hero"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-14 h-14 bg-blue-600 rounded-[18px] flex items-center justify-center text-white shadow-xl shadow-blue-100 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 32 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl font-black tracking-tighter leading-none", children: "Stellas Deutsch" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-blue-500 uppercase tracking-widest", children: "Immobilien-Spezial" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "hidden lg:flex items-center bg-gray-100/40 p-1.5 rounded-3xl border border-gray-100", children: ["Words", "Phrases", "Dialogues", "Mix", "Quiz", "Challenge"].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab(tab),
            className: `px-7 py-2.5 rounded-2xl text-sm font-black transition-all ${activeTab === tab ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-900"}`,
            children: tab
          },
          tab
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center space-x-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 24 }) }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-7xl mx-auto px-8 py-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-12", children: activeTab !== "Hero" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2 text-sm font-bold text-gray-400 uppercase tracking-widest mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lektion" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeTab })
        ] }) }),
        activeTab === "Hero" && renderHero(),
        activeTab === "Words" && renderVocabulary(),
        activeTab === "Phrases" && renderPhrases(),
        activeTab === "Dialogues" && renderDialogues(),
        activeTab === "Mix" && renderMix(),
        activeTab === "Quiz" && renderTest(),
        activeTab === "Challenge" && renderChallenge()
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "lg:hidden fixed bottom-8 left-8 right-8 bg-white/80 backdrop-blur-2xl border border-gray-100 rounded-[40px] shadow-2xl px-6 py-4 flex justify-around items-center z-50", children: [
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 24 }), name: "Words" },
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { size: 24 }), name: "Phrases" },
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 24 }), name: "Dialogues" },
        { icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 24 }), name: "Quiz" }
      ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveTab(item.name),
          className: `p-4 rounded-2xl transition-all ${activeTab === item.name ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "text-gray-300"}`,
          children: item.icon
        },
        item.name
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed -bottom-48 -left-48 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[160px] pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed -top-48 -right-48 w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-[160px] pointer-events-none" })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
