/* social-media-addiction */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/activity.mjs
  var __iconData = {
    name: "activity",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
          key: "169zse"
        }
      ]
    ]
  };
  __iconData.node;
  var Activity = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData3 = {
    name: "bot",
    size: 24,
    node: [
      ["path", { d: "M12 8V4H8", key: "hb8ula" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
      ["path", { d: "M2 14h2", key: "vft8re" }],
      ["path", { d: "M20 14h2", key: "4cs60a" }],
      ["path", { d: "M15 13v2", key: "1xurst" }],
      ["path", { d: "M9 13v2", key: "rq6x2g" }]
    ]
  };
  __iconData3.node;
  var Bot = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Brain = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData5 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData5.node;
  var Briefcase = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData6 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData6.node;
  var ChevronDown = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData7 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData7.node;
  var ChevronUp = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData8 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData8.node;
  var CircleCheck = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData9 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData9.node;
  var CircleQuestionMark = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData10 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData10.node;
  var CircleX = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData11 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData11.node;
  var Clock = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData12 = {
    name: "eye",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
          key: "1nclc0"
        }
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
    ]
  };
  __iconData12.node;
  var Eye = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-frowning.mjs
  var __iconData13 = {
    name: "face-slightly-frowning",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["path", { d: "M9 16a5 5 0 0 1 6 0", key: "qm5ecf" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["frown"]
  };
  __iconData13.node;
  var FaceSlightlyFrowning = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var FileText = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-handshake.mjs
  var __iconData15 = {
    name: "heart-handshake",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",
          key: "17lmqv"
        }
      ]
    ]
  };
  __iconData15.node;
  var HeartHandshake = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs
  var __iconData16 = {
    name: "image",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
      ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
    ]
  };
  __iconData16.node;
  var Image = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData17 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData17.node;
  var LoaderCircle = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData18 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData18.node;
  var Lock = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var MessageCircle = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Play = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData21 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData21.node;
  var RefreshCw = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Shield = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData23 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData23.node;
  var Smartphone = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var Sparkles = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-down.mjs
  var __iconData25 = {
    name: "trending-down",
    size: 24,
    node: [
      ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
      ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
    ]
  };
  __iconData25.node;
  var TrendingDown = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData26 = {
    name: "triangle-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
          key: "wmoenq"
        }
      ],
      ["path", { d: "M12 9v4", key: "juzpu7" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["alert-triangle", "triangle-alert"]
  };
  __iconData26.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData27 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData27.node;
  var User = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData28 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData28.node;
  var Users = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData29 = {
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
  __iconData29.node;
  var Volume2 = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData30 = {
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
  __iconData30.node;
  var Zap = createLucideIcon(__iconData30);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var apiCallWithRetry = async (url, options, retries = 5) => {
    const delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise((res) => setTimeout(res, delays[i]));
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length * (bitsPerSample / 8);
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);
    for (let i = 0; i < pcmData.length; i++) {
      view.setInt16(44 + i * 2, pcmData[i], true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  var audioCache = {};
  var VOCABULARY = [
    // Words (20)
    { word: "die Bestätigung", tr: "[bəˈʃtɛːtɪɡʊŋ]", ru: "validation, approval", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 20 }), examples: [{ de: "Viele Jugendliche suchen online nach der Bestätigung, die sie im realen Leben vermissen.", ru: "Many teenagers look online for the validation they miss in real life." }] },
    { word: "die Selbstinszenierung", tr: "[ˈzɛlpstɪnst͡seˌniːʁʊŋ]", ru: "self-presentation (often staged)", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 20 }), examples: [{ de: "Die permanente Selbstinszenierung auf Instagram führt zu einem verzerrten Realitätsbild.", ru: "Constant self-presentation on Instagram leads to a distorted picture of reality." }] },
    { word: "der Vergleichsdruck", tr: "[fɛɐ̯ˈɡlaɪ̯çsˌdʁʊk]", ru: "pressure to compare yourself with others", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { size: 20 }), examples: [{ de: "Der enorme Vergleichsdruck in sozialen Medien begünstigt Minderwertigkeitskomplexe.", ru: "The enormous pressure to compare yourself with others on social media encourages feelings of inferiority." }] },
    { word: "das Körperbild", tr: "[ˈkœʁpɐˌbɪlt]", ru: "body image", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }), examples: [{ de: "Bearbeitete Fotos beeinträchtigen das Körperbild junger Mädchen maßgeblich.", ru: "Edited photos have a major impact on the body image of young girls." }] },
    { word: "die Anerkennung", tr: "[ˈanʔɛɐ̯ˌkɛnʊŋ]", ru: "recognition", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 20 }), examples: [{ de: "Das ständige Streben nach digitaler Anerkennung kann in eine Sucht münden.", ru: "The constant pursuit of digital recognition can turn into an addiction." }] },
    { word: "der Algorithmus", tr: "[alɡoˈʁɪtmʊs]", ru: "algorithm", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Der Algorithmus von TikTok ist darauf programmiert, die Nutzer möglichst lange auf der Plattform zu halten.", ru: "TikTok's algorithm is programmed to keep users on the platform for as long as possible." }] },
    { word: "die Dopaminausschüttung", tr: "[dopaˈmiːnʔaʊ̯sˌʃʏtʊŋ]", ru: "dopamine release", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 20 }), examples: [{ de: "Jedes neue 'Like' sorgt für eine kurzfristige Dopaminausschüttung im Gehirn.", ru: "Every new 'like' triggers a brief dopamine release in the brain." }] },
    { word: "die Reizüberflutung", tr: "[ˈʁaɪ̯t͡sʔyːbɐˌfluːtʊŋ]", ru: "sensory overload", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }), examples: [{ de: "Die ständige Reizüberflutung durch endlose Feeds vermindert die Konzentrationsfähigkeit.", ru: "The constant sensory overload from endless feeds reduces the ability to concentrate." }] },
    { word: "das Selbstwertgefühl", tr: "[ˈzɛlpstveːɐ̯tɡəˌfyːl]", ru: "self-esteem", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Ein labiles Selbstwertgefühl macht Jugendliche besonders anfällig für Social-Media-Sucht.", ru: "Unstable self-esteem makes teenagers especially vulnerable to social media addiction." }] },
    { word: "die Entzugserscheinung", tr: "[ɛntˈt͡suːksʔɛɐ̯ˌʃaɪ̯nʊŋ]", ru: "withdrawal symptom", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlyFrowning, { size: 20 }), examples: [{ de: "Nimmt man ihnen das Smartphone weg, zeigen einige Teenager regelrechte Entzugserscheinungen.", ru: "If you take away their smartphones, some teenagers show real withdrawal symptoms." }] },
    { word: "die Aufmerksamkeitsspanne", tr: "[ˈaʊ̯fmɛʁkzaːmkaɪ̯tsˌʃpanə]", ru: "attention span", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 20 }), examples: [{ de: "Durch kurze Videos schrumpft die Aufmerksamkeitsspanne der Generation Z drastisch.", ru: "Short videos are drastically shrinking Generation Z's attention span." }] },
    { word: "die Interaktion", tr: "[ɪntɐʔakˈt͡sjoːn]", ru: "interaction", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 20 }), examples: [{ de: "Die virtuelle Interaktion ersetzt zunehmend den tiefgründigen Austausch im realen Leben.", ru: "Virtual interaction is increasingly replacing deep conversation in real life." }] },
    { word: "die Filterblase", tr: "[ˈfɪltɐˌblaːzə]", ru: "filter bubble", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 20 }), examples: [{ de: "Algorithmen sperren Nutzer in eine Filterblase ein, in der sie nur noch Gleichgesinnte sehen.", ru: "Algorithms lock users in a filter bubble where they only see like-minded people." }] },
    { word: "die FOMO (Fear Of Missing Out)", tr: "[ˈfoːmo]", ru: "FOMO, fear of missing out", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 20 }), examples: [{ de: "Die sogenannte FOMO zwingt viele dazu, pausenlos online zu sein.", ru: "So-called FOMO forces many people to be online nonstop." }] },
    { word: "das Cybermobbing", tr: "[ˈsaɪ̯bɐˌmɔbɪŋ]", ru: "cyberbullying", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 20 }), examples: [{ de: "Cybermobbing hat weitaus gravierendere psychische Folgen als herkömmliches Mobbing.", ru: "Cyberbullying has far more serious psychological consequences than traditional bullying." }] },
    { word: "die Bildschirmzeit", tr: "[ˈbɪltʃɪʁmˌt͡saɪ̯t]", ru: "screen time", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 20 }), examples: [{ de: "Eine Reduktion der täglichen Bildschirmzeit kann das psychische Wohlbefinden deutlich steigern.", ru: "Reducing daily screen time can significantly improve psychological well-being." }] },
    { word: "die Verzerrung", tr: "[fɛɐ̯ˈt͡sɛʁʊŋ]", ru: "distortion", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 20 }), examples: [{ de: "Die kognitive Verzerrung entsteht durch den ständigen Konsum idealisierter Lebensstile.", ru: "Cognitive distortion comes from constantly consuming idealized lifestyles." }] },
    { word: "die Suchtprävention", tr: "[ˈzʊxtpʁɛvɛnˌt͡sjoːn]", ru: "addiction prevention", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 20 }), examples: [{ de: "Suchtprävention an Schulen muss den kritischen Umgang mit sozialen Netzwerken thematisieren.", ru: "Addiction prevention in schools has to address the critical use of social networks." }] },
    { word: "die Medienkompetenz", tr: "[ˈmeːdiənkɔmpəˌtɛnt͡s]", ru: "media literacy", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }), examples: [{ de: "Medienkompetenz befähigt Jugendliche, manipulative Inhalte als solche zu erkennen.", ru: "Media literacy enables teenagers to recognize manipulative content for what it is." }] },
    { word: "das Wohlbefinden", tr: "[ˈvoːlbəˌfɪndən]", ru: "well-being", type: "word", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 20 }), examples: [{ de: "Exzessive Nutzung sozialer Medien korreliert negativ mit dem subjektiven Wohlbefinden.", ru: "Excessive use of social media correlates negatively with subjective well-being." }] },
    // Phrases (15)
    { word: "sich mit anderen vergleichen", tr: "[zɪç mɪt ˈandəʁən fɛɐ̯ˈɡlaɪ̯çən]", ru: "to compare yourself with others", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { size: 20 }), examples: [{ de: "Wer aufhört, sich ständig mit anderen zu vergleichen, lebt unbeschwerter.", ru: "If you stop constantly comparing yourself with others, life feels lighter." }] },
    { word: "ein unrealistisches Idealbild vermitteln", tr: "[aɪ̯n ʊnʁeaˈlɪstɪʃəs iˈdeːalˌbɪlt fɛɐ̯ˈmɪtəln]", ru: "to convey an unrealistic ideal", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 20 }), examples: [{ de: "Influencer vermitteln oft ein völlig unrealistisches Idealbild von Körper und Lebensstil.", ru: "Influencers often convey a completely unrealistic ideal of body and lifestyle." }] },
    { word: "nach virtueller Bestätigung suchen", tr: "[nax vɪʁtuˈɛlɐ bəˈʃtɛːtɪɡʊŋ ˈzuːxən]", ru: "to look for virtual validation", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 20 }), examples: [{ de: "Die permanente Suche nach virtueller Bestätigung macht abhängig von den Meinungen Fremder.", ru: "Constantly looking for virtual validation makes you dependent on the opinions of strangers." }] },
    { word: "den Bezug zur Realität verlieren", tr: "[deːn bəˈt͡suːk t͡suːɐ̯ ʁealiˈtɛːt fɛɐ̯ˈliːʁən]", ru: "to lose touch with reality", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 20 }), examples: [{ de: "Manche Nutzer verlieren den Bezug zur Realität und leben nur noch für das perfekte Foto.", ru: "Some users lose touch with reality and live only for the perfect photo." }] },
    { word: "in eine Abhängigkeit geraten", tr: "[ɪn ˈaɪ̯nə ˈapˌhɛŋɪçkaɪ̯t ɡəˈʁaːtən]", ru: "to slip into addiction", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 20 }), examples: [{ de: "Ohne klare Regeln können Heranwachsende schnell in eine digitale Abhängigkeit geraten.", ru: "Without clear rules, adolescents can quickly slip into digital addiction." }] },
    { word: "negative Auswirkungen auf die Psyche haben", tr: "[ˈneːɡatiːvə ˈaʊ̯sˌvɪʁkʊŋən aʊ̯f diː ˈpsyːçə ˈhaːbən]", ru: "to have a negative impact on mental health", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Schlafmangel durch abendliches Scrollen hat erwiesenermaßen negative Auswirkungen auf die Psyche.", ru: "Lack of sleep caused by scrolling in the evening has been proven to have a negative impact on mental health." }] },
    { word: "einem Schönheitsideal nacheifern", tr: "[ˈaɪ̯nəm ˈʃøːnhaɪ̯tsʔiˌdeːal ˈnaxˌʔaɪ̯fɐn]", ru: "to chase an ideal of beauty", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }), examples: [{ de: "Vielen Teenagern fällt es schwer, nicht dem makellosen Schönheitsideal auf Instagram nachzueifern.", ru: "Many teenagers find it hard not to chase the flawless ideal of beauty on Instagram." }] },
    { word: "Gefühle von Unzulänglichkeit auslösen", tr: "[ɡəˈfyːlə fɔn ˈʊnt͡suˌlɛŋlɪçkaɪ̯t ˈaʊ̯sˌløːzən]", ru: "to trigger feelings of inadequacy", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlyFrowning, { size: 20 }), examples: [{ de: "Die scheinbar perfekten Leben der anderen können rasch Gefühle von Unzulänglichkeit auslösen.", ru: "Other people's seemingly perfect lives can quickly trigger feelings of inadequacy." }] },
    { word: "sich vom echten Leben abkapseln", tr: "[zɪç fɔm ˈɛçtən ˈleːbən ˈapˌkapsəln]", ru: "to cut yourself off from real life", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 20 }), examples: [{ de: "Wer extrem süchtig ist, neigt dazu, sich komplett vom echten Leben abzukapseln.", ru: "People who are severely addicted tend to cut themselves off from real life completely." }] },
    { word: "das ständige Bedürfnis, online zu sein", tr: "[das ˈʃtɛndɪɡə bəˈdʏʁfnɪs ˈɔnlaɪ̯n t͡suː zaɪ̯n]", ru: "the constant need to be online", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Das ständige Bedürfnis, online zu sein, unterbricht wichtige Konzentrationsphasen beim Lernen.", ru: "The constant need to be online interrupts important phases of concentration when you study." }] },
    { word: "den Selbstwert an Likes koppeln", tr: "[deːn ˈzɛlpstveːɐ̯t an laɪ̯ks ˈkɔpəln]", ru: "to tie your self-worth to likes", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 20 }), examples: [{ de: "Es ist gefährlich, den eigenen Selbstwert an die Anzahl der Likes zu koppeln.", ru: "It's dangerous to tie your self-worth to the number of likes." }] },
    { word: "kritisch mit Medieninhalten umgehen", tr: "[ˈkʁiːtɪʃ mɪt ˈmeːdiənˌʔɪnhaltən ˈʊmˌɡeːən]", ru: "to approach media content critically", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Kinder müssen frühzeitig lernen, kritisch mit digitalen Medieninhalten umzugehen.", ru: "Children have to learn early on to approach digital media content critically." }] },
    { word: "psychische Beschwerden begünstigen", tr: "[ˈpsyːçɪʃə bəˈʃveːɐ̯dən bəˈɡʏnstɪɡən]", ru: "to contribute to mental health problems", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlyFrowning, { size: 20 }), examples: [{ de: "Eine toxische Online-Umgebung kann psychische Beschwerden wie Angststörungen begünstigen.", ru: "A toxic online environment can contribute to mental health problems such as anxiety disorders." }] },
    { word: "die Kontrolle über den Konsum verlieren", tr: "[diː kɔnˈtʁɔlə ˈyːbɐ deːn kɔnˈzuːm fɛɐ̯ˈliːʁən]", ru: "to lose control over your use", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }), examples: [{ de: "Oft merken die Betroffenen nicht einmal, dass sie die Kontrolle über ihren Konsum verloren haben.", ru: "Those affected often don't even notice that they've lost control over their use (of social media)." }] },
    { word: "einen digitalen Detox durchführen", tr: "[ˈaɪ̯nən diɡiˈtaːlən ˈdeːtɔks ˈdʊʁçˌfyːʁən]", ru: "to do a digital detox", type: "phrase", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }), examples: [{ de: "Experten raten dazu, regelmäßig einen digitalen Detox durchzuführen, um abzuschalten.", ru: "Experts recommend doing a digital detox regularly to switch off." }] }
  ];
  var READING_TEXT = [
    {
      paragraph: [
        { de: "Die Omnipräsenz sozialer Medien hat den Alltag von Heranwachsenden fundamental transformiert.", ru: "The omnipresence of social media has fundamentally transformed the everyday lives of adolescents." },
        { de: "Plattformen wie Instagram und TikTok sind längst keine reinen Unterhaltungsmedien mehr, sondern fungieren als zentrale Räume für Identitätsfindung und soziale Interaktion.", ru: "Platforms like Instagram and TikTok have long since stopped being mere entertainment; they now serve as central spaces for finding an identity and for social interaction." },
        { de: "Diese ständige digitale Vernetzung birgt jedoch ein erhebliches Risiko für die psychosoziale Entwicklung.", ru: "However, this constant digital connectedness carries a considerable risk for psychosocial development." }
      ]
    },
    {
      paragraph: [
        { de: "Der Mechanismus hinter der Sogwirkung dieser Apps basiert auf neurobiologischen Prinzipien.", ru: "The mechanism behind the pull of these apps is based on neurobiological principles." },
        { de: "Jeder erhaltene Like und jeder endlose Scroll-Vorgang im Feed provozieren eine subtile Dopaminausschüttung im Belohnungszentrum des Gehirns.", ru: "Every like received and every endless scroll through the feed triggers a subtle dopamine release in the brain's reward center." },
        { de: "Besonders der Algorithmus von TikTok ist meisterhaft darin programmiert, die Nutzer in einer Feedbackschleife aus kurzen, hochstimulierenden Reizen gefangen zu halten, was die Aufmerksamkeitsspanne auf Dauer drastisch reduziert.", ru: "TikTok's algorithm in particular is masterfully programmed to keep users trapped in a feedback loop of short, highly stimulating content, which drastically reduces the attention span over time." }
      ]
    },
    {
      paragraph: [
        { de: "Ein weiteres gravierendes Problem stellt die permanente Selbstinszenierung dar, die insbesondere auf Instagram kultiviert wird.", ru: "Another serious problem is the constant self-presentation that is cultivated on Instagram in particular." },
        { de: "Jugendliche sehen sich einem unerbittlichen Vergleichsdruck ausgesetzt, da sie ihre komplexe Realität mit den stark gefilterten und kuratierten Highlights anderer vergleichen.", ru: "Teenagers are exposed to relentless pressure to compare, because they measure their complex reality against the heavily filtered and curated highlights of others." },
        { de: "Diese kognitive Verzerrung kann zu einem negativen Körperbild und tiefgreifenden Gefühlen der Unzulänglichkeit führen.", ru: "This cognitive distortion can lead to a negative body image and deep feelings of inadequacy." }
      ]
    },
    {
      paragraph: [
        { de: "Darüber hinaus verschärft die sogenannte FOMO (Fear Of Missing Out) das Suchtverhalten.", ru: "On top of that, so-called FOMO (Fear Of Missing Out) makes the addictive behavior worse." },
        { de: "Die Angst, gesellschaftlich ins Abseits zu geraten, zwingt viele Teenager dazu, nahezu pausenlos online zu sein und auf Benachrichtigungen unmittelbar zu reagieren.", ru: "The fear of being left out socially forces many teenagers to be online almost nonstop and to respond to notifications immediately." },
        { de: "Sollte dieser ständige Zugang unterbrochen werden, treten häufig reale Entzugserscheinungen wie Unruhe oder Reizbarkeit auf.", ru: "If this constant access is interrupted, real withdrawal symptoms such as restlessness or irritability often appear." }
      ]
    },
    {
      paragraph: [
        { de: "Um dieser bedenklichen Entwicklung entgegenzuwirken, ist eine fundierte Suchtprävention unabdingbar.", ru: "To counteract this worrying development, solid addiction prevention is essential." },
        { de: "Es reicht nicht aus, lediglich Bildschirmzeiten zu limitieren; vielmehr muss die Vermittlung von Medienkompetenz im Vordergrund stehen.", ru: "It isn't enough just to limit screen time; instead, teaching media literacy has to be the priority." },
        { de: "Jugendliche müssen lernen, Algorithmen kritisch zu hinterfragen und ihren Selbstwert von virtueller Bestätigung zu entkoppeln, um eine gesunde Balance zwischen digitaler und physischer Welt zu finden.", ru: "Teenagers have to learn to question algorithms critically and to separate their self-worth from virtual validation in order to find a healthy balance between the digital and the physical world." }
      ]
    }
  ];
  var DIALOGS = [
    {
      id: "basic",
      title: "Basic level: Talking about screen time",
      lines: [
        { speaker: "Anna", de: "Hey, hast du gestern meine Story gesehen? Ich habe sie extra für dich gepostet.", ru: "Hey, did you see my story yesterday? I posted it especially for you." },
        { speaker: "Lukas", de: "Nein, sorry. Ich versuche gerade, meine Bildschirmzeit zu reduzieren. Ich war gestern Abend gar nicht auf Insta.", ru: "No, sorry. I'm trying to cut down on my screen time right now. I wasn't on Insta at all last night." },
        { speaker: "Anna", de: "Echt? Wie hältst du das aus? Ich habe sofort das Gefühl, etwas Wichtiges zu verpassen.", ru: "Really? How do you stand it? I immediately feel like I'm missing something important." },
        { speaker: "Lukas", de: "Es war am Anfang schwer, diese FOMO zu ignorieren. Aber ehrlich gesagt, schlafe ich jetzt viel besser.", ru: "At first it was hard to ignore that FOMO. But honestly, I sleep much better now." }
      ]
    },
    {
      id: "medium",
      title: "Intermediate level: A mother and daughter discuss rules",
      lines: [
        { speaker: "Mutter", de: "Mia, wir müssen über deinen Handykonsum sprechen. Du starrst ja nur noch auf diesen Bildschirm, sogar beim Essen.", ru: "Mia, we need to talk about how much you use your phone. All you do is stare at that screen, even during meals." },
        { speaker: "Mia", de: "Mama, übertreib nicht! Ich schreibe nur mit meinen Freunden. Das ist heute nun mal unsere Art der Interaktion.", ru: "Mom, don't exaggerate! I'm just texting my friends. That's simply how we interact these days." },
        { speaker: "Mutter", de: "Es geht nicht um ein paar Nachrichten. Es geht um diese ständige Reizüberflutung. TikTok ist darauf programmiert, dich abhängig zu machen.", ru: "It's not about a few messages. It's about this constant sensory overload. TikTok is programmed to make you addicted." },
        { speaker: "Mia", de: "Ich habe das völlig unter Kontrolle. Ich vergleiche mich ja nicht mal mit diesen unrealistischen Influencern.", ru: "I have it completely under control. I don't even compare myself with those unrealistic influencers." },
        { speaker: "Mutter", de: "Trotzdem werden wir ab sofort handyfreie Zeiten einführen. Eine Stunde vor dem Schlafengehen ist das Gerät tabu.", ru: "Even so, we're introducing phone-free times from now on. An hour before bedtime, the device is off limits." }
      ]
    },
    {
      id: "hard",
      title: "Advanced level: A professional discussion at school",
      lines: [
        { speaker: "Herr Weber (Lehrer)", de: "Frau Doktor, ich beobachte eine zunehmende Konzentrationsschwäche bei meinen Schülern. Die Aufmerksamkeitsspanne scheint drastisch zu schrumpfen.", ru: "Doctor, I'm noticing that my students are finding it harder and harder to concentrate. Their attention span seems to be shrinking drastically." },
        { speaker: "Dr. Stein (Psychologin)", de: "Das ist eine typische Manifestation des exzessiven Medienkonsums. Die ständige Dopaminausschüttung durch Micro-Content führt zu einer Gewöhnung.", ru: "That's a typical sign of excessive media consumption. The constant dopamine release from micro-content leads to habituation." },
        { speaker: "Herr Weber", de: "Zudem bemerke ich einen enormen Vergleichsdruck. Einige Schülerinnen leiden sichtbar unter einem verzerrten Körperbild, das durch Instagram suggeriert wird.", ru: "I also notice an enormous pressure to compare. Some of the girls are visibly suffering from a distorted body image suggested by Instagram." },
        { speaker: "Dr. Stein", de: "Genau dort muss eine effektive Suchtprävention ansetzen. Wir müssen die Medienkompetenz stärken, damit sie lernen, diesen unrealistischen Idealbildern kritisch zu begegnen und ihren Selbstwert nicht an virtuelle Bestätigung zu koppeln.", ru: "That's exactly where effective addiction prevention has to start. We need to strengthen media literacy so that they learn to look critically at these unrealistic ideals and not to tie their self-worth to virtual validation." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Was bedeutet der Begriff 'Dopaminausschüttung' im Kontext von Social Media?",
      options: [
        "Die Einschränkung der Bildschirmzeit durch Eltern.",
        "Ein Filter, der Bilder weicher erscheinen lässt.",
        "Die Ausschüttung eines Glückshormons im Gehirn bei Erhalt eines Likes.",
        "Das Löschen von negativen Kommentaren durch einen Algorithmus."
      ],
      correct: 2,
      explanation: "'Die Dopaminausschüttung' is the release of dopamine. Social media triggers brief bursts of this hormone (for example, when you get a like), and that is how the addiction mechanism builds up."
    },
    {
      question: "Welches Wort beschreibt das Phänomen, wenn man glaubt, man müsse immer online sein, um nichts zu verpassen?",
      options: ["Die Reizüberflutung", "Die FOMO", "Das Cybermobbing", "Die Filterblase"],
      correct: 1,
      explanation: "FOMO stands for 'Fear Of Missing Out'. It's the psychological pressure that makes you check for updates all the time."
    },
    {
      question: "Ergänzen Sie den Satz logisch: 'Der ständige _______ auf Instagram führt oft zu einem negativen Körperbild.'",
      options: ["Algorithmus", "Vergleichsdruck", "Detox", "Bezug"],
      correct: 1,
      explanation: "The right word is 'der Vergleichsdruck' (the pressure to compare yourself with others). Constantly comparing yourself with other people's filtered photos has a negative effect on how you see your own body (Körperbild)."
    },
    {
      question: "Welche Grammatikkonstruktion ist korrekt? 'Es ist wichtig, ______.'",
      options: [
        "dass man sein Selbstwert nicht an Likes koppelt",
        "seinen Selbstwert nicht an Likes zu koppeln",
        "nicht seinen Selbstwert an Likes koppeln",
        "zu seinen Selbstwert nicht an Likes koppeln"
      ],
      correct: 1,
      explanation: "This is an infinitive construction (Infinitivkonstruktion) with 'zu': 'seinen Selbstwert nicht an Likes zu koppeln'. The version 'dass man seinen...' (with 'seinen', not 'sein') would also be grammatically possible, but here it contains a mistake (sein instead of seinen)."
    },
    {
      question: "Was ist laut dem Text 'Authentic Reading' eine effektive Methode der Suchtprävention?",
      options: [
        "Das komplette Verbot von Smartphones an Schulen.",
        "Die reine Limitierung der Bildschirmzeit.",
        "Die Vermittlung von Medienkompetenz.",
        "Die Erhöhung der Aufmerksamkeitsspanne durch Medikamente."
      ],
      correct: 2,
      explanation: "The text says: 'Es reicht nicht aus, lediglich Bildschirmzeiten zu limitieren; vielmehr muss die Vermittlung von Medienkompetenz im Vordergrund stehen.' (Limiting screen time isn't enough; teaching media literacy has to be the priority.)"
    },
    {
      question: "Welches Verb passt am besten? 'Die ständige digitale Vernetzung ______ ein erhebliches Risiko.'",
      options: ["vermittelt", "löst", "birgt", "schrumpft"],
      correct: 2,
      explanation: "'Ein Risiko bergen' (to carry a risk) is a fixed, advanced (C1 level) expression (from the verb bergen: to hold, to contain). 'Die Vernetzung birgt ein Risiko' = Being connected carries a risk."
    }
  ];
  var CHAT_PERSONAS = [
    { id: "dr_weber", name: "Dr. Weber", role: "Psychotherapeut", description: "A strict, analytical psychotherapist. Uses 'Sie'.", system: "Du bist Dr. Weber, ein erfahrener Psychotherapeut spezialisiert auf Medienabhängigkeit. Du sprichst formell (Sie), verwendest Fachvokabular (Niveau B2-C1) und analysierst die Situation des Nutzers. Deine Antworten sind kurz (max. 3 Sätze) und prägnant für einen Chat." },
    { id: "lukas", name: "Lukas", role: "Jugendlicher", description: "A teenager trying to beat his addiction. Uses 'du'.", system: "Du bist Lukas, ein 17-Jähriger, der versucht, seine Instagram- und TikTok-Sucht in den Griff zu bekommen. Du sprichst informell (du), verwendest Jugendsprache gemischt mit B2-Vokabular. Du teilst deine eigenen Probleme (FOMO, Vergleichsdruck). Antworten max. 3 Sätze." },
    { id: "frau_schmidt", name: "Frau Schmidt", role: "Medienpädagogin", description: "A friendly media educator. Uses 'Sie'.", system: "Du bist Frau Schmidt, eine empathische und informierte Medienpädagogin. Du sprichst formell (Sie) aber sehr freundlich. Du gibst praktische Tipps zur Medienkompetenz und zum digitalen Detox (Niveau B2-C1). Antworten max. 3 Sätze." }
  ];
  var TtsButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying) return;
      if (audioCache[text]) {
        playAudioBlob(audioCache[text]);
        return;
      }
      setIsPlaying(true);
      try {
        const response = await apiCallWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
                }
              },
              model: "gemini-2.5-flash-preview-tts"
            })
          }
        );
        const base64Data = response.candidates[0].content.parts[0].inlineData.data;
        const binaryString = window.atob(base64Data);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const pcm16Data = new Int16Array(bytes.buffer);
        const wavBlob = pcmToWav(pcm16Data, 24e3);
        audioCache[text] = wavBlob;
        playAudioBlob(wavBlob);
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setIsPlaying(false);
      }
    };
    const playAudioBlob = (blob) => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.play();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isPlaying,
        className: `p-2 rounded-full transition-all flex-shrink-0 ${isPlaying ? "bg-blue-100 text-blue-600 animate-pulse" : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-500"} ${className}`,
        title: "Listen",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
      }
    );
  };
  var VocabularyTab = () => {
    const [expandedIndex, setExpandedIndex] = (0, import_react4.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-gray-800 mb-2 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-600" }),
          " Vocabulary & phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Tap a card to see examples in context (B2-C1 level)." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item, index) => {
        const isExpanded = expandedIndex === index;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: `bg-white rounded-3xl overflow-hidden transition-all duration-300 border ${isExpanded ? "border-blue-300 shadow-md ring-4 ring-blue-50" : "border-gray-100 shadow-sm hover:shadow-md cursor-pointer"}`,
            onClick: () => setExpandedIndex(isExpanded ? null : index),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 flex-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${item.type === "phrase" ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-600"}`, children: item.icon }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-semibold text-lg text-gray-800", children: item.word }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm text-gray-500 flex gap-2 items-center", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded", children: item.tr }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.ru })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TtsButton, { text: item.word }),
                  isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-gray-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-gray-400" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-300 ease-in-out ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden bg-gray-50/50`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 pt-0 border-t border-gray-100 mt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 pt-3", children: "B2-C1 examples:" }),
                item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-3 last:mb-0 bg-white p-3 rounded-2xl border border-gray-100 flex gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TtsButton, { text: ex.de, className: "mt-1" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 font-medium", children: ex.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mt-1", children: ex.ru })
                  ] })
                ] }, i))
              ] }) })
            ]
          },
          index
        );
      }) })
    ] });
  };
  var ReadingTab = () => {
    const fullText = READING_TEXT.map((p) => p.paragraph.map((s) => s.de).join(" ")).join(" ");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 flex justify-between items-center flex-wrap gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-gray-800 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "text-blue-600" }),
            " Authentic text"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Tap any sentence to see a professional translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              const tempBtn = { stopPropagation: () => {
              } };
              alert("You can listen to words and lines of dialogue in the “Vocabulary” and “Dialogues” tabs.");
            },
            className: "flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-2xl font-medium transition-colors shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, fill: "currentColor" }),
              " Play Article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-lg leading-relaxed space-y-6", children: READING_TEXT.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para.paragraph.map((sentence, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "group relative inline-block mr-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "cursor-pointer hover:bg-blue-50 transition-colors duration-200 rounded px-0.5", children: sentence.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs md:max-w-md bg-gray-800 text-white text-sm p-3 rounded-xl shadow-lg z-10 pointer-events-none", children: [
          sentence.ru,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "absolute text-gray-800 h-2 w-full left-0 top-full", x: "0px", y: "0px", viewBox: "0 0 255 255", xmlSpace: "preserve", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { className: "fill-current", points: "0,0 127.5,127.5 255,0" }) })
        ] })
      ] }, sIdx)) }, pIdx)) })
    ] });
  };
  var DialogsTab = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(DIALOGS[0].id);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-blue-600" }),
          " Dialogues"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 flex-wrap", children: DIALOGS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveDialog(d.id),
            className: `px-5 py-2.5 rounded-2xl font-medium transition-all ${activeDialog === d.id ? "bg-blue-600 text-white shadow-md" : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:bg-blue-50"}`,
            children: d.title.split(":")[0]
          },
          d.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-gray-800 mb-6 pb-4 border-b border-gray-100", children: DIALOGS.find((d) => d.id === activeDialog)?.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS.find((d) => d.id === activeDialog)?.lines.map((line, idx) => {
          const isEven = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${isEven ? "" : "flex-row-reverse"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center font-bold text-blue-700 flex-shrink-0", children: line.speaker.charAt(0) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] ${isEven ? "" : "text-right"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-gray-500 mb-1 block", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `group relative p-4 rounded-3xl inline-block text-left ${isEven ? "bg-gray-100 rounded-tl-sm" : "bg-blue-50 text-blue-900 border border-blue-100 rounded-tr-sm"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm mt-2 opacity-70 border-t border-black/10 pt-2", children: line.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-2 ${isEven ? "-right-12" : "-left-12"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TtsButton, { text: line.de, className: "shadow-sm" }) })
              ] })
            ] })
          ] }, idx);
        }) })
      ] })
    ] });
  };
  var QuizTab = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelectedOpt(idx);
      setShowResult(true);
      if (idx === QUIZ[currentQ].correct) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      setCurrentQ((q2) => q2 + 1);
      setSelectedOpt(null);
      setShowResult(false);
    };
    const reset = () => {
      setCurrentQ(0);
      setSelectedOpt(null);
      setShowResult(false);
      setScore(0);
    };
    if (currentQ >= QUIZ.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-10 text-center shadow-sm border border-gray-100 animate-in zoom-in-95 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600", children: score }),
          " of ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-medium transition-colors", children: "Take it again" })
      ] });
    }
    const q = QUIZ[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-8 shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between text-sm text-gray-500 font-medium mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Points: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-medium text-gray-800 mb-8", children: q.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
        let btnClass = "w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 ";
        if (!showResult) {
          btnClass += "border-gray-100 hover:border-blue-300 hover:bg-blue-50 bg-white";
        } else if (idx === q.correct) {
          btnClass += "border-green-500 bg-green-50 text-green-900";
        } else if (idx === selectedOpt) {
          btnClass += "border-red-500 bg-red-50 text-red-900";
        } else {
          btnClass += "border-gray-100 bg-gray-50 opacity-50";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelect(idx),
            className: btnClass,
            disabled: showResult,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
              showResult && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500" }),
              showResult && idx === selectedOpt && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
            ] })
          },
          idx
        );
      }) }),
      showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-in slide-in-from-top-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-5 rounded-2xl ${selectedOpt === q.correct ? "bg-green-100/50" : "bg-red-100/50"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-semibold mb-2 flex items-center gap-2 text-gray-800", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 18 }),
            " Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-700", children: q.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: nextQuestion,
            className: "bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-2xl font-medium transition-colors",
            children: "Next question"
          }
        ) })
      ] })
    ] }) });
  };
  var ChatTab = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([{ role: "model", text: "Hallo! Wie kann ich dir heute helfen?", id: Date.now() }]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages]);
    const changePersona = (p) => {
      setActivePersona(p);
      setMessages([{ role: "model", text: `Hallo, hier ist ${p.name}. Worüber möchten wir sprechen?`, id: Date.now() }]);
    };
    const sendMessage = async () => {
      if (!input.trim() || isLoading) return;
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText, id: Date.now() }];
      setMessages(newMessages);
      setIsLoading(true);
      try {
        const history = newMessages.slice(0, -1).map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        const payload = {
          contents: [...history, { role: "user", parts: [{ text: userText }] }],
          systemInstruction: { parts: [{ text: activePersona.system }] }
        };
        const response = await apiCallWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const botText = response.candidates[0].content.parts[0].text;
        setMessages((prev) => [...prev, { role: "model", text: botText, id: Date.now() }]);
      } catch (error) {
        console.error("Chat Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "[Fehler: Konnte keine Verbindung zur API herstellen.]", id: Date.now() }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-6 h-[700px] animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3 flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "text-blue-600" }),
          " Choose who to talk to"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => changePersona(p),
            className: `p-4 rounded-2xl cursor-pointer transition-all border ${activePersona.id === p.id ? "bg-blue-600 text-white shadow-md border-blue-600" : "bg-white text-gray-700 hover:bg-blue-50 border-gray-100 hover:border-blue-200"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-semibold flex justify-between items-center", children: [
                p.name,
                p.id === "dr_weber" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 16 }),
                p.id === "lukas" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 16 }),
                p.id === "frau_schmidt" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { size: 16 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm mt-1 opacity-80`, children: p.role }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-xs mt-2 pt-2 border-t ${activePersona.id === p.id ? "border-white/20" : "border-gray-100"}`, children: p.description })
            ]
          },
          p.id
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-2/3 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-gray-50/80 backdrop-blur border-b border-gray-100 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold", children: activePersona.name.charAt(0) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold text-gray-800", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-500", children: "B2-C1 German" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-transparent to-gray-50/50", children: [
          messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"} group`, children: [
            m.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mr-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TtsButton, { text: m.text, className: "scale-75 origin-top-right" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[75%] p-4 rounded-3xl ${m.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-100 text-gray-800 rounded-bl-sm"}`, children: m.text })
          ] }, m.id)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-100 rounded-3xl rounded-bl-sm p-4 flex gap-1 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.1s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              sendMessage();
            },
            className: "flex gap-2 relative",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  placeholder: "Type a message in German...",
                  className: "flex-1 bg-gray-100 text-gray-800 rounded-full px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all border border-transparent focus:border-blue-300 focus:bg-white",
                  disabled: isLoading
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: isLoading || !input.trim(),
                  className: "absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-full px-6 font-medium transition-colors flex items-center justify-center",
                  children: "Send"
                }
              )
            ]
          }
        ) })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImg, setHeroImg] = (0, import_react4.useState)("");
    const [imgLoading, setImgLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "Pixar style surrealism, a teenager looking at a glowing smartphone screen, social media icons floating like bubbles around them, soft bright blue and white colors, cinematic lighting, high quality 3d render" }],
              parameters: { sampleCount: 1 }
            })
          });
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setHeroImg(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image generation failed", error);
        } finally {
          setImgLoading(false);
        }
      };
      if (API_KEY) fetchImage();
      else setImgLoading(false);
    }, []);
    const tabs = [
      { id: "vocab", label: "Vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }) },
      { id: "reading", label: "Text", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) },
      { id: "dialogs", label: "Dialogues", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) },
      { id: "quiz", label: "Quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 18 }) },
      { id: "chat", label: "Chat practice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 18 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F3F2F2] text-gray-800 font-sans selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-[40vh] md:h-[50vh] overflow-hidden flex items-center justify-center bg-blue-900", children: [
        imgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-blue-900 text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin w-10 h-10 opacity-50" }) }) : heroImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImg, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#F3F2F2] via-transparent to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl backdrop-blur-sm bg-black/20 p-8 rounded-3xl border border-white/10 shadow-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block bg-blue-500/20 text-blue-100 border border-blue-400/30 px-3 py-1 rounded-full text-sm font-semibold tracking-wide mb-4", children: "B2-C1 DEUTSCHLERNEN" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg", children: "Social-Media-Sucht" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-blue-50/90 font-light drop-shadow", children: "Einfluss von Instagram & TikTok auf Jugendliche" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex justify-center mb-10 overflow-x-auto pb-4 hide-scrollbar", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-xl p-1.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white flex gap-1 min-w-max", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-300 ${activeTab === tab.id ? "bg-[#0176D3] text-white shadow-md scale-105" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`,
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        )) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[500px]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularyTab, {}),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingTab, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsTab, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizTab, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatTab, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-8 text-center text-gray-400 text-sm border-t border-gray-200 bg-white/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2026 by Stellas Language" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
