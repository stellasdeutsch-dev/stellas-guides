/* at-the-post-office */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData3 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData3.node;
  var CircleCheck = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData4 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData4.node;
  var CircleExclamationPoint = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData5 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData5.node;
  var Info = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Layers = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mail.mjs
  var __iconData7 = {
    name: "mail",
    size: 24,
    node: [
      ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
      ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
    ]
  };
  __iconData7.node;
  var Mail = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MessageSquare = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/puzzle.mjs
  var __iconData9 = {
    name: "puzzle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
          key: "w46dr5"
        }
      ]
    ]
  };
  __iconData9.node;
  var Puzzle = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData10 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData10.node;
  var RefreshCw = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData11 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData11.node;
  var User = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Volume2 = createLucideIcon(__iconData12);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, retries = 5, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, backoff));
        return fetchWithRetry(url, options, retries - 1, backoff * 2);
      }
      throw error;
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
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
  var vocabularyGroups = [
    {
      title: "Предметы и Почта",
      items: [
        { de: "die Briefmarke", tr: "дИ брИф-мАркэ", ru: "почтовая марка" },
        { de: "das Paket", tr: "дас па-кЕт", ru: "посылка" },
        { de: "der Briefumschlag", tr: "дэр брИф-ум-шлАк", ru: "конверт" },
        { de: "das Päckchen", tr: "дас пЭк-хьэн", ru: "бандероль / малая посылка" },
        { de: "die Postkarte", tr: "дИ пОст-кАр-тэ", ru: "открытка" },
        { de: "der Paketschein", tr: "дэр па-кЕт-шайн", ru: "бланк для посылки" },
        { de: "die Sendungsnummer", tr: "дИ зЭн-дунгс-ну-мэр", ru: "номер отслеживания" }
      ]
    },
    {
      title: "Действия",
      items: [
        { de: "verschicken", tr: "фэр-шИ-кэн", ru: "отправлять" },
        { de: "wiegen", tr: "вИ-гэн", ru: "взвешивать" },
        { de: "ausfüllen", tr: "Аус-фю-лэн", ru: "заполнять (бланк)" },
        { de: "unterschreiben", tr: "ун-тэр-шрАй-бэн", ru: "подписывать" },
        { de: "abholen", tr: "Ап-хО-лэн", ru: "забирать (посылку)" },
        { de: "kleben", tr: "клЕ-бэн", ru: "клеить" },
        { de: "bezahlen", tr: "бэ-цА-лэн", ru: "оплачивать" }
      ]
    },
    {
      title: "Люди и Локации",
      items: [
        { de: "der Absender", tr: "дэр Ап-зэндэр", ru: "отправитель" },
        { de: "der Empfänger", tr: "дэр эмп-фЭнгэр", ru: "получатель" },
        { de: "der Schalter", tr: "дэр шАль-тэр", ru: "окошко / стойка" },
        { de: "die Postleitzahl", tr: "дИ пост-лайт-цАль", ru: "почтовый индекс" },
        { de: "der Postbote", tr: "дэр пОст-бО-тэ", ru: "почтальон" },
        { de: "die Filiale", tr: "дИ фи-ли-А-лэ", ru: "отделение / филиал" }
      ]
    }
  ];
  var phraseGroups = [
    {
      title: "Отправка и Услуги",
      items: [
        { de: "Ich möchte dieses Paket verschicken.", tr: "ихь мЁхь-тэ дИ-зэс па-кЕт фэр-шИ-кэн", ru: "Я хотел бы отправить эту посылку." },
        { de: "Was kostet der Versand nach Japan?", tr: "вас кОс-тэт дэр фэр-зАнд нАх Я-пан", ru: "Сколько стоит пересылка в Японию?" },
        { de: "Ist das Paket versichert?", tr: "ист дас па-кЕт фэр-зИ-хэрт", ru: "Посылка застрахована?" },
        { de: "Ich möchte das per Einschreiben schicken.", tr: "ихь мЁхь-тэ дас пэр Айн-шрай-бэн шИ-кэн", ru: "Я хочу отправить это заказным письмом." }
      ]
    },
    {
      title: "Проблемы и Вопросы",
      items: [
        { de: "Wo finde ich meine Sendungsnummer?", tr: "вО фИн-дэ ихь мАй-нэ зЭн-дунгс-ну-мэр", ru: "Где мне найти мой трек-номер?" },
        { de: "Mein Paket ist beschädigt angekommen.", tr: "майн па-кЕт ист бэ-шЕ-дикт Ан-гэ-ко-мэн", ru: "Моя посылка пришла поврежденной." },
        { de: "Kann ich mit Karte bezahlen?", tr: "кан ихь мит кАр-тэ бэ-цА-лэн", ru: "Могу я оплатить картой?" },
        { de: "Haben Sie einen Stift für mich?", tr: "хА-бэн зИ айнэн штИфт фюр михь", ru: "У вас есть ручка для меня?" }
      ]
    }
  ];
  var dialogs = [
    {
      title: "Базовый: Марки и Открытки",
      items: [
        { sp: "Kunde", de: "Guten Tag! Ich hätte gerne fünf Briefmarken für Postkarten.", ru: "Добрый день! Я бы хотел пять марок для открыток." },
        { sp: "Mitarbeiter", de: "Gerne. Gehen die Karten ins Ausland oder innerhalb Deutschlands?", ru: "С удовольствием. Открытки идут за границу или по Германии?" },
        { sp: "Kunde", de: "Drei nach Deutschland und zwei nach Österreich.", ru: "Три по Германии и две в Австрию." },
        { sp: "Mitarbeiter", de: "Alles klar. Das macht insgesamt 4 Euro 10.", ru: "Все ясно. С вас в общей сложности 4 евро 10." },
        { sp: "Kunde", de: "Hier sind 5 Euro. Stimmt so.", ru: "Вот 5 евро. Сдачи не нужно." }
      ]
    },
    {
      title: "Стандарт: Посылка за границу",
      items: [
        { sp: "Kunde", de: "Hallo! Ich möchte dieses Päckchen in die USA schicken.", ru: "Здравствуйте! Я хочу отправить эту бандероль в США." },
        { sp: "Mitarbeiter", de: "Guten Tag. Haben Sie die Zollerklärung schon ausgefüllt?", ru: "Добрый день. Вы уже заполнили таможенную декларацию?" },
        { sp: "Kunde", de: "Nein, noch nicht. Brauche ich das für die USA?", ru: "Нет, еще нет. Мне это нужно для США?" },
        { sp: "Mitarbeiter", de: "Ja, zwingend. Hier ist das Formular CN22. Bitte kleben Sie es auf die Seite.", ru: "Да, обязательно. Вот форма CN22. Пожалуйста, приклейте её сбоку." },
        { sp: "Kunde", de: "Danke. Und wie lange dauert der Versand ungefähr?", ru: "Спасибо. И сколько примерно длится пересылка?" },
        { sp: "Mitarbeiter", de: "Per Luftpost etwa 7 bis 10 Werktage. Auf dem Seeweg dauert es bis zu vier Wochen.", ru: "Авиапочтой около 7-10 рабочих дней. Морем – до четырех недель." }
      ]
    },
    {
      title: "Сложный: Розыск и страховка",
      items: [
        { sp: "Kunde", de: "Guten Tag. Ich erwarte ein Paket, aber es ist seit einer Woche überfällig.", ru: "Добрый день. Я жду посылку, но она задерживается уже на неделю." },
        { sp: "Mitarbeiter", de: "Haben Sie die Sendungsnummer dabei? Ich kann im System nachsehen.", ru: "У вас есть номер отслеживания? Я могу посмотреть в системе." },
        { sp: "Kunde", de: "Ja, hier: DE-123-456. Es sollte ein versichertes Paket sein.", ru: "Да, вот: DE-123-456. Это должна быть застрахованная посылка." },
        { sp: "Mitarbeiter", de: "Ich sehe es. Es wird derzeit im Paketzentrum in Leipzig geprüft.", ru: "Вижу. В данный момент она проверяется в сортировочном центре в Лейпциге." },
        { sp: "Kunde", de: "Gibt es ein Problem? Der Inhalt ist sehr wertvoll.", ru: "Есть какая-то проблема? Содержимое очень ценное." },
        { sp: "Mitarbeiter", de: "Keine Sorge. Wenn es verloren geht, ist es bis 500 Euro versichert. Wir können einen Nachforschungsauftrag stellen, falls es morgen nicht kommt.", ru: "Не беспокойтесь. Если она потеряется, она застрахована до 500 евро. Мы можем подать запрос на розыск, если она не придет завтра." }
      ]
    }
  ];
  var constructorSentences = [
    { german: ["Ich", "möchte", "ein", "Paket", "verschicken"], russian: "Я хотел бы отправить посылку" },
    { german: ["Wo", "ist", "der", "nächste", "Schalter"], russian: "Где ближайшее окошко?" },
    { german: ["Bitte", "füllen", "Sie", "das", "Formular", "aus"], russian: "Пожалуйста, заполните этот бланк" },
    { german: ["Das", "Paket", "wiegt", "zwei", "Kilo"], russian: "Посылка весит два килограмма" },
    { german: ["Haben", "Sie", "die", "Quittung", "dabei"], russian: "У вас с собой квитанция?" }
  ];
  var quizQuestions = [
    {
      q: "Как по-немецки 'почтовый индекс'?",
      a: ["Die Hausnummer", "Die Postleitzahl", "Die Quittung", "Der Schalter"],
      correct: 1,
      explanation: "Postleitzahl (PLZ) состоит из слов Post (почта), leiten (направлять) и Zahl (число)."
    },
    {
      q: "Какой глагол означает 'взвешивать'?",
      a: ["Kleben", "Wiegen", "Suchen", "Warten"],
      correct: 1,
      explanation: "Глагол 'wiegen' используется для определения веса посылки на весах (die Waage)."
    },
    {
      q: "Где мы пишем адрес получателя?",
      a: ["Unter dem Absender", "Bei dem Empfänger", "In der Quittung"],
      correct: 1,
      explanation: "Empfänger – это тот, кто получает (empfangen) посылку."
    },
    {
      q: "Выберите правильный перевод: 'Ich möchte ein Einschreiben schicken.'",
      a: ["Я хочу отправить посылку.", "Я хочу отправить заказное письмо.", "Я хочу купить марку."],
      correct: 1,
      explanation: "Einschreiben – это тип отправления, при котором получение подтверждается подписью."
    },
    {
      q: "Что нужно сделать с бланком (das Formular)?",
      a: ["Unterschreiben", "Ausfüllen", "Beide Antworten sind richtig"],
      correct: 2,
      explanation: "Бланк нужно и заполнить (ausfüllen), и подписать (unterschreiben)."
    },
    {
      q: "Как спросить 'Сколько стоит пересылка?'",
      a: ["Wie viel kostet der Versand?", "Haben Sie Post?", "Wo ist mein Paket?"],
      correct: 0,
      explanation: "Versand – это процесс отправки/доставки. Глагол 'kosten' требует винительного падежа."
    }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(null);
    const [quizState, setQuizState] = (0, import_react4.useState)({ index: 0, score: 0, finished: false, selected: null });
    const [gameState, setGameState] = (0, import_react4.useState)({
      sentenceIndex: 0,
      shuffledWords: [],
      selectedWords: [],
      isCorrect: null,
      completed: false
    });
    (0, import_react4.useEffect)(() => {
      generateHeroImage();
      initGame(0);
    }, []);
    const generateHeroImage = async () => {
      setLoading(true);
      try {
        const prompt = "A high-end Pixar-style post office interior, bright colors, friendly characters, glowing parcels flying through the air, masterpiece, volumetric light";
        const result = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
          method: "POST",
          body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } })
        });
        if (result.predictions?.[0]?.bytesBase64Encoded) {
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    const playTTS = async (text, id) => {
      if (isPlaying) return;
      setIsPlaying(id);
      try {
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        });
        const base64Audio = response.candidates[0].content.parts[0].inlineData.data;
        const sampleRate = parseInt(response.candidates[0].content.parts[0].inlineData.mimeType.match(/rate=(\d+)/)?.[1] || "24000");
        const binaryString = atob(base64Audio);
        const pcmData = new Int16Array(binaryString.length / 2);
        for (let i = 0; i < pcmData.length; i++) pcmData[i] = binaryString.charCodeAt(i * 2) | binaryString.charCodeAt(i * 2 + 1) << 8;
        const audio = new Audio(URL.createObjectURL(pcmToWav(pcmData, sampleRate)));
        audio.onended = () => setIsPlaying(null);
        await audio.play();
      } catch (e) {
        console.error(e);
        setIsPlaying(null);
      }
    };
    const initGame = (index) => {
      const original = constructorSentences[index].german;
      const shuffled = [...original].sort(() => Math.random() - 0.5);
      setGameState({
        sentenceIndex: index,
        shuffledWords: shuffled,
        selectedWords: [],
        isCorrect: null,
        completed: false
      });
    };
    const selectWord = (word, index) => {
      if (gameState.isCorrect === true) return;
      setGameState((prev) => ({
        ...prev,
        selectedWords: [...prev.selectedWords, { word, originalIndex: index }],
        shuffledWords: prev.shuffledWords.filter((_, i) => i !== index),
        isCorrect: null
      }));
    };
    const deselectWord = (item, index) => {
      if (gameState.isCorrect === true) return;
      setGameState((prev) => ({
        ...prev,
        selectedWords: prev.selectedWords.filter((_, i) => i !== index),
        shuffledWords: [...prev.shuffledWords, item.word],
        isCorrect: null
      }));
    };
    const checkSentence = () => {
      const current = gameState.selectedWords.map((sw) => sw.word).join(" ");
      const target = constructorSentences[gameState.sentenceIndex].german.join(" ");
      const isCorrect = current === target;
      setGameState((prev) => ({ ...prev, isCorrect }));
      if (isCorrect) {
        playTTS(target, "game-win");
      }
    };
    const nextSentence = () => {
      const nextIdx = (gameState.sentenceIndex + 1) % constructorSentences.length;
      initGame(nextIdx);
    };
    const TabButton = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => setActiveTab(id),
        className: `flex flex-col items-center gap-1 px-4 py-3 rounded-2xl transition-all duration-300 ${activeTab === id ? "bg-blue-600 text-white shadow-xl scale-105" : "text-slate-500 hover:bg-slate-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 22 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-semibold", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-72 w-full overflow-hidden", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, className: "w-full h-full object-cover", alt: "Hero" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-slate-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "text-slate-400", size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-widest font-bold mb-3 inline-block", children: "Deutsch Lernen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold text-white mb-2", children: "In der Post" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-200 text-lg opacity-90", children: "Ваш интерактивный гид по почте Германии" })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto -mt-10 relative z-10 px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "bg-white/80 backdrop-blur-2xl border border-white/50 p-2 rounded-[32px] shadow-2xl flex justify-between mb-8 sticky top-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "vocabulary", icon: BookOpen, label: "Слова" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "dialogs", icon: User, label: "Диалоги" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "game", icon: Puzzle, label: "Игра" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "quiz", icon: CircleCheck, label: "Тест" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            vocabularyGroups.map((group, gi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-sm border border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-lg font-bold mb-4 flex items-center gap-2 text-slate-400 uppercase tracking-tighter", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 18 }),
                " ",
                group.title
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: group.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  onClick: () => playTTS(item.de, `v-${gi}-${i}`),
                  className: "group flex items-center justify-between p-3 rounded-2xl hover:bg-blue-50 cursor-pointer transition-all border border-transparent hover:border-blue-100",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-slate-800", children: item.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-[11px] text-blue-500 font-mono tracking-tighter", children: [
                        "[",
                        item.tr,
                        "]"
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: item.ru })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18, className: isPlaying === `v-${gi}-${i}` ? "text-blue-600 animate-pulse" : "text-slate-300 group-hover:text-blue-400" })
                  ]
                },
                i
              )) })
            ] }, gi)),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "md:col-span-2 space-y-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold px-2", children: "Полезные фразы по категориям" }),
              phraseGroups.map((group, gi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-sm border border-slate-100", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-blue-600 font-bold mb-4 flex items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 18 }),
                  " ",
                  group.title
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: group.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    onClick: () => playTTS(item.de, `p-${gi}-${i}`),
                    className: "p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:shadow-md transition-all group flex justify-between items-start",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-slate-800 leading-tight mb-1", children: item.de }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-[10px] text-blue-400 mb-1 italic", children: [
                          "[",
                          item.tr,
                          "]"
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500", children: item.ru })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: isPlaying === `p-${gi}-${i}` ? "text-blue-600 animate-pulse" : "text-slate-300" })
                    ]
                  },
                  i
                )) })
              ] }, gi))
            ] })
          ] }) }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: dialogs.map((dialog, di) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[40px] shadow-lg border border-slate-50", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: dialog.title })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialog.items.map((item, ii) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${ii % 2 === 0 ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] p-5 rounded-3xl ${ii % 2 === 0 ? "bg-slate-100 rounded-bl-none text-slate-800" : "bg-blue-600 text-white rounded-br-none shadow-blue-200 shadow-xl"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2 gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-black uppercase tracking-widest opacity-60", children: item.sp }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playTTS(item.de, `d-${di}-${ii}`),
                    className: `p-1.5 rounded-full transition-colors ${ii % 2 === 0 ? "hover:bg-slate-200" : "hover:bg-blue-500"}`,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: isPlaying === `d-${di}-${ii}` ? "animate-pulse" : "" })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium leading-tight mb-2", children: item.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-[1px] w-full mb-2 ${ii % 2 === 0 ? "bg-slate-200" : "bg-blue-400/50"}` }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm italic ${ii % 2 === 0 ? "text-slate-500" : "text-blue-100"}`, children: item.ru })
            ] }) }, ii)) })
          ] }, di)) }),
          activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[40px] shadow-2xl border border-slate-50 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block p-4 bg-orange-100 text-orange-600 rounded-3xl mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Puzzle, { size: 40 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2", children: "Post-конструктор" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Соберите правильное предложение, нажимая на слова" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 p-6 bg-blue-50 rounded-3xl border border-blue-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-600 text-sm font-bold uppercase tracking-widest mb-1", children: "Переведите фразу:" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl font-bold text-slate-800", children: [
                "“",
                constructorSentences[gameState.sentenceIndex].russian,
                "”"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `min-h-[120px] p-6 rounded-[32px] border-2 border-dashed mb-6 flex flex-wrap gap-2 justify-center items-center transition-all ${gameState.isCorrect === true ? "bg-green-50 border-green-200" : gameState.isCorrect === false ? "bg-red-50 border-red-200" : "bg-slate-50 border-slate-200"}`, children: [
              gameState.selectedWords.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 italic", children: "Нажимайте на слова ниже..." }),
              gameState.selectedWords.map((sw, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => deselectWord(sw, i),
                  className: "px-4 py-2 bg-white shadow-sm border border-slate-200 rounded-xl hover:bg-red-50 hover:border-red-200 transition-all font-bold text-blue-600",
                  children: sw.word
                },
                i
              ))
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-10", children: gameState.shuffledWords.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => selectWord(word, i),
                className: "px-6 py-3 bg-white shadow-md border border-slate-100 rounded-2xl hover:scale-105 active:scale-95 transition-all font-semibold text-slate-700",
                children: word
              },
              i
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => initGame(gameState.sentenceIndex),
                  className: "flex items-center justify-center gap-2 px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 18 }),
                    " Сбросить"
                  ]
                }
              ),
              gameState.isCorrect === true ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: nextSentence,
                  className: "flex items-center justify-center gap-2 px-12 py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-200 hover:bg-green-700 transition-all scale-110",
                  children: [
                    "Отлично! Следующая ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })
                  ]
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: checkSentence,
                  disabled: gameState.selectedWords.length === 0,
                  className: "flex items-center justify-center gap-2 px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50",
                  children: "Проверить"
                }
              )
            ] }),
            gameState.isCorrect === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-4 text-red-500 font-bold animate-bounce flex items-center justify-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 18 }),
              " Попробуйте другой порядок слов!"
            ] })
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-10 rounded-[40px] shadow-xl border border-slate-50", children: !quizState.finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-black text-blue-600 uppercase tracking-[0.2em]", children: [
                "Вопрос ",
                quizState.index + 1,
                " / ",
                quizQuestions.length
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-40 bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-blue-600 transition-all duration-500", style: { width: `${(quizState.index + 1) / quizQuestions.length * 100}%` } }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-10 text-slate-800 leading-tight", children: quizQuestions[quizState.index].q }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-4", children: quizQuestions[quizState.index].a.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                disabled: quizState.selected !== null,
                onClick: () => setQuizState((prev) => ({ ...prev, selected: i })),
                className: `w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between ${quizState.selected === i ? i === quizQuestions[quizState.index].correct ? "bg-green-50 border-green-500 shadow-lg shadow-green-100" : "bg-red-50 border-red-500 shadow-lg shadow-red-100" : quizState.selected !== null && i === quizQuestions[quizState.index].correct ? "bg-green-50 border-green-500" : "bg-white border-slate-100 hover:border-blue-200 hover:translate-x-1"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-bold", children: opt }),
                  quizState.selected === i && (i === quizQuestions[quizState.index].correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-red-500" }))
                ]
              },
              i
            )) }),
            quizState.selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100 animate-in slide-in-from-top-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-400 text-xs font-black uppercase mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 12 }),
                " Разбор:"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 font-medium leading-relaxed", children: quizQuestions[quizState.index].explanation }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => {
                    const isCorrect = quizState.selected === quizQuestions[quizState.index].correct;
                    if (quizState.index < quizQuestions.length - 1) {
                      setQuizState((prev) => ({ ...prev, index: prev.index + 1, score: isCorrect ? prev.score + 1 : prev.score, selected: null }));
                    } else {
                      setQuizState((prev) => ({ ...prev, finished: true, score: isCorrect ? prev.score + 1 : prev.score }));
                    }
                  },
                  className: "w-full mt-6 py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-xl",
                  children: [
                    "Следующий вопрос ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 })
                  ]
                }
              )
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-28 h-28 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 56 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-black mb-4", children: "Результат!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500 text-xl mb-10", children: [
              "Вы ответили правильно на ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-black text-blue-600", children: quizState.score }),
              " из ",
              quizQuestions.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => setQuizState({ index: 0, score: 0, finished: false, selected: null }),
                className: "px-12 py-5 bg-blue-600 text-white rounded-3xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:scale-105",
                children: "Пройти заново"
              }
            )
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full mt-8 bg-white/60 backdrop-blur-lg border-t border-slate-200 py-4 text-center z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]", children: "Сделано 2025 Stellas Deutsch • In der Post" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
