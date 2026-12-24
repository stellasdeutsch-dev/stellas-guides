/* jobcenter-in-germany */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData3 = {
    name: "brain",
    size: 24,
    node: [
      ["path", { d: "M12 18V5", key: "adv99a" }],
      ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
      ["path", { d: "M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294", key: "8yzyd4" }],
      ["path", { d: "M17.996 5.125a4 4 0 0 1 2.526 5.77", key: "s06k2q" }],
      ["path", { d: "M18 18a4 4 0 0 0 2-7.465", key: "152b8r" }],
      ["path", { d: "M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517", key: "1nnhda" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }]
    ]
  };
  __iconData3.node;
  var Brain = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var FileText = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var MessageSquare = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/panels-top-left.mjs
  var __iconData10 = {
    name: "panels-top-left",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M9 21V9", key: "1oto5p" }]
    ],
    aliases: ["layout"]
  };
  __iconData10.node;
  var PanelsTopLeft = createLucideIcon(__iconData10);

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
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++, offset += 2) {
      view.setInt16(offset, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var fetchWithRetry = async (url, options, retries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (response.ok) return await response.json();
      } catch (e) {
        if (i === retries - 1) throw e;
      }
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  };
  var VOCABULARY = [
    { de: "das JobCenter", tr: "dahs JOB-sen-tah", ru: "Employment office" },
    { de: "die Arbeit", tr: "dee AR-beyet", ru: "Work" },
    { de: "der Berater", tr: "dair buh-RAH-tah", ru: "Adviser" },
    { de: "der Termin", tr: "dair tair-MEEN", ru: "Appointment" },
    { de: "das Formular", tr: "dahs for-moo-LAR", ru: "Form" },
    { de: "der Antrag", tr: "dair AHN-trahk", ru: "Application" },
    { de: "die Bewilligung", tr: "dee buh-VIL-ee-goong", ru: "Approval" },
    { de: "der Bescheid", tr: "dair buh-SHEYET", ru: "Official notice" },
    { de: "die Vermittlung", tr: "dee fair-MIT-loong", ru: "Job placement" },
    { de: "die Qualifikation", tr: "dee kvah-lee-fee-kah-tsee-OHN", ru: "Qualification" },
    { de: "die Arbeitslosigkeit", tr: "dee AR-beyets-loh-zikh-keyet", ru: "Unemployment" },
    { de: "das Grundsicherungsgeld", tr: "dahs GROONT-zikh-uh-roongs-gelt", ru: "Basic income support (formerly Bürgergeld)" },
    { de: "der Lebenslauf", tr: "dair LAY-bens-lowf", ru: "Résumé" },
    { de: "das Vorstellungsgespräch", tr: "dahs FOR-shtel-oongs-guh-shpraykh", ru: "Job interview" },
    { de: "die Krankenversicherung", tr: "dee KRAHNG-ken-fair-zikh-uh-roong", ru: "Health insurance" },
    { de: "die Sozialversicherung", tr: "dee zoh-tsee-AHL-fair-zikh-uh-roong", ru: "Social insurance" },
    { de: "der Mietvertrag", tr: "dair MEET-fair-trahk", ru: "Rental agreement" },
    { de: "der Kooperationsplan", tr: "dair koh-oh-peh-rah-tsee-OHNS-plahn", ru: "Cooperation plan (steps toward a job)" },
    { de: "die Maßnahme", tr: "dee MAHS-nah-muh", ru: "Training program" },
    { de: "die Umschulung", tr: "dee OOM-shoo-loong", ru: "Retraining" }
  ];
  var PHRASES = [
    { de: "Ich habe einen Termin.", tr: "ikh HAH-buh EYE-nen tair-MEEN", ru: "I have an appointment." },
    { de: "Ich suche eine Stelle.", tr: "ikh ZOO-khuh EYE-nuh SHTEL-uh", ru: "I'm looking for a job." },
    { de: "Können Sie mir helfen?", tr: "KÖN-en zee meer HEL-fen", ru: "Can you help me?" },
    { de: "Ich brauche ein Formular.", tr: "ikh BROW-khuh eyen for-moo-LAR", ru: "I need a form." },
    { de: "Wo ist mein Berater?", tr: "voh ist meyen buh-RAH-tah", ru: "Where is my adviser?" },
    { de: "Ich bin arbeitslos.", tr: "ikh bin AR-beyets-lohs", ru: "I'm unemployed." },
    { de: "Hier ist mein Lebenslauf.", tr: "heer ist meyen LAY-bens-lowf", ru: "Here is my résumé." },
    { de: "Wann bekomme ich Geld?", tr: "vahn buh-KOM-uh ikh GELT", ru: "When will I get the money?" },
    { de: "Ich verstehe das nicht.", tr: "ikh fair-SHTAY-uh dahs nikht", ru: "I don't understand this." },
    { de: "Sprechen Sie Russisch?", tr: "SHPREKH-en zee ROOS-ish", ru: "Do you speak Russian?" },
    { de: "Ich muss den Termin absagen.", tr: "ikh moos dayn tair-MEEN AHP-zah-gen", ru: "I have to cancel the appointment." },
    { de: "Darf ich jemanden mitbringen?", tr: "darf ikh YAY-mahn-den MIT-bring-en", ru: "May I bring someone with me?" },
    { de: "Das ist sehr wichtig.", tr: "dahs ist zair VIKH-tikh", ru: "This is very important." },
    { de: "Vielen Dank für Ihre Hilfe.", tr: "FEE-len dahnk für EE-ruh HIL-fuh", ru: "Thank you very much for your help." },
    { de: "Einen schönen Tag noch!", tr: "EYE-nen SHÖ-nen tahk nokh", ru: "Have a nice day!" }
  ];
  var DIALOGS = [
    {
      title: "Basic: At the front desk",
      level: "Easy",
      lines: [
        { speaker: "Besucher", de: "Guten Tag, ich habe einen Termin um 10 Uhr.", ru: "Good morning, I have an appointment at 10." },
        { speaker: "Empfang", de: "Guten Tag. Wie ist Ihr Name?", ru: "Good morning. What's your name?" },
        { speaker: "Besucher", de: "Mein Name ist Ivanov. Hier ist mein Ausweis.", ru: "My name is Ivanov. Here is my ID." },
        { speaker: "Empfang", de: "Danke. Nehmen Sie bitte Platz im Warteraum.", ru: "Thank you. Please have a seat in the waiting room." }
      ]
    },
    {
      title: "Intermediate: With the adviser",
      level: "Medium",
      lines: [
        { speaker: "Berater", de: "Guten Tag, Herr Ivanov. Was kann ich für Sie tun?", ru: "Good morning, Mr. Ivanov. What can I do for you?" },
        { speaker: "Besucher", de: "Ich möchte einen Antrag auf Grundsicherungsgeld stellen.", ru: "I'd like to apply for basic income support." },
        { speaker: "Berater", de: "Haben Sie Ihren Lebenslauf und den Mietvertrag dabei?", ru: "Do you have your résumé and your rental agreement with you?" },
        { speaker: "Besucher", de: "Ja, hier sind alle Dokumente.", ru: "Yes, here are all the documents." },
        { speaker: "Berater", de: "Gut. Wir müssen noch dieses Formular ausfüllen.", ru: "Good. We still have to fill out this form." }
      ]
    },
    {
      title: "Advanced: Solving a problem",
      level: "Hard",
      lines: [
        { speaker: "Besucher", de: "Guten Tag. Ich habe meinen Bescheid erhalten, aber ich verstehe ihn nicht.", ru: "Good morning. I received my notice, but I don't understand it." },
        { speaker: "Berater", de: "Was genau ist unklar?", ru: "What exactly is unclear?" },
        { speaker: "Besucher", de: "Der Betrag ist zu niedrig. Meine Miete wurde nicht vollständig berücksichtigt.", ru: "The amount is too low. My rent wasn't fully taken into account." },
        { speaker: "Berater", de: "Lassen Sie mich sehen... Ah, uns fehlt die aktuelle Nebenkostenabrechnung.", ru: "Let me see... Ah, we're missing the current statement of utility costs." },
        { speaker: "Besucher", de: "Ich kann diese Unterlagen morgen nachreichen.", ru: "I can bring those documents in tomorrow." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "What's the right way to say “I have an appointment”?",
      options: ["Ich habe einen Termin.", "Ich habe eine Termin.", "Ich bin ein Termin."],
      correct: 0,
      explanation: "The word “Termin” is masculine (der Termin). In the accusative (Akkusativ), “der” changes to “den” and “ein” to “einen.”"
    },
    {
      q: "What is a “Lebenslauf”?",
      options: ["Rental agreement", "Résumé", "Application"],
      correct: 1,
      explanation: "Lebenslauf (literally “the course of life”) is the standard German word for a résumé or CV."
    },
    {
      q: "What does “Antrag stellen” mean?",
      options: ["To be turned down", "To find a job", "To submit an application"],
      correct: 2,
      explanation: "A fixed expression: “einen Antrag stellen” means to formally submit a request or an application. At the JobCenter you do this for Grundsicherungsgeld, while Arbeitslosengeld is paid by the Agentur für Arbeit."
    },
    {
      q: "Where do you wait for your turn at the JobCenter?",
      options: ["Im Warteraum", "In der Küche", "Im Garten"],
      correct: 0,
      explanation: "The Warteraum is the waiting room (warten + Raum)."
    },
    {
      q: "Who is a “Berater”?",
      options: ["Employer", "Security guard", "Adviser"],
      correct: 2,
      explanation: "Berater comes from the verb “beraten” (to advise)."
    },
    {
      q: "What does “Bescheid” mean?",
      options: ["A complaint", "An official decision or notice", "A ticket"],
      correct: 1,
      explanation: "A Bescheid is an official document with a decision from a public office (for example, about your benefits)."
    }
  ];
  var SPRACHMIX_TEXT = [
    "Today I'm going to the {JobCenter}. I need to get some {Geld} because right now I'm {arbeitslos}.",
    "I have a {Termin} at 9 a.m. My {Berater} is a very strict man.",
    "I've brought my {Lebenslauf} and my new {Mietvertrag}. These are important {Dokumente} for my case.",
    "I hope my {Antrag} gets its {Bewilligung} soon. Life in Germany is one long quest!"
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isGeneratingImage, setIsGeneratingImage] = (0, import_react4.useState)(false);
    const [playingId, setPlayingId] = (0, import_react4.useState)(null);
    const [quizStep, setQuizStep] = (0, import_react4.useState)(0);
    const [quizScore, setQuizScore] = (0, import_react4.useState)(0);
    const [quizFinished, setQuizFinished] = (0, import_react4.useState)(false);
    const [quizFeedback, setQuizFeedback] = (0, import_react4.useState)(null);
    const [puzzleDoc, setPuzzleDoc] = (0, import_react4.useState)([]);
    const [puzzleTarget, setPuzzleTarget] = (0, import_react4.useState)([]);
    const [puzzleSuccess, setPuzzleSuccess] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      generateHero();
      initPuzzle();
    }, []);
    const generateHero = async () => {
      setIsGeneratingImage(true);
      try {
        const prompt = "A surreal Pixar-style 3D illustration of a friendly modern office in Germany, glowing documents floating in the air, soft morning light, cozy atmosphere, professional yet magical.";
        const result = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
          method: "POST",
          body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } })
        });
        if (result.predictions?.[0]?.bytesBase64Encoded) {
          setHeroImage(`data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`);
        }
      } catch (e) {
        console.error("Hero generation failed", e);
      } finally {
        setIsGeneratingImage(false);
      }
    };
    const playTTS = async (text, id) => {
      setPlayingId(id);
      try {
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `In German: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            }
          })
        });
        const pcmBase64 = response.candidates[0].content.parts[0].inlineData.data;
        const pcmData = new Int16Array(Uint8Array.from(atob(pcmBase64), (c) => c.charCodeAt(0)).buffer);
        const wavBlob = pcmToWav(pcmData);
        const audio = new Audio(URL.createObjectURL(wavBlob));
        audio.onended = () => setPlayingId(null);
        await audio.play();
      } catch (e) {
        console.error("TTS failed", e);
        setPlayingId(null);
      }
    };
    const initPuzzle = () => {
      const words = ["Ich", "möchte", "einen", "Antrag", "stellen"].sort(() => Math.random() - 0.5);
      setPuzzleDoc(words);
      setPuzzleTarget([]);
      setPuzzleSuccess(false);
    };
    const handlePuzzleClick = (word, fromSource) => {
      if (fromSource) {
        setPuzzleDoc((prev) => prev.filter((w) => w !== word));
        setPuzzleTarget((prev) => [...prev, word]);
      } else {
        setPuzzleTarget((prev) => prev.filter((w) => w !== word));
        setPuzzleDoc((prev) => [...prev, word]);
      }
    };
    (0, import_react4.useEffect)(() => {
      if (puzzleTarget.join(" ") === "Ich möchte einen Antrag stellen") {
        setPuzzleSuccess(true);
      }
    }, [puzzleTarget]);
    const NavButton = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => setActiveTab(id),
        className: `flex flex-col items-center justify-center p-3 transition-all duration-300 rounded-2xl ${activeTab === id ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105" : "text-slate-400 hover:bg-slate-100"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] mt-1 font-semibold uppercase tracking-wider", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 selection:bg-blue-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative h-64 md:h-80 rounded-[32px] overflow-hidden shadow-2xl bg-white group", children: [
        isGeneratingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-blue-500 animate-spin" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110", alt: "JobCenter Hero" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/30 backdrop-blur-[2px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-8 left-8 text-white", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold tracking-tight mb-2", children: "JobCenter DE" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-100 text-lg opacity-90 font-medium", children: "Your guide to the German job market" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "flex justify-between md:justify-center md:space-x-8 bg-white/80 backdrop-blur-xl p-2 rounded-[24px] sticky top-4 z-50 shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { id: "vocabulary", icon: BookOpen, label: "Words" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { id: "sprachmix", icon: PanelsTopLeft, label: "Mix" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { id: "dialogs", icon: MessageSquare, label: "Dialogs" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { id: "quiz", icon: Brain, label: "Quiz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { id: "exercise", icon: FileText, label: "Pro" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "min-h-[500px]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-12 animate-in slide-in-from-bottom-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-600" }),
              " Vocabulary by topic"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => playTTS(item.de, `v-${idx}`),
                className: "bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-95 flex justify-between items-center",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xl font-bold text-slate-800 flex items-center gap-2", children: [
                      item.de,
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: `text-blue-400 group-hover:text-blue-600 transition-colors ${playingId === `v-${idx}` ? "animate-bounce" : ""}` })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-blue-500 font-mono tracking-widest uppercase", children: item.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 font-medium", children: item.ru })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "text-slate-200 group-hover:text-blue-300 transition-colors" })
                ]
              },
              idx
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-amber-500" }),
              " Useful phrases"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-4", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => playTTS(item.de, `p-${idx}`),
                className: "bg-gradient-to-r from-white to-slate-50 p-5 rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-[0.98] flex items-center gap-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 text-white p-3 rounded-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20, className: playingId === `p-${idx}` ? "animate-pulse" : "" }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-bold text-slate-800", children: item.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-400 font-mono mb-1", children: item.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-600", children: item.ru })
                  ] })
                ]
              },
              idx
            )) })
          ] })
        ] }),
        activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-sm animate-in zoom-in-95", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-8 text-center", children: "A story at the JobCenter" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 leading-relaxed text-lg text-slate-700", children: SPRACHMIX_TEXT.map((line, idx) => {
            const parts = line.split(/\{(.*?)\}/);
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "p-4 rounded-2xl hover:bg-slate-50 transition-colors", children: parts.map((part, pIdx) => {
              const wordObj = VOCABULARY.find((v) => v.de === part) || PHRASES.find((v) => v.de === part);
              if (wordObj) {
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playTTS(wordObj.de, `s-${idx}-${pIdx}`),
                    className: `mx-1 px-3 py-1 rounded-full text-blue-700 font-bold border-b-2 border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all active:scale-90 ${playingId === `s-${idx}-${pIdx}` ? "bg-blue-600 text-white" : "bg-blue-50"}`,
                    children: part
                  },
                  pIdx
                );
              }
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, pIdx);
            }) }, idx);
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4 items-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "text-amber-500 shrink-0 mt-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-amber-800", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pro tip:" }),
              " Tap the blue words to hear how they sound. Try to remember what each word means right there in the sentence."
            ] })
          ] })
        ] }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "space-y-8 animate-in slide-in-from-right-4", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-900 p-6 flex justify-between items-center text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: dialog.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-3 py-1 rounded-full text-xs font-bold uppercase ${dialog.level === "Easy" ? "bg-green-500" : dialog.level === "Medium" ? "bg-blue-500" : "bg-purple-500"}`, children: dialog.level })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-24 shrink-0 font-bold text-blue-600 text-sm pt-1", children: [
              line.speaker,
              ":"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 space-y-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  onClick: () => playTTS(line.de, `d-${dIdx}-${lIdx}`),
                  className: "bg-slate-50 p-4 rounded-2xl rounded-tl-none cursor-pointer hover:bg-blue-50 transition-colors flex justify-between items-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-800 font-medium", children: line.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: `text-slate-300 group-hover:text-blue-400 ${playingId === `d-${dIdx}-${lIdx}` ? "text-blue-600" : ""}` })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-400 italic px-2", children: line.ru })
            ] })
          ] }, lIdx)) })
        ] }, dIdx)) }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-lg animate-in fade-in duration-500 min-h-[400px] flex flex-col justify-center", children: !quizFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold text-slate-400 uppercase tracking-widest", children: [
              "Question ",
              quizStep + 1,
              " / ",
              QUIZ_QUESTIONS.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-32 bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-blue-600 transition-all", style: { width: `${(quizStep + 1) / QUIZ_QUESTIONS.length * 100}%` } }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: QUIZ_QUESTIONS[quizStep].q }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-4", children: QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              disabled: !!quizFeedback,
              onClick: () => {
                const isCorrect = idx === QUIZ_QUESTIONS[quizStep].correct;
                setQuizFeedback(isCorrect ? "correct" : "wrong");
                if (isCorrect) setQuizScore((s) => s + 1);
              },
              className: `p-5 rounded-[20px] text-left transition-all border-2 flex justify-between items-center ${quizFeedback ? idx === QUIZ_QUESTIONS[quizStep].correct ? "bg-green-50 border-green-500 text-green-700" : quizFeedback === "wrong" && idx === QUIZ_QUESTIONS[quizStep].options.indexOf(opt) ? "bg-red-50 border-red-500 text-red-700" : "bg-white border-slate-100 opacity-50" : "bg-white border-slate-100 hover:border-blue-400 hover:shadow-md"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: opt }),
                quizFeedback && idx === QUIZ_QUESTIONS[quizStep].correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }),
                quizFeedback === "wrong" && idx === QUIZ_QUESTIONS[quizStep].options.indexOf(opt) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
              ]
            },
            idx
          )) }),
          quizFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-6 bg-blue-50 rounded-[20px] border border-blue-100 animate-in slide-in-from-top-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-blue-800 leading-relaxed", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "inline mr-2 mb-1", size: 18 }),
              " ",
              QUIZ_QUESTIONS[quizStep].explanation
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => {
                  if (quizStep < QUIZ_QUESTIONS.length - 1) {
                    setQuizStep((s) => s + 1);
                    setQuizFeedback(null);
                  } else {
                    setQuizFinished(true);
                  }
                },
                className: "mt-4 w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2",
                children: [
                  "Next ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 20 })
                ]
              }
            )
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center w-24 h-24 bg-blue-100 text-blue-600 rounded-full mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-3xl font-bold", children: "Quiz finished!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-500", children: [
            "Your score: ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-600 font-bold", children: [
              quizScore,
              " of ",
              QUIZ_QUESTIONS.length
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => {
                setQuizStep(0);
                setQuizScore(0);
                setQuizFinished(false);
                setQuizFeedback(null);
              },
              className: "bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all",
              children: "Try again"
            }
          )
        ] }) }),
        activeTab === "exercise" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "space-y-8 animate-in zoom-in-95", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-purple-100 p-3 rounded-2xl text-purple-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "Putting the papers together" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm font-medium uppercase tracking-tight", children: "Interactive phrase builder" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8 bg-slate-50 rounded-[24px] border-2 border-dashed border-slate-200 min-h-[200px] flex flex-col items-center justify-center space-y-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 font-medium italic", children: 'Build the phrase: “I\'d like to submit an application”' }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3 min-h-[60px] p-4 w-full bg-white rounded-2xl shadow-inner", children: puzzleTarget.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePuzzleClick(word, false),
                  className: "bg-blue-600 text-white px-5 py-2 rounded-xl font-bold shadow-md hover:bg-red-500 transition-all animate-in scale-in",
                  children: word
                },
                `t-${idx}`
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3 mt-8", children: puzzleDoc.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => handlePuzzleClick(word, true),
                  className: "bg-white border-2 border-slate-200 px-5 py-2 rounded-xl font-bold text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-all active:scale-90",
                  children: word
                },
                `s-${idx}`
              )) }),
              puzzleSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full text-center space-y-4 animate-in fade-in duration-1000", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-green-600 font-bold text-2xl", children: "Outstanding result! 🎊" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500", children: 'The phrase “Ich möchte einen Antrag stellen” is correct.' }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => {
                      playTTS("Ich möchte einen Antrag stellen", "puzzle");
                      initPuzzle();
                    },
                    className: "bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all",
                    children: "Play and start over"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-indigo-600 p-8 rounded-[32px] text-white flex flex-col justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-4", children: "Why does this matter?" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "opacity-80 text-sm leading-relaxed mb-6", children: 'At the JobCenter, the right word order makes sure people understand you correctly. Phrase builders train your “eye for grammar.”' }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase", children: "Grammar" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase", children: "Logic" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-4", children: "Your progress" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400", children: "VOCABULARY" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-bold text-blue-600", children: "85%" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-blue-600", style: { width: "85%" } }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400", children: "DIALOGS" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg font-bold text-indigo-600", children: "40%" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-indigo-600", style: { width: "40%" } }) })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-2", children: "Enjoy learning German anywhere, anytime." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-slate-900 tracking-widest uppercase", children: "Made in 2025 by Stellas Deutsch" })
      ] })
    ] }) });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
