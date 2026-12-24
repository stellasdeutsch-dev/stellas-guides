/* getting-a-fine */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/car.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var Car = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData5 = {
    name: "face-slightly-smiling",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M16.472 15a6 6 0 0 1-8.943 0", key: "rfp2pa" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["smile"]
  };
  __iconData5.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Play = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Sparkles = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/ticket.mjs
  var __iconData10 = {
    name: "ticket",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
          key: "qn84l0"
        }
      ],
      ["path", { d: "M13 5v2", key: "dyzc3o" }],
      ["path", { d: "M13 17v2", key: "1ont0d" }],
      ["path", { d: "M13 11v2", key: "1wjjxi" }]
    ]
  };
  __iconData10.node;
  var Ticket = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Volume2 = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var base64ToWav = (base64, sampleRate = 24e3) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const wavHeader = new ArrayBuffer(44);
    const view = new DataView(wavHeader);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + len, true);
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
    view.setUint32(40, len, true);
    const blob = new Blob([view, bytes], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) throw new Error("Rate limit");
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (retries > 0) {
        await new Promise((res) => setTimeout(res, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var VOCABULARY = [
    {
      category: "Getting around / Verkehr",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { size: 20 }),
      items: [
        { de: "der Führerschein", ru: "driver's license", tr: "FÜ-rah-shine" },
        { de: "die Zulassung", ru: "vehicle registration", tr: "TSOO-lahss-oong" },
        { de: "der Fahrschein", ru: "ticket (for public transit)", tr: "FAR-shine" },
        { de: "entwerten", ru: "to stamp (a ticket)", tr: "ent-VAIR-ten" },
        { de: "schwarzfahren", ru: "to ride without a ticket", tr: "SHVARTS-far-en" },
        { de: "falsch parken", ru: "to park illegally", tr: "FAHLSH PAR-ken" },
        { de: "geblitzt werden", ru: "to get caught by a speed camera", tr: "guh-BLITST VAIR-den" },
        { de: "die Geschwindigkeit", ru: "speed", tr: "guh-SHVIN-dikh-kite" }
      ]
    },
    {
      category: "The fine / Die Strafe",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { size: 20 }),
      items: [
        { de: "das Bußgeld", ru: "fine", tr: "BOOSS-gelt" },
        { de: "das Knöllchen", ru: "parking ticket (under the wiper)", tr: "KNÖL-khyen" },
        { de: "die Kontrolle", ru: "check / inspection", tr: "kon-TROL-uh" },
        { de: "der Betrag", ru: "amount", tr: "buh-TRAHK" },
        { de: "überweisen", ru: "to transfer (money)", tr: "ü-bah-VY-zen" },
        { de: "die Frist", ru: "deadline", tr: "FRIST" },
        { de: "verwarnen", ru: "to give a warning", tr: "fair-VAR-nen" }
      ]
    },
    {
      category: "Reaction / Reaktion",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { size: 20 }),
      items: [
        { de: "das Missverständnis", ru: "misunderstanding", tr: "MISS-fair-shtent-nis" },
        { de: "akzeptieren", ru: "to accept / agree to", tr: "ahk-tsep-TEER-en" },
        { de: "Widerspruch einlegen", ru: "to file an objection", tr: "VEE-dah-shprookh INE-lay-gen" },
        { de: "ärgerlich", ru: "annoying / unpleasant", tr: "AIR-gah-likh" },
        { de: "verzeihen", ru: "to forgive / excuse", tr: "fair-TSY-en" },
        { de: "Ich habe es eilig", ru: "I'm in a hurry", tr: "ikh HAH-buh es EYE-likh" },
        { de: "Es tut mir leid", ru: "I'm so sorry", tr: "es TOOT MEE-ah LITE" }
      ]
    }
  ];
  var STORY_SEGMENTS = [
    {
      text: "It was a sunny morning, and Lena decided to drive to a café. She felt wonderful but was in a bit of a hurry. She found a spot and parked quickly. Lena was sure parking was allowed there, although {das Schild} (the sign) was partly hidden behind a tree.",
      words: { "das Schild": "dahs SHILT (sign)" }
    },
    {
      text: "An hour later she came back to her car and saw something under the wiper. It was {das Knöllchen} (a parking ticket). At first she panicked. “Oh no, anything but that!” she thought. The amount was 30 euros.",
      words: { "das Knöllchen": "dahs KNÖL-khyen (parking ticket)" }
    },
    {
      text: "Lena took a breath and decided not to let it ruin her day. {Es ist ärgerlich} (It's annoying), but it's not the end of the world. She read the ticket carefully. The reason: {Parkverbot} (no parking). It turned out that they clean the street there on Tuesdays.",
      words: { "Es ist ärgerlich": "es ist AIR-gah-likh (it's annoying)", "Parkverbot": "PARK-fair-boht (no parking)" }
    },
    {
      text: "That evening she simply opened her banking app to {überweisen} (transfer) the money. She told herself: “Next time I'll pay more attention.” And she bought herself a delicious ice cream to {vergessen} (forget) the whole thing.",
      words: { "überweisen": "ü-bah-VY-zen (to transfer)", "vergessen": "fair-GESS-en (to forget)" }
    }
  ];
  var DIALOGS = [
    {
      level: "Basic: On the tram",
      color: "bg-green-50",
      lines: [
        { speaker: "Kontrolleur", de: "Die Fahrscheine, bitte!", ru: "Tickets, please!" },
        { speaker: "Anna", de: "Oh, Moment, ich suche mein Ticket.", ru: "Oh, one moment, I'm looking for my ticket." },
        { speaker: "Kontrolleur", de: "Haben Sie es entwertet?", ru: "Did you stamp it?" },
        { speaker: "Anna", de: "Ja, natürlich. Hier, bitte schön.", ru: "Yes, of course. Here you are." },
        { speaker: "Kontrolleur", de: "Alles in Ordnung. Danke.", ru: "Everything's in order. Thank you." }
      ]
    },
    {
      level: "Medium: Parking",
      color: "bg-blue-50",
      lines: [
        { speaker: "Polizist", de: "Guten Tag. Sie parken im Halteverbot.", ru: "Hello. You're parked in a no-stopping zone." },
        { speaker: "Max", de: "Wirklich? Ich habe das Schild nicht gesehen.", ru: "Really? I didn't see the sign." },
        { speaker: "Polizist", de: "Es steht direkt da vorne. Das macht 25 Euro.", ru: "It's right over there. That'll be 25 euros." },
        { speaker: "Max", de: "Kann ich sofort bar bezahlen?", ru: "Can I pay in cash right away?" },
        { speaker: "Polizist", de: "Nein, Sie bekommen einen Bescheid per Post.", ru: "No, you'll get a notice in the mail." }
      ]
    },
    {
      level: "Long: A misunderstanding",
      color: "bg-purple-50",
      lines: [
        { speaker: "Lisa", de: "Entschuldigung, warum habe ich ein Knöllchen?", ru: "Excuse me, why did I get a ticket?" },
        { speaker: "Beamter", de: "Ihre Parkzeit ist abgelaufen.", ru: "Your parking time has expired." },
        { speaker: "Lisa", de: "Aber ich habe per App bezahlt! Schauen Sie hier.", ru: "But I paid with the app! Have a look here." },
        { speaker: "Beamter", de: "Lassen Sie mich das prüfen... Ah, das System war langsam.", ru: "Let me check that... Ah, the system was slow." },
        { speaker: "Lisa", de: "Also muss ich keine Strafe zahlen?", ru: "So I don't have to pay a fine?" },
        { speaker: "Beamter", de: "Nein, ich storniere das. Einen schönen Tag noch!", ru: "No, I'll cancel it. Have a nice day!" },
        { speaker: "Lisa", de: "Vielen Dank für Ihre Hilfe!", ru: "Thank you very much for your help!" }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "What do you casually call the parking ticket under your wiper?",
      options: ["Die Rechnung", "Das Knöllchen", "Der Fahrschein", "Der Zettel"],
      correct: 1,
      explanation: "“Das Knöllchen” is a cute diminutive for the parking ticket they leave on your windshield."
    },
    {
      question: "What does “schwarzfahren” mean?",
      options: ["Driving at night", "Driving a black car", "Riding without a ticket", "Driving fast"],
      correct: 2,
      explanation: "Literally “to ride black,” but it means riding without a ticket, dodging the fare."
    },
    {
      question: "If a police officer says “Verwarnung”, what is it?",
      options: ["An arrest", "A 1000 euro fine", "A warning", "Praise"],
      correct: 2,
      explanation: "Eine Verwarnung is a warning. Often it's a small fine or even just a few stern words."
    },
    {
      question: "Which phrase is the most polite if you've forgotten your ticket?",
      options: ["Ich will nicht zahlen.", "Es tut mir leid, ich habe es vergessen.", "Das ist nicht mein Problem.", "Gehen Sie weg."],
      correct: 1,
      explanation: "“Es tut mir leid” (I'm sorry) is the master key to every heart, even a ticket inspector's."
    },
    {
      question: "What do you do with a paper ticket on the bus?",
      options: ["Essen (eat it)", "Entwerten (stamp it)", "Werfen (throw it)", "Malen (paint it)"],
      correct: 1,
      explanation: "Entwerten: to make a ticket valid for your ride by stamping it."
    },
    {
      question: "“Ich habe es eilig” means:",
      options: ["I'm tired", "I'm sick", "I'm in a hurry", "I'm happy"],
      correct: 2,
      explanation: "A useful phrase to explain why you were running or not paying attention (it won't get you out of the fine, though!)."
    }
  ];
  var Header = ({ onGenerateImage, imageUrl, loadingImage }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full overflow-hidden rounded-b-[3rem] shadow-sm bg-white mb-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-rose-100 via-purple-50 to-blue-50 opacity-80 z-0" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 p-8 flex flex-col items-center text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 uppercase tracking-widest text-xs font-bold text-gray-400", children: "Deutsch Lernen" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl font-light text-gray-800 mb-2 font-display tracking-tight", children: [
        "Das Bußgeld ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-400", children: "ohne Stress" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 max-w-md mx-auto mb-6 text-sm font-light", children: "Learn to stay calm about fines and sort things out in German." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full max-w-lg aspect-[16/9] bg-white/60 backdrop-blur-md rounded-[2rem] shadow-inner overflow-hidden relative flex items-center justify-center border border-white/50", children: loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-pulse flex flex-col items-center text-rose-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "animate-spin mb-2" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs", children: "Loading…" })
      ] }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Cozy Mood", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: onGenerateImage,
          className: "group flex flex-col items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-medium", children: "Set the mood" })
          ]
        }
      ) })
    ] })
  ] });
  var VocabCard = ({ item, playAudio, isPlaying }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      onClick: () => playAudio(item.de),
      className: "group relative bg-white/70 backdrop-blur-md rounded-2xl p-4 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-white/50",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-medium text-gray-800 group-hover:text-rose-500 transition-colors", children: item.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: `w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isPlaying ? "bg-rose-200 text-rose-700" : "bg-gray-100 text-gray-400 group-hover:bg-rose-100 group-hover:text-rose-500"}`, children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, className: "ml-0.5" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-rose-400 font-mono mb-1", children: item.tr }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 leading-tight", children: item.ru })
      ]
    }
  );
  var StoryBlock = ({ segment, playAudio }) => {
    const parts = segment.text.split(/({.*?})/);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/60 backdrop-blur-xl rounded-[2rem] p-6 mb-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/60", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-700 leading-loose text-lg font-light", children: parts.map((part, index) => {
      if (part.startsWith("{") && part.endsWith("}")) {
        const key = part.slice(1, -1);
        const deWord = Object.keys(segment.words).find((k) => k === key);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "span",
          {
            onClick: () => deWord && playAudio(deWord),
            className: "inline-flex items-center mx-1 px-3 py-1 rounded-full bg-rose-100/50 text-rose-700 cursor-pointer hover:bg-rose-200 hover:scale-105 transition-all border border-rose-200/50 shadow-sm text-base font-medium",
            children: [
              key,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-2 opacity-50" })
            ]
          },
          index
        );
      }
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, index);
    }) }) });
  };
  var ChatBubble = ({ line, playAudio, isPlaying }) => {
    const isMe = line.speaker === "Anna" || line.speaker === "Max" || line.speaker === "Lisa";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col mb-6 ${isMe ? "items-end" : "items-start"}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-400 mb-1 px-2", children: line.speaker }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] rounded-2xl p-4 shadow-sm backdrop-blur-sm border ${isMe ? "bg-rose-50/90 border-rose-100 rounded-tr-sm text-right" : "bg-white/90 border-gray-100 rounded-tl-sm text-left"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-800 font-medium mb-1", children: line.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 font-light border-t border-black/5 pt-1 mt-1", children: line.ru }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => playAudio(line.de),
            className: `absolute -bottom-3 ${isMe ? "-left-3" : "-right-3"} w-8 h-8 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center hover:scale-110 transition-transform`,
            children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "text-rose-500 animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, className: "text-gray-400 ml-0.5" })
          }
        )
      ] })
    ] });
  };
  var WowExercise = ({ playAudio }) => {
    const [scene, setScene] = (0, import_react4.useState)([]);
    const [completed, setCompleted] = (0, import_react4.useState)(false);
    const phrases = [
      { id: 1, text: "Ich bleibe ruhig", ru: "I stay calm", type: "start" },
      { id: 2, text: "atme tief ein", ru: "take a deep breath", type: "middle" },
      { id: 3, text: "und lächle", ru: "and smile", type: "end" }
    ];
    const addToScene = (phrase) => {
      if (!scene.find((p) => p.id === phrase.id)) {
        const newScene = [...scene, phrase].sort((a, b) => a.id - b.id);
        setScene(newScene);
        playAudio(phrase.text);
        if (newScene.length === 3) setCompleted(true);
      }
    };
    const playFullScene = () => {
      const fullText = "Ich bleibe ruhig, atme tief ein und lächle.";
      playAudio(fullText);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative min-h-[300px] rounded-[2.5rem] p-8 transition-all duration-1000 overflow-hidden flex flex-col items-center justify-center text-center ${completed ? "bg-gradient-to-b from-rose-100 to-teal-50" : "bg-gray-50"}`, children: [
      completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-10 left-10 w-20 h-20 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-10 right-10 w-20 h-20 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-8 left-20 w-20 h-20 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-light text-gray-600 mb-8", children: "Put together your own formula for calm" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-4 mb-10", children: phrases.map((phrase) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => addToScene(phrase),
            disabled: scene.find((p) => p.id === phrase.id),
            className: `px-6 py-3 rounded-full border transition-all duration-500 ${scene.find((p) => p.id === phrase.id) ? "opacity-0 scale-50" : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 text-gray-600"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-medium", children: phrase.text }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-400", children: phrase.ru })
            ]
          },
          phrase.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap items-center justify-center gap-2 min-h-[60px]", children: scene.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl md:text-3xl font-display text-gray-800", children: phrase.text }),
          idx < scene.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl text-gray-400 mx-2", children: "," })
        ] }, idx)) }),
        completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullScene,
            className: "mt-8 bg-rose-500 text-white px-8 py-3 rounded-full shadow-lg hover:bg-rose-600 hover:scale-105 transition-all flex items-center mx-auto animate-bounce-subtle",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18, className: "mr-2" }),
              "Listen to the mantra"
            ]
          }
        )
      ] })
    ] }) });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [audioCache, setAudioCache] = (0, import_react4.useState)({});
    const [playingAudio, setPlayingAudio] = (0, import_react4.useState)(null);
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(false);
    const [quizState, setQuizState] = (0, import_react4.useState)({});
    const audioRef = (0, import_react4.useRef)(new Audio());
    const generateImage = async () => {
      if (loadingImage || imageUrl) return;
      setLoadingImage(true);
      const prompt = "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy";
      try {
        const response = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt }],
              parameters: { sampleCount: 1 }
            })
          }
        );
        if (response.predictions && response.predictions[0]) {
          const base64Image = response.predictions[0].bytesBase64Encoded;
          setImageUrl(`data:image/png;base64,${base64Image}`);
        }
      } catch (error) {
        console.error("Image gen failed:", error);
      } finally {
        setLoadingImage(false);
      }
    };
    const playTTS = async (text) => {
      if (playingAudio === text) {
        audioRef.current.pause();
        setPlayingAudio(null);
        return;
      }
      if (audioCache[text]) {
        audioRef.current.src = audioCache[text];
        audioRef.current.play();
        setPlayingAudio(text);
        audioRef.current.onended = () => setPlayingAudio(null);
        return;
      }
      try {
        setPlayingAudio(text);
        const response = await fetchWithBackoff(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: "Kore" }
                  }
                }
              }
            })
          }
        );
        const data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (data) {
          const wavUrl = base64ToWav(data);
          setAudioCache((prev) => ({ ...prev, [text]: wavUrl }));
          audioRef.current.src = wavUrl;
          audioRef.current.play();
          audioRef.current.onended = () => setPlayingAudio(null);
        } else {
          setPlayingAudio(null);
        }
      } catch (error) {
        console.error("TTS failed:", error);
        setPlayingAudio(null);
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-fade-in-up", children: VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-rose-800 font-medium px-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white rounded-xl shadow-sm text-rose-500", children: group.icon }),
              group.category
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: group.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              VocabCard,
              {
                item,
                playAudio: playTTS,
                isPlaying: playingAudio === item.de
              },
              i
            )) })
          ] }, idx)) });
        case "story":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-4 animate-fade-in-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-light text-gray-800", children: "A little story about Lena" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-sm", children: "Tap the highlighted words to hear them." })
            ] }),
            STORY_SEGMENTS.map((segment, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryBlock, { segment, playAudio: playTTS }, i))
          ] });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto space-y-12 animate-fade-in-up", children: DIALOGS.map((dialog, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `sticky top-24 z-10 inline-block px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-6 shadow-sm ${dialog.color.replace("bg-", "bg-").replace("50", "100")} text-gray-600`, children: dialog.level }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: dialog.lines.map((line, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              ChatBubble,
              {
                line,
                playAudio: playTTS,
                isPlaying: playingAudio === line.de
              },
              j
            )) })
          ] }, i)) });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto grid gap-6 animate-fade-in-up", children: QUIZ.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-[2rem] p-6 shadow-sm border border-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 font-bold text-sm", children: i + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-medium text-gray-800", children: q.question })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-2 mb-4", children: q.options.map((opt, optIdx) => {
              const isSelected = quizState[i] === optIdx;
              const isCorrect = optIdx === q.correct;
              const showResult = quizState[i] !== void 0;
              let btnClass = "w-full text-left px-5 py-3 rounded-xl text-sm transition-all border ";
              if (!showResult) {
                btnClass += "bg-white border-gray-100 hover:border-rose-200 hover:bg-rose-50 text-gray-600";
              } else if (isCorrect) {
                btnClass += "bg-green-50 border-green-200 text-green-800 font-medium";
              } else if (isSelected && !isCorrect) {
                btnClass += "bg-red-50 border-red-200 text-red-800";
              } else {
                btnClass += "bg-white border-gray-100 text-gray-400 opacity-50";
              }
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  disabled: showResult,
                  onClick: () => setQuizState({ ...quizState, [i]: optIdx }),
                  className: btnClass,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                    opt,
                    showResult && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16, className: "text-green-600" }),
                    showResult && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 16, className: "text-red-500" })
                  ] })
                },
                optIdx
              );
            }) }),
            quizState[i] !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-xl text-sm leading-relaxed ${quizState[i] === q.correct ? "bg-green-50/50 text-green-900" : "bg-rose-50/50 text-rose-900"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-bold mb-1 opacity-80 flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { size: 14 }),
                quizState[i] === q.correct ? "Correct!" : "Take note:"
              ] }),
              q.explanation
            ] })
          ] }, i)) });
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowExercise, { playAudio: playTTS });
        default:
          return null;
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f8f5f2] text-slate-800 font-sans selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-0 bg-gradient-to-tr from-rose-100/40 via-purple-50/40 to-teal-50/40 pointer-events-none z-0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "relative z-10 max-w-4xl mx-auto px-4 pb-24 pt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Header,
          {
            onGenerateImage: generateImage,
            imageUrl,
            loadingImage
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-4 z-50 flex justify-center mb-10 overflow-x-auto pb-4 no-scrollbar", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "bg-white/80 backdrop-blur-xl border border-white/50 p-1.5 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex gap-1", children: [
          { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }) },
          { id: "story", label: "Story", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }) },
          { id: "dialogs", label: "Dialogues", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) },
          { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18 }) },
          { id: "wow", label: "Practice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { size: 18 }) }
        ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab.id ? "bg-rose-500 text-white shadow-md scale-105" : "text-gray-500 hover:bg-white hover:text-rose-400"}`,
            children: [
              tab.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: tab.label })
            ]
          },
          tab.id
        )) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[500px]", children: renderContent() }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-20 text-center text-gray-400 text-xs font-medium py-8 border-t border-gray-100/50 bg-white/30 backdrop-blur-sm rounded-t-[2rem]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2025 Stellas Deutsch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 opacity-60", children: "Made with gentle precision" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
        .animate-bounce-subtle { animation: bounceSubtle 2s infinite; }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .font-display { font-family: system-ui, -apple-system, sans-serif; letter-spacing: -0.02em; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
