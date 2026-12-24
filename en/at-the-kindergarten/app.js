/* at-the-kindergarten */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/apple.mjs
  var __iconData = {
    name: "apple",
    size: 24,
    node: [
      ["path", { d: "M12 6.528V3a1 1 0 0 1 1-1", key: "w7h48b" }],
      [
        "path",
        {
          d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21",
          key: "110c12"
        }
      ]
    ]
  };
  __iconData.node;
  var Apple = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/backpack.mjs
  var __iconData2 = {
    name: "backpack",
    size: 24,
    node: [
      [
        "path",
        { d: "M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z", key: "1ol0lm" }
      ],
      ["path", { d: "M8 10h8", key: "c7uz4u" }],
      ["path", { d: "M8 18h8", key: "1no2b1" }],
      ["path", { d: "M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6", key: "1fr6do" }],
      ["path", { d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2", key: "donm21" }]
    ]
  };
  __iconData2.node;
  var Backpack = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData4 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData4.node;
  var Check = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData5 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData5.node;
  var CircleQuestionMark = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Heart = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Star = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Sun = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData12 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData12.node;
  var User = createLucideIcon(__iconData12);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData14 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData14.node;
  var X = createLucideIcon(__iconData14);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var VOCAB_DATA = [
    {
      category: "People and family",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-5 h-5 text-rose-500" }),
      items: [
        { de: "die Erzieherin", ru: "kindergarten teacher", tr: "dee air-TSEE-uh-rin" },
        { de: "das Kind", ru: "child", tr: "dahs KINT" },
        { de: "die Eltern", ru: "parents", tr: "dee EL-tern" },
        { de: "die Freundin", ru: "friend (female)", tr: "dee FROYN-din" },
        { de: "der Freund", ru: "friend (male)", tr: "dair FROYNT" },
        { de: "die Gruppe", ru: "group", tr: "dee GROOP-uh" }
      ]
    },
    {
      category: "Things at kindergarten",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backpack, { className: "w-5 h-5 text-indigo-500" }),
      items: [
        { de: "der Rucksack", ru: "backpack", tr: "dair ROOK-zahk" },
        { de: "das Spielzeug", ru: "toy", tr: "dahs SHPEEL-tsoyk" },
        { de: "die Hausschuhe", ru: "slippers", tr: "dee HOWSS-shoo-uh" },
        { de: "das Buch", ru: "book", tr: "dahs BOOKH" },
        { de: "die Jacke", ru: "jacket", tr: "dee YAHK-uh" },
        { de: "das Kuscheltier", ru: "stuffed animal", tr: "dahs KOO-shel-teer" }
      ]
    },
    {
      category: "Food and time",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Apple, { className: "w-5 h-5 text-green-500" }),
      items: [
        { de: "das Frühstück", ru: "breakfast", tr: "dahs FRÜ-shtük" },
        { de: "die Brotdose", ru: "lunch box", tr: "dee BROHT-doh-zuh" },
        { de: "der Apfel", ru: "apple", tr: "dair AHP-fel" },
        { de: "trinken", ru: "to drink", tr: "TRING-ken" },
        { de: "essen", ru: "to eat", tr: "ESS-en" },
        { de: "der Mittagsschlaf", ru: "nap time", tr: "dair MIT-ahks-shlahf" }
      ]
    },
    {
      category: "Key phrases",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 text-amber-500" }),
      items: [
        { de: "Bis später!", ru: "See you later!", tr: "biss SHPAY-tah" },
        { de: "Viel Spaß!", ru: "Have fun!", tr: "feel SHPAHSS" },
        { de: "Ich habe dich lieb", ru: "I love you", tr: "ikh HAH-buh dikh LEEP" },
        { de: "Guten Morgen", ru: "Good morning", tr: "GOO-ten MOR-gen" },
        { de: "Tschüssi", ru: "Bye-bye (cute)", tr: "CHÜSS-ee" }
      ]
    }
  ];
  var STORY_TEXT = [
    { type: "text", content: "The morning starts gently. We grab " },
    { type: "word", de: "den Rucksack", ru: "backpack" },
    { type: "text", content: " and leave the house. The sun is shining outside. We walk to kindergarten and meet " },
    { type: "word", de: "die Erzieherin", ru: "the teacher" },
    { type: "text", content: ". She smiles and says: " },
    { type: "word", de: "Guten Morgen!", ru: "Good morning!" },
    { type: "text", content: " My little one takes off " },
    { type: "word", de: "die Jacke", ru: "his jacket" },
    { type: "text", content: " and puts on his cozy " },
    { type: "word", de: "Hausschuhe", ru: "slippers" },
    { type: "text", content: ". Already playing in the group room are " },
    { type: "word", de: "die Kinder", ru: "the children" },
    { type: "text", content: ". I kiss him on the nose and whisper: " },
    { type: "word", de: "Viel Spaß!", ru: "Have fun!" },
    { type: "text", content: " and " },
    { type: "word", de: "Bis später!", ru: "See you later!" },
    { type: "text", content: "." }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "A morning greeting",
      desc: "A simple exchange of pleasantries at the door.",
      lines: [
        { speaker: "Mama", de: "Guten Morgen, Sarah!", ru: "Good morning, Sarah!" },
        { speaker: "Erzieherin", de: "Guten Morgen! Kommt rein.", ru: "Good morning! Come on in." },
        { speaker: "Mama", de: "Wie geht es dir?", ru: "How are you?" },
        { speaker: "Erzieherin", de: "Sehr gut, danke! Und dir?", ru: "Very well, thanks! And you?" }
      ]
    },
    {
      level: "Intermediate",
      title: "How was the day?",
      desc: "A typical chat at pickup time.",
      lines: [
        { speaker: "Mama", de: "Hallo! War alles gut heute?", ru: "Hi! Was everything okay today?" },
        { speaker: "Erzieherin", de: "Ja, Leo war sehr lieb.", ru: "Yes, Leo was very sweet." },
        { speaker: "Mama", de: "Hat er gut gegessen?", ru: "Did he eat well?" },
        { speaker: "Erzieherin", de: "Ja, er hat alles aufgegessen.", ru: "Yes, he ate everything up." },
        { speaker: "Mama", de: "Super! Danke schön.", ru: "Great! Thank you so much." }
      ]
    },
    {
      level: "Drama (mini)",
      title: "Where's Teddy?",
      desc: "A small problem: the search for a favorite toy.",
      lines: [
        { speaker: "Kind", de: "Mama, ich finde meinen Teddy nicht!", ru: "Mommy, I can't find my teddy!" },
        { speaker: "Mama", de: "Oh nein! Wo hast du gespielt?", ru: "Oh no! Where were you playing?" },
        { speaker: "Erzieherin", de: "Vielleicht ist er in der Kuschelecke?", ru: "Maybe he's in the cuddle corner?" },
        { speaker: "Kind", de: "Da ist er! Zum Glück.", ru: "There he is! Thank goodness." },
        { speaker: "Mama", de: "Puh! Jetzt können wir gehen.", ru: "Phew! Now we can go." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      q: "What's a sweet way to say goodbye to a child?",
      options: [
        { text: "Guten Tag", correct: false },
        { text: "Tschüssi, mein Schatz", correct: true },
        { text: "Auf Wiedersehen, Kollege", correct: false }
      ],
      explanation: "“Tschüssi” is the cute, cuddly version of “Tschüss” (bye). Perfect for little ones."
    },
    {
      q: "What do we wear inside at kindergarten?",
      options: [
        { text: "die Hausschuhe", correct: true },
        { text: "die Stiefel", correct: false },
        { text: "den Hut", correct: false }
      ],
      explanation: "“Die Hausschuhe” are indoor slippers. At German daycares (Kitas) they're a must."
    },
    {
      q: "What do you call a kindergarten teacher?",
      options: [
        { text: "die Lehrerin", correct: false },
        { text: "die Erzieherin", correct: true },
        { text: "die Tante", correct: false }
      ],
      explanation: "At school it's Lehrerin, but at kindergarten it's “die Erzieherin” (from the word erziehen: to raise, to bring up)."
    },
    {
      q: "A child is thirsty. What will they say?",
      options: [
        { text: "Ich möchte essen", correct: false },
        { text: "Ich möchte schlafen", correct: false },
        { text: "Ich möchte trinken", correct: true }
      ],
      explanation: "“Trinken” means to drink. The verb “möchte” makes the sentence polite (I would like...)."
    },
    {
      q: "How do you wish someone a fun time?",
      options: [
        { text: "Gute Nacht", correct: false },
        { text: "Viel Glück", correct: false },
        { text: "Viel Spaß", correct: true }
      ],
      explanation: "“Viel Spaß” is the all-purpose way to wish someone a good time, like a fun day with the group."
    },
    {
      q: "What is a “Brotdose”?",
      options: [
        { text: "A box for bread / lunch", correct: true },
        { text: "A water bottle", correct: false },
        { text: "A backpack", correct: false }
      ],
      explanation: "“Brot” (bread) + “Dose” (can, box). It's the container that kids bring their breakfast in."
    }
  ];
  var WOW_ITEMS = [
    { id: 1, label: "Sonnenschein", de: "Die Sonne scheint", icon: "☀️", color: "bg-yellow-100" },
    { id: 2, label: "Kaffeezeit", de: "Ich trinke Kaffee", icon: "☕", color: "bg-stone-100" },
    { id: 3, label: "Umarmung", de: "Eine große Umarmung", icon: "🤗", color: "bg-pink-100" },
    { id: 4, label: "Spielen", de: "Wir spielen zusammen", icon: "🧸", color: "bg-blue-100" },
    { id: 5, label: "Lesen", de: "Wir lesen ein Buch", icon: "📖", color: "bg-green-100" },
    { id: 6, label: "Ruhe", de: "Alles ist ruhig", icon: "✨", color: "bg-indigo-100" }
  ];
  var AudioPlayer = ({ text, label = "", size = "md" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const loadVoices = () => window.speechSynthesis.getVoices();
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);
    const handlePlay = (e) => {
      e.stopPropagation();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      utterance.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const germanVoice = voices.find((v) => v.lang.startsWith("de") && v.name.includes("Google")) || voices.find((v) => v.lang.startsWith("de"));
      if (germanVoice) {
        utterance.voice = germanVoice;
      }
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: handlePlay,
        className: `
        flex items-center justify-center rounded-full transition-all duration-200
        ${size === "sm" ? "p-1.5" : "p-2"}
        ${isPlaying ? "bg-rose-500 text-white scale-110 shadow-md ring-2 ring-rose-300" : "bg-rose-100 text-rose-600 hover:bg-rose-200 hover:scale-105"}
      `,
        title: "Listen",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: size === "sm" ? "w-3 h-3" : "w-4 h-4" }),
          label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-2 text-sm font-medium", children: label })
        ]
      }
    );
  };
  var Hero = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setLoading(true);
        try {
          await new Promise((r) => setTimeout(r, 500));
          setImageUrl("img/8f1168e116.webp");
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      };
      generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 rounded-b-[40px] overflow-hidden shadow-xl shadow-rose-100 mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent to-white/40 z-10" }),
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-rose-50 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-8 h-8 text-rose-300 animate-spin" }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "img",
        {
          src: imageUrl || "img/e8b8c58634.webp",
          alt: "Cozy Study",
          className: "w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-1000 ease-in-out"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-6 left-6 md:left-12 z-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold text-rose-900 tracking-tight drop-shadow-sm font-sans", children: "Im Kindergarten" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-rose-700/80 text-lg mt-2 font-medium backdrop-blur-sm bg-white/30 inline-block px-3 py-1 rounded-full", children: "At kindergarten • Cozy German" })
      ] })
    ] });
  };
  var VocabView = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-fade-in pb-10", children: VOCAB_DATA.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 backdrop-blur-md rounded-3xl p-6 shadow-lg shadow-rose-100 border border-white/60", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-white rounded-2xl shadow-sm", children: group.icon }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-gray-800", children: group.category })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        className: "group relative bg-white rounded-2xl p-4 border border-rose-50 hover:border-rose-200 shadow-sm hover:shadow-md hover:shadow-rose-100 transition-all duration-300 hover:scale-[1.02]",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-bold text-gray-800 leading-tight mb-1", children: word.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 font-medium mb-1", children: word.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-rose-400 font-mono bg-rose-50 inline-block px-2 py-0.5 rounded-lg", children: word.tr })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: word.de, size: "sm" })
        ] })
      },
      wIdx
    )) })
  ] }, idx)) });
  var StoryView = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto bg-white/60 backdrop-blur-xl rounded-[40px] p-8 md:p-12 shadow-xl shadow-indigo-100 border border-white animate-slide-up", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-center mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-10 h-10 text-amber-300 mr-3" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800", children: "Morning at kindergarten" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prose prose-lg prose-rose leading-loose text-gray-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-justify", children: STORY_TEXT.map((part, index) => {
      if (part.type === "text") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.content }, index);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-baseline mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "group relative inline-block", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "span",
          {
            className: "px-3 py-1 bg-gradient-to-r from-rose-100 to-indigo-100 text-indigo-900 font-bold rounded-xl border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-default flex items-center gap-2",
            children: [
              part.de,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: part.de, size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10", children: part.ru })
      ] }) }, index);
    }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 flex justify-center text-sm text-gray-400 italic", children: "* Tap the speaker icon to hear the words" })
  ] });
  var DialogView = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in pb-10", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-3 overflow-x-auto pb-2 scrollbar-hide", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `
              flex-shrink-0 px-6 py-3 rounded-full text-sm font-bold transition-all
              ${activeDialog === idx ? "bg-rose-500 text-white shadow-lg shadow-rose-200 scale-105" : "bg-white text-gray-600 hover:bg-rose-50"}
            `,
          children: d.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-md rounded-[32px] p-6 md:p-8 shadow-xl shadow-rose-100 border border-white min-h-[400px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800", children: DIALOGS[activeDialog].title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mt-1", children: DIALOGS[activeDialog].desc })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: DIALOGS[activeDialog].lines.map((line, idx) => {
          const isLeft = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isLeft ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `
                  relative max-w-[85%] p-4 rounded-2xl transition-all hover:scale-[1.01]
                  ${isLeft ? "bg-white rounded-tl-none border border-rose-100 shadow-sm text-gray-800" : "bg-rose-100 rounded-tr-none text-rose-900 shadow-sm"}
                `, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-4 mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold opacity-50 uppercase tracking-wide", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, { text: line.de, size: "sm" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium leading-snug", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-60 mt-1 pt-1 border-t border-black/5", children: line.ru })
          ] }) }, idx);
        }) })
      ] })
    ] });
  };
  var QuizView = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [isFinished, setIsFinished] = (0, import_react4.useState)(false);
    const handleAnswer = (isCorrect, idx) => {
      if (selected !== null) return;
      setSelected(idx);
      if (isCorrect) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((q) => q + 1);
        setSelected(null);
      } else {
        setIsFinished(true);
      }
    };
    if (isFinished) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-96 bg-white/60 backdrop-blur-xl rounded-3xl p-8 text-center animate-scale-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mb-6 shadow-inner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-12 h-12 text-yellow-500 animate-bounce" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800 mb-2", children: "Wunderbar!" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-600 mb-6", children: [
        "You got ",
        score,
        " of ",
        QUIZ_QUESTIONS.length,
        " questions right."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => {
            setIsFinished(false);
            setCurrentQ(0);
            setScore(0);
            setSelected(null);
          },
          className: "px-8 py-3 bg-rose-500 text-white rounded-full font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-all",
          children: "Again"
        }
      )
    ] });
    const qData = QUIZ_QUESTIONS[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto animate-fade-in pb-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-xl shadow-indigo-100 border border-indigo-50 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-rose-400 transition-all duration-500",
          style: { width: `${(currentQ + 1) / QUIZ_QUESTIONS.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-rose-400 font-bold tracking-widest text-xs uppercase", children: [
          "Question ",
          currentQ + 1
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-800 mt-2", children: qData.q })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: qData.options.map((opt, idx) => {
        let stateClass = "bg-gray-50 border-transparent hover:bg-gray-100";
        if (selected !== null) {
          if (opt.correct) stateClass = "bg-green-100 border-green-200 text-green-800";
          else if (idx === selected) stateClass = "bg-red-50 border-red-200 text-red-800";
          else stateClass = "opacity-50 grayscale";
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleAnswer(opt.correct, idx),
            disabled: selected !== null,
            className: `w-full p-4 rounded-xl border-2 text-left font-medium transition-all duration-300 flex justify-between items-center ${stateClass}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
              selected !== null && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-5 h-5 text-green-600" }),
              selected !== null && idx === selected && !opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 text-red-500" })
            ]
          },
          idx
        );
      }) }),
      selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-2xl ${qData.explanation ? "bg-indigo-50 text-indigo-900" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm leading-relaxed", children: qData.explanation })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            className: "flex items-center px-6 py-3 bg-gray-900 text-white rounded-full font-bold shadow-lg hover:scale-105 transition-all",
            children: [
              "Next ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 ml-2 fill-current" })
            ]
          }
        ) })
      ] })
    ] }) });
  };
  var WowView = () => {
    const [activeItems, setActiveItems] = (0, import_react4.useState)([]);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const toggleItem = (item) => {
      if (activeItems.find((i) => i.id === item.id)) {
        setActiveItems(activeItems.filter((i) => i.id !== item.id));
      } else {
        if (activeItems.length < 3) {
          setActiveItems([...activeItems, item]);
        }
      }
    };
    const playScene = async () => {
      const text = "In meiner Kita ist es schön. " + activeItems.map((i) => i.de).join(". ") + ". Das ist mein Tag.";
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      utterance.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const germanVoice = voices.find((v) => v.lang.startsWith("de") && v.name.includes("Google")) || voices.find((v) => v.lang.startsWith("de"));
      if (germanVoice) {
        utterance.voice = germanVoice;
      }
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-indigo-50 to-rose-50 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden animate-fade-in mb-10 border border-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-64 h-64 bg-rose-200 rounded-full blur-[100px] opacity-40 pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-64 h-64 bg-indigo-200 rounded-full blur-[100px] opacity-40 pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800 mb-2 font-sans", children: "Mein Kita-Moment" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Put together your perfect moment (pick up to 3 items)" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4 relative z-10 mb-10", children: WOW_ITEMS.map((item) => {
        const isActive = activeItems.find((i) => i.id === item.id);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => toggleItem(item),
            className: `
                aspect-square rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-500
                ${isActive ? `${item.color} scale-105 shadow-xl ring-4 ring-white` : "bg-white/60 hover:bg-white hover:scale-105 shadow-sm"}
              `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-4xl filter drop-shadow-md", children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-sm font-bold ${isActive ? "text-gray-800" : "text-gray-400"}`, children: item.label })
            ]
          },
          item.id
        );
      }) }),
      activeItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl p-6 text-center shadow-lg border border-white animate-slide-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg text-gray-700 font-medium mb-4 leading-relaxed", children: [
          '"In meiner Kita ist es schön. ',
          activeItems.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-rose-500", children: [
            i.de,
            ". "
          ] }, i.id)),
          ' Das ist mein Tag."'
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: playScene,
            disabled: isPlaying,
            className: `
              inline-flex items-center px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all
              ${isPlaying ? "bg-rose-500 text-white" : "bg-gradient-to-r from-rose-400 to-indigo-400 text-white"}
            `,
            children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-pulse", children: "Reading..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 mr-2 fill-current" }),
              " Bring the story to life"
            ] })
          }
        )
      ] })
    ] });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const tabs = [
      { id: "vocab", label: "Vocabulary", icon: BookOpen },
      { id: "story", label: "Story", icon: Heart },
      { id: "dialogs", label: "Dialogues", icon: MessageCircle },
      { id: "quiz", label: "Quiz", icon: CircleQuestionMark },
      { id: "wow", label: "My day", icon: Sparkles }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#FDFCFD] text-gray-800 font-sans selection:bg-rose-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto min-h-screen flex flex-col shadow-2xl shadow-rose-50 bg-[#F9FAFB]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white font-bold text-xl", children: "S" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-gray-800 tracking-tight hidden md:block", children: "Stellas Deutsch" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex bg-gray-100/50 p-1 rounded-full overflow-x-auto scrollbar-hide max-w-[80vw]", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap
                  ${activeTab === tab.id ? "bg-white text-rose-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}
                `,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: "w-4 h-4" }),
                tab.label
              ]
            },
            tab.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "flex-grow p-4 md:p-8 overflow-y-auto custom-scrollbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[500px]", children: [
            activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabView, {}),
            activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryView, {}),
            activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogView, {}),
            activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizView, {}),
            activeTab === "wow" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowView, {})
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-6 text-center border-t border-gray-100 bg-white/50 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-gray-400 font-medium tracking-wide uppercase", children: "Made in 2025 by Stellas Deutsch • With love for the language" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-scale-in { animation: scale-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #FECDD3; border-radius: 20px; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      ` })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
