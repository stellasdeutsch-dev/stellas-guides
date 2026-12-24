/* school-teacher-talk */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData4 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData4.node;
  var Clock = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Coffee = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var GraduationCap = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var Heart = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Star = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Sun = createLucideIcon(__iconData13);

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
    const dataView = new DataView(buffer, 44);
    for (let i = 0; i < pcmData.length; i++) {
      const s = Math.max(-1, Math.min(1, pcmData[i]));
      dataView.setInt16(i * 2, s < 0 ? s * 32768 : s * 32767, true);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var base64ToFloat32Array = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const int16Array = new Int16Array(bytes.buffer);
    const float32Array = new Float32Array(int16Array.length);
    for (let i = 0; i < int16Array.length; i++) {
      float32Array[i] = int16Array[i] / 32768;
    }
    return float32Array;
  };
  var fetchWithBackoff = async (url, options, retries = 3, delay = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (retries > 0 && response.status !== 400) {
          await new Promise((res) => setTimeout(res, delay));
          return fetchWithBackoff(url, options, retries - 1, delay * 2);
        }
        throw new Error(`API Error: ${response.statusText}`);
      }
      return response.json();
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
      category: "Успеваемость",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 18 }),
      words: [
        { de: "die Leistung", ru: "успеваемость", tr: "ди лЯй-стунг" },
        { de: "die Note", ru: "оценка", tr: "ди нО-тэ" },
        { de: "begabt", ru: "способный / одаренный", tr: "бэ-гАпт" },
        { de: "fleißig", ru: "прилежный / старательный", tr: "флЯй-сихь" },
        { de: "sich verbessern", ru: "улучшиться", tr: "зихь фэр-бЭ-сэрн" },
        { de: "die Hausaufgaben", ru: "домашнее задание", tr: "ди хАус-ауф-га-бэн" },
        { de: "die Nachhilfe", ru: "репетиторство", tr: "ди нАх-хиль-фэ" }
      ]
    },
    {
      category: "Поведение и Эмоции",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { size: 18 }),
      words: [
        { de: "aufmerksam", ru: "внимательный", tr: "Ауф-мэрк-зам" },
        { de: "abgelenkt", ru: "отвлеченный / рассеянный", tr: "Ап-гэ-лэнкт" },
        { de: "schüchtern", ru: "застенчивый", tr: "шЮ-хтэрн" },
        { de: "selbstbewusst", ru: "уверенный в себе", tr: "зЭльпст-бэ-вуст" },
        { de: "stören", ru: "мешать (на уроке)", tr: "штЁ-рэн" },
        { de: "sich wohlfühlen", ru: "чувствовать себя комфортно", tr: "зихь вОль-фю-лэн" },
        { de: "die Zusammenarbeit", ru: "сотрудничество", tr: "ди цу-зА-мэн-ар-байт" }
      ]
    },
    {
      category: "Организация",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 18 }),
      words: [
        { de: "der Elternsprechtag", ru: "день бесед с учителями", tr: "дэр Эль-тэрн-шпрэх-так" },
        { de: "der Termin", ru: "встреча / запись", tr: "дэр тэр-мИн" },
        { de: "die Verspätung", ru: "опоздание", tr: "ди фэр-шпЭ-тунг" },
        { de: "entschuldigen", ru: "извинить(ся)", tr: "энт-шУль-ди-гэн" },
        { de: "unterschreiben", ru: "подписать", tr: "ун-тэр-шрАй-бэн" },
        { de: "das Zeugnis", ru: "табель / аттестат", tr: "дас цОйг-нис" }
      ]
    }
  ];
  var STORY_SEGMENTS = [
    { type: "text", content: "Утро началось суетливо. Я посмотрела на часы: " },
    { type: "word", de: "halb neun", ru: "полдевятого" },
    { type: "text", content: ". О боже, сегодня же " },
    { type: "word", de: "der Elternsprechtag", ru: "день встреч с учителями" },
    { type: "text", content: "! Я быстро выпила " },
    { type: "word", de: "eine Tasse Kaffee", ru: "чашку кофе" },
    { type: "text", content: " и побежала к машине. В школе всегда царит особенная атмосфера: шум, смех, запах мела. Я нашла нужный кабинет. Учительница, фрау Мюллер, встретила меня с улыбкой. “Ваш сын очень " },
    { type: "word", de: "fleißig", ru: "прилежный" },
    { type: "text", content: "”, – сказала она сразу. У меня отлегло от сердца. Мы обсудили его " },
    { type: "word", de: "Noten in Mathe", ru: "оценки по математике" },
    { type: "text", content: ". Оказалось, ему просто нужно немного больше времени. “Главное, что он " },
    { type: "word", de: "gibt sich Mühe", ru: "старается" },
    { type: "text", content: "”, – добавила она мягко. Я вышла из школы с чувством легкости. Всё-таки, " },
    { type: "word", de: "das Gespräch", ru: "разговор" },
    { type: "text", content: " прошло замечательно." }
  ];
  var DIALOGS = [
    {
      level: "Базовый",
      title: "Короткая встреча в коридоре",
      description: "Простой обмен приветствиями и уточнение времени.",
      lines: [
        { speaker: "Ich (Я)", text: "Guten Tag, Frau Weber! Haben Sie einen Moment?", translation: "Добрый день, фрау Вебер! У вас есть минутка?" },
        { speaker: "Lehrerin", text: "Hallo! Ja, aber nur kurz. Der Unterricht beginnt gleich.", translation: "Здравствуйте! Да, но ненадолго. Урок скоро начнется." },
        { speaker: "Ich (Я)", text: "Ich wollte nur fragen, wann der Elternabend ist.", translation: "Я хотела только спросить, когда родительское собрание." },
        { speaker: "Lehrerin", text: "Am nächsten Dienstag um 18 Uhr.", translation: "В следующий вторник в 18:00." },
        { speaker: "Ich (Я)", text: "Alles klar, vielen Dank! Schönen Tag noch.", translation: "Всё понятно, спасибо большое! Хорошего дня." }
      ]
    },
    {
      level: "Средний",
      title: "Обсуждение математики",
      description: "Стандартная беседа об успехах и проблемах.",
      lines: [
        { speaker: "Lehrerin", text: "Schön, dass Sie da sind. Wir müssen über Mathe sprechen.", translation: "Рада, что вы пришли. Нам нужно поговорить о математике." },
        { speaker: "Ich (Я)", text: "Macht er Fortschritte? Ich übe zu Hause mit ihm.", translation: "Он делает успехи? Я занимаюсь с ним дома." },
        { speaker: "Lehrerin", text: "Ja, er gibt sich Mühe. Aber er ist oft etwas abgelenkt.", translation: "Да, он старается. Но он часто немного рассеян." },
        { speaker: "Ich (Я)", text: "Verstehe. Vielleicht braucht er mehr Pausen beim Lernen.", translation: "Понимаю. Возможно, ему нужно больше перерывов во время учебы." },
        { speaker: "Lehrerin", text: "Das ist eine gute Idee. Seine Hausaufgaben sind aber immer vollständig.", translation: "Это хорошая идея. Но его домашние задания всегда сделаны полностью." },
        { speaker: "Ich (Я)", text: "Das freut mich. Wir bleiben dran.", translation: "Это меня радует. Мы продолжим в том же духе." }
      ]
    },
    {
      level: "Продвинутый",
      title: "Решение проблемы",
      description: "Деликатный разговор о поведении в классе.",
      lines: [
        { speaker: "Ich (Я)", text: "Frau Klein, ich mache mir Sorgen. Lukas wirkt zu Hause etwas traurig.", translation: "Фрау Кляйн, я беспокоюсь. Лукас кажется дома немного грустным." },
        { speaker: "Lehrerin", text: "Danke, dass Sie das sagen. In der Klasse ist er sehr ruhig geworden.", translation: "Спасибо, что сказали. В классе он стал очень тихим." },
        { speaker: "Ich (Я)", text: "Gibt es Probleme mit anderen Schülern?", translation: "Есть ли проблемы с другими учениками?" },
        { speaker: "Lehrerin", text: "Es gab einen kleinen Streit beim Sport. Aber wir haben das geklärt.", translation: "Была небольшая ссора на спорте. Но мы это уладили." },
        { speaker: "Ich (Я)", text: "Das ist gut zu wissen. Ich werde mit ihm darüber reden.", translation: "Хорошо это знать. Я поговорю с ним об этом." },
        { speaker: "Lehrerin", text: "Machen Sie sich keine großen Sorgen. Er ist ein sehr liebes Kind.", translation: "Не волнуйтесь слишком сильно. Он очень милый ребенок." },
        { speaker: "Ich (Я)", text: "Danke für Ihre Unterstützung und das offene Gespräch.", translation: "Спасибо за вашу поддержку и открытый разговор." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "Как вежливо спросить учителя, есть ли у него время?",
      options: [
        "Haben Sie Zeit jetzt?",
        "Haben Sie einen Moment für mich?",
        "Ich will reden.",
        "Komm her bitte."
      ],
      correct: 1,
      explanation: "Фраза 'Haben Sie einen Moment für mich?' звучит мягко, уважительно и не требовательно. Это идеальное начало разговора."
    },
    {
      question: "Что значит, если учитель говорит: 'Er gibt sich Mühe'?",
      options: [
        "У него ничего не получается.",
        "Он очень ленивый.",
        "Он старается / прикладывает усилия.",
        "Он мешает другим."
      ],
      correct: 2,
      explanation: "Это очень важная фраза! Она означает, что ребенок старается, даже если результат пока не идеален. Учитель хвалит процесс."
    },
    {
      question: "Ваш ребенок забыл домашнее задание. Что сказать?",
      options: [
        "Das ist nicht mein Problem.",
        "Er ist dumm.",
        "Es tut mir leid, das kommt nicht wieder vor.",
        "Warum fragen Sie mich?"
      ],
      correct: 2,
      explanation: "Вежливое извинение родителя: 'Мне жаль, этого больше не повторится' показывает вашу вовлеченность и ответственность."
    },
    {
      question: "Как переводится 'die Leistung' в школьном контексте?",
      options: [
        "Поведение",
        "Успеваемость / Результат",
        "Оплата",
        "Прогул"
      ],
      correct: 1,
      explanation: "'Die Leistung' – это ключевое слово на собраниях. Оно описывает общую успеваемость и достижения ребенка."
    },
    {
      question: "Выберите правильный перевод: 'Моя дочь очень застенчивая'.",
      options: [
        "Meine Tochter ist sehr laut.",
        "Meine Tochter ist sehr schüchtern.",
        "Meine Tochter ist sehr fleißig.",
        "Meine Tochter ist sehr böse."
      ],
      correct: 1,
      explanation: "'Schüchtern' (шЮ-хтэрн) – застенчивый. Это полезное слово, чтобы объяснить, почему ребенок может молчать на уроках."
    },
    {
      question: "Как на немецком называется день, когда родители беседуют с учителями?",
      options: [
        "Der Kindertag",
        "Die Schulparty",
        "Der Elternsprechtag",
        "Das Lehrerzimmer"
      ],
      correct: 2,
      explanation: "'Der Elternsprechtag' – это именно тот день, когда родители приходят в школу для индивидуальных бесед с учителями."
    }
  ];
  var MOODBOARD_ITEMS = [
    { de: "Er ist kreativ", ru: "Он креативный", color: "bg-purple-100" },
    { de: "Sie ist neugierig", ru: "Она любознательная", color: "bg-blue-100" },
    { de: "Er hilft anderen", ru: "Он помогает другим", color: "bg-green-100" },
    { de: "Wir sind ein Team", ru: "Мы – команда", color: "bg-orange-100" },
    { de: "Ich bin stolz", ru: "Я горжусь", color: "bg-rose-100" },
    { de: "Alles wird gut", ru: "Всё будет хорошо", color: "bg-teal-100" }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [isLoadingImage, setIsLoadingImage] = (0, import_react4.useState)(false);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [playingAudio, setPlayingAudio] = (0, import_react4.useState)(null);
    const [audioCache, setAudioCache] = (0, import_react4.useState)({});
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setIsLoadingImage(true);
        try {
          const prompt = "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy";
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
            const imageUrl = `data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`;
            setHeroImage(imageUrl);
          }
        } catch (error) {
          console.error("Image gen failed", error);
        } finally {
          setIsLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    const playAudio = async (text, speed = 1) => {
      if (playingAudio) return;
      setPlayingAudio(text);
      try {
        let audioUrl = audioCache[text];
        if (!audioUrl) {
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
          const responseData = await response;
          if (responseData.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data) {
            const pcmBase64 = responseData.candidates[0].content.parts[0].inlineData.data;
            const pcmData = base64ToFloat32Array(pcmBase64);
            const wavBlob = pcmToWav(pcmData);
            audioUrl = URL.createObjectURL(wavBlob);
            setAudioCache((prev) => ({ ...prev, [text]: audioUrl }));
          }
        }
        if (audioUrl) {
          const audio = new Audio(audioUrl);
          audio.playbackRate = speed;
          audio.onended = () => setPlayingAudio(null);
          audio.onerror = () => setPlayingAudio(null);
          await audio.play();
        } else {
          setPlayingAudio(null);
        }
      } catch (e) {
        console.error("TTS Error", e);
        setPlayingAudio(null);
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocabulary":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio, playingAudio });
        case "story":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, { playAudio, playingAudio });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio, playingAudio });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowSection, { playAudio, playingAudio });
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio, playingAudio });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-rose-50 font-sans text-slate-700 selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-rose-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto min-h-screen flex flex-col bg-white/40 backdrop-blur-xl shadow-2xl shadow-indigo-100 border-x border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "p-6 pb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-48 md:h-64 rounded-[32px] overflow-hidden shadow-lg bg-indigo-50 mb-6 group", children: [
            isLoadingImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex items-center justify-center bg-indigo-50/50 backdrop-blur-sm z-10", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-3 text-indigo-400 font-medium", children: "Создаю атмосферу..." })
            ] }),
            heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Cozy Study Atmosphere", className: "w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-br from-indigo-100 to-rose-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-white w-12 h-12 opacity-50" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/40 to-transparent p-6 pt-12", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-white text-2xl font-bold tracking-wide drop-shadow-md", children: "Разговор с учителем" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 text-sm font-light", children: "Вдохновение для родителей" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "flex items-center justify-between bg-white/60 p-1 rounded-[24px] shadow-sm border border-white/60 overflow-x-auto no-scrollbar gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "vocabulary", onClick: () => setActiveTab("vocabulary"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }), label: "Словарь" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "story", onClick: () => setActiveTab("story"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }), label: "История" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }), label: "Диалоги" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 18 }), label: "Квиз" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "wow", onClick: () => setActiveTab("wow"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }), label: "Вау" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "flex-grow p-6 pt-2 overflow-y-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in-up", children: renderContent() }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "p-6 text-center text-slate-400 text-xs font-light", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center items-center gap-2 mb-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] w-8 bg-slate-200" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 10, className: "text-rose-300 fill-rose-300" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] w-8 bg-slate-200" })
          ] }),
          "Сделано 2025 Stellas Deutsch"
        ] })
      ] })
    ] });
  };
  var NavButton = ({ active, onClick, icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-4 py-3 rounded-[20px] transition-all duration-300 text-sm whitespace-nowrap
      ${active ? "bg-white shadow-md text-indigo-600 scale-100 font-medium" : "text-slate-500 hover:bg-white/50 hover:text-indigo-400 scale-95"}`,
      children: [
        icon,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
      ]
    }
  );
  var VocabularySection = ({ playAudio, playingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-2 mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-semibold text-slate-700", children: "Ваш Словарный Запас" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: "Нажмите на карточку, чтобы услышать произношение" })
    ] }),
    VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-indigo-400 px-2", children: [
        group.icon,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-medium text-sm uppercase tracking-wider", children: group.category })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: group.words.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => playAudio(word.de),
          className: `group relative flex flex-col items-start p-4 rounded-[24px] border border-white/60 text-left transition-all duration-300 hover:scale-[1.02] active:scale-95
                ${playingAudio === word.de ? "bg-indigo-50 shadow-inner ring-2 ring-indigo-200" : "bg-white/70 shadow-sm hover:shadow-md hover:bg-white"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between w-full mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-slate-700 text-lg", children: word.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: `text-indigo-300 transition-opacity ${playingAudio === word.de ? "opacity-100 animate-pulse" : "opacity-0 group-hover:opacity-100"}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-rose-400 font-mono mb-2", children: word.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-500 leading-tight", children: word.ru })
          ]
        },
        wIdx
      )) })
    ] }, idx))
  ] });
  var StorySection = ({ playAudio, playingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 rounded-[32px] p-6 shadow-sm border border-white/60 relative overflow-hidden", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-xl font-semibold text-slate-700 mb-6 flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 20, className: "text-amber-400" }),
      "История: Утро перед встречей"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg leading-loose text-slate-600 font-light", children: STORY_SEGMENTS.map((seg, idx) => {
      if (seg.type === "text") {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: seg.content }, idx);
      } else {
        const isPlaying = playingAudio === seg.de;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playAudio(seg.de),
            className: `px-3 py-1 rounded-full text-base transition-all duration-300 border
                  ${isPlaying ? "bg-indigo-100 text-indigo-700 border-indigo-200 scale-105 shadow-sm" : "bg-white/80 text-indigo-600 border-indigo-100 hover:bg-indigo-50 hover:scale-105 shadow-sm"}`,
            children: [
              seg.de,
              isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-1 -right-1 w-2 h-2 bg-rose-400 rounded-full animate-ping" })
            ]
          }
        ) }, idx);
      }
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 pt-6 border-t border-slate-100 text-center text-sm text-slate-400 italic", children: "Нажимайте на выделенные слова, чтобы услышать их в контексте." })
  ] });
  var DialogsSection = ({ playAudio, playingAudio }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-2 no-scrollbar", children: DIALOGS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(i),
          className: `flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all
              ${activeDialog === i ? "bg-slate-700 text-white shadow-md" : "bg-white text-slate-500 hover:bg-slate-100"}`,
          children: d.level
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 rounded-[32px] p-6 shadow-sm border border-white/60 min-h-[400px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 border-b border-slate-100 pb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-semibold text-slate-700", children: DIALOGS[activeDialog].title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: DIALOGS[activeDialog].description })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: DIALOGS[activeDialog].lines.map((line, idx) => {
          const isMe = line.speaker.includes("Ich");
          const isPlaying = playingAudio === line.text;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isMe ? "items-end" : "items-start"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 mb-1 ml-2 mr-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `max-w-[85%] p-4 rounded-2xl relative group transition-all duration-300
                    ${isMe ? "bg-rose-100/80 text-slate-800 rounded-tr-none" : "bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm"}
                    ${isPlaying ? "ring-2 ring-indigo-300 shadow-md scale-[1.01]" : ""}
                  `,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium mb-1", children: line.text }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-60 font-light", children: line.translation }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: () => playAudio(line.text),
                      className: `absolute -right-3 -bottom-3 p-2 rounded-full bg-white shadow-md text-indigo-500 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:text-indigo-600 ${isPlaying ? "opacity-100" : ""}`,
                      children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 })
                    }
                  )
                ]
              }
            )
          ] }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      setIsCorrect(idx === QUIZ_QUESTIONS[currentQ].correct);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setCurrentQ(0);
        setSelected(null);
        setIsCorrect(null);
      }
    };
    const question = QUIZ_QUESTIONS[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl rounded-[32px] p-8 shadow-lg border border-white/80 relative overflow-hidden min-h-[400px] flex flex-col justify-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-indigo-300 transition-all duration-500 ease-out",
          style: { width: `${(currentQ + 1) / QUIZ_QUESTIONS.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold tracking-widest text-indigo-400 uppercase", children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-slate-800 mt-2 leading-relaxed", children: question.question })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
        let stateClass = "bg-white border-white/50 hover:bg-slate-50";
        if (selected !== null) {
          if (idx === question.correct) stateClass = "bg-green-100 border-green-200 text-green-800";
          else if (idx === selected) stateClass = "bg-rose-100 border-rose-200 text-rose-800";
          else stateClass = "opacity-50 grayscale";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: selected !== null,
            className: `w-full p-4 rounded-[20px] border text-left transition-all duration-300 text-sm font-medium flex justify-between items-center ${stateClass}`,
            children: [
              opt,
              selected !== null && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 18, className: "text-green-600" }),
              selected !== null && idx === selected && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18, className: "text-rose-500" })
            ]
          },
          idx
        );
      }) }),
      selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 animate-fade-in-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-[20px] text-sm leading-relaxed mb-4 ${isCorrect ? "bg-green-50 text-green-800" : "bg-rose-50 text-rose-800"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold mb-1", children: isCorrect ? "Отлично! Всё верно." : "Не совсем так, но это нормально!" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: question.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: nextQ,
            className: "w-full py-3 bg-slate-800 text-white rounded-[18px] hover:bg-slate-700 transition-colors font-medium shadow-lg shadow-slate-200",
            children: currentQ < QUIZ_QUESTIONS.length - 1 ? "Дальше" : "Начать заново"
          }
        )
      ] })
    ] });
  };
  var WowSection = ({ playAudio, playingAudio }) => {
    const [myBoard, setMyBoard] = (0, import_react4.useState)([]);
    const toggleItem = (item) => {
      if (myBoard.find((i) => i.de === item.de)) {
        setMyBoard(myBoard.filter((i) => i.de !== item.de));
      } else {
        setMyBoard([...myBoard, item]);
      }
    };
    const playFullStory = async () => {
      if (myBoard.length === 0) return;
      const text = "Mein Kind ist wunderbar. " + myBoard.map((i) => i.de).join(". ") + ".";
      playAudio(text);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-serif text-slate-800 mb-2", children: "Дневник Гордости" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-light max-w-sm mx-auto", children: "Соберите образ вашего ребенка из самых теплых слов. Это ваша поддержка перед встречей." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3", children: MOODBOARD_ITEMS.map((item, idx) => {
        const isSelected = myBoard.find((i) => i.de === item.de);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => toggleItem(item),
            className: `px-4 py-2 rounded-full text-sm transition-all duration-500 border
                ${isSelected ? `${item.color} border-transparent scale-110 shadow-md font-medium text-slate-700` : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"}`,
            children: item.de
          },
          idx
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative min-h-[300px] rounded-[32px] p-8 flex flex-col items-center justify-center transition-all duration-1000 overflow-hidden
         ${myBoard.length > 0 ? "bg-white shadow-xl" : "bg-slate-50 border-2 border-dashed border-slate-200"}
      `, children: [
        myBoard.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: `absolute w-64 h-64 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse`,
            style: {
              backgroundColor: item.color.replace("bg-", "").replace("-100", "-200"),
              // Hacky color mapping for visual effect
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
              animationDelay: `${i * 0.5}s`
            }
          },
          i
        )),
        myBoard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center text-slate-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 48, className: "mx-auto mb-4 opacity-20" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            "Нажимайте на фразы сверху,",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "чтобы заполнить это пространство светом."
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "z-10 text-center space-y-4 max-w-xs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm tracking-widest text-slate-400 uppercase mb-4", children: "Моя мантра" }),
          myBoard.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in-up", style: { animationDelay: `${i * 0.1}s` }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl font-medium text-slate-700", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: item.ru })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: playFullStory,
              disabled: playingAudio,
              className: "flex items-center gap-2 mx-auto px-6 py-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 hover:scale-105 transition-all shadow-lg disabled:opacity-50",
              children: [
                playingAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Послушать всё" })
              ]
            }
          ) })
        ] })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
