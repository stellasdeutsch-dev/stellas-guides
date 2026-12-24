/* digital-everyday-life */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs
  var __iconData2 = {
    name: "arrow-right-left",
    size: 24,
    node: [
      ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
      ["path", { d: "M20 7H4", key: "zbl0bi" }],
      ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
      ["path", { d: "M4 17h16", key: "g4d7ey" }]
    ]
  };
  __iconData2.node;
  var ArrowRightLeft = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BookOpen = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Bot = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building.mjs
  var __iconData5 = {
    name: "building",
    size: 24,
    node: [
      ["path", { d: "M12 10h.01", key: "1nrarc" }],
      ["path", { d: "M12 14h.01", key: "1etili" }],
      ["path", { d: "M12 6h.01", key: "1vi96p" }],
      ["path", { d: "M16 10h.01", key: "1m94wz" }],
      ["path", { d: "M16 14h.01", key: "1gbofw" }],
      ["path", { d: "M16 6h.01", key: "1x0f13" }],
      ["path", { d: "M8 10h.01", key: "19clt8" }],
      ["path", { d: "M8 14h.01", key: "6423bh" }],
      ["path", { d: "M8 6h.01", key: "1dz90k" }],
      ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3", key: "cabbwy" }],
      ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" }]
    ]
  };
  __iconData5.node;
  var Building = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData6 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData6.node;
  var Check = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData7 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData7.node;
  var ChevronDown = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData8 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData8.node;
  var ChevronUp = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-user.mjs
  var __iconData10 = {
    name: "circle-user",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
      ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
    ],
    aliases: ["user-circle"]
  };
  __iconData10.node;
  var CircleUser = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData11 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData11.node;
  var CreditCard = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
  var __iconData12 = {
    name: "eye-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
          key: "sschsj"
        }
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a"
        }
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData12.node;
  var EyeOff = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-exclamation-point.mjs
  var __iconData13 = {
    name: "file-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6"
        }
      ],
      ["path", { d: "M12 9v4", key: "juzpu7" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["file-warning"]
  };
  __iconData13.node;
  var FileExclamationPoint = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/fingerprint-pattern.mjs
  var __iconData15 = {
    name: "fingerprint-pattern",
    size: 24,
    node: [
      ["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4", key: "1nerag" }],
      ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88", key: "o46ks0" }],
      ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02", key: "ptglia" }],
      ["path", { d: "M2 12a10 10 0 0 1 18-6", key: "ydlgp0" }],
      ["path", { d: "M2 16h.01", key: "1gqxmh" }],
      ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6", key: "drycrb" }],
      ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2", key: "1tidbn" }],
      ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2", key: "13wd9y" }],
      ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2", key: "1fr1j5" }]
    ],
    aliases: ["fingerprint"]
  };
  __iconData15.node;
  var FingerprintPattern = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData16 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData16.node;
  var Globe = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/laptop.mjs
  var __iconData17 = {
    name: "laptop",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
          key: "1pdavp"
        }
      ],
      ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
    ]
  };
  __iconData17.node;
  var Laptop = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData18 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData18.node;
  var LoaderCircle = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData19 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData19.node;
  var Lock = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var MessageSquare = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Play = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData22 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData22.node;
  var RefreshCw = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scan-face.mjs
  var __iconData23 = {
    name: "scan-face",
    size: 24,
    node: [
      ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
      ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
      ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
      ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
      ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
      ["path", { d: "M9 9h.01", key: "1q5me6" }],
      ["path", { d: "M15 9h.01", key: "x1ddxp" }]
    ]
  };
  __iconData23.node;
  var ScanFace = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var Send = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData25 = {
    name: "shield-check",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
    ]
  };
  __iconData25.node;
  var ShieldCheck = createLucideIcon(__iconData25);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData26 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData26.node;
  var Smartphone = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData27 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData27.node;
  var TrendingUp = createLucideIcon(__iconData27);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData28 = {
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
  __iconData28.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData28);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData29 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData29.node;
  var Users = createLucideIcon(__iconData29);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData30 = {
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
  __iconData30.node;
  var Volume2 = createLucideIcon(__iconData30);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData31 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData31.node;
  var X = createLucideIcon(__iconData31);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData32 = {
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
  __iconData32.node;
  var Zap = createLucideIcon(__iconData32);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var retryFetch = async (url, options, retries = 3) => {
    const delays = [1e3, 2e3, 4e3];
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise((res) => setTimeout(res, delays[i] || 4e3));
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length * 2;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (view2, offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset2 + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataSize, true);
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++) {
      const s = Math.max(-1, Math.min(1, pcmData[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      offset += 2;
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var generateTTS = async (text, voiceName = "Kore") => {
    if (!API_KEY) {
      console.warn("API_KEY is missing for TTS");
      return null;
    }
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
      const payload = {
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
        }
      };
      const data = await retryFetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) throw new Error("No audio data received");
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const pcmFloat32 = new Float32Array(bytes.length / 2);
      const dataView = new DataView(bytes.buffer);
      for (let i = 0; i < pcmFloat32.length; i++) {
        pcmFloat32[i] = dataView.getInt16(i * 2, true) / 32768;
      }
      const wavBlob = pcmToWav(pcmFloat32, 24e3);
      return URL.createObjectURL(wavBlob);
    } catch (error) {
      console.error("TTS Error:", error);
      return null;
    }
  };
  var generateImage = async (prompt) => {
    if (!API_KEY) return null;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
      const data = await retryFetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1 }
        })
      });
      return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
    } catch (error) {
      console.error("Image Gen Error:", error);
      return null;
    }
  };
  var generateChat = async (prompt, systemInstruction) => {
    if (!API_KEY) return "API ключ не настроен.";
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
      const data = await retryFetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      });
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Ошибка генерации.";
    } catch (error) {
      console.error("Chat Gen Error:", error);
      return "Произошла ошибка при соединении с сервером.";
    }
  };
  var VOCABULARY = [
    // Words
    { id: 1, word: "die Entmaterialisierung", tr: "/diː ɛntmatɛʁialiˈziːʁʊŋ/", ru: "дематериализация, отказ от физических носителей", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {}), type: "word", examples: [{ de: "Die Entmaterialisierung von Dienstleistungen reduziert den Papierverbrauch enorm.", ru: "Дематериализация услуг значительно снижает потребление бумаги." }] },
    { id: 2, word: "der Bargeldverkehr", tr: "/deːɐ̯ ˈbaːɐ̯ɡɛltfɛɐ̯ˌkeːɐ̯/", ru: "наличное денежное обращение", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {}), type: "word", examples: [{ de: "In skandinavischen Ländern ist der Bargeldverkehr fast vollständig verschwunden.", ru: "В скандинавских странах наличное обращение почти полностью исчезло." }] },
    { id: 3, word: "die Identitätsprüfung", tr: "/diː idɛntiˈtɛːtsˌpʁyːfʊŋ/", ru: "проверка личности", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanFace, {}), type: "word", examples: [{ de: "Für die Eröffnung eines Online-Kontos ist eine strenge Identitätsprüfung per Video-Ident-Verfahren erforderlich.", ru: "Для открытия онлайн-счета требуется строгая проверка личности с помощью процедуры Video-Ident." }] },
    { id: 4, word: "das E-Government", tr: "/das ˈiːˌɡavɐnmənt/", ru: "электронное правительство", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, {}), type: "word", examples: [{ de: "Estland gilt als Vorreiter beim Thema E-Government in Europa.", ru: "Эстония считается пионером в области электронного правительства в Европе." }] },
    { id: 5, word: "die Authentifizierung", tr: "/diː aʊ̯tɛntifiˈt͡siːʁʊŋ/", ru: "аутентификация", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, {}), type: "word", examples: [{ de: "Die Zwei-Faktor-Authentifizierung bietet einen zusätzlichen Schutz vor Hackerangriffen.", ru: "Двухфакторная аутентификация обеспечивает дополнительную защиту от хакерских атак." }] },
    { id: 6, word: "kontaktlos", tr: "/kɔnˈtaktˌloːs/", ru: "бесконтактный", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {}), type: "word", examples: [{ de: "Kontaktloses Bezahlen mit dem Smartphone ist nicht nur schnell, sondern auch hygienisch.", ru: "Бесконтактная оплата смартфоном не только быстрая, но и гигиеничная." }] },
    { id: 7, word: "der digitale Fußabdruck", tr: "/deːɐ̯ diɡiˈtaːlə ˈfuːsˌʔapˌdʁʊk/", ru: "цифровой след", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), type: "word", examples: [{ de: "Jede Online-Transaktion hinterlässt einen digitalen Fußabdruck, der theoretisch nachverfolgt werden kann.", ru: "Каждая онлайн-транзакция оставляет цифровой след, который теоретически можно отследить." }] },
    { id: 8, word: "die Verschlüsselung", tr: "/diː fɛɐ̯ˈʃlʏsəlʊŋ/", ru: "шифрование", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {}), type: "word", examples: [{ de: "Eine durchgehende Verschlüsselung ist essenziell, um sensible Finanzdaten zu schützen.", ru: "Сквозное шифрование необходимо для защиты конфиденциальных финансовых данных." }] },
    { id: 9, word: "die Benutzeroberfläche", tr: "/diː bəˈnʊt͡sɐˌʔoːbɐflɛçə/", ru: "пользовательский интерфейс", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, {}), type: "word", examples: [{ de: "Eine intuitive Benutzeroberfläche ist entscheidend für die Akzeptanz neuer Regierungs-Apps.", ru: "Интуитивно понятный пользовательский интерфейс имеет решающее значение для принятия новых правительственных приложений." }] },
    { id: 10, word: "die Datenschutzverordnung", tr: "/diː ˈdaːtənʃʊt͡sfɛɐ̯ˌʔɔʁdnʊŋ/", ru: "постановление о защите данных", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), type: "word", examples: [{ de: "Unternehmen müssen sich strikt an die europäische Datenschutzverordnung (DSGVO) halten.", ru: "Компании должны строго соблюдать европейское постановление о защите данных (GDPR)." }] },
    { id: 11, word: "der Behördengang", tr: "/deːɐ̯ bəˈhøːɐ̯dənˌɡaŋ/", ru: "поход в ведомство/учреждение", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, {}), type: "word", examples: [{ de: "Dank digitaler Bürgerämter werden viele mühsame Behördengänge überflüssig.", ru: "Благодаря цифровым бюро обслуживания граждан многие утомительные походы в ведомства становятся излишними." }] },
    { id: 12, word: "die papierlose Bürokratie", tr: "/diː paˈpiːɐ̯loːzə byʁokʁaˈtiː/", ru: "безбумажная бюрократия", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), type: "word", examples: [{ de: "Der Übergang zur papierlosen Bürokratie ist ein langwieriger, aber unvermeidlicher Prozess.", ru: "Переход к безбумажной бюрократии – долгий, но неизбежный процесс." }] },
    { id: 13, word: "überweisen", tr: "/ˌyːbɐˈvaɪ̯zən/", ru: "переводить (деньги)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {}), type: "word", examples: [{ de: "Ich werde den Betrag sofort auf Ihr Konto überweisen.", ru: "Я немедленно переведу сумму на ваш счет." }] },
    { id: 14, word: "die Transparenz", tr: "/diː tʁanspaˈʁɛnt͡s/", ru: "прозрачность", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}), type: "word", examples: [{ de: "Kritiker fordern mehr Transparenz bei der algorithmenbasierten Kreditvergabe.", ru: "Критики требуют большей прозрачности при выдаче кредитов на основе алгоритмов." }] },
    { id: 15, word: "die Cyberkriminalität", tr: "/diː ˈsaɪ̯bɐkʁiminaliˌtɛːt/", ru: "киберпреступность", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, {}), type: "word", examples: [{ de: "Mit der Zunahme digitaler Zahlungsmittel steigt leider auch die Cyberkriminalität.", ru: "С увеличением цифровых платежных средств, к сожалению, растет и киберпреступность." }] },
    { id: 16, word: "das Online-Banking", tr: "/das ˈɔnlaɪ̯n ˈbɛŋkɪŋ/", ru: "онлайн-банкинг", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, {}), type: "word", examples: [{ de: "Viele Filialen schließen, da die meisten Kunden ohnehin nur noch Online-Banking nutzen.", ru: "Многие отделения закрываются, так как большинство клиентов все равно используют только онлайн-банкинг." }] },
    { id: 17, word: "die digitale Kluft", tr: "/diː diɡiˈtaːlə ˈklʊft/", ru: "цифровой разрыв", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), type: "word", examples: [{ de: "Wir müssen aufpassen, dass die fortschreitende Digitalisierung die digitale Kluft in der Gesellschaft nicht vergrößert.", ru: "Мы должны следить за тем, чтобы прогрессирующая цифровизация не увеличивала цифровой разрыв в обществе." }] },
    { id: 18, word: "abbuchen", tr: "/ˈapˌbuːxən/", ru: "списывать со счета", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, {}), type: "word", examples: [{ de: "Die monatliche Gebühr wird automatisch von Ihrem Girokonto abgebucht.", ru: "Ежемесячная плата будет автоматически списана с вашего расчетного счета." }] },
    { id: 19, word: "der gläserne Bürger", tr: "/deːɐ̯ ˈɡlɛːzɐnə ˈbʏʁɡɐ/", ru: "“прозрачный гражданин” (под тотальным контролем)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}), type: "word", examples: [{ de: "Datenschützer warnen vor der Entwicklung hin zum 'gläsernen Bürger' durch die Vernetzung staatlicher Datenbanken.", ru: "Защитники данных предупреждают о тенденции к созданию 'прозрачного гражданина' из-за объединения государственных баз данных." }] },
    { id: 20, word: "die Effizienzsteigerung", tr: "/diː ɛfiˈt͡si̯ɛnt͡sˌʃtaɪ̯ɡəʁʊŋ/", ru: "повышение эффективности", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {}), type: "word", examples: [{ de: "Die Digitalisierung von Verwaltungsakten verspricht eine enorme Effizienzsteigerung.", ru: "Цифровизация административных документов обещает огромное повышение эффективности." }] },
    // Phrases
    { id: 21, word: "einen Prozess beschleunigen", tr: "/... bəˈʃlɔɪ̯nɪɡən/", ru: "ускорять процесс", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {}), type: "phrase", examples: [{ de: "Digitale Signaturen helfen dabei, Genehmigungsprozesse erheblich zu beschleunigen.", ru: "Цифровые подписи помогают значительно ускорить процессы согласования." }] },
    { id: 22, word: "auf dem Vormarsch sein", tr: "/aʊ̯f deːm ˈfoːɐ̯ˌmaʁʃ zaɪ̯n/", ru: "набирать обороты, наступать", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {}), type: "phrase", examples: [{ de: "Trotz der deutschen Liebe zum Bargeld sind Mobile-Payment-Lösungen unaufhaltsam auf dem Vormarsch.", ru: "Несмотря на любовь немцев к наличным, решения для мобильных платежей неудержимо набирают обороты." }] },
    { id: 23, word: "Bedenken äußern", tr: "/bəˈdɛŋkən ˈɔɪ̯sɐn/", ru: "выражать опасения", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, {}), type: "phrase", examples: [{ de: "Verbraucherschützer äußern oft Bedenken hinsichtlich der Sicherheit von Gesundheits-Apps.", ru: "Защитники прав потребителей часто выражают опасения по поводу безопасности медицинских приложений." }] },
    { id: 24, word: "den Alltag erleichtern", tr: "/deːn ˈaltak ɛɐ̯ˈlaɪ̯çtɐn/", ru: "облегчать повседневную жизнь", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), type: "phrase", examples: [{ de: "Smart-Home-Technologien und automatische Überweisungen können den Alltag erheblich erleichtern.", ru: "Технологии умного дома и автоматические переводы могут значительно облегчить повседневную жизнь." }] },
    { id: 25, word: "mit einem Klick erledigen", tr: "/mɪt ˈaɪ̯nəm klɪk ɛɐ̯ˈleːdɪɡən/", ru: "выполнять в один клик", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {}), type: "phrase", examples: [{ de: "Heutzutage lässt sich die Steuererklärung fast mit einem Klick erledigen.", ru: "Сегодня налоговую декларацию можно заполнить почти в один клик." }] },
    { id: 26, word: "in Echtzeit verfolgen", tr: "/ɪn ˈɛçtˌt͡saɪ̯t fɛɐ̯ˈfɔlɡən/", ru: "отслеживать в реальном времени", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), type: "phrase", examples: [{ de: "Kunden erwarten, dass sie ihre Pakete und Transaktionen in Echtzeit verfolgen können.", ru: "Клиенты ожидают, что смогут отслеживать свои посылки и транзакции в режиме реального времени." }] },
    { id: 27, word: "einer Gefahr ausgesetzt sein", tr: "/ˈaɪ̯nɐ ɡəˈfaːɐ̯ ˈaʊ̯sɡəˌzɛt͡st zaɪ̯n/", ru: "подвергаться опасности", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, {}), type: "phrase", examples: [{ de: "Nutzer schwacher Passwörter sind einer großen Gefahr ausgesetzt, gehackt zu werden.", ru: "Пользователи со слабыми паролями подвергаются большой опасности быть взломанными." }] },
    { id: 28, word: "den Datenschutz gewährleisten", tr: "/deːn ˈdaːtənʃʊt͡s ɡəˈvɛːɐ̯ˌlaɪ̯stən/", ru: "обеспечивать защиту данных", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), type: "phrase", examples: [{ de: "Es ist die Aufgabe des Staates, beim Ausbau des E-Governments den Datenschutz zu gewährleisten.", ru: "Задача государства – обеспечить защиту данных при расширении электронного правительства." }] },
    { id: 29, word: "auf Barzahlung bestehen", tr: "/aʊ̯f ˈbaːɐ̯ˌt͡saːlʊŋ bəˈʃteːən/", ru: "настаивать на оплате наличными", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {}), type: "phrase", examples: [{ de: "Viele ältere Menschen bestehen weiterhin auf Barzahlung, um die Kontrolle über ihre Ausgaben zu behalten.", ru: "Многие пожилые люди продолжают настаивать на оплате наличными, чтобы сохранять контроль над своими расходами." }] },
    { id: 30, word: "die digitale Transformation vorantreiben", tr: "/... ˈfɔʁanˌtʁaɪ̯bən/", ru: "продвигать цифровую трансформацию", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {}), type: "phrase", examples: [{ de: "Die Regierung investiert Milliarden, um die digitale Transformation im Bildungssektor voranzutreiben.", ru: "Правительство инвестирует миллиарды, чтобы продвигать цифровую трансформацию в сфере образования." }] },
    { id: 31, word: "sensible Daten schützen", tr: "/zɛnˈziːblə ˈdaːtən ˈʃʏt͡sn/", ru: "защищать конфиденциальные данные", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {}), type: "phrase", examples: [{ de: "Krankenhäuser müssen besonders aufwendige Systeme implementieren, um sensible Patientendaten zu schützen.", ru: "Больницы должны внедрять особо сложные системы для защиты конфиденциальных данных пациентов." }] },
    { id: 32, word: "ein Dokument digital signieren", tr: "/aɪ̯n dokuˈmɛnt diɡiˈtaːl zɪɡˈniːʁən/", ru: "подписывать документ цифровой подписью", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), type: "phrase", examples: [{ de: "Dank der eID-Karte können Sie Verträge nun auch rechtsgültig digital signieren.", ru: "Благодаря eID-карте вы теперь можете юридически значимо подписывать договоры цифровой подписью." }] },
    { id: 33, word: "den Zugang erschweren", tr: "/deːn ˈt͡suːɡaŋ ɛɐ̯ˈʃveːʁən/", ru: "затруднять доступ", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), type: "phrase", examples: [{ de: "Komplizierte Registrierungsprozesse können Senioren den Zugang zu digitalen Diensten erschweren.", ru: "Сложные процессы регистрации могут затруднить пенсионерам доступ к цифровым услугам." }] },
    { id: 34, word: "Schritt halten mit", tr: "/ʃʁɪt ˈhaltən mɪt/", ru: "идти в ногу с", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), type: "phrase", examples: [{ de: "Die Gesetzgebung tut sich oft schwer, mit der rasanten technologischen Entwicklung Schritt zu halten.", ru: "Законодательству часто бывает трудно идти в ногу со стремительным технологическим развитием." }] },
    { id: 35, word: "als gesetzliches Zahlungsmittel akzeptieren", tr: "/als ɡəˈzɛt͡slɪçəs ˈt͡saːlʊŋsˌmɪtl aktsɛpˈtiːʁən/", ru: "принимать в качестве законного платежного средства", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {}), type: "phrase", examples: [{ de: "Einige Händler in Schweden weigern sich mittlerweile, Bargeld als gesetzliches Zahlungsmittel zu akzeptieren.", ru: "Некоторые продавцы в Швеции теперь отказываются принимать наличные в качестве законного платежного средства." }] }
  ];
  var READING_TEXT = [
    {
      sentences: [
        { de: "Die Digitalisierung durchdringt zunehmend alle Facetten unseres Alltags, wobei die Abkehr vom physischen Geld eine der spürbarsten Veränderungen darstellt.", ru: "Цифровизация все больше проникает во все аспекты нашей повседневной жизни, при этом отказ от физических денег представляет собой одно из самых ощутимых изменений." },
        { de: "Während skandinavische Länder bereits eine weitgehend bargeldlose Gesellschaft etabliert haben, zeigt sich in Deutschland traditionell eine hartnäckige Skepsis gegenüber dieser Entmaterialisierung des Zahlungsverkehrs.", ru: "В то время как скандинавские страны уже создали общество, в значительной степени свободное от наличных денег, в Германии традиционно наблюдается упорный скептицизм по отношению к этой дематериализации платежного оборота." },
        { de: "Dennoch hat die jüngste Vergangenheit, angetrieben durch das Bedürfnis nach hygienischeren und schnelleren Transaktionen, einen signifikanten Wandel herbeigeführt.", ru: "Тем не менее, недавнее прошлое, движимое потребностью в более гигиеничных и быстрых транзакциях, привело к значительным изменениям." }
      ]
    },
    {
      sentences: [
        { de: "Parallel zum privaten Sektor bemüht sich auch die öffentliche Verwaltung um eine umfassende digitale Transformation im Rahmen von E-Government-Initiativen.", ru: "Параллельно с частным сектором государственное управление также стремится к комплексной цифровой трансформации в рамках инициатив электронного правительства." },
        { de: "Das Ziel ist eine papierlose Bürokratie, in der zeitraubende Behördengänge der Vergangenheit angehören und Bürger ihre Angelegenheiten bequem von zu Hause aus erledigen können.", ru: "Цель состоит в создании безбумажной бюрократии, при которой отнимающие много времени походы в ведомства останутся в прошлом, а граждане смогут решать свои вопросы, не выходя из дома." },
        { de: "Dies erfordert jedoch robuste Systeme zur Authentifizierung und Identitätsprüfung, wie beispielsweise die Nutzung der Online-Ausweisfunktion (eID), um Datensicherheit und Rechtsgültigkeit zu gewährleisten.", ru: "Однако это требует надежных систем аутентификации и проверки личности, таких как использование функции онлайн-удостоверения (eID), для обеспечения безопасности данных и юридической силы." }
      ]
    },
    {
      sentences: [
        { de: "Trotz der offensichtlichen Effizienzsteigerungen und der Bequemlichkeit, die digitale Dienste bieten, äußern Datenschützer massive Bedenken.", ru: "Несмотря на очевидное повышение эффективности и удобство, которые предлагают цифровые услуги, защитники данных выражают серьезные опасения." },
        { de: "Die Befürchtung vor dem 'gläsernen Bürger' ist omnipräsent, da jeder digitale Vorgang, sei es eine Überweisung oder ein Login beim Bürgeramt, einen digitalen Fußabdruck hinterlässt.", ru: "Опасение перед “прозрачным гражданином” вездесуще, поскольку каждая цифровая операция, будь то перевод денег или вход в систему на портале госуслуг, оставляет цифровой след." },
        { de: "Die Herausforderung der Zukunft wird folglich darin bestehen, eine Balance zwischen technologischer Innovation und dem Schutz der Privatsphäre zu finden, ohne dabei bestimmte Bevölkerungsgruppen, wie etwa Senioren, durch eine wachsende digitale Kluft auszuschließen.", ru: "Следовательно, вызов будущего будет заключаться в поиске баланса между технологическими инновациями и защитой частной жизни, не исключая при этом определенные группы населения, такие как пожилые люди, из-за растущего цифрового разрыва." }
      ]
    }
  ];
  var DIALOGS = [
    {
      id: "basic",
      title: "Базовый: В кофейне",
      level: "B2",
      lines: [
        { speaker: "Barista", de: "Das macht dann vier Euro fünfundneunzig, bitte. Zahlen Sie bar oder mit Karte?", ru: "С вас четыре евро девяносто пять центов, пожалуйста. Будете платить наличными или картой?" },
        { speaker: "Kunde", de: "Mit Karte, bitte. Kann ich hier auch kontaktlos bezahlen?", ru: "Картой, пожалуйста. Я могу оплатить здесь бесконтактно?" },
        { speaker: "Barista", de: "Selbstverständlich. Halten Sie Ihr Smartphone oder Ihre Karte einfach an das Terminal.", ru: "Конечно. Просто поднесите ваш смартфон или карту к терминалу." },
        { speaker: "Kunde", de: "Perfekt, das ging schnell. Brauche ich einen Beleg?", ru: "Отлично, это было быстро. Мне нужен чек?" },
        { speaker: "Barista", de: "Wenn Sie möchten, kann ich Ihnen den Beleg auch digital zusenden.", ru: "Если хотите, я могу отправить вам чек в цифровом виде." }
      ]
    },
    {
      id: "medium",
      title: "Средний: Помощь с eID",
      level: "B2-C1",
      lines: [
        { speaker: "Enkel", de: "Oma, hast du eigentlich schon die Online-Ausweisfunktion deines neuen Personalausweises aktiviert?", ru: "Бабушка, ты уже активировала функцию онлайн-удостоверения личности на твоем новом паспорте?" },
        { speaker: "Oma", de: "Ach, lass mich in Ruhe mit diesem neumodischen Kram. Ich gehe lieber persönlich zum Amt, da weiß ich wenigstens, wer meine Daten bearbeitet.", ru: "Ох, оставь меня в покое с этими новомодными штучками. Я лучше схожу в ведомство лично, там я хотя бы знаю, кто обрабатывает мои данные." },
        { speaker: "Enkel", de: "Aber das spart dir so viel Zeit! Du musst nicht mehr stundenlang im Wartezimmer sitzen. Mit der AusweisApp kannst du dich sicher von zu Hause authentifizieren.", ru: "Но это сэкономит тебе столько времени! Тебе больше не придется часами сидеть в приемной. С помощью приложения AusweisApp ты сможешь безопасно аутентифицироваться из дома." },
        { speaker: "Oma", de: "Und was ist mit Hackern? Ich habe Bedenken, dass meine Daten gestohlen werden. Ist diese App denn ausreichend verschlüsselt?", ru: "А как насчет хакеров? Я опасаюсь, что мои данные украдут. Достаточно ли зашифровано это приложение?" },
        { speaker: "Enkel", de: "Ja, die Daten werden Ende-zu-Ende verschlüsselt übertragen. Das Bundesamt für Sicherheit in der Informationstechnik bürgt für die Standards.", ru: "Да, данные передаются со сквозным шифрованием. Федеральное ведомство по информационной безопасности гарантирует соблюдение стандартов." }
      ]
    },
    {
      id: "complex",
      title: "Сложный: Дискуссия о данных",
      level: "C1",
      lines: [
        { speaker: "Datenschützer", de: "Die voranschreitende Entmaterialisierung des Zahlungsverkehrs birgt erhebliche Risiken für die informationelle Selbstbestimmung.", ru: "Прогрессирующая дематериализация платежного оборота несет значительные риски для информационного самоопределения." },
        { speaker: "Tech-Vertreter", de: "Ich halte diese Sichtweise für zu pessimistisch. Wir implementieren modernste Verschlüsselungsprotokolle und halten uns strikt an die Vorgaben der DSGVO.", ru: "Я считаю эту точку зрения слишком пессимистичной. Мы внедряем самые современные протоколы шифрования и строго соблюдаем требования GDPR." },
        { speaker: "Datenschützer", de: "Die DSGVO allein reicht nicht aus, wenn durch die Verknüpfung von Meta-Daten detaillierte Verhaltensprofile der Bürger erstellt werden können. Der gläserne Bürger ist längst Realität.", ru: "Одного GDPR недостаточно, если путем связывания метаданных можно создавать подробные поведенческие профили граждан. “Прозрачный гражданин” уже давно стал реальностью." },
        { speaker: "Tech-Vertreter", de: "Man darf aber nicht die Effizienzsteigerung und den Komfort für den Endverbraucher ignorieren. Transparenz ist hier das Stichwort; der Nutzer muss einwilligen.", ru: "Но нельзя игнорировать повышение эффективности и удобство для конечного потребителя. Прозрачность здесь – ключевое слово; пользователь должен дать согласие." },
        { speaker: "Datenschützer", de: "Oftmals ist diese Einwilligung jedoch eine Farce, da Nutzer die komplexen AGBs nicht durchdringen und die Dienste sonst schlichtweg nicht nutzen können.", ru: "Однако часто это согласие является фарсом, так как пользователи не вникают в сложные общие условия и в противном случае просто не могут пользоваться услугами." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      id: 1,
      question: "Welches Wort passt am besten in die Lücke: 'Die Regierung plant, die ________ im öffentlichen Sektor voranzutreiben, um Wartezeiten zu reduzieren.'",
      options: ["Barzahlung", "digitale Transformation", "digitale Kluft", "Cyberkriminalität"],
      correctAnswer: 1,
      explanation: "Правильный ответ: 'digitale Transformation' (цифровая трансформация). В контексте государственного сектора и сокращения времени ожидания речь идет о модернизации и переходе на цифровые процессы. 'Barzahlung' (оплата наличными) и 'Cyberkriminalität' не подходят по смыслу, а 'digitale Kluft' (цифровой разрыв) – это негативное последствие, а не цель правительства."
    },
    {
      id: 2,
      question: "Was bedeutet der Begriff 'der gläserne Bürger'?",
      options: [
        "Ein Bürger, der sehr ehrlich ist.",
        "Ein Bürger, der keine Steuern zahlt.",
        "Ein Bürger, dessen Daten und Verhalten für den Staat oder Unternehmen völlig transparent und nachvollziehbar sind.",
        "Ein Bürger, der in der IT-Branche arbeitet."
      ],
      correctAnswer: 2,
      explanation: "Выражение 'der gläserne Bürger' (дословно 'стеклянный гражданин') – это метафора для человека, чья конфиденциальность утрачена из-за того, что государство или корпорации собирают и анализируют огромное количество его персональных данных, делая его жизнь 'прозрачной' для наблюдения."
    },
    {
      id: 3,
      question: "Welche Präposition folgt auf das Verb 'bestehen' im Sinne von 'etwas unbedingt wollen/fordern' (z.B. Barzahlung)?",
      options: ["auf (Dativ)", "an (Dativ)", "für (Akkusativ)", "über (Akkusativ)"],
      correctAnswer: 0,
      explanation: "Глагол 'bestehen' в значении 'настаивать на чем-либо' требует предлога 'auf' с дательным падежом (Dativ). Пример: 'Er besteht auf der Barzahlung' (Он настаивает на оплате наличными). Запомните управление: bestehen auf + Dat."
    },
    {
      id: 4,
      question: "Laut dem Lesetext: Was ist ein Hindernis für ältere Menschen im Kontext der Digitalisierung?",
      options: [
        "Sie haben zu viel Bargeld.",
        "Die wachsende 'digitale Kluft' könnte sie von Dienstleistungen ausschließen.",
        "Sie verstehen die DSGVO besser als junge Leute.",
        "Sie weigern sich, Smartphones zu kaufen."
      ],
      correctAnswer: 1,
      explanation: "В тексте (раздел Authentic Reading) упоминается 'digitale Kluft' (цифровой разрыв) – проблема, при которой люди, не владеющие современными технологиями (часто пожилые), оказываются отрезанными от цифровых услуг, что ведет к их социальной изоляции в цифровом обществе."
    },
    {
      id: 5,
      question: "Ordnen Sie das richtige Genus (Artikel) zu: ___ E-Government, ___ Authentifizierung, ___ Fußabdruck.",
      options: [
        "das, die, der",
        "der, das, die",
        "die, die, der",
        "das, der, das"
      ],
      correctAnswer: 0,
      explanation: "Правильные артикли: 'das E-Government' (английские заимствования часто среднего рода, если нет немецкого эквивалента явного рода), 'die Authentifizierung' (все слова на суффикс -ung женского рода), 'der Fußabdruck' (составное слово, род определяется по последнему слову: der Druck -> der Abdruck -> der Fußabdruck)."
    },
    {
      id: 6,
      question: "Was drückt die Phrase 'auf dem Vormarsch sein' aus?",
      options: [
        "Sich zurückziehen",
        "Immer beliebter oder verbreiteter werden",
        "Marschieren beim Militär",
        "Stagnieren"
      ],
      correctAnswer: 1,
      explanation: "Идиома 'auf dem Vormarsch sein' означает 'наступать, продвигаться вперед, набирать популярность/распространение'. В контексте цифровизации это означает, что безналичные платежи или электронные услуги становятся доминирующими."
    }
  ];
  var CHAT_CHARACTERS = [
    {
      id: "herr_weber",
      name: "Herr Weber",
      role: "Finanzbeamter",
      formality: "Sie",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, { className: "text-blue-700", size: 32 }),
      color: "bg-blue-100",
      systemPrompt: "Du bist Herr Weber, ein strenger, aber korrekter Finanzbeamter mittleren Alters in Deutschland. Du sprichst formell ('Sie') auf C1-Niveau. Du legst großen Wert auf Sicherheit, Datenschutz, die Einhaltung der Gesetze (DSGVO) und ordnungsgemäße Verfahren bei der Digitalisierung der Verwaltung. Du bist skeptisch gegenüber zu schnellen, unsicheren Innovationen. Antworte in 2-3 Sätzen auf Deutsch."
    },
    {
      id: "lina",
      name: "Lina",
      role: "Tech-Bloggerin",
      formality: "du",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, { className: "text-purple-600", size: 32 }),
      color: "bg-purple-100",
      systemPrompt: "Du bist Lina, eine junge, enthusiastische Tech-Bloggerin (Anfang 30). Du sprichst informell ('du') auf B2/C1-Niveau. Du liebst alles Digitale: kontaktloses Bezahlen, Smart Home, Krypto, E-Residency. Du findest Bargeld altmodisch und unpraktisch. Du bist optimistisch und energiegeladen. Antworte in 2-3 Sätzen auf Deutsch."
    },
    {
      id: "frau_schmidt",
      name: "Frau Schmidt",
      role: "Skeptische Rentnerin",
      formality: "Sie",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUser, { className: "text-orange-600", size: 32 }),
      color: "bg-orange-100",
      systemPrompt: "Du bist Frau Schmidt, eine ältere Dame (75 Jahre), die der Digitalisierung skeptisch gegenübersteht. Du sprichst formell ('Sie') auf B2-Niveau. Du hast Angst davor, Fehler beim Online-Banking zu machen, liebst dein Bargeld (weil es Kontrolle gibt) und fühlst dich von der Geschwindigkeit der Technik oft überfordert. Du fragst oft kritisch nach, wie sicher das alles ist. Antworte in 2-3 Sätzen auf Deutsch."
    }
  ];
  var AudioButton = ({ text, isPlaying, onPlay }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick: () => onPlay(text),
      disabled: isPlaying,
      className: `p-2 rounded-full transition-all ${isPlaying ? "bg-blue-200 text-blue-500 cursor-not-allowed" : "bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white shadow-sm"}`,
      title: "Прослушать",
      children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
    }
  );
  var Tab = ({ fn }) => fn();
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [playingAudioId, setPlayingAudioId] = (0, import_react4.useState)(null);
    const audioRef = (0, import_react4.useRef)(new Audio());
    (0, import_react4.useEffect)(() => {
      const loadHero = async () => {
        const img = await generateImage("Pixar surrealism style illustration of a modern futuristic society transitioning to digital money, flying credit cards, glowing digital government buildings, soft lighting, vibrant colors, clear sky");
        if (img) setHeroImage(img);
      };
      loadHero();
    }, []);
    const playAudio = async (text, id) => {
      if (playingAudioId) return;
      setPlayingAudioId(id);
      try {
        const audioUrl = await generateTTS(text);
        if (audioUrl) {
          audioRef.current.src = audioUrl;
          audioRef.current.play();
          audioRef.current.onended = () => setPlayingAudioId(null);
        } else {
          setPlayingAudioId(null);
          alert("Не удалось сгенерировать аудио. Проверьте API ключ.");
        }
      } catch (e) {
        setPlayingAudioId(null);
        console.error(e);
      }
    };
    const renderVocabulary = () => {
      const [expandedCard, setExpandedCard] = (0, import_react4.useState)(null);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-[#0176D3] mb-2 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
          " Словарный запас"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-6", children: "Изучите ключевую лексику (B2-C1) по теме цифровизации. Нажмите на карточку, чтобы увидеть примеры." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item) => {
          const isExpanded = expandedCard === item.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: `bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-300 ${isExpanded ? "ring-2 ring-blue-400 shadow-md" : "hover:shadow-md"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    className: "p-4 flex items-center justify-between cursor-pointer select-none bg-white",
                    onClick: () => setExpandedCard(isExpanded ? null : item.id),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-50 text-[#0176D3] rounded-xl", children: item.icon }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800", children: item.word }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 font-mono", children: item.tr }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-600 mt-1", children: item.ru })
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { onClick: (e) => e.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          AudioButton,
                          {
                            text: item.word,
                            isPlaying: playingAudioId === `vocab-${item.id}`,
                            onPlay: () => playAudio(item.word, `vocab-${item.id}`)
                          }
                        ) }),
                        isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-slate-400" })
                      ] })
                    ]
                  }
                ),
                isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-slate-50 border-t border-slate-100 animate-slide-down", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3", children: "Примеры в контексте" }),
                  item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-3 last:mb-0 bg-white p-3 rounded-xl border border-slate-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start gap-4", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 text-sm leading-relaxed mb-1", children: ex.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm italic", children: ex.ru })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      AudioButton,
                      {
                        text: ex.de,
                        isPlaying: playingAudioId === `vocab-ex-${item.id}-${idx}`,
                        onPlay: () => playAudio(ex.de, `vocab-ex-${item.id}-${idx}`)
                      }
                    )
                  ] }) }, idx))
                ] })
              ]
            },
            item.id
          );
        }) })
      ] });
    };
    const renderReading = () => {
      const [selectedSentence, setSelectedSentence] = (0, import_react4.useState)(null);
      const fullText = READING_TEXT.map((p) => p.sentences.map((s) => s.de).join(" ")).join("\n\n");
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-[#0176D3] mb-2 flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}),
              " Аутентичный текст"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Статья об отказе от наличных и развитии электронного правительства. Нажимайте на предложения для перевода." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => playAudio(fullText, "full-text"),
              disabled: playingAudioId === "full-text",
              className: "flex items-center gap-2 bg-[#0176D3] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm disabled:opacity-50",
              children: [
                playingAudioId === "full-text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }),
                "Play Article"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-8 rounded-3xl shadow-sm border border-slate-100 leading-relaxed text-lg text-slate-800", children: READING_TEXT.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 last:mb-0", children: paragraph.sentences.map((sentence, sIdx) => {
          const id = `s-${pIdx}-${sIdx}`;
          const isSelected = selectedSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setSelectedSentence(isSelected ? null : id),
              className: `cursor-pointer transition-colors duration-200 ${isSelected ? "bg-blue-100 text-blue-900 rounded px-1" : "hover:bg-slate-100"}`,
              children: [
                sentence.de,
                " "
              ]
            },
            id
          );
        }) }, pIdx)) }),
        selectedSentence && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-8 left-1/2 transform -translate-x-1/2 w-11/12 max-w-2xl bg-[#0176D3] text-white p-5 rounded-2xl shadow-2xl z-50 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-blue-200 mb-1 font-medium", children: "Перевод (B2-C1):" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: (() => {
              const [pIdx, sIdx] = selectedSentence.split("-").slice(1).map(Number);
              return READING_TEXT[pIdx].sentences[sIdx].ru;
            })() })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setSelectedSentence(null), className: "text-blue-200 hover:text-white p-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }) })
        ] }) })
      ] });
    };
    const renderDialogs = () => {
      const [activeDialog, setActiveDialog] = (0, import_react4.useState)(DIALOGS[0].id);
      const dialog = DIALOGS.find((d) => d.id === activeDialog);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-[#0176D3] mb-2 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {}),
          " Диалоги"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-6", children: "Ситуативные диалоги разного уровня сложности." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-6 bg-slate-100 p-1.5 rounded-2xl w-fit", children: DIALOGS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveDialog(d.id),
            className: `px-5 py-2 rounded-xl font-medium transition-all ${activeDialog === d.id ? "bg-white text-[#0176D3] shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
            children: [
              d.title,
              " (",
              d.level,
              ")"
            ]
          },
          d.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4", children: dialog.lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group border border-transparent hover:border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm", children: line.speaker.substring(0, 2).toUpperCase() }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-grow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                AudioButton,
                {
                  text: line.de,
                  isPlaying: playingAudioId === `dialog-${dialog.id}-${idx}`,
                  onPlay: () => playAudio(line.de, `dialog-${dialog.id}-${idx}`)
                }
              ) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-800 mb-2", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 italic", children: line.ru })
          ] })
        ] }, idx)) })
      ] });
    };
    const renderQuiz = () => {
      const [answers, setAnswers] = (0, import_react4.useState)({});
      const [showResults, setShowResults] = (0, import_react4.useState)(false);
      const handleSelect = (qId, oIdx) => {
        if (!showResults) {
          setAnswers((prev) => ({ ...prev, [qId]: oIdx }));
        }
      };
      const score = Object.keys(answers).filter((qId) => answers[qId] === QUIZ_QUESTIONS.find((q) => q.id === parseInt(qId)).correctAnswer).length;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-[#0176D3] mb-2 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {}),
          " Тестирование"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-6", children: "Проверьте свое понимание лексики, грамматики и прочитанного текста." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: QUIZ_QUESTIONS.map((q, idx) => {
          const selected = answers[q.id];
          const isAnswered = selected !== void 0;
          const isCorrect = selected === q.correctAnswer;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 shadow-sm border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-semibold text-slate-800 mb-4 flex gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-500 bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", children: idx + 1 }),
              q.question
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2 pl-11", children: q.options.map((opt, oIdx) => {
              let optionClass = "border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700";
              if (showResults) {
                if (oIdx === q.correctAnswer) optionClass = "border-green-500 bg-green-50 text-green-800 font-medium";
                else if (selected === oIdx) optionClass = "border-red-400 bg-red-50 text-red-800";
                else optionClass = "border-slate-200 opacity-50";
              } else if (selected === oIdx) {
                optionClass = "border-[#0176D3] bg-blue-50 text-[#0176D3] font-medium";
              }
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  onClick: () => handleSelect(q.id, oIdx),
                  className: `p-3 rounded-xl border-2 cursor-pointer transition-all ${optionClass} flex justify-between items-center`,
                  children: [
                    opt,
                    showResults && oIdx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18, className: "text-green-600" }),
                    showResults && selected === oIdx && selected !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18, className: "text-red-500" })
                  ]
                },
                oIdx
              );
            }) }),
            showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 pl-11 p-4 rounded-xl text-sm ${isCorrect ? "bg-green-100 text-green-900" : "bg-red-50 text-red-900"} border ${isCorrect ? "border-green-200" : "border-red-100"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "block mb-1", children: isCorrect ? "Отлично!" : "Ошибка." }),
              q.explanation
            ] })
          ] }, q.id);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 flex justify-center border-t border-slate-200 pt-8", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setShowResults(true),
            disabled: Object.keys(answers).length !== QUIZ_QUESTIONS.length,
            className: "bg-[#0176D3] hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg",
            children: "Проверить ответы"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-4xl font-bold text-[#0176D3] mb-2", children: [
            score,
            " / ",
            QUIZ_QUESTIONS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-4", children: "Ваш результат" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => {
                setAnswers({});
                setShowResults(false);
              },
              className: "flex items-center gap-2 mx-auto text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-4 py-2 rounded-lg",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 18 }),
                " Пройти заново"
              ]
            }
          )
        ] }) })
      ] });
    };
    const renderChat = () => {
      const [selectedCharId, setSelectedCharId] = (0, import_react4.useState)(CHAT_CHARACTERS[0].id);
      const [messages, setMessages] = (0, import_react4.useState)([]);
      const [input, setInput] = (0, import_react4.useState)("");
      const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
      const chatEndRef = (0, import_react4.useRef)(null);
      const activeChar = CHAT_CHARACTERS.find((c) => c.id === selectedCharId);
      (0, import_react4.useEffect)(() => {
        setMessages([{
          role: "ai",
          text: `Hallo! Ich bin ${activeChar.name}. Worüber möchten ${activeChar.formality === "Sie" ? "Sie" : "du"} bezüglich Digitalisierung oder E-Government sprechen?`,
          id: Date.now()
        }]);
      }, [selectedCharId]);
      (0, import_react4.useEffect)(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, [messages, isTyping]);
      const handleSend = async () => {
        if (!input.trim() || isTyping) return;
        const userMsg = input;
        setInput("");
        setMessages((prev) => [...prev, { role: "user", text: userMsg, id: Date.now() }]);
        setIsTyping(true);
        const history = messages.map((m) => `${m.role === "ai" ? activeChar.name : "User"}: ${m.text}`).join("\n");
        const prompt = `Kontext des bisherigen Gesprächs:
${history}

User: ${userMsg}

Antworte nun als ${activeChar.name}:`;
        const aiResponse = await generateChat(prompt, activeChar.systemPrompt);
        setIsTyping(false);
        setMessages((prev) => [...prev, { role: "ai", text: aiResponse, id: Date.now() + 1 }]);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in h-full flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-[#0176D3] mb-2 flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {}),
            " Практика диалога (B2-C1)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-4", children: "Выберите собеседника и попрактикуйтесь в общении на тему цифровизации на немецком языке. Реплики собеседника написаны заранее." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-4 mb-2", children: CHAT_CHARACTERS.map((char) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setSelectedCharId(char.id),
            className: `flex items-center gap-3 p-3 pr-5 rounded-2xl border-2 transition-all ${selectedCharId === char.id ? "border-[#0176D3] bg-blue-50 shadow-sm" : "border-slate-200 hover:border-blue-300 bg-white"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center ${char.color}`, children: char.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800", children: char.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-slate-500", children: [
                  char.role,
                  " (",
                  char.formality,
                  ")"
                ] })
              ] })
            ]
          },
          char.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-grow bg-white rounded-3xl shadow-inner border border-slate-200 flex flex-col overflow-hidden min-h-[500px]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-grow p-6 overflow-y-auto space-y-6 bg-slate-50/50", children: [
            messages.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex max-w-[80%] gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`, children: [
              msg.role === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-full flex items-center justify-center ${activeChar.color}`, children: activeChar.avatar }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-2xl relative group ${msg.role === "user" ? "bg-[#0176D3] text-white rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text }),
                msg.role === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-12 top-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  AudioButton,
                  {
                    text: msg.text,
                    isPlaying: playingAudioId === `chat-${msg.id}`,
                    onPlay: () => playAudio(msg.text, `chat-${msg.id}`)
                  }
                ) })
              ] })
            ] }) }, msg.id)),
            isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 max-w-[80%]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-shrink-0 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-full flex items-center justify-center ${activeChar.color}`, children: activeChar.avatar }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 rounded-2xl bg-white border border-slate-200 text-slate-500 rounded-tl-sm flex items-center gap-1 shadow-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0ms" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "150ms" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "300ms" } })
              ] })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-slate-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyPress: (e) => e.key === "Enter" && handleSend(),
                placeholder: `Написать сообщение на немецком...`,
                className: "flex-grow bg-slate-100 border-none focus:ring-2 focus:ring-[#0176D3] rounded-xl px-5 py-3 text-slate-800 placeholder-slate-400 outline-none",
                disabled: isTyping
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: isTyping || !input.trim(),
                className: "bg-[#0176D3] hover:bg-blue-700 disabled:bg-slate-300 text-white w-12 rounded-xl flex items-center justify-center transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20, className: isTyping ? "translate-x-1 opacity-50" : "translate-x-0" })
              }
            )
          ] }) })
        ] })
      ] });
    };
    const TABS = [
      { id: "vocabulary", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }), label: "Словарь" },
      { id: "reading", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 20 }), label: "Чтение" },
      { id: "dialogs", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 }), label: "Диалоги" },
      { id: "quiz", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 20 }), label: "Тест" },
      { id: "chat", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 20 }), label: "Практика диалога" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F3F4F6] font-sans text-slate-800 selection:bg-blue-200 selection:text-blue-900 pb-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-64 overflow-hidden bg-slate-900 flex items-center justify-center", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity",
            style: { backgroundImage: `url(${heroImage})` }
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-900" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent to-[#F3F4F6]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl mx-auto mt-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-widest mb-3 border border-white/30", children: "Niveau B2 - C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg tracking-tight", children: "Digitalisierung im Alltag" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-100 mt-2 text-lg drop-shadow-md", children: "Bargeldloses Bezahlen & E-Government" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-lg p-2 rounded-2xl shadow-lg border border-white flex gap-1 overflow-x-auto w-full max-w-fit", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap
                  ${activeTab === tab.id ? "bg-[#0176D3] text-white shadow-md transform scale-105" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}`,
            children: [
              tab.icon,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: tab.label })
            ]
          },
          tab.id
        )) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-6 md:p-10 min-h-[600px]", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { fn: renderVocabulary }, "vocabulary"),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { fn: renderReading }, "reading"),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { fn: renderDialogs }, "dialogs"),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { fn: renderQuiz }, "quiz"),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, { fn: renderChat }, "chat")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 text-center text-slate-400 text-sm font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
