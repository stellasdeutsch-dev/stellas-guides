/* taking-care-of-health */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData4 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData4.node;
  var CircleX = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/feather.mjs
  var __iconData6 = {
    name: "feather",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z",
          key: "15s9da"
        }
      ],
      ["path", { d: "M16 8 2 22", key: "vp34q" }],
      ["path", { d: "M17.488 15H9", key: "16yirz" }]
    ]
  };
  __iconData6.node;
  var Feather = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Heart = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Play = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Shield = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Sparkles = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Sun = createLucideIcon(__iconData12);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var apiKey = "local";
  var pcm16ToWav = (pcmData, sampleRate = 24e3) => {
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
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var VOCABULARY = [
    { de: "Die Krankenkasse", ru: "Больничная касса (страховая)", tr: "ди КрАн-кэн-кАс-сэ" },
    { de: "Die Versichertenkarte", ru: "Страховая карта", tr: "ди Фэр-зИ-хэр-тэн-кАр-тэ" },
    { de: "Der Termin", ru: "Приём / Встреча", tr: "дэа Тэр-мИн" },
    { de: "Der Arzt / Die Ärztin", ru: "Врач", tr: "дэа Артц / ди Эц-тын" },
    { de: "Die Praxis", ru: "Врачебный кабинет", tr: "ди ПрАк-сис" },
    { de: "Das Rezept", ru: "Рецепт (на лекарство)", tr: "дас Рэ-цЭпт" },
    { de: "Die Apotheke", ru: "Аптека", tr: "ди А-по-тЭ-кэ" },
    { de: "Die Schmerzen", ru: "Боли", tr: "ди ШмЭр-цэн" },
    { de: "Die Untersuchung", ru: "Обследование", tr: "ди Ун-та-зУ-хунг" },
    { de: "Gesund", ru: "Здоровый", tr: "гэ-зУнд" },
    { de: "Die Vorsorge", ru: "Профилактика", tr: "ди ФОа-зор-гэ" },
    { de: "Überweisen", ru: "Направить (к другому врачу)", tr: "ю-ба-вАй-зэн" },
    { de: "Der Beitrag", ru: "Взнос (страховой)", tr: "дэа БАй-трак" },
    { de: "Der Notfall", ru: "Экстренный случай", tr: "дэа НОт-фаль" },
    { de: "Die Impfung", ru: "Прививка", tr: "ди Им-пфунг" },
    { de: "Privat versichert", ru: "Застрахован частно", tr: "при-вАт фэр-зИ-хэрт" },
    { de: "Gesetzlich versichert", ru: "Застрахован государственно", tr: "гэ-зЭц-лихь фэр-зИ-хэрт" },
    { de: "Die Rechnung", ru: "Счёт", tr: "ди РЭхь-нунг" },
    { de: "Das Krankenhaus", ru: "Больница", tr: "дас КрАн-кэн-хАус" },
    { de: "Gute Besserung", ru: "Скорейшего выздоровления", tr: "гУ-тэ БЭ-сэ-рунг" }
  ];
  var PHRASES = [
    { de: "Ich möchte einen Termin vereinbaren.", ru: "Я хотела бы записаться на приём.", tr: "Ихь мЁхь-тэ Ай-нэн Тэр-мИн фэр-Айн-ба-рэн" },
    { de: "Hier ist meine Karte.", ru: "Вот моя карта.", tr: "Хиа ист мАй-нэ КАр-тэ" },
    { de: "Zahlt das die Krankenkasse?", ru: "Это оплачивает касса?", tr: "Цальт дас ди КрАн-кэн-кАс-сэ?" },
    { de: "Ich habe starke Schmerzen.", ru: "У меня сильные боли.", tr: "Ихь хА-бэ штАр-кэ ШмЭр-цэн" },
    { de: "Ist das dringend?", ru: "Это срочно?", tr: "Ист дас дрИн-гэнт?" },
    { de: "Ich brauche eine Krankschreibung.", ru: "Мне нужен больничный.", tr: "Ихь брАу-хэ Ай-нэ КрАнк-шрай-бунг" },
    { de: "Bitte nehmen Sie im Wartezimmer Platz.", ru: "Пожалуйста, присядьте в зале ожидания.", tr: "БИ-тэ нЭ-мэн зи им ВАр-тэ-ци-ма ПлАц" },
    { de: "Haben Sie Ihre Karte dabei?", ru: "У Вас есть с собой карта?", tr: "ХА-бэн Зи И-рэ КАр-тэ да-бАй?" },
    { de: "Das Medikament ist rezeptpflichtig.", ru: "Лекарство только по рецепту.", tr: "Дас Мэ-ди-ка-мЭнт ист рэ-цЭпт-пфлИхь-тихь" },
    { de: "Wie fühlen Sie sich?", ru: "Как Вы себя чувствуете?", tr: "Ви фЮ-лэн Зи зихь?" }
  ];
  var SPRACHMIX_DATA = [
    {
      text: "Утро началось с мягкого солнца. Я налила себе кофе и вспомнила, что мне нужно записаться к врачу. Ничего страшного, просто ",
      chunk: { de: "die Vorsorge", ru: "профилактика" }
    },
    {
      text: ". Я открыла кошелек и проверила, на месте ли ",
      chunk: { de: "die Versichertenkarte", ru: "страховая карта" }
    },
    {
      text: ". Она лежала в кармашке, блестя на солнце. В Германии без неё никуда! Я набрала номер праксиса. 'Guten Morgen', - сказала приятная девушка. 'Я бы хотела ",
      chunk: { de: "einen Termin vereinbaren", ru: "назначить встречу" }
    },
    {
      text: "'. Она спросила, есть ли у меня ",
      chunk: { de: "Schmerzen", ru: "боли" }
    },
    {
      text: ". Я ответила: 'Nein, ich bin ",
      chunk: { de: "gesund", ru: "здорова" }
    },
    {
      text: ", это просто контроль'. Мы выбрали удобное время. Я положила трубку и почувствовала гордость. Забота о себе – это важно. Теперь можно спокойно допить кофе и пожелать себе ",
      chunk: { de: "einen schönen Tag", ru: "хорошего дня" }
    },
    { text: "." }
  ];
  var DIALOGS = [
    {
      id: 1,
      level: "Легкий (Soft)",
      scenario: "На ресепшене (An der Rezeption)",
      lines: [
        { speaker: "Praxis", textDe: "Praxis Dr. Müller, guten Morgen.", textRu: "Праксис доктора Мюллера, доброе утро." },
        { speaker: "Anna", textDe: "Guten Morgen! Ich möchte einen Termin, bitte.", textRu: "Доброе утро! Я бы хотела записаться на прием, пожалуйста." },
        { speaker: "Praxis", textDe: "Gerne. Haben Sie Schmerzen?", textRu: "С удовольствием. У Вас есть боли?" },
        { speaker: "Anna", textDe: "Nein, es ist nur eine Kontrolle.", textRu: "Нет, это просто проверка (контроль)." },
        { speaker: "Praxis", textDe: "Gut. Kommen Sie am Montag um 10 Uhr.", textRu: "Хорошо. Приходите в понедельник в 10 утра." }
      ]
    },
    {
      id: 2,
      level: "Средний (Standard)",
      scenario: "В аптеке (In der Apotheke)",
      lines: [
        { speaker: "Apotheker", textDe: "Hallo! Wie kann ich Ihnen helfen?", textRu: "Здравствуйте! Чем могу помочь?" },
        { speaker: "Lea", textDe: "Hallo. Ich habe hier ein Rezept von meinem Arzt.", textRu: "Привет. У меня рецепт от моего врача." },
        { speaker: "Apotheker", textDe: "Zeigen Sie mal... Okay. Das Medikament haben wir da.", textRu: "Покажите-ка... Окей. Это лекарство у нас есть." },
        { speaker: "Lea", textDe: "Muss ich etwas zuzahlen?", textRu: "Мне нужно что-то доплачивать?" },
        { speaker: "Apotheker", textDe: "Ja, die Rezeptgebühr beträgt 5 Euro.", textRu: "Да, сбор за рецепт составляет 5 евро." },
        { speaker: "Lea", textDe: "Alles klar, hier bitte.", textRu: "Всё ясно, вот пожалуйста." }
      ]
    },
    {
      id: 3,
      level: "Длинный (Story)",
      scenario: "Забытая карта (Die vergessene Karte)",
      lines: [
        { speaker: "Max", textDe: "Guten Tag, ich habe einen Termin um 14 Uhr.", textRu: "Добрый день, у меня запись на 14:00." },
        { speaker: "Assistentin", textDe: "Guten Tag. Ihre Versichertenkarte, bitte.", textRu: "Добрый день. Вашу карту страхования, пожалуйста." },
        { speaker: "Max", textDe: "Oh nein... ich glaube, ich habe sie vergessen!", textRu: "О нет... мне кажется, я её забыл!" },
        { speaker: "Assistentin", textDe: "Kein Stress. Sind Sie bei uns schon Patient?", textRu: "Без стресса. Вы уже наш пациент?" },
        { speaker: "Max", textDe: "Ja, ich war letztes Jahr hier.", textRu: "Да, я был здесь в прошлом году." },
        { speaker: "Assistentin", textDe: "Dann ist es okay. Bringen Sie die Karte einfach nächstes Mal mit.", textRu: "Тогда всё в порядке. Просто принесите карту в следующий раз." },
        { speaker: "Max", textDe: "Vielen Dank! Das ist sehr nett.", textRu: "Большое спасибо! Это очень мило." },
        { speaker: "Assistentin", textDe: "Gerne. Nehmen Sie bitte im Wartezimmer Platz.", textRu: "Пожалуйста. Займите место в зале ожидания." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Как вежливо сказать 'Я хочу записаться к врачу'?",
      options: [
        "Ich will zum Arzt.",
        "Ich möchte einen Termin vereinbaren.",
        "Arzt, jetzt!",
        "Haben Sie Zeit?"
      ],
      correct: 1,
      explanation: "Конструкция 'Ich möchte...' (Я бы хотел) звучит гораздо мягче и вежливее, чем прямое 'Ich will' (Я хочу). Глагол 'vereinbaren' означает 'договориться/согласовать'."
    },
    {
      question: "Что такое 'Die Versichertenkarte'?",
      options: [
        "Кредитная карта",
        "Карта метро",
        "Страховая медицинская карта",
        "Рецепт на лекарство"
      ],
      correct: 2,
      explanation: "Это главное слово темы! Versichertenkarte – это чип-карта, которую выдает ваша страховая (Krankenkasse). Без неё в Германии сложно попасть к врачу."
    },
    {
      question: "Врач спрашивает: 'Haben Sie Schmerzen?'. Что это значит?",
      options: [
        "У Вас есть боли?",
        "Вы шутите?",
        "У Вас есть страховка?",
        "Вы ели сладкое?"
      ],
      correct: 0,
      explanation: "Der Schmerz (мн. ч. Schmerzen) – это боль. Врач хочет узнать, что именно вас беспокоит."
    },
    {
      question: "Если вы желаете кому-то выздоровления, вы скажете...",
      options: [
        "Guten Appetit",
        "Gute Reise",
        "Gute Besserung",
        "Viel Spaß"
      ],
      correct: 2,
      explanation: "'Gute Besserung' – универсальное, теплое пожелание скорейшего выздоровления."
    },
    {
      question: "Как называется 'аптека' по-немецки?",
      options: [
        "Die Bibliothek",
        "Die Apotheke",
        "Die Diskothek",
        "Der Supermarkt"
      ],
      correct: 1,
      explanation: "Слово греческого происхождения. Die Apotheke. Запомнить легко, звучит почти как по-русски!"
    },
    {
      question: "Слово 'Gesetzlich' в контексте страховки означает:",
      options: [
        "Частная",
        "Дорогая",
        "Государственная (по закону)",
        "Бесплатная"
      ],
      correct: 2,
      explanation: "Gesetz – это закон. Gesetzliche Krankenversicherung – это государственная (обязательная) страховка, которая есть у большинства людей."
    }
  ];
  var AFFIRMATIONS = [
    { de: "Ich bin gesund und stark.", ru: "Я здорова и сильна.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-6 h-6 text-amber-500" }) },
    { de: "Ich sorge gut für mich.", ru: "Я хорошо забочусь о себе.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-6 h-6 text-rose-400" }) },
    { de: "Mein Körper heilt schnell.", ru: "Моё тело быстро исцеляется.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6 text-emerald-400" }) },
    { de: "Ich bin sicher und ruhig.", ru: "Я в безопасности и спокойна.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-6 h-6 text-blue-400" }) },
    { de: "Ich atme tief ein.", ru: "Я делаю глубокий вдох.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feather, { className: "w-6 h-6 text-violet-400" }) },
    { de: "Alles wird gut.", ru: "Всё будет хорошо.", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { className: "w-6 h-6 text-orange-400" }) }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(false);
    const [audioUrl, setAudioUrl] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setIsGeneratingImg(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy, medical insurance card on table but aesthetic" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setIsGeneratingImg(false);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text) => {
      if (isPlaying) return;
      setIsPlaying(true);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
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
        const data = await response.json();
        if (data.candidates && data.candidates[0].content.parts[0].inlineData) {
          const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavUrl = pcm16ToWav(bytes.buffer);
          if (audioRef.current) {
            audioRef.current.src = wavUrl;
            audioRef.current.play();
            audioRef.current.onended = () => setIsPlaying(false);
          }
        } else {
          setIsPlaying(false);
        }
      } catch (e) {
        console.error("TTS failed", e);
        setIsPlaying(false);
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, isPlaying });
        case "story":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { playTTS, isPlaying });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, isPlaying });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowAffirmations, { playTTS, isPlaying });
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-50 font-sans text-stone-800 selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef, className: "hidden" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full relative bg-gradient-to-b from-rose-50 to-stone-50 pt-8 pb-12 px-4 rounded-b-[40px] shadow-sm mb-6 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 z-10 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-4 text-center md:text-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 bg-white/60 backdrop-blur-md rounded-full text-sm font-medium text-stone-600 shadow-sm border border-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14, className: "text-amber-400" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stellas Deutsch" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight text-stone-800 leading-tight", children: [
            "Забота о здоровье ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300", children: "на немецком" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 text-lg max-w-md mx-auto md:mx-0", children: "Уютное пространство для изучения темы страхования. Без стресса, с любовью к себе." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0", children: [
          isGeneratingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full rounded-[32px] bg-stone-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "animate-spin text-stone-400" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "img",
            {
              src: heroImage,
              alt: "Cozy Insurance Vibes",
              className: "w-full h-full object-cover rounded-[32px] shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-500 border-4 border-white"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full rounded-[32px] bg-rose-100 flex items-center justify-center text-rose-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Image Placeholder" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-4 -right-4 w-12 h-12 bg-orange-100 rounded-full blur-xl opacity-60" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-4 -left-4 w-16 h-16 bg-teal-100 rounded-full blur-xl opacity-60" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-4 z-50 max-w-fit mx-auto bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg shadow-stone-200/50 rounded-full p-1.5 mb-10 overflow-x-auto flex gap-1", children: [
        { id: "vocab", label: "Словарь", icon: BookOpen },
        { id: "story", label: "История", icon: Feather },
        { id: "dialogs", label: "Диалоги", icon: MessageCircle },
        { id: "quiz", label: "Квиз", icon: CircleCheck },
        { id: "wow", label: "Ритуал", icon: Heart }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `
              flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300
              ${activeTab === tab.id ? "bg-stone-800 text-white shadow-md transform scale-105" : "text-stone-500 hover:bg-stone-100 hover:text-stone-700"}
            `,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "whitespace-nowrap", children: tab.label })
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-4xl mx-auto px-4 pb-20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fadeIn", children: renderContent() }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full bg-white/50 backdrop-blur-sm border-t border-stone-100 py-6 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-stone-400 font-medium tracking-widest uppercase", children: "Сделано 2025 Stellas Deutsch • Boho Education" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      ` })
    ] });
  };
  var VocabularySection = ({ playTTS, isPlaying }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-1 bg-rose-300 rounded-full" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-stone-700", children: [
            "Wortschatz ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-stone-400 text-lg font-normal", children: "Словарь" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, playTTS, isPlaying }, idx)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-1 bg-teal-300 rounded-full" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-stone-700", children: [
            "Sätze ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-stone-400 text-lg font-normal", children: "Фразы" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, isPhrase: true, playTTS, isPlaying }, idx)) })
      ] })
    ] });
  };
  var VocabCard = ({ item, isPhrase = false, playTTS, isPlaying }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick: () => playTTS(item.de),
      disabled: isPlaying,
      className: `
      group relative flex flex-col text-left p-5 rounded-[24px] bg-white border border-white shadow-sm hover:shadow-xl hover:shadow-rose-100/50 transition-all duration-300 hover:scale-[1.02]
      ${isPhrase ? "bg-gradient-to-br from-white to-stone-50" : ""}
    `,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 text-stone-300 group-hover:text-rose-400 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-bold text-stone-800 mb-1 ${isPhrase ? "text-lg" : "text-xl"}`, children: item.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-stone-500 text-sm mb-3 font-medium", children: item.ru }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-auto pt-3 border-t border-stone-100 w-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-stone-400 font-mono tracking-wide uppercase", children: item.tr }) })
      ]
    }
  );
  var SprachmixSection = ({ playTTS, isPlaying }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-[32px] p-8 md:p-12 shadow-xl shadow-stone-200/40 border border-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-50 -z-10 translate-x-1/2 -translate-y-1/2" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-stone-800 mb-2", children: "Утренний ритуал" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500", children: "Нажимай на выделенные слова, чтобы услышать их." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "leading-loose text-lg text-stone-700 font-light", children: SPRACHMIX_DATA.map((part, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react4.default.Fragment, { children: [
        part.text,
        part.chunk && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playTTS(part.chunk.de),
            disabled: isPlaying,
            className: "inline-flex items-center mx-1 px-3 py-1 rounded-full bg-white border border-rose-100 shadow-sm text-rose-600 font-medium hover:bg-rose-50 hover:scale-105 transition-all cursor-pointer",
            children: [
              part.chunk.de,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-1 opacity-50" })
            ]
          }
        )
      ] }, idx)) })
    ] });
  };
  var DialogsSection = ({ playTTS, isPlaying }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 justify-center", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-4 py-2 rounded-full text-sm transition-all ${activeDialog === idx ? "bg-rose-200 text-rose-900 font-medium" : "bg-white text-stone-500 hover:bg-stone-100"}`,
          children: d.level
        },
        d.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 md:p-8 shadow-lg shadow-stone-200/50 border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 pb-4 border-b border-stone-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-stone-800", children: DIALOGS[activeDialog].scenario }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: `flex flex-col ${idx % 2 === 0 ? "items-start" : "items-end"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-stone-400 mb-1 px-2", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => playTTS(line.textDe),
                  disabled: isPlaying,
                  className: `
                  max-w-[85%] p-4 rounded-2xl text-left transition-all hover:shadow-md
                  ${idx % 2 === 0 ? "bg-stone-50 rounded-tl-none text-stone-800" : "bg-rose-50 rounded-tr-none text-rose-900"}
                `,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-medium mb-1 flex items-center gap-2", children: [
                      line.textDe,
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "opacity-40" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm opacity-70 border-t border-black/5 pt-1 mt-1", children: line.textRu })
                  ]
                }
              )
            ]
          },
          idx
        )) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      setSelected(idx);
      setShowExplanation(true);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setShowExplanation(false);
      }
    };
    const isCorrect = selected === QUIZ_DATA[currentQ].correct;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-xl border border-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-stone-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-rose-300 transition-all duration-500",
          style: { width: `${(currentQ + 1) / QUIZ_DATA.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold tracking-widest text-stone-400 uppercase", children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl md:text-2xl font-bold text-stone-800 mt-2", children: QUIZ_DATA[currentQ].question })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: QUIZ_DATA[currentQ].options.map((opt, idx) => {
        let btnClass = "w-full p-4 rounded-xl text-left border-2 transition-all font-medium ";
        if (selected === null) {
          btnClass += "border-stone-100 bg-stone-50 text-stone-600 hover:border-rose-200 hover:bg-white";
        } else if (idx === QUIZ_DATA[currentQ].correct) {
          btnClass += "border-emerald-200 bg-emerald-50 text-emerald-800";
        } else if (idx === selected) {
          btnClass += "border-rose-200 bg-rose-50 text-rose-800";
        } else {
          btnClass += "border-transparent opacity-50";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => !showExplanation && handleSelect(idx),
            className: btnClass,
            children: opt
          },
          idx
        );
      }) }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 p-5 rounded-2xl animate-fadeIn ${isCorrect ? "bg-emerald-50/50" : "bg-rose-50/50"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
        isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-emerald-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-rose-500 shrink-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `font-bold mb-1 ${isCorrect ? "text-emerald-800" : "text-rose-800"}`, children: isCorrect ? "Верно!" : "Почти..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-700 text-sm leading-relaxed", children: QUIZ_DATA[currentQ].explanation }),
          currentQ < QUIZ_DATA.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQ,
              className: "mt-4 flex items-center gap-2 text-sm font-bold text-stone-800 hover:text-rose-500 transition-colors",
              children: [
                "Дальше ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
              ]
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 text-sm font-bold text-stone-800", children: "Квиз пройден! Ты молодец!" })
        ] })
      ] }) })
    ] }) });
  };
  var WowAffirmations = ({ playTTS, isPlaying }) => {
    const [myRitual, setMyRitual] = (0, import_react4.useState)([]);
    const toggleAffirmation = (item) => {
      if (myRitual.some((r) => r.de === item.de)) {
        setMyRitual(myRitual.filter((r) => r.de !== item.de));
      } else {
        if (myRitual.length < 3) {
          setMyRitual([...myRitual, item]);
        }
      }
    };
    const playRitual = async () => {
      const text = "Hier ist dein Gesundheits-Ritual. " + myRitual.map((r) => r.de).join(". ") + ". Atme tief ein.";
      await playTTS(text);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800 mb-2", children: "Moodboard Здоровья" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 max-w-md mx-auto", children: "Выбери 3 фразы, которые тебе сейчас нужны. Создай свою аудио-настройку на немецком." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: AFFIRMATIONS.map((aff, idx) => {
        const isSelected = myRitual.some((r) => r.de === aff.de);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => toggleAffirmation(aff),
            className: `
                relative p-6 rounded-[28px] border-2 transition-all duration-500 flex flex-col items-center gap-3
                ${isSelected ? "border-rose-300 bg-rose-50 scale-105 shadow-xl" : "border-transparent bg-white shadow-sm hover:shadow-md hover:scale-102"}
              `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `
                p-3 rounded-full 
                ${isSelected ? "bg-white shadow-inner" : "bg-stone-50"}
              `, children: aff.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-stone-800 text-sm", children: aff.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-stone-400", children: aff.ru }),
              isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3 text-rose-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 16, fill: "currentColor" }) })
            ]
          },
          idx
        );
      }) }),
      myRitual.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fadeIn w-full max-w-sm px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-stone-800/90 backdrop-blur-md text-white p-4 rounded-3xl shadow-2xl flex items-center justify-between border border-stone-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex -space-x-2 pl-2", children: myRitual.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-rose-200 border-2 border-stone-800 flex items-center justify-center text-stone-800 text-xs", children: i + 1 }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-medium pr-4", children: [
          myRitual.length,
          "/3 выбрано"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playRitual,
            disabled: isPlaying,
            className: "bg-white text-stone-900 px-6 py-2 rounded-full font-bold text-sm hover:bg-rose-200 transition-colors flex items-center gap-2",
            children: [
              isPlaying ? "Слушаем..." : "Слушать",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, fill: "currentColor" })
            ]
          }
        )
      ] }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
