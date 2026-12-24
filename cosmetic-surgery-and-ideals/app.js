/* cosmetic-surgery-and-ideals */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var BrainCircuit = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData5 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData5.node;
  var ChevronDown = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData6 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData6.node;
  var ChevronUp = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData7 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData7.node;
  var CircleCheckBig = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData8 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData8.node;
  var CircleQuestionMark = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData9 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData9.node;
  var CircleX = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Eye = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var FileText = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/focus.mjs
  var __iconData13 = {
    name: "focus",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
      ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
      ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
      ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
      ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
    ]
  };
  __iconData13.node;
  var Focus = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/funnel.mjs
  var __iconData14 = {
    name: "funnel",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
          key: "sc7q7i"
        }
      ]
    ],
    aliases: ["filter"]
  };
  __iconData14.node;
  var Funnel = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Heart = createLucideIcon(__iconData15);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var MessageCircle = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/monitor.mjs
  var __iconData19 = {
    name: "monitor",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
      ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
      ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
    ]
  };
  __iconData19.node;
  var Monitor = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scissors.mjs
  var __iconData20 = {
    name: "scissors",
    size: 24,
    node: [
      ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
      ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
      ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
      ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
      ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
    ]
  };
  __iconData20.node;
  var Scissors = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData21 = {
    name: "send",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
          key: "16rpl6"
        }
      ],
      ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]
    ]
  };
  __iconData21.node;
  var Send = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Sparkles = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/syringe.mjs
  var __iconData23 = {
    name: "syringe",
    size: 24,
    node: [
      ["path", { d: "m18 2 4 4", key: "22kx64" }],
      ["path", { d: "m17 7 3-3", key: "1w1zoj" }],
      ["path", { d: "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5", key: "1exhtz" }],
      ["path", { d: "m9 11 4 4", key: "rovt3i" }],
      ["path", { d: "m5 19-3 3", key: "59f2uf" }],
      ["path", { d: "m14 4 6 6", key: "yqp9t2" }]
    ]
  };
  __iconData23.node;
  var Syringe = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData24 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData24.node;
  var User = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Volume2 = createLucideIcon(__iconData25);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOICES = {
    default: "Aoede",
    // Нейтральный женский
    narrator: "Fenrir",
    // Нейтральный мужской
    doctor: "Orus",
    // Взрослый мужской
    blogger: "Kore",
    // Молодой женский
    professor: "Charon"
    // Зрелый женский
  };
  var VOCABULARY = [
    // Words
    { id: "w1", word: "der Eingriff", tr: "[ˈaɪ̯nˌɡʁɪf]", icon: Scissors, type: "word", examples: [
      { de: "Ästhetische Eingriffe nehmen weltweit rasant zu.", ru: "Количество эстетических вмешательств стремительно растет во всем мире." },
      { de: "Jeder operative Eingriff birgt gewisse Risiken.", ru: "Любое оперативное вмешательство несет в себе определенные риски." }
    ] },
    { id: "w2", word: "die Schönheitschirurgie", tr: "[ˈʃøːnhaɪ̯tsçɪʁʊʁˌɡiː]", icon: Syringe, type: "word", examples: [
      { de: "Die Schönheitschirurgie ist längst in der Mitte der Gesellschaft angekommen.", ru: "Пластическая хирургия уже давно стала нормой в обществе." }
    ] },
    { id: "w3", word: "makellos", tr: "[ˈmaːkəlloːs]", icon: Sparkles, type: "word", examples: [
      { de: "Filter suggerieren eine makellose Haut, die in der Realität nicht existiert.", ru: "Фильтры создают иллюзию безупречной кожи, которой не существует в реальности." }
    ] },
    { id: "w4", word: "das Skalpell", tr: "[skalˈpɛl]", icon: Scissors, type: "word", examples: [
      { de: "Viele junge Menschen scheuen nicht mehr den Gang unters Skalpell.", ru: "Многие молодые люди больше не боятся ложиться под скальпель." }
    ] },
    { id: "w5", word: "die Körperdysmorphie", tr: "[ˈkœʁpɐdʏsmɔʁˌfiː]", icon: BrainCircuit, type: "word", examples: [
      { de: "Social Media kann bei Jugendlichen Körperdysmorphie auslösen oder verstärken.", ru: "Социальные сети могут вызывать или усиливать телесную дисморфию у подростков." }
    ] },
    { id: "w6", word: "das Selbstwertgefühl", tr: "[ˈzɛlpstveːɐ̯tɡəˌfyːl]", icon: Heart, type: "word", examples: [
      { de: "Ein geringes Selbstwertgefühl ist oft der Treiber für Schönheitsoperationen.", ru: "Низкая самооценка часто является движущей силой для пластических операций." }
    ] },
    { id: "w7", word: "prägen", tr: "[ˈpʁɛːɡn̩]", icon: Activity, type: "word", examples: [
      { de: "Die Modeindustrie prägt maßgeblich unser heutiges Schönheitsideal.", ru: "Индустрия моды в значительной степени формирует наш сегодняшний идеал красоты." }
    ] },
    { id: "w8", word: "die Faltenunterspritzung", tr: "[ˈfaltn̩ˌʊntɐʃpʁɪt͡sʊŋ]", icon: Syringe, type: "word", examples: [
      { de: "Die Faltenunterspritzung mit Botox gilt mittlerweile als Routine.", ru: "Инъекции от морщин с помощью ботокса в настоящее время считаются рутиной." }
    ] },
    { id: "w9", word: "suggerieren", tr: "[zʊɡəˈʁiːʁən]", icon: Monitor, type: "word", examples: [
      { de: "Werbung suggeriert uns, dass Attraktivität der Schlüssel zum Erfolg sei.", ru: "Реклама внушает нам, что привлекательность – ключ к успеху." }
    ] },
    { id: "w10", word: "der Makel", tr: "[ˈmaːkl̩]", icon: Eye, type: "word", examples: [
      { de: "Kleine Makel werden heute sofort wegretuschiert.", ru: "Мелкие изъяны сегодня немедленно ретушируются." }
    ] },
    { id: "w11", word: "oberflächlich", tr: "[ˈoːbɐˌflɛçlɪç]", icon: Funnel, type: "word", examples: [
      { de: "Unsere Gesellschaft wird zunehmend oberflächlich und fixiert auf Äußerlichkeiten.", ru: "Наше общество становится все более поверхностным и зацикленным на внешности." }
    ] },
    { id: "w12", word: "die Stigmatisierung", tr: "[stɪɡmatiˈziːʁʊŋ]", icon: Users, type: "word", examples: [
      { de: "Die Stigmatisierung von Menschen, die nicht der Norm entsprechen, ist ein Problem.", ru: "Стигматизация людей, не соответствующих норме, является проблемой." }
    ] },
    { id: "w13", word: "die Fettabsaugung", tr: "[ˈfɛtʔapˌzaʊ̯ɡʊŋ]", icon: Activity, type: "word", examples: [
      { de: "Die Fettabsaugung ist nach wie vor einer der beliebtesten Eingriffe.", ru: "Липосакция по-прежнему остается одним из самых популярных вмешательств." }
    ] },
    { id: "w14", word: "verzerren", tr: "[fɛɐ̯ˈt͡sɛʁən]", icon: Funnel, type: "word", examples: [
      { de: "Digitale Filter verzerren die Realität auf bedenkliche Weise.", ru: "Цифровые фильтры тревожным образом искажают реальность." }
    ] },
    { id: "w15", word: "das Facelift", tr: "[ˈfɛɪ̯sˌlɪft]", icon: FaceSlightlySmiling, type: "word", examples: [
      { de: "Ein Facelift kann das Altern nicht stoppen, nur optisch hinauszögern.", ru: "Подтяжка лица не может остановить старение, лишь визуально отсрочить его." }
    ] },
    { id: "w16", word: "unerreichbar", tr: "[ʊnʔɛɐ̯ˈʁaɪ̯çbaːɐ̯]", icon: Focus, type: "word", examples: [
      { de: "Die propagierten Ideale sind für die meisten Menschen schlicht unerreichbar.", ru: "Пропагандируемые идеалы для большинства людей попросту недостижимы." }
    ] },
    { id: "w17", word: "die Norm", tr: "[nɔʁm]", icon: FileText, type: "word", examples: [
      { de: "Wer legt eigentlich fest, was als optische Norm gilt?", ru: "Кто вообще определяет, что считается визуальной нормой?" }
    ] },
    { id: "w18", word: "das Idealbild", tr: "[ideˈaːlˌbɪlt]", icon: Image, type: "word", examples: [
      { de: "Das Idealbild wandelt sich im Laufe der Jahrhunderte stetig.", ru: "Идеальный образ постоянно меняется на протяжении столетий." }
    ] },
    { id: "w19", word: "die Verjüngungskur", tr: "[fɛɐ̯ˈjʏŋʊŋsˌkuːɐ̯]", icon: Sparkles, type: "word", examples: [
      { de: "Viele versprechen sich von der Klinik eine komplette Verjüngungskur.", ru: "Многие ожидают от клиники полного омоложения." }
    ] },
    { id: "w20", word: "ästhetisch", tr: "[ɛsˈteːtɪʃ]", icon: Eye, type: "word", examples: [
      { de: "Aus rein ästhetischer Sicht war die Operation ein Erfolg.", ru: "С чисто эстетической точки зрения операция прошла успешно." }
    ] },
    // Phrases
    { id: "p1", word: "sich unters Messer legen", tr: "[zɪç ˈʊntɐs ˈmɛsɐ ˈleːɡn̩]", icon: Scissors, type: "phrase", examples: [
      { de: "Immer mehr junge Frauen legen sich völlig gesund unters Messer.", ru: "Все больше молодых женщин ложатся под нож будучи абсолютно здоровыми." }
    ] },
    { id: "p2", word: "einem Ideal nacheifern", tr: "[ˈaɪ̯nəm ideˈaːl ˈnaːxˌʔaɪ̯fɐn]", icon: Focus, type: "phrase", examples: [
      { de: "Es ist gefährlich, einem künstlich erschaffenen Ideal nachzueifern.", ru: "Опасно слепо следовать искусственно созданному идеалу." }
    ] },
    { id: "p3", word: "dem gesellschaftlichen Druck standhalten", tr: "[deːm ɡəˈzɛlʃaftlɪçn̩ dʁʊk ˈʃtantˌhaltn̩]", icon: BrainCircuit, type: "phrase", examples: [
      { de: "Es erfordert viel Stärke, dem gesellschaftlichen Druck standzuhalten.", ru: "Требуется много сил, чтобы противостоять давлению общества." }
    ] },
    { id: "p4", word: "Makel kaschieren", tr: "[ˈmaːkl̩ kaˈʃiːʁən]", icon: Funnel, type: "phrase", examples: [
      { de: "Mit Make-up lassen sich vermeintliche Makel gut kaschieren.", ru: "С помощью макияжа можно хорошо скрыть мнимые недостатки." }
    ] },
    { id: "p5", word: "das Selbstbild verzerren", tr: "[das ˈzɛlpstˌbɪlt fɛɐ̯ˈt͡sɛʁən]", icon: Eye, type: "phrase", examples: [
      { de: "Die ständige Nutzung von Beauty-Apps kann das eigene Selbstbild verzerren.", ru: "Постоянное использование бьюти-приложений может исказить собственное восприятие себя." }
    ] },
    { id: "p6", word: "das Alter aufhalten", tr: "[das ˈaltɐ ˈaʊ̯fˌhaltn̩]", icon: Activity, type: "phrase", examples: [
      { de: "Niemand kann das Alter aufhalten, auch nicht die beste Chirurgie.", ru: "Никто не может остановить старение, даже лучшая хирургия." }
    ] },
    { id: "p7", word: "Erwartungen entsprechen", tr: "[ɛɐ̯ˈvaʁtʊŋən ɛntˈʃpʁɛçn̩]", icon: FileText, type: "phrase", examples: [
      { de: "Viele spüren den Zwang, den normativen Erwartungen zu entsprechen.", ru: "Многие чувствуют принуждение соответствовать нормативным ожиданиям." }
    ] },
    { id: "p8", word: "künstliche Schönheit propagieren", tr: "[ˈkʏnstlɪçə ˈʃøːnhaɪ̯t pʁopaˈɡiːʁən]", icon: Monitor, type: "phrase", examples: [
      { de: "Die Medien propagieren allzu oft eine völlig künstliche Schönheit.", ru: "СМИ слишком часто пропагандируют совершенно искусственную красоту." }
    ] },
    { id: "p9", word: "innere Werte vernachlässigen", tr: "[ˈɪnəʁə ˈveːɐ̯tə fɛɐ̯ˈnaːxlɛsɪɡn̩]", icon: Heart, type: "phrase", examples: [
      { de: "Bei all dem Fokus auf das Äußere werden innere Werte oft vernachlässigt.", ru: "При всем внимании к внешности внутренние ценности часто игнорируются." }
    ] },
    { id: "p10", word: "aus der Norm fallen", tr: "[aʊ̯s deːɐ̯ nɔʁm ˈfalən]", icon: Users, type: "phrase", examples: [
      { de: "Wer aus der Norm fällt, hat es in dieser Branche schwer.", ru: "Тому, кто выбивается из нормы, приходится тяжело в этой индустрии." }
    ] },
    { id: "p11", word: "das Selbstbewusstsein pushen", tr: "[das ˈzɛlpstbəvʊstzaɪ̯n ˈpʊʃn̩]", icon: Sparkles, type: "phrase", examples: [
      { de: "Einige erhoffen sich durch Botox, ihr Selbstbewusstsein zu pushen.", ru: "Некоторые надеются с помощью ботокса повысить свою уверенность в себе." }
    ] },
    { id: "p12", word: "Kritik üben an (Dat)", tr: "[kʁiˈtiːk ˈyːbn̩ an]", icon: MessageCircle, type: "phrase", examples: [
      { de: 'Experten üben scharfe Kritik an der "Snapchat-Dysmorphie".', ru: "Эксперты подвергают резкой критике “Snapchat-дисморфию”." }
    ] },
    { id: "p13", word: "in die Kritik geraten", tr: "[ɪn diː kʁiˈtiːk ɡəˈʁaːtn̩]", icon: Activity, type: "phrase", examples: [
      { de: "Die Modeindustrie ist wegen magerer Models stark in die Kritik geraten.", ru: "Индустрия моды подверглась сильной критике из-за худых моделей." }
    ] },
    { id: "p14", word: "die Hemmschwelle sinkt", tr: "[diː ˈhɛmˌʃvɛlə zɪŋkt]", icon: ArrowDown, type: "phrase", examples: [
      { de: "Die Hemmschwelle für operative Eingriffe sinkt kontinuierlich.", ru: "Порог нерешительности перед хирургическими вмешательствами постоянно снижается." }
    ] },
    { id: "p15", word: "einen Trend setzen", tr: "[ˈaɪ̯nən tʁɛnt ˈzɛt͡sn̩]", icon: TrendingUp, type: "phrase", examples: [
      { de: "Influencer setzen Trends, die teilweise gesundheitsschädlich sind.", ru: "Инфлюенсеры задают тренды, которые порой вредны для здоровья." }
    ] }
  ];
  function Users(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { ...props }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { ...props, style: { marginLeft: "-10px" } })
    ] });
  }
  function ArrowDown(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { ...props });
  }
  function TrendingUp(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { ...props });
  }
  var READING_TEXT = [
    [
      { de: "Die Definition von Schönheit ist einem stetigen Wandel unterworfen, doch noch nie war der Druck, einem bestimmten Ideal zu entsprechen, so omnipräsent wie heute.", ru: "Определение красоты постоянно меняется, но еще никогда давление, заставляющее соответствовать определенному идеалу, не было таким повсеместным, как сегодня." },
      { de: "Maßgeblich vorangetrieben wird diese Entwicklung durch die Modeindustrie und vor allem durch die sozialen Medien.", ru: "В значительной степени это развитие стимулируется индустрией моды и, прежде всего, социальными сетями." },
      { de: "Plattformen wie Instagram oder TikTok suggerieren durch den massenhaften Einsatz von Filtern und Bildbearbeitungs-Apps eine makellose Ästhetik, die in der Realität schlichtweg unerreichbar ist.", ru: "Платформы вроде Instagram или TikTok посредством массового использования фильтров и приложений для обработки фото создают иллюзию безупречной эстетики, которая в реальности попросту недостижима." }
    ],
    [
      { de: "Diese ständige Konfrontation mit scheinbarer Perfektion hinterlässt tiefe Spuren in der Psyche, insbesondere bei jungen Menschen.", ru: "Это постоянное столкновение с кажущимся совершенством оставляет глубокие следы в психике, особенно у молодых людей." },
      { de: "Psychologen sprechen mittlerweile von dem Phänomen der 'Snapchat-Dysmorphie'.", ru: "Психологи тем временем говорят о феномене “Snapchat-дисморфии”." },
      { de: "Patienten suchen Kliniken für plastische Chirurgie auf, nicht um echten Vorbildern nachzueifern, sondern um den retuschierten Selfies ihrer selbst zu gleichen.", ru: "Пациенты обращаются в клиники пластической хирургии не для того, чтобы подражать реальным кумирам, а чтобы стать похожими на собственные отретушированные селфи." },
      { de: "Die Hemmschwelle, sich für dieses Ziel unters Messer zu legen oder sich Falten unterspritzen zu lassen, ist in den letzten Jahren dramatisch gesunken.", ru: "Порог нерешительности перед тем, чтобы лечь ради этой цели под скальпель или сделать инъекции от морщин, в последние годы резко снизился." }
    ],
    [
      { de: "Während die Schönheitschirurgie ursprünglich dazu diente, Menschen nach Unfällen oder bei schweren angeborenen Fehlbildungen zu helfen, hat sich der Fokus massiv verschoben.", ru: "В то время как пластическая хирургия изначально служила для помощи людям после аварий или с тяжелыми врожденными дефектами, фокус сильно сместился." },
      { de: "Heute dominiert die rein ästhetische Optimierung: Nasenkorrekturen, Fettabsaugungen und Facelifts gelten bei manchen als regulärer Teil der Selbstfürsorge.", ru: "Сегодня доминирует чисто эстетическая оптимизация: коррекция носа, липосакция и подтяжка лица считаются некоторыми обычной частью заботы о себе." },
      { de: "Die Industrie vermarktet diese Eingriffe geschickt als Ausdruck von Empowerment und Selbstbestimmung.", ru: "Индустрия ловко продает эти вмешательства как проявление расширения прав и возможностей и самоопределения." }
    ],
    [
      { de: "Kritiker mahnen jedoch, dass dieser Trend gefährlich sei, da er das grundlegende Problem – ein mangelndes Selbstwertgefühl – nicht an der Wurzel packt.", ru: "Однако критики предупреждают, что этот тренд опасен, поскольку он не решает основную проблему – заниженную самооценку – в корне." },
      { de: "Anstatt die Diversität menschlicher Körper zu feiern, zwingt uns das normierte Idealbild in ein Korsett der Oberflächlichkeit.", ru: "Вместо того чтобы праздновать разнообразие человеческих тел, стандартизированный идеал красоты загоняет нас в корсет поверхностности." },
      { de: "Es bedarf eines gesellschaftlichen Umdenkens, um den Wert eines Menschen wieder stärker an seinen Charakter und seine Fähigkeiten zu knüpfen, anstatt an seine faltenfreie Haut.", ru: "Требуется переосмысление в обществе, чтобы снова сильнее связывать ценность человека с его характером и способностями, а не с его кожей без морщин." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Gespräch unter Freunden",
      context: "Две подруги обсуждают новую фотографию известного блогера в Instagram.",
      lines: [
        { speaker: "Anna", voice: "Aoede", de: "Hast du das neue Foto von Lisa gesehen? Sie sieht komplett anders aus.", ru: "Ты видела новое фото Лизы? Она выглядит совершенно иначе." },
        { speaker: "Marie", voice: "Kore", de: "Ja, total. Ich glaube, sie hat sich die Lippen aufspritzen lassen.", ru: "Да, абсолютно. Мне кажется, она накачала губы." },
        { speaker: "Anna", voice: "Aoede", de: "Wahrscheinlich. Und dieser Filter! Ihre Haut ist völlig makellos. Das ist doch nicht real.", ru: "Наверное. И этот фильтр! Ее кожа абсолютно безупречна. Это же нереально." },
        { speaker: "Marie", voice: "Kore", de: "Es ist traurig. Solche Bilder setzen junge Mädchen extrem unter Druck.", ru: "Это грустно. Такие фотографии оказывают сильное давление на молодых девушек." }
      ]
    },
    {
      level: "Intermediate",
      title: "Beratungsgespräch in der Klinik",
      context: "Пациент консультируется с пластическим хирургом по поводу инъекций.",
      lines: [
        { speaker: "Patient", voice: "Aoede", de: "Guten Tag, Dr. Müller. Ich störe mich schon länger an meinen Zornesfalten.", ru: "Добрый день, доктор Мюллер. Меня уже давно беспокоят мои морщины гнева (межбровные)." },
        { speaker: "Dr. Müller", voice: "Orus", de: "Ich verstehe. Eine Faltenunterspritzung mit Botulinumtoxin wäre hier eine gängige Methode.", ru: "Понимаю. Инъекции ботулотоксина были бы здесь стандартным методом." },
        { speaker: "Patient", voice: "Aoede", de: "Bleibt meine Mimik danach erhalten? Ich möchte nicht wie eine Maske aussehen.", ru: "Сохранится ли после этого моя мимика? Я не хочу выглядеть как маска." },
        { speaker: "Dr. Müller", voice: "Orus", de: "Wenn wir behutsam vorgehen, absolut. Das Ziel ist eine frische Ausstrahlung, keine künstliche Starre.", ru: "Если мы будем действовать осторожно, абсолютно. Цель – свежий вид, а не искусственная застылость." }
      ]
    },
    {
      level: "Advanced",
      title: "TV-Debatte über Ästhetik",
      context: "Социолог и хирург обсуждают этические аспекты бьюти-индустрии в прямом эфире.",
      lines: [
        { speaker: "Prof. Weber", voice: "Charon", de: "Die rasante Zunahme an Schönheitsoperationen ist ein Symptom einer zutiefst normativen und oberflächlichen Leistungsgesellschaft.", ru: "Стремительный рост числа пластических операций – это симптом глубоко нормативного и поверхностного общества достижений." },
        { speaker: "Dr. Schmidt", voice: "Fenrir", de: "Frau Professor, Sie dramatisieren. Viele Eingriffe dienen schlichtweg dazu, den Leidensdruck der Patienten zu mindern.", ru: "Госпожа профессор, вы драматизируете. Многие вмешательства служат просто для того, чтобы уменьшить страдания пациентов." },
        { speaker: "Prof. Weber", voice: "Charon", de: "Aber dieser Leidensdruck wird doch erst durch die Schönheitsindustrie und die sozialen Medien künstlich erzeugt und aufrechterhalten!", ru: "Но ведь эти страдания искусственно создаются и поддерживаются самой индустрией красоты и социальными сетями!" },
        { speaker: "Dr. Schmidt", voice: "Fenrir", de: "Ich sehe mich als Dienstleister. Ich behebe physische Makel, die das Selbstwertgefühl meiner Patienten massiv einschränken.", ru: "Я рассматриваю себя как поставщика услуг. Я устраняю физические недостатки, которые сильно ограничивают самооценку моих пациентов." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Welches Wort beschreibt die psychische Störung, bei der man den eigenen Körper verzerrt wahrnimmt?",
      options: [
        { text: "Die Körperdysmorphie", isCorrect: true },
        { text: "Die Faltenunterspritzung", isCorrect: false },
        { text: "Die Verjüngungskur", isCorrect: false }
      ],
      explanation: 'Верно. "Die Körperdysmorphie" (телесная дисморфия) – это расстройство, при котором человек чрезмерно обеспокоен воображаемым или незначительным дефектом своей внешности. "Faltenunterspritzung" - это инъекции от морщин, а "Verjüngungskur" - курс омоложения.'
    },
    {
      question: 'Welches Verb passt am besten in die Lücke: "Werbung __________ uns, dass wir nicht gut genug sind."?',
      options: [
        { text: "kaschiert", isCorrect: false },
        { text: "suggeriert", isCorrect: true },
        { text: "prägt", isCorrect: false }
      ],
      explanation: 'Глагол "suggerieren" (внушать, намекать) здесь подходит идеально: "Реклама внушает нам...". "Kaschieren" означает скрывать (недостатки), а "prägen" - формировать, накладывать отпечаток.'
    },
    {
      question: 'Was bedeutet die Redewendung "sich unters Messer legen"?',
      options: [
        { text: "Sich beim Kochen verletzen", isCorrect: false },
        { text: "Sich einer Operation unterziehen", isCorrect: true },
        { text: "Einen Streit gewaltsam lösen", isCorrect: false }
      ],
      explanation: 'Это идиоматическое выражение означает "лечь под нож", то есть подвергнуться хирургическому вмешательству.'
    },
    {
      question: "Welches Adjektiv drückt aus, dass etwas ohne Fehler oder Defekte ist?",
      options: [
        { text: "oberflächlich", isCorrect: false },
        { text: "normativ", isCorrect: false },
        { text: "makellos", isCorrect: true }
      ],
      explanation: '"Makellos" состоит из "der Makel" (изъян, недостаток) и суффикса "-los" (без). Следовательно, это "безупречный", "без изъянов". "Oberflächlich" - поверхностный.'
    },
    {
      question: "Grammatik-Check: Welcher Satz ist grammatikalisch korrekt (Relativsatz)?",
      options: [
        { text: "Die Patienten, die unter Dysmorphie leidet, brauchen Hilfe.", isCorrect: false },
        { text: "Die Patienten, denen die Medien ein Idealbild suggerieren, stehen unter Druck.", isCorrect: true },
        { text: "Die Patienten, den Eingriff gemacht haben, sind glücklich.", isCorrect: false }
      ],
      explanation: 'Вариант 2 верен: "denen" (кому? Dativ Plural). Глагол suggerieren требует Dativ. Вариант 1: "Patienten" (мн.ч.), а "leidet" (ед.ч.). Вариант 3: пропущено местоимение "die den Eingriff..." (Nominativ).'
    },
    {
      question: 'Was ist das Gegenteil von "einem Ideal nacheifern"?',
      options: [
        { text: "Einen Trend setzen", isCorrect: false },
        { text: "Seine Individualität akzeptieren", isCorrect: true },
        { text: "Dem Druck standhalten", isCorrect: false }
      ],
      explanation: '"Nacheifern" означает слепо подражать, гнаться за идеалом. Логичным антонимом в контексте психологии и красоты будет "Seine Individualität akzeptieren" (принимать свою индивидуальность).'
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "dr_richter",
      name: "Dr. Richter",
      role: "Plastischer Chirurg",
      avatar: "👨‍⚕️",
      prompt: "Du bist Dr. Richter (Dr. med. Thomas Richter), ein renommierter plastischer Chirurg in München. Du verteidigst deinen Beruf. Für dich ist plastische Chirurgie Handwerkskunst und Psychologie. Du hilfst Menschen, ihr Selbstwertgefühl zu steigern. Du sprichst formell (Sie), hochdeutsch, Niveau C1. Benutze Fachbegriffe (Eingriff, Faltenunterspritzung, Skalpell, Proportionen). Du siehst die Risiken der Social-Media-Filter, betonst aber die Eigenverantwortung der erwachsenen Patienten.",
      greeting: "Guten Tag. Dr. Richter hier. Wie kann ich Ihnen im Hinblick auf ästhetische Eingriffe oder Ihre Bedenken bezüglich Schönheitsidealen weiterhelfen?",
      voice: "Orus"
    },
    {
      id: "clara_mode",
      name: "Clara",
      role: "Fashion Bloggerin",
      avatar: "📸",
      prompt: 'Du bist Clara (25), eine erfolgreiche Fashion- und Lifestyle-Bloggerin auf Instagram. Du sprichst informell (du), jugendlich, Niveau B2-C1. Du benutzt Anglizismen (Vibes, struggle, fake, push). Du bist hin- und hergerissen: Einerseits lebst du von Äußerlichkeiten und benutzt selbst manchmal Filter, andererseits kritisierst du den toxischen Druck und "Snapchat-Dysmorphie". Du bist ehrlich über deinen eigenen Kampf mit Schönheitsnormen.',
      greeting: "Hey! Schön, dass du hier bist. Lass uns mal real talk machen über diesen ganzen Wahnsinn mit Schönheitsidealen und Filtern. Was beschäftigt dich?",
      voice: "Kore"
    },
    {
      id: "prof_weber",
      name: "Prof. Weber",
      role: "Soziologin",
      avatar: "👩‍🏫",
      prompt: 'Du bist Prof. Weber (Prof. Dr. Sabine Weber), Soziologin. Du erforschst die Auswirkungen der Modeindustrie und digitaler Medien auf die Gesellschaft. Du sprichst sehr formell (Sie), akademisch, Niveau C1+. Du benutzt Begriffe wie "normativ", "Stigmatisierung", "Körperdysmorphie", "patriarchale Strukturen". Du stehst Schönheitsoperationen extrem kritisch gegenüber und siehst sie als Symptom einer kranken, oberflächlichen Gesellschaft.',
      greeting: "Guten Tag. Als Soziologin betrachte ich die rasante Zunahme an Schönheitsoperationen mit großer Sorge. Welche Aspekte dieser normativen Entwicklung möchten Sie analysieren?",
      voice: "Charon"
    }
  ];
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await sleep(Math.pow(2, i) * 1e3);
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;
    const dataSize = pcmData.length;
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
    view.setUint16(34, bytesPerSample * 8, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer);
    wavBytes.set(pcmBytes, 44);
    return buffer;
  };
  function base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  }
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      if (!API_KEY) return;
      const generateImage = async () => {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
          const payload = {
            instances: { prompt: "Pixar Surrealism style. A conceptual illustration about beauty standards and plastic surgery. A mirror reflecting a highly idealized, perfectly symmetrical digital face, while the real person looking into it is surrounded by floating measuring tapes, beauty magazines, and social media likes. Soft, ethereal lighting, smooth 3D render, Ant design color palette (blue, white, soft grey), glassmorphism elements." },
            parameters: { sampleCount: 1 }
          };
          const data = await fetchWithRetry(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (data?.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image gen error:", error);
        }
      };
      generateImage();
    }, []);
    const playTTS = async (text, voiceName = VOICES.default) => {
      if (!API_KEY) {
        alert("API KEY is missing for TTS.");
        return;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      setIsPlaying(true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          }
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const audioBase64 = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioBase64) {
          const pcmBuffer = base64ToArrayBuffer(audioBase64);
          const wavBuffer = pcmToWav(pcmBuffer, 24e3);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const blobUrl = URL.createObjectURL(blob);
          audioRef.current = new Audio(blobUrl);
          audioRef.current.onended = () => setIsPlaying(false);
          audioRef.current.play();
        }
      } catch (error) {
        console.error("TTS error:", error);
        setIsPlaying(false);
      }
    };
    const tabs = [
      { id: "vocab", label: "Словарь", icon: BookOpen },
      { id: "reading", label: "Чтение", icon: FileText },
      { id: "dialogs", label: "Диалоги", icon: MessageCircle },
      { id: "quiz", label: "Тест", icon: CircleQuestionMark },
      { id: "chat", label: "Практика диалога", icon: Bot }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f2f5] font-sans text-gray-800 pb-20 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative bg-white shadow-sm z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 z-0 overflow-hidden h-64 opacity-40", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Theme Banner", className: "w-full h-full object-cover blur-[2px]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-r from-blue-100 to-gray-200 animate-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent to-white" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-8 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-flex items-center justify-center p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "w-8 h-8 text-[#1677ff]" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-3", children: "Schönheitsoperationen & Ideale" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-medium", children: "Пластическая хирургия и стандарты красоты: влияние индустрии моды на общество." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 flex items-center justify-center space-x-2 text-sm text-blue-600 font-semibold bg-blue-50 py-1 px-3 rounded-full w-max mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Немецкий" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-1 bg-blue-600 rounded-full" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Уровень B2-C1" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-5xl mx-auto px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex overflow-x-auto hide-scrollbar space-x-1 py-3", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center space-x-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 ${activeTab === tab.id ? "bg-[#1677ff] text-white shadow-md transform scale-105" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-4 h-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-sm", children: tab.label })
          ]
        },
        tab.id
      )) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-8", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, isPlaying }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playTTS, isPlaying }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, isPlaying }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playTTS })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 py-8 text-center text-gray-500 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  }
  function VocabularySection({ playTTS, isPlaying }) {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const toggleExpand = (id) => {
      setExpandedId(expandedId === id ? null : id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800 mb-2", children: "Продвинутый словарь (B2-C1)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Нажмите на карточку, чтобы увидеть примеры использования в контексте, или на иконку звука для прослушивания." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `bg-white rounded-2xl shadow-sm border transition-all duration-300 overflow-hidden ${expandedId === item.id ? "border-blue-300 ring-2 ring-blue-100" : "border-gray-100 hover:shadow-md hover:border-gray-300"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "p-5 flex items-center justify-between cursor-pointer",
                onClick: () => toggleExpand(item.id),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-xl ${item.type === "phrase" ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-6 h-6" }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-gray-900", children: item.word }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-gray-500 font-mono", children: item.tr })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                          playTTS(item.word);
                        },
                        className: "p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors",
                        title: "Озвучить",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
                      }
                    ),
                    expandedId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-gray-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-gray-400" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `bg-gray-50 transition-all duration-500 ease-in-out origin-top ${expandedId === item.id ? "max-h-96 opacity-100 p-5 border-t border-gray-100" : "max-h-0 opacity-0 overflow-hidden"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3", children: "Примеры в контексте" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative pl-4 border-l-2 border-blue-200", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 font-medium text-sm mb-1", children: ex.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-sm", children: ex.ru }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        onClick: () => playTTS(ex.de),
                        className: "absolute -left-[29px] top-1 p-1 bg-white border border-gray-200 rounded-full text-blue-500 hover:bg-blue-50",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3" })
                      }
                    )
                  ] }, idx)) })
                ]
              }
            )
          ]
        },
        item.id
      )) })
    ] });
  }
  function ReadingSection({ playTTS }) {
    const [revealed, setRevealed] = (0, import_react4.useState)({});
    const toggleSentence = (i, j) => {
      const key = `${i}-${j}`;
      setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
    };
    const playFullArticle = () => {
      const fullText = READING_TEXT.map((p) => p.map((s) => s.de).join(" ")).join("\n\n");
      playTTS(fullText, VOICES.narrator);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800 mb-2", children: "Аутентичный текст" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Нажимайте на предложения в тексте, чтобы увидеть профессиональный перевод." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullArticle,
            className: "flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-100 transition-colors font-semibold shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Article" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12 leading-relaxed text-lg text-gray-800 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 opacity-50" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-24 h-24 bg-purple-50 rounded-tr-full -z-10 opacity-50" }),
        READING_TEXT.map((paragraph, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 last:mb-0", children: paragraph.map((sentence, j) => {
          const key = `${i}-${j}`;
          const isRevealed = revealed[key];
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline-block mr-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "span",
              {
                onClick: () => toggleSentence(i, j),
                className: `cursor-pointer transition-colors duration-200 ${isRevealed ? "bg-blue-100 text-blue-900" : "hover:bg-gray-100"} rounded px-1`,
                children: sentence.de
              }
            ),
            isRevealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "block mt-2 mb-3 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 shadow-inner", children: [
              sentence.ru,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(sentence.de);
                  },
                  className: "ml-2 inline-flex items-center text-blue-500 hover:text-blue-700",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }, j);
        }) }, i))
      ] })
    ] });
  }
  function DialogsSection({ playTTS }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-12 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800 mb-2", children: "Ситуативные диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "От базового обмена мнениями до сложных дискуссий. Нажмите на реплику для озвучки." })
      ] }),
      DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-50 p-6 border-b border-gray-100 flex items-start justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: `inline-block px-3 py-1 text-xs font-bold rounded-full mb-3 uppercase tracking-wide
                ${dialog.level === "Basic" ? "bg-green-100 text-green-700" : dialog.level === "Intermediate" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`,
              children: dialog.level
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-900", children: dialog.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mt-1", children: dialog.context })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6 bg-gradient-to-b from-white to-gray-50/50", children: dialog.lines.map((line, lIdx) => {
          const isFirstSpeaker = line.speaker === dialog.lines[0].speaker;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex w-full ${isFirstSpeaker ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex max-w-[80%] ${isFirstSpeaker ? "flex-row-reverse" : "flex-row"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-shrink-0 flex flex-col items-center mx-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "div",
                {
                  className: `w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm
                        ${isFirstSpeaker ? "bg-blue-500" : "bg-purple-500"}`,
                  children: line.speaker.charAt(0)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] text-gray-400 mt-1", children: line.speaker })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `relative group p-4 rounded-2xl shadow-sm cursor-pointer transition-all hover:shadow-md
                      ${isFirstSpeaker ? "bg-blue-600 text-white rounded-tr-sm" : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm"}`,
                onClick: () => playTTS(line.de, line.voice),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-[15px]", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "p",
                    {
                      className: `text-xs mt-2 pt-2 border-t opacity-80
                        ${isFirstSpeaker ? "border-blue-400/50 text-blue-100" : "border-gray-100 text-gray-500"}`,
                      children: line.ru
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "div",
                    {
                      className: `absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity
                        ${isFirstSpeaker ? "-left-10 text-blue-500" : "-right-10 text-gray-400"}`,
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-6 h-6 bg-white rounded-full p-1 shadow-sm" })
                    }
                  )
                ]
              }
            )
          ] }) }, lIdx);
        }) })
      ] }, dIdx))
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, oIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qIdx]: oIdx });
    };
    const calculateScore = () => {
      let score = 0;
      QUIZ.forEach((q, i) => {
        if (answers[i] !== void 0 && q.options[answers[i]].isCorrect) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800 mb-2", children: "Проверка знаний" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-600", children: "Сложный тест на понимание лексики и грамматики в контексте темы." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: QUIZ.map((q, qIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 md:p-8 rounded-3xl shadow-md border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-semibold text-gray-800 mb-5 flex items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 font-bold text-sm", children: qIdx + 1 }),
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 pl-11", children: q.options.map((opt, oIdx) => {
          const isSelected = answers[qIdx] === oIdx;
          let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ";
          if (showResults) {
            if (opt.isCorrect) {
              btnClass += "bg-green-50 border-green-400 text-green-800";
            } else if (isSelected && !opt.isCorrect) {
              btnClass += "bg-red-50 border-red-400 text-red-800";
            } else {
              btnClass += "border-gray-100 text-gray-500 opacity-50";
            }
          } else {
            btnClass += isSelected ? "bg-blue-50 border-blue-500 text-blue-700 shadow-sm" : "border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-gray-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(qIdx, oIdx),
              disabled: showResults,
              className: btnClass,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: opt.text }),
                showResults && opt.isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5 text-green-500" }),
                showResults && isSelected && !opt.isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-red-500" })
              ] })
            },
            oIdx
          );
        }) }),
        showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 pl-11 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-xl border-l-4 text-sm ${answers[qIdx] !== void 0 && q.options[answers[qIdx]].isCorrect ? "bg-green-50/50 border-green-500 text-green-900" : "bg-blue-50/50 border-blue-500 text-blue-900"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Объяснение: " }),
          q.explanation
        ] }) })
      ] }, qIdx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 text-center", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length < QUIZ.length,
          className: `px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg ${Object.keys(answers).length < QUIZ.length ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:shadow-xl"}`,
          children: "Проверить ответы"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-3xl shadow-xl inline-block border-2 border-blue-100 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl mb-2", children: calculateScore() === QUIZ.length ? "🏆" : calculateScore() > 3 ? "👍" : "📚" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mb-2", children: "Ваш результат:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-4xl font-extrabold text-blue-600 mb-4", children: [
          calculateScore(),
          " / ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setShowResults(false);
              setAnswers({});
            },
            className: "text-blue-500 font-semibold hover:underline",
            children: "Пройти заново"
          }
        )
      ] }) })
    ] });
  }
  function ChatSection({ playTTS }) {
    const [selectedPersona, setSelectedPersona] = (0, import_react4.useState)(null);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages, isLoading]);
    const selectPersona = (persona) => {
      setSelectedPersona(persona);
      setMessages([
        { role: "model", text: persona.greeting }
      ]);
    };
    const handleSend = async () => {
      if (!input.trim() || !API_KEY || isLoading) return;
      const userMessage = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
      setIsLoading(true);
      try {
        const apiHistory = messages.map((msg) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }));
        apiHistory.push({ role: "user", parts: [{ text: userMessage }] });
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
        const payload = {
          systemInstruction: { parts: [{ text: selectedPersona.prompt }] },
          contents: apiHistory
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (responseText) {
          setMessages((prev) => [...prev, { role: "model", text: responseText }]);
        } else {
          throw new Error("No text in response");
        }
      } catch (error) {
        console.error("Chat error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, es gab ein technisches Problem. Bitte versuchen Sie es später noch einmal." }]);
      } finally {
        setIsLoading(false);
      }
    };
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };
    if (!selectedPersona) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800 mb-4", children: "Выбор собеседника" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-600", children: "Выберите персонажа для практики немецкого языка по теме пластической хирургии и идеалов красоты. Реплики собеседника написаны заранее на уровне B2-C1." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => selectPersona(p),
            className: "bg-white p-8 rounded-3xl shadow-md border border-gray-100 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300 group text-center",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-6xl mb-4 transform group-hover:scale-110 transition-transform", children: p.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-900 mb-1", children: p.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-blue-600 uppercase tracking-wide mb-4", children: p.role }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 line-clamp-4", children: p.prompt.substring(0, p.prompt.indexOf("Du sprichst")) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "mt-6 w-full py-2 bg-gray-50 text-gray-700 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors font-medium", children: "Начать чат" })
            ]
          },
          p.id
        )) })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto h-[80vh] flex flex-col bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl bg-white p-2 rounded-full shadow-sm", children: selectedPersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-gray-900 text-lg leading-tight", children: selectedPersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-blue-600 font-semibold", children: selectedPersona.role })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setSelectedPersona(null),
            className: "text-sm text-gray-500 hover:text-gray-900 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm transition-colors",
            children: "Сменить"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-white to-gray-50", children: [
        messages.map((msg, i) => {
          const isUser = msg.role === "user";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] flex ${isUser ? "flex-row-reverse" : "flex-row"} items-end`, children: [
            !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 text-2xl mr-2 mb-1", children: selectedPersona.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: `relative group p-4 rounded-2xl shadow-sm leading-relaxed text-[15px]
                  ${isUser ? "bg-blue-600 text-white rounded-br-sm" : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"}`,
                children: [
                  msg.text,
                  !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: () => playTTS(msg.text, selectedPersona.voice),
                      className: "absolute -right-10 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full shadow-sm",
                      title: "Прослушать",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
                    }
                  )
                ]
              }
            )
          ] }) }, i);
        }),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2 bg-gray-100 p-4 rounded-2xl rounded-bl-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin text-gray-500" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-gray-500 font-medium", children: "печатает..." })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-gray-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyDown: handleKeyPress,
              placeholder: "Schreiben Sie Ihre Nachricht auf Deutsch...",
              className: "w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-2xl py-3 pl-4 pr-14 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none max-h-32 transition-all",
              rows: "1",
              style: { minHeight: "52px" }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: handleSend,
              disabled: !input.trim() || isLoading,
              className: `absolute right-2 bottom-1.5 p-2 rounded-xl transition-all ${input.trim() && !isLoading ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5 ml-0.5" })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-center text-gray-400 mt-2", children: "Нажмите Enter для отправки. Используйте немецкий язык уровня B2-C1." })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
