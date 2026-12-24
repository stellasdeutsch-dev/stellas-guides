/* jobcenter-consultant-talk */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData2 = {
    name: "brain-circuit",
    size: 24,
    node: [
      ["path", { d: "M12 13h4", key: "1ku699" }],
      ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
      ["path", { d: "M12 8h8", key: "1lhi5i" }],
      ["path", { d: "M12 9a4.17 4.17 0 0 1-3 4", key: "yn8q3b" }],
      ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }],
      ["path", { d: "M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518", key: "153aqy" }],
      ["circle", { cx: "16", cy: "13", r: ".5", fill: "currentColor", key: "171pis" }],
      ["circle", { cx: "18", cy: "3", r: ".5", fill: "currentColor", key: "18rz9o" }],
      ["circle", { cx: "20", cy: "21", r: ".5", fill: "currentColor", key: "bowvmt" }],
      ["circle", { cx: "20", cy: "8", r: ".5", fill: "currentColor", key: "1hyp5r" }]
    ]
  };
  __iconData2.node;
  var BrainCircuit = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData3 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData3.node;
  var Briefcase = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData6 = {
    name: "graduation-cap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
          key: "j76jl0"
        }
      ],
      ["path", { d: "M22 10v6", key: "1lu8f3" }],
      ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
    ]
  };
  __iconData6.node;
  var GraduationCap = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Layers = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData8 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData8.node;
  var LoaderCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var MessageCircle = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trophy.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Trophy = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Zap = createLucideIcon(__iconData13);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (value, sampleRate) => {
    const recordData = value;
    const wavLen = 44 + recordData.length * 2;
    const buffer = new ArrayBuffer(wavLen);
    const view = new DataView(buffer);
    const writeString = (view2, offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset2 + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + recordData.length * 2, true);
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
    view.setUint32(40, recordData.length * 2, true);
    let offset = 44;
    for (let i = 0; i < recordData.length; i++) {
      const s = Math.max(-1, Math.min(1, recordData[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      offset += 2;
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) {
          throw new Error("Too Many Requests");
        }
        throw new Error(`HTTP Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        await new Promise((res) => setTimeout(res, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  var shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };
  var VOCABULARY = [
    { de: "der Termin", ru: "appointment", tr: "dair tair-MEEN" },
    { de: "die Bewerbung", ru: "job application", tr: "dee buh-VAIR-boong" },
    { de: "der Lebenslauf", ru: "résumé", tr: "dair LAY-bens-lowf" },
    { de: "das Grundsicherungsgeld", ru: "basic income support (formerly Bürgergeld)", tr: "dahs GROONT-zikh-uh-roongs-gelt" },
    { de: "die Maßnahme", ru: "training program (course)", tr: "dee MAHS-nah-muh" },
    { de: "der Berater", ru: "adviser", tr: "dair buh-RAH-tah" },
    { de: "die Unterlagen", ru: "documents", tr: "dee OON-tah-lah-gen" },
    { de: "der Antrag", ru: "official application (for something)", tr: "dair AHN-trahk" },
    { de: "ausfüllen", ru: "to fill out", tr: "OWS-fül-en" },
    { de: "die Umschulung", ru: "retraining", tr: "dee OOM-shoo-loong" },
    { de: "die Unterstützung", ru: "support", tr: "dee oon-tah-SHTÜT-soong" },
    { de: "der Arbeitgeber", ru: "employer", tr: "dair AR-beyet-gay-bah" },
    { de: "die Stelle", ru: "position / job opening", tr: "dee SHTEL-uh" },
    { de: "fördern", ru: "to promote / to fund", tr: "FÖR-dairn" },
    { de: "die Vermittlung", ru: "placement (help finding a job)", tr: "dee fair-MIT-loong" },
    { de: "arbeitslos", ru: "unemployed", tr: "AR-beyets-lohs" },
    { de: "der Bescheid", ru: "decision (in writing)", tr: "dair buh-SHEYET" },
    { de: "die Einladung", ru: "invitation", tr: "dee EYEN-lah-doong" },
    { de: "verfügbar", ru: "available (for work)", tr: "fair-FÜK-bar" },
    { de: "die Kostenübernahme", ru: "covering the costs", tr: "dee KOS-ten-ü-bah-nah-muh" }
  ];
  var PHRASES = [
    { de: "Ich habe einen Termin um 10 Uhr.", ru: "I have an appointment at 10.", tr: "ikh HAH-buh EYE-nen tair-MEEN oom tsayn oor" },
    { de: "Können Sie mir helfen?", ru: "Can you help me?", tr: "KÖN-en zee meer HEL-fen?" },
    { de: "Ich suche eine Vollzeitstelle.", ru: "I'm looking for a full-time job.", tr: "ikh ZOO-khuh EYE-nuh FOL-tseyet-shtel-uh" },
    { de: "Welche Unterlagen brauchen Sie?", ru: "Which documents do you need?", tr: "VEL-khuh OON-tah-lah-gen BROW-khen zee?" },
    { de: "Ich möchte einen Antrag stellen.", ru: "I'd like to submit an application.", tr: "ikh MÖKH-tuh EYE-nen AHN-trahk SHTEL-en" },
    { de: "Ich habe Erfahrung als...", ru: "I have experience as...", tr: "ikh HAH-buh air-FAH-roong ahls..." },
    { de: "Wann bekomme ich den Bescheid?", ru: "When will I get the decision?", tr: "vahn buh-KOM-uh ikh dayn buh-SHEYET?" },
    { de: "Ist diese Weiterbildung gefördert?", ru: "Is this training course funded?", tr: "ist DEE-zuh VEYE-tah-bil-doong guh-FÖR-dairt?" },
    { de: "Ich bin seit einem Monat arbeitslos.", ru: "I've been unemployed for a month.", tr: "ikh bin zeyet EYE-nem MOH-naht AR-beyets-lohs" },
    { de: "Hier ist mein Lebenslauf.", ru: "Here is my résumé.", tr: "heer ist meyen LAY-bens-lowf" },
    { de: "Ich brauche einen Bildungsgutschein.", ru: "I need a training voucher.", tr: "ikh BROW-khuh EYE-nen BIL-doongs-goot-sheyen" },
    { de: "Können wir den Termin verschieben?", ru: "Can we move the appointment?", tr: "KÖN-en veer dayn tair-MEEN fair-SHEE-ben?" },
    { de: "Ich spreche noch nicht gut Deutsch.", ru: "I don't speak German very well yet.", tr: "ikh SHPREKH-uh nokh nikht goot doytsh" },
    { de: "Wie fülle ich dieses Formular aus?", ru: "How do I fill out this form?", tr: "vee FÜL-uh ikh DEE-zes for-moo-LAR ows?" },
    { de: "Danke für Ihre Beratung.", ru: "Thank you for your advice.", tr: "DAHNG-kuh für EE-ruh buh-RAH-toong" }
  ];
  var DIALOGS = [
    {
      level: "Basic: At the front desk",
      content: [
        { speaker: "Ich", text: "Guten Tag. Ich habe einen Termin um 9 Uhr.", ru: "Good morning. I have an appointment at 9." },
        { speaker: "Empfang", text: "Guten Tag. Wie ist Ihr Name?", ru: "Good morning. What's your name?" },
        { speaker: "Ich", text: "Mein Name ist Petrov.", ru: "My name is Petrov." },
        { speaker: "Empfang", text: "Alles klar. Bitte nehmen Sie im Wartebereich Platz.", ru: "All right. Please have a seat in the waiting area." }
      ]
    },
    {
      level: "Intermediate: Going over the résumé",
      content: [
        { speaker: "Berater", text: "Haben Sie Ihren Lebenslauf dabei?", ru: "Do you have your résumé with you?" },
        { speaker: "Ich", text: "Ja, hier sind meine Unterlagen.", ru: "Yes, here are my documents." },
        { speaker: "Berater", text: "Gut. Welche Erfahrung haben Sie?", ru: "Good. What experience do you have?" },
        { speaker: "Ich", text: "Ich habe 5 Jahre als Ingenieur gearbeitet.", ru: "I worked as an engineer for 5 years." },
        { speaker: "Berater", text: "Das ist sehr gut. Wir müssen Ihre Zeugnisse anerkennen lassen.", ru: "That's very good. We need to get your certificates officially recognized." }
      ]
    },
    {
      level: "Advanced: Asking for a course",
      content: [
        { speaker: "Ich", text: "Ich möchte gerne einen Deutschkurs besuchen.", ru: "I'd like to take a German course." },
        { speaker: "Berater", text: "Warum ist dieser Kurs wichtig für Ihre Integration?", ru: "Why is this course important for your integration?" },
        { speaker: "Ich", text: "Ohne Deutsch finde ich keine Arbeit. Ich brauche das Zertifikat B2.", ru: "Without German I won't find a job. I need the B2 certificate." },
        { speaker: "Berater", text: "Verstehe. Wenn Sie eine Zusage der Sprachschule bringen, kann ich die Kosten übernehmen.", ru: "I see. If you bring a confirmation from the language school, I can cover the costs." },
        { speaker: "Ich", text: "Vielen Dank! Ich bringe die Zusage morgen.", ru: "Thank you very much! I'll bring the confirmation tomorrow." }
      ]
    }
  ];
  var QUIZ = [
    {
      q: "How do you politely say “I want money” at the JobCenter?",
      options: ["Ich will Geld.", "Ich möchte einen Antrag auf Grundsicherungsgeld stellen.", "Geben Sie mir Euro."],
      correct: 1,
      explanation: "In German, “Ich will” sounds rude, like a child making demands. “Ich möchte einen Antrag stellen” is the official and polite way to put it. You apply for Arbeitslosengeld at the Agentur für Arbeit, not here."
    },
    {
      q: "What is “der Lebenslauf”?",
      options: ["A vacation request", "A résumé", "A shopping list"],
      correct: 1,
      explanation: "“Der Lauf” is a run or a course, “das Leben” is life. The course of your life = your résumé."
    },
    {
      q: "Which word is missing: “Ich habe einen _____ um 10 Uhr.”?",
      options: ["Termin", "Tisch", "Apfel"],
      correct: 0,
      explanation: "“Termin” means an appointment or a meeting at an agreed time."
    },
    {
      q: "The adviser says: “Bitte nehmen Sie Platz.” What should you do?",
      options: ["Go home", "Sign a document", "Sit down"],
      correct: 2,
      explanation: "“Platz nehmen” is a fixed expression that means “to have a seat.”"
    },
    {
      q: "What does “Kostenübernahme” mean?",
      options: ["Covering the costs (the state pays)", "A fine", "A salary"],
      correct: 0,
      explanation: "A compound noun: Kosten (costs) + Übernahme (taking over). It's the key word when you want a course paid for."
    },
    {
      q: "Which verb goes with “Antrag” (application)?",
      options: ["machen", "stellen", "spielen"],
      correct: 1,
      explanation: "A fixed expression: “einen Antrag stellen” (literally “to place an application”) means to submit an application."
    }
  ];
  var STORY_PARTS = [
    {
      ruBefore: "Yesterday I had a very important ",
      de: "Termin",
      ruAfter: " at the JobCenter. I was a little nervous because my German isn't perfect yet.",
      tts: "Gestern hatte ich einen sehr wichtigen Termin im Jobcenter."
    },
    {
      ruBefore: "I went up to the front desk and said: “Good morning, I have ",
      de: "eine Einladung",
      ruAfter: " for 9 a.m.” The woman smiled and checked my details.",
      tts: "Ich habe eine Einladung für 9 Uhr."
    },
    {
      ruBefore: "My ",
      de: "Berater",
      ruAfter: " was called Mr. Müller, and he was very friendly. He asked whether I had brought ",
      de2: "meine Unterlagen",
      ruLast: ".",
      tts: "Mein Berater war freundlich. Haben Sie Ihre Unterlagen dabei?"
    },
    {
      ruBefore: "At the end of our talk we agreed that I can start ",
      de: "eine Weiterbildung",
      ruAfter: ". Now I have to fill out ",
      de2: "den Antrag",
      ruLast: ".",
      tts: "Wir haben vereinbart, dass ich eine Weiterbildung anfangen kann. Jetzt muss ich den Antrag ausfüllen."
    }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isGeneratingImg, setIsGeneratingImg] = (0, import_react4.useState)(false);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [errorMsg, setErrorMsg] = (0, import_react4.useState)("");
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setIsGeneratingImg(true);
        try {
          const response = await fetchWithBackoff(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar style surrealism, friendly diverse characters in a bright futuristic white JobCenter office with glass walls, soft lighting, 3d render, cute, high detail" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image generation failed", e);
        } finally {
          setIsGeneratingImg(false);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text, speed = 1) => {
      if (isPlaying) return;
      setIsPlaying(true);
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
        const audioData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioData) {
          const binaryString = atob(audioData);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const int16Data = new Int16Array(bytes.buffer);
          const float32Data = new Float32Array(int16Data.length);
          for (let i = 0; i < int16Data.length; i++) {
            float32Data[i] = int16Data[i] / 32768;
          }
          const wavBlob = pcmToWav(float32Data, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.playbackRate = speed;
          audio.onended = () => setIsPlaying(false);
          await audio.play();
        } else {
          setIsPlaying(false);
          console.warn("TTS Audio data missing");
        }
      } catch (e) {
        console.error("TTS Error:", e);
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
        case "unique":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatchingGameSection, { playTTS });
        // Matching Game
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F5F5F7] text-slate-800 font-sans selection:bg-blue-200 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 overflow-hidden bg-slate-900 shadow-xl", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: heroImage,
            alt: "JobCenter Atmosphere",
            className: "w-full h-full object-cover animate-fade-in transition-transform hover:scale-105 duration-1000"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-900", children: isGeneratingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-white/80", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-light", children: "Setting the JobCenter mood..." })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-20 h-20 text-white/20" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto w-full p-6 md:p-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight", children: "JobCenter Coach" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 text-lg font-light", children: "Learn German for your career and for paperwork" })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-50 bg-[#F5F5F7]/80 backdrop-blur-xl border-b border-white/20 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto px-4 overflow-x-auto no-scrollbar", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex space-x-2 py-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { icon: BookOpen, label: "Vocabulary", id: "vocab", active: activeTab, set: setActiveTab }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { icon: BookOpen, label: "Story", id: "story", active: activeTab, set: setActiveTab }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { icon: MessageCircle, label: "Dialogs", id: "dialogs", active: activeTab, set: setActiveTab }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { icon: BrainCircuit, label: "Quiz", id: "quiz", active: activeTab, set: setActiveTab }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { icon: GraduationCap, label: "Word pairs", id: "unique", active: activeTab, set: setActiveTab })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-4xl mx-auto p-4 md:p-6 min-h-[500px]", children: renderContent() }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-12 text-center text-slate-400 text-sm py-8 border-t border-slate-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 by Stellas Deutsch" }) })
    ] });
  };
  var TabButton = ({ icon: Icon2, label, id, active, set }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick: () => set(id),
      className: `
      flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap
      ${active === id ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105" : "bg-white text-slate-500 hover:bg-slate-200 hover:text-slate-800"}
    `,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 16 }),
        label
      ]
    }
  );
  var VocabularySection = ({ playTTS, isPlaying }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 mb-2", children: "Vocabulary (Wortschatz)" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Tap a card to hear the pronunciation." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-10", children: VOCABULARY.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item: word, playTTS, isPlaying }, idx)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800 mb-4", children: "Useful phrases" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: PHRASES.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item: phrase, isPhrase: true, playTTS, isPlaying }, idx)) })
    ] })
  ] });
  var VocabCard = ({ item, isPhrase = false, playTTS, isPlaying }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick: () => playTTS(item.de),
      disabled: isPlaying,
      className: `
      group w-full text-left bg-white p-5 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] 
      hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-transparent hover:border-blue-100 relative overflow-hidden
      ${isPlaying ? "cursor-wait opacity-80" : "cursor-pointer active:scale-[0.98]"}
    `,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 text-slate-300 group-hover:text-blue-500 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pr-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: `font-bold text-slate-800 mb-1 ${isPhrase ? "text-lg" : "text-xl"}`, children: item.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-600 font-medium text-sm mb-2 opacity-90", children: item.tr }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: item.ru })
        ] })
      ]
    }
  );
  var SprachmixSection = ({ playTTS, isPlaying }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-2xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[40px] p-8 md:p-10 shadow-xl border border-slate-100", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 text-blue-600", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 24 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold", children: "Story: The first visit" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-700", children: STORY_PARTS.map((part, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "block", children: [
      part.ruBefore,
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => playTTS(part.tts || part.de),
          disabled: isPlaying,
          className: "inline-flex items-center gap-1.5 px-3 py-0.5 mx-1 bg-blue-50 text-blue-700 font-semibold rounded-lg hover:bg-blue-100 hover:scale-105 transition-all cursor-pointer border border-blue-200",
          children: [
            part.de,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 })
          ]
        }
      ),
      part.ruAfter,
      part.de2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playTTS(part.tts || part.de2),
            disabled: isPlaying,
            className: "inline-flex items-center gap-1.5 px-3 py-0.5 mx-1 bg-blue-50 text-blue-700 font-semibold rounded-lg hover:bg-blue-100 hover:scale-105 transition-all cursor-pointer border border-blue-200",
            children: [
              part.de2,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 })
            ]
          }
        ),
        part.ruLast
      ] }),
      !part.de2 && part.ruLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.ruLast })
    ] }, idx)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 bg-slate-50 p-4 rounded-2xl text-sm text-slate-500 flex gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { size: 20, className: "shrink-0 text-slate-400" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sprachmix helps your brain learn to switch between languages without stress. Tap the blue words to hear them in context." })
    ] })
  ] }) });
  var DialogsSection = ({ playTTS, isPlaying }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in grid md:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:col-span-1 space-y-3", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `w-full text-left p-4 rounded-2xl transition-all ${activeDialog === idx ? "bg-blue-600 text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-100"}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold text-sm", children: d.level })
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "md:col-span-2 bg-white rounded-[32px] p-6 shadow-xl h-[600px] overflow-y-auto flex flex-col border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-center text-slate-400 text-sm mb-6 uppercase tracking-wider font-medium", children: [
          "Dialog ",
          activeDialog + 1
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 flex-1", children: DIALOGS[activeDialog].content.map((msg, idx) => {
          const isMe = msg.speaker === "Ich";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isMe ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: `
                    max-w-[85%] p-4 rounded-2xl relative group cursor-pointer
                    ${isMe ? "bg-blue-50 text-slate-800 rounded-tr-sm" : "bg-slate-100 text-slate-800 rounded-tl-sm"}
                  `,
              onClick: () => playTTS(msg.text),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold mb-1 opacity-50", children: msg.speaker }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[15px] font-medium leading-snug", children: msg.text }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[13px] text-slate-500 mt-2 pt-2 border-t border-black/5 leading-snug", children: msg.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 ${isMe ? "-left-8" : "-right-8"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
              ]
            }
          ) }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(null);
    const handleAnswer = (qIndex, optionIndex) => {
      setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
      setShowExplanation(qIndex);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-2xl mx-auto space-y-6", children: QUIZ.map((item, idx) => {
      const userAnswer = answers[idx];
      const isAnswered = userAnswer !== void 0;
      const isCorrect = userAnswer === item.correct;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-lg border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-bold text-lg mb-4 text-slate-800", children: [
          idx + 1,
          ". ",
          item.q
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: item.options.map((opt, optIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleAnswer(idx, optIdx),
            disabled: isAnswered,
            className: `
                    w-full text-left p-4 rounded-xl text-sm font-medium transition-all
                    ${!isAnswered && "bg-slate-50 hover:bg-slate-100 text-slate-700"}
                    ${isAnswered && optIdx === item.correct ? "bg-green-100 text-green-800 border-2 border-green-200" : ""}
                    ${isAnswered && optIdx === userAnswer && !isCorrect ? "bg-red-50 text-red-800 border-2 border-red-100" : ""}
                    ${isAnswered && optIdx !== item.correct && optIdx !== userAnswer ? "opacity-50" : ""}
                  `,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              isAnswered && optIdx === item.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18, className: "text-green-600" }),
              isAnswered && optIdx === userAnswer && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18, className: "text-red-500" })
            ] })
          },
          optIdx
        )) }),
        showExplanation === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 p-4 rounded-2xl text-sm leading-relaxed animate-fade-in ${isCorrect ? "bg-blue-50 text-blue-900" : "bg-orange-50 text-orange-900"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold block mb-1", children: "Explanation:" }),
          item.explanation
        ] })
      ] }, idx);
    }) });
  };
  var MatchingGameSection = ({ playTTS }) => {
    const [gameData, setGameData] = (0, import_react4.useState)([]);
    const [selectedItems, setSelectedItems] = (0, import_react4.useState)([]);
    const [matchedItems, setMatchedItems] = (0, import_react4.useState)([]);
    const [gameState, setGameState] = (0, import_react4.useState)("intro");
    const [streak, setStreak] = (0, import_react4.useState)(0);
    const startGame = () => {
      const randomPairs = shuffleArray(VOCABULARY).slice(0, 6);
      let cards = [];
      randomPairs.forEach((pair, index) => {
        cards.push({ id: `de-${index}`, text: pair.de, matchId: index, type: "de" });
        cards.push({ id: `ru-${index}`, text: pair.ru, matchId: index, type: "ru" });
      });
      setGameData(shuffleArray(cards));
      setMatchedItems([]);
      setSelectedItems([]);
      setStreak(0);
      setGameState("playing");
    };
    const handleCardClick = (card) => {
      if (matchedItems.includes(card.id)) return;
      if (selectedItems.find((i) => i.id === card.id)) return;
      if (selectedItems.length >= 2) return;
      const newSelected = [...selectedItems, card];
      setSelectedItems(newSelected);
      if (newSelected.length === 2) {
        const card1 = newSelected[0];
        const card2 = newSelected[1];
        if (card1.matchId === card2.matchId) {
          setTimeout(() => {
            setMatchedItems((prev) => [...prev, card1.id, card2.id]);
            setSelectedItems([]);
            setStreak((s) => s + 1);
            playTTS("Richtig!");
            if (matchedItems.length + 2 === gameData.length) {
              setTimeout(() => setGameState("won"), 500);
            }
          }, 300);
        } else {
          setTimeout(() => {
            setSelectedItems([]);
            setStreak(0);
            playTTS("Falsch!");
          }, 800);
        }
      } else {
        if (card.type === "de") playTTS(card.text);
      }
    };
    if (gameState === "intro") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-lg mx-auto bg-white rounded-[40px] shadow-2xl p-8 text-center border border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 40, className: "text-blue-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Wort-Paare" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "Find the pairs: match each German word with its English translation. Clear the board as fast as you can!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: startGame, className: "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-blue-500/30 text-lg flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 20 }),
          " Start training"
        ] })
      ] });
    }
    if (gameState === "won") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-lg mx-auto bg-white rounded-[40px] shadow-2xl p-8 text-center border border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 60, className: "mx-auto text-yellow-500 mb-4 animate-bounce" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-2", children: "Excellent!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "You've matched all the words." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: startGame, className: "flex items-center justify-center gap-2 w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-2xl transition-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
          " Play again"
        ] })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6 px-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-slate-700", children: "Find the pair" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-orange-500 font-bold bg-orange-50 px-3 py-1 rounded-lg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 16, fill: "currentColor" }),
          " ",
          streak,
          " Streak"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4", children: gameData.map((card) => {
        const isMatched = matchedItems.includes(card.id);
        const isSelected = selectedItems.find((i) => i.id === card.id);
        const isWrong = selectedItems.length === 2 && isSelected && selectedItems[0].matchId !== selectedItems[1].matchId;
        if (isMatched) {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 md:h-28" }, card.id);
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleCardClick(card),
            disabled: isMatched || selectedItems.length === 2 && !isWrong,
            className: `
                h-24 md:h-28 rounded-2xl p-2 md:p-4 text-sm md:text-base font-bold transition-all duration-300 flex items-center justify-center text-center shadow-sm border-2
                ${isSelected && !isWrong ? "bg-blue-100 border-blue-400 text-blue-800 scale-95" : ""}
                ${isWrong ? "bg-red-100 border-red-400 text-red-800 animate-shake" : ""}
                ${!isSelected && !isWrong ? "bg-white border-slate-200 hover:border-blue-200 hover:shadow-md text-slate-700" : ""}
              `,
            children: card.text
          },
          card.id
        );
      }) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
