/* job-search */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData2 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData2.node;
  var Briefcase = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData3 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData3.node;
  var ChevronRight = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData4 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData4.node;
  var CircleCheck = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData5 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData5.node;
  var CircleX = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData6 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData6.node;
  var Info = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData7 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData7.node;
  var Menu = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData9 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData9.node;
  var PanelsTopLeft = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Play = createLucideIcon(__iconData10);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData12 = {
    name: "trophy",
    size: 24,
    node: [
      ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
      ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
      ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
      ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
    ]
  };
  __iconData12.node;
  var Trophy = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Volume2 = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData14 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData14.node;
  var X = createLucideIcon(__iconData14);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithBackoff = async (url, options, retries = 5, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, backoff));
        return fetchWithBackoff(url, options, retries - 1, backoff * 2);
      }
      throw error;
    }
  };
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
  var VOCABULARY = {
    words: [
      { de: "die Bewerbung", tr: "dee buh-VAIR-boong", ru: "job application", category: "Documents" },
      { de: "der Lebenslauf", tr: "dair LAY-bens-lowf", ru: "résumé", category: "Documents" },
      { de: "das Vorstellungsgespräch", tr: "dahs FOR-shtel-oongs-guh-shpraykh", ru: "job interview", category: "Process" },
      { de: "das Gehalt", tr: "dahs guh-HAHLT", ru: "salary", category: "Conditions" },
      { de: "der Arbeitgeber", tr: "dair AR-beyet-gay-bah", ru: "employer", category: "People" },
      { de: "die Stelle", tr: "dee SHTEL-uh", ru: "position / opening", category: "Process" },
      { de: "die Anzeige", tr: "dee AHN-tseye-guh", ru: "job ad", category: "Process" },
      { de: "befristet", tr: "buh-FRIS-tet", ru: "fixed-term", category: "Conditions" },
      { de: "unbefristet", tr: "OON-buh-fris-tet", ru: "permanent", category: "Conditions" },
      { de: "die Probezeit", tr: "dee PROH-buh-tseyet", ru: "probation period", category: "Conditions" },
      { de: "die Kündigung", tr: "dee KÜN-dee-goong", ru: "termination", category: "Process" },
      { de: "die Überstunden", tr: "dee Ü-bah-shtoon-den", ru: "overtime", category: "Conditions" },
      { de: "das Anschreiben", tr: "dahs AHN-shreye-ben", ru: "cover letter", category: "Documents" },
      { de: "die Qualifikation", tr: "dee kvah-lee-fee-kah-tsee-OHN", ru: "qualification", category: "Skills" },
      { de: "die Berufserfahrung", tr: "dee buh-ROOFS-air-fah-roong", ru: "work experience", category: "Skills" },
      { de: "die Kenntnisse", tr: "dee KENT-nis-uh", ru: "knowledge", category: "Skills" },
      { de: "der Vertrag", tr: "dair fair-TRAHK", ru: "contract", category: "Documents" },
      { de: "die Vollzeit", tr: "dee FOL-tseyet", ru: "full-time work", category: "Conditions" },
      { de: "die Teilzeit", tr: "dee TEYEL-tseyet", ru: "part-time work", category: "Conditions" },
      { de: "die Zusage", tr: "dee TSOO-zah-guh", ru: "acceptance", category: "Process" }
    ],
    phrases: [
      { de: "Ich bewerbe mich um diese Stelle.", tr: "ikh buh-VAIR-buh mikh oom DEE-zuh SHTEL-uh", ru: "I'm applying for this position." },
      { de: "Was sind Ihre Gehaltsvorstellungen?", tr: "vahs zint EE-ruh guh-HAHLTS-for-shtel-oong-en", ru: "What are your salary expectations?" },
      { de: "Haben Sie bereits Arbeitserfahrung?", tr: "HAH-ben zee buh-REYETS AR-beyets-air-fah-roong", ru: "Do you already have work experience?" },
      { de: "Ich freue mich auf die Zusammenarbeit.", tr: "ikh FROY-uh mikh owf dee tsoo-ZAHM-en-ar-beyet", ru: "I look forward to working with you." },
      { de: "Ich möchte mein Team unterstützen.", tr: "ikh MÖKH-tuh meyen teem oon-tah-SHTÜT-sen", ru: "I want to support my team." },
      { de: "Wie viele Urlaubstage habe ich?", tr: "vee FEE-luh OOR-lowps-tah-guh HAH-buh ikh", ru: "How many vacation days do I get?" },
      { de: "Kann ich im Home-Office arbeiten?", tr: "kahn ikh im HOHM-of-is AR-beye-ten", ru: "Can I work from home?" },
      { de: "Ich schicke Ihnen meine Unterlagen.", tr: "ikh SHIK-uh EE-nen MEYE-nuh OON-tah-lah-gen", ru: "I'll send you my documents." },
      { de: "Wann kann ich anfangen?", tr: "vahn kahn ikh AHN-fahng-en", ru: "When can I start?" },
      { de: "Sind die Überstunden bezahlt?", tr: "zint dee Ü-bah-shtoon-den buh-TSAHLT", ru: "Is overtime paid?" },
      { de: "Ich habe meinen Lebenslauf beigefügt.", tr: "ikh HAH-buh MEYE-nen LAY-bens-lowf BEYE-guh-fükt", ru: "I've attached my résumé." },
      { de: "Das Gehalt ist verhandelbar.", tr: "dahs guh-HAHLT ist fair-HAHN-del-bar", ru: "The salary is negotiable." },
      { de: "Ich habe eine Einladung bekommen.", tr: "ikh HAH-buh EYE-nuh EYEN-lah-doong buh-KOM-en", ru: "I've received an invitation." },
      { de: "Wir rufen Sie bald zurück.", tr: "veer ROO-fen zee bahlt tsoo-RÜK", ru: "We'll call you back soon." },
      { de: "Gibt es Weiterbildungsmöglichkeiten?", tr: "geept es VEYE-tah-bil-doongs-mök-likh-keye-ten", ru: "Are there any opportunities for further training?" }
    ]
  };
  var SPRACHMIX_STORY = [
    {
      ru: "It all started when I found an interesting",
      de: "Anzeige",
      suffix: "on LinkedIn. My",
      de2: "Bewerbung",
      suffix2: "had been ready for a long time."
    },
    {
      ru: "I updated my",
      de: "Lebenslauf",
      suffix: ", adding all my latest projects. I also wrote a convincing",
      de2: "Anschreiben",
      suffix2: ", to stand out from the competition."
    },
    {
      ru: "A week later I got an invitation to a",
      de: "Vorstellungsgespräch",
      suffix: ". I was very nervous when we talked about the",
      de2: "Gehalt",
      suffix2: "and the working conditions."
    },
    {
      ru: "In the end they offered me an",
      de: "unbefristeter Vertrag",
      suffix: ". Now I have a great",
      de2: "Arbeitgeber",
      suffix2: "and a friendly team in Berlin!"
    }
  ];
  var DIALOGS = [
    {
      title: "A phone call (basic)",
      difficulty: "A2",
      lines: [
        { s: "Bewerber", de: "Guten Tag, ich rufe wegen der Anzeige an. Ist die Stelle noch frei?", ru: "Good morning, I'm calling about the ad. Is the position still open?" },
        { s: "Sekretärin", de: "Ja, die Stelle ist noch vakant. Haben Sie uns Ihre Unterlagen geschickt?", ru: "Yes, the position is still vacant. Have you sent us your documents?" },
        { s: "Bewerber", de: "Noch nicht. Ich schicke meinen Lebenslauf heute per E-Mail.", ru: "Not yet. I'll send my résumé by email today." }
      ]
    },
    {
      title: "At the interview (intermediate)",
      difficulty: "B1",
      lines: [
        { s: "Chef", de: "Warum möchten Sie bei uns arbeiten?", ru: "Why would you like to work for us?" },
        { s: "Bewerber", de: "Ich finde Ihre Firma sehr innovativ und möchte meine Erfahrung einbringen.", ru: "I find your company very innovative and would like to contribute my experience." },
        { s: "Chef", de: "Was sind Ihre Stärken und Schwächen?", ru: "What are your strengths and weaknesses?" },
        { s: "Bewerber", de: "Ich bin sehr zuverlässig, aber manchmal zu ungeduldig.", ru: "I'm very reliable, but sometimes too impatient." }
      ]
    },
    {
      title: "Discussing the terms (advanced)",
      difficulty: "B2",
      lines: [
        { s: "Personalleiter", de: "Wir bieten Ihnen ein Einstiegsgehalt von 3500 Euro brutto.", ru: "We're offering you a starting salary of 3,500 euros before taxes." },
        { s: "Bewerber", de: "Das klingt gut, aber ich habe mit etwas mehr gerechnet, da ich viel Erfahrung habe.", ru: "That sounds good, but I was expecting a bit more, since I have a lot of experience." },
        { s: "Personalleiter", de: "Wie wäre es mit einem Bonus nach der Probezeit?", ru: "How about a bonus after the probation period?" },
        { s: "Bewerber", de: "Das ist ein faires Angebot. Wie sieht es mit Home-Office aus?", ru: "That's a fair offer. And what about working from home?" },
        { s: "Personalleiter", de: "Zwei Tage pro Woche sind absolut möglich.", ru: "Two days a week are absolutely possible." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "What's the right way to say “I'm applying for this position”?",
      options: ["Ich bewerbe mich für diese Stelle.", "Ich bewerbe mich um diese Stelle.", "Ich bewerbe mich an diese Stelle."],
      correct: 1,
      explanation: "The verb “sich bewerben” takes “um + Akkusativ” when you're talking about a position."
    },
    {
      q: "What is “das Bruttogehalt”?",
      options: ["Take-home pay", "Salary before taxes", "A yearly bonus"],
      correct: 1,
      explanation: "“Brutto” is the amount before taxes. “Netto” is what you actually get in the end."
    },
    {
      q: "Where does the verb go in a simple statement?",
      options: ["In first place", "In second place", "At the very end"],
      correct: 1,
      explanation: "The V2 rule (verb second): in a simple statement, the conjugated verb always comes second."
    },
    {
      q: "What does “Kündigungsfrist” mean?",
      options: ["Probation period", "Notice period", "Length of a vacation"],
      correct: 1,
      explanation: "It's the time you still have to work after handing in your resignation."
    },
    {
      q: "Which article does the word “Lebenslauf” take?",
      options: ["der", "die", "das"],
      correct: 0,
      explanation: "It's a compound noun: Lauf is masculine, so the whole compound is masculine too."
    },
    {
      q: "How do you ask about the salary politely?",
      options: ["Wie viel Geld gibst du mir?", "Was sind meine Gehaltsvorstellungen?", "Wie hoch ist das angebotene Gehalt?"],
      correct: 2,
      explanation: "Option 3 is the most neutral and professional way to open the conversation."
    }
  ];
  var SENTENCE_TASKS = [
    {
      ru: "I'm looking for a new job.",
      words: ["ich", "suche", "neue", "eine", "Arbeit"],
      correct: ["ich", "suche", "eine", "neue", "Arbeit"],
      v2: "suche"
    },
    {
      ru: "Where is the office located?",
      words: ["wo", "das", "befindet", "sich", "Büro"],
      correct: ["wo", "befindet", "sich", "das", "Büro"],
      v2: "befindet"
    },
    {
      ru: "Tomorrow I'm going to a job interview.",
      words: ["morgen", "gehe", "zum", "ich", "Vorstellungsgespräch"],
      correct: ["morgen", "gehe", "ich", "zum", "Vorstellungsgespräch"],
      v2: "gehe"
    },
    {
      ru: "I can speak German well.",
      words: ["ich", "kann", "gut", "Deutsch", "sprechen"],
      correct: ["ich", "kann", "gut", "Deutsch", "sprechen"],
      v2: "kann"
    },
    {
      ru: "We're signing the contract today.",
      words: ["wir", "heute", "den", "unterschreiben", "Vertrag"],
      correct: ["wir", "unterschreiben", "heute", "den", "Vertrag"],
      v2: "unterschreiben"
    }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(false);
    const [audioLoading, setAudioLoading] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      generateHero();
    }, []);
    const generateHero = async () => {
      setIsGeneratingImg(true);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            instances: { prompt: "A modern workspace in Berlin, bright office with a View of TV Tower, Pixar surrealism 3D style, soft pastel colors, professional job search theme." },
            parameters: { sampleCount: 1 }
          })
        });
        const result = await response.json();
        if (result.predictions?.[0]?.bytesBase64Encoded) {
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        }
      } catch (err) {
        console.error("Image gen failed", err);
      } finally {
        setIsGeneratingImg(false);
      }
    };
    const playTTS = async (text) => {
      if (audioLoading) return;
      setAudioLoading(true);
      try {
        const response = await fetchWithBackoff(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
              }
            }
          })
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Int16Array(len / 2);
          for (let i = 0; i < len; i += 2) {
            bytes[i / 2] = binaryString.charCodeAt(i) | binaryString.charCodeAt(i + 1) << 8;
          }
          const wavBlob = pcmToWav(bytes, 24e3);
          const url = URL.createObjectURL(wavBlob);
          const audio = new Audio(url);
          audio.play();
        }
      } catch (err) {
        console.error("TTS failed", err);
      } finally {
        setAudioLoading(false);
      }
    };
    const NavItem = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveTab(id);
          setIsMobileMenuOpen(false);
        },
        className: `flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ${activeTab === id ? "bg-blue-600 text-white shadow-lg scale-105" : "hover:bg-gray-100 text-gray-600"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm md:text-base", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-slate-900 font-sans selection:bg-blue-100 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 px-6 py-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-7xl mx-auto flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "text-white", size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-xl font-bold tracking-tight", children: "Deutsch Karriere" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden lg:flex gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: PanelsTopLeft, label: "Sprachmix" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageSquare, label: "Dialogs" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: Trophy, label: "Quiz" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "builder", icon: RefreshCw, label: "Builder" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "lg:hidden p-2 rounded-xl hover:bg-gray-100", onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen), children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 28 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 28 }) })
        ] }),
        isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute top-full left-0 w-full bg-white border-b border-gray-100 p-4 flex flex-col gap-2 lg:hidden animate-in slide-in-from-top duration-300 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: BookOpen, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: PanelsTopLeft, label: "Sprachmix" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageSquare, label: "Dialogs" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: Trophy, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "builder", icon: RefreshCw, label: "Builder" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "pt-32 pb-20 px-6 max-w-7xl mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "mb-12 rounded-[32px] overflow-hidden relative h-[300px] md:h-[400px] shadow-2xl animate-in fade-in duration-1000", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2s]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center", children: isGeneratingImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-pulse text-white font-medium", children: "Setting the mood..." }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-black/40 flex flex-col justify-end p-8 md:p-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight", children: [
              "Your career ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              "in Germany starts here"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 text-sm md:text-lg max-w-xl", children: "Learn the language through real situations, professional vocabulary, and modern exercises." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { onPlay: playTTS }),
          activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { onPlay: playTTS }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { onPlay: playTTS }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "builder" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderSection, {})
        ] })
      ] })
    ] });
  };
  var VocabularySection = ({ onPlay }) => {
    const [filter, setFilter] = (0, import_react4.useState)("All");
    const categories = ["All", ...new Set(VOCABULARY.words.map((w) => w.category))];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth", children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setFilter(c),
          className: `px-5 py-2 rounded-full whitespace-nowrap transition-all text-sm font-semibold ${filter === c ? "bg-black text-white" : "bg-white hover:bg-gray-200 border border-gray-100"}`,
          children: c === "All" ? "All" : c
        },
        c
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: VOCABULARY.words.filter((w) => filter === "All" || w.category === filter).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100 group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold text-blue-600 uppercase tracking-[0.1em]", children: item.category }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => onPlay(item.de),
              className: "p-3 bg-blue-50 text-blue-600 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl md:text-2xl font-bold mb-1", children: item.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-sm mb-4 italic", children: [
          "[",
          item.tr,
          "]"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 text-base md:text-lg", children: item.ru })
      ] }, idx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-bold mb-8", children: "Useful phrases" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 backdrop-blur-sm p-6 rounded-[32px] border border-white flex items-center justify-between group hover:bg-white transition-all shadow-sm hover:shadow-md", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl font-semibold mb-1 leading-tight", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-400 text-xs md:text-sm mb-2 italic", children: [
              "[",
              item.tr,
              "]"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600 text-sm md:text-base", children: item.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => onPlay(item.de), className: "ml-4 p-4 rounded-full bg-white shadow-sm border border-gray-100 group-hover:bg-blue-600 group-hover:text-white transition-all", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }) })
        ] }, idx)) })
      ] })
    ] });
  };
  var SprachmixSection = ({ onPlay }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-16 rounded-[48px] shadow-2xl border border-gray-50 leading-[1.8]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-bold mb-12 text-center", children: "A success story" }),
        SPRACHMIX_STORY.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg md:text-xl text-gray-700 mb-8 last:mb-0", children: [
          p.ru,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => onPlay(p.de),
              className: "inline-flex items-center px-3 py-0.5 rounded-lg bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 transition-colors mx-1 border-b-2 border-blue-400",
              children: p.de
            }
          ),
          p.suffix,
          " ",
          p.de2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => onPlay(p.de2),
              className: "inline-flex items-center px-3 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold hover:bg-indigo-100 transition-colors mx-1 border-b-2 border-indigo-400",
              children: p.de2
            }
          ),
          p.suffix2
        ] }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-center gap-4 text-gray-400 text-sm italic", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap the German words to hear the pronunciation" })
      ] })
    ] });
  };
  var DialogsSection = ({ onPlay }) => {
    const [selected, setSelected] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-4 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-scrollbar", children: DIALOGS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setSelected(i),
          className: `min-w-[280px] lg:min-w-0 w-full text-left p-6 rounded-[32px] transition-all border ${selected === i ? "bg-white shadow-xl border-blue-200 ring-2 ring-blue-50" : "bg-white/50 border-transparent hover:bg-white"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-black px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase tracking-wider", children: d.difficulty }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18, className: selected === i ? "text-blue-500" : "text-gray-300" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold leading-tight", children: d.title })
          ]
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lg:col-span-8 bg-white p-6 md:p-12 rounded-[40px] shadow-sm border border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-10", children: DIALOGS[selected].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${idx % 2 === 0 ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[90%] md:max-w-[85%] group ${idx % 2 === 0 ? "items-start" : "items-end flex flex-col"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-bold text-gray-400 mb-1 px-2 tracking-widest", children: line.s.toUpperCase() }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => onPlay(line.de),
            className: `p-5 rounded-[24px] shadow-sm cursor-pointer transition-all hover:shadow-md relative group ${idx % 2 === 0 ? "bg-slate-50 text-slate-800 rounded-tl-none border-l-4 border-blue-500" : "bg-blue-600 text-white rounded-tr-none"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-base md:text-lg font-medium mb-2 leading-relaxed", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${idx % 2 === 0 ? "text-gray-500" : "text-blue-100 opacity-90"}`, children: line.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) })
            ]
          }
        )
      ] }) }, idx)) }) })
    ] });
  };
  var QuizSection = () => {
    const [current, setCurrent] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [isFinished, setIsFinished] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelected(idx);
      setShowResult(true);
      if (idx === QUIZ_QUESTIONS[current].correct) setScore(score + 1);
    };
    const next = () => {
      if (current < QUIZ_QUESTIONS.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        setIsFinished(true);
      }
    };
    if (isFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto bg-white p-12 rounded-[48px] text-center shadow-2xl border border-gray-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold mb-2", children: "Quiz finished!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 text-lg mb-8", children: [
          "Your score: ",
          score,
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrent(0);
              setSelected(null);
              setShowResult(false);
              setScore(0);
              setIsFinished(false);
            },
            className: "w-full py-5 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-xl active:scale-95",
            children: "Take it again"
          }
        )
      ] });
    }
    const q = QUIZ_QUESTIONS[current];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center md:text-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600 font-black text-xs uppercase tracking-widest", children: [
          "Question ",
          current + 1,
          " of ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-bold mt-2 leading-tight", children: q.q })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: q.options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          disabled: showResult,
          onClick: () => handleSelect(i),
          className: `w-full p-6 text-left rounded-[28px] border-2 transition-all flex justify-between items-center group ${showResult ? i === q.correct ? "border-green-500 bg-green-50" : i === selected ? "border-red-500 bg-red-50" : "border-gray-100" : "border-white bg-white hover:border-blue-200 hover:shadow-lg active:scale-[0.98]"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-base md:text-lg font-medium pr-4", children: opt }),
            showResult && i === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500 shrink-0" }),
            showResult && i === selected && i !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500 shrink-0" })
          ]
        },
        i
      )) }),
      showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-in fade-in slide-in-from-top-4 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-50 p-6 rounded-[32px] border border-blue-100 mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-blue-500 mt-1 shrink-0", size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-900 text-sm md:text-base leading-relaxed font-medium italic", children: q.explanation })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: next,
            className: "w-full py-5 bg-blue-600 text-white rounded-full font-bold shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-95",
            children: [
              current === QUIZ_QUESTIONS.length - 1 ? "See the result" : "Next",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
            ]
          }
        )
      ] })
    ] });
  };
  var BuilderSection = () => {
    const [taskIdx, setTaskIdx] = (0, import_react4.useState)(0);
    const [currentWords, setCurrentWords] = (0, import_react4.useState)([]);
    const [pool, setPool] = (0, import_react4.useState)([]);
    const [error, setError] = (0, import_react4.useState)(null);
    const [success, setSuccess] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      initTask();
    }, [taskIdx]);
    const initTask = () => {
      const task2 = SENTENCE_TASKS[taskIdx];
      setCurrentWords([]);
      setPool([...task2.words].sort(() => Math.random() - 0.5));
      setError(null);
      setSuccess(false);
    };
    const addWord = (word, idx) => {
      setCurrentWords([...currentWords, word]);
      setPool(pool.filter((_, i) => i !== idx));
      setError(null);
    };
    const removeWord = (word, idx) => {
      setPool([...pool, word]);
      setCurrentWords(currentWords.filter((_, i) => i !== idx));
      setError(null);
    };
    const check = () => {
      const task2 = SENTENCE_TASKS[taskIdx];
      const isCorrect = currentWords.join(" ") === task2.correct.join(" ");
      if (isCorrect) {
        setSuccess(true);
        setError(null);
      } else {
        const v2Position = currentWords.indexOf(task2.v2);
        if (v2Position !== 1 && currentWords.length > 1) {
          setError(`Word order mistake! In German, the verb “${task2.v2}” has to be in SECOND place in this sentence.`);
        } else {
          setError("Almost right, but the word order is still off. Try again.");
        }
      }
    };
    const task = SENTENCE_TASKS[taskIdx];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto bg-white p-8 md:p-14 rounded-[48px] shadow-2xl border border-gray-50", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-[10px] font-black px-3 py-1 bg-blue-50 text-blue-600 rounded-full uppercase tracking-[0.2em] mb-4 inline-block", children: [
          "Task ",
          taskIdx + 1,
          " / 5"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl md:text-3xl font-bold mb-2", children: "Build the sentence" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 text-lg md:text-xl italic font-medium", children: [
          '"',
          task.ru,
          '"'
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `min-h-[120px] border-2 border-dashed rounded-[32px] p-6 mb-8 flex flex-wrap gap-3 items-center justify-center transition-all ${success ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"}`, children: [
        currentWords.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => removeWord(w, i),
            className: "px-5 py-3 bg-white shadow-md rounded-2xl font-bold text-base md:text-lg hover:bg-red-50 transition-colors border border-gray-100 animate-in zoom-in duration-300",
            children: w
          },
          i
        )),
        currentWords.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-300 text-sm md:text-base italic", children: "Tap the words below..." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-10", children: pool.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => addWord(w, i),
          className: "px-5 py-3 bg-slate-100 text-slate-800 rounded-2xl font-bold text-base md:text-lg hover:bg-slate-200 transition-all active:scale-95 shadow-sm border border-transparent hover:border-slate-300",
          children: w
        },
        i
      )) }),
      error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 bg-red-50 text-red-700 rounded-2xl mb-8 flex gap-3 animate-in shake duration-300 border border-red-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "shrink-0", size: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium leading-relaxed", children: error })
      ] }),
      success ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-green-100 text-green-700 p-6 rounded-[32px] mb-8 flex flex-col items-center border border-green-200 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 40, className: "mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl font-bold", children: "Excellent! The order is right." })
        ] }),
        taskIdx < SENTENCE_TASKS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setTaskIdx(taskIdx + 1),
            className: "px-12 py-5 bg-black text-white rounded-full font-bold shadow-2xl hover:bg-gray-800 transition-all flex items-center gap-2 mx-auto active:scale-95",
            children: [
              "Next task ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-2xl font-black text-blue-600", children: "Congratulations! 🎉" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "You've completed all the sentence-building tasks." })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: check,
          disabled: pool.length > 0,
          className: `w-full py-5 rounded-full font-bold shadow-xl transition-all active:scale-95 ${pool.length > 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200"}`,
          children: "Check the structure"
        }
      )
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
