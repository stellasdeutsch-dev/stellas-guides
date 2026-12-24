/* mistake-in-documents */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData2 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData2.node;
  var CircleCheckBig = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var Coffee = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var FileText = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var MessageCircle = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var PenTool = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Play = createLucideIcon(__iconData7);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length * 2, true);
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
    view.setUint32(40, pcmData.length * 2, true);
    const pcmBytes = new Uint8Array(atob(pcmData).split("").map((c) => c.charCodeAt(0)));
    const dataView = new DataView(buffer, 44);
    for (let i = 0; i < pcmBytes.length / 2; i++) {
      const original = pcmBytes[i * 2 + 1] << 8 | pcmBytes[i * 2];
      dataView.setInt16(i * 2, original, true);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var VOCAB_DATA = [
    {
      group: "Documents and office",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 20 }),
      items: [
        { de: "Die Unterlagen", ru: "documents / papers", tr: "OON-tah-lah-gen" },
        { de: "Der Vertrag", ru: "contract / agreement", tr: "fair-TRAHK" },
        { de: "Die Frist", ru: "deadline / time limit", tr: "FRIST" },
        { de: "Der Fehler", ru: "mistake", tr: "FAY-lah" },
        { de: "Der Bericht", ru: "report", tr: "buh-RIKHT" },
        { de: "Die Unterschrift", ru: "signature", tr: "OON-tah-shrift" },
        { de: "Der Entwurf", ru: "draft / sketch", tr: "ENT-voorf" },
        { de: "Die Akte", ru: "file / case folder", tr: "AHK-tuh" }
      ]
    },
    {
      group: "Actions",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { size: 20 }),
      items: [
        { de: "Überprüfen", ru: "to check", tr: "ü-bah-PRÜ-fen" },
        { de: "Korrigieren", ru: "to correct", tr: "kor-ee-GEER-en" },
        { de: "Ausdrucken", ru: "to print out", tr: "OWSS-drook-en" },
        { de: "Unterschreiben", ru: "to sign", tr: "oon-tah-SHRY-ben" },
        { de: "Vereinbaren", ru: "to agree on / arrange", tr: "fair-INE-bah-ren" },
        { de: "Lösen", ru: "to solve (a problem)", tr: "LÖ-zen" },
        { de: "Erklären", ru: "to explain", tr: "air-KLAIR-en" },
        { de: "Vorbereiten", ru: "to prepare", tr: "FOR-buh-ry-ten" }
      ]
    },
    {
      group: "Useful phrases",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 20 }),
      items: [
        { de: "Das macht nichts", ru: "No big deal", tr: "dahs MAHKHT NIKHTS" },
        { de: "Ich kümmere mich darum", ru: "I'll take care of it", tr: "ikh KÜM-uh-ruh mikh dah-ROOM" },
        { de: "Keine Panik", ru: "Don't panic", tr: "KY-nuh PAH-nik" },
        { de: "Alles ist unter Kontrolle", ru: "Everything is under control", tr: "AH-les ist OON-tah kon-TROL-uh" },
        { de: "Könnten Sie das bitte prüfen?", ru: "Could you please check this?", tr: "KÖN-ten zee dahs BIT-uh PRÜ-fen?" },
        { de: "Wir schaffen das", ru: "We've got this", tr: "veer SHAHF-en dahs" }
      ]
    }
  ];
  var SPRACHMIX_STORY = [
    {
      text: [
        "The morning at the office started like any other. The sun was gently lighting up ",
        { de: "den Schreibtisch", ru: "the desk" },
        ", and on it stood a cup of hot ",
        { de: "Kaffee", ru: "coffee" },
        ". I opened my laptop to check ",
        { de: "die E-Mails", ru: "the emails" },
        ". Everything was calm until I noticed one little detail."
      ]
    },
    {
      text: [
        "In the new contract there was ",
        { de: "ein kleiner Fehler", ru: "a small mistake" },
        ". The date was wrong. At first I felt ",
        { de: "Stress", ru: "stress" },
        ", but then I took a deep breath. I knew it was important to keep ",
        { de: "die Ruhe", ru: "the calm" },
        "."
      ]
    },
    {
      text: [
        "I went over to my colleague and said: “Look, here's something we need to ",
        { de: "korrigieren", ru: "correct" },
        ".” She smiled and said: “Of course, that's ",
        { de: "kein Problem", ru: "no problem" },
        ".” We quickly made the changes and sent ",
        { de: "das Dokument", ru: "the document" },
        " to the printer."
      ]
    },
    {
      text: [
        "Now everything was perfect. We finished before ",
        { de: "der Frist", ru: "the deadline" },
        ". This little incident reminded me that ",
        { de: "Zusammenarbeit", ru: "teamwork" },
        " can fix anything. The day went on with the feeling of a job well done and ",
        { de: "Erfolg", ru: "success" },
        "."
      ]
    }
  ];
  var DIALOGS_DATA = {
    short: {
      title: "Short: A quick check",
      lines: [
        { speaker: "Max", de: "Hast du die Akte überprüft?", ru: "Did you check the file?" },
        { speaker: "Lea", de: "Ja, alles ist korrekt.", ru: "Yes, everything is correct." },
        { speaker: "Max", de: "Super, danke für deine Hilfe.", ru: "Great, thanks for your help." },
        { speaker: "Lea", de: "Gerne, kein Problem.", ru: "Sure, no problem." }
      ]
    },
    medium: {
      title: "Medium: A typo in an email",
      lines: [
        { speaker: "Anna", de: "Entschuldigung, ich habe einen Fehler gemacht.", ru: "Excuse me, I made a mistake." },
        { speaker: "Boss", de: "Wo genau? Im Vertrag?", ru: "Where exactly? In the contract?" },
        { speaker: "Anna", de: "Nein, nur im Entwurf der E-Mail.", ru: "No, only in the draft of the email." },
        { speaker: "Boss", de: "Ach so. Das ist nicht schlimm.", ru: "Oh, I see. That's not so bad." },
        { speaker: "Anna", de: "Ich korrigiere es sofort.", ru: "I'll correct it right away." },
        { speaker: "Boss", de: "Danke, Anna. Gut aufgepasst.", ru: "Thanks, Anna. Good catch." }
      ]
    },
    long: {
      title: "Long: Right before a meeting",
      lines: [
        { speaker: "Lisa", de: "Hey, haben wir die Unterlagen für Müller?", ru: "Hey, do we have the documents for Müller?" },
        { speaker: "Tom", de: "Sie liegen auf deinem Tisch.", ru: "They're on your desk." },
        { speaker: "Lisa", de: "Warte... hier fehlt die Unterschrift vom Chef.", ru: "Wait... the boss's signature is missing here." },
        { speaker: "Tom", de: "Was? Das Meeting ist in zehn Minuten!", ru: "What? The meeting is in ten minutes!" },
        { speaker: "Lisa", de: "Bleib ruhig. Er ist noch im Büro.", ru: "Stay calm. He's still in the office." },
        { speaker: "Tom", de: "Ich laufe schnell zu ihm.", ru: "I'll run over to him quickly." },
        { speaker: "Lisa", de: "Gut, ich bereite den Konferenzraum vor.", ru: "Good, I'll get the conference room ready." },
        { speaker: "Tom", de: "Wir schaffen das, Lisa. Teamwork!", ru: "We've got this, Lisa. Teamwork!" },
        { speaker: "Lisa", de: "Genau. Atmen nicht vergessen!", ru: "Exactly. Don't forget to breathe!" }
      ]
    }
  };
  var QUIZ_DATA = [
    {
      question: "What's the polite way to tell a colleague they've made a mistake?",
      options: [
        "Du hast einen Fehler gemacht!",
        "Hier gibt es eine kleine Ungenauigkeit.",
        "Das ist alles falsch.",
        "Du bist nicht kompetent."
      ],
      correct: 1,
      explanation: "“Hier gibt es eine kleine Ungenauigkeit” (There's a small inaccuracy here) sounds gentle and professional, and it doesn't blame anyone directly."
    },
    {
      question: "Which verb means “to sign”?",
      options: [
        "Unterschreiben",
        "Unterhalten",
        "Unterstützen",
        "Unternehmen"
      ],
      correct: 0,
      explanation: "“Unterschreiben” comes from “schreiben” (to write). “Die Unterschrift” is the signature."
    },
    {
      question: "You've found a mistake and want to say “I'll take care of it.”",
      options: [
        "Ich mache das nicht.",
        "Ich kümmere mich darum.",
        "Das ist dein Problem.",
        "Ich gehe nach Hause."
      ],
      correct: 1,
      explanation: "“Sich kümmern um” is a wonderful verb. It means to take care of something or to take responsibility for a task."
    },
    {
      question: "What does “Die Frist” mean?",
      options: [
        "Breakfast",
        "Freedom",
        "Deadline / time limit",
        "Vacation"
      ],
      correct: 2,
      explanation: "In legal and office German, “die Frist” is the last date for getting something done."
    },
    {
      question: "How do you calm a colleague down?",
      options: [
        "Keine Panik",
        "Schneller!",
        "Das ist schrecklich",
        "Wir sind verloren"
      ],
      correct: 0,
      explanation: "“Keine Panik” and “Bleib ruhig” are great ways to lower the temperature at the office."
    },
    {
      question: "Pick the right translation: “Everything is under control.”",
      options: [
        "Alles ist gut",
        "Alles ist unter Kontrolle",
        "Alle sind hier",
        "Alles ist kaputt"
      ],
      correct: 1,
      explanation: "A direct and confident translation. Every professional should know this phrase."
    }
  ];
  var AFFIRMATIONS = [
    { text: "Ich bin kompetent.", ru: "I am competent." },
    { text: "Ich löse Probleme mit Leichtigkeit.", ru: "I solve problems with ease." },
    { text: "Meine Arbeit ist wertvoll.", ru: "My work is valuable." },
    { text: "Ich bleibe ruhig und fokussiert.", ru: "I stay calm and focused." },
    { text: "Ich spreche sicher Deutsch.", ru: "I speak German with confidence." }
  ];
  var useTTS = () => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const playTTS = async (text) => {
      if (loading) return;
      setLoading(true);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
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
        });
        if (!response.ok) throw new Error("TTS API Error");
        const data = await response.json();
        const pcmData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (pcmData) {
          const wavBlob = pcmToWav(pcmData);
          const audioUrl = URL.createObjectURL(wavBlob);
          if (audioRef.current) {
            audioRef.current.pause();
            URL.revokeObjectURL(audioRef.current.src);
          }
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          audio.play();
          audio.onended = () => setLoading(false);
        } else {
          setLoading(false);
        }
      } catch (e) {
        console.error(e);
        setLoading(false);
      }
    };
    return { playTTS, loading };
  };
  var SpeakButton = ({ text, className = "" }) => {
    const { playTTS, loading } = useTTS();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          playTTS(text);
        },
        className: `p-2 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center ${loading ? "bg-amber-100 text-amber-400" : "bg-white/50 hover:bg-white text-stone-600"} ${className}`,
        disabled: loading,
        children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-4 h-4 border-2 border-stone-400 border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
      }
    );
  };
  var Vocabulary = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-light text-stone-800 tracking-wide mb-2", children: "Wortschatz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 font-light", children: "Vocabulary for your success" })
      ] }),
      VOCAB_DATA.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/30 backdrop-blur-md rounded-[32px] p-6 shadow-sm border border-white/40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 text-stone-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-white/60 rounded-2xl shadow-sm text-amber-900/70", children: group.icon }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium tracking-wide", children: group.group })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "group relative bg-white/50 hover:bg-white/80 transition-all duration-300 rounded-[24px] p-4 flex items-center justify-between shadow-sm hover:shadow-md border border-transparent hover:border-white",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-medium text-stone-800 group-hover:text-amber-900 transition-colors", children: word.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-amber-800/60 font-medium mt-0.5 mb-1", children: word.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-stone-500 font-light", children: word.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: word.de })
            ]
          },
          wIdx
        )) })
      ] }, idx))
    ] });
  };
  var Sprachmix = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8 animate-slide-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-light text-stone-800 tracking-wide mb-2", children: "Die Geschichte" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 font-light", children: "A day at the office. Tap the German words." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl rounded-[32px] p-8 md:p-12 shadow-[0_8px_32px_rgba(200,190,180,0.2)] border border-white/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif text-stone-800 mb-8 text-center italic", children: "Der Morgen im Büro" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-stone-600 font-light", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.text.map((part, tIdx) => {
          if (typeof part === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, tIdx);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              className: "group relative cursor-pointer inline-flex items-center px-3 py-1 bg-amber-100/50 hover:bg-amber-200/50 text-amber-900 rounded-full transition-all duration-300 border border-amber-200/30",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium mr-2", children: part.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs opacity-50 group-hover:opacity-100 transition-opacity absolute -top-6 left-0 bg-white px-2 py-1 rounded-lg shadow-sm whitespace-nowrap pointer-events-none", children: part.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: part.de, className: "w-5 h-5 !p-0 bg-transparent hover:bg-transparent text-amber-800/60 hover:text-amber-800" })
              ]
            }
          ) }, tIdx);
        }) }, pIdx)) })
      ] })
    ] });
  };
  var Dialogs = () => {
    const [activeLevel, setActiveLevel] = (0, import_react4.useState)("medium");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-light text-stone-800 tracking-wide mb-2", children: "Gespräche" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 font-light", children: "Real situations, real reactions" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4 mb-8", children: ["short", "medium", "long"].map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveLevel(level),
          className: `px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeLevel === level ? "bg-stone-800 text-white shadow-lg scale-105" : "bg-white/40 text-stone-600 hover:bg-white/70"}`,
          children: level === "short" ? "Basic" : level === "medium" ? "Standard" : "Drama"
        },
        level
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white/30 backdrop-blur-xl rounded-[40px] p-8 shadow-sm border border-white/50 min-h-[400px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-xl text-stone-800 mb-8 font-serif italic opacity-80", children: DIALOGS_DATA[activeLevel].title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS_DATA[activeLevel].lines.map((line, idx) => {
          const isLeft = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${isLeft ? "items-start" : "items-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `
                  relative max-w-[85%] p-5 rounded-3xl text-sm md:text-base transition-transform hover:scale-[1.01]
                  ${isLeft ? "bg-white text-stone-800 rounded-bl-none shadow-sm" : "bg-stone-800/5 text-stone-800 rounded-br-none"}
                `, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs font-bold text-stone-400 mb-1 uppercase tracking-wider flex items-center gap-2", children: [
              line.speaker,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: line.de, className: "w-4 h-4 !p-0" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium mb-1 text-lg leading-snug", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-stone-500 font-light italic text-sm border-t border-black/5 pt-2 mt-2", children: line.ru })
          ] }) }, idx);
        }) })
      ] })
    ] });
  };
  var Quiz = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleAnswer = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      setShowResult(true);
      if (idx === QUIZ_DATA[currentQ].correct) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      setSelected(null);
      setShowResult(false);
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
      } else {
        setCurrentQ(0);
        setScore(0);
      }
    };
    const isFinished = currentQ === QUIZ_DATA.length - 1 && showResult;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto animate-slide-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-light text-stone-800 tracking-wide mb-2", children: "Prüfung" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 font-light", children: "Test yourself without stress" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl rounded-[40px] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-1.5 bg-stone-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "h-full bg-stone-800 transition-all duration-500 ease-out",
            style: { width: `${(currentQ + 1) / QUIZ_DATA.length * 100}%` }
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 md:p-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-block px-3 py-1 bg-stone-100 rounded-full text-xs font-bold text-stone-400 uppercase tracking-widest mb-6", children: [
            "Question ",
            currentQ + 1,
            " / ",
            QUIZ_DATA.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-medium text-stone-800 mb-8 leading-snug", children: QUIZ_DATA[currentQ].question }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mb-8", children: QUIZ_DATA[currentQ].options.map((opt, idx) => {
            let stateClass = "bg-white border-stone-100 hover:border-stone-300";
            if (selected !== null) {
              if (idx === QUIZ_DATA[currentQ].correct) stateClass = "bg-green-50 border-green-200 text-green-800";
              else if (idx === selected) stateClass = "bg-red-50 border-red-200 text-red-800";
              else stateClass = "opacity-50";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => handleAnswer(idx),
                disabled: selected !== null,
                className: `w-full text-left p-5 rounded-2xl border transition-all duration-300 text-lg flex items-center justify-between group ${stateClass} ${selected === null ? "shadow-sm hover:shadow-md hover:-translate-y-0.5" : ""}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  selected !== null && idx === QUIZ_DATA[currentQ].correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-600", size: 20 })
                ]
              },
              idx
            );
          }) }),
          showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in bg-stone-50 rounded-2xl p-6 border border-stone-100 mb-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-3 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-1 font-bold ${selected === QUIZ_DATA[currentQ].correct ? "text-green-600" : "text-stone-500"}`, children: selected === QUIZ_DATA[currentQ].correct ? "Correct!" : "Take note:" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-600 leading-relaxed text-sm md:text-base", children: QUIZ_DATA[currentQ].explanation })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQuestion,
              disabled: !showResult,
              className: `px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${showResult ? "bg-stone-800 text-white hover:bg-stone-700 shadow-lg" : "bg-stone-200 text-stone-400 cursor-not-allowed"}`,
              children: [
                isFinished ? "Finish" : "Next",
                " ",
                isFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 })
              ]
            }
          ) })
        ] })
      ] })
    ] });
  };
  var Affirmations = () => {
    const [activeIndices, setActiveIndices] = (0, import_react4.useState)([]);
    const { playTTS } = useTTS();
    const handleActivate = (idx, text) => {
      if (activeIndices.includes(idx)) return;
      setActiveIndices([...activeIndices, idx]);
      playTTS(text);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-full flex flex-col items-center justify-center animate-fade-in relative overflow-hidden rounded-[40px] min-h-[600px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 transition-all duration-1000 ease-in-out bg-gradient-to-br from-stone-50 via-[#fdfbf7] to-stone-100 ${activeIndices.length > 2 ? "opacity-100" : "opacity-80"}` }),
      activeIndices.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "absolute blur-[100px] rounded-full opacity-40 animate-pulse-slow pointer-events-none",
          style: {
            width: "300px",
            height: "300px",
            background: i % 2 === 0 ? "#E8D5C4" : "#D6E4E5",
            // Pastel warmth & cool
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 80}%`,
            animationDelay: `${i * 0.5}s`
          }
        },
        i
      )),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center space-y-12 w-full max-w-2xl px-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-light text-stone-800 tracking-wide mb-4 font-serif italic", children: "Meine Affirmationen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 font-light text-lg", children: "Put your confidence together. Click to switch it on." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-4 items-center", children: AFFIRMATIONS.map((item, idx) => {
          const isActive = activeIndices.includes(idx);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleActivate(idx, item.text),
              className: `
                  relative w-full md:w-[500px] p-6 rounded-2xl transition-all duration-700 ease-out border
                  flex items-center justify-between group
                  ${isActive ? "bg-white/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(215,200,190,0.4)] border-amber-100/50 translate-x-0 opacity-100 scale-100" : "bg-white/30 backdrop-blur-sm border-white/40 shadow-none hover:bg-white/50 hover:scale-[1.02] opacity-70"}
                `,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xl md:text-2xl transition-all duration-500 ${isActive ? "text-stone-800 font-medium tracking-wide" : "text-stone-400 font-light"}`, children: item.text }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm mt-1 transition-all duration-500 ${isActive ? "text-amber-800/60 opacity-100" : "opacity-0 h-0"}`, children: item.ru })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isActive ? "bg-amber-100 text-amber-600 rotate-0" : "bg-stone-100 text-stone-300 -rotate-90"}`, children: isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20 }) })
              ]
            },
            idx
          );
        }) }),
        activeIndices.length === AFFIRMATIONS.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in-up pt-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block p-4 rounded-full bg-white/50 backdrop-blur-md shadow-sm text-stone-600 font-light tracking-widest text-sm uppercase border border-white", children: "You're ready for success" }) })
      ] })
    ] });
  };
  var Hero = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "A minimalist, high-end office desk in a sunlit room, soft pastel tones, cream and beige, glass of water, expensive notebook, surreal floating german words 'Erfolg' and 'Ruhe', Pixar style, dreamy, soft focus, 8k render" }],
              parameters: { sampleCount: 1 }
            })
          });
          if (!response.ok) throw new Error("Image Gen Failed");
          const data = await response.json();
          const base64 = data.predictions?.[0]?.bytesBase64Encoded;
          if (base64) setImageUrl(`data:image/png;base64,${base64}`);
        } catch (e) {
          console.error("Hero generation failed, using fallback color", e);
        } finally {
          setLoading(false);
        }
      };
      generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-[400px] md:h-[500px] rounded-[48px] overflow-hidden shadow-2xl mb-12 bg-stone-200", children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-stone-100 animate-pulse text-stone-400 font-light tracking-widest", children: "GENERATING ATMOSPHERE..." }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Cozy Office", className: "w-full h-full object-cover animate-fade-in scale-105 hover:scale-100 transition-transform duration-[10s]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-[#F5F5F0] to-[#E8D5C4] flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-serif italic text-4xl text-stone-400 opacity-50", children: "Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-serif text-white mb-2 drop-shadow-lg tracking-wide", children: "Fehler im Dokument" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-100 text-lg md:text-xl font-light tracking-wider opacity-90", children: "The art of fixing mistakes with style." })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const renderContent = () => {
      switch (activeTab) {
        case "vocabulary":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, {});
        case "sprachmix":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprachmix, {});
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialogs, {});
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {});
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Affirmations, {});
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, {});
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F7F6F2] text-stone-800 font-sans selection:bg-amber-100 selection:text-amber-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-[#F7F6F2]/80 backdrop-blur-lg border-b border-stone-200/50 px-6 py-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-stone-800 rounded-lg flex items-center justify-center text-white font-serif italic", children: "S" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-serif tracking-wide text-stone-800", children: "Stellas Deutsch" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-1 md:gap-2 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-hide", children: [
          { id: "vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }), label: "Vocabulary" },
          { id: "sprachmix", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 18 }), label: "Story" },
          { id: "dialogs", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }), label: "Dialogues" },
          { id: "quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 18 }), label: "Quiz" },
          { id: "wow", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 18 }), label: "Mood" }
        ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `
                   px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-all duration-300 whitespace-nowrap
                   ${activeTab === tab.id ? "bg-stone-800 text-white shadow-md transform scale-105" : "bg-white/50 text-stone-500 hover:bg-white hover:text-stone-700"}
                 `,
            children: [
              tab.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })
            ]
          },
          tab.id
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-8 md:py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[500px]", children: renderContent() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full mt-8 bg-white/40 backdrop-blur-md border-t border-white/20 py-3 text-center z-40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-stone-400 font-light tracking-widest uppercase", children: "Made in 2026 by Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @import url('../app-kit/fonts/f97d28ec41.css');
        
        body {
          font-family: 'Inter', sans-serif;
        }
        h1, h2, h3, .font-serif {
          font-family: 'Playfair Display', serif;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
