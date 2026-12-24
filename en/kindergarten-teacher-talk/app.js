/* kindergarten-teacher-talk */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData.node;
  var Briefcase = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData3 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData3.node;
  var CircleExclamationPoint = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData4 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData4.node;
  var CircleQuestionMark = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData5 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData5.node;
  var Clock = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Coffee = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs
  var __iconData10 = {
    name: "moon",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
          key: "kfwtm"
        }
      ]
    ]
  };
  __iconData10.node;
  var Moon = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Play = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shirt.mjs
  var __iconData12 = {
    name: "shirt",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23",
          key: "1k5iqs"
        }
      ]
    ]
  };
  __iconData12.node;
  var Shirt = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Sparkles = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Star = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Sun = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData16 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData16.node;
  var Utensils = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Volume2 = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData18 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData18.node;
  var X = createLucideIcon(__iconData18);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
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
    const pcmView = new Uint8Array(pcmData);
    const wavView = new Uint8Array(buffer, 44);
    wavView.set(pcmView);
    return buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var playTTS = async (text, setIsLoading, language = "de-DE") => {
    if (!API_KEY) {
      alert("Please add an API_KEY to the code to turn on the audio.");
      return;
    }
    setIsLoading(true);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const maxRetries = 3;
    let attempt = 0;
    let delay = 1e3;
    const fetchAudio = async () => {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: "Kore"
                    // Gentle, feminine voice
                  }
                }
              }
            }
          })
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = window.atob(base64Audio);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes.buffer);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const audioUrl = URL.createObjectURL(blob);
          const audio = new Audio(audioUrl);
          audio.play();
        }
      } catch (error) {
        if (attempt < maxRetries) {
          attempt++;
          await new Promise((r) => setTimeout(r, delay));
          delay *= 2;
          await fetchAudio();
        } else {
          console.error("TTS Error:", error);
        }
      } finally {
        setIsLoading(false);
      }
    };
    await fetchAudio();
  };
  var VOCAB_DATA = [
    {
      category: "People and things",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-5 h-5 text-purple-500" }),
      items: [
        { de: "die Erzieherin", ru: "kindergarten teacher", tr: "dee air-TSEE-uh-rin", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, {}) },
        { de: "der Rucksack", ru: "backpack", tr: "dair ROOK-zahk", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {}) },
        { de: "die Brotdose", ru: "lunch box", tr: "dee BROHT-doh-zuh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, {}) },
        { de: "die Trinkflasche", ru: "water bottle", tr: "dee TRINK-flahsh-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, {}) },
        { de: "die Hausschuhe", ru: "indoor slippers", tr: "dee HOWSS-shoo-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}) },
        // Used as generic icon
        { de: "das Kuscheltier", ru: "stuffed animal", tr: "dahs KOO-shel-teer", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}) }
      ]
    },
    {
      category: "Actions and states",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-pink-500" }),
      items: [
        { de: "abholen", ru: "to pick up", tr: "AHP-hoh-len", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}) },
        { de: "bringen", ru: "to drop off", tr: "BRING-en", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) },
        { de: "trösten", ru: "to comfort", tr: "TRÖ-sten", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}) },
        { de: "streiten", ru: "to argue", tr: "SHTRY-ten", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, {}) },
        { de: "teilen", ru: "to share", tr: "TY-len", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {}) },
        { de: "müde sein", ru: "to be tired", tr: "MÜ-duh zine", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {}) }
      ]
    },
    {
      category: "Clothes and the outdoors",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shirt, { className: "w-5 h-5 text-blue-500" }),
      items: [
        { de: "die Mütze", ru: "hat", tr: "dee MÜTS-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, {}) },
        { de: "die Matschhose", ru: "waterproof pants", tr: "dee MAHTCH-hoh-zuh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}) },
        { de: "Gummistiefel", ru: "rain boots", tr: "GOOM-ee-shtee-fel", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}) },
        { de: "draußen spielen", ru: "to play outside", tr: "DROWSS-en SHPEEL-en", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}) },
        { de: "Wechselwäsche", ru: "change of clothes", tr: "VEK-sel-vesh-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shirt, {}) }
      ]
    },
    {
      category: "Key phrases",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 text-green-500" }),
      items: [
        { de: "Hat er gut gegessen?", ru: "Did he eat well?", tr: "haht air GOOT guh-GESS-en?" },
        { de: "Sie hat heute schlecht geschlafen.", ru: "She slept badly today.", tr: "zee haht HOY-tuh SHLEKHT guh-SHLAH-fen" },
        { de: "Ich komme um 15 Uhr.", ru: "I'll be there at 3 p.m.", tr: "ikh KOM-uh oom FÜNF-tsayn OOR" },
        { de: "Wir haben Windeln mitgebracht.", ru: "We've brought diapers.", tr: "veer HAH-ben VIN-deln MIT-guh-brahkht" },
        { de: "Gibt es heute einen Ausflug?", ru: "Is there an outing today?", tr: "geept es HOY-tuh INE-en OWSS-flook?" },
        { de: "Bis morgen!", ru: "See you tomorrow!", tr: "biss MOR-gen" }
      ]
    }
  ];
  var STORY_SEGMENTS = [
    [
      { text: "The morning started in a rush. We almost left ", type: "ru" },
      { text: "den Rucksack", type: "de", ru: "backpack" },
      { text: " at home! Luckily, we still made it on time. When we walked into the group room, ", type: "ru" },
      { text: "die Erzieherin", type: "de", ru: "kindergarten teacher" },
      { text: " came right over to us with a smile.", type: "ru" }
    ],
    [
      { text: "I helped my son take off ", type: "ru" },
      { text: "die Jacke", type: "de", ru: "his jacket" },
      { text: " and change into his ", type: "ru" },
      { text: "Hausschuhe", type: "de", ru: "slippers" },
      { text: ". He was a little cranky because he ", type: "ru" },
      { text: "war noch müde", type: "de", ru: "was still tired" },
      { text: ".", type: "ru" }
    ],
    [
      { text: "I gave the teacher ", type: "ru" },
      { text: "die Brotdose", type: "de", ru: "lunch box" },
      { text: " and said I'd pick him up a little early today. She nodded and suggested that my son ", type: "ru" },
      { text: "ein Buch lesen", type: "de", ru: "read a book" },
      { text: ", to take his mind off things.", type: "ru" }
    ],
    [
      { text: "On my way out I waved and said: “", type: "ru" },
      { text: "Viel Spaß!", type: "de", ru: "Have fun!" },
      { text: "” My son wasn't crying anymore, he'd already run off to ", type: "ru" },
      { text: "spielen", type: "de", ru: "play" },
      { text: " with his friends. My heart was at ease.", type: "ru" }
    ]
  ];
  var DIALOGS = [
    {
      id: "short",
      title: "Short: The morning routine",
      desc: "A quick drop-off and a check on the time.",
      lines: [
        { speaker: "Mama", textDe: "Guten Morgen, Julia! Hier ist Max.", textRu: "Good morning, Julia! Here's Max." },
        { speaker: "Julia (Erzieherin)", textDe: "Guten Morgen! Wie geht es ihm?", textRu: "Good morning! How is he?" },
        { speaker: "Mama", textDe: "Gut, aber er hat wenig gefrühstückt.", textRu: "Fine, but he didn't eat much breakfast." },
        { speaker: "Julia", textDe: "Kein Problem, wir essen gleich Obst.", textRu: "No problem, we're about to have some fruit." },
        { speaker: "Mama", textDe: "Super. Ich komme gegen 16 Uhr. Tschüss!", textRu: "Great. I'll be there around 4 p.m. Bye!" }
      ]
    },
    {
      id: "medium",
      title: "Medium: How was the day?",
      desc: "A typical chat when you pick up your child in the evening.",
      lines: [
        { speaker: "Papa", textDe: "Hallo! War alles in Ordnung heute?", textRu: "Hi! Was everything okay today?" },
        { speaker: "Erzieherin", textDe: "Ja, sehr gut. Max hat viel gemalt.", textRu: "Yes, very good. Max painted a lot." },
        { speaker: "Papa", textDe: "Hat er auch geschlafen?", textRu: "Did he sleep too?" },
        { speaker: "Erzieherin", textDe: "Nein, heute nicht. Er war zu aufgeregt.", textRu: "No, not today. He was too excited." },
        { speaker: "Papa", textDe: "Oh, verstehe. Dann wird er heute früh ins Bett gehen.", textRu: "Oh, I see. Then he'll go to bed early tonight." },
        { speaker: "Erzieherin", textDe: "Das ist eine gute Idee. Bis morgen!", textRu: "That's a good idea. See you tomorrow!" }
      ]
    },
    {
      id: "long",
      title: "Long: The teddy bear drama",
      desc: "Solving a small problem: a favorite toy is lost.",
      lines: [
        { speaker: "Mama", textDe: "Entschuldigung, haben Sie vielleicht den Teddybären gesehen?", textRu: "Excuse me, have you seen the teddy bear by any chance?" },
        { speaker: "Erzieherin", textDe: "Welchen Teddy? Den kleinen braunen?", textRu: "Which teddy? The little brown one?" },
        { speaker: "Mama", textDe: "Genau. Emma weint schon den ganzen Weg.", textRu: "Exactly. Emma has been crying the whole way here." },
        { speaker: "Erzieherin", textDe: "Ach, keine Sorge! Ich glaube, er liegt im Ruheraum.", textRu: "Oh, don't worry! I think he's in the nap room." },
        { speaker: "Erzieherin", textDe: "Moment... Ah, hier ist er!", textRu: "One moment... Ah, here he is!" },
        { speaker: "Mama", textDe: "Oh, Gott sei Dank! Vielen, vielen Dank!", textRu: "Oh, thank God! Thank you so, so much!" },
        { speaker: "Erzieherin", textDe: "Gerne. Morgen passen wir besser auf.", textRu: "You're welcome. We'll keep a closer eye on him tomorrow." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "What's the polite way to tell the teacher that your child slept badly?",
      options: [
        { text: "Er hat nicht geschlafen!", correct: false },
        { text: "Er hat heute schlecht geschlafen.", correct: true },
        { text: "Schlafen war Katastrophe.", correct: false }
      ],
      explanation: "“Er hat heute schlecht geschlafen” sounds neutral and informative, without any extra drama. It helps the teacher understand how your child is feeling."
    },
    {
      question: "What is a “Matschhose”?",
      options: [
        { text: "A winter hat", correct: false },
        { text: "Mud-proof, waterproof pants", correct: true },
        { text: "Pajamas", correct: false }
      ],
      explanation: "Matschhose (from Matsch: mud, slush) is a must-have at German kindergartens: waterproof pants that go on over regular clothes."
    },
    {
      question: "You want to know if your child has eaten. You ask:",
      options: [
        { text: "Essen gut?", correct: false },
        { text: "Hat er gut gegessen?", correct: true },
        { text: "Will er essen?", correct: false }
      ],
      explanation: "We use the Perfekt (past tense): Hat er ... gegessen? (Did he eat ...?). It's the most common way to ask this question."
    },
    {
      question: "The teacher says: “Wir gehen heute raus”. What does that mean?",
      options: [
        { text: "We're going outside.", correct: true },
        { text: "We're going to bed.", correct: false },
        { text: "We're going to paint.", correct: false }
      ],
      explanation: "“Raus” is short for “hinaus” and “heraus”: out, outside. So the kids need their outdoor clothes."
    },
    {
      question: "What does “kuscheln” mean?",
      options: [
        { text: "To eat", correct: false },
        { text: "To jump", correct: false },
        { text: "To cuddle", correct: true }
      ],
      explanation: "Kuscheln is a very important word! It's all about cozy hugs when a child is sad or wants some affection."
    },
    {
      question: "You'll pick up your child at 3 o'clock. How do you say that?",
      options: [
        { text: "Ich nehme ihn 3 Uhr.", correct: false },
        { text: "Ich komme um 15 Uhr.", correct: true },
        { text: "Ich bin da 3.", correct: false }
      ],
      explanation: "Germany usually goes by the 24-hour clock to be precise (15 Uhr), with the verb kommen (I'll come) or abholen (I'll pick up)."
    }
  ];
  var HeroSection = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const hasFetched = (0, import_react4.useRef)(false);
    (0, import_react4.useEffect)(() => {
      if (hasFetched.current) return;
      hasFetched.current = true;
      const generateImage = async () => {
        if (!API_KEY) return;
        setLoading(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "A cozy, pastel-toned kindergarten classroom corner with soft sunlight, toys, books, pop art style, soft dotted textures, cute 3d render, feminine and dreamy" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setImageUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setLoading(false);
        }
      };
      generateImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 rounded-3xl overflow-hidden shadow-xl mb-8 group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-pink-200 to-purple-200 animate-pulse" }),
      imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Cozy Kindergarten", className: "w-full h-full object-cover transition-transform duration-700 hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-purple-100 bg-[radial-gradient(#d8b4fe_1px,transparent_1px)] [background-size:16px_16px]", children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-500 font-medium animate-bounce", children: "Loading…" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-purple-400", children: "Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-0 left-0 right-0 p-6 bg-white/30 backdrop-blur-md border-t border-white/40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl font-bold text-slate-800 tracking-tight drop-shadow-sm", children: "Im Kindergarten" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 font-medium", children: "Talking to the teacher without the stress" })
      ] })
    ] });
  };
  var VocabCard = ({ item }) => {
    const [playing, setPlaying] = (0, import_react4.useState)(false);
    const handlePlay = async () => {
      if (playing) return;
      setPlaying(true);
      await playTTS(item.de, () => {
      });
      setPlaying(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        onClick: handlePlay,
        className: "group relative bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-2 border-transparent hover:border-purple-200 hover:shadow-[4px_4px_0px_0px_rgba(233,213,255,1)] transition-all duration-300 cursor-pointer flex items-center gap-4 transform hover:-translate-y-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-gradient-to-tr from-pink-100 to-purple-100 flex items-center justify-center text-purple-500 shadow-inner", children: item.icon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-800 leading-tight", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 font-medium", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-purple-600 mt-1 font-semibold bg-purple-50 inline-block px-2 py-0.5 rounded-full", children: item.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "w-8 h-8 rounded-full bg-purple-50 text-purple-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
        ]
      }
    );
  };
  var StoryBlock = () => {
    const [playingWord, setPlayingWord] = (0, import_react4.useState)(null);
    const playWord = async (text, idx) => {
      setPlayingWord(idx);
      await playTTS(text, () => {
      });
      setPlayingWord(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white/50 shadow-sm relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-10 -right-10 w-32 h-32 bg-yellow-100 rounded-full mix-blend-multiply filter blur-xl opacity-70" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-10 -left-10 w-32 h-32 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "text-yellow-400" }),
        " Morning at kindergarten"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 relative z-10 text-lg leading-relaxed text-slate-700", children: STORY_SEGMENTS.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.map((seg, sIdx) => {
        if (seg.type === "de") {
          const isPlaying = playingWord === `${pIdx}-${sIdx}`;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => playWord(seg.text, `${pIdx}-${sIdx}`),
              className: `
                        inline-flex items-center mx-1 px-2 py-0.5 rounded-xl cursor-pointer transition-all duration-200 border border-transparent
                        ${isPlaying ? "bg-purple-200 scale-105 shadow-md" : "bg-white shadow-sm hover:shadow-md hover:scale-105 hover:bg-purple-50 text-purple-700 font-semibold border-purple-100"}
                      `,
              title: seg.ru,
              children: [
                seg.text,
                isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-1 animate-pulse" })
              ]
            },
            sIdx
          );
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: seg.text }, sIdx);
      }) }, pIdx)) })
    ] }) });
  };
  var DialogSection = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(DIALOGS[0]);
    const [playingLine, setPlayingLine] = (0, import_react4.useState)(null);
    const playLine = async (text, idx) => {
      setPlayingLine(idx);
      await playTTS(text, () => {
      });
      setPlayingLine(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 justify-center", children: DIALOGS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(d),
          className: `px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border-2 
              ${activeDialog.id === d.id ? "bg-slate-800 text-white border-slate-800 shadow-lg transform scale-105" : "bg-white text-slate-600 border-transparent hover:border-slate-200"}`,
          children: d.title
        },
        d.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 p-6 rounded-3xl border border-slate-100 min-h-[400px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-700", children: activeDialog.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-sm", children: activeDialog.desc })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: activeDialog.lines.map((line, idx) => {
          const isMama = line.speaker === "Mama" || line.speaker === "Papa";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              className: `flex ${isMama ? "justify-end" : "justify-start"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  className: `
                    max-w-[80%] rounded-2xl p-4 relative group cursor-pointer transition-all hover:scale-[1.02]
                    ${isMama ? "bg-purple-100 text-slate-800 rounded-tr-sm" : "bg-white text-slate-800 shadow-sm border border-slate-100 rounded-tl-sm"}
                  `,
                  onClick: () => playLine(line.textDe, idx),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold mb-1 opacity-50 uppercase tracking-wider", children: line.speaker }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-medium text-lg mb-1 flex items-center gap-2", children: [
                      line.textDe,
                      playingLine === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-purple-500 animate-pulse" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm opacity-60 border-t border-black/5 pt-1 mt-1", children: line.textRu }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 w-3 h-3 ${isMama ? "-right-1.5 bg-purple-100" : "-left-1.5 bg-white border-l border-t border-slate-100"} transform rotate-45` })
                  ]
                }
              )
            },
            idx
          );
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
      setIsCorrect(QUIZ_DATA[currentQ].options[idx].correct);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setCurrentQ(0);
        setSelected(null);
        setIsCorrect(null);
      }
    };
    const q = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(244,244,245,1)] border-2 border-slate-50", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", children: [
          "Question ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_DATA.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-2 h-2 rounded-full ${i === currentQ ? "bg-purple-500" : "bg-slate-200"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: q.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
        let stateClass = "border-slate-100 hover:border-purple-200 hover:bg-purple-50";
        if (selected !== null) {
          if (idx === selected) {
            stateClass = opt.correct ? "bg-green-100 border-green-200 text-green-800 ring-2 ring-green-100" : "bg-red-50 border-red-100 text-red-800";
          } else if (opt.correct) {
            stateClass = "bg-green-50 border-green-200 text-green-700 opacity-60";
          } else {
            stateClass = "opacity-40";
          }
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: selected !== null,
            className: `w-full text-left p-4 rounded-xl border-2 font-medium transition-all duration-200 flex justify-between items-center ${stateClass}`,
            children: [
              opt.text,
              selected === idx && (opt.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }))
            ]
          },
          idx
        );
      }) }),
      selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 animate-fade-in-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-xl ${isCorrect ? "bg-green-50" : "bg-purple-50"} mb-4`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: `font-bold mb-1 ${isCorrect ? "text-green-700" : "text-purple-700"}`, children: isCorrect ? "Great! Richtig!" : "Almost..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm leading-relaxed", children: q.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: nextQ,
            className: "w-full py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
            children: currentQ < QUIZ_DATA.length - 1 ? "Next" : "Start over"
          }
        )
      ] })
    ] }) });
  };
  var WowExercise = () => {
    const [mood, setMood] = (0, import_react4.useState)(null);
    const [object, setObject] = (0, import_react4.useState)(null);
    const [phrase, setPhrase] = (0, import_react4.useState)(null);
    const [completed, setCompleted] = (0, import_react4.useState)(false);
    const [loadingAudio, setLoadingAudio] = (0, import_react4.useState)(false);
    const reset = () => {
      setMood(null);
      setObject(null);
      setPhrase(null);
      setCompleted(false);
    };
    (0, import_react4.useEffect)(() => {
      if (mood && object && phrase && !completed) {
        setCompleted(true);
      }
    }, [mood, object, phrase, completed]);
    const handlePlayScene = async () => {
      if (!phrase) return;
      setLoadingAudio(true);
      const fullText = `${mood.de}. Ich habe ${object.de}. ${phrase.de}`;
      await playTTS(fullText, setLoadingAudio);
    };
    const Step = ({ title, options, selected, onSelect }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-sm font-bold text-slate-400 uppercase tracking-widest mb-3", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-3 overflow-x-auto pb-2", children: options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => onSelect(opt),
          className: `
              flex-shrink-0 px-4 py-3 rounded-2xl border-2 transition-all duration-300 min-w-[120px] text-center
              ${selected?.de === opt.de ? "border-purple-400 bg-purple-50 text-purple-900 shadow-md scale-105" : "border-slate-100 bg-white text-slate-600 hover:border-purple-200"}
            `,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-2xl mb-1", children: opt.emoji }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-sm", children: opt.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-60", children: opt.ru })
          ]
        },
        idx
      )) })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-6 md:p-10 border border-white shadow-xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-10 bg-[radial-gradient(#6366f1_2px,transparent_2px)] [background-size:24px_24px] pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-black text-slate-800 mb-2", children: "Mein Kita-Morgen" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Build your perfect kindergarten goodbye" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8 relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Step,
            {
              title: "Mood",
              selected: mood,
              onSelect: setMood,
              options: [
                { de: "Entspannt", ru: "Relaxed", emoji: "🧘‍♀️" },
                { de: "Fröhlich", ru: "Cheerful", emoji: "☀️" },
                { de: "Liebevoll", ru: "With love", emoji: "💖" }
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Step,
            {
              title: "An important item",
              selected: object,
              onSelect: setObject,
              options: [
                { de: "den Teddy", ru: "Teddy bear", emoji: "🧸" },
                { de: "das Auto", ru: "Toy car", emoji: "🚗" },
                { de: "das Buch", ru: "Book", emoji: "📚" }
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Step,
            {
              title: "A goodbye phrase",
              selected: phrase,
              onSelect: setPhrase,
              options: [
                { de: "Hab einen schönen Tag!", ru: "Have a nice day!", emoji: "👋" },
                { de: "Ich hab dich lieb.", ru: "I love you.", emoji: "❤️" },
                { de: "Viel Spaß beim Spielen!", ru: "Have fun playing!", emoji: "g" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center justify-center", children: !completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full aspect-square max-w-sm rounded-3xl border-4 border-dashed border-purple-200 flex flex-col items-center justify-center text-purple-300 bg-white/50 backdrop-blur-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48, className: "mb-4 opacity-50" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-center px-6", children: "Pick the items on the left to create a card" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-pop-in w-full max-w-sm relative group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] border-2 border-slate-100 text-center relative overflow-hidden transform transition-transform duration-500 hover:scale-105", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${mood?.de === "Fröhlich" ? "from-yellow-300 to-orange-300" : "from-pink-300 to-purple-300"}` }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-6xl mb-4 animate-bounce-slow", children: mood?.emoji }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-black text-slate-800 mb-2", children: phrase?.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-6", children: phrase?.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 rounded-2xl p-4 flex items-center justify-center gap-3 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-2xl", children: object?.emoji }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-slate-700", children: object?.de })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: handlePlayScene,
                disabled: loadingAudio,
                className: "w-full py-3 bg-purple-500 text-white rounded-xl font-bold hover:bg-purple-600 transition-colors flex items-center justify-center gap-2",
                children: [
                  loadingAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, fill: "currentColor" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen to the story" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-slate-400 text-sm hover:text-slate-600 underline", children: "Build it again" })
        ] }) })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const tabs = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 18 }) },
      { id: "story", label: "Story", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 18 }) },
      { id: "dialogs", label: "Dialogues", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 18 }) },
      { id: "wow", label: "Builder", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#FDFBF7] font-sans text-slate-800 selection:bg-purple-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pop-in {
          0% { opacity: 0; transform: scale(0.9); }
          50% { transform: scale(1.02); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
        .animate-pop-in { animation: pop-in 0.5s ease-out forwards; }
        .animate-bounce-slow { animation: bounce 3s infinite; }
      ` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto px-4 py-8 pb-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex overflow-x-auto gap-2 mb-10 pb-2 scrollbar-hide", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `
                flex items-center gap-2 px-5 py-3 rounded-full font-bold whitespace-nowrap transition-all duration-300
                ${activeTab === tab.id ? "bg-slate-800 text-white shadow-lg transform scale-105" : "bg-white text-slate-500 hover:bg-white/80 hover:text-purple-500"}
              `,
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "animate-fade-in-up min-h-[500px]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: VOCAB_DATA.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-white rounded-xl shadow-sm border border-slate-100", children: group.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-slate-700", children: group.category })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: group.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, i)) })
          ] }, idx)) }),
          activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryBlock, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSection, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "wow" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowExercise, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full mt-8 bg-white/80 backdrop-blur-md border-t border-slate-100 py-4 text-center z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-semibold text-slate-400 tracking-widest uppercase", children: "Made in 2025 by Stellas Deutsch • Soft Learning" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
