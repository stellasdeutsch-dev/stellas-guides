/* at-school */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData3 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData3.node;
  var Check = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/cloud-rain.mjs
  var __iconData5 = {
    name: "cloud-rain",
    size: 24,
    node: [
      ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
      ["path", { d: "M16 14v6", key: "1j4efv" }],
      ["path", { d: "M8 14v6", key: "17c4r9" }],
      ["path", { d: "M12 16v6", key: "c8a4gj" }]
    ]
  };
  __iconData5.node;
  var CloudRain = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
  var __iconData7 = {
    name: "eighth-notes",
    size: 24,
    node: [
      ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
      ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
      ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
    ],
    aliases: ["music"]
  };
  __iconData7.node;
  var EighthNotes = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var GraduationCap = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData10 = {
    name: "headphones",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
          key: "1xhozi"
        }
      ]
    ]
  };
  __iconData10.node;
  var Headphones = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Heart = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/library.mjs
  var __iconData12 = {
    name: "library",
    size: 24,
    node: [
      ["path", { d: "m16 6 4 14", key: "ji33uf" }],
      ["path", { d: "M12 6v14", key: "1n7gus" }],
      ["path", { d: "M8 8v12", key: "1gg7y9" }],
      ["path", { d: "M4 4v16", key: "6qkkli" }]
    ]
  };
  __iconData12.node;
  var Library = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var MessageCircle = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Moon = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var PenTool = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Play = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Sparkles = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Star = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Sun = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Volume2 = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData21 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData21.node;
  var X = createLucideIcon(__iconData21);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var pcmToWav = (pcmBase64, sampleRate = 24e3) => {
    const binaryString = atob(pcmBase64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const wavHeader = new ArrayBuffer(44 + bytes.length);
    const view = new DataView(wavHeader);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + bytes.length, true);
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
    view.setUint32(40, bytes.length, true);
    const wavBytes = new Uint8Array(wavHeader);
    wavBytes.set(bytes, 44);
    const blob = new Blob([wavBytes], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  };
  var speakText = async (text, setIsPlaying, setAudioError) => {
    if (!text) return;
    setIsPlaying(true);
    setAudioError(null);
    try {
      let attempt = 0;
      let result = null;
      while (attempt < 3) {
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
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          result = await response.json();
          break;
        } catch (e) {
          console.warn(`TTS Attempt ${attempt + 1} failed:`, e);
          attempt++;
          await wait(Math.pow(2, attempt) * 1e3);
        }
      }
      if (result && result.candidates && result.candidates[0].content.parts[0].inlineData) {
        const audioUrl = pcmToWav(result.candidates[0].content.parts[0].inlineData.data);
        const audio = new Audio(audioUrl);
        audio.onended = () => setIsPlaying(false);
        audio.onerror = () => {
          setAudioError("Playback error");
          setIsPlaying(false);
        };
        await audio.play();
      } else {
        throw new Error("No audio data received");
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setAudioError("Couldn't play the audio");
      setIsPlaying(false);
    }
  };
  var generateHeroImage = async () => {
    try {
      if (!API_KEY) return null;
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [{ prompt: "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy" }],
          parameters: { sampleCount: 1 }
        })
      });
      if (!response.ok) {
        console.warn(`Image Gen API Error: ${response.status}`);
        return null;
      }
      const text = await response.text();
      if (!text) return null;
      const result = JSON.parse(text);
      if (result.predictions && result.predictions[0]) {
        return `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
      }
    } catch (error) {
      console.error("Image Gen Error:", error);
    }
    return null;
  };
  var VOCABULARY = [
    {
      category: "Supplies and things",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { size: 20 }),
      items: [
        { de: "der Stift", ru: "pen", tr: "SHTIFT" },
        { de: "das Heft", ru: "notebook", tr: "HEFT" },
        { de: "das Buch", ru: "book", tr: "BOOKH" },
        { de: "der Rucksack", ru: "backpack", tr: "ROOK-zahk" },
        { de: "der Laptop", ru: "laptop", tr: "LEP-top" },
        { de: "das Handy", ru: "cell phone", tr: "HEN-dee" },
        { de: "der Marker", ru: "marker", tr: "MAR-kah" }
      ]
    },
    {
      category: "Places and people",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { size: 20 }),
      items: [
        { de: "die Schule", ru: "school", tr: "SHOO-luh" },
        { de: "die Bibliothek", ru: "library", tr: "bib-lee-oh-TAYK" },
        { de: "die Mensa", ru: "cafeteria", tr: "MEN-zah" },
        { de: "der Lehrer", ru: "teacher", tr: "LAIR-ah" },
        { de: "die Freundin", ru: "friend (female)", tr: "FROYN-din" },
        { de: "die Klasse", ru: "class", tr: "KLAHSS-uh" }
      ]
    },
    {
      category: "Actions",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 20 }),
      items: [
        { de: "lernen", ru: "to learn / study", tr: "LAIR-nen" },
        { de: "schreiben", ru: "to write", tr: "SHRY-ben" },
        { de: "lesen", ru: "to read", tr: "LAY-zen" },
        { de: "fragen", ru: "to ask", tr: "FRAH-gen" },
        { de: "antworten", ru: "to answer", tr: "AHNT-vor-ten" },
        { de: "verstehen", ru: "to understand", tr: "fair-SHTAY-en" }
      ]
    },
    {
      category: "Survival phrases",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 20 }),
      items: [
        { de: "Entschuldigung!", ru: "Excuse me!", tr: "ent-SHOOL-dee-goong" },
        { de: "Ich verstehe nicht.", ru: "I don't understand.", tr: "ikh fair-SHTAY-uh nikht" },
        { de: "Wie bitte?", ru: "Sorry, what was that?", tr: "vee BIT-uh?" },
        { de: "Kann ich mal...?", ru: "Can I just...?", tr: "kahn ikh mahl...?" },
        { de: "Alles klar!", ru: "Got it!", tr: "AH-les KLAR" },
        { de: "Viel Erfolg!", ru: "Good luck!", tr: "feel air-FOLK" }
      ]
    }
  ];
  var STORY_PARAGRAPHS = [
    {
      id: 1,
      text: [
        "This morning is special. The sun is shining through my ",
        { de: "Fenster", ru: "window" },
        ", and I can feel that it's going to be a productive day. I'm drinking hot ",
        { de: "Kaffee", ru: "coffee" },
        " and packing my ",
        { de: "Rucksack", ru: "backpack" },
        "."
      ]
    },
    {
      id: 2,
      text: [
        "On the way to ",
        { de: "die Schule", ru: "school" },
        " I listen to music. There are lots of people outside, and everyone's in a hurry. At the entrance I meet my ",
        { de: "beste Freundin", ru: "best friend" },
        " Anna. She smiles and says: “",
        { de: "Guten Morgen!", ru: "Good morning!" },
        "”."
      ]
    },
    {
      id: 3,
      text: [
        "The first class is German. Our ",
        { de: "Lehrer", ru: "teacher" },
        " is very kind. We open our ",
        { de: "Bücher", ru: "books" },
        " and start reading. Today's topic is hard but interesting. I raise my hand to ask ",
        { de: "eine Frage", ru: "a question" },
        "."
      ]
    },
    {
      id: 4,
      text: [
        "At lunchtime we go to ",
        { de: "die Mensa", ru: "the cafeteria" },
        ". This is my favorite part of the day. We eat, laugh and talk about our ",
        { de: "Hausaufgaben", ru: "homework" },
        ". School isn't only about lessons, it's also about ",
        { de: "Spaß", ru: "fun" },
        "."
      ]
    }
  ];
  var DIALOGS = [
    {
      title: "Der Kuli (the pen)",
      level: "Easy",
      lines: [
        { speaker: "Anna", de: "Hey, hast du mal 'nen Stift für mich?", ru: "Hey, do you have a pen for me?" },
        { speaker: "Lea", de: "Klar, hier bitte. Aber gib ihn zurück!", ru: "Sure, here you go. But give it back!" },
        { speaker: "Anna", de: "Danke! Du bist ein Schatz.", ru: "Thanks! You're a gem." }
      ]
    },
    {
      title: "In der Mensa (at the cafeteria)",
      level: "Medium",
      lines: [
        { speaker: "Max", de: "Was isst du heute?", ru: "What are you having today?" },
        { speaker: "Tom", de: "Ich glaube, ich nehme nur einen Salat. Und du?", ru: "I think I'll just have a salad. And you?" },
        { speaker: "Max", de: "Ich habe riesigen Hunger! Vielleicht Pasta.", ru: "I'm starving! Maybe pasta." },
        { speaker: "Tom", de: "Gute Idee. Lass uns einen Tisch suchen.", ru: "Good idea. Let's find a table." }
      ]
    },
    {
      title: "Vor der Prüfung (before the exam)",
      level: "Drama (mini)",
      lines: [
        { speaker: "Sophie", de: "Oh nein, ich habe meine Notizen vergessen!", ru: "Oh no, I forgot my notes!" },
        { speaker: "Julia", de: "Keine Panik! Ich habe alles dabei. Wir können teilen.", ru: "Don't panic! I have everything with me. We can share." },
        { speaker: "Sophie", de: "Wirklich? Du rettest mein Leben!", ru: "Really? You're saving my life!" },
        { speaker: "Julia", de: "Dafür sind Freunde da. Atme tief durch. Wir schaffen das.", ru: "That's what friends are for. Take a deep breath. We've got this." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      question: "What does “der Stift” mean?",
      options: ["Table", "Pen", "Book", "Chair"],
      correct: 1,
      explanation: "“Der Stift” is the general word for something you write with, usually a pen or a pencil."
    },
    {
      question: "The teacher walks into the classroom. What do you say?",
      options: ["Tschüss!", "Gute Nacht", "Guten Morgen", "Danke"],
      correct: 2,
      explanation: "“Guten Morgen” (Good morning) or “Guten Tag” (Hello) is a polite greeting."
    },
    {
      question: "Your friend sneezes. What do you say?",
      options: ["Gesundheit!", "Viel Glück!", "Entschuldigung", "Bitte"],
      correct: 0,
      explanation: "“Gesundheit” literally means “health.” It's what you say when someone sneezes, and English has borrowed it too."
    },
    {
      question: "What's the polite way to ask for help?",
      options: ["Hilf mir!", "Können Sie mir bitte helfen?", "Ich will Hilfe.", "Hilfe jetzt."],
      correct: 1,
      explanation: "“Können Sie mir bitte helfen?” is the softest and most polite way to put it."
    },
    {
      question: "Where do students usually eat?",
      options: ["In der Bibliothek", "Im Klassenzimmer", "In der Mensa", "Im Rucksack"],
      correct: 2,
      explanation: "“Die Mensa” is the student cafeteria."
    },
    {
      question: "Which article goes with “Buch” (book)?",
      options: ["der", "die", "das", "dem"],
      correct: 2,
      explanation: "In German, book is neuter: “das Buch”. In the plural it's “die Bücher”."
    }
  ];
  var TTSButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [error, setError] = (0, import_react4.useState)(null);
    const handlePlay = (e) => {
      e.stopPropagation();
      if (isPlaying) return;
      speakText(text, setIsPlaying, setError);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        className: `rounded-full p-2 transition-all hover:scale-110 active:scale-95 flex items-center justify-center ${isPlaying ? "bg-rose-400 text-white animate-pulse" : "bg-white/50 text-slate-700 hover:bg-white"} ${className}`,
        title: error || "Listen",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, fill: "currentColor" })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        try {
          const url = await generateHeroImage();
          if (url) {
            setHeroImage(url);
          }
        } catch (e) {
          console.error("Hero image fetch failed completely", e);
        } finally {
          setLoadingImage(false);
        }
      };
      fetchImage();
    }, []);
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {});
        case "story":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, {});
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {});
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "wow":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowSection, {});
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {});
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-teal-50 text-slate-800 font-sans selection:bg-rose-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/40 rounded-full blur-[120px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-rose-200/40 rounded-full blur-[120px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-4 pb-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "py-8 flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-64 md:h-80 rounded-[32px] overflow-hidden shadow-xl mb-8 relative group", children: [
            loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-white/40 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-rose-300 animate-spin-slow", size: 48 }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "img",
              {
                src: heroImage || "img/a83c9e9814.webp",
                alt: "Cozy Study Vibe",
                className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold text-white drop-shadow-md mb-2", children: "In der Schule" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 text-lg font-medium tracking-wide", children: "Cozy German for studying and inspiration" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex flex-wrap justify-center gap-3 w-full sticky top-4 z-50", children: [
            { id: "vocab", label: "Vocabulary", icon: BookOpen },
            { id: "story", label: "Story", icon: Star },
            { id: "dialogs", label: "Dialogues", icon: MessageCircle },
            { id: "quiz", label: "Quiz", icon: CircleQuestionMark },
            { id: "wow", label: "Ritual", icon: Sparkles }
          ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm backdrop-blur-md ${activeTab === tab.id ? "bg-slate-800 text-white scale-105 shadow-lg ring-2 ring-rose-200" : "bg-white/60 text-slate-600 hover:bg-white hover:scale-105"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 16 }),
                tab.label
              ]
            },
            tab.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "mt-4 transition-all duration-500 ease-in-out", children: renderContent() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "w-full mt-8 py-4 bg-white/30 backdrop-blur-md border-t border-white/20 text-center text-slate-500 text-xs z-40", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made with love · 2025 Stellas Deutsch" }) })
    ] });
  }
  function VocabularySection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12 animate-fade-in-up", children: VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 ml-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-rose-100 rounded-xl text-rose-500", children: group.icon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-700", children: group.category })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: "group relative bg-white/70 backdrop-blur-sm rounded-[24px] p-5 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-white/50 flex items-center justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-1", children: word.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mb-2", children: word.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-block px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded-lg font-mono", children: [
                "[",
                word.tr,
                "]"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: word.de, className: "opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all" })
          ]
        },
        wIdx
      )) })
    ] }, idx)) });
  }
  function StorySection() {
    const [playingWord, setPlayingWord] = (0, import_react4.useState)(null);
    const handleWordClick = (text) => {
      if (playingWord) return;
      setPlayingWord(text);
      speakText(text, (isPlaying) => {
        if (!isPlaying) setPlayingWord(null);
      }, () => {
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto bg-white/60 backdrop-blur-xl rounded-[40px] p-8 md:p-12 shadow-xl border border-white/50 animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-3xl font-bold text-center mb-8 text-slate-800 flex items-center justify-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "text-amber-400" }),
        "Ein gemütlicher Morgen"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-600 font-medium", children: STORY_PARAGRAPHS.map((para) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para.text.map((part, idx) => {
        if (typeof part === "string") return part;
        const isPlaying = playingWord === part.de;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "span",
          {
            onClick: () => handleWordClick(part.de),
            className: `
                    inline-flex items-center gap-1 px-2 py-0.5 mx-1 rounded-lg cursor-pointer transition-all duration-300
                    ${isPlaying ? "bg-rose-400 text-white scale-105 shadow-md" : "bg-white shadow-sm text-rose-600 hover:bg-rose-100 hover:scale-105 hover:text-rose-700"}
                  `,
            title: part.ru,
            children: [
              part.de,
              isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "animate-pulse" })
            ]
          },
          idx
        );
      }) }, para.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 text-center text-sm text-slate-400", children: "* Tap the highlighted words to hear them" })
    ] });
  }
  function DialogsSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-fade-in-up", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-[32px] p-6 md:p-8 border border-white/50 shadow-lg", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: dialog.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${dialog.level === "Easy" ? "bg-green-100 text-green-600" : dialog.level === "Medium" ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"}`, children: dialog.level })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${lIdx % 2 === 0 ? "" : "flex-row-reverse"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-xs shadow-sm ${lIdx % 2 === 0 ? "bg-rose-100 text-rose-600" : "bg-purple-100 text-purple-600"}`, children: line.speaker[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `group relative max-w-[80%] p-4 rounded-2xl transition-all hover:shadow-md ${lIdx % 2 === 0 ? "bg-white rounded-tl-none" : "bg-white/80 rounded-tr-none"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium mb-1", children: line.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm border-t border-slate-100 pt-1 mt-1", children: line.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${lIdx % 2 === 0 ? "-right-10" : "-left-10"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: line.de }) })
        ] })
      ] }, lIdx)) })
    ] }, idx)) });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      if (idx === QUIZ_QUESTIONS[currentQ].correct) {
        setScore((s) => s + 1);
      }
    };
    const nextQ = () => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    };
    const restart = () => {
      setCurrentQ(0);
      setSelected(null);
      setScore(0);
      setShowResult(false);
    };
    if (showResult) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-20 animate-fade-in-up bg-white/70 backdrop-blur-xl rounded-[40px] shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 64, className: "mx-auto text-yellow-400 mb-6 animate-bounce" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-800 mb-4", children: "Wunderbar!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "You got ",
          score,
          " of ",
          QUIZ_QUESTIONS.length,
          " questions right."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: restart,
            className: "bg-slate-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all",
            children: "Again"
          }
        )
      ] });
    }
    const q = QUIZ_QUESTIONS[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-8", children: QUIZ_QUESTIONS.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 flex-1 rounded-full transition-all ${i <= currentQ ? "bg-rose-400" : "bg-slate-200"}` }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-xl border border-white/60", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-6", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let stateClass = "bg-white hover:bg-slate-50 border-transparent";
          if (selected !== null) {
            if (idx === q.correct) stateClass = "bg-green-100 border-green-300 text-green-800";
            else if (idx === selected) stateClass = "bg-red-50 border-red-200 text-red-800";
            else stateClass = "bg-white/50 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: selected !== null,
              className: `w-full p-4 rounded-xl text-left font-medium border-2 transition-all duration-200 flex justify-between items-center ${stateClass}`,
              children: [
                opt,
                selected !== null && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20 }),
                selected === idx && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
              ]
            },
            idx
          );
        }) }),
        selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 p-4 bg-blue-50 rounded-2xl animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-blue-100 text-blue-600 rounded-full h-fit", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceSlightlySmiling, { size: 20 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-blue-800 text-sm mb-1", children: "Explanation" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-700 text-sm leading-relaxed", children: q.explanation })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextQ,
              className: "flex items-center gap-2 bg-slate-800 text-white px-6 py-2 rounded-full font-bold hover:scale-105 transition-all shadow-md",
              children: [
                "Next ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
              ]
            }
          ) })
        ] })
      ] })
    ] });
  }
  function WowSection() {
    const [scene, setScene] = (0, import_react4.useState)({ vibe: null, drink: null, sound: null });
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const OPTIONS = {
      vibe: [
        { id: "calm", label: "Calm", de: "Entspannung", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { size: 24 }) },
        { id: "focus", label: "Focus", de: "Konzentration", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 24 }) },
        { id: "creative", label: "Creativity", de: "Kreativität", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { size: 24 }) }
      ],
      drink: [
        { id: "coffee", label: "Coffee", de: "Kaffee", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 24 }) },
        { id: "tea", label: "Tea", de: "Tee", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 24 }) },
        { id: "water", label: "Water", de: "Wasser", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 24 }) }
      ],
      sound: [
        { id: "rain", label: "Rain", de: "Regen", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { size: 24 }) },
        { id: "music", label: "Music", de: "Musik", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EighthNotes, { size: 24 }) },
        { id: "silence", label: "Silence", de: "Stille", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { size: 24 }) }
      ]
    };
    const isComplete = scene.vibe && scene.drink && scene.sound;
    const playRitual = () => {
      if (!isComplete) return;
      const text = `Meine perfekte Lernatmosphäre: ${scene.vibe.de}, ${scene.drink.de} und ${scene.sound.de}. Ich fühle mich gut.`;
      speakText(text, setIsPlaying, () => {
      });
    };
    const getGradient = () => {
      if (!scene.vibe) return "from-slate-100 to-slate-200";
      if (scene.vibe.id === "calm") return "from-indigo-100 to-purple-200";
      if (scene.vibe.id === "focus") return "from-amber-100 to-orange-100";
      return "from-pink-100 to-rose-200";
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto animate-fade-in-up", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `transition-all duration-1000 bg-gradient-to-br ${getGradient()} rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-20 bg-white/20 blur-3xl rounded-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 p-32 bg-white/20 blur-3xl rounded-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Create your own ritual" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Pick the pieces of your perfect German study session" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10", children: Object.entries(OPTIONS).map(([key, items]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center font-bold text-slate-500 uppercase tracking-widest text-xs mb-4", children: key === "vibe" ? "Mood" : key === "drink" ? "Drink" : "Sound" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-3", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setScene((s) => ({ ...s, [key]: item })),
            className: `p-4 rounded-2xl flex items-center gap-4 transition-all duration-300 border ${scene[key]?.id === item.id ? "bg-white shadow-lg border-white scale-105" : "bg-white/40 border-transparent hover:bg-white/70"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full ${scene[key]?.id === item.id ? "bg-rose-100 text-rose-500" : "text-slate-500"}`, children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500", children: item.label })
              ] })
            ]
          },
          item.id
        )) })
      ] }, key)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-12 transition-all duration-700 ${isComplete ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center md:text-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-bold text-slate-400 uppercase tracking-wider mb-1", children: "Your affirmation" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg md:text-xl font-medium text-slate-800", children: [
            '"Meine perfekte Lernatmosphäre: ',
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-500", children: scene.vibe?.de }),
            ", ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-500", children: scene.drink?.de }),
            " und ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-500", children: scene.sound?.de }),
            '."'
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: playRitual,
            className: `shrink-0 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95 ${isPlaying ? "bg-rose-500 text-white animate-pulse ring-4 ring-rose-200" : "bg-slate-800 text-white"}`,
            children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 32 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 32, fill: "currentColor", className: "ml-1" })
          }
        )
      ] }) })
    ] }) });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
