/* at-the-police */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData2 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData2.node;
  var CircleCheckBig = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var FileText = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs
  var __iconData8 = {
    name: "image",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
      ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
    ]
  };
  __iconData8.node;
  var Image = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/key.mjs
  var __iconData9 = {
    name: "key",
    size: 24,
    node: [
      ["path", { d: "m2 21 9.6-9.6", key: "9l79m3" }],
      [
        "path",
        { d: "m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19", key: "fw8biw" }
      ],
      ["circle", { cx: "15.5", cy: "7.5", r: "5.5", key: "4wxmhb" }]
    ]
  };
  __iconData9.node;
  var Key = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData10 = {
    name: "map-pin",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
          key: "1r0f0z"
        }
      ],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
    ]
  };
  __iconData10.node;
  var MapPin = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var MessageCircle = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/phone.mjs
  var __iconData12 = {
    name: "phone",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
          key: "9njp5v"
        }
      ]
    ]
  };
  __iconData12.node;
  var Phone = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData13 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData13.node;
  var Search = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Shield = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Sparkles = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Star = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData17 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData17.node;
  var User = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Volume2 = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData19 = {
    name: "wallet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
          key: "18etb6"
        }
      ],
      ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
    ]
  };
  __iconData19.node;
  var Wallet = createLucideIcon(__iconData19);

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
  var VOCAB_DATA = {
    basics: {
      title: "The basics (Die Grundlagen)",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-5 h-5" }),
      items: [
        { de: "Die Polizei", ru: "Police", tr: "dee poh-lee-TSY", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 18 }) },
        { de: "Die Anzeige", ru: "Police report", tr: "dee AHN-tsy-guh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) },
        { de: "Das Revier", ru: "Station", tr: "dahs ray-VEER", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 }) },
        { de: "Der Beamte", ru: "Officer", tr: "dair buh-AHM-tuh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 18 }) },
        { de: "Die Hilfe", ru: "Help", tr: "dee HIL-fuh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 18 }) },
        { de: "Das Protokoll", ru: "Official record", tr: "dahs proh-toh-KOL", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) }
      ]
    },
    items: {
      title: "What's missing? (Was fehlt?)",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5" }),
      items: [
        { de: "Die Brieftasche", ru: "Wallet", tr: "dee BREEF-tahsh-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { size: 18 }) },
        { de: "Das Handy", ru: "Cell phone", tr: "dahs HEN-dee", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 18 }) },
        { de: "Der Ausweis", ru: "ID", tr: "dair OWSS-vice", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) },
        { de: "Der Schlüssel", ru: "Key", tr: "dair SHLÜSS-el", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, { size: 18 }) },
        { de: "Die Tasche", ru: "Bag", tr: "dee TAHSH-uh", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 18 }) },
        // using Image icon as abstract for Bag
        { de: "Das Bargeld", ru: "Cash", tr: "dahs BAR-gelt", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { size: 18 }) }
      ]
    },
    actions: {
      title: "Actions (Handlungen)",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "w-5 h-5" }),
      items: [
        { de: "stehlen", ru: "to steal", tr: "SHTAY-len", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 18 }) },
        { de: "verlieren", ru: "to lose", tr: "fair-LEER-en", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 18 }) },
        { de: "suchen", ru: "to look for", tr: "ZOO-khen", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 18 }) },
        { de: "finden", ru: "to find", tr: "FIN-den", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 18 }) },
        { de: "ausfüllen", ru: "to fill out", tr: "OWSS-fül-en", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) },
        { de: "beschreiben", ru: "to describe", tr: "buh-SHRY-ben", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) }
      ]
    },
    phrases: {
      title: "Key phrases (Wichtige Sätze)",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5" }),
      items: [
        { de: "Ich möchte eine Anzeige erstatten.", ru: "I'd like to file a police report.", tr: "ikh MÖKH-tuh INE-uh AHN-tsy-guh air-SHTAHT-en" },
        { de: "Ich wurde bestohlen.", ru: "I've been robbed.", tr: "ikh VOOR-duh buh-SHTOH-len" },
        { de: "Meine Tasche ist weg.", ru: "My bag is gone.", tr: "MY-nuh TAHSH-uh ist VEK" },
        { de: "Können Sie mir bitte helfen?", ru: "Can you please help me?", tr: "KÖN-en zee MEE-ah BIT-uh HEL-fen?" },
        { de: "Es ist ein Notfall.", ru: "It's an emergency.", tr: "es ist ine NOHT-fahl" },
        { de: "Ich habe meinen Pass verloren.", ru: "I've lost my passport.", tr: "ikh HAH-buh MY-nen PAHSS fair-LOR-en" },
        { de: "Wie sieht er aus?", ru: "What does he look like?", tr: "vee ZEET air OWSS?" },
        { de: "Keine Panik.", ru: "Don't panic.", tr: "KY-nuh PAH-nik" }
      ]
    }
  };
  var STORY_PARTS = [
    {
      text: "It was a wonderful sunny morning. I was sitting in a little bakery, enjoying the smell of coffee. Everything around me was ",
      chunk: { de: "ruhig und gemütlich", ru: "calm and cozy" },
      after: ". I was reading a book and felt perfectly happy."
    },
    {
      text: "Then I wanted to pay. I reached for my chair, but ",
      chunk: { de: "meine Tasche war weg", ru: "my bag was gone" },
      after: "! At first I thought I'd just moved it. But no, it was nowhere to be found. My heart started beating faster."
    },
    {
      text: "I tried not to panic and went to ",
      chunk: { de: "die nächste Polizeiwache", ru: "the nearest police station" },
      after: ". There I was met by a very polite ",
      chunk2: { de: "Polizeibeamter", ru: "police officer" },
      after2: ". He smiled and said: “Everything will be fine, let's fill out the paperwork.”"
    },
    {
      text: "And guess what? An hour later they called me! It turned out I'd simply left my bag in another café that morning. ",
      chunk: { de: "Ein ehrlicher Mensch", ru: "An honest person" },
      after: " had taken it to the police. Now I know: even in a stressful situation, ",
      chunk2: { de: "alles wird gut", ru: "everything will be fine" },
      after2: "."
    }
  ];
  var DIALOGS = [
    {
      level: "Basic (short)",
      description: "Asking for help on the street.",
      lines: [
        { speaker: "Anna", de: "Entschuldigung! Können Sie mir bitte helfen?", ru: "Excuse me! Can you please help me?" },
        { speaker: "Polizist", de: "Ja, natürlich. Was ist passiert?", ru: "Yes, of course. What happened?" },
        { speaker: "Anna", de: "Ich glaube, meine Geldbörse wurde gestohlen.", ru: "I think my wallet has been stolen." },
        { speaker: "Polizist", de: "Beruhigen Sie sich. Wir finden eine Lösung.", ru: "Please calm down. We'll find a solution." }
      ]
    },
    {
      level: "Medium (mid-length)",
      description: "At the station: describing what happened.",
      lines: [
        { speaker: "Beamter", de: "Guten Tag. Wie kann ich Ihnen helfen?", ru: "Hello. How can I help you?" },
        { speaker: "Sophie", de: "Guten Tag. Ich möchte eine Anzeige erstatten.", ru: "Hello. I'd like to file a police report." },
        { speaker: "Beamter", de: "Verstehe. Was genau ist weg?", ru: "I see. What exactly is missing?" },
        { speaker: "Sophie", de: "Mein Rucksack. Da waren mein Handy und mein Pass drin.", ru: "My backpack. My phone and my passport were in it." },
        { speaker: "Beamter", de: "Okay. Wann und wo ist das passiert?", ru: "Okay. When and where did it happen?" },
        { speaker: "Sophie", de: "Heute Morgen, am Alexanderplatz, gegen 10 Uhr.", ru: "This morning, at Alexanderplatz, around 10 o'clock." }
      ]
    },
    {
      level: "Long (real-life situation)",
      description: "A detailed conversation with a description and a happy ending.",
      lines: [
        { speaker: "Polizist", de: "Bitte nehmen Sie Platz. Erzählen Sie mir alles in Ruhe.", ru: "Please have a seat. Take your time and tell me everything." },
        { speaker: "Max", de: "Danke. Ich war in der U-Bahn. Es war sehr voll.", ru: "Thank you. I was on the subway. It was very crowded." },
        { speaker: "Polizist", de: "Haben Sie verdächtige Personen gesehen?", ru: "Did you see anyone suspicious?" },
        { speaker: "Max", de: "Ja, ein Mann mit einer roten Jacke stand sehr nah bei mir.", ru: "Yes, a man in a red jacket was standing very close to me." },
        { speaker: "Polizist", de: "Gut, das ist wichtig. Füllen Sie bitte dieses Formular aus.", ru: "Good, that's important. Please fill out this form." },
        { speaker: "Max", de: "(schreibt) ... So, fertig. Gibt es eine Chance?", ru: "(writes) ... There, done. Is there any chance?" },
        { speaker: "Polizist", de: "Moment... (Telefon klingelt). Herr Max? Gute Nachrichten!", ru: "One moment... (the phone rings). Mr. Max? Good news!" },
        { speaker: "Max", de: "Wirklich? Haben Sie sie gefunden?", ru: "Really? Did you find it?" },
        { speaker: "Polizist", de: "Ja, jemand hat die Tasche abgegeben. Nichts fehlt!", ru: "Yes, someone turned the bag in. Nothing is missing!" },
        { speaker: "Max", de: "Gott sei Dank! Vielen Dank für Ihre Hilfe!", ru: "Thank God! Thank you so much for your help!" }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      id: 1,
      question: "What's the polite way to say “I'd like to file a police report”?",
      options: ["Ich will Anzeige.", "Ich möchte eine Anzeige erstatten.", "Anzeige machen, schnell!"],
      correct: 1,
      explanation: "“Ich möchte...” (I would like) sounds soft and polite. “Erstatten” is the official verb for filing a report."
    },
    {
      id: 2,
      question: "What does “Meine Tasche ist weg” mean?",
      options: ["My bag is on its way.", "My bag is heavy.", "My bag is gone."],
      correct: 2,
      explanation: "“Weg” (pronounced “vek”) is the all-purpose word for something that's gone. Very casual and natural."
    },
    {
      id: 3,
      question: "What does “Der Beamte” mean?",
      options: ["Criminal", "Witness", "Official / police officer"],
      correct: 2,
      explanation: "Beamte are civil servants. At the police station it's the respectful word for an officer."
    },
    {
      id: 4,
      question: "The police officer says: “Beruhigen Sie sich”. What does he mean?",
      options: ["Calm down.", "Go away.", "Hurry up."],
      correct: 0,
      explanation: "The verb “beruhigen” means to calm. It's a supportive phrase for a stressful moment."
    },
    {
      id: 5,
      question: "You've lost your passport. What do you say?",
      options: ["Ich habe meinen Pass gefunden.", "Ich habe meinen Pass verloren.", "Mein Pass ist schön."],
      correct: 1,
      explanation: "Verlieren (fair-LEER-en) means to lose. The past form (Perfekt) is habe verloren."
    },
    {
      id: 6,
      question: "What do you do with a form (das Formular)?",
      options: ["Essen (eat it)", "Ausfüllen (fill it out)", "Spielen (play it)"],
      correct: 1,
      explanation: "Documents and forms are always something you “ausfüllen” (fill out). It's a verb with a separable prefix."
    }
  ];
  var NavButton = ({ active, label, icon: Icon2, onClick }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 backdrop-blur-md ${active ? "bg-white/80 text-indigo-900 shadow-lg scale-105 font-medium border border-white/50" : "bg-white/30 text-slate-600 hover:bg-white/50 border border-transparent"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: label })
      ]
    }
  );
  var AudioButton = ({ text, voiceName = "Kore", label, size = "md", variant = "default" }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const play = async (e) => {
      e.stopPropagation();
      if (loading) return;
      setLoading(true);
      const makeRequest = async (retryCount = 0) => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                // FIXED: Must explicitly request AUDIO modality
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName }
                  }
                }
              }
            })
          });
          if (!response.ok) {
            if (retryCount < 4) {
              const delay = Math.pow(2, retryCount) * 1e3;
              await new Promise((resolve) => setTimeout(resolve, delay));
              return makeRequest(retryCount + 1);
            }
            throw new Error(`TTS Error: ${response.status} ${response.statusText}`);
          }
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
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);
            audio.play();
          }
        } catch (error) {
          console.error("Audio playback failed", error);
        }
      };
      await makeRequest();
      setLoading(false);
    };
    const btnClasses = variant === "ghost" ? "p-2 rounded-full hover:bg-indigo-100/50 text-indigo-600 transition-colors" : `flex items-center gap-2 rounded-full transition-all duration-300 shadow-sm ${size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"} ${loading ? "bg-indigo-100" : "bg-white hover:bg-indigo-50 text-indigo-700"}`;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: play, className: btnClasses, disabled: loading, children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-spin w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: size === "sm" ? 14 : 18 }),
      label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
    ] });
  };
  var SectionHeader = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center animate-fade-in-up", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2 tracking-tight", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 max-w-2xl mx-auto", children: subtitle })
  ] });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imageLoading, setImageLoading] = (0, import_react4.useState)(false);
    const [quizScore, setQuizScore] = (0, import_react4.useState)(0);
    const [quizAnswers, setQuizAnswers] = (0, import_react4.useState)({});
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        if (heroImage) return;
        setImageLoading(true);
        try {
          const prompt = "A friendly, bright German police station interior in soft pastel colors, Pixar style, cozy atmosphere, flowers on the desk, sunlight through window, fluent design aesthetic";
          const response = await fetch(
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
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setImageLoading(false);
        }
      };
      generateHero();
    }, []);
    const handleQuizAnswer = (qId, optionIndex, isCorrect) => {
      if (quizAnswers[qId] !== void 0) return;
      setQuizAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
      if (isCorrect) setQuizScore((prev) => prev + 1);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-200 selection:text-indigo-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 z-0 pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-rose-200/30 blur-[100px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-200/30 blur-[100px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-amber-100/40 blur-[80px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "pt-8 pb-6 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full max-w-4xl h-64 sm:h-80 rounded-[2.5rem] overflow-hidden shadow-2xl mb-8 group ring-1 ring-white/50", children: [
            imageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 font-medium", children: "Loading…" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Cozy Police Station", className: "w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-indigo-100 to-rose-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400", children: "Atmosphere Placeholder" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex flex-col justify-end p-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-rose-200 font-semibold tracking-wider text-sm uppercase mb-2", children: "Topic of the lesson" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl sm:text-5xl font-bold text-white tracking-tight drop-shadow-md", children: "Im Polizeirevier" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-200 mt-2 text-lg font-light", children: "How to ask for help calmly and confidently" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "flex flex-wrap justify-center gap-3 bg-white/40 backdrop-blur-xl p-2 rounded-full shadow-lg ring-1 ring-white/60", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "vocab", label: "Vocabulary", icon: BookOpen, onClick: () => setActiveTab("vocab") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "story", label: "Story", icon: Sparkles, onClick: () => setActiveTab("story") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "dialogs", label: "Dialogues", icon: MessageCircle, onClick: () => setActiveTab("dialogs") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "quiz", label: "Quiz", icon: CircleQuestionMark, onClick: () => setActiveTab("quiz") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "wow", label: "Mood board", icon: Star, onClick: () => setActiveTab("wow") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "min-h-[400px] animate-fade-in transition-all", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Wortschatz", subtitle: "Tap a card to hear the pronunciation. The words are grouped to make it easier." }),
            Object.values(VOCAB_DATA).map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md rounded-[2rem] p-6 sm:p-8 shadow-sm ring-1 ring-white/60", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 text-indigo-900/80", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-indigo-50 rounded-xl text-indigo-600", children: group.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold", children: group.title })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  onClick: (e) => document.getElementById(`btn-${word.de}`).click(),
                  className: "group relative bg-white/60 hover:bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer border border-transparent hover:border-indigo-100 flex flex-col justify-between h-32",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-400 opacity-70", children: word.icon }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: `btn-${word.de}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: word.de, variant: "ghost", size: "sm" }) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-bold text-slate-800 leading-tight group-hover:text-indigo-700 transition-colors", children: word.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-1", children: word.ru }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-indigo-400 mt-2 font-mono bg-indigo-50 inline-block px-2 py-1 rounded-lg", children: [
                        "[",
                        word.tr,
                        "]"
                      ] })
                    ] })
                  ]
                },
                wIdx
              )) })
            ] }, idx))
          ] }),
          activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Eine Geschichte", subtitle: "An immersive story. Tap the highlighted German phrases." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 backdrop-blur-lg rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-white", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prose prose-lg prose-slate max-w-none space-y-8 leading-relaxed", children: STORY_PARTS.map((part, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-700", children: [
                part.text,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  AudioButton,
                  {
                    text: part.chunk.de,
                    label: part.chunk.de,
                    size: "sm"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-slate-400 text-sm ml-1 italic", children: [
                  "(",
                  part.chunk.ru,
                  ")"
                ] }),
                part.after,
                part.chunk2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    AudioButton,
                    {
                      text: part.chunk2.de,
                      label: part.chunk2.de,
                      size: "sm"
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-slate-400 text-sm ml-1 italic", children: [
                    "(",
                    part.chunk2.ru,
                    ")"
                  ] }),
                  part.after2
                ] })
              ] }, idx)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-12 flex justify-center text-slate-400 text-sm flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 16 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dive into the language without the stress" })
              ] })
            ] })
          ] }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Dialoge", subtitle: "Real conversations. From simple to complex." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-8", children: DIALOGS.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md rounded-[2rem] overflow-hidden shadow-sm ring-1 ring-white/60", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-indigo-50/50 p-6 border-b border-white/50", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: dialog.level }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: dialog.description })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${line.speaker === "Polizist" || line.speaker === "Beamter" ? "flex-row-reverse" : ""}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ${line.speaker === "Polizist" || line.speaker === "Beamter" ? "bg-indigo-100 text-indigo-700" : "bg-rose-100 text-rose-700"}`, children: line.speaker[0] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex-1 max-w-[80%] p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow ${line.speaker === "Polizist" || line.speaker === "Beamter" ? "bg-white text-slate-800 rounded-tr-none" : "bg-white/80 text-slate-800 rounded-tl-none"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2 gap-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase text-slate-400 tracking-wider", children: line.speaker }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, variant: "ghost", size: "sm" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg leading-snug", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2 text-sm border-t border-slate-100 pt-2", children: line.ru })
                ] })
              ] }, lIdx)) })
            ] }, dIdx)) })
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Kleiner Test", subtitle: "Test yourself in peace and quiet. No grades, just knowledge." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: QUIZ_QUESTIONS.map((q) => {
              const isAnswered = quizAnswers[q.id] !== void 0;
              const isCorrect = quizAnswers[q.id] === q.correct;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/60 backdrop-blur-md rounded-[2rem] p-8 shadow-sm ring-1 ring-white overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-100 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0 mt-1", children: q.id }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-6 text-slate-800", children: q.question }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-3", children: q.options.map((opt, oIdx) => {
                    let btnClass = "w-full text-left p-4 rounded-xl transition-all duration-200 border border-transparent font-medium ";
                    if (isAnswered) {
                      if (oIdx === q.correct) btnClass += "bg-emerald-100 text-emerald-800 border-emerald-200";
                      else if (oIdx === quizAnswers[q.id]) btnClass += "bg-rose-100 text-rose-800 border-rose-200";
                      else btnClass += "bg-slate-50 text-slate-400 opacity-50";
                    } else {
                      btnClass += "bg-white hover:bg-indigo-50 hover:pl-6 shadow-sm hover:shadow text-slate-600";
                    }
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        disabled: isAnswered,
                        onClick: () => handleQuizAnswer(q.id, oIdx, oIdx === q.correct),
                        className: btnClass,
                        children: opt
                      },
                      oIdx
                    );
                  }) }),
                  isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-xl animate-fade-in ${isCorrect ? "bg-emerald-50/50" : "bg-rose-50/50"}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-2 font-bold", children: [
                      isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-emerald-500", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-rose-500", size: 20 }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: isCorrect ? "text-emerald-700" : "text-rose-700", children: isCorrect ? "Great!" : "Almost there" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm leading-relaxed", children: q.explanation })
                  ] })
                ] })
              ] }) }, q.id);
            }) })
          ] }),
          activeTab === "wow" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WowExercise, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-24 mb-6 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-6 py-2 rounded-full bg-white/30 backdrop-blur-sm text-slate-500 text-xs tracking-widest uppercase border border-white/20", children: "Made in 2025 by Stellas Deutsch" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      ` })
    ] });
  }
  function WowExercise() {
    const [selectedItems, setSelectedItems] = (0, import_react4.useState)([]);
    const [completed, setCompleted] = (0, import_react4.useState)(false);
    const fragments = [
      { id: 1, text: "Ich bleibe ruhig", ru: "I stay calm", type: "mood", color: "bg-blue-100 text-blue-800" },
      { id: 2, text: "Der Polizist ist freundlich", ru: "The police officer is friendly", type: "person", color: "bg-indigo-100 text-indigo-800" },
      { id: 3, text: "Ich fülle das Formular aus", ru: "I'm filling out the form", type: "action", color: "bg-amber-100 text-amber-800" },
      { id: 4, text: "Jemand hat die Tasche gefunden", ru: "Someone found the bag", type: "climax", color: "bg-purple-100 text-purple-800" },
      { id: 5, text: "Nichts fehlt", ru: "Nothing is missing", type: "result", color: "bg-emerald-100 text-emerald-800" },
      { id: 6, text: "Ich bin so erleichtert", ru: "I'm so relieved", type: "feeling", color: "bg-rose-100 text-rose-800" }
    ];
    const toggleItem = (item) => {
      if (completed) return;
      if (selectedItems.find((i) => i.id === item.id)) {
        setSelectedItems((prev) => prev.filter((i) => i.id !== item.id));
      } else {
        setSelectedItems((prev) => [...prev, item]);
      }
    };
    (0, import_react4.useEffect)(() => {
      if (selectedItems.length === fragments.length) {
        setCompleted(true);
      }
    }, [selectedItems]);
    const playFullStory = async () => {
      const text = fragments.map((f) => f.text).join(". ");
      alert("Now imagine your success story being read out loud!");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        SectionHeader,
        {
          title: "Sicherheits-Moodboard",
          subtitle: "Put together your own happy ending. Pick phrases to build a story."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md rounded-[2.5rem] p-8 shadow-sm ring-1 ring-white/60", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-bold text-slate-700 mb-6 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18, className: "text-amber-400" }),
            "Story pieces"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3", children: fragments.map((item) => {
            const isSelected = selectedItems.find((i) => i.id === item.id);
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => toggleItem(item),
                className: `px-4 py-3 rounded-2xl text-left transition-all duration-300 border ${isSelected ? "opacity-30 scale-95 border-transparent bg-slate-200 grayscale" : "opacity-100 hover:scale-105 hover:shadow-md border-white/50 bg-white"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block font-bold text-slate-700", children: item.text }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block text-xs text-slate-400", children: item.ru })
                ]
              },
              item.id
            );
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative min-h-[400px] rounded-[2.5rem] p-8 transition-all duration-700 overflow-hidden ring-1 ring-white/50 ${completed ? "bg-gradient-to-br from-indigo-50 via-white to-rose-50 shadow-2xl" : "bg-white/20"}`, children: [
          completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 pointer-events-none", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-10 right-10 animate-bounce delay-700 text-rose-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 40, fill: "currentColor" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-10 left-10 animate-pulse delay-1000 text-indigo-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 60 }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-700 mb-6 text-center", children: "Your story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 relative z-10", children: [
            selectedItems.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center text-slate-400 mt-20 italic", children: "Nothing here yet... Pick the first piece." }),
            selectedItems.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex items-center gap-3 animate-fade-in-up`, style: { animationDelay: `${idx * 100}ms` }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-3 h-3 rounded-full flex-shrink-0 ${item.color.split(" ")[0].replace("100", "400")}` }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex-1 p-3 rounded-xl backdrop-blur-sm border border-white/40 ${item.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: item.text }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.text, size: "sm", variant: "ghost" })
            ] }, item.id))
          ] }),
          completed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 text-center animate-fade-in", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg text-indigo-600 font-bold mb-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "text-amber-400 fill-amber-400" }),
              "Geschichte komplett!"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: "You've created a safe space in German." })
          ] })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
