/* asking-for-directions */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cloud-sun.mjs
  var __iconData3 = {
    name: "cloud-sun",
    size: 24,
    node: [
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
      ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
      ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6", key: "13v94r" }]
    ]
  };
  __iconData3.node;
  var CloudSun = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Coffee = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
  var __iconData5 = {
    name: "eighth-notes",
    size: 24,
    node: [
      ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
      ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
      ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
    ],
    aliases: ["music"]
  };
  __iconData5.node;
  var EighthNotes = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Heart = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData8 = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr"
        }
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
    ],
    aliases: ["stars"]
  };
  __iconData8.node;
  var Sparkles = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Star = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData11 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData11.node;
  var X = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var GLASS_PANEL = "bg-white/60 backdrop-blur-xl border border-white/50 shadow-xl shadow-rose-100/50 rounded-[32px]";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.byteLength);
    const view = new DataView(buffer);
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
    const pcmArray = new Uint8Array(pcmData);
    const wavArray = new Uint8Array(buffer, 44);
    wavArray.set(pcmArray);
    return buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithBackoff = async (url, options, retries = 3, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) {
          await delay(backoff);
          return fetchWithBackoff(url, options, retries - 1, backoff * 2);
        }
        throw new Error(`API Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await delay(backoff);
        return fetchWithBackoff(url, options, retries - 1, backoff * 2);
      }
      throw error;
    }
  };
  var VOCABULARY = [
    { de: "die Straße", ru: "street", tr: "dee SHTRAH-suh" },
    { de: "die Kreuzung", ru: "intersection", tr: "dee KROY-tsoong" },
    { de: "geradeaus", ru: "straight ahead", tr: "guh-RAH-duh-ows" },
    { de: "links", ru: "left", tr: "links" },
    { de: "rechts", ru: "right", tr: "rekhts" },
    { de: "die Ecke", ru: "corner", tr: "dee EK-uh" },
    { de: "der Bahnhof", ru: "train station", tr: "dair BAHN-hohf" },
    { de: "die Haltestelle", ru: "stop", tr: "dee HAHL-tuh-shtel-uh" },
    { de: "weit", ru: "far", tr: "veyet" },
    { de: "nah", ru: "near", tr: "nah" },
    { de: "suchen", ru: "to look for", tr: "ZOO-khen" },
    { de: "finden", ru: "to find", tr: "FIN-den" },
    { de: "zu Fuß", ru: "on foot", tr: "tsoo FOOS" },
    { de: "die Brücke", ru: "bridge", tr: "dee BRÜK-uh" },
    { de: "Entschuldigung", ru: "Excuse me", tr: "ent-SHOOL-di-goong" },
    { de: "Wo ist...?", ru: "Where is...?", tr: "voh ist...?" },
    { de: "Wie komme ich zu...?", ru: "How do I get to...?", tr: "vee KOM-uh ikh tsoo...?" },
    { de: "Ist das weit?", ru: "Is it far?", tr: "ist dahs veyet?" },
    { de: "Vielen Dank", ru: "Thank you very much", tr: "FEE-len dahnk" },
    { de: "Gute Reise", ru: "Have a good trip", tr: "GOO-tuh REYE-zuh" }
  ];
  var STORY_DATA = [
    {
      id: 1,
      text: "The morning in Berlin began with the smell of coffee. I stepped out of the hotel and enjoyed the warm breeze. I needed to find a flower shop, but the map on my phone had frozen. I took it as a sign: time to practice the language. I walked up to a nice woman on the corner and smiled: ",
      highlight: { de: "Entschuldigung, darf ich Sie etwas fragen?", ru: "Excuse me, may I ask you something?" }
    },
    {
      id: 2,
      text: "The woman gave me a friendly nod. I gathered my courage and asked where the nearest flower shop was. She pointed ahead and said in a singsong voice: ",
      highlight: { de: "Gehen Sie immer geradeaus bis zur Ampel.", ru: "Keep going straight ahead until the traffic light." }
    },
    {
      id: 3,
      text: "I repeated “geradeaus” in my head and asked whether I had to turn after that. She laughed and added: ",
      highlight: { de: "Ja, an der Kreuzung biegen Sie links ab.", ru: "Yes, at the intersection, turn left." }
    },
    {
      id: 4,
      text: "I thanked her with “Vielen Dank” and walked down the street, feeling incredibly proud. Speaking German turned out to be not that scary, especially with so much beauty all around.",
      highlight: { de: "Einen schönen Tag noch!", ru: "Have a nice day!" }
    }
  ];
  var DIALOGS = [
    {
      level: "Easy",
      title: "Where is the subway?",
      lines: [
        { speaker: "Anna", de: "Entschuldigung, wo ist die U-Bahn?", ru: "Excuse me, where is the subway?" },
        { speaker: "Passant", de: "Gehen Sie hier rechts.", ru: "Turn right here." },
        { speaker: "Anna", de: "Ist das weit?", ru: "Is it far?" },
        { speaker: "Passant", de: "Nein, nur zwei Minuten.", ru: "No, just two minutes." },
        { speaker: "Anna", de: "Danke schön!", ru: "Thanks a lot!" }
      ]
    },
    {
      level: "Intermediate",
      title: "Looking for the museum",
      lines: [
        { speaker: "Max", de: "Hallo! Ich suche das Stadtmuseum.", ru: "Hello! I'm looking for the city museum." },
        { speaker: "Lea", de: "Das ist in der Nähe. Sehen Sie die Kirche dort?", ru: "It's close by. Do you see the church over there?" },
        { speaker: "Max", de: "Ja, die große Kirche.", ru: "Yes, the big church." },
        { speaker: "Lea", de: "Genau. Gehen Sie zur Kirche und dann links.", ru: "Exactly. Walk to the church and then go left." },
        { speaker: "Max", de: "Super, vielen Dank für Ihre Hilfe.", ru: "Great, thank you very much for your help." }
      ]
    },
    {
      level: "Advanced",
      title: "A little adventure",
      lines: [
        { speaker: "Julia", de: "Entschuldigen Sie bitte, ich glaube, ich habe mich verlaufen.", ru: "Excuse me, please, I think I'm lost." },
        { speaker: "Mann", de: "Kein Problem. Wo wollen Sie denn hin?", ru: "No problem. Where do you want to go?" },
        { speaker: "Julia", de: "Ich suche das Café 'Blume', aber mein Handy ist aus.", ru: "I'm looking for the café “Blume,” but my phone is dead." },
        { speaker: "Mann", de: "Ach, das kenne ich! Gehen Sie diese Straße zurück und nehmen Sie die zweite rechts.", ru: "Oh, I know that one! Go back down this street and take the second right." },
        { speaker: "Julia", de: "Die zweite rechts... Alles klar. Danke!", ru: "The second right... Got it. Thanks!" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you politely speak to a passerby?",
      options: [
        { text: "Hey du!", correct: false },
        { text: "Entschuldigung...", correct: true },
        { text: "Komm her!", correct: false }
      ],
      explanation: "“Entschuldigung” is a soft way to get someone's attention, and it works everywhere. “Hey du” sounds too familiar, and “Komm her” is rude."
    },
    {
      question: "What does “geradeaus” mean?",
      options: [
        { text: "Left", correct: false },
        { text: "Straight ahead", correct: true },
        { text: "Back", correct: false }
      ],
      explanation: "“Geradeaus” comes from the word “gerade” (straight). Picture an arrow flying forward."
    },
    {
      question: "Someone tells you: “Biegen Sie links ab.” Where do you go?",
      options: [
        { text: "Turn left", correct: true },
        { text: "Turn right", correct: false },
        { text: "Stop", correct: false }
      ],
      explanation: "“Links” is left, “rechts” is right. An easy hook: “rechts” and “right” start with the same letter, and so do “links” and “left.”"
    },
    {
      question: "How do you ask “Is it far?”",
      options: [
        { text: "Ist das gut?", correct: false },
        { text: "Ist das weit?", correct: true },
        { text: "Ist das schön?", correct: false }
      ],
      explanation: "“Weit” means far. It's a relative of the English word “wide”: think of wide open spaces."
    },
    {
      question: "You're looking for the train station. What do you say?",
      options: [
        { text: "Ich suche den Bahnhof.", correct: true },
        { text: "Ich suche den Flughafen.", correct: false },
        { text: "Ich suche das Haus.", correct: false }
      ],
      explanation: "“Bahnhof” (BAHN-hohf) is a train station. Bahn (railway) + Hof (yard)."
    },
    {
      question: "How do you wish someone a good trip?",
      options: [
        { text: "Guten Appetit", correct: false },
        { text: "Gute Reise", correct: true },
        { text: "Gute Nacht", correct: false }
      ],
      explanation: "“Gute Reise” is the classic way to wish someone a good trip. Reise means a trip or a journey."
    }
  ];
  var MOODBOARD_OPTIONS = {
    mood: [
      { de: "Glücklich", ru: "Happily", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }) },
      { de: "Ruhig", ru: "Calmly", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSun, { size: 18 }) },
      { de: "Neugierig", ru: "Curiously", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 18 }) }
    ],
    action: [
      { de: "spaziere ich", ru: "I stroll" },
      { de: "fahre ich", ru: "I ride" },
      { de: "laufe ich", ru: "I run" }
    ],
    place: [
      { de: "durch die alte Stadt", ru: "through the old town" },
      { de: "zum gemütlichen Café", ru: "to the cozy café" },
      { de: "in den grünen Park", ru: "to the green park" }
    ]
  };
  var AudioPlayer = ({ text, label, autoPlay = true }) => {
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const [error, setError] = (0, import_react4.useState)(null);
    const playAudio = async (e) => {
      e.stopPropagation();
      if (!API_KEY) {
        alert("Please add an API key to listen (voice: Kore).");
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Kore" }
              }
            }
          }
        };
        const data = await fetchWithBackoff(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (data.candidates && data.candidates[0].content.parts[0].inlineData) {
          const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
          const pcmData = base64ToArrayBuffer(base64Audio);
          const wavData = pcmToWav(pcmData);
          const blob = new Blob([wavData], { type: "audio/wav" });
          const audioUrl = URL.createObjectURL(blob);
          const audio = new Audio(audioUrl);
          audio.play();
        } else {
          throw new Error("No audio data received");
        }
      } catch (err) {
        console.error("TTS Error:", err);
        setError("Error");
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: playAudio,
        className: `flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${isLoading ? "bg-slate-100 text-slate-400" : "bg-rose-100/50 text-rose-600 hover:bg-rose-200"}`,
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-pulse", children: "Loading..." }) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Error" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }),
          label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
        ] })
      }
    );
  };
  var SectionHeader = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2 font-display", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-light", children: subtitle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-1 bg-gradient-to-r from-rose-200 to-indigo-200 mx-auto mt-4 rounded-full" })
  ] });
  var VocabularySection = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Vocabulary", subtitle: "The most important words for getting around on foot" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: VOCABULARY.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${GLASS_PANEL} p-5 hover:scale-[1.02] transition-transform duration-300 group`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-rose-400 uppercase tracking-wider", children: "De" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: word.de })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-700 mb-1", children: word.de }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mb-3 font-light", children: word.ru }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-3 border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-indigo-400 font-mono tracking-wide", children: word.tr }) })
    ] }, idx)) })
  ] });
  var SprachmixSection = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Story", subtitle: "A cozy morning in Berlin" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${GLASS_PANEL} p-8 max-w-3xl mx-auto relative overflow-hidden`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-64 h-64 bg-rose-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" }),
      STORY_DATA.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 last:mb-0 relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 leading-relaxed text-lg font-light", children: part.text }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 flex flex-wrap gap-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-indigo-50/80 px-4 py-3 rounded-2xl flex items-center justify-between gap-4 w-full sm:w-auto border border-indigo-100 hover:shadow-md transition-all group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-900 font-medium", children: part.highlight.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-400 text-sm", children: part.highlight.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: part.highlight.de }) })
        ] }) })
      ] }, part.id))
    ] })
  ] });
  var DialogsSection = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Dialogs", subtitle: "Real conversations on the street" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4 mb-8 flex-wrap", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeDialog === idx ? "bg-slate-800 text-white shadow-lg shadow-slate-200" : "bg-white text-slate-600 hover:bg-slate-50"}`,
          children: dialog.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${GLASS_PANEL} p-6 sm:p-10 max-w-2xl mx-auto`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-center text-xl font-bold text-slate-700 mb-6 flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EighthNotes, { size: 20, className: "text-rose-400" }),
          DIALOGS[activeDialog].title
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${line.speaker === "Anna" || line.speaker === "Max" || line.speaker === "Julia" ? "items-start" : "items-end"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 mb-1 px-2", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl max-w-[85%] relative group transition-all duration-300 ${line.speaker === "Anna" || line.speaker === "Max" || line.speaker === "Julia" ? "bg-rose-50 text-slate-700 rounded-tl-sm" : "bg-slate-100 text-slate-700 rounded-tr-sm"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium mb-1", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 font-light", children: line.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: line.de }) })
          ] })
        ] }, idx)) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQuestion, setCurrentQuestion] = (0, import_react4.useState)(0);
    const [selectedOption, setSelectedOption] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleOptionClick = (idx, correct) => {
      if (selectedOption !== null) return;
      setSelectedOption(idx);
      setIsCorrect(correct);
    };
    const nextQuestion = () => {
      setSelectedOption(null);
      setIsCorrect(null);
      setCurrentQuestion((prev) => (prev + 1) % QUIZ_DATA.length);
    };
    const q = QUIZ_DATA[currentQuestion];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Test yourself", subtitle: "A gentle quiz to make it stick" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${GLASS_PANEL} p-8 max-w-xl mx-auto min-h-[400px] flex flex-col justify-between`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold text-rose-400 tracking-widest", children: [
              "QUESTION ",
              currentQuestion + 1,
              "/",
              QUIZ_DATA.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_DATA.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 w-6 rounded-full ${i <= currentQuestion ? "bg-rose-300" : "bg-slate-100"}` }, i)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8", children: q.question }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleOptionClick(idx, opt.correct),
              disabled: selectedOption !== null,
              className: `w-full p-4 rounded-xl text-left transition-all duration-300 border ${selectedOption === idx ? opt.correct ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800" : "bg-white border-transparent hover:border-rose-100 hover:bg-rose-50/50 text-slate-600"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
                selectedOption === idx && (opt.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20, className: "text-green-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20, className: "text-red-500" }))
              ] })
            },
            idx
          )) })
        ] }),
        selectedOption !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl ${isCorrect ? "bg-green-50/50" : "bg-orange-50/50"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold mb-1 ${isCorrect ? 'text-green-600' : 'text-orange-600'}", children: isCorrect ? "Correct! Wonderful." : "Not quite, but that's okay." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm", children: q.explanation })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQuestion,
              className: "mt-4 w-full py-3 rounded-xl bg-slate-800 text-white font-medium hover:bg-slate-700 transition-colors flex items-center justify-center gap-2",
              children: [
                "Next ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
              ]
            }
          )
        ] })
      ] })
    ] });
  };
  var MoodboardSection = () => {
    const [selection, setSelection] = (0, import_react4.useState)({ mood: 0, action: 0, place: 0 });
    const phrase = `${MOODBOARD_OPTIONS.mood[selection.mood].de} ${MOODBOARD_OPTIONS.action[selection.action].de} ${MOODBOARD_OPTIONS.place[selection.place].de}.`;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "My perfect route", subtitle: "Create your own mood" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `${GLASS_PANEL} p-6 sm:p-10 max-w-4xl mx-auto overflow-hidden relative`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: `absolute top-0 left-0 w-full h-full opacity-20 transition-colors duration-1000 blur-3xl rounded-full
                    ${selection.mood === 0 ? "bg-gradient-to-tr from-yellow-200 to-pink-200" : selection.mood === 1 ? "bg-gradient-to-tr from-blue-100 to-teal-100" : "bg-gradient-to-tr from-purple-200 to-indigo-200"}`
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8", children: Object.keys(MOODBOARD_OPTIONS).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4", children: key }),
          MOODBOARD_OPTIONS[key].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setSelection({ ...selection, [key]: idx }),
              className: `w-full p-4 rounded-2xl text-left transition-all duration-500 border ${selection[key] === idx ? "bg-white/90 shadow-lg border-rose-100 scale-105" : "bg-white/30 border-transparent hover:bg-white/60"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
                item.icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-400", children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `font-medium ${selection[key] === idx ? "text-slate-800" : "text-slate-500"}`, children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: item.ru })
                ] })
              ] })
            },
            idx
          ))
        ] }, key)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-12 text-center relative z-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-8 rounded-[32px] inline-block shadow-sm border border-white", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl sm:text-3xl font-display text-slate-700 mb-4 leading-relaxed", children: [
            "“",
            phrase,
            "”"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: phrase, label: "Listen to my story" }) })
        ] }) })
      ] })
    ] });
  };
  var Navigation = ({ activeSection, setActiveSection }) => {
    const navItems = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 18 }) },
      { id: "story", label: "Story", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 18 }) },
      { id: "dialogs", label: "Dialogs", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EighthNotes, { size: 18 }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 }) },
      { id: "mood", label: "Inspiration", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 18 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl shadow-slate-200/50 rounded-full p-2 flex justify-between items-center", children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => setActiveSection(item.id),
        className: `p-3 rounded-full transition-all duration-300 flex flex-col items-center gap-1 ${activeSection === item.id ? "bg-slate-800 text-white shadow-lg transform -translate-y-2" : "text-slate-400 hover:text-rose-400"}`,
        children: [
          item.icon,
          activeSection === item.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-medium leading-none", children: item.label })
        ]
      },
      item.id
    )) }) });
  };
  var HeroImage = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) {
          setLoading(false);
          return;
        }
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: [{ prompt: "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy" }],
            parameters: { sampleCount: 1 }
          };
          const data = await fetchWithBackoff(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (data.predictions && data.predictions[0].bytesBase64Encoded) {
            setImageUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image gen error:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-64 sm:h-80 md:h-96 rounded-[32px] overflow-hidden mb-12 relative shadow-2xl shadow-rose-100/50", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-slate-100 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-slate-300 animate-spin-slow", size: 48 }) }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Cozy German Study", className: "w-full h-full object-cover transition-transform duration-1000 hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-rose-100 via-indigo-50 to-teal-50 flex items-center justify-center text-slate-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 48, className: "mx-auto mb-4 text-rose-300" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl sm:text-5xl font-display font-bold text-slate-700 mb-2", children: "On the street" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 tracking-widest uppercase text-sm", children: "Auf der Straße" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" })
    ] });
  };
  function App() {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocab");
    (0, import_react4.useEffect)(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, [activeSection]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#FDFCFD] font-sans text-slate-600 selection:bg-rose-100 pb-24", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
                @import url('../app-kit/fonts/757b740c9a.css');
                .font-display { font-family: 'Playfair Display', serif; }
                .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
                .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .glass-card { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); }
            ` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 py-6 sm:py-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroImage, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "transition-all duration-500 ease-in-out min-h-[60vh]", children: [
          activeSection === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
          activeSection === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, {}),
          activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
          activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeSection === "mood" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoodboardSection, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 py-8 border-t border-slate-100 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-6 py-2 rounded-full bg-slate-50 border border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 font-medium tracking-widest", children: "MADE IN 2025 BY STELLAS DEUTSCH" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { activeSection, setActiveSection })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
